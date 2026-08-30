import { achievements } from '../data/achievements.js';

export function renderAchievements() {
  const grid = document.getElementById('achGrid');
  if (!grid) return;

  grid.innerHTML = achievements
    .map((a) => {
      const metaParts = [];
      if (a.year) metaParts.push(a.year);
      if (a.eventName) {
        metaParts.push(a.eventName);
      } else {
        metaParts.push('<span class="mono">[Add competition/event name]</span>');
      }
      if (a.context) metaParts.push(a.context);

      return `
        <div class="ach-card">
          <span class="ach-medal" aria-hidden="true">${a.medal}</span>
          <div class="ach-place">${a.place}</div>
          <div class="ach-name">${a.name}</div>
          <div class="ach-meta">${metaParts.join(' · ')}</div>
        </div>`;
    })
    .join('');
}
