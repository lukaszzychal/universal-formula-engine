
import json, csv

def convert(json_input: str, output_path: str):
    data = json.loads(json_input)
    if isinstance(data, dict):
        data = [data]
    keys = data[0].keys()
    with open(output_path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=keys)
        writer.writeheader()
        writer.writerows(data)
