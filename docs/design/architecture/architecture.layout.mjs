// Architecture of the Personal File Organization Kit (ai-file-organizer).
// Every fact comes from README.md (How it works, section 1, 7, 11, 12), AGENTS.md (sections 1, 4, 6),
// config.example.json and the docstrings of scripts/*.py and scripts/*.ps1.
//
// Render (writes docs/architecture.svg and docs/architecture.png; add --check to verify the SVG):
//   node docs/design/architecture/render.mjs docs/design/architecture/architecture.layout.mjs --out docs --name architecture

// Rows shared by the three middle columns; cards are 84 tall.
const R = [130, 238, 346, 454, 562];
const H = 84;
const O = { x: 342, w: 226 }; // organizer cards
const F = { x: 692, w: 226 }; // folder cards
const S = { x: 1042, w: 226 }; // sonar cards
const LANE_Y = 700;
const LANE_C = 980; // lane from the cabinet to Sonar
const LANE_O = 1330; // lane from OCR to the index
const X = { x: 1392, w: 226 }; // external drive

export default {
  width: 1650,
  logos: "./logos",
  ariaLabel:
    "Architecture of the personal file organization kit. A person works with an AI agent (any LLM that can run shell commands, such as Claude Code or Cursor) that follows the agent rules in AGENTS.md. The agent runs the organizer: scan the messy folders read-only, write a dry-run plan the person approves, move and rename files without overwriting, with an undo log for every move, then audit the names. Moves fill the Family cabinet, duplicates and junk go to a To Review folder the person empties, and plans and undo logs sit in a plans folder. Sonar then reads the cabinet: an indexer builds a SQLite FTS5 full-text index, local OCR reads page 1 of scanned PDFs into that index, and search is available from a command line, a desktop app and a local web page. A backup copies new cabinet files to an optional external drive. A strip shows one file from the inbox to filed and indexed.",

  panels: [
    { x: 20, y: 60, w: 220, h: 458, title: "You and your agent", sub: "a person, any LLM agent" },
    { x: 330, y: 60, w: 250, h: 606, title: "Organizer", sub: "dry run, then apply" },
    { x: 680, y: 60, w: 250, h: 606, title: "Folders", sub: "plain files on the PC" },
    { x: 1030, y: 60, w: 250, h: 606, title: "Sonar", sub: "local full-text search" },
    { x: 1380, y: 60, w: 250, h: 170, title: "External drive", sub: "optional, additive backup" },
  ],

  cards: [
    // You and your agent.
    { id: "rules", x: 32, y: 124, w: 196, h: 80, icon: "list", name: "Agent rules", lines: ["AGENTS.md, Cursor", "rules, CLAUDE.md"], tech: ["markdown"] },
    { id: "agent", x: 32, y: 231, w: 196, h: 116, icon: "model", name: "AI agent", lines: ["any LLM with a", "shell: Claude Code,", "Cursor, Codex,", "Grok"], tech: ["claude", "cursor"] },
    { id: "you", x: 32, y: 387, w: 196, h: 98, icon: "user", name: "You", lines: ["approve each plan,", "search, empty the", "For Deletion folder"] },

    // Organizer.
    { id: "scan", x: O.x, y: R[0], w: O.w, h: H, icon: "query", name: "Scan", lines: ["read-only inventory:", "names, hashes, page 1"] },
    { id: "plan", x: O.x, y: R[1], w: O.w, h: H, icon: "list", name: "Plan (dry run)", lines: ["manifest CSV with counts", "and samples"] },
    { id: "move", x: O.x, y: R[2], w: O.w, h: H, icon: "service", name: "Move and rename", lines: ["apply-manifest.ps1, ssort;", "skips on a collision"] },
    { id: "undo", x: O.x, y: R[3], w: O.w, h: H, icon: "logs", name: "Undo log", lines: ["one row per move;", "undo-manifest.ps1 reverses"] },
    { id: "audit", x: O.x, y: R[4], w: O.w, h: H, icon: "shield", name: "Audit", lines: ["check.ps1 tests names", "against the standard"] },

    // Folders.
    { id: "messy", x: F.x, y: R[0], w: F.w, h: H, icon: "laptop", name: "Messy folders", lines: ["Desktop, Downloads,", "Documents, old backups"] },
    { id: "plans", x: F.x, y: R[1], w: F.w, h: H, icon: "logs", name: "plans folder", lines: ["manifests, undo logs,", "STATUS, ISSUES, locks"] },
    { id: "review", x: F.x, y: R[2], w: F.w, h: H, icon: "bucket", name: "To Review", lines: ["duplicates and junk;", "you empty it yourself"] },
    {
      id: "cab", x: F.x, y: R[3], w: F.w, h: 192, icon: "bucket", name: "Family cabinet",
      lines: ["numbered drawers:", "00 Inbox, 10 Identity,", "15 Travel, 20 Health,", "30 Home, 40 Money,", "50 Legal, 60 Work,", "65 Learning, 70 Kids,", "75 You, 80 Photos"],
    },

    // Sonar.
    { id: "backup", x: S.x, y: R[0], w: S.w, h: 98, icon: "upload", name: "Backup", lines: ["sonar_backup.py: dry", "run first, copies", "new files"], tech: ["python"] },
    { id: "ocr", x: S.x, y: R[1], w: S.w, h: H, icon: "model", name: "OCR", lines: ["OCRia Nano, run locally:", "page 1 of scans"], tech: ["python"] },
    { id: "idx", x: S.x, y: R[2], w: S.w, h: H, icon: "code", name: "Indexer", lines: ["sonar_index.py: SHA-256,", "incremental update"], tech: ["python"] },
    { id: "fts", x: S.x, y: R[3], w: S.w, h: H, icon: "sqlite", name: "FTS5 index", lines: ["names, paths and text", "of each document"], tech: ["sqlite"] },
    { id: "search", x: S.x, y: R[4], w: S.w, h: H, icon: "query", name: "Search", lines: ["sonar command line,", "desktop app, web UI"], tech: ["python"] },

    // External drive.
    { id: "ext", x: X.x, y: R[0], w: X.w, h: H, icon: "bucket", name: "External drive", lines: ["Family copy and its own", "index; nothing deleted"] },
  ],

  edges: [
    // You and the agent.
    { points: (c) => [[c.you.cx, c.you.t], [c.you.cx, c.agent.b]], label: "asks, approves", labelAt: [138, 372], labelAnchor: "start" },
    { points: (c) => [[c.rules.cx, c.rules.b], [c.rules.cx, c.agent.t]], label: "read first", labelAt: [138, 221], labelAnchor: "start" },
    { points: (c) => [[c.agent.r, c.agent.cy], [c.plan.l, c.agent.cy]], label: "runs scripts", labelAt: [285, 272], labelAnchor: "middle" },
    { points: (c) => [[c.you.cx, c.you.b], [c.you.cx, LANE_Y], [c.search.cx, LANE_Y], [c.search.cx, c.search.b]], label: "searches", labelAt: [600, LANE_Y - 8], labelAnchor: "middle" },

    // Organizer, top to bottom.
    { points: (c) => [[c.messy.l, c.scan.cy], [c.scan.r, c.scan.cy]], label: "reads", labelAt: [630, 164], labelAnchor: "middle" },
    { from: "scan", to: "plan" },
    { from: "plan", to: "move", label: "you approve", labelAt: [464, 339], labelAnchor: "start" },
    { from: "move", to: "undo", label: "records", labelAt: [464, 443], labelAnchor: "start" },
    { points: (c) => [[c.plan.r, c.plan.cy], [c.plans.l, c.plan.cy]], label: "manifest", labelAt: [630, 272], labelAnchor: "middle" },
    { points: (c) => [[c.move.r, c.move.cy], [c.review.l, c.move.cy]], label: "duplicates", labelAt: [630, 380], labelAnchor: "middle" },
    { points: (c) => [[c.move.r, 406], [630, 406], [630, 470], [c.cab.l, 470]], label: "filed", labelAt: [626, 438], labelAnchor: "middle", labelRotate: -90 },
    { points: (c) => [[c.cab.l, c.audit.cy], [c.audit.r, c.audit.cy]], label: "checks names", labelAt: [630, 596], labelAnchor: "middle" },

    // Sonar reads the cabinet along one lane, then fills the index.
    { points: (c) => [[c.cab.r, 484], [LANE_C, 484], [LANE_C, c.backup.cy], [c.backup.l, c.backup.cy]], label: "reads files", labelAt: [LANE_C - 4, 330], labelAnchor: "middle", labelRotate: -90 },
    { points: (c) => [[LANE_C, c.ocr.cy], [c.ocr.l, c.ocr.cy]] },
    { points: (c) => [[LANE_C, c.idx.cy], [c.idx.l, c.idx.cy]] },
    { from: "idx", to: "fts", label: "writes", labelAt: [1163, 443], labelAnchor: "start" },
    { from: "fts", to: "search", label: "queried", labelAt: [1163, 551], labelAnchor: "start" },
    { points: (c) => [[c.ocr.r, c.ocr.cy], [LANE_O, c.ocr.cy], [LANE_O, c.fts.cy], [c.fts.r, c.fts.cy]], label: "page 1 text", labelAt: [LANE_O + 15, 400], labelAnchor: "middle", labelRotate: -90 },
    { points: (c) => [[c.backup.r, c.backup.cy], [c.ext.l, c.backup.cy]], label: "new files", labelAt: [1330, 164], labelAnchor: "middle" },
  ],
  labels: [],
  key: { x: 1380, y: 290, w: 250, states: ["live"] },

  pipeline: {
    x: 20,
    y: 740,
    w: 1610,
    title: "From an inbox file to filed and indexed",
    sub: "one file's path; numbers are the order the steps run in",
    steps: [
      { icon: "upload", name: "File in 00 Inbox", lines: ["or Downloads,", "waiting to be filed"] },
      { icon: "query", name: "1 · Scan", lines: ["name, type, hash,", "page 1; read-only"] },
      { icon: "list", name: "2 · Plan", lines: ["manifest CSV, dry run;", "you approve it"] },
      { icon: "service", name: "3 · Move", lines: ["renamed to standard;", "undo log written"] },
      { icon: "model", name: "4 · OCR", lines: ["scans only: page 1", "read locally"] },
      { icon: "sqlite", name: "5 · Index", lines: ["text stored in the", "FTS5 index"] },
      { icon: "query", name: "Filed, indexed", lines: ["found by words in", "name, path or text"] },
    ],
  },
};
