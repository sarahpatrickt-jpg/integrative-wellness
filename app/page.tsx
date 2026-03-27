import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="flex items-center justify-between px-8 py-5">
        <div>
          <span className="text-lg font-serif">
            Integrative{" "}
            <span className="text-[var(--accent-primary)]">Wellness</span>
          </span>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/signup"
            className="text-sm px-5 py-2 rounded-[var(--radius-md)] bg-[var(--accent-primary)] text-[var(--background)] font-medium hover:opacity-90 transition-opacity"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="flex-1 flex items-center justify-center px-8">
        <div className="max-w-3xl text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent-primary)] mb-6">
            Genetic Intelligence Platform
          </p>
          <h1 className="text-5xl md:text-6xl leading-tight mb-6">
            Your Biology,
            <br />
            <span className="text-[var(--accent-primary)]">Decoded</span>
          </h1>
          <p className="text-lg text-[var(--foreground-muted)] max-w-xl mx-auto mb-10 leading-relaxed">
            Cross-reference your DNA, blood work, daily habits, and wearable
            data in one clinical dashboard. Understand what your body is actually
            telling you.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link
              href="/signup"
              className="px-8 py-3 rounded-[var(--radius-md)] bg-[var(--accent-primary)] text-[var(--background)] font-medium hover:opacity-90 transition-opacity"
            >
              Start Your Blueprint
            </Link>
            <Link
              href="/login"
              className="px-8 py-3 rounded-[var(--radius-md)] border border-[var(--glass-border)] text-[var(--foreground-muted)] hover:text-[var(--foreground)] hover:bg-[var(--background-elevated)] transition-colors"
            >
              Sign In
            </Link>
          </div>
        </div>
      </main>

      {/* Feature Cards */}
      <section className="px-8 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="glass-card-sm p-6">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-primary-muted)] flex items-center justify-center mb-4">
              <svg
                className="w-4 h-4 text-[var(--accent-primary)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5"
                />
              </svg>
            </div>
            <h3 className="text-sm font-sans font-medium mb-2">
              AI Lab Scanner
            </h3>
            <p className="text-xs text-[var(--foreground-dim)] leading-relaxed">
              Upload blood work photos. AI extracts every marker with clinical
              precision and zero hallucination.
            </p>
          </div>

          <div className="glass-card-sm p-6">
            <div className="w-8 h-8 rounded-lg bg-[var(--accent-warm-muted)] flex items-center justify-center mb-4">
              <svg
                className="w-4 h-4 text-[var(--accent-warm)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                />
              </svg>
            </div>
            <h3 className="text-sm font-sans font-medium mb-2">
              Genetic Insights
            </h3>
            <p className="text-xs text-[var(--foreground-dim)] leading-relaxed">
              MTHFR, COMT, VDR and more. Your DNA variants translated into
              actionable daily decisions.
            </p>
          </div>

          <div className="glass-card-sm p-6">
            <div className="w-8 h-8 rounded-lg bg-[rgba(96,165,250,0.15)] flex items-center justify-center mb-4">
              <svg
                className="w-4 h-4 text-[var(--severity-info)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126z"
                />
              </svg>
            </div>
            <h3 className="text-sm font-sans font-medium mb-2">
              Safety Engine
            </h3>
            <p className="text-xs text-[var(--foreground-dim)] leading-relaxed">
              Real-time red flags when your labs, genetics, and symptoms create
              compounding risk patterns.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--glass-border)] px-8 py-6">
        <p className="text-center text-xs text-[var(--foreground-dim)]">
          Integrative Wellness: Genetic Intelligence is not a substitute for
          professional medical advice.
        </p>
      </footer>
    </div>
  );
}
