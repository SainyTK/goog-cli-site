export function ClaudeHeader() {
  return (
    <div className="mb-3 rounded-md border border-claude/70 px-3 py-2">
      <div className="text-terminal-text">
        <span className="text-claude">✻</span> Welcome to{" "}
        <span className="font-bold">Claude Code</span>
      </div>
      <div className="text-terminal-muted">cwd: ~/work</div>
    </div>
  );
}
