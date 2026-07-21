# james-sre-demo

A tiny demo service that **James** (AI SRE) watches. Used to show how James
correlates a **Sentry error** with the **GitHub PR that shipped it** — one
unified incident view in Slack, not two disconnected dashboards.

- `scripts/views.js` — a live issue view that polls the server on an interval.
