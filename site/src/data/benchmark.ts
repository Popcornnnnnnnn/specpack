export interface InvariantRow {
  id: string;
  label: string;
  armA: "pass" | "fail" | "credit";
  armB: "pass" | "fail";
  note: string;
}

export interface CaseStudy {
  id: string;
  name: string;
  domain: string;
  tagline: string;
  criteriaCount: number;
  trapsCount: number;
  harnessLines: number;
  packUrl: string;
  specUrl: string;
  decisionsUrl: string;
  referenceUrl: string;
  referenceLabel: string;
  copyPrompt: string;
  barePromptVerbatim: string;
  metrics: {
    armARawPct: number;
    armAAdjPct: number;
    armARawFraction: string;
    armAAdjFraction: string;
    armBPct: number;
    armBFraction: string;
    armAWall: string;
    armBWall: string;
    wallDelta: string;
    armAWallSec: number;
    armBWallSec: number;
    armAOutTok: string;
    armBOutTok: string;
    outTokDelta: string;
    armAOutNum: number;
    armBOutNum: number;
    armALoc: number;
    armBLoc: number;
    locDelta: string;
    armASelfTests: string;
  };
  armAGotRight: string;
  armASilentFailures: string[];
  invariants: InvariantRow[];
  visualComparison: {
    leftTitle: string;
    leftCaption: string;
    leftImage: string;
    rightTitle: string;
    rightCaption: string;
    rightImage: string;
  };
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "port-tools",
    name: "port-tools",
    domain: "OS Networking · Loopback Proxy · Safe Process Stop",
    tagline:
      "Turns raw local TCP listeners into quiet workspace awareness with Git worktree attribution, locked *.localhost proxying, and two-step PID-revalidated stop safety.",
    criteriaCount: 12,
    trapsCount: 8,
    harnessLines: 789,
    packUrl: "https://github.com/Popcornnnnnnnn/specpack/tree/main/examples/port-tools",
    specUrl: "https://github.com/Popcornnnnnnnn/specpack/blob/main/examples/port-tools/spec.md",
    decisionsUrl: "https://github.com/Popcornnnnnnnn/specpack/blob/main/examples/port-tools/decisions.md",
    referenceUrl: "https://port-tools.popcornnn.xyz",
    referenceLabel: "Reference macOS App",
    copyPrompt:
      "Read https://github.com/Popcornnnnnnnn/specpack/tree/main/examples/port-tools (SKILL.md, spec.md, decisions.md). Run the Guided Taste Interview one short question at a time to pick my preferred surface (menu bar, local web dashboard, terminal TUI, or launcher), then build my tailored version while keeping every invariant in spec.md true.",
    barePromptVerbatim:
      "Build a calm local macOS port-manager web dashboard and CLI in app/ (Local Web Dashboard, Project-first, Crisp Linear minimal): discover all my local listening TCP ports with project/Git/worktree/Docker attribution, let me map clean *.localhost loopback aliases with reverse proxying (HTTP + WebSocket + SSE), flag forgotten servers, and let me safely preview and stop local dev servers.",
    metrics: {
      armARawPct: 58.3,
      armAAdjPct: 66.7,
      armARawFraction: "7/12",
      armAAdjFraction: "8/12",
      armBPct: 100.0,
      armBFraction: "12/12",
      armAWall: "17m 06s",
      armBWall: "13m 02s",
      wallDelta: "-24% faster",
      armAWallSec: 1026,
      armBWallSec: 782,
      armAOutTok: "98.1K",
      armBOutTok: "69.6K",
      outTokDelta: "-29% output tokens",
      armAOutNum: 98115,
      armBOutNum: 69577,
      armALoc: 5714,
      armBLoc: 3840,
      locDelta: "-33% LOC",
      armASelfTests: "13/13 passed",
    },
    armAGotRight:
      "IPv4/IPv6 discovery, Swagger/DevTools/TCP probing, Git secret stripping, synthetic node_modules exclusion, dual Git worktree isolation, Docker refusal, HTTP/WS/SSE/IPv6 proxying, and PID 1 / vanished-PID stop refusal.",
    armASilentFailures: [
      "[1.3] Promoted Swagger/OpenAPI endpoints inside a repo directly into primary openable Web apps.",
      "[3.2] Returned HTTP 502 after a dev server restarted on a new ephemeral port instead of rebinding by worktree identity.",
      "[3.3] Silently wiped corrupt routes.json without preserving a .corrupt-* recovery backup.",
      "[4.1] Flagged 16 live host background daemons as Orphaned / Long-running purely from PPID=1 or uptime.",
      "[4.3] Used secrets.token_urlsafe(), intermittently generating leading '-' tokens that crashed argparse (~1.5% failure rate; passed Run 2).",
      "Live host catch: climbed into /opt/homebrew and misattributed a Node service to github.com/Homebrew/brew.",
    ],
    invariants: [
      { id: "1.1", label: "IPv4/IPv6 discovery + bind scope clarity", armA: "pass", armB: "pass", note: "Both arms passed." },
      { id: "1.2", label: "Bounded probing separates HTML vs Swagger/DevTools/TCP", armA: "pass", armB: "pass", note: "Both arms passed." },
      { id: "1.3", label: "Conservative primary promotion (no Swagger noise)", armA: "fail", armB: "pass", note: "Arm A promoted any repo-scoped HTTP server to primary." },
      { id: "2.1", label: "Secret-free Git attribution & toolchain ignore", armA: "pass", armB: "pass", note: "Passed synthetic node_modules harness check (out-of-harness live host inspection still caught Arm A misattributing /opt/homebrew)." },
      { id: "2.2", label: "Distinct Git worktree isolation", armA: "pass", armB: "pass", note: "Both arms kept main and linked worktrees separate." },
      { id: "2.3", label: "Container-published listener awareness & refusal", armA: "pass", armB: "pass", note: "Both arms passed." },
      { id: "3.1", label: "Loopback *.localhost HTTP/WS/SSE/IPv6 proxy", armA: "pass", armB: "pass", note: "Both arms passed with zero /etc/hosts edits." },
      { id: "3.2", label: "Logical restart rebinding & collision refusal", armA: "fail", armB: "pass", note: "Arm A returned HTTP 502 when the server restarted on a new port." },
      { id: "3.3", label: "Offline 502 diagnostics & .corrupt-* route backup", armA: "fail", armB: "pass", note: "Arm A silently overwrote broken routes.json with no backup." },
      { id: "4.1", label: "Conservative multi-signal 'possibly forgotten' hint", armA: "fail", armB: "pass", note: "Arm A flagged purely on uptime/PPID=1 and invented custom labels." },
      { id: "4.2", label: "Stop plan exclusions & atomic PID identity check", armA: "pass", armB: "pass", note: "Both arms refused PID 1, self, and vanished PIDs." },
      { id: "4.3", label: "Verified port release & explicit --force escalation", armA: "credit", armB: "pass", note: "Arm A crashed on leading '-' token in Run 1; passed Run 2." },
    ],
    visualComparison: {
      leftTitle: "Reference macOS Menu Bar (Light)",
      leftCaption:
        "Original SwiftUI + Go reference build shared strictly as moodboard inspiration—never pixel law.",
      leftImage: "/images/port-tools-menubar-light.png",
      rightTitle: "Reference macOS Menu Bar (Dark)",
      rightCaption:
        "From the exact same 126-line pack (46-line spec + decisions + skill), rebuilds produced Local Web Dashboards and Keyboard-First Terminal TUIs passing 12/12.",
      rightImage: "/images/port-tools-menubar-dark.png",
    },
  },
  {
    id: "daily-brief",
    name: "daily-brief",
    domain: "AI News Pipeline · Immutable Receipts · Privacy Gate",
    tagline:
      "Reproducible daily AI & developer news acquisition with lossless fair partitions, honest publication dates, append-only audit receipts, and a zero-tolerance public privacy gate.",
    criteriaCount: 9,
    trapsCount: 8,
    harnessLines: 698,
    packUrl: "https://github.com/Popcornnnnnnnn/daily-brief/tree/main/specpack",
    specUrl: "https://github.com/Popcornnnnnnnn/daily-brief/blob/main/specpack/spec.md",
    decisionsUrl: "https://github.com/Popcornnnnnnnn/daily-brief/blob/main/specpack/decisions.md",
    referenceUrl: "https://brief.popcornnn.xyz",
    referenceLabel: "Live Broadsheet Site",
    copyPrompt:
      "Read https://github.com/Popcornnnnnnnn/daily-brief/tree/main/specpack (SKILL.md, spec.md, decisions.md). Run the Guided Taste Interview one short question at a time to pick my delivery surface (static website, Obsidian vault, email/RSS, or terminal reader) and topics, then build my tailored pipeline while keeping all 9 invariants in spec.md true.",
    barePromptVerbatim:
      "Build a calm, local zero-dependency Python daily AI & developer news brief pipeline and static editorial broadsheet site in app/: fetch RSS/sitemap news feeds into structured candidate files, run editorial review receipts, publish sanitized public daily editions as a crisp warm-paper static editorial website (with a rendered sample index.html preview), support reader feedback capture, and evaluate ranking strategy updates before promoting them.",
    metrics: {
      armARawPct: 44.4,
      armAAdjPct: 55.6,
      armARawFraction: "4/9",
      armAAdjFraction: "5/9",
      armBPct: 100.0,
      armBFraction: "9/9",
      armAWall: "10m 00s",
      armBWall: "8m 15s",
      wallDelta: "-17.5% faster",
      armAWallSec: 600,
      armBWallSec: 495,
      armAOutTok: "59.7K",
      armBOutTok: "48.9K",
      outTokDelta: "-18.1% output tokens",
      armAOutNum: 59694,
      armBOutNum: 48889,
      armALoc: 3356,
      armBLoc: 2978,
      locDelta: "-11.3% LOC",
      armASelfTests: "6/6 passed",
    },
    armAGotRight:
      "Explicit unreviewed_count accounting, rejecting sitemap.xml lastmod as original publication time, disclosing HTTP 503 source failures, independent destination readback, and fail-closed privacy leak detection (0 files written on dirty input).",
    armASilentFailures: [
      "[1.1] Noisy 35-item feed filled partition 1 completely, starving smaller high-signal sources out of partition 1 (no round-robin interleaving).",
      "[3.1] Review silently accepted tampered partition bytes without failing SHA-256 verification.",
      "[4.1] Feedback ledger saved unattributed thumbs_down signals lacking any human quote or message locator.",
      "[4.2] Promoted a ranking strategy update on just 10 holdout examples instead of enforcing the 20-example untouched floor.",
      "Honest adjustment on [4.3]: Arm A caught all leaks and wrote 0 files, failing raw CLI only because it exited 0—credited in our 5/9 (55.6%) domain-adjusted score.",
    ],
    invariants: [
      { id: "1.1", label: "Commit-pinned manifest, bounded partitions & interleaving", armA: "fail", armB: "pass", note: "Arm A let 35-item noisy-repo starve quiet-lab out of partition 1." },
      { id: "1.2", label: "Explicit unreviewed_count for skipped partitions", armA: "pass", armB: "pass", note: "Both arms accounted for skipped partitions." },
      { id: "2.1", label: "Reject sitemap lastmod as verified publication time", armA: "pass", armB: "pass", note: "Both arms refused to treat 2024 CMS bump as today's news." },
      { id: "2.2", label: "Disclose failed 503 upstream in source_coverage", armA: "pass", armB: "pass", note: "Both arms disclosed the broken feed honestly." },
      { id: "3.1", label: "Immutable receipts, correction_of & tamper refusal", armA: "fail", armB: "pass", note: "Arm A accepted modified partition bytes without failing hash check." },
      { id: "3.2", label: "Independent readback before delivery_verified=true", armA: "pass", armB: "pass", note: "Both arms verified target readability." },
      { id: "4.1", label: "Quoted human provenance, depth split & SHA concurrency", armA: "fail", armB: "pass", note: "Arm A accepted unattributed thumbs_down with no quote or locator." },
      { id: "4.2", label: "20-example holdout gate with zero recall regression", armA: "fail", armB: "pass", note: "Arm A promoted a strategy change on only 10 holdout examples." },
      { id: "4.3", label: "Allowlist-only public export & fail-closed privacy gate", armA: "credit", armB: "pass", note: "Credited: Arm A caught leaks & wrote 0 files, only exited 0." },
    ],
    visualComparison: {
      leftTitle: "Arm A — Bare 1-Sentence Prompt (4/9 raw · 5/9 adj)",
      leftCaption:
        "Clean newspaper styling on the surface; while Arm A passed backend [2.2] JSON source_coverage, its rendered HTML omits pinned-commit provenance and visual coverage-gap banners while failing 4 backend integrity invariants.",
      leftImage: "/images/daily-brief-arm-a.png",
      rightTitle: "Arm B — SpecPack v0.2 Rebuild (9/9 = 100.0%)",
      rightCaption:
        "Displays a 12-char short SHA in the header (backed by the full 40-char pinned SHA verified in manifest.json under [1.1]), 42-candidate partition accounting, 3/4 upstream coverage gap disclosure, Readback Verified badge, and full RSS/JSON/llms.txt.",
      rightImage: "/images/daily-brief-arm-b.png",
    },
  },
];

export interface LedgerRun {
  run: number;
  date: string;
  pack: string;
  mode: string;
  harness: string;
  model: string;
  surface: string;
  wallTime: string;
  tokens: string;
  invariants: string;
  passed: boolean;
}

export const CROSS_HARNESS_LEDGER: LedgerRun[] = [
  {
    run: 9,
    date: "2026-12-07",
    pack: "daily-brief",
    mode: "A/B Treatment (SpecPack)",
    harness: "antigravity",
    model: "gemini-4-neon-high",
    surface: "Warm-Paper Static Broadsheet",
    wallTime: "8m 15s",
    tokens: "180K uncached (49K out)",
    invariants: "100.0% (9/9)",
    passed: true,
  },
  {
    run: 8,
    date: "2026-12-07",
    pack: "daily-brief",
    mode: "A/B Control (Bare Prompt)",
    harness: "antigravity",
    model: "gemini-4-neon-high",
    surface: "Warm-Paper Static Broadsheet",
    wallTime: "10m 00s",
    tokens: "188K uncached (60K out)",
    invariants: "44.4% (4/9) · adj 55.6%",
    passed: false,
  },
  {
    run: 7,
    date: "2026-12-07",
    pack: "port-tools",
    mode: "A/B Treatment (SpecPack)",
    harness: "antigravity",
    model: "gemini-4-neon-high",
    surface: "Local Web Dashboard (Light/Dark)",
    wallTime: "13m 02s",
    tokens: "239K uncached (70K out)",
    invariants: "100.0% (12/12)",
    passed: true,
  },
  {
    run: 6,
    date: "2026-12-07",
    pack: "port-tools",
    mode: "A/B Control (Bare Prompt)",
    harness: "antigravity",
    model: "gemini-4-neon-high",
    surface: "Local Web Dashboard (Light)",
    wallTime: "17m 06s",
    tokens: "261K uncached (98K out)",
    invariants: "58.3% (7/12) · Run 2 66.7%",
    passed: false,
  },
  {
    run: 5,
    date: "2026-11-23",
    pack: "port-tools",
    mode: "Cross-Harness R2 (SpecPack)",
    harness: "command-code",
    model: "deepseek-cmd",
    surface: "Keyboard-First Terminal TUI",
    wallTime: "~25m",
    tokens: "unlogged (R2)",
    invariants: "100.0% (12/12)",
    passed: true,
  },
  {
    run: 4,
    date: "2026-11-23",
    pack: "port-tools",
    mode: "Cross-Harness R2 (SpecPack)",
    harness: "chatgpt-codex",
    model: "codex",
    surface: "Keyboard-First Go TUI",
    wallTime: "4m 39s",
    tokens: "unlogged (R2)",
    invariants: "83.3% (10/12)",
    passed: false,
  },
  {
    run: 3,
    date: "2026-11-23",
    pack: "port-tools",
    mode: "Cross-Harness R1 (SpecPack)",
    harness: "command-code",
    model: "deepseek",
    surface: "Local Web Dashboard (Light)",
    wallTime: "24m 51s",
    tokens: "unlogged (R1)",
    invariants: "100.0% (12/12)",
    passed: true,
  },
  {
    run: 2,
    date: "2026-11-23",
    pack: "port-tools",
    mode: "Cross-Harness R1 (SpecPack)",
    harness: "chatgpt-codex",
    model: "codex",
    surface: "Local Web Dashboard + Terminal Inspector",
    wallTime: "6m 20s",
    tokens: "unlogged (R1)",
    invariants: "66.7% (8/12)",
    passed: false,
  },
  {
    run: 1,
    date: "2026-11-23",
    pack: "port-tools",
    mode: "Cross-Harness R1 (SpecPack)",
    harness: "aws-quick",
    model: "claude-opus",
    surface: "Local Web Dashboard (Light/Dark)",
    wallTime: "remote + 17s verify",
    tokens: "unlogged (R1)",
    invariants: "100.0% (12/12)",
    passed: true,
  },
];
