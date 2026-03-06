import sqlite3
import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import joblib

# connect database
conn = sqlite3.connect("../backend/data/mandi.db")

query = """
SELECT date, price
FROM mandi_prices
WHERE commodity = 'Tomato'
"""

df = pd.read_sql(query, conn)

df['date'] = pd.to_datetime(df['date'])

df['day'] = df['date'].dt.day
df['month'] = df['date'].dt.month
df['year'] = df['date'].dt.year

X = df[['day','month','year']]
y = df['price']

model = RandomForestRegressor(
    n_estimators=200,
    random_state=42
)

model.fit(X,y)

joblib.dump(model,"price_model.pkl")

print("Model trained successfully")