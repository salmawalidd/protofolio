import { SOCIAL_LINKS } from '../config/social.js';
import { ICONS } from './icons.js';

/** Renders LinkedIn/GitHub icon buttons into a container. Skips any link that's null. */
export function renderSocialIcons(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const items = [];
  if (SOCIAL_LINKS.linkedin) {
    items.push(
      `<a href="${SOCIAL_LINKS.linkedin}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="LinkedIn profile">${ICONS.linkedin}</a>`
    );
  }
  if (SOCIAL_LINKS.github) {
    items.push(
      `<a href="${SOCIAL_LINKS.github}" target="_blank" rel="noopener noreferrer" class="icon-link" aria-label="GitHub profile">${ICONS.github}</a>`
    );
  }
  el.innerHTML = items.join('');
}

/** Wires up every "Download CV" button/link to the configured CV path. Hides it if no CV is set. */
export function wireCvButtons(ids) {
  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (SOCIAL_LINKS.cv) {
      el.href = SOCIAL_LINKS.cv;
      el.setAttribute('download', '');
      el.removeAttribute('title');
    } else {
      // No CV configured yet — hide the button rather than leave a dead link.
      el.style.display = 'none';
    }
  });
}

/** Renders the contact section's detail rows + CTA buttons from config. */
export function renderContact() {
  const details = document.getElementById('contactDetails');
  const ctas = document.getElementById('contactCtas');
  if (!details || !ctas) return;

  const detailItems = [];
  if (SOCIAL_LINKS.email) {
    detailItems.push(`<div class="cd-item"><div class="cd-label">EMAIL</div><div class="cd-value">${SOCIAL_LINKS.email}</div></div>`);
  }
  if (SOCIAL_LINKS.location) {
    detailItems.push(`<div class="cd-item"><div class="cd-label">LOCATION</div><div class="cd-value">${SOCIAL_LINKS.location}</div></div>`);
  }
  if (SOCIAL_LINKS.phone) {
    detailItems.push(`<div class="cd-item"><div class="cd-label">PHONE</div><div class="cd-value">${SOCIAL_LINKS.phone}</div></div>`);
  }
  details.innerHTML = detailItems.join('');

  const ctaItems = [];
  if (SOCIAL_LINKS.email) {
    ctaItems.push(`<a href="mailto:${SOCIAL_LINKS.email}" class="btn btn-primary">Email Me</a>`);
  }
  if (SOCIAL_LINKS.linkedin) {
    ctaItems.push(`<a href="${SOCIAL_LINKS.linkedin}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">LinkedIn</a>`);
  }
  if (SOCIAL_LINKS.github) {
    ctaItems.push(`<a href="${SOCIAL_LINKS.github}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">GitHub</a>`);
  }
  if (SOCIAL_LINKS.cv) {
    ctaItems.push(`<a href="${SOCIAL_LINKS.cv}" download class="btn btn-outline">Download CV</a>`);
  }
  ctas.innerHTML = ctaItems.join('');
}
