from flask import Flask, jsonify
from flask_cors import CORS 
import mysql.connector

app = Flask(__name__)
CORS(app)  # Allow requests from your React frontend

# Database Configuration (Replace with your actual credentials)
mydb = mysql.connector.connect(
    host="localhost",
    user="root",
    password="YourPassword",
    database="insights" 
)

@app.route('/api/data', methods=['GET'])
def get_data():
    cursor = mydb.cursor(dictionary=True) # Use dictionary=True for easier JSON conversion
    cursor.execute("SELECT * FROM insights")
    data = cursor.fetchall()
    cursor.close()
    return jsonify(data)

if __name__ == '__main__':
    app.run(debug=True)
