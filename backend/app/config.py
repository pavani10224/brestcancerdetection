from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent
PROJECT_ROOT = BASE_DIR.parent
DATASET_DIR = PROJECT_ROOT / "archive" / "Dataset_BUSI_with_GT"
MODEL_PATH = PROJECT_ROOT / "backend" / "models" / "breast_cancer_model.pkl"

ALLOWED_EXTENSIONS = {".jpg", ".jpeg", ".png"}
MAX_FILE_SIZE = 5 * 1024 * 1024
IMAGE_SIZE = (224, 224)
CLASS_LABELS = ["benign", "malignant", "normal"]
