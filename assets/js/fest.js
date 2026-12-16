(() => {
  const fest = document.querySelector('.fest');
  if (!fest) return;

  // The programme, edition links and abstracts also work without JavaScript.
  const editions = fest.querySelector('.fest-years');
  if (editions) {
    document.addEventListener('click', event => {
      if (!editions.contains(event.target)) editions.open = false;
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && editions.open) {
        editions.open = false;
        editions.querySelector('summary').focus();
      }
    });
    editions.addEventListener('focusout', event => {
      if (event.relatedTarget && !editions.contains(event.relatedTarget)) editions.open = false;
    });
  }

  const days = Array.from(fest.querySelectorAll('.fest-day'));
  const months = fest.querySelectorAll('.fest-bar nav a');

  function featuredDay() {
    // ISO dates in Italian time keep today's session selected until local midnight.
    const today = new Intl.DateTimeFormat('sv-SE', {
      timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit'
    }).format(new Date());
    return days.find(day => day.querySelector('.fest-date time').dateTime >= today)
      || days[days.length - 1];
  }

  function showDay(selected) {
    for (const day of days) day.hidden = day !== selected;
    for (const month of months) {
      if (month.getAttribute('aria-controls') === selected.id) {
        month.setAttribute('aria-current', 'location');
      } else {
        month.removeAttribute('aria-current');
      }
    }
    fest.dataset.ready = '';
  }

  function linkedElement() {
    try {
      return document.getElementById(decodeURIComponent(location.hash.slice(1)));
    } catch {
      return null;
    }
  }

  function showLocation() {
    const target = location.hash ? linkedElement() : null;
    if (days.length) showDay(target?.closest('.fest-day') || featuredDay());

    // Direct links to a talk (including legacy anchors) reveal its abstract.
    const talk = target?.closest('.fest-talk');
    if (!talk) return;
    const details = talk.querySelector('.fest-abstract');
    if (details) details.open = true;
    talk.scrollIntoView({ block: 'start' });
  }

  for (const month of months) {
    month.addEventListener('click', event => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const day = document.getElementById(month.getAttribute('aria-controls'));
      if (location.hash !== month.hash) history.pushState(null, '', month.hash);
      showDay(day);
      // Leave the heading in place unless an expanded abstract was scrolled past.
      if (day.getBoundingClientRect().top < month.getBoundingClientRect().bottom - 1) {
        day.scrollIntoView({ block: 'start' });
      }
    });
  }

  showLocation();
  window.addEventListener('hashchange', showLocation);
  window.addEventListener('pageshow', event => {
    if (event.persisted && days.length && !location.hash) showDay(featuredDay());
  });

  const form = fest.querySelector('.fest-filter');
  if (!form) return;
  const { q, year, video } = form.elements;
  const count = form.querySelector('output');
  const empty = fest.querySelector('.fest-empty');
  const url = new URL(location.href);
  const normalize = text => text.toLowerCase().normalize('NFD')
    .replace(/\p{M}/gu, '').replace(/[^\p{L}\p{N}∞]+/gu, ' ').trim();

  const items = Array.from(fest.querySelectorAll('.fest-talk'), row => ({
    row,
    year: row.dataset.year,
    video: Boolean(row.querySelector('.fest-video'))
  }));

  // Year and recording filters don't need to read any abstracts.
  function searchText(item) {
    if (item.text === undefined) {
      const fields = item.row.querySelectorAll('.fest-when, .fest-topic, .fest-who, .fest-body');
      item.text = normalize(Array.from(fields, field => field.textContent).join(' '));
    }
    return item.text;
  }

  const previous = Array.from(year.options).find(option =>
    option.dataset.url && document.referrer &&
    new URL(option.dataset.url, location.href).pathname === new URL(document.referrer).pathname
  );
  if (previous) {
    fest.querySelectorAll('.fest-back').forEach(back => {
      back.href = previous.dataset.url;
      back.lastChild.textContent = ' ' + previous.value + ' programme';
    });
  }

  function filter() {
    const words = normalize(q.value).split(' ').filter(Boolean);
    let total = 0;
    for (const item of items) {
      const match = (!year.value || year.value === item.year) &&
        (!video.checked || item.video) && words.every(word => searchText(item).includes(word));
      item.row.toggleAttribute('hidden', !match);
      if (match) total++;
    }
    count.textContent = total + (total === 1 ? ' talk' : ' talks');
    empty.hidden = total !== 0;
  }

  function update() {
    filter();
    for (const [key, value] of [['q', q.value], ['year', year.value], ['video', video.checked ? '1' : '']]) {
      if (value) url.searchParams.set(key, value);
      else url.searchParams.delete(key);
    }
    url.hash = '';
    history.replaceState(history.state, '', url);
  }

  q.value = url.searchParams.get('q') || '';
  year.value = url.searchParams.get('year') || '';
  if (year.selectedIndex < 0) year.selectedIndex = 0;
  video.checked = url.searchParams.get('video') === '1';
  q.addEventListener('input', update);
  year.addEventListener('change', update);
  video.addEventListener('change', update);
  form.addEventListener('submit', event => event.preventDefault());
  empty.querySelector('button').addEventListener('click', () => {
    form.reset();
    update();
    q.focus();
  });
  form.hidden = false;
  filter();
})();
