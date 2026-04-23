const stylesByPrediction = {
  normal: {
    badge: "bg-emerald-100 text-emerald-800 ring-emerald-200",
    panel: "border-emerald-200 bg-emerald-50/90",
    accent: "text-emerald-700"
  },
  benign: {
    badge: "bg-amber-100 text-amber-800 ring-amber-200",
    panel: "border-amber-200 bg-amber-50/90",
    accent: "text-amber-700"
  },
  malignant: {
    badge: "bg-rose-100 text-rose-800 ring-rose-200",
    panel: "border-rose-200 bg-rose-50/90",
    accent: "text-rose-700"
  }
};

export default function ResultBadge({ prediction, confidence }) {
  const style = stylesByPrediction[prediction] || stylesByPrediction.normal;

  return (
    <div className={`rounded-3xl border p-5 shadow-sm transition-all ${style.panel}`}>
      <div className="flex flex-wrap items-center gap-3">
        <span className={`rounded-full px-4 py-1.5 text-sm font-semibold uppercase tracking-wide ring-1 ${style.badge}`}>
          {prediction}
        </span>
        <span className="text-sm font-medium text-slate-600">
          Confidence: <strong className={style.accent}>{confidence}</strong>
        </span>
      </div>
      {prediction === "malignant" ? (
        <p className="mt-3 text-sm text-rose-800">
          Warning: This scan may indicate malignancy. Please consult a qualified medical professional.
        </p>
      ) : (
        <p className="mt-3 text-sm text-slate-600">
          Review the result alongside clinical context. This tool is intended for educational use.
        </p>
      )}
    </div>
  );
}
