import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <section className="space-y-6">
      <div className="surface-card overflow-hidden p-6 sm:p-8 lg:p-10">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div className="space-y-6">
            <div className="inline-flex rounded-full border border-civic-100 bg-civic-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-civic-700">
              Modern civic issue management
            </div>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                Resolve city issues faster with a calmer, smarter civic workspace.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
                Local Lens helps residents report issues with location-aware forms while
                civic teams monitor, triage, and update every complaint through one clean
                operational dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/report" className="primary-button">
                Report an issue
              </Link>
              <Link to="/dashboard" className="secondary-button">
                Open dashboard
              </Link>
            </div>
            <div className="grid gap-4 pt-2 sm:grid-cols-3">
              {[
                ["Real-time", "Live status updates for reporters and admins"],
                ["Location-aware", "Geolocation and pincode-assisted reporting"],
                ["Actionable", "Clear ownership and resolution tracking"]
              ].map(([title, copy]) => (
                <div key={title} className="rounded-2xl border border-slate-200/70 bg-white/70 p-4">
                  <p className="text-sm font-semibold text-slate-900">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="soft-panel relative overflow-hidden p-6">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-br from-civic-500/20 to-sky-500/10 blur-2xl" />
            <div className="relative space-y-6">
              <div className="inline-flex rounded-full border border-civic-100 bg-civic-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-civic-700">
                Designed for fast civic response
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-bold tracking-tight text-slate-950">
                  A calmer control center for reporting and resolving local issues.
                </h2>
                <p className="text-sm leading-7 text-slate-600 sm:text-base">
                  Residents can submit issues with smarter location capture, while teams get
                  clearer dashboards, real-time updates, and a better way to coordinate
                  resolution.
                </p>
              </div>
              <div className="grid gap-3">
                {[
                  "Location-aware issue submission",
                  "Real-time status visibility for residents",
                  "Admin overview built for faster triage"
                ].map((item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-slate-200/70 bg-white/80 px-4 py-3 text-sm font-medium text-slate-700"
                  >
                    {item}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default LandingPage;
