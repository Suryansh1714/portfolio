import './style.css';
import type { Name } from './stage';
import { projects, type Project } from './projects';

const root = document.documentElement;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = <T extends HTMLElement>(q: string) => document.querySelector<T>(q);

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function buildLinkButton(label: string, href: string, primary: boolean): HTMLAnchorElement {
  const a = el('a', primary ? 'button' : 'button ghost', label);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function renderProjectCard(project: Project, isFeatured: boolean): HTMLElement {
  const card = el('article', isFeatured ? 'project-card is-featured' : 'project-card');
  card.id = project.id;

  const body = el('div', 'project-body');
  if (isFeatured) body.append(el('span', 'eyebrow', 'Featured Project'));
  body.append(el('h3', undefined, project.title));
  body.append(el('p', 'project-desc', project.description));
  if (project.note) body.append(el('p', 'project-note', project.note));

  if (project.stack.length) {
    const tags = el('ul', 'tags');
    tags.setAttribute('aria-label', `${project.title} tech stack`);
    for (const tech of project.stack) tags.append(el('li', 'tag', tech));
    body.append(tags);
  }

  const acts = el('p', 'acts');
  if (project.links.live) acts.append(buildLinkButton('Live Demo', project.links.live, true));
  if (project.links.github) acts.append(buildLinkButton('GitHub', project.links.github, false));
  if (project.links.demo) acts.append(buildLinkButton('Watch Demo', project.links.demo, false));
  if (acts.childElementCount) body.append(acts);

  card.append(body);

  if (isFeatured) {
    const media = el('div', 'project-media');
    if (project.screenshot) {
      const img = el('img');
      img.src = project.screenshot;
      img.alt = project.screenshotAlt ?? `${project.title} screenshot`;
      img.loading = 'lazy';
      media.append(img);
    } else {
      const ph = el('div', 'project-placeholder');
      ph.append(el('strong', undefined, 'Screenshot placeholder'));
      ph.append(el('span', undefined, 'Add a screenshot path in src/projects.ts to display it here.'));
      media.append(ph);
    }
    card.append(media);
  }

  return card;
}

const projectsRoot = $('#projects-root');
if (projectsRoot && projects.length) {
  projectsRoot.replaceChildren();
  const grid = el('div', 'projects-grid');
  for (const project of projects) grid.append(renderProjectCard(project, false));
  projectsRoot.append(grid);
}


// Each control sets the words straight away; the 3D follows if it is running
let set: (name: Name, value: number) => void = () => {};

const roas = document.querySelectorAll<HTMLButtonElement>('[data-roas]');
let touched = false;
function showRoas(v: number) {
  roas.forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.roas) === v)));
  const fig = $('#roas-figure');
  const note = $('#roas-note');
  if (fig) fig.textContent = v ? '1.86x' : '3.10x';
  if (note) note.textContent = v ? 'likely, once the returns come off' : 'with every order counted as a sale';
  set('doorstep', v);
}
roas.forEach((b) => b.addEventListener('click', () => { touched = true; showRoas(Number(b.dataset.roas)); }));

const level = $<HTMLInputElement>('#level');
function showLevel() {
  if (!level) return;
  const v = Number(level.value) / 100;
  const text = v > 0.58 ? 'The hand pump and the well both have water.' : v > 0.22 ? 'The hand pump has run dry. The well still reaches water.' : 'The pump is dry, the well is nearly empty and the crop is failing.';
  const note = $('#level-note');
  if (note && note.textContent !== text) note.textContent = text;
  level.setAttribute('aria-valuetext', text);
  level.style.setProperty('--v', `${level.value}%`);
  set('water', v);
}
if (level) {
  level.addEventListener('input', showLevel);
  showLevel();
}

let seed = 3;
$('#break-ice')?.addEventListener('click', () => { set('ice', ++seed); });

const steps = [['Pick up', 'It’s ringing. The number says it’s your bank.'], ['Hang up', '“Your account closes in ten minutes. Read me the code.”'], ['Let it ring again', 'Good. Now call the number on the back of your card.']];
let step = 0;
const phone = $('#phone');
phone?.addEventListener('click', () => {
  step = (step + 1) % 3;
  phone.textContent = steps[step][0];
  const note = $('#phone-note');
  if (note) note.textContent = steps[step][1];
  set('call', step);
});

$('#copy')?.addEventListener('click', async () => {
  const say = $('#copied');
  const emailEl = $('#email');
  const email = emailEl?.textContent?.trim() ?? '';
  if (!say || !email) return;
  try { await navigator.clipboard.writeText(email); say.textContent = 'Copied'; }
  catch { if (emailEl) getSelection()?.selectAllChildren(emailEl); say.textContent = 'Selected. Press Ctrl or Cmd and C.'; }
  setTimeout(() => { say.textContent = ''; }, 2400);
});

// The 3D loads after the words. If it can't run, the still pictures of the same worlds stay in place.
const still = () => root.classList.remove('js');
const canDraw = (() => {
  try { const gl = document.createElement('canvas').getContext('webgl2'); gl?.getExtension('WEBGL_lose_context')?.loseContext(); return Boolean(gl); } catch { return false; }
})();
const hasWorlds = document.querySelector('[data-world]') !== null;
const stageCanvas = $<HTMLCanvasElement>('#stage');
if (!canDraw || !hasWorlds || !stageCanvas) still();
else document.fonts.ready.then(() => import('./stage')).then(({ createStage }) => {
  const stage = createStage(stageCanvas, calm);
  set = stage.set;
  root.classList.add('js', 'gl'); // 'js' again in case the six-second fallback in index.html already showed the stills
  showLevel();
  stage.onHold((name) => { if (name === 'doorstep' && !calm) setTimeout(() => { if (!touched) showRoas(1); }, 900); });
}).catch(still);
