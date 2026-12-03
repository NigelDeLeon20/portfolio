// =============================================
// 1) Active nav link highlight on scroll
// =============================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-item');

function highlightNav() {
  const scrollY = window.scrollY;

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach(link => {
        if (link.getAttribute('href') === `#${sectionId}`) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      });
    }
  });
}

window.addEventListener('scroll', highlightNav);
highlightNav();

// =============================================
// 2) Build the page content from data/content.js
// (text is inserted with textContent, so special characters are safe)
// =============================================
const DATA = window.PORTFOLIO || {};

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// ----- Projects (the list scrolls vertically) -----
function renderProjects() {
  const list = document.getElementById('projects-list');
  if (!list) return;
  (DATA.projects || []).forEach(p => {
    const item = el('div', 'project-item');
    const group = el('div', 'project-title-group');
    group.append(el('span', 'project-name', p.title || ''));
    if (p.position) group.append(el('span', 'project-role', p.position));
    item.append(group, el('span', 'project-date', p.date || ''));
    item.append(el('p', 'project-description', p.description || ''));
    const divider = el('div', 'project-divider');
    const img = el('img');
    img.src = 'assets/icons/divider.svg';
    img.alt = '';
    img.setAttribute('aria-hidden', 'true');
    divider.append(img);
    item.append(divider);
    list.append(item);
  });
}

// ----- Stacks ("View all" expands the section downward) -----
function renderStacks() {
  const box = document.getElementById('stacks-badges');
  const link = document.getElementById('stacks-view-all');
  if (!box) return;
  const stacks = DATA.stacks || [];
  const visible = DATA.stacksVisible || 14;
  stacks.forEach((name, i) => {
    const badge = el('span', 'stack-badge' + (i >= visible ? ' is-extra' : ''), name);
    box.append(badge);
  });
  if (!link || stacks.length <= visible) return;

  const section = link.closest('section');
  const label = link.textContent.trim();
  link.hidden = false;
  link.setAttribute('role', 'button');
  link.setAttribute('aria-expanded', 'false');
  link.addEventListener('click', event => {
    event.preventDefault();
    const expanded = section.classList.toggle('is-expanded');
    link.textContent = expanded ? 'Show less' : label;
    link.setAttribute('aria-expanded', String(expanded));
  });
}

// ----- Experience (cards slide sideways like a deck) -----
function renderExperience() {
  const track = document.getElementById('experience-cards');
  if (!track) return;
  (DATA.experience || []).forEach(x => {
    const card = el('article', 'experience-card');
    const scroll = el('div', 'exp-scroll');
    scroll.append(el('h3', 'exp-title', x.title || ''));
    if (x.org) scroll.append(el('p', 'exp-org', x.org));
    const bullets = x.bullets || (x.description ? [x.description] : []);
    if (bullets.length) {
      const ul = el('ul', 'exp-description');
      bullets.forEach(b => ul.append(el('li', '', b)));
      scroll.append(ul);
    }
    card.append(scroll);
    if (x.date) card.append(el('p', 'exp-date', x.date));
    track.append(card);
  });

  // Previous / next buttons
  const wrap = track.parentElement;
  const nav = el('div', 'exp-nav');
  const prev = el('button', 'exp-arrow', '\u2039');
  const next = el('button', 'exp-arrow', '\u203A');
  prev.type = next.type = 'button';
  prev.setAttribute('aria-label', 'Previous experience');
  next.setAttribute('aria-label', 'Next experience');
  nav.append(prev, next);
  wrap.append(nav);

  const step = () => {
    const card = track.querySelector('.experience-card');
    if (!card) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return card.offsetWidth + gap;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 1;
    prev.disabled = track.scrollLeft <= 0;
    next.disabled = track.scrollLeft >= max;
    nav.hidden = max <= 0;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
  next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
  });

  // Click-and-drag with the mouse (touch and trackpads already scroll natively)
  let startX = 0, startLeft = 0, dragging = false, moved = false;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    dragging = true; moved = false;
    startX = e.clientX; startLeft = track.scrollLeft;
  });
  window.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 4 && !moved) { moved = true; track.classList.add('is-dragging'); }
    if (moved) track.scrollLeft = startLeft - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    if (moved) {
      track.classList.remove('is-dragging'); // re-enables snapping, which settles on a card
    }
  });

  update();
}

// ----- Certifications -----
function renderCertifications() {
  const box = document.getElementById('cert-cards');
  if (!box) return;
  (DATA.certifications || []).forEach(c => {
    const card = c.link ? el('a', 'cert-card') : el('div', 'cert-card');
    if (c.link) { card.href = c.link; card.target = '_blank'; card.rel = 'noopener'; }
    if (c.image) {
      const img = el('img');
      img.src = c.image; img.alt = c.title || '';
      card.append(img);
    } else if (c.title) {
      card.append(el('span', 'cert-title', c.title));
    }
    box.append(card);
  });
}

// ----- Contacts -----
function renderContacts() {
  const list = document.getElementById('contacts-list');
  if (!list) return;
  (DATA.contacts || []).forEach(c => {
    const row = el('div', 'contact-item');
    row.append(el('span', 'contact-label', c.label || ''));
    const a = el('a', 'contact-value', c.value || c.href || '');
    a.href = c.href || '#';
    if (/^https?:/.test(a.href)) { a.target = '_blank'; a.rel = 'noopener'; }
    row.append(a);
    list.append(row);
  });
}

renderProjects();
renderStacks();
renderExperience();
renderCertifications();
renderContacts();
highlightNav();
