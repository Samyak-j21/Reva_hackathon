import joblib
import pandas as pd
import json
from datetime import datetime, timedelta
import os

# get current file directory
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

model_path = os.path.join(BASE_DIR, "price_model.pkl")

model = joblib.load(model_path)

today = datetime.today()

predictions = []

for i in range(7):

    future = today + timedelta(days=i)

    data = pd.DataFrame({
        "day":[future.day],
        "month":[future.month],
        "year":[future.year]
    })

    price = model.predict(data)[0]

    predictions.append({
        "date": future.strftime("%Y-%m-%d"),
        "predicted_price": round(price,2)
    })

print(json.dumps(predictions))