import { skillCategories, languages } from '../data/skills.js';

export function renderSkills() {
  const grid = document.getElementById('skillsGrid');
  const langRow = document.getElementById('langRow');
  if (!grid || !langRow) return;

  grid.innerHTML = skillCategories
    .map(
      (cat) => `
      <div class="skill-card">
        <h4>${cat.title}</h4>
        <div class="tag-row">
          ${cat.skills.map((s) => `<span class="tag">${s}</span>`).join('')}
        </div>
      </div>`
    )
    .join('');

  langRow.innerHTML = languages
    .map(
      (l) => `
      <div class="lang-item">
        <span class="l-name">${l.name}</span>
        <span class="l-level">${l.level}</span>
      </div>`
    )
    .join('');
}
