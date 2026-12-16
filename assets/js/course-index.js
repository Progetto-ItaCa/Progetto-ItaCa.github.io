(() => {
  const root = document.getElementById('lezioni');
  if (!root) return;

  const input = root.querySelector('input');
  const status = root.querySelector('[role="status"]');
  const normalize = text => text.toLowerCase().normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '').replace(/['’_–—-]/g, ' ')
    .replace(/(^|\s)0(?=\d:)/g, '$1').replace(/\s+/g, ' ').trim();

  // Most visitors go straight to a video. Index the chapters on the first search.
  let lessons;
  const indexLessons = () => Array.from(root.querySelectorAll('.course-lesson'), row => ({
    row,
    title: normalize(row.querySelector('.course-video').textContent),
    details: row.querySelector('details'),
    total: row.querySelector('.course-total'),
    chapters: Array.from(row.querySelectorAll('details li'), el => ({
      el, label: normalize(el.textContent)
    }))
  }));

  let searching = false;
  function filter() {
    if (!lessons) lessons = indexLessons();
    const query = normalize(input.value);
    // A lecture number should never match a chapter's timecode.
    const number = query.match(/^(?:lezione\s*)?(\d+)(?:\s+|$)/);
    const words = (number ? query.slice(number[0].length) : query).split(' ').filter(Boolean);
    const matches = text => words.every(word => word.includes(':')
      ? (' ' + text + ' ').includes(' ' + word + ' ')
      : text.includes(word));
    let count = 0;

    for (const lesson of lessons) {
      const {row, title, details, total, chapters} = lesson;
      const inScope = !number || row.id === 'lezione-' + Number(number[1]);
      const titleMatches = inScope && matches(title);
      // A match in the lecture title must not hide a more precise chapter hit.
      const direct = titleMatches && words.length > 0 && chapters.some(c => matches(c.label));
      let visible = 0;
      for (const {el, label} of chapters) {
        const match = inScope && (direct ? matches(label) : titleMatches || matches(title + ' ' + label));
        el.toggleAttribute('hidden', !match);
        if (match) visible++;
      }
      row.toggleAttribute('hidden', !titleMatches && visible === 0);
      if (!row.hidden) count++;
      if (details) {
        const tally = visible < chapters.length
          ? '(' + visible + ' di ' + chapters.length + ')' : '(' + chapters.length + ')';
        if (total.textContent !== tally) total.textContent = tally;
        if (query && !searching) lesson.wasOpen = details.open;
        if (query) details.open = visible > 0 && (direct || !titleMatches || Boolean(number));
        else if (searching) details.open = lesson.wasOpen;
      }
    }

    searching = Boolean(query);
    status.textContent = !query ? '' : count === 0
      ? 'Nessun risultato. Prova con un altro termine.'
      : count === 1 ? '1 video trovato' : count + ' video trovati';
  }

  input.addEventListener('input', filter);
  root.querySelector('.course-search').hidden = false;
  if (input.value) filter();
})();
