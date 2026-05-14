import kagglehub
import pandas as pd
import json

try:
    df = kagglehub.load_dataset(
        kagglehub.KaggleDatasetAdapter.PANDAS,
        "abhilashayagyaseni/personal-finance-dataset",
        ""
    )
    print("Columns:", df.columns.tolist())
    print("Sample:", df.head(1).to_dict('records'))
    
    # Save a subset to mockData.js if needed or to a JSON file
    df.head(50).to_json('src/dataset.json', orient='records')
    print("Saved to src/dataset.json")
except Exception as e:
    print("Error:", e)
