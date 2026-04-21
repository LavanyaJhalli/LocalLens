import { useEffect, useState } from "react";
import api from "../api/api";
import IssueCard from "../components/IssueCard";
import IssueMap from "../components/IssueMap";
import LiveUpdatesPanel from "../components/LiveUpdatesPanel";
import { useIssueSocket } from "../hooks/useIssueSocket";

function DashboardPage() {
  const [issues, setIssues] = useState([]);
  const [liveUpdates, setLiveUpdates] = useState([]);

  const loadIssues = async () => {
    const { data } = await api.get("/issues/me");
    setIssues(data);
  };

  useIssueSocket({
    onStatusUpdate: (updatedIssue) => {
      setIssues((current) =>
        current.map((issue) => (issue._id === updatedIssue._id ? updatedIssue : issue))
      );
    },
    onNotification: (notification) => {
      setLiveUpdates((current) => [notification, ...current].slice(0, 5));
    }
  });

  useEffect(() => {
    loadIssues();
  }, []);

  return (
    <section className="space-y-6">
      <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <div className="surface-card p-6 sm:p-8">
          <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-civic-700">
                Personal overview
              </p>
              <h1 className="section-title">My issue locations</h1>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                This map focuses only on the issues you have reported so you can track them in
                context.
              </p>
            </div>
            <div className="rounded-2xl bg-civic-50 px-4 py-3 text-sm font-semibold text-civic-700">
              {issues.length} issue{issues.length === 1 ? "" : "s"} tracked
            </div>
          </div>
          <IssueMap
            issues={issues}
            readOnly
            height={400}
            emptyMessage="No mapped issues yet. Report an issue to see it here."
          />
        </div>
        <LiveUpdatesPanel updates={liveUpdates} />
      </div>
      <div className="grid gap-5">
        {issues.map((issue) => (
          <IssueCard key={issue._id} issue={issue} />
        ))}
      </div>
    </section>
  );
}

export default DashboardPage;
