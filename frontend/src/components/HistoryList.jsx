export default function HistoryList({ items }) {
  if (!items.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-200 bg-white/60 p-5 text-sm text-slate-500">
        Recent analyses will appear here after you run a prediction.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {items.map((item) => (
        <div
          key={item.id}
          className="rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-semibold text-ink">{item.fileName}</p>
              <p className="text-xs text-slate-500">{item.timestamp}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-slate-700">
              {item.prediction}
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-600">Confidence: {item.confidence}</p>
        </div>
      ))}
    </div>
  );
}
