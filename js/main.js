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
// 2) "View all" links
// Items marked class="is-extra" in index.html are hidden until the
// section's "View all" link is clicked (CSS: .section:not(.is-expanded) .is-extra).
// The link then reads "Show less" and collapses them again.
// If a section has no .is-extra items yet, the link does nothing
// (so it no longer jumps the page to the top).
// =============================================
document.querySelectorAll('.view-all-link').forEach(link => {
  const section = link.closest('section');
  if (!section) return;

  const label = link.textContent.trim();
  const hasExtras = () => section.querySelectorAll('.is-extra').length > 0;

  if (hasExtras()) {
    link.setAttribute('role', 'button');
    link.setAttribute('aria-expanded', 'false');
  }

  link.addEventListener('click', event => {
    event.preventDefault();
    if (!hasExtras()) return;

    const expanded = section.classList.toggle('is-expanded');
    link.textContent = expanded ? 'Show less' : label;
    link.setAttribute('aria-expanded', String(expanded));
  });
});
