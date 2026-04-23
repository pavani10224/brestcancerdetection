from io import BytesIO

import numpy as np
from PIL import Image

from app.config import IMAGE_SIZE


def preprocess_image(image_bytes: bytes) -> np.ndarray:
    """Resize to 224x224, normalize pixels, and return batch-first input."""
    with Image.open(BytesIO(image_bytes)) as image:
        image = image.convert("RGB")
        image = image.resize(IMAGE_SIZE)
        image_array = np.asarray(image, dtype=np.float32) / 255.0

    return np.expand_dims(image_array, axis=0)
