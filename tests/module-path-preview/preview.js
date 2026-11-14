'use strict';

// Deliberately synthetic. This page does not load the app shell, data or auth.
const modules = [
  ['computer-science', 'Computer Science', 'Practise reading code, tracing algorithms and reasoning about data.', ['Programming fundamentals', 'Functions, scope and return values', 'Tracing algorithms and analysing time complexity'], ['Code tracing drills', 'Algorithm challenge set']],
  ['mathematics', 'Mathematics', 'Work through proofs, calculations and applications from the first semester.', ['Real analysis', 'Riemann integration', 'Vectors and matrices'], ['Complex numbers practice', 'Differential equations challenge set']],
  ['mechanics', 'Mechanics', 'Build confidence in equilibrium, motion and structural analysis.', ['Properties of plane areas', 'Internal forces', 'Shear force and bending moment diagrams'], ['Kinematics drills', 'Mechanical vibrations challenge set']],
  ['fluid-mechanics', 'Fluid Mechanics', 'Apply fluid properties and conservation laws to engineering problems.', ['Properties of fluids', 'Hydrostatic pressure and thrust', 'Conservation of mass and energy'], ['Flow calculations', 'Hydraulic machinery challenge set']],
  ['material-science', 'Material Science', 'Connect the structure of materials to their properties and behaviour.', ['Atomic bonding', 'Crystal structures', 'Mechanical properties of solids'], ['Crystal structure drills', 'Materials selection challenge set']],
  ['electrical', 'Electrical', 'Practise circuit analysis and the principles of alternating current.', ['Basic circuit analysis', 'AC theory and phasor diagrams', 'Impedance, admittance and power'], ['Three-phase circuits practice', 'Electrical installations challenge set']]
];

const workspace = document.querySelector('.workspace');
const byId = id => document.getElementById(id);
const moduleSelect = byId('module-select');
const viewState = byId('view-state');
const platforms = byId('platforms');
const pathState = byId('path-state');
const panel = byId('action-panel');
const action = byId('open-item');
const session = byId('session');
const siteHeader = document.querySelector('.site-header');
const launcher = byId('assistant-launcher');
const pathSlot = node('div', 'mascot-slot path-mascot');
const loadingSlot = node('div', 'mascot-slot loading-mascot');
const pathMascot = MoraMascot.mount(pathSlot);
const loadingMascot = MoraMascot.mount(loadingSlot);
const assistantMascot = MoraMascot.mount(byId('launcher-mascot'), true);
const resultMascot = MoraMascot.mount(byId('result-mascot'));
const indicator = document.querySelector('.mode-indicator');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const hover = matchMedia('(hover: hover) and (pointer: fine)');
const animations = new Map();
const spring = { type: 'spring', stiffness: 340, damping: 27, mass: .65 };
const remembered = { mastery: null, archives: null };
let mode = 'mastery';
let selected = null;
let visibleItems = [];
let jumpRevision = 0;
let travelSlot;
let landingTimer;

function stop(element) {
  animations.get(element)?.stop();
  animations.delete(element);
}

function play(element, frames, options) {
  if (!element) return;
  stop(element);
  if (reduced.matches || document.hidden || !window.Motion?.animate) return;
  const animation = window.Motion.animate(element, frames, options);
  animations.set(element, animation);
  animation.then(() => {
    if (animations.get(element) === animation) animations.delete(element);
  });
  return animation;
}

function settleMotion() {
  for (const element of animations.keys()) {
    stop(element);
    element.style.removeProperty('transform');
    element.style.removeProperty('opacity');
  }
  indicator.style.transform = mode === 'archives' ? 'translateX(100%)' : 'translateX(0%)';
  placeMascot(false);
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function fixture() {
  const [key, title, description, topics, collections] = modules[Number(moduleSelect.value)];
  const group = (title, labels, prefix, counts, completed = -1) => ({
    title,
    items: labels.map((label, i) => ({ id: `${prefix}-${i}`, label, count: counts[i], completed: i === completed, group: title, kind: prefix }))
  });
  return { key, title, description,
    mastery: [group('Unit-wise past papers', topics, 'unit', [12, 18, 14], 0), group('Additional practice', collections, 'practice', [8, 10])],
    archives: [group('2025', ['2025 · Batch A', '2025 · Batch B'], 'paper', [24, 26]), group('2024', ['2024 · Full paper'], 'archive', [22], 0)]
  };
}

function questionCount(item) {
  return `${item.count} ${item.count === 1 ? 'question' : 'questions'}`;
}

function platformGraphic(kind, completed) {
  const icon = completed ? '<path d="m-6 0 4 4 8-8"/>' :
    kind === 'unit' ? '<path d="M-7 5h6q1 0 1 2 0-2 1-2h6V-5H2q-2 0-2 2 0-2-2-2h-5zM0-3v10"/>' :
    kind === 'practice' ? '<path d="M0-7 1.6-1.7 7 0 1.6 1.7 0 7-1.6 1.7-7 0l5.4-1.7z"/>' :
      '<path d="M-5-7h7l3 3V7H-5zM2-7v3h3M-2 0h4m-4 3h4"/>';
  return `<span class="platform-footprint"><svg class="platform" viewBox="0 0 142 100" aria-hidden="true" focusable="false">
    <ellipse class="plate-shadow" cx="72" cy="78" rx="59" ry="11"/>
    <ellipse class="selection-ring" cx="71" cy="60" rx="65" ry="33"/>
    <path class="plate-edge" d="M15 53h112v11c0 15-25 27-56 27S15 79 15 64Z"/>
    <path class="plate-facet" d="M15 57 36 65l-4 16q-17-7-17-17Zm82 16 30-16v7q0 11-22 20Z"/>
    <ellipse class="plate-face" cx="71" cy="53" rx="56" ry="29"/>
    <ellipse class="plate-rim" cx="71" cy="48" rx="47" ry="23"/>
    <ellipse class="plate-center" cx="71" cy="47" rx="37" ry="17"/>
    <ellipse class="plate-ring" cx="71" cy="47" rx="42" ry="20" pathLength="152"/>
    <g class="plate-icon" transform="translate(71 47) scale(1.35)">${icon}</g>
  </svg></span>`;
}

function addGroup(group, offset) {
  const section = node('section', mode === 'archives' ? 'path-group archive-group' : 'path-group');
  const heading = node('h2', '', group.title);
  const track = node('div', 'path-track');
  const list = node('ol');
  if (group.items.length > 1) {
    track.insertAdjacentHTML('afterbegin', '<svg class="connector" aria-hidden="true"><path/></svg>');
  }
  for (const [index,item] of group.items.entries()) {
    const li = node('li');
    li.dataset.pathBend = String((offset+index)%4);
    const button = node('button', 'platform-row');
    button.type = 'button';
    button.dataset.platform = item.id;
    button.insertAdjacentHTML('afterbegin', platformGraphic(item.kind, item.completed));
    const label = node('span');
    label.append(node('span', 'row-title', item.label), node('span', 'row-count', questionCount(item)));
    const status = node('span', 'row-status');
    if (item.completed) status.append(node('span', 'completed', '✓ Completed'));
    const active = node('span', 'selected', 'Selected');
    status.append(active);
    label.append(status);
    button.append(label);
    li.append(button);
    list.append(li);
  }
  track.append(list);
  section.append(heading, track);
  platforms.append(section);
}

function drawConnectors() {
  for (const track of platforms.querySelectorAll('.path-track:has(.connector)')) {
    const frame = track.getBoundingClientRect();
    const points = Array.from(track.querySelectorAll('.platform-footprint'), platform => {
      const box = platform.getBoundingClientRect();
      return [box.left + box.width / 2 - frame.left, box.top + box.height * .55 - frame.top];
    });
    const path = points.slice(1).map(([x,y], i) => {
      const [lastX,lastY] = points[i];
      const mid = (y + lastY) / 2;
      return `C ${lastX} ${mid}, ${x} ${mid}, ${x} ${y}`;
    }).join(' ');
    track.querySelector('path').setAttribute('d', `M ${points[0].join(' ')} ${path}`);
  }
}

function placeMascot(jump) {
  const revision = ++jumpRevision;
  clearTimeout(landingTimer);
  stop(pathSlot);
  if (!pathSlot.isConnected || workspace.hidden) return;
  const plate = platforms.querySelector('[aria-pressed=true] .platform-footprint');
  if (!plate) return;
  const box = plate.getBoundingClientRect();
  const frame = platforms.getBoundingClientRect();
  const x = box.left + box.width / 2 - frame.left - pathSlot.offsetWidth / 2;
  const y = box.top + box.height * .48 - frame.top - pathSlot.offsetHeight * .85;
  const origin = new DOMMatrix(getComputedStyle(pathSlot).transform);
  const pose = byId('mascot-pose').value || 'Idle';
  if (jump && Math.abs(origin.f - y) < 550) {
    pathMascot.pose('Jump');
    const motion = play(pathSlot, { x: [origin.e, x], y: [origin.f, Math.min(origin.f, y) - 25, y] }, { duration: .44, ease: 'easeInOut' });
    if (motion) {
      motion.then(() => {
        if (jumpRevision !== revision) return;
        pathMascot.pose('Land');
        landingTimer = setTimeout(() => pathMascot.pose(byId('mascot-pose').value), 300);
      });
      return;
    }
  }
  pathSlot.style.transform = `translate(${x}px, ${y}px)`;
  pathMascot.pose(pose);
}

function selectItem(id, animate = true) {
  const item = visibleItems.find(candidate => candidate.id === id);
  if (!item || (animate && item === selected)) return;
  selected = item;
  remembered[mode] = id;
  for (const button of platforms.querySelectorAll('.platform-row')) {
    const active = button.dataset.platform === id;
    const changed = button.getAttribute('aria-pressed') !== String(active);
    button.setAttribute('aria-pressed', String(active));
    button.querySelector('.selected').hidden = !active;
    if (active && changed && animate) {
      play(button.querySelector('.platform'), { y: [-5, 0], scale: [1.07, 1] }, spring);
    }
  }
  byId('action-context').textContent = item.group;
  byId('action-title').textContent = item.label;
  byId('action-count').textContent = questionCount(item);
  action.firstElementChild.textContent = item.completed ? 'Review' : 'Start';
  panel.hidden = false;
  placeMascot(animate);
  if (animate) play(byId('action-details'), { opacity: [.65, 1], y: [3, 0] }, { duration: .18 });
}

function showState(status) {
  pathState.hidden = status === 'ready';
  pathState.replaceChildren();
  if (status === 'ready') return;
  if (status === 'offline') {
    pathState.append(node('p', 'offline-note', 'Offline preview · Showing only saved items.'));
    return;
  }
  const box = node('div', 'state-card');
  if (status === 'loading') {
    const skeleton = node('div', 'skeleton');
    skeleton.setAttribute('aria-hidden', 'true');
    skeleton.append(node('span'), node('span'), node('span'));
    box.append(loadingSlot, node('h2', '', 'Loading study options…'), skeleton);
    loadingMascot.pose('Loading');
  } else if (status === 'empty') {
    box.append(node('h2', '', mode === 'mastery' ? 'No practice topics yet' : 'No complete papers yet'),
      node('p', '', 'This sample module has no items available.'));
  } else {
    const retry = node('button', 'primary', 'Retry');
    retry.type = 'button';
    retry.addEventListener('click', () => {
      viewState.value = 'ready';
      render();
      platforms.querySelector('[aria-pressed="true"]')?.focus();
    });
    box.append(node('h2', '', 'Could not load study options'), node('p', '', 'Try again to restore the sample catalogue.'), retry);
  }
  pathState.append(box);
}

function render() {
  const data = fixture();
  const status = viewState.value;
  const ready = status === 'ready';
  const offline = status === 'offline';
  settleMotion();
  workspace.dataset.theme = data.key;
  document.body.dataset.theme = data.key;
  byId('module-art').src = `/assets/mora-design/v1/${data.key}.webp`;
  byId('module-title').textContent = data.title;
  byId('module-description').textContent = data.description;
  byId('topic-count').textContent = ready ? data.mastery[0].items.length : offline ? 1 : status === 'empty' ? 0 : '—';
  byId('paper-count').textContent = ready ? data.archives.reduce((sum, group) => sum + group.items.length, 0) : offline ? 1 : status === 'empty' ? 0 : '—';
  byId('mode-description').textContent = mode === 'mastery' ? 'Practise by unit or choose a targeted question set.' : 'Work through complete past papers, organised by year.';
  platforms.replaceChildren();
  showState(status);
  const groups = ready ? data[mode] : offline ? [{ ...data[mode][0], items: data[mode][0].items.slice(0, 1) }] : [];
  visibleItems = groups.flatMap(group => group.items);
  selected = null;
  panel.hidden = true;
  if (!visibleItems.length) return;
  let offset = 0;
  for (const group of groups) {
    addGroup(group,offset);
    offset += group.items.length;
  }
  platforms.append(pathSlot);
  drawConnectors();
  const initial = mode === 'mastery' && ready && innerWidth > 660 ? 1 : 0;
  const choice = visibleItems.find(item => item.id === remembered[mode]) || visibleItems[initial];
  selectItem(choice.id, false);
  for (const line of platforms.querySelectorAll('.connector')) {
    play(line, { opacity: [0, 1] }, { duration: .28, ease: 'easeOut' });
  }
  const rows = [...platforms.querySelectorAll('li')];
  rows.forEach((row, index) => {
    play(row, { opacity: [.35, 1] }, { duration: .2, delay: Math.min(.2, index * .035) });
  });
}

for (const [i, [, title]] of modules.entries()) moduleSelect.add(new Option(title, String(i)));
moduleSelect.addEventListener('change', () => {
  remembered.mastery = remembered.archives = null;
  render();
});
viewState.addEventListener('change', render);
for (const button of document.querySelectorAll('[data-mode]')) {
  button.addEventListener('click', () => {
    if (mode === button.dataset.mode) return;
    const from = mode === 'archives' ? '100%' : '0%';
    mode = button.dataset.mode;
    for (const tab of document.querySelectorAll('[data-mode]')) tab.setAttribute('aria-pressed', String(tab === button));
    render();
    const to = mode === 'archives' ? '100%' : '0%';
    play(indicator, { x: [from, to] }, spring);
  });
}
platforms.addEventListener('click', event => {
  const button = event.target.closest('[data-platform]');
  if (button) selectItem(button.dataset.platform);
});
platforms.addEventListener('focusin', event => {
  if (!event.target.matches('[data-platform]') || panel.hidden) return;
  const overlap = event.target.getBoundingClientRect().bottom + 8 - panel.getBoundingClientRect().top;
  if (overlap > 0) window.scrollBy(0, overlap);
});
for (const type of ['pointerover', 'pointerout', 'pointerdown', 'pointerup', 'pointercancel']) {
  platforms.addEventListener(type, event => {
    const row = event.target.closest('[data-platform]');
    if (!row) return;
    const over = type === 'pointerover' || type === 'pointerout';
    if (over && (!hover.matches || row.contains(event.relatedTarget))) return;
    const lift = type === 'pointerover' || (type === 'pointerup' && hover.matches);
    play(row.querySelector('.platform'), { y: lift ? -3 : 0, scale: type === 'pointerdown' ? .94 : 1 }, spring);
  });
}
const poseSelect = byId('mascot-pose');
for (const pose of MoraMascot.poses) poseSelect.add(new Option(pose));
poseSelect.addEventListener('change', () => {
  placeMascot(false);
  if (pathState.contains(loadingSlot)) loadingMascot.pose(poseSelect.value);
  if (byId('assistant-panel').hidden) assistantMascot.pose(poseSelect.value);
});
new ResizeObserver(() => {
  drawConnectors();
  placeMascot(false);
}).observe(platforms);

const specimenQuestions = [
  ['A function doubles its input. What does it return for 4?', '8', '4', '16'],
  ['What is the derivative of x² with respect to x?', '2x', 'x', 'x³'],
  ['Two equal forces act in opposite directions along the same line. What is the net force?', 'Zero', 'Twice either force', 'One of the forces'],
  ['In still water of constant density, what happens to pressure as depth increases?', 'It increases', 'It stays constant', 'It decreases'],
  ['Which property describes resistance to indentation?', 'Hardness', 'Density', 'Conductivity'],
  ['A 6 V source is connected across a 3 Ω resistor. What is the current?', '2 A', '3 A', '18 A']
];
const check = byId('check-answer');
const options = byId('sample-options');
const leaveDialog = byId('leave-dialog');
let pathScroll = 0;
let currentSelection;
let answerChecked = false;

function finishTravel() {
  if (travelSlot) {
    stop(travelSlot);
    travelSlot.remove();
    travelSlot = null;
  }
  launcher.classList.remove('arriving');
}

function travelFrom(origin) {
  if (reduced.matches || !window.Motion?.animate || document.hidden) return;
  finishTravel();
  const ghost = node('div', 'mascot-slot travel-mascot');
  ghost.dataset.pose = 'excited';
  ghost.insertAdjacentHTML('afterbegin', MoraMascot.art);
  document.body.append(ghost);
  travelSlot = ghost;
  launcher.classList.add('arriving');
  const end = byId('launcher-mascot').getBoundingClientRect();
  const size = ghost.offsetWidth;
  const endScale = end.width / size;
  const x = Math.min(innerWidth - size, Math.max(0, origin.left + (origin.width - size) / 2));
  const y = Math.min(innerHeight - size, Math.max(65, origin.top));
  const motion = play(ghost, {
    x: [x, end.left - (size - end.width) / 2],
    y: [y, Math.max(30, Math.min(y, end.top) - 42), end.top - (ghost.offsetHeight - end.height) / 2],
    scale: [1, endScale]
  }, { duration: .39, ease: 'easeInOut' });
  motion?.then(() => { if (travelSlot === ghost) finishTravel(); });
}

function openSession() {
  if (!selected || !session.hidden) return;
  pathScroll = window.scrollY;
  currentSelection = selected.id;
  const origin = pathSlot.getBoundingClientRect();
  const from = origin.bottom < 64 || origin.top > innerHeight ? action.getBoundingClientRect() : origin;
  const [prompt, ...answers] = specimenQuestions[Number(moduleSelect.value)];
  byId('session-kicker').textContent = `${selected.completed ? 'Review' : 'Practice'} · Sample session`;
  byId('destination-title').textContent = selected.label;
  byId('sample-prompt').textContent = prompt;
  byId('session-step').textContent = 'Question 1 / 1';
  byId('answer-feedback').textContent = '';
  answerChecked = false;
  check.disabled = true;
  check.textContent = 'Check';
  options.querySelectorAll('label').forEach(label => label.remove());
  options.disabled = false;
  for (const index of [1, 0, 2]) {
    const label = node('label');
    const input = node('input');
    input.type = 'radio';
    input.name = 'sample-answer';
    input.value = String(index);
    label.append(input, node('span', '', answers[index]));
    options.append(label);
  }
  toggleAssistant(false, false);
  byId('question-card').hidden = false;
  byId('session-result').hidden = true;
  resultMascot.pose('Idle');
  siteHeader.hidden = workspace.hidden = true;
  session.hidden = false;
  window.scrollTo(0, 0);
  byId('destination-title').focus({ preventScroll: true });
  assistantMascot.pose('Focused');
  travelFrom(from);
  play(session.querySelector('.session-scene'), { opacity: [.3, 1], y: [5, 0] }, { duration: .22 });
}

function backToPath() {
  finishTravel();
  toggleAssistant(false, false);
  session.hidden = true;
  siteHeader.hidden = workspace.hidden = false;
  window.scrollTo(0, pathScroll);
  drawConnectors();
  placeMascot(false);
  action.focus({ preventScroll: true });
  play(platforms.querySelector(`[data-platform="${currentSelection}"] .platform`), { scale: [1.06, 1] }, spring);
}

action.addEventListener('click', openSession);
byId('back-to-path').addEventListener('click', backToPath);
byId('quit-session').addEventListener('click', () => {
  leaveDialog.returnValue = '';
  leaveDialog.showModal();
});
leaveDialog.addEventListener('close', () => { if (leaveDialog.returnValue === 'leave') backToPath(); });
options.addEventListener('change', () => { check.disabled = false; });
check.addEventListener('click', () => {
  if (answerChecked) {
    byId('question-card').hidden = true;
    byId('session-result').hidden = false;
    byId('session-step').textContent = 'Complete';
    resultMascot.pose('Completion');
    byId('back-to-path').focus();
    return;
  }
  const answer = options.querySelector(':checked');
  if (!answer) return;
  answerChecked = true;
  const correct = answer.value === '0';
  byId('answer-feedback').textContent = correct ? 'Correct!' : `The sample answer is ${options.querySelector('[value="0"]').nextElementSibling.textContent}.`;
  options.disabled = true;
  check.textContent = 'See result';
  assistantMascot.pose(correct ? 'Happy' : 'Curious');
});
const assistant = byId('assistant-panel');
const assistantInput = byId('assistant-input');
const messages = byId('assistant-messages');
let pendingReply;
let replyMood;

function toggleAssistant(open, focus = true) {
  assistant.hidden = !open;
  launcher.setAttribute('aria-expanded', String(open));
  launcher.setAttribute('aria-label', open ? 'Close Mora Assistant' : 'Open Mora Assistant');
  if (open) {
    assistantMascot.pose(pendingReply ? 'Thinking' : 'Happy');
    play(assistant, { opacity: [.4, 1], y: [8, 0] }, { duration: .19 });
    if (focus) assistantInput.focus();
  } else {
    stop(assistant);
    assistant.style.removeProperty('opacity');
    assistant.style.removeProperty('transform');
    assistantMascot.pose(pendingReply ? 'Thinking' : session.hidden ? 'Idle' : 'Focused');
    if (focus) launcher.focus();
  }
}

function addMessage(text, className) {
  const message = node('p', className, text);
  messages.append(message);
  while (messages.children.length > 20) messages.firstElementChild.remove();
  messages.scrollTop = messages.scrollHeight;
  return message;
}

launcher.addEventListener('click', () => toggleAssistant(assistant.hidden));
byId('assistant-close').addEventListener('click', () => toggleAssistant(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !assistant.hidden && !leaveDialog.open) toggleAssistant(false);
});
byId('assistant-form').addEventListener('submit', event => {
  event.preventDefault();
  const message = assistantInput.value.trim();
  if (!message || pendingReply) return;
  const topic = selected?.label;
  const fail = byId('assistant-failure').checked;
  clearTimeout(replyMood);
  addMessage(message, 'from-user');
  assistantInput.value = '';
  const thinking = addMessage('Thinking…');
  assistantMascot.pose('Thinking');
  pendingReply = setTimeout(() => {
    pendingReply = null;
    thinking.remove();
    addMessage(fail ? 'The sample reply could not load. Turn off the error switch and send again.' :
      topic ? `For ${topic}, start by writing what the question gives you and what it asks for. Then try the smallest step you can check.` :
        'Choose a platform, then start by writing what you know and what you need to find.');
    assistantMascot.pose(fail ? 'Error' : 'Happy');
    replyMood = setTimeout(() => assistantMascot.pose(session.hidden ? 'Idle' : 'Focused'), 1800);
  }, 550);
});

function finishMotion() {
  finishTravel();
  settleMotion();
}
document.addEventListener('visibilitychange', () => { if (document.hidden) finishMotion(); });
reduced.addEventListener('change', () => { if (reduced.matches) finishMotion(); });
render();
