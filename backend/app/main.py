from pathlib import Path

from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from app.config import ALLOWED_EXTENSIONS, DATASET_DIR, MAX_FILE_SIZE
from app.schemas import PredictionResponse
from app.services.model_service import load_model
from app.services.predictor import PredictionService, summarize_dataset
from app.services.preprocess import preprocess_image

app = FastAPI(
    title="Breast Cancer Detection System API",
    description="API for classifying breast scan images as benign, malignant, or normal.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

prediction_service = PredictionService(model=load_model())


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "dataset_available": DATASET_DIR.exists(),
        "dataset_summary": summarize_dataset()
    }


@app.post("/predict", response_model=PredictionResponse)
async def predict(file: UploadFile = File(...)):
    extension = Path(file.filename or "").suffix.lower()
    if extension not in ALLOWED_EXTENSIONS:
        raise HTTPException(status_code=400, detail="Only .jpg, .jpeg, and .png files are supported.")

    file_bytes = await file.read()
    if not file_bytes:
        raise HTTPException(status_code=400, detail="Uploaded file is empty.")

    if len(file_bytes) > MAX_FILE_SIZE:
        raise HTTPException(status_code=400, detail="File size must be 5MB or smaller.")

    try:
        image_array = preprocess_image(file_bytes)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Unable to process the image: {exc}") from exc

    try:
        return prediction_service.predict(image_array=image_array, filename=file.filename or "uploaded-image")
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Prediction failed: {exc}") from exc
