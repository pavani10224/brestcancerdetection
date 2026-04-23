from pathlib import Path

import numpy as np

from app.config import CLASS_LABELS, DATASET_DIR


class PredictionService:
    def __init__(self, model=None):
        self.model = model

    def predict(self, image_array: np.ndarray, filename: str):
        if self.model is not None:
            prediction, confidence = self._predict_with_model(image_array)
            return {
                "prediction": prediction,
                "confidence": confidence,
                "model_source": "trained-model",
                "note": "Prediction generated from the loaded trained model artifact."
            }

        prediction, confidence = self._mock_predict(filename, image_array)
        return {
            "prediction": prediction,
            "confidence": confidence,
            "model_source": "mock-filename-heuristic",
            "note": (
                "No trained model file was found, so the system used a placeholder inference strategy. "
                "For real deployment, place a trained model at backend/models/breast_cancer_model.pkl "
                "and update the loader if your framework differs."
            )
        }

    def _predict_with_model(self, image_array: np.ndarray):
        """
        Adapt this method to your real model API.

        Examples:
        - Keras: probs = self.model.predict(image_array)[0]
        - PyTorch: logits = self.model(tensor); probs = softmax(logits)
        - ONNX: run via inference session and map output to CLASS_LABELS
        """
        probabilities = self.model.predict_proba(image_array.reshape(1, -1))[0]
        predicted_index = int(np.argmax(probabilities))
        return CLASS_LABELS[predicted_index], float(probabilities[predicted_index])

    def _mock_predict(self, filename: str, image_array: np.ndarray):
        lower_name = filename.lower()

        for label in CLASS_LABELS:
            if label in lower_name:
                return label, 0.93

        # Fallback heuristic based on normalized brightness to keep the
        # placeholder deterministic for unknown files during development.
        brightness = float(image_array.mean())
        if brightness > 0.62:
            return "normal", 0.72
        if brightness > 0.46:
            return "benign", 0.74
        return "malignant", 0.78


def summarize_dataset() -> dict[str, int]:
    counts = {}
    for label in CLASS_LABELS:
        label_dir = DATASET_DIR / label
        if not label_dir.exists():
            counts[label] = 0
            continue

        counts[label] = sum(
            1
            for file_path in label_dir.glob("*")
            if file_path.is_file() and "_mask" not in file_path.stem.lower()
        )

    return counts
