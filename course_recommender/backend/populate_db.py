import requests

url = "http://localhost:8000/upload_csv/"
file_path = "students.csv"

with open(file_path, "rb") as f:
    files = {"file": f}
    response = requests.post(url, files=files)

print(response.status_code)
print(response.json())
