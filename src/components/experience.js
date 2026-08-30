import { experience } from '../data/experience.js';

export function renderExperience() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.innerHTML = experience
    .map((job) => {
      if (job.compact) {
        return `
          <div class="tl-item compact">
            <div class="tl-header">
              <div><h4>${job.role}</h4><div class="tl-company">${job.company}</div></div>
              <div class="tl-dates">${job.dates}</div>
            </div>
            <p>${job.description}</p>
          </div>`;
      }
      return `
        <div class="tl-item">
          <div class="tl-header">
            <div><h4>${job.role}</h4><div class="tl-company">${job.company}</div></div>
            <div class="tl-dates">${job.dates}</div>
          </div>
          <ul>
            ${job.responsibilities.map((r) => `<li>${r}</li>`).join('')}
          </ul>
          ${job.tags && job.tags.length ? `<div class="tag-row">${job.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>` : ''}
        </div>`;
    })
    .join('');
}
