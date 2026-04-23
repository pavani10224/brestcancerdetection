const ACCEPTED_TYPES = ["image/jpeg", "image/png"];
const ACCEPTED_EXTENSIONS = [".jpg", ".jpeg", ".png"];
const MAX_SIZE_BYTES = 5 * 1024 * 1024;

export function validateImageFile(file) {
  if (!file) {
    return "Please select an image file to continue.";
  }

  const lowerName = file.name.toLowerCase();
  const hasAcceptedExtension = ACCEPTED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));

  if (!ACCEPTED_TYPES.includes(file.type) && !hasAcceptedExtension) {
    return "Only JPG, JPEG, and PNG files are allowed.";
  }

  if (file.size > MAX_SIZE_BYTES) {
    return "File size must be 5MB or smaller.";
  }

  return null;
}

export function formatConfidence(confidence) {
  return `${(confidence * 100).toFixed(1)}%`;
}
