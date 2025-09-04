import json
import mysql.connector 

# Database connection details
mydb = mysql.connector.connect(
  host="localhost",
  user="root",
  password="YourPassword",  # Replace with your actual password
  database="insights"  
)

cursor = mydb.cursor()

# Load JSON data from file
with open('data.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

# Prepare the SQL INSERT statement
sql = """
INSERT INTO insights (end_year, intensity, sector, topic, insight, url, region, legion, 
                    start_year, impact, added, published, country, relevance, pestle, 
                    source, title, likelihood, reference_case_us)
VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
"""

# Insert each data entry into the database
for entry in data:
    if entry.get("end_year") == "":
        entry["end_year"] = None 
    if entry.get("start_year") == "":
        entry["start_year"] = None
    if entry.get("intensity")=="":
        entry["intensity"]=None
    if entry.get("likelihood")=="":
        entry["likelihood"]=None
    if entry.get("relevance")=="":
        entry["relevance"]=None
    values = (
        entry.get("end_year"),
        entry.get("intensity"), 
        entry.get("sector"),
        entry.get("topic"),
        entry.get("insight"),
        entry.get("url"),
        entry.get("region"),
        entry.get("legion"), 
        entry.get("start_year"),
        entry.get("impact"),
        entry.get("added"),
        entry.get("published"),
        entry.get("country"),
        entry.get("relevance"),
        entry.get("pestle"),
        entry.get("source"),
        entry.get("title"),
        entry.get("likelihood"), 
        entry.get("reference_case_us") 
    )
    cursor.execute(sql, values)

# Commit the changes to the database
mydb.commit()

print(cursor.rowcount, "records inserted.")

# Close the cursor and connection
cursor.close()
mydb.close() 
