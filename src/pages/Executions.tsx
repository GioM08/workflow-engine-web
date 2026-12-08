import { Station, Status } from "../components/Icons";
import type { NodeType } from "../types";

// Sample data. Replace it with GET /api/executions when the engine provides that resource.
const steps: [NodeType, string, string, string, boolean?][] = [
  ["Event", "signup", "Received user.registered", "07:14:00"],
  ["Timer", "wait", "Waited 2 hours", "09:14:00"],
  ["Action", "check", "Attempt 1: webhook returned 503", "09:14:01", true],
  ["Action", "check", "Attempt 2: webhook returned 200", "09:15:01"],
  ["Condition", "is_active", "active is false, followed \"no\"", "09:15:02"],
  ["Action", "remind", "Email sent", "09:15:03"],
  ["Action", "support", "SMS sent", "09:15:04"],
];

export function Executions() {
  return (
    <main className="page">
      <div className="page-body executions">
        <h1>Executions</h1>
        <p className="notice"><strong>Sample data.</strong> The engine does not run workflows yet. This page shows how the history will look.</p>
        <section className="panel">
          <header>
            <div><h2>user.registered</h2><p>evt-1042, version 1, finished in 2 h 1 min</p></div>
            <Status value="Completed" />
          </header>
          <ol className="timeline">
            {steps.map(([type, id, text, time, failed], index) => (
              <li key={index} className={failed ? "failed" : ""}>
                <Station type={type} /><div><code>{id}</code><p>{text}</p></div><time>{time}</time>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </main>
  );
}
