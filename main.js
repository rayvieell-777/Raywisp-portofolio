/* =============================================
   RAYWISP TERMINAL PORTFOLIO — main.js
   ============================================= */

'use strict';

// ─────────────────────────────────────────────
//  DATA
// ─────────────────────────────────────────────

const IDENTITY = {
  name:    'Muhammad Rayi Rifqi Yunus',
  alias:   'Rayi / Raywisp',
  role:    'Web Developer & Active Student',
  tagline: 'Explore, Build, Create',
  projects: 14,
  clients:  8,
};

const PROJECTS = {
  'nova-ruin': {
    year: '2025',
    title: 'Nova Ruin',
    category: 'Full-Stack Web Application',
    description:
      'A post-collapse resource-tracking dashboard built for a fictional salvage network. ' +
      'Features real-time inventory sync, dynamic map overlays, and a brutalist data UI. ' +
      'Stack: Vanilla JS, Web Workers, IndexedDB, Canvas API.',
    path: '2025/nova-ruin',
  },
  'hollow-signal': {
    year: '2024',
    title: 'Hollow Signal',
    category: 'Interactive Audio-Visual Experience',
    description:
      'A browser-based generative audioscape that responds to cursor movement. ' +
      'Sound synthesis via Web Audio API layered onto a procedurally generated waveform canvas. ' +
      'Commissioned as an ambient installation piece for a digital art collective.',
    path: '2024/hollow-signal',
  },
  'grey-march': {
    year: '2023',
    title: 'Grey March',
    category: 'Editorial Web Design',
    description:
      'Minimal long-form editorial platform with custom reading-mode typesetting, ' +
      'progressive image loading, and offline-first architecture via Service Workers. ' +
      'Built for an independent journalism collective covering urban infrastructure.',
    path: '2023/grey-march',
  },
  'echo-station': {
    year: '2022',
    title: 'Echo Station',
    category: 'SaaS Dashboard / UI System',
    description:
      'A multi-tenant analytics dashboard for a small IoT sensor startup. ' +
      'Designed a complete component system from scratch: charts, tables, alert panels, ' +
      'and a lightweight dark-mode design token architecture. Pure CSS + Vanilla JS.',
    path: '2022/echo-station',
  },
  'dusk-protocol': {
    year: '2021',
    title: 'Dusk Protocol',
    category: 'Developer Tool / CLI Companion Site',
    description:
      'Documentation site and interactive demo for an open-source deployment helper CLI. ' +
      'Features a live terminal emulator in-browser, syntax-highlighted code blocks, ' +
      'and a step-by-step command walkthrough. Built to mirror the CLI\'s own aesthetic.',
    path: '2021/dusk-protocol',
  },
  'ashen-archive': {
    year: '2020',
    title: 'Ashen Archive',
    category: 'Digital Archive / Static Site',
    description:
      'A structured digital archive preserving the print design history of a regional publication. ' +
      'Catalogues 400+ covers with metadata search, decade filtering, and high-resolution ' +
      'modal viewing. Entirely static — HTML, CSS, and a single JSON manifest.',
    path: '2020/ashen-archive',
  },
};

const SKILLS = {
  'languages':    ['HTML5', 'CSS3', 'JavaScript (ES2022+)', 'TypeScript', 'Python'],
  'frontend':     ['Vanilla JS', 'React', 'Svelte', 'Web Components', 'Canvas API', 'Web Audio API'],
  'styling':      ['CSS Custom Properties', 'CSS Grid/Flexbox', 'SCSS/SASS', 'Tailwind CSS'],
  'tooling':      ['Git', 'Webpack', 'Vite', 'Netlify', 'Vercel', 'Node.js'],
  'design':       ['UI/UX Design', 'Figma', 'Design Systems', 'Typography', 'Pixel Art'],
  'performance':  ['Lighthouse', 'Web Vitals', 'Service Workers', 'IndexedDB', 'Web Workers'],
};

const CONTACT = {
  email:     'rayi.rifqi@dystopian.design',
  instagram: 'https://www.instagram.com/raywisp_',
  tiktok:    'https://www.tiktok.com/@raywisp_',
  github:    'https://github.com/rayvieell-777',
};

// ─────────────────────────────────────────────
//  BOOT SEQUENCE
// ─────────────────────────────────────────────

const BOOT_LINES = [
  { text: 'RAYWISP SYSTEM v2.0.0', cls: 'accent bold' },
  { text: '', cls: '' },
  { text: 'Initializing kernel...', cls: 'dim', delay: 80 },
  { text: 'Mounting filesystem...', cls: 'dim', delay: 120 },
  { text: 'Loading config files...', cls: 'dim', delay: 100 },
  { text: '', cls: '', delay: 60 },
  { text: '[ OK ] UI Loaded', cls: 'success', delay: 160 },
  { text: '[ OK ] Assets Loaded', cls: 'success', delay: 120 },
  { text: '[ OK ] Portfolio Ready', cls: 'success', delay: 140 },
  { text: '', cls: '', delay: 80 },
  { text: 'Type  help  to list available commands.', cls: 'dim', delay: 200 },
];

function runBoot() {
  const bootScreen = document.getElementById('boot-screen');
  const bootOutput = document.getElementById('boot-output');

  let totalDelay = 300;

  BOOT_LINES.forEach((line) => {
    totalDelay += (line.delay || 60);
    const d = totalDelay;
    setTimeout(() => {
      const span = document.createElement('span');
      span.className = `boot-line${line.cls ? ' ' + line.cls : ''}`;
      span.textContent = line.text === '' ? '\u00A0' : line.text;
      bootOutput.appendChild(span);
    }, d);
  });

  totalDelay += 700;
  setTimeout(() => {
    bootScreen.style.opacity = '0';
    setTimeout(() => {
      bootScreen.style.display = 'none';
      document.getElementById('terminal-wrapper').classList.remove('hidden');
      printWelcome();
      document.getElementById('terminal-input').focus();
    }, 500);
  }, totalDelay);
}

// ─────────────────────────────────────────────
//  TERMINAL ENGINE
// ─────────────────────────────────────────────

const termOutput = document.getElementById('terminal-output');
const termInput  = document.getElementById('terminal-input');

let cmdHistory = [];
let historyIdx = -1;

function printWelcome() {
  const banner = [
    { text: '┌──────────────────────────────────────────────────────┐', cls: 'dim separator' },
    { text: '│  RAYWISP — Terminal Portfolio                         │', cls: 'accent bold' },
    { text: '│  Muhammad Rayi Rifqi Yunus  ·  Web Developer         │', cls: '' },
    { text: '│  Projects: 14+  ·  Clients: 8                        │', cls: '' },
    { text: '└──────────────────────────────────────────────────────┘', cls: 'dim separator' },
    { text: '', cls: '' },
    { text: 'Type  help  to list commands, or  whoami  to start.', cls: 'dim' },
    { text: '', cls: '' },
  ];
  printLines(banner);
}

function printLines(lines) {
  const block = document.createElement('div');
  block.className = 'output-block';
  lines.forEach(({ text, cls }) => {
    const span = document.createElement('span');
    span.className = `output-line${cls ? ' ' + cls : ''}`;
    span.textContent = text;
    block.appendChild(span);
    block.appendChild(document.createTextNode('\n'));
  });
  termOutput.appendChild(block);
  scrollToBottom();
}

function printEcho(cmd) {
  const block = document.createElement('div');
  block.className = 'output-block';
  const span = document.createElement('span');
  span.className = 'output-line cmd-echo';
  const promptSpan = document.createElement('span');
  promptSpan.className = 'prompt-echo';
  promptSpan.textContent = 'raywisp@portfolio:~$ ';
  span.appendChild(promptSpan);
  span.appendChild(document.createTextNode(cmd));
  block.appendChild(span);
  block.appendChild(document.createTextNode('\n'));
  termOutput.appendChild(block);
}

function printHTML(html) {
  const block = document.createElement('div');
  block.className = 'output-block';
  block.innerHTML = html;
  termOutput.appendChild(block);
  scrollToBottom();
}

function scrollToBottom() {
  termOutput.scrollTop = termOutput.scrollHeight;
}

function clearOutput() {
  termOutput.innerHTML = '';
}

// ─────────────────────────────────────────────
//  COMMAND PARSER
// ─────────────────────────────────────────────

function handleCommand(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return;

  // History
  if (cmdHistory[cmdHistory.length - 1] !== trimmed) {
    cmdHistory.push(trimmed);
  }
  historyIdx = cmdHistory.length;

  printEcho(trimmed);

  const parts = trimmed.split(/\s+/);
  const cmd   = parts[0].toLowerCase();
  const args  = parts.slice(1);

  const handlers = {
    help,
    whoami,
    about,
    skills,
    projects,
    open:       () => cmdOpen(args),
    contact,
    clear,
    'pixel-art': openPixelEditor,
    'pixel':     openPixelEditor,
  };

  if (handlers[cmd]) {
    handlers[cmd]();
  } else {
    printLines([
      { text: `command not found: ${cmd}`, cls: 'error' },
      { text: `Type  help  to see available commands.`, cls: 'dim' },
      { text: '', cls: '' },
    ]);
  }
}

// ─────────────────────────────────────────────
//  COMMANDS
// ─────────────────────────────────────────────

function help() {
  printLines([
    { text: '─── Available Commands ───────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
    { text: '  help              List all commands', cls: '' },
    { text: '  whoami            Display identity', cls: '' },
    { text: '  about             Personal description', cls: '' },
    { text: '  skills            Technical skill tree', cls: '' },
    { text: '  projects          Browse project directory', cls: '' },
    { text: '  open [project]    Open a project detail', cls: '' },
    { text: '  contact           Contact information', cls: '' },
    { text: '  pixel-art         Launch pixel art editor', cls: '' },
    { text: '  clear             Clear the terminal', cls: '' },
    { text: '', cls: '' },
    { text: '─────────────────────────────────────────────────────────', cls: 'dim separator' },
    { text: '  Arrow Up/Down     Navigate command history', cls: 'dim' },
    { text: '', cls: '' },
  ]);
}

function whoami() {
  printLines([
    { text: '', cls: '' },
    { text: `  Name     ${IDENTITY.name}`, cls: '' },
    { text: `  Alias    ${IDENTITY.alias}`, cls: 'accent' },
    { text: `  Role     ${IDENTITY.role}`, cls: '' },
    { text: `  Tagline  "${IDENTITY.tagline}"`, cls: 'dim' },
    { text: '', cls: '' },
    { text: `  Projects: ${IDENTITY.projects}+    Clients: ${IDENTITY.clients}`, cls: 'success' },
    { text: '', cls: '' },
  ]);
}

function about() {
  printLines([
    { text: '', cls: '' },
    { text: '─── About ────────────────────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
    { text: "  I'm a web developer and an active student with a deep", cls: '' },
    { text: '  interest in building interfaces that feel intentional.', cls: '' },
    { text: '', cls: '' },
    { text: '  My work sits at the intersection of technical engineering', cls: '' },
    { text: '  and visual craft — from low-level canvas experiments to', cls: '' },
    { text: '  complete design systems for early-stage products.', cls: '' },
    { text: '', cls: '' },
    { text: "  I care about performance, clarity, and the feeling that", cls: '' },
    { text: '  something was made by a human who thought carefully about', cls: '' },
    { text: '  every pixel and every line of code.', cls: '' },
    { text: '', cls: '' },
    { text: '  Currently: studying & freelancing simultaneously.', cls: 'accent' },
    { text: '  Status:    open to collaboration.', cls: 'success' },
    { text: '', cls: '' },
    { text: '─────────────────────────────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
  ]);
}

function skills() {
  const lines = [
    { text: '', cls: '' },
    { text: '─── Skill Tree ───────────────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
  ];

  const categories = Object.keys(SKILLS);
  categories.forEach((cat, i) => {
    const isLast = i === categories.length - 1;
    const prefix = isLast ? '└── ' : '├── ';
    const childPfx = isLast ? '    ' : '│   ';
    const catLabel = cat.charAt(0).toUpperCase() + cat.slice(1);
    lines.push({ text: `  ${prefix}${catLabel}/`, cls: 'accent' });

    SKILLS[cat].forEach((skill, j) => {
      const isLastSkill = j === SKILLS[cat].length - 1;
      const sp = isLastSkill ? '└── ' : '├── ';
      lines.push({ text: `  ${childPfx}${sp}${skill}`, cls: '' });
    });

    lines.push({ text: '', cls: '' });
  });

  lines.push({ text: '─────────────────────────────────────────────────────────', cls: 'dim separator' });
  lines.push({ text: '', cls: '' });

  printLines(lines);
}

function projects() {
  const lines = [
    { text: '', cls: '' },
    { text: '$ ls projects/', cls: 'dim' },
    { text: '', cls: '' },
    { text: '  drwxr-xr-x  projects/', cls: 'accent' },
  ];

  Object.entries(PROJECTS).forEach(([key, p]) => {
    lines.push({ text: `  ├── ${p.path}`, cls: '' });
  });

  lines.push({ text: '', cls: '' });
  lines.push({ text: '  6 entries found.', cls: 'dim' });
  lines.push({ text: '', cls: '' });
  lines.push({ text: '  Usage: open [project-name]', cls: 'warning' });
  lines.push({ text: '  e.g.   open nova-ruin', cls: 'dim' });
  lines.push({ text: '', cls: '' });

  printLines(lines);
}

function cmdOpen(args) {
  if (!args.length) {
    printLines([
      { text: 'Usage: open [project-name]', cls: 'warning' },
      { text: 'Run  projects  to see available names.', cls: 'dim' },
      { text: '', cls: '' },
    ]);
    return;
  }

  const key = args[0].toLowerCase();
  const p   = PROJECTS[key];

  if (!p) {
    printLines([
      { text: `open: ${args[0]}: no such file or directory`, cls: 'error' },
      { text: 'Run  projects  to see available names.', cls: 'dim' },
      { text: '', cls: '' },
    ]);
    return;
  }

  // Build a pixel preview (tiny ASCII block)
  const preview = buildPixelPreview(key);

  printLines([
    { text: '', cls: '' },
    { text: `─── ${p.path} ${'─'.repeat(Math.max(0, 46 - p.path.length))}`, cls: 'dim separator' },
    { text: '', cls: '' },
    { text: `  Title     ${p.title}`, cls: 'accent bold' },
    { text: `  Year      ${p.year}`, cls: 'dim' },
    { text: `  Category  ${p.category}`, cls: '' },
    { text: '', cls: '' },
    { text: '  Description:', cls: 'dim' },
    { text: '', cls: '' },
    ...wrapText(p.description, 56).map(t => ({ text: `  ${t}`, cls: '' })),
    { text: '', cls: '' },
    ...preview,
    { text: '', cls: '' },
    { text: '  [ Tip: type  pixel-art  to launch the pixel editor ]', cls: 'dim' },
    { text: '', cls: '' },
    { text: '─────────────────────────────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
  ]);
}

function buildPixelPreview(key) {
  // Deterministic but unique per project
  const seeds = {
    'nova-ruin':      [0,1,1,0,1,0,0,1, 1,0,0,1,0,1,1,0, 0,1,0,1,1,0,1,0, 1,0,1,0,0,1,0,1],
    'hollow-signal':  [1,1,0,0,0,0,1,1, 0,1,0,1,1,0,1,0, 0,0,1,1,1,1,0,0, 1,0,1,0,0,1,0,1],
    'grey-march':     [0,0,1,1,1,1,0,0, 0,1,1,0,0,1,1,0, 1,1,0,0,0,0,1,1, 0,1,0,1,1,0,1,0],
    'echo-station':   [1,0,0,1,1,0,0,1, 0,1,1,0,0,1,1,0, 1,0,1,1,1,1,0,1, 0,1,0,0,0,0,1,0],
    'dusk-protocol':  [1,1,1,0,0,1,1,1, 1,0,0,0,0,0,0,1, 1,0,1,0,0,1,0,1, 1,1,0,1,1,0,1,1],
    'ashen-archive':  [0,1,0,1,0,1,0,1, 1,0,1,0,1,0,1,0, 0,1,0,1,0,1,0,1, 1,0,1,0,1,0,1,0],
  };
  const s = seeds[key] || seeds['nova-ruin'];
  const filled = '##';
  const empty  = '..';
  const rows = [];
  for (let r = 0; r < 4; r++) {
    let line = '  | ';
    for (let c = 0; c < 8; c++) {
      line += s[r * 8 + c] ? filled : empty;
      if (c < 7) line += ' ';
    }
    line += ' |';
    rows.push({ text: line, cls: r % 2 === 0 ? 'accent' : 'dim' });
  }
  return [
    { text: '  [ PIXEL PREVIEW ]', cls: 'dim' },
    { text: '  +─────────────────────+', cls: 'dim separator' },
    ...rows,
    { text: '  +─────────────────────+', cls: 'dim separator' },
  ];
}

function wrapText(text, maxLen) {
  const words = text.split(' ');
  const lines = [];
  let current = '';
  words.forEach(word => {
    if ((current + ' ' + word).trim().length > maxLen) {
      if (current) lines.push(current);
      current = word;
    } else {
      current = (current + ' ' + word).trim();
    }
  });
  if (current) lines.push(current);
  return lines;
}

function contact() {
  printLines([
    { text: '', cls: '' },
    { text: '─── Contact ──────────────────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
    { text: `  Email        ${CONTACT.email}`, cls: '' },
    { text: '', cls: '' },
  ]);

  // Print links as actual anchor tags
  const block = document.createElement('div');
  block.className = 'output-block';

  const links = [
    { label: '  Instagram    ', href: CONTACT.instagram, display: CONTACT.instagram },
    { label: '  TikTok       ', href: CONTACT.tiktok,    display: CONTACT.tiktok },
    { label: '  GitHub       ', href: CONTACT.github,    display: CONTACT.github },
  ];

  links.forEach(({ label, href, display }) => {
    const span = document.createElement('span');
    span.className = 'output-line';
    span.textContent = label;
    const a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = display;
    span.appendChild(a);
    block.appendChild(span);
    block.appendChild(document.createTextNode('\n'));
  });

  termOutput.appendChild(block);

  printLines([
    { text: '', cls: '' },
    { text: '─────────────────────────────────────────────────────────', cls: 'dim separator' },
    { text: '', cls: '' },
  ]);
}

function clear() {
  clearOutput();
}

// ─────────────────────────────────────────────
//  INPUT EVENTS
// ─────────────────────────────────────────────

termInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const val = termInput.value;
    termInput.value = '';
    handleCommand(val);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIdx > 0) {
      historyIdx--;
      termInput.value = cmdHistory[historyIdx] || '';
      // Move cursor to end
      setTimeout(() => {
        termInput.selectionStart = termInput.selectionEnd = termInput.value.length;
      }, 0);
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIdx < cmdHistory.length - 1) {
      historyIdx++;
      termInput.value = cmdHistory[historyIdx] || '';
    } else {
      historyIdx = cmdHistory.length;
      termInput.value = '';
    }
  } else if (e.key === 'Tab') {
    e.preventDefault();
    // Basic tab completion
    const val = termInput.value.trim().toLowerCase();
    const allCmds = ['help', 'whoami', 'about', 'skills', 'projects', 'open', 'contact', 'clear', 'pixel-art'];
    const projectNames = Object.keys(PROJECTS);
    const match = allCmds.find(c => c.startsWith(val));
    if (match && val) {
      termInput.value = match + (match === 'open' ? ' ' : '');
    } else {
      // If prefix is 'open ', try to complete project name
      const openMatch = val.match(/^open\s+(.*)$/);
      if (openMatch) {
        const prefix = openMatch[1];
        const pmatch = projectNames.find(p => p.startsWith(prefix));
        if (pmatch) termInput.value = 'open ' + pmatch;
      }
    }
  }
});

// Focus terminal on click anywhere
document.getElementById('terminal-body').addEventListener('click', (e) => {
  // Don't steal focus from links
  if (e.target.tagName === 'A') return;
  termInput.focus();
});

document.getElementById('terminal-wrapper').addEventListener('click', (e) => {
  if (e.target.tagName === 'A') return;
  termInput.focus();
});

// ─────────────────────────────────────────────
//  PIXEL ART EDITOR
// ─────────────────────────────────────────────

const pixelModal   = document.getElementById('pixel-modal');
const pixelCanvas  = document.getElementById('pixel-canvas');
const ctx          = pixelCanvas.getContext('2d');
const paletteEl    = document.getElementById('color-palette');
const activeColorEl = document.getElementById('active-color-display');

const PALETTE = [
  '#0d1117', '#161b22', '#21262d', '#484f58',
  '#6e7681', '#c9d1d9', '#ffffff', '#58a6ff',
  '#3fb950', '#d29922', '#f85149', '#a5d6ff',
  '#7ee787', '#e3b341', '#ff7b72', '#cae8ff',
];

let gridSize     = 16;
let cellSize     = 0;
let currentTool  = 'pencil';
let currentColor = '#58a6ff';
let isDrawing    = false;
let gridState    = [];
let undoStack    = [];
let redoStack    = [];

function initGrid() {
  gridState = Array.from({ length: gridSize }, () =>
    Array(gridSize).fill(null)
  );
}

function getCanvasDisplaySize() {
  const panel = document.getElementById('pixel-panel');
  const workspace = document.getElementById('pixel-workspace');
  const sidebarW = 120 + 12 + 24; // sidebar width + gap + padding
  const availW = Math.min(panel.offsetWidth - sidebarW - 24, 480);
  const availH = workspace.offsetHeight || 340;
  const maxCell = Math.floor(Math.min(availW, availH) / gridSize);
  return Math.max(8, maxCell) * gridSize;
}

function resizeCanvas() {
  const size = getCanvasDisplaySize();
  cellSize = size / gridSize;
  pixelCanvas.width  = size;
  pixelCanvas.height = size;
  pixelCanvas.style.width  = size + 'px';
  pixelCanvas.style.height = size + 'px';
  redrawCanvas();
}

function redrawCanvas() {
  ctx.clearRect(0, 0, pixelCanvas.width, pixelCanvas.height);

  // Draw cells
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const color = gridState[r][c];
      if (color) {
        ctx.fillStyle = color;
        ctx.fillRect(c * cellSize, r * cellSize, cellSize, cellSize);
      }
    }
  }

  // Grid lines
  ctx.strokeStyle = 'rgba(33, 38, 45, 0.7)';
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= gridSize; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cellSize, 0);
    ctx.lineTo(i * cellSize, pixelCanvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * cellSize);
    ctx.lineTo(pixelCanvas.width, i * cellSize);
    ctx.stroke();
  }
}

function getCellFromEvent(e) {
  const rect = pixelCanvas.getBoundingClientRect();
  const scaleX = pixelCanvas.width  / rect.width;
  const scaleY = pixelCanvas.height / rect.height;
  let clientX, clientY;
  if (e.touches && e.touches.length > 0) {
    clientX = e.touches[0].clientX;
    clientY = e.touches[0].clientY;
  } else {
    clientX = e.clientX;
    clientY = e.clientY;
  }
  const x = (clientX - rect.left) * scaleX;
  const y = (clientY - rect.top)  * scaleY;
  const col = Math.floor(x / cellSize);
  const row = Math.floor(y / cellSize);
  if (col < 0 || col >= gridSize || row < 0 || row >= gridSize) return null;
  return { row, col };
}

function paintCell(cell) {
  if (!cell) return;
  const { row, col } = cell;

  if (currentTool === 'eyedropper') {
    const picked = gridState[row][col];
    if (picked) {
      currentColor = picked;
      updateActiveColor();
    }
    return;
  }

  const color = currentTool === 'eraser' ? null : currentColor;
  if (gridState[row][col] === color) return;
  gridState[row][col] = color;

  // Redraw just that cell
  if (color) {
    ctx.fillStyle = color;
    ctx.fillRect(col * cellSize, row * cellSize, cellSize, cellSize);
  } else {
    ctx.clearRect(col * cellSize, row * cellSize, cellSize, cellSize);
  }
  // Redraw grid lines over cell
  ctx.strokeStyle = 'rgba(33, 38, 45, 0.7)';
  ctx.lineWidth = 0.5;
  ctx.strokeRect(col * cellSize, row * cellSize, cellSize, cellSize);
}

function floodFill(startRow, startCol, targetColor, fillColor) {
  if (targetColor === fillColor) return;
  const stack = [[startRow, startCol]];
  while (stack.length) {
    const [r, c] = stack.pop();
    if (r < 0 || r >= gridSize || c < 0 || c >= gridSize) continue;
    if (gridState[r][c] !== targetColor) continue;
    gridState[r][c] = fillColor;
    stack.push([r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]);
  }
}

function pushUndo() {
  undoStack.push(gridState.map(row => [...row]));
  if (undoStack.length > 50) undoStack.shift();
  redoStack = [];
}

// Canvas events
pixelCanvas.addEventListener('mousedown', (e) => {
  pushUndo();
  isDrawing = true;
  const cell = getCellFromEvent(e);
  if (currentTool === 'fill') {
    if (!cell) return;
    const { row, col } = cell;
    const target = gridState[row][col];
    const fill   = currentTool === 'eraser' ? null : currentColor;
    floodFill(row, col, target, fill);
    redrawCanvas();
  } else {
    paintCell(cell);
  }
});

pixelCanvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;
  if (currentTool === 'fill' || currentTool === 'eyedropper') return;
  paintCell(getCellFromEvent(e));
});

pixelCanvas.addEventListener('mouseup',    () => { isDrawing = false; });
pixelCanvas.addEventListener('mouseleave', () => { isDrawing = false; });

// Touch support
pixelCanvas.addEventListener('touchstart', (e) => {
  e.preventDefault();
  pushUndo();
  isDrawing = true;
  const cell = getCellFromEvent(e);
  if (currentTool === 'fill') {
    if (!cell) return;
    const target = gridState[cell.row][cell.col];
    floodFill(cell.row, cell.col, target, currentColor);
    redrawCanvas();
  } else {
    paintCell(cell);
  }
}, { passive: false });

pixelCanvas.addEventListener('touchmove', (e) => {
  e.preventDefault();
  if (!isDrawing) return;
  if (currentTool === 'fill' || currentTool === 'eyedropper') return;
  paintCell(getCellFromEvent(e));
}, { passive: false });

pixelCanvas.addEventListener('touchend', () => { isDrawing = false; });

// Tool buttons
document.querySelectorAll('.tool-btn[data-tool]').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tool-btn[data-tool]').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentTool = btn.dataset.tool;
  });
});

// Undo / Redo / Clear / Export
document.getElementById('btn-undo').addEventListener('click', () => {
  if (!undoStack.length) return;
  redoStack.push(gridState.map(row => [...row]));
  gridState = undoStack.pop();
  redrawCanvas();
});

document.getElementById('btn-redo').addEventListener('click', () => {
  if (!redoStack.length) return;
  undoStack.push(gridState.map(row => [...row]));
  gridState = redoStack.pop();
  redrawCanvas();
});

document.getElementById('btn-clear').addEventListener('click', () => {
  pushUndo();
  initGrid();
  redrawCanvas();
});

document.getElementById('btn-export').addEventListener('click', () => {
  // Export at 8x scale for crisp PNG
  const scale = 8;
  const exportCanvas = document.createElement('canvas');
  exportCanvas.width  = gridSize * scale;
  exportCanvas.height = gridSize * scale;
  const ectx = exportCanvas.getContext('2d');
  ectx.imageSmoothingEnabled = false;

  // Background transparent
  for (let r = 0; r < gridSize; r++) {
    for (let c = 0; c < gridSize; c++) {
      const color = gridState[r][c];
      if (color) {
        ectx.fillStyle = color;
        ectx.fillRect(c * scale, r * scale, scale, scale);
      }
    }
  }

  const link = document.createElement('a');
  link.download = `raywisp-pixel-${gridSize}x${gridSize}.png`;
  link.href = exportCanvas.toDataURL('image/png');
  link.click();
});

// Grid size toggle
document.querySelectorAll('.grid-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.grid-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    gridSize = parseInt(btn.dataset.size, 10);
    initGrid();
    undoStack = [];
    redoStack = [];
    resizeCanvas();
  });
});

// Palette
function buildPalette() {
  paletteEl.innerHTML = '';
  PALETTE.forEach(color => {
    const swatch = document.createElement('div');
    swatch.className = 'palette-swatch';
    swatch.style.background = color;
    swatch.title = color;
    if (color === currentColor) swatch.classList.add('selected');
    swatch.addEventListener('click', () => {
      currentColor = color;
      updateActiveColor();
      document.querySelectorAll('.palette-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
      // Switch back to pencil if eraser/eyedropper was active
      if (currentTool === 'eraser' || currentTool === 'eyedropper') {
        currentTool = 'pencil';
        document.querySelectorAll('.tool-btn[data-tool]').forEach(b => b.classList.remove('active'));
        document.querySelector('.tool-btn[data-tool="pencil"]').classList.add('active');
      }
    });
    paletteEl.appendChild(swatch);
  });
}

function updateActiveColor() {
  activeColorEl.style.background = currentColor;
  document.querySelectorAll('.palette-swatch').forEach(s => {
    s.classList.toggle('selected', s.style.background === currentColor ||
      s.title === currentColor);
  });
}

// Open / Close pixel modal
function openPixelEditor() {
  pixelModal.classList.remove('hidden');
  // Init if first open
  if (!gridState.length) {
    initGrid();
    buildPalette();
    updateActiveColor();
  }
  // Wait a frame for layout
  requestAnimationFrame(() => {
    resizeCanvas();
  });

  printLines([
    { text: '', cls: '' },
    { text: '[ Pixel Editor launched ]', cls: 'success' },
    { text: '  Close the editor to return to the terminal.', cls: 'dim' },
    { text: '', cls: '' },
  ]);
}

document.getElementById('pixel-close').addEventListener('click', () => {
  pixelModal.classList.add('hidden');
  termInput.focus();
});

pixelModal.addEventListener('click', (e) => {
  if (e.target === pixelModal) {
    pixelModal.classList.add('hidden');
    termInput.focus();
  }
});

// Close pixel editor on Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !pixelModal.classList.contains('hidden')) {
    pixelModal.classList.add('hidden');
    termInput.focus();
  }
});

// Resize canvas when window resizes
window.addEventListener('resize', () => {
  if (!pixelModal.classList.contains('hidden')) {
    resizeCanvas();
  }
});

// ─────────────────────────────────────────────
//  INIT
// ─────────────────────────────────────────────

// Initialize grid immediately so editor is ready
initGrid();
buildPalette();
updateActiveColor();

// Boot
runBoot();
