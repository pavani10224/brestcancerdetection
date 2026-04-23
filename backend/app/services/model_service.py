import pickle
from pathlib import Path
from typing import Any

from app.config import MODEL_PATH


def load_model(model_path: Path = MODEL_PATH) -> Any | None:
    """
    Load a trained model from disk.

    Replace the current placeholder model file path with your exported
    TensorFlow, PyTorch, ONNX, or scikit-learn artifact when available.
    """
    if not model_path.exists():
        return None

    with model_path.open("rb") as model_file:
        return pickle.load(model_file)
