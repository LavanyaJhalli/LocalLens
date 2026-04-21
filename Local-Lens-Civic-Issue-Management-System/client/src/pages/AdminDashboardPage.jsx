import { useEffect, useState } from "react";
import api from "../api/api";
import IssueCard from "../components/IssueCard";
import IssueMap from "../components/IssueMap";

function AdminDashboardPage() {
  const [issues, setIssues] = useState([]);

  const loadIssues = async () => {
    const { data } = await api.get("/issues");
    setIssues(data);
  };

  useEffect(() => {
    loadIssues();
  }, []);

  const updateStatus = async (id, status) => {
    const { data } = await api.patch(`/issues/${id}/status`, { status });
    setIssues((current) => current.map((issue) => (issue._id === id ? data : issue)));
  };

  return (
    <section className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="surface-card p-6 sm:p-8">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-civic-700">
                Admin command view
              </p>
              <h1 className="section-title">All issue locations</h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Review the overall complaint footprint and update issue statuses from one
                operational view.
              </p>
            </div>
            <div className="rounded-2xl bg-sky-50 px-4 py-3 text-sm font-semibold text-sky-700">
              {issues.length} total issue{issues.length === 1 ? "" : "s"}
            </div>
          </div>
          <IssueMap issues={issues} readOnly height={400} emptyMessage="No issues have been reported yet." />
        </div>
        <div className="surface-card p-6">
          <h2 className="text-xl font-bold tracking-tight text-slate-950">Status workflow</h2>
          <div className="mt-4 space-y-4">
            {[
              ["Under review", "Initial validation and ownership assignment."],
              ["In progress", "Field team or department is actively resolving the issue."],
              ["Resolved", "Work is complete and the resident is notified in real time."]
            ].map(([title, copy]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="text-sm font-semibold text-slate-900">{title}</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">{copy}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid gap-5">
        {issues.map((issue) => (
          <IssueCard
            key={issue._id}
            issue={issue}
            action={
              <div className="flex flex-wrap gap-3 pt-1">
                {["UNDER_REVIEW", "IN_PROGRESS", "RESOLVED"].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => updateStatus(issue._id, status)}
                    className="secondary-button px-4 py-2.5 text-sm"
                  >
                    {status.replaceAll("_", " ")}
                  </button>
                ))}
              </div>
            }
          />
        ))}
      </div>
    </section>
  );
}

export default AdminDashboardPage;
