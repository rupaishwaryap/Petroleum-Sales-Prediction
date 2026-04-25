"""
train.py  —  MLOPS_XGBoost
─────────────────────────────────────────────────────
Loads dataset → trains XGBRegressor → saves model + encoders to /models/
Run once (or whenever new data is added):
    python scripts/train.py
"""

import os
import pickle
import warnings
warnings.filterwarnings('ignore')

import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import mean_absolute_percentage_error, mean_squared_error
from xgboost import XGBRegressor

# ── Paths ──
BASE_DIR   = os.path.dirname(os.path.dirname(__file__))   # /ml_xgb/
DATA_PATH  = os.path.join(BASE_DIR, 'data', 'petro_dataset.xlsx')
MODEL_PATH = os.path.join(BASE_DIR, 'models', 'xgb_model.pkl')
META_PATH  = os.path.join(BASE_DIR, 'models', 'meta.pkl')

FEATURES = [
    'DAYOFWEEK','DAY','WEEK','MONTH',
    'WEEKEND','MONTH_START','MONTH_END',
    'HOLIDAY','FESTIVAL','IS_SALARY_PERIOD',
    'SEASON','IS_RAINY_SEASON',
    'PUMP_NAME','FUEL_TYPE',
    'PRICE','PRICE_CHANGE',
    'LAG_1','LAG_7','LAG_14','LAG_30',
    'ROLLING_7','ROLLING_30',
    # New features in updated dataset
    'ROLLING_ZSCORE','DAYS_TO_FESTIVAL','IS_FESTIVAL_WINDOW',
    'FESTIVAL_INTENSITY','IS_SPIKE_DAY','DAYS_SINCE_SPIKE','SPIKE_RECENCY'
]

# ── Step 1: Load ──
print("📂 Loading data...")
df = pd.read_excel(DATA_PATH, sheet_name=0)
df['DATE'] = pd.to_datetime(df['DATE'])
df = df.dropna(subset=['SALES_QTY'])

lag_cols = ['LAG_1','LAG_7','LAG_14','LAG_30','ROLLING_7','ROLLING_30',
            'ROLLING_ZSCORE','DAYS_TO_FESTIVAL','IS_FESTIVAL_WINDOW',
            'FESTIVAL_INTENSITY','IS_SPIKE_DAY','DAYS_SINCE_SPIKE','SPIKE_RECENCY']
df[lag_cols] = df[lag_cols].fillna(0)

print(f"   Rows: {len(df)}  |  Date range: {df['DATE'].min().date()} → {df['DATE'].max().date()}")

# ── Step 2: Encode ──
print("🔠 Encoding categoricals...")
le_pump   = LabelEncoder()
le_fuel   = LabelEncoder()
le_season = LabelEncoder()

df['PUMP_NAME'] = le_pump.fit_transform(df['PUMP_NAME'])
df['FUEL_TYPE']  = le_fuel.fit_transform(df['FUEL_TYPE'])
df['SEASON']     = le_season.fit_transform(df['SEASON'])

pump_map   = dict(zip(le_pump.classes_,   le_pump.transform(le_pump.classes_).tolist()))
fuel_map   = dict(zip(le_fuel.classes_,   le_fuel.transform(le_fuel.classes_).tolist()))
season_map = dict(zip(le_season.classes_, le_season.transform(le_season.classes_).tolist()))

print(f"   Pumps  : {pump_map}")
print(f"   Fuels  : {fuel_map}")
print(f"   Seasons: {season_map}")

# ── Step 3: Split (time-based) ──
split_date = df['DATE'].max() - pd.Timedelta(days=30)
train = df[df['DATE'] <= split_date]
test  = df[df['DATE'] >  split_date]

X_train, y_train = train[FEATURES], train['SALES_QTY']
X_test,  y_test  = test[FEATURES],  test['SALES_QTY']

print(f"\n📊 Split:")
print(f"   Train: {len(train)} rows  (up to {split_date.date()})")
print(f"   Test : {len(test)} rows")

# ── Step 4: Train XGBoost ──
print("\n🤖 Training XGBoost Regressor...")
model = XGBRegressor(
    n_estimators      = 500,
    learning_rate     = 0.05,
    max_depth         = 6,
    subsample         = 0.8,
    colsample_bytree  = 0.8,
    min_child_weight  = 3,
    gamma             = 0.1,
    reg_alpha         = 0.1,
    reg_lambda        = 1.0,
    random_state      = 42,
    n_jobs            = -1,
    verbosity         = 0
)
model.fit(
    X_train, y_train,
    eval_set=[(X_test, y_test)],
    verbose=False
)

# ── Step 5: Evaluate ──
y_pred = model.predict(X_test)
mape   = mean_absolute_percentage_error(y_test, y_pred) * 100
rmse   = np.sqrt(mean_squared_error(y_test, y_pred))

print(f"\n📈 Accuracy:")
print(f"   MAPE : {mape:.2f}%")
print(f"   RMSE : {rmse:.2f} litres")

# ── Feature Importance (top 10) ──
fi = pd.Series(model.feature_importances_, index=FEATURES).sort_values(ascending=False)
print(f"\n🔑 Top 10 Feature Importances:")
for feat, score in fi.head(10).items():
    print(f"   {feat:<25} {score:.4f}")

# ── Step 6: Build last known state per pump+fuel ──
print("\n💾 Saving model + metadata...")

df_orig = pd.read_excel(DATA_PATH, sheet_name=0)
df_orig['DATE'] = pd.to_datetime(df_orig['DATE'])
df_orig = df_orig.dropna(subset=['SALES_QTY'])
df_orig[lag_cols] = df_orig[lag_cols].fillna(0)

last_states = {}
for (pump, fuel), grp in df_orig.groupby(['PUMP_NAME','FUEL_TYPE']):
    last = grp.sort_values('DATE').iloc[-1]
    last_states[(pump, fuel)] = {
        'last_date':          last['DATE'],
        'price':              last['PRICE'],
        'lag_1':              last['SALES_QTY'],
        'lag_7':              last['LAG_7'],
        'lag_14':             last['LAG_14'],
        'lag_30':             last['LAG_30'],
        'roll_7':             last['ROLLING_7'],
        'roll_30':            last['ROLLING_30'],
        'rolling_zscore':     last['ROLLING_ZSCORE'],
        'days_to_festival':   last['DAYS_TO_FESTIVAL'],
        'is_festival_window': last['IS_FESTIVAL_WINDOW'],
        'festival_intensity': last['FESTIVAL_INTENSITY'],
        'is_spike_day':       last['IS_SPIKE_DAY'],
        'days_since_spike':   last['DAYS_SINCE_SPIKE'],
        'spike_recency':      last['SPIKE_RECENCY'],
    }

meta = {
    'pump_map':    pump_map,
    'fuel_map':    fuel_map,
    'season_map':  season_map,
    'last_states': last_states,
    'features':    FEATURES,
    'model_type':  'XGBRegressor',
    'trained_on':  str(pd.Timestamp.now().date()),
    'mape':        round(mape, 2),
    'rmse':        round(rmse, 2),
}

os.makedirs(os.path.dirname(MODEL_PATH), exist_ok=True)
with open(MODEL_PATH, 'wb') as f:
    pickle.dump(model, f)
with open(META_PATH, 'wb') as f:
    pickle.dump(meta, f)

print(f"   Model saved → {MODEL_PATH}")
print(f"   Meta  saved → {META_PATH}")
print(f"\n✅ Training complete! Run predict.py to get predictions.")
