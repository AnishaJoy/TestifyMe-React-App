# TestifyMe React Migration

This project is a migration of the legacy TestifyMe COVID-19 prediction app to a modern React + Flask stack.

## Tech Stack
- **Frontend**: React (Vite), React Router, Chart.js, Axios
- **Backend**: Flask, Flask-CORS, Scikit-learn
- **Design**: Maintained from original project (No Bootstrap library used)

## Folder Structure
```
TestifyMe_react/
├── backend/            # Flask API, ML Model
└── frontend/           # React App
```

## How to Run

### 1. Backend
```bash
cd backend
# Create virtual env if needed
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
```
Backend will run at `http://localhost:5000`.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
Frontend will run at `http://localhost:5173`.

## Notes
- The ML model requires specific feature ordering: `[cough, fever, sore_throat, shortness_of_breath, head_ache, contact, other]`.
- All assets are served from the `public/static` folder.
