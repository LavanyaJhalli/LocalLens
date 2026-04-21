function LiveUpdatesPanel({ updates }) {
  if (!updates.length) {
    return (
      <div className="surface-card p-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">Live updates</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          You will see real-time status changes for your issues here.
        </p>
      </div>
    );
  }

  return (
    <div className="surface-card p-6">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold tracking-tight text-slate-950">Live updates</h2>
        <span className="rounded-full bg-civic-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-civic-700">
          Realtime
        </span>
      </div>
      <div className="grid gap-3">
        {updates.map((update) => (
          <article
            key={update.issueId + update.updatedAt}
            className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition duration-200 hover:border-civic-200 hover:bg-civic-50/60"
          >
            <strong className="text-sm font-semibold text-slate-900">{update.title}</strong>
            <p className="mt-2 text-sm leading-6 text-slate-600">{update.message}</p>
            <span className="mt-3 inline-block text-xs font-medium uppercase tracking-[0.18em] text-slate-400">
              {new Date(update.updatedAt).toLocaleString()}
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}

export default LiveUpdatesPanel;
