const xpStyles = `
/* XP Desktop Overlay */
#xp-overlay {
  position: fixed;
  inset: 0;
  z-index: 1000;
  background: url('./xp-wallpaper.jpg') no-repeat center center;
  background-size: cover;
  font-family: Tahoma, 'Segoe UI', sans-serif;
  display: flex;
  flex-direction: column;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.5s ease;
}
#xp-overlay.active {
  opacity: 1;
  pointer-events: auto;
}

/* Icons */
.xp-desktop-icons {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-wrap: wrap;
  align-content: flex-start;
  gap: 20px 10px;
  max-height: calc(100vh - 40px);
  overflow: hidden;
}
.xp-icon {
  width: 74px;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
}
.xp-icon img {
  width: 32px;
  height: 32px;
  margin-bottom: 4px;
  pointer-events: none;
}
.xp-icon span {
  color: white;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.8);
  font-size: 11px;
  text-align: center;
  user-select: none;
  padding: 2px 4px;
}
.xp-icon:hover span {
  background: rgba(49, 106, 197, 0.6);
  border: 1px dotted rgba(255,255,255,0.4);
}

/* Taskbar */
.xp-taskbar {
  height: 30px;
  background: linear-gradient(to right, #245edb 0%, #3f8cf3 9%, #245edb 18%, #245edb 92%, #333 100%);
  display: flex;
  align-items: center;
  box-shadow: 0 -1px 3px rgba(0,0,0,0.3);
  position: relative;
}
.xp-start-btn {
  background: linear-gradient(to bottom, #4cbb17, #2d860d);
  color: white;
  font-weight: bold;
  font-style: italic;
  font-size: 14px;
  height: 100%;
  padding: 0 16px 0 35px;
  border-right: 1px solid #1f2f17;
  display: flex;
  align-items: center;
  cursor: pointer;
  box-shadow: inset 1px 1px 2px rgba(255,255,255,0.4);
  position: relative;
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
}
.xp-start-btn::before {
  content: "⊞";
  position: absolute;
  left: 8px;
  font-size: 18px;
  font-style: normal;
  text-shadow: 1px 1px 2px rgba(0,0,0,0.5);
}
.xp-start-btn:hover {
  background: linear-gradient(to bottom, #5ce21b, #30940d);
}

/* Open Windows List in Taskbar */
.xp-taskbar-tasks {
  flex: 1;
  display: flex;
  align-items: center;
  padding: 0 5px;
  gap: 2px;
}
.xp-taskbar-item {
  background: linear-gradient(to bottom, #3a82f3, #225ce8);
  color: white;
  font-size: 11px;
  padding: 0 10px;
  height: 24px;
  line-height: 24px;
  border-radius: 2px;
  max-width: 150px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  box-shadow: inset 1px 1px 1px rgba(255,255,255,0.2), 1px 1px 2px rgba(0,0,0,0.3);
  cursor: pointer;
}
.xp-taskbar-item.active {
  background: linear-gradient(to bottom, #1046bc, #1459e7);
  box-shadow: inset 1px 1px 2px rgba(0,0,0,0.4);
}

/* System Tray */
.xp-sys-tray {
  height: 100%;
  background: linear-gradient(to bottom, #1291ec, #0b6ed7);
  border-left: 1px solid rgba(255,255,255,0.3);
  padding: 0 10px;
  display: flex;
  align-items: center;
  color: white;
  font-size: 11px;
  box-shadow: inset 1px 0px 2px rgba(0,0,0,0.2);
}

/* Windows */
.xp-window {
  position: absolute;
  top: 50px;
  left: 50px;
  width: 700px;
  max-width: 90vw;
  background: #ece9d8;
  border: 1px solid #00138c;
  border-top-left-radius: 6px;
  border-top-right-radius: 6px;
  box-shadow: 2px 2px 8px rgba(0,0,0,0.5);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.xp-titlebar {
  background: linear-gradient(to right, #0058e6, #3f8cf3);
  padding: 3px 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  user-select: none;
  cursor: grab;
}
.xp-titlebar:active {
  cursor: grabbing;
}
.xp-title-text {
  color: white;
  font-weight: bold;
  font-size: 12px;
  text-shadow: 1px 1px 1px #0f1089;
  display: flex;
  align-items: center;
  gap: 4px;
}
.xp-title-text img {
  width: 14px;
  height: 14px;
}
.xp-win-controls {
  display: flex;
  gap: 2px;
}
.xp-win-btn {
  width: 21px;
  height: 21px;
  background: linear-gradient(to bottom, #fff, #d3d3d3);
  border: 1px solid white;
  border-radius: 3px;
  box-shadow: 1px 1px 1px rgba(0,0,0,0.3);
  font-family: inherit;
  font-weight: bold;
  font-size: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  line-height: 1;
}
.xp-win-btn:active {
  background: #b5b5b5;
  box-shadow: inset 1px 1px 2px rgba(0,0,0,0.4);
}
.xp-win-close {
  background: linear-gradient(to bottom, #f3abaa, #e14039);
  color: white;
}
.xp-win-close:active {
  background: #c7251e;
}

/* Window Content */
.xp-content-area {
  background: white;
  border: 2px inset #ece9d8;
  margin: 2px;
  padding: 12px 20px;
  height: 480px;
  overflow-y: auto;
  font-size: 13px;
  color: #000;
  line-height: 1.5;
}
.xp-content-area h2 {
  font-size: 14px;
  border-bottom: 1px solid #ccc;
  padding-bottom: 2px;
  margin-top: 0;
}
.xp-content-area section {
  margin-bottom: 12px;
}
.xp-content-area ul {
  padding-left: 20px;
  margin: 4px 0;
}

/* Start Menu (basic stub) */
.xp-start-menu {
  position: absolute;
  bottom: 30px;
  left: 0;
  width: 300px;
  background: white;
  border: 1px solid #0058e6;
  border-top-right-radius: 5px;
  box-shadow: 2px -2px 5px rgba(0,0,0,0.3);
  display: none;
  flex-direction: column;
}
.xp-start-menu.active {
  display: flex;
}
.xp-start-header {
  background: linear-gradient(to right, #0058e6, #3f8cf3);
  color: white;
  padding: 10px;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 10px;
}
.xp-start-user-icon {
  width: 32px;
  height: 32px;
  background: orange;
  border: 1px solid white;
  border-radius: 3px;
}
.xp-start-actions {
  display: flex;
  flex-direction: column;
  padding: 5px;
}
.xp-start-actions button {
  text-align: left;
  padding: 8px 10px;
  background: transparent;
  border: none;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
}
.xp-start-actions button:hover {
  background: #3f8cf3;
  color: white;
}
.xp-start-actions button img {
  width: 24px;
  height: 24px;
}
.xp-start-footer {
  background: linear-gradient(to right, #3f8cf3, #0058e6);
  padding: 8px 10px;
  display: flex;
  justify-content: flex-end;
}
.xp-shutdown-btn {
  background: transparent;
  color: white;
  border: none;
  font-family: inherit;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 5px;
}
.xp-shutdown-btn:hover {
  text-decoration: underline;
}
.xp-shutdown-icon {
  width: 18px;
  height: 18px;
  background: red;
  border: 1px solid white;
  border-radius: 3px;
}
`;

// Helper: inject styles if they don't exist
if (!document.getElementById('xp-styles')) {
  const styleEl = document.createElement('style');
  styleEl.id = 'xp-styles';
  styleEl.textContent = xpStyles;
  document.head.appendChild(styleEl);
}

// Data for files
const FILE_DATA = {
  'Introduction.doc': '<h2>What Problems Are We Addressing?</h2><section><strong>Modern Agile teams face several operational inefficiencies:</strong><br><br><strong>🔹 Backlog Complexity</strong><br>Large backlogs often contain vague user stories, inconsistent formatting, and missing acceptance criteria.<br><br><strong>🔹 Poor Estimation Accuracy</strong><br>Story point estimation is subjective and varies between team members.<br><br><strong>🔹 Hidden Dependencies</strong><br>Cross-ticket dependencies are frequently overlooked until sprint execution, causing delays.<br><br><strong>🔹 Manual Resource Allocation</strong><br>Task assignment is often based on intuition rather than data-driven workload analysis.<br><br><strong>🔹 Lack of Early Risk Detection</strong><br>Risks and blockers are identified reactively instead of proactively.<br><br><strong>🔹 Leadership Visibility Gaps</strong><br>Engineering leadership lacks structured daily health summaries without manual reporting.</section>',
  'Solution.xls': '<h2>How Are We Solving These Problems?</h2><section><strong>Our AI Agent introduces automation and structured intelligence into the workflow:</strong><br><br><strong>✔ Automated Backlog Ingestion</strong><br>Parses and structures ticket data into standardized formats.<br><br><strong>✔ Ticket Decomposition Engine</strong><br>Breaks large user stories into smaller technical sub-tasks with clear Acceptance Criteria (AC).<br><br><strong>✔ AI-Based Story Point Estimation</strong><br>Uses historical sprint data and complexity patterns to generate consistent effort estimates.<br><br><strong>✔ Smart Dependency Mapping</strong><br>Identifies Finish-to-Start dependencies and sequencing constraints automatically.<br><br><strong>✔ Risk Detection Layer</strong><br>Detects missing prerequisites and potential blockers before sprint kickoff.<br><br><strong>✔ Executive Summary Generator</strong><br>Produces structured daily health reports in JSON format for leadership consumption.</section>',
  'helping team.doc': '<h2>How Is Our Agent Helping Teams?</h2><section>The agent functions as a continuous planning assistant.<br><br>It helps teams by:<ul><li>Reducing manual backlog grooming effort</li><li>Increasing estimation consistency</li><li>Preventing sprint-level surprises</li><li>Improving delivery predictability</li><li>Enabling proactive risk management</li><li>Enhancing leadership visibility</li></ul>It allows engineers to focus on building rather than managing process overhead.</section>',
  'better than manual.doc': '<h2>How Are We Better Than Manual Project Management?</h2><section><table style="width:100%; text-align:left; border-collapse:collapse;"><tr><th style="border-bottom:1px solid #ccc; padding-bottom:5px;">Manual Approach</th><th style="border-bottom:1px solid #ccc; padding-bottom:5px;">Our AI Agent</th></tr><tr><td style="padding:5px 0;">Subjective estimation</td><td>Data-driven estimation</td></tr><tr><td style="padding:5px 0;">Reactive blocker detection</td><td>Proactive dependency mapping</td></tr><tr><td style="padding:5px 0;">Time-consuming backlog grooming</td><td>Automated decomposition</td></tr><tr><td style="padding:5px 0;">Manual reporting</td><td>Automated executive summaries</td></tr><tr><td style="padding:5px 0;">Inconsistent task assignment</td><td>Logic-based resource mapping</td></tr><tr><td style="padding:5px 0;">Human oversight limitations</td><td>Continuous monitoring</td></tr></table></section>',
  'Team.txt': '<h2>Team Roles</h2><ul><li>Pranjal Negi</li><li>joash biji varghese</li><li>adithya.g</li><li>l r chaitanya</li></ul>',
  'Tools.ppt': '<h2>Tools</h2><ul><li>T1: Python</li><li>T2: Lang Graph </li><li>T3: CrewAI </li><li>T4: Gemini API</li><li>T5:Sentence-Transformers </li><li>T6:SQLite </li><li>T7:NumPy</li><li>T8:Cosine Similarity </li><li>T9:DAG</li><li>T10:Kahns Algorithm </li><li>Longest Path Algorithm </li></ul>'
};

const ICONS = [
  { label: 'My Computer', type: 'system', fileIcon: '🖥' },
  { label: 'Recycle Bin', type: 'system', fileIcon: '🗑' },
  { label: 'Introduction.doc', type: 'doc', fileIcon: '📄' },
  { label: 'Solution.xls', type: 'doc', fileIcon: '📊' },
  { label: 'helping team.doc', type: 'doc', fileIcon: '📄' },
  { label: 'better than manual.doc', type: 'doc', fileIcon: '📄' },
  { label: 'Team.txt', type: 'doc', fileIcon: '📝' },
  { label: 'Tools.ppt', type: 'doc', fileIcon: '📈' },
];

let zIndexCtr = 10;
let overlayEl = null;

function createIconBase64(emoji) {
  const canvas = document.createElement('canvas');
  canvas.width = 32; canvas.height = 32;
  const ctx = canvas.getContext('2d');
  ctx.font = '24px serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(emoji, 16, 16);
  return canvas.toDataURL();
}

function initOverlay(onExit) {
  if (overlayEl) return overlayEl;

  overlayEl = document.createElement('div');
  overlayEl.id = 'xp-overlay';
  document.body.appendChild(overlayEl);

  // Desktop Area
  const desktopIcons = document.createElement('div');
  desktopIcons.className = 'xp-desktop-icons';
  overlayEl.appendChild(desktopIcons);

  // Taskbar Area
  const taskbar = document.createElement('div');
  taskbar.className = 'xp-taskbar';

  const startBtn = document.createElement('div');
  startBtn.className = 'xp-start-btn';
  startBtn.textContent = 'start';

  const taskbarTasks = document.createElement('div');
  taskbarTasks.className = 'xp-taskbar-tasks';

  const sysTray = document.createElement('div');
  sysTray.className = 'xp-sys-tray';
  sysTray.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  taskbar.appendChild(startBtn);
  taskbar.appendChild(taskbarTasks);
  taskbar.appendChild(sysTray);
  overlayEl.appendChild(taskbar);

  // Start Menu
  const startMenu = document.createElement('div');
  startMenu.className = 'xp-start-menu';
  startMenu.innerHTML = '<div class="xp-start-header"><div class="xp-start-user-icon"></div> Project Admin</div>' +
    '<div class="xp-start-actions">' +
    '<button><img src="' + createIconBase64('📁') + '"/> My Documents</button>' +
    '<button><img src="' + createIconBase64('⚙️') + '"/> Control Panel</button>' +
    '</div>' +
    '<div class="xp-start-footer">' +
    '<button class="xp-shutdown-btn" id="xp-btn-shutdown">' +
    '<div class="xp-shutdown-icon"></div> Shut Down (Exit)' +
    '</button>' +
    '</div>';
  overlayEl.appendChild(startMenu);

  // Bind Start Menu toggle
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    startMenu.classList.toggle('active');
  });

  // Close start menu when clicking desktop
  overlayEl.addEventListener('click', () => {
    startMenu.classList.remove('active');
  });

  // Shut down
  startMenu.querySelector('#xp-btn-shutdown').addEventListener('click', () => {
    startMenu.classList.remove('active');
    if (onExit) onExit();
  });

  // Populate desktop icons
  ICONS.forEach(iconData => {
    const iconEl = document.createElement('div');
    iconEl.className = 'xp-icon';
    iconEl.innerHTML = '<img src="' + createIconBase64(iconData.fileIcon) + '"/><span>' + iconData.label + '</span>';
    iconEl.addEventListener('click', (e) => {
      e.stopPropagation();
      if (iconData.type === 'doc') {
        openWindow(iconData, taskbarTasks, overlayEl);
      }
    });
    desktopIcons.appendChild(iconEl);
  });

  // Clock interval
  setInterval(() => {
    sysTray.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  }, 10000);

  return overlayEl;
}

function openWindow(iconData, taskbarTasks, container) {
  zIndexCtr++;

  const win = document.createElement('div');
  win.className = 'xp-window';
  win.style.zIndex = zIndexCtr;

  // Constrain spawn within screen bounds
  const maxLeft = Math.max(0, window.innerWidth - 450);
  const maxTop = Math.max(0, window.innerHeight - 300 - 40);
  win.style.left = Math.min(maxLeft, 50 + Math.random() * 150) + 'px';
  win.style.top = Math.min(maxTop, 50 + Math.random() * 150) + 'px';

  // Titlebar
  const titleBar = document.createElement('div');
  titleBar.className = 'xp-titlebar';

  const titleText = document.createElement('div');
  titleText.className = 'xp-title-text';
  titleText.innerHTML = '<img src="' + createIconBase64(iconData.fileIcon) + '"/> ' + iconData.label;

  const controls = document.createElement('div');
  controls.className = 'xp-win-controls';
  controls.innerHTML = '<button class="xp-win-btn">_</button><button class="xp-win-btn">□</button><button class="xp-win-btn xp-win-close">X</button>';

  titleBar.appendChild(titleText);
  titleBar.appendChild(controls);
  win.appendChild(titleBar);

  // Content
  const content = document.createElement('div');
  content.className = 'xp-content-area';
  content.innerHTML = FILE_DATA[iconData.label] || 'Empty document.';
  win.appendChild(content);

  container.appendChild(win);

  // Taskbar Entry
  const tbItem = document.createElement('div');
  tbItem.className = 'xp-taskbar-item active';
  tbItem.textContent = iconData.label;
  taskbarTasks.appendChild(tbItem);

  // Focus mechanics
  win.addEventListener('mousedown', () => {
    zIndexCtr++;
    win.style.zIndex = zIndexCtr;
    Array.from(taskbarTasks.children).forEach(c => c.classList.remove('active'));
    tbItem.classList.add('active');
  });

  // Dragging mechanics
  let isDragging = false;
  let offsetX, offsetY;

  function onMouseMove(e) {
    if (!isDragging) return;

    let newLeft = e.clientX - offsetX;
    let newTop = e.clientY - offsetY;

    const winW = win.offsetWidth || 700;
    const winH = win.offsetHeight || 530;
    const maxLeft = window.innerWidth - winW;
    const maxTop = window.innerHeight - winH - 30; // Leave space for taskbar

    newLeft = Math.max(0, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));

    win.style.left = newLeft + 'px';
    win.style.top = newTop + 'px';
  }

  function onMouseUp() {
    isDragging = false;
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
  }

  titleBar.addEventListener('mousedown', (e) => {
    if (e.target.tagName === 'BUTTON') return;
    isDragging = true;
    offsetX = e.clientX - win.getBoundingClientRect().left;
    offsetY = e.clientY - win.getBoundingClientRect().top;
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  });

  // Close functionality
  controls.querySelector('.xp-win-close').addEventListener('click', () => {
    win.remove();
    tbItem.remove();
  });
}

export function showDesktop(onExitMode) {
  const el = initOverlay(onExitMode);
  el.classList.add('active');
}

export function hideDesktop() {
  if (overlayEl) {
    overlayEl.classList.remove('active');
    // Clean up windows on exit
    const windows = overlayEl.querySelectorAll('.xp-window');
    windows.forEach(w => w.remove());
    const tasks = overlayEl.querySelectorAll('.xp-taskbar-item');
    tasks.forEach(t => t.remove());
    overlayEl.querySelector('.xp-start-menu').classList.remove('active');
  }
}
