export default function BiomarkersPage() {
  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl mb-2">Biomarkers</h1>
      <p className="text-[var(--foreground-muted)] mb-8">
        Your blood work history and trends
      </p>
      <div className="glass-card p-12 text-center">
        <p className="text-[var(--foreground-dim)]">
          No biomarker data yet. Upload your first lab report to get started.
        </p>
        <a
          href="/biomarkers/upload"
          className="inline-block mt-4 px-6 py-2.5 rounded-[var(--radius-md)] bg-[var(--accent-primary)] text-[var(--background)] text-sm font-medium hover:opacity-90 transition-opacity"
        >
          Upload Blood Work
        </a>
      </div>
    </div>
  );
}
