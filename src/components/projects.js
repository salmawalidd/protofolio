import { projects } from '../data/projects.js';
import { ICONS } from './icons.js';

let lastFocusedEl = null;

function renderMedia(project) {
  if (project.image) {
    return `<img src="${project.image}" alt="${project.title} screenshot" loading="lazy">`;
  }
  return `<span class="ph-label mono">[Add Project Screenshot]</span>`;
}

export function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (p, i) => `
      <button class="project-card" type="button" data-index="${i}" aria-haspopup="dialog">
        <div class="project-media${p.image ? ' has-image' : ''}">
          ${renderMedia(p)}
        </div>
        <div class="project-body">
          <div class="project-top-row">
            <span class="project-cat">${p.category}</span>
            ${p.achievement ? `<span class="badge-medal">${p.achievement}</span>` : ''}
          </div>
          <h3>${p.title}</h3>
          <p class="desc">${p.description}</p>
          <div class="project-tags">${p.technologies.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
          <span class="view-btn">View Project ${ICONS.arrow}</span>
        </div>
      </button>`
    )
    .join('');

  grid.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openModal(Number(card.dataset.index), card));
  });

  initModal();
}

function initModal() {
  const overlay = document.getElementById('modalOverlay');
  const closeBtn = document.getElementById('modalClose');
  if (!overlay || overlay.dataset.wired) return;
  overlay.dataset.wired = 'true';

  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !overlay.hidden) closeModal();
    if (e.key === 'Tab' && !overlay.hidden) trapFocus(e, overlay);
  });
}

function trapFocus(e, overlay) {
  const focusable = overlay.querySelectorAll('a[href], button:not([disabled])');
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  }
}

function openModal(index, triggerEl) {
  const p = projects[index];
  const overlay = document.getElementById('modalOverlay');

  document.getElementById('mCat').textContent = p.category;
  document.getElementById('mTitle').textContent = p.title;
  document.getElementById('mOverview').textContent = p.description;
  document.getElementById('mObjective').textContent = p.objective || '—';
  document.getElementById('mContribution').innerHTML = p.contribution.map((c) => `<li>${c}</li>`).join('');
  document.getElementById('mTech').innerHTML = p.technologies.length
    ? p.technologies.map((t) => `<span class="tag">${t}</span>`).join('')
    : '<span class="tag mono">[Add technologies]</span>';

  document.getElementById('mMedia').innerHTML = p.image
    ? `<img src="${p.image}" alt="${p.title} screenshot" loading="lazy">`
    : `<div class="project-media"><span class="ph-label mono">[Add Project Screenshot]</span></div>`;

  const achSection = document.getElementById('mAchievementSection');
  if (p.achievement) {
    achSection.hidden = false;
    document.getElementById('mAchievement').innerHTML = `<strong style="color:var(--text)">${p.achievement}.</strong> ${p.achievementNote || ''}`;
  } else {
    achSection.hidden = true;
  }

  const links = document.getElementById('mLinks');
  const linkHtml = [];
  if (p.github) {
    linkHtml.push(`<a href="${p.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${ICONS.github} GitHub</a>`);
  }
  if (p.liveDemo) {
    linkHtml.push(`<a href="${p.liveDemo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Live Demo</a>`);
  }
  links.innerHTML = linkHtml.join('');

  lastFocusedEl = triggerEl || document.activeElement;
  overlay.hidden = false;
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}

function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  overlay.classList.remove('open');
  overlay.hidden = true;
  document.body.style.overflow = '';
  if (lastFocusedEl) lastFocusedEl.focus();
}
