import './styles.css';

import { initNav, initScrollButtons } from './components/nav.js';
import { initReveal } from './components/reveal.js';
import { renderSocialIcons, wireCvButtons, renderContact } from './components/social.js';
import { renderSkills } from './components/skills.js';
import { renderProjects } from './components/projects.js';
import { renderExperience } from './components/experience.js';
import { renderAchievements } from './components/achievements.js';

document.addEventListener('DOMContentLoaded', () => {
  // Navigation + scrolling
  initNav();
  initScrollButtons();

  // Data-driven sections — edit the files under /src/data to update content
  renderSkills();
  renderProjects();
  renderExperience();
  renderAchievements();

  // Social links / CV / contact — edit /src/config/social.js to update
  renderSocialIcons('heroSocials');
  renderSocialIcons('footerSocials');
  wireCvButtons(['cvBtnHero', 'cvBtnNav', 'cvBtnMobile']);
  renderContact();

  // Scroll-triggered reveal animations (must run after sections are rendered)
  initReveal();
});
