import { useRef, useState } from "react";
import { FileText, Upload, CheckCircle2, Loader2, Eye } from "lucide-react";
import type { UploadedDocument } from "../types/intake";
import DocumentViewer from "./DocumentViewer";

const sampleExtractions: Record<string, string[]> = {
  default: ["Document received", "Legible", "No action required"],
  blood: ["Hemoglobin: 12.8 g/dL", "Blood glucose: 108 mg/dL", "WBC count: within normal range"],
  prescription: ["Amlodipine 5mg — once daily", "Paracetamol 500mg — as needed"],
};

function guessExtraction(name: string): string[] {
  const lower = name.toLowerCase();
  if (lower.includes("blood") || lower.includes("report")) return sampleExtractions.blood;
  if (lower.includes("prescription") || lower.includes("rx")) return sampleExtractions.prescription;
  return sampleExtractions.default;
}

function formatSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

interface DocumentUploadProps {
  documents: UploadedDocument[];
  onAdd: (doc: UploadedDocument) => void;
  onProcessed: (id: string) => void;
  title: string;
  subtitle: string;
  uploadLabel: string;
  processedLabel: string;
  processingLabel: string;
  viewLabel: string;
  closeLabel: string;
  sampleNote: string;
}

export default function DocumentUpload({
  documents,
  onAdd,
  onProcessed,
  title,
  subtitle,
  uploadLabel,
  processedLabel,
  processingLabel,
  viewLabel,
  closeLabel,
  sampleNote,
}: DocumentUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [viewing, setViewing] = useState<UploadedDocument | null>(null);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    Array.from(files).forEach((file) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      const doc: UploadedDocument = {
        id,
        name: file.name,
        type: file.type || "document",
        sizeLabel: formatSize(file.size),
        status: "processing",
        url: URL.createObjectURL(file),
      };
      onAdd(doc);

      // Simulated OCR — no real extraction is performed in this prototype.
      setTimeout(() => {
        onProcessed(id);
      }, 1400);
    });
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
        <p className="mt-1 text-sm text-ink-faint">{subtitle}</p>
      </div>

      <label className="flex touch-target cursor-pointer items-center justify-center gap-2 rounded-xl2 border-2 border-dashed border-teal-200 bg-teal-50/50 p-6 text-teal-700 transition-colors hover:bg-teal-50">
        <Upload size={18} />
        <span className="text-sm font-medium">{uploadLabel}</span>
        <input
          ref={inputRef}
          type="file"
          accept=".pdf,.jpg,.jpeg,.png"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>

      {documents.length > 0 && (
        <ul className="space-y-2.5">
          {documents.map((doc) => (
            <li key={doc.id} className="card flex items-center gap-3 p-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-600">
                <FileText size={18} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink">{doc.name}</p>
                <p className="text-xs text-ink-faint">
                  {doc.sizeLabel} ·{" "}
                  {doc.status === "processed" ? (
                    <span className="inline-flex items-center gap-1 text-teal-600">
                      <CheckCircle2 size={12} /> {processedLabel}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-ink-faint">
                      <Loader2 size={12} className="animate-spin" /> {processingLabel}
                    </span>
                  )}
                </p>
                {doc.status === "processed" && (
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {guessExtraction(doc.name).map((line) => (
                      <span
                        key={line}
                        className="rounded-full bg-paper px-2 py-0.5 text-[11px] font-medium text-ink-soft"
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              {doc.status === "processed" && doc.url && (
                <button
                  type="button"
                  onClick={() => setViewing(doc)}
                  className="touch-target flex shrink-0 items-center gap-1.5 rounded-full border border-teal-200 px-3.5 py-2 text-xs font-semibold text-teal-700 hover:bg-teal-50"
                >
                  <Eye size={13} />
                  {viewLabel}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <p className="text-xs italic text-ink-faint">Demo extraction — OCR integration planned.</p>

      <DocumentViewer
        document={viewing && viewing.url ? { name: viewing.name, url: viewing.url, type: viewing.type, isSample: viewing.isSample } : null}
        onClose={() => setViewing(null)}
        closeLabel={closeLabel}
        sampleNote={sampleNote}
      />
    </div>
  );
}
