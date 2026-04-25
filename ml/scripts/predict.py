"""
predict.py  —  MLOPS_XGBoost
─────────────────────────────────────────────────────
Loads saved XGBoost model → predicts from date passed by Node.js
Usage (called by Node.js):
    python scripts/predict.py --date 2026-04-19 --days 7
    python scripts/predict.py --date 2026-04-19 --days 7 --pump "Garuda Filling Station"
Returns:
    JSON to stdout
"""

import os
import sys
import json
import pickle
import argparse
import warnings
warnings.filterwarnings('ignore')

import pandas as pd
import numpy as np

# ── Paths ──
BASE_DIR   = os.path.dirname(os.path.dirname(__file__))   # /ml_xgb/
MODEL_PATH = os.path.join(BASE_DIR, 'models', 'xgb_model.pkl')
META_PATH  = os.path.join(BASE_DIR, 'models', 'meta.pkl')

# ── Args from Node.js ──
parser = argparse.ArgumentParser()
parser.add_argument('--date', required=True)
parser.add_argument('--days', type=int, default=7)
parser.add_argument('--pump')
args = parser.parse_args()

try:
    PREDICT_FROM = pd.Timestamp(args.date)
except Exception:
    print(json.dumps({"error": f"Invalid date: {args.date}"}))
    sys.exit(1)

# ── Load model + meta ──
if not os.path.exists(MODEL_PATH) or not os.path.exists(META_PATH):
    print(json.dumps({
        "error": "Model not found. Run: python scripts/train.py first."
    }))
    sys.exit(1)

with open(MODEL_PATH, 'rb') as f:
    model = pickle.load(f)
with open(META_PATH, 'rb') as f:
    meta = pickle.load(f)

pump_map    = meta['pump_map']
fuel_map    = meta['fuel_map']
season_map  = meta['season_map']
last_states = meta['last_states']
FEATURES    = meta['features']

# ── Helpers ──
def get_season(month):
    if month in [3,4,5]:     return 'Summer'
    elif month in [6,7,8,9]: return 'Monsoon'
    elif month in [10,11]:   return 'Post-Monsoon'
    else:                    return 'Winter'

def is_rainy(month):
    return 1 if month in [6,7,8,9] else 0

HOLIDAYS  = []   # add pd.Timestamp("YYYY-MM-DD") for known holidays
FESTIVALS = []

# ── Debug ──
print(f"DEBUG: Available pumps: {list(set([p for p, f in last_states.keys()]))}", file=sys.stderr)
print(f"DEBUG: Selected pump (args.pump): '{args.pump}'", file=sys.stderr)

# ── Predict ──
output = {}

for (pump_name, fuel_type), state in last_states.items():
    print(f"DEBUG: Processing pump='{pump_name}', fuel='{fuel_type}'", file=sys.stderr)
    if args.pump and pump_name != args.pump:
        print(f"DEBUG: Skipping {pump_name} because it doesn't match {args.pump}", file=sys.stderr)
        continue

    lag_1  = state['lag_1'];   lag_7   = state['lag_7']
    lag_14 = state['lag_14'];  lag_30  = state['lag_30']
    roll_7 = state['roll_7'];  roll_30 = state['roll_30']

    # New feature state
    rolling_zscore     = state.get('rolling_zscore', 0)
    days_to_festival   = state.get('days_to_festival', 0)
    is_festival_window = state.get('is_festival_window', 0)
    festival_intensity = state.get('festival_intensity', 0)
    is_spike_day       = state.get('is_spike_day', 0)
    days_since_spike   = state.get('days_since_spike', 0)
    spike_recency      = state.get('spike_recency', 0)

    recent_7  = [lag_1]
    recent_30 = [lag_1]
    days_list = []

    for i in range(args.days):
        future_date = PREDICT_FROM + pd.Timedelta(days=i)
        month  = future_date.month
        season = get_season(month)

        # Update days_to_festival (count down, clamp at 0)
        days_to_festival = max(0, days_to_festival - 1)
        # Spike recency decays each day
        spike_recency = round(spike_recency * 0.9, 6)
        days_since_spike = days_since_spike + 1

        row = pd.DataFrame([{
            'DAYOFWEEK':          future_date.dayofweek,
            'DAY':                future_date.day,
            'WEEK':               future_date.isocalendar().week,
            'MONTH':              month,
            'WEEKEND':            1 if future_date.dayofweek >= 5 else 0,
            'MONTH_START':        1 if future_date.day <= 5 else 0,
            'MONTH_END':          1 if future_date.day >= 25 else 0,
            'HOLIDAY':            1 if future_date in HOLIDAYS else 0,
            'FESTIVAL':           1 if future_date in FESTIVALS else 0,
            'IS_SALARY_PERIOD':   1 if future_date.day in range(1,6) else 0,
            'SEASON':             season_map.get(season, 0),
            'IS_RAINY_SEASON':    is_rainy(month),
            'PUMP_NAME':          pump_map[pump_name],
            'FUEL_TYPE':          fuel_map[fuel_type],
            'PRICE':              state['price'],
            'PRICE_CHANGE':       0,
            'LAG_1':              lag_1,  'LAG_7':  lag_7,
            'LAG_14':             lag_14, 'LAG_30': lag_30,
            'ROLLING_7':          roll_7, 'ROLLING_30': roll_30,
            'ROLLING_ZSCORE':     rolling_zscore,
            'DAYS_TO_FESTIVAL':   days_to_festival,
            'IS_FESTIVAL_WINDOW': is_festival_window,
            'FESTIVAL_INTENSITY': festival_intensity,
            'IS_SPIKE_DAY':       0,   # future spike unknown → 0
            'DAYS_SINCE_SPIKE':   days_since_spike,
            'SPIKE_RECENCY':      spike_recency,
        }])

        pred = round(float(model.predict(row)[0]), 2)
        days_list.append({
            "date":      future_date.strftime("%Y-%m-%d"),
            "day":       future_date.strftime("%a"),
            "predicted": pred
        })

        # Roll lag values forward
        recent_7.append(pred);  recent_30.append(pred)
        lag_30 = lag_14; lag_14 = lag_7; lag_7 = lag_1; lag_1 = pred
        roll_7  = round(np.mean(recent_7[-7:]),  3)
        roll_30 = round(np.mean(recent_30[-30:]), 3)
        # Update rolling zscore approximation (neutral after first day)
        rolling_zscore = 0.0

    if pump_name not in output:
        output[pump_name] = {}
    output[pump_name][fuel_type] = days_list

# ── Output JSON → Node.js reads this ──
print(json.dumps({
    "success":      True,
    "model_type":   meta.get('model_type', 'XGBRegressor'),
    "predict_from": PREDICT_FROM.strftime("%Y-%m-%d"),
    "days":         args.days,
    "model_mape":   meta.get('mape'),
    "trained_on":   meta.get('trained_on'),
    "predictions":  output
}))
