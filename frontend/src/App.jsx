import { useEffect, useRef, useState } from "react";
import HistoryList from "./components/HistoryList";
import LoadingSpinner from "./components/LoadingSpinner";
import ResultBadge from "./components/ResultBadge";
import UploadZone from "./components/UploadZone";
import { predictScan } from "./utils/api";
import { formatConfidence, validateImageFile } from "./utils/fileValidation";

const MAX_HISTORY_ITEMS = 5;

function createPreview(file) {
  return URL.createObjectURL(file);
}

export default function App() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const dragCounterRef = useRef(0);

  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  function handleFile(file) {
    const validationError = validateImageFile(file);

    if (validationError) {
      setError(validationError);
      setSelectedFile(null);
      setResult(null);
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl("");
      }
      return;
    }

    const newPreview = createPreview(file);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }

    setSelectedFile(file);
    setPreviewUrl(newPreview);
    setError("");
    setResult(null);
  }

  function handleDragEnter(event) {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current += 1;
    setIsDragging(true);
  }

  function handleDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    dragCounterRef.current -= 1;
    if (dragCounterRef.current <= 0) {
      setIsDragging(false);
      dragCounterRef.current = 0;
    }
  }

  function handleDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
  }

  function handleDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    dragCounterRef.current = 0;

    const file = event.dataTransfer.files?.[0];
    if (file) {
      handleFile(file);
    }
  }

  function handleFileSelect(event) {
    const file = event.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }

  async function handleAnalyze() {
    if (!selectedFile) {
      setError("Please upload a valid scan image before analysis.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const payload = await predictScan(selectedFile);
      const formattedResult = {
        prediction: payload.prediction,
        confidence: formatConfidence(payload.confidence),
        modelSource: payload.model_source,
        note: payload.note
      };

      setResult(formattedResult);
      setHistory((current) => [
        {
          id: `${selectedFile.name}-${Date.now()}`,
          fileName: selectedFile.name,
          prediction: payload.prediction,
          confidence: formatConfidence(payload.confidence),
          timestamp: new Date().toLocaleString()
        },
        ...current
      ].slice(0, MAX_HISTORY_ITEMS));
    } catch (requestError) {
      setError(requestError.message || "Something went wrong while analyzing the image.");
      setResult(null);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden text-ink">
      <div className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-medical-200/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-cyan-100/70 blur-3xl" />

      <main className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 py-8 sm:px-6 lg:px-8">
        <header className="animate-fadeUp py-6 text-center">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-3xl bg-white/80 shadow-soft">
            <div className="animate-float rounded-2xl bg-medical-100 p-3 text-medical-700">
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 3c-2.4 0-4.5 1.57-5.21 3.81A4.73 4.73 0 0 0 3 11.33C3 16.1 7.06 20 12 20s9-3.9 9-8.67a4.73 4.73 0 0 0-3.79-4.52A5.47 5.47 0 0 0 12 3Z" />
                <path d="M9.75 12.25 11.2 13.7l3.2-3.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Breast Cancer Detection System</h1>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-7 text-slate-600 sm:text-lg">
            AI-assisted classification of breast scan images with upload validation, rapid preview, confidence scoring,
            and a backend pipeline ready for real machine learning model integration.
          </p>
        </header>

        <section className="grid flex-1 gap-6 py-4 lg:grid-cols-[1.15fr,0.85fr]">
          <div className="glass-panel animate-fadeUp rounded-[2rem] border border-white/60 p-5 shadow-soft sm:p-7">
            <UploadZone
              isDragging={isDragging}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
              onFileSelect={handleFileSelect}
              error={error}
            />

            {previewUrl ? (
              <div className="mt-6 grid gap-5 rounded-[2rem] border border-slate-200 bg-white/80 p-4 sm:grid-cols-[0.95fr,1.05fr]">
                <div className="overflow-hidden rounded-3xl bg-slate-100">
                  <img src={previewUrl} alt="Selected scan preview" className="h-full w-full object-cover" />
                </div>
                <div className="flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.24em] text-medical-700">Image Preview</p>
                    <h2 className="mt-2 text-2xl font-semibold">{selectedFile?.name}</h2>
                    <p className="mt-3 text-sm leading-6 text-slate-600">
                      Review the scan preview, then run analysis to generate a predicted class and confidence score from
                      the backend model service.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={handleAnalyze}
                    disabled={isLoading || !selectedFile}
                    className="inline-flex items-center justify-center rounded-2xl bg-medical-600 px-5 py-3 text-base font-semibold text-white transition-all duration-300 hover:bg-medical-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    {isLoading ? "Analyzing..." : "Analyze"}
                  </button>
                </div>
              </div>
            ) : null}
          </div>

          <div className="space-y-6">
            <div className="glass-panel animate-fadeUp rounded-[2rem] border border-white/60 p-6 shadow-soft">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-medical-700">Latest Result</p>
              <div className="mt-4 min-h-40">
                {isLoading ? (
                  <LoadingSpinner />
                ) : result ? (
                  <div className="space-y-4">
                    <ResultBadge prediction={result.prediction} confidence={result.confidence} />
                    <div className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-600">
                      <p>
                        <span className="font-semibold text-slate-700">Inference source:</span> {result.modelSource}
                      </p>
                      <p className="mt-2">{result.note}</p>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-3xl border border-dashed border-slate-200 bg-white/60 p-5 text-sm leading-6 text-slate-500">
                    Upload a scan and click Analyze to view the predicted class, confidence score, and system notes.
                  </div>
                )}
              </div>
            </div>

            <div className="glass-panel animate-fadeUp rounded-[2rem] border border-white/60 p-6 shadow-soft">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.24em] text-medical-700">Recent Results</p>
                  <h2 className="mt-2 text-2xl font-semibold">Analysis History</h2>
                </div>
              </div>
              <HistoryList items={history} />
            </div>
          </div>
        </section>

        <footer className="mt-8 rounded-[2rem] border border-white/60 bg-white/75 px-6 py-5 text-center text-sm leading-6 text-slate-600 shadow-soft">
          Educational use only. This Breast Cancer Detection System does not replace professional medical advice,
          diagnosis, or treatment.
        </footer>
      </main>
    </div>
  );
}
