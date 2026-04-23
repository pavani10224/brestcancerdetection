# Breast Cancer Detection System

Modern web application for AI-based classification of breast scan images with a React frontend and FastAPI backend.

## Project structure

```text
cancerimages/
├── archive/
│   └── Dataset_BUSI_with_GT/
├── backend/
│   ├── app/
│   │   ├── services/
│   │   ├── config.py
│   │   ├── main.py
│   │   └── schemas.py
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
└── README.md
```

## Frontend features

- Responsive React interface with Tailwind CSS
- Drag-and-drop and manual upload support
- File validation for `.jpg`, `.jpeg`, and `.png` under 5MB
- Image preview and disabled state until analysis is possible
- Loading spinner, animated transitions, result cards, and recent history
- Visual cues for `normal`, `benign`, and `malignant`
- Warning message for malignant predictions
- Educational disclaimer footer

## Backend features

- FastAPI endpoint at `POST /predict`
- Modular image preprocessing and prediction services
- Preprocessing pipeline:
  - Resize to `224x224`
  - Convert to RGB
  - Normalize pixel values to `[0, 1]`
  - Format as batch-first input
- Real-model integration point via `backend/models/breast_cancer_model.pkl`
- Placeholder prediction logic when no trained model is present
- Dataset health endpoint at `GET /health`

## Placeholder model behavior

If no trained model file is available, the backend uses a mock strategy:

1. If the uploaded filename contains `benign`, `malignant`, or `normal`, that label is returned.
2. Otherwise, a deterministic brightness-based fallback is used for development.

This lets you test BUSI dataset images immediately while keeping the code ready for a real model.

## Real ML model integration

Replace the placeholder by:

1. Exporting your trained model artifact into `backend/models/`
2. Updating `app/services/model_service.py` to load the correct framework artifact
3. Updating `PredictionService._predict_with_model()` to run inference and map probabilities to:
   - `benign`
   - `malignant`
   - `normal`

With a properly trained model and high-quality preprocessing/training data, performance can reasonably approach the requested 85-90% range, but actual accuracy will depend on dataset quality, split strategy, augmentation, class balance, and evaluation rigor.

## Run locally

### Backend

```powershell
cd backend
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Notes

- The dataset already in `archive/Dataset_BUSI_with_GT` is referenced by the backend.
- Mask files are ignored in the dataset summary.
- This tool is for educational purposes only and is not a substitute for professional medical advice.
