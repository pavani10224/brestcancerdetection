export default function UploadZone({
  isDragging,
  onDragEnter,
  onDragLeave,
  onDragOver,
  onDrop,
  onFileSelect,
  error
}) {
  return (
    <label
      className={`group relative flex min-h-64 cursor-pointer flex-col items-center justify-center rounded-[2rem] border-2 border-dashed px-6 py-10 text-center transition-all duration-300 ${
        isDragging
          ? "border-medical-500 bg-medical-50 shadow-soft"
          : "border-medical-200 bg-white/70 hover:border-medical-400 hover:bg-white"
      }`}
      onDragEnter={onDragEnter}
      onDragLeave={onDragLeave}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <input
        type="file"
        accept=".jpg,.jpeg,.png,image/png,image/jpeg"
        className="hidden"
        onChange={onFileSelect}
      />
      <div className="mb-5 rounded-full bg-medical-100 p-5 text-medical-700 transition-transform duration-300 group-hover:scale-105">
        <svg className="h-9 w-9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M12 16V4m0 0 4 4m-4-4-4 4" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M4 16.5A3.5 3.5 0 0 0 7.5 20H17a3 3 0 0 0 .4-5.97A5.5 5.5 0 0 0 6.77 12.6 4 4 0 0 0 4 16.5Z"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h2 className="max-w-sm text-xl font-semibold text-ink">
        Please drop your scans here or click to upload
      </h2>
      <p className="mt-3 max-w-md text-sm leading-6 text-slate-500">
        Supports JPG, JPEG, and PNG files up to 5MB. Drag and drop a breast ultrasound scan or browse manually.
      </p>
      {error ? <p className="mt-4 text-sm font-medium text-rose-600">{error}</p> : null}
    </label>
  );
}
