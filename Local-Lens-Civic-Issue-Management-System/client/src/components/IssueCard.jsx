const statusStyles = {
  OPEN: "bg-amber-100 text-amber-700 ring-1 ring-amber-200",
  UNDER_REVIEW: "bg-sky-100 text-sky-700 ring-1 ring-sky-200",
  IN_PROGRESS: "bg-civic-100 text-civic-700 ring-1 ring-civic-200",
  RESOLVED: "bg-emerald-100 text-emerald-700 ring-1 ring-emerald-200"
};

function IssueCard({ issue, action }) {
  return (
    <article className="surface-card space-y-5 p-6 transition duration-200 hover:-translate-y-0.5 hover:shadow-[0_18px_70px_rgba(15,23,42,0.1)]">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <h3 className="text-xl font-bold tracking-tight text-slate-950">{issue.title}</h3>
          <p className="text-sm leading-6 text-slate-600">{issue.description}</p>
        </div>
        <span
          className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${
            statusStyles[issue.status] || "bg-slate-100 text-slate-700 ring-1 ring-slate-200"
          }`}
        >
          {issue.status}
        </span>
      </div>
      <div className="grid gap-4 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Location
          </p>
          <p className="mt-2 text-sm font-medium text-slate-700">{issue.location.address}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Pincode
          </p>
          <p className="mt-2 text-sm font-medium text-slate-700">{issue.location.pincode}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Category
          </p>
          <p className="mt-2 text-sm font-medium text-slate-700">{issue.category}</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-slate-400">
            Severity
          </p>
          <p className="mt-2 text-sm font-medium text-slate-700">{issue.severity}</p>
        </div>
      </div>
      {action}
    </article>
  );
}

export default IssueCard;
