# Strategic Insights Dashboard

## Overview
A full-stack dashboard for strategic data insights, featuring dynamic filtering, interactive visualizations, and theme flexibility. Built with React (frontend) and Flask (backend), using MySQL for data storage.

---

## Technical Architecture

### Frontend
- **Framework:** React
- **Component Library:** Material-UI (MUI)
- **Charts:** Recharts
- **State Management:** React Hooks (`useState`, `useMemo`)
- **Theming:** Dynamic theme creation, dark/light mode toggle
- **Responsive Design:** Flexible layouts, smooth animations

### Backend
- **Framework:** Flask
- **Endpoints:**
  - `GET /api/data` — fetches filtered data from MySQL
- **Features:**
  - CORS support
  - MySQL connection pooling (5 connections)
  - Datetime serialization for JSON

---

## Key Features

1. **Dynamic Filtering System**
   - Filter by: End Year, Topics, Sector, Region, PESTLE Category, Data Source
   - Real-time filtering, instant visual updates, easy filter removal, filter chip display

2. **Responsive Data Visualization**
   - **Bar Chart:** Intensity by Topic
   - **Pie Chart:** Relevance by Sector
   - **Line Chart:** Likelihood by Region
   - Interactive tooltips, clickable segments, hover details

3. **Theme Flexibility**
   - Dark/Light mode toggle, consistent palette, improved readability

4. **Responsive Design**
   - Adapts to screen size, scrollable, flexible layout

5. **User Experience**
   - Rounded design, smooth animations, intuitive navigation, profile & theme toggle

6. **Performance**
   - Memoized filtering/data transformation, responsive containers, efficient state updates, minimal re-renders

---

## Getting Started

### Backend (Flask)
1. Install dependencies:
   ```powershell
   pip install flask flask-cors mysql-connector-python
   ```
2. Start the Flask server:
   ```powershell
   python app.py
   ```
   - API available at `http://localhost:5000/api/data`

### Frontend (React)
1. Navigate to the frontend folder:
   ```powershell
   cd my-dashboard-app
   ```
2. Install dependencies:
   ```powershell
   npm install
   ```
3. Start the development server:
   ```powershell
   npm run dev
   ```
   - App available at `http://localhost:5173`

---

## Project Structure
```
app.py                # Flask backend
load_data.py          # Data loading script
my-dashboard-app/     # React frontend
  ├─ src/             # Source code
  ├─ package.json     # Frontend dependencies
  ├─ vite.config.js   # Vite config
  └─ ...
database.sql          # MySQL schema
```

---

## Screenshots
- Dark and light mode previews
<img width="1827" height="996" alt="Light_Mode" src="https://github.com/user-attachments/assets/43f21dd1-82a8-438e-b4c3-76012e663307" />
<img width="1898" height="1155" alt="Dark_Mode" src="https://github.com/user-attachments/assets/3305ef72-54a4-45c3-85c1-533fe00e828d" />


