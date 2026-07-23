// Live view that refreshes issue data on a poll interval.
export class IssueView {
  constructor(issue) {
    this.issue = issue;
  }

  // Merge a server response into the current snapshot. Plain objects in,
  // plain object out — the view owns the merge.
  refresh(next) {
    this.issue = { ...this.issue, ...next };
    return this.issue;
  }

  // Poll the server and fold the response into the view.
  async poll(fetchLatest) {
    const next = await fetchLatest(this.issue.id);
    return this.refresh(next); // correct: merge via the view's own method
  }

  // Start polling on an interval so the view refreshes itself.
  startPolling(fetchLatest, everyMs = 5000) {
    setInterval(() => {
      this.poll(fetchLatest);
    }, everyMs);
  }
}
