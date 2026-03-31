import { Agentation } from "agentation";

export default function App() {
  // Only attempt MCP sync when the endpoint is explicitly configured.
  // This keeps the example quiet when you haven't started `agentation-mcp server`.
  const endpoint = import.meta.env.VITE_AGENTATION_ENDPOINT;

  return (
    <>
      <div style={{ padding: 24, fontFamily: "system-ui", lineHeight: 1.4 }}>
        <h1 style={{ margin: 0, fontSize: 20 }}>Agentation minimal example</h1>
        <p style={{ marginTop: 12, marginBottom: 0 }}>
          Agentation helps your coding agent work with browser annotations: it turns page
          signals into notes, and (when connected) syncs them to your agent using an MCP
          server running locally.
        </p>

        <div style={{ marginTop: 18 }}>
          <h2 style={{ margin: 0, fontSize: 14 }}>What you can do</h2>
          <div style={{ marginTop: 10, display: "grid", gap: 10 }}>
            <div>
              <strong>Annotations</strong> on this page (add / edit / dismiss).
            </div>
            <div>
              <strong>Local-first sync</strong> for continuity on refresh.
            </div>
            <div>
              <strong>MCP tools</strong> your agent can call when connected:
              <div style={{ marginTop: 6, fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" }}>
                agentation_get_all_pending, agentation_list_sessions, agentation_resolve
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 22 }}>
          <h2 style={{ margin: 0, fontSize: 14 }}>Setup comparison</h2>
          <div style={{ overflowX: "auto", marginTop: 10 }}>
            <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 720 }}>
              <thead>
                <tr>
                  <th style={thStyle}>Choice</th>
                  <th style={thStyle}>What you get</th>
                  <th style={thStyle}>How to connect</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td style={tdStyle}>
                    <strong>Basic setup</strong>
                  </td>
                  <td style={tdStyle}>
                    Just page annotations (no MCP sync required).
                  </td>
                  <td style={tdStyle}>No `endpoint` configured.</td>
                </tr>
                <tr>
                  <td style={tdStyle}>
                    <strong>Claude Code</strong>
                  </td>
                  <td style={tdStyle}>
                    Skill-driven auto-wiring for your agent + MCP session continuity.
                  </td>
                  <td style={tdStyle}>Use the `/agentation` skill.</td>
                </tr>
                <tr>
                  <td style={tdStyle}>
                    <strong>Cursor (Browser)</strong>
                  </td>
                  <td style={tdStyle}>
                    MCP integration so Cursor can sync annotations + call Agentation tools.
                  </td>
                  <td style={tdStyle}>
                    Start `agentation-mcp` and point Cursor MCP to{" "}
                    <span style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" }}>
                      http://localhost:4747
                    </span>
                    . (Optional: `npx add-mcp "npx -y agentation-mcp server"`.)
                  </td>
                </tr>
                <tr>
                  <td style={tdStyle}>
                    <strong>Custom agent</strong>
                  </td>
                  <td style={tdStyle}>
                    Full MCP integration (sync + resolve/dismiss bidirectionally).
                  </td>
                  <td style={tdStyle}>
                    Run `npx -y agentation-mcp server` and point the agent to{" "}
                    <span style={{ fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace" }}>
                      http://localhost:4747
                    </span>
                    .
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          {!endpoint && (
            <p style={{ marginTop: 10, marginBottom: 0, color: "#555" }}>
              Note: MCP sync is disabled until you set `VITE_AGENTATION_ENDPOINT`.
            </p>
          )}
        </div>
      </div>

      {process.env.NODE_ENV === "development" && (
        <Agentation
          {...(endpoint ? { endpoint } : {})}
          onSessionCreated={(sessionId) => {
            console.log("Agentation session started:", sessionId);
          }}
        />
      )}
    </>
  );
}

const thStyle = {
  textAlign: "left",
  fontSize: 13,
  padding: "10px 12px",
  borderBottom: "1px solid #ddd",
  background: "#fafafa",
};

const tdStyle = {
  fontSize: 13,
  padding: "10px 12px",
  borderBottom: "1px solid #eee",
  verticalAlign: "top",
};

