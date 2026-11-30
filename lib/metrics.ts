import client from "prom-client";

declare global {
  // eslint-disable-next-line no-var
  var __edgeMetrics: ReturnType<typeof create> | undefined;
}

function create() {
  const registry = new client.Registry();
  registry.setDefaultLabels({ app: "edge-notes" });
  client.collectDefaultMetrics({ register: registry, prefix: "edge_notes_" });
  const g = (name: string, help: string, labelNames: string[] = []) => new client.Gauge({ name, help, labelNames, registers: [registry] });
  return {
    registry,
    info: g("edge_notes_build_info", "Build information", ["version"]),
    dbUp: g("edge_notes_db_up", "1 when the database answers a query"),
    dbLatency: g("edge_notes_db_query_seconds", "Time taken by the health query"),
    posts: g("edge_notes_posts", "Published posts per section", ["section"]),
    subscribers: g("edge_notes_subscribers", "Active subscribers per channel", ["channel"]),
    notes: g("edge_notes_margin_notes_total", "Margin notes posted"),
    questions: g("edge_notes_questions_total", "Questions asked on /ask", ["answered"]),
    scores: g("edge_notes_lab_scores_total", "Lab scores saved"),
  };
}

export const metrics = () => (global.__edgeMetrics ??= create());
