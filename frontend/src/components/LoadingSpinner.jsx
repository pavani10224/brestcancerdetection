export default function LoadingSpinner() {
  return (
    <div className="flex items-center gap-3 text-medical-700">
      <div className="relative h-10 w-10">
        <span className="absolute inset-0 rounded-full bg-medical-200 animate-pulseRing" />
        <span className="absolute inset-1 rounded-full border-4 border-medical-500 border-t-transparent animate-spin" />
      </div>
      <div>
        <p className="font-semibold">Processing scan...</p>
        <p className="text-sm text-slate-500">Running image preprocessing and classification.</p>
      </div>
    </div>
  );
}
