export default function FoodLogPage() {
  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl mb-2">Log Food</h1>
      <p className="text-[var(--foreground-muted)] mb-8">
        Describe what you ate or upload a photo
      </p>
      <div className="glass-card p-6">
        <textarea
          placeholder="e.g., 1 cup white rice with 4oz grilled salmon and steamed broccoli"
          className="w-full h-32 px-4 py-3 rounded-[var(--radius-md)] bg-[var(--background)] border border-[var(--glass-border)] text-[var(--foreground)] placeholder:text-[var(--foreground-dim)] focus:outline-none focus:border-[var(--accent-primary)] transition-colors resize-none"
        />
        <div className="flex items-center justify-between mt-4">
          <button className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors cursor-pointer flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0z" />
            </svg>
            Upload photo
          </button>
          <button className="px-6 py-2.5 rounded-[var(--radius-md)] bg-[var(--accent-primary)] text-[var(--background)] text-sm font-medium hover:opacity-90 transition-opacity cursor-pointer">
            Analyze
          </button>
        </div>
      </div>
    </div>
  );
}
