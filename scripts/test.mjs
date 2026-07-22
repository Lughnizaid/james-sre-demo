// Minimal smoke test for IssueView.poll — CI fails if the merge path breaks.
import { IssueView } from "./views.js";

const view = new IssueView({ id: 1, title: "old" });
const merged = await view.poll(async (id) => ({ title: "new", id }));

if (merged.title !== "new" || merged.id !== 1) {
  console.error("FAIL: poll() did not merge the server response correctly:", merged);
  process.exit(1);
}
console.log("OK: IssueView.poll merges correctly");
