from pydantic import BaseModel, Field


class PredictionResponse(BaseModel):
    prediction: str = Field(..., examples=["benign"])
    confidence: float = Field(..., ge=0.0, le=1.0)
    model_source: str = Field(..., examples=["mock-filename-heuristic"])
    note: str
