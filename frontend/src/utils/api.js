export async function predictScan(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch("/predict", {
    method: "POST",
    body: formData
  });

  const payload = await response.json().catch(() => {
    throw new Error("The server returned an unreadable response.");
  });

  if (!response.ok) {
    throw new Error(payload.detail || "Prediction request failed.");
  }

  return payload;
}
