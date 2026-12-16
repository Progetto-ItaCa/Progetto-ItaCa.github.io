{
  const menu = document.querySelector('.hamburger-btn');
  const nav = document.getElementById('main-nav');
  const menuOpen = () => menu.getAttribute('aria-expanded') === 'true';

  const workshopHome = document.querySelector('.workshop-home');
  if (workshopHome) {
    const header = workshopHome.closest('.site-header');

    function fitWorkshopMenu() {
      // Measure the actual row, including the loaded font and this edition’s links.
      header.classList.remove('is-compact');
      if (menu.offsetWidth) return; // Mobile layout is already active.
      const wrapped = nav.getBoundingClientRect().top >= workshopHome.getBoundingClientRect().bottom;
      if (wrapped) header.classList.add('is-compact');
      else menu.setAttribute('aria-expanded', 'false');
    }

    fitWorkshopMenu();
    document.fonts.ready.then(fitWorkshopMenu);
    window.addEventListener('resize', fitWorkshopMenu);
  }

  let active = null;
  let preview = false;

  function show(button = null, hover = false) {
    if (active) active.setAttribute('aria-expanded', 'false');
    active = button;
    preview = hover;
    if (active) active.setAttribute('aria-expanded', 'true');
  }

  menu.addEventListener('click', () => {
    show();
    menu.setAttribute('aria-expanded', String(!menuOpen()));
  });

  for (const button of nav.querySelectorAll('.nav-label')) {
    const item = button.parentElement;

    button.addEventListener('click', () => {
      show(active === button && !preview ? null : button);
    });

    item.addEventListener('pointerenter', e => {
      if (e.pointerType === 'mouse' && !menu.offsetWidth && !active) {
        show(button, true);
      }
    });

    item.addEventListener('pointerleave', () => {
      if (preview && active === button &&
          !item.contains(document.activeElement)) {
        show();
      }
    });
  }

  function dismiss(e) {
    if (active && !active.parentElement.contains(e.target)) show();
  }

  document.addEventListener('click', dismiss);
  document.addEventListener('focusin', dismiss);

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;

    if (active) {
      const button = active;
      const restore = !preview || button.parentElement.contains(e.target);
      show();
      if (restore) button.focus();
    } else if (menu.offsetWidth && menuOpen()) {
      menu.setAttribute('aria-expanded', 'false');
      menu.focus();
    }
  });
}
