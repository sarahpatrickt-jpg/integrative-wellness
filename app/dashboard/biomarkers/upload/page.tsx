export default function BiomarkerUploadPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl mb-2">Upload Blood Work</h1>
      <p className="text-[var(--foreground-muted)] mb-8">
        Upload a photo or PDF of your lab results. Our AI will extract your biomarkers automatically.
      </p>
      <div className="glass-card p-12 text-center border-2 border-dashed border-[var(--glass-border)]">
        <svg className="w-12 h-12 mx-auto mb-4 text-[var(--foreground-dim)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
        <p className="text-[var(--foreground-muted)] mb-2">
          Drag and drop your lab report here
        </p>
        <p className="text-xs text-[var(--foreground-dim)]">
          Supports JPEG, PNG, and PDF (max 10MB)
        </p>
      </div>
    </div>
  );
}
