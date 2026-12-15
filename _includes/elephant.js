(() => {
  const root = document.documentElement;
  const main = document.querySelector('main');
  const story = document.getElementById('itaca-story');
  const line = document.getElementById('itaca-line');
  const first = line?.parentElement;
  const upper = document.querySelector('.elephant-upper');
  const lower = document.querySelector('.elephant-lower');
  const skip = matchMedia('(prefers-reduced-motion: reduce), (max-height: 28rem) and (orientation: landscape)');
  const key = 'itaca.home.opened.v2';
  if (!first || !story || !upper || !lower || skip.matches || location.hash || scrollY ||
      !main?.animate || !window.AbortController || !skip.addEventListener ||
      !CSS.supports('clip-path', 'inset(-1px)') || !CSS.supports('width', '1cqw')) return;
  try { if (sessionStorage.getItem(key)) return; } catch {}

  // Use the real opening words throughout. They go back into the paragraph.
  const button = document.createElement('button');
  button.id = 'itaca-open';
  button.type = 'button';
  button.setAttribute('aria-controls', story.id);
  button.setAttribute('aria-expanded', 'false');
  button.append(line);
  story.before(button);
  const once = new AbortController();
  const options = { signal: once.signal };
  let timer, startY;

  const rect = element => element.getBoundingClientRect();
  const centre = box => box.y + box.height / 2;
  const measure = () => ({
    bands: [upper, lower].map(band => ({ box: rect(band), image: rect(band.firstElementChild) })),
    text: Array.from(line.children, rect),
    font: parseFloat(getComputedStyle(line).fontSize)
  });
  const move = (x, y, scale = 1) => 'translate(' + x + 'px,' + y + 'px) scale(' + scale + ')';

  function reveal(start, end) {
    const animations = [];
    const size = innerWidth;
    const ease = 'cubic-bezier(.44,0,.21,1)';
    const duration = 1120;
    function play(node, from, to, length = duration, delay = 0, easing = ease) {
      animations.push(node.animate([from, to], { duration: length, delay, easing, fill: 'both' }));
    }

    // Move the inner edges of the two bands apart. Independently slide and
    // crop the full print inside them, keeping the image's proportions fixed.
    const lift = start.bands[0].box.bottom - end.bands[0].box.bottom;
    const drop = start.bands[1].box.top - end.bands[1].box.top;
    [upper, lower].forEach((band, i) => {
      const a = start.bands[i], b = end.bands[i];
      const dy = i === 0 ? lift : drop;
      const inset = [
        a.box.top - b.box.top - dy, b.box.right - a.box.right,
        b.box.bottom - a.box.bottom + dy, a.box.left - b.box.left
      ];
      play(band, { transform: move(0, dy), clipPath: 'inset(' + inset.join('px ') + 'px)' },
                 { transform: move(0, 0), clipPath: 'inset(0px 0px 0px 0px)' });
      const image = (box, offset) => move(box.x - b.box.x, box.y - b.box.y - offset, box.width / b.box.width);
      play(band.firstElementChild, { transform: image(a.image, dy) }, { transform: image(b.image, 0) });
    });

    play(story, { transform: move(0, lift), clipPath: 'inset(0 0 ' + (lift - drop) + 'px)' },
                { transform: move(0, 0), clipPath: 'inset(0 0 0px)' });
    Array.from(line.children).forEach((part, i) => {
      const a = start.text[i], b = end.text[i];
      const offset = move(a.x - b.x, centre(a) - centre(b) - lift, start.font / end.font);
      play(part, { transform: offset }, { transform: move(0, 0) }, 660, 0, 'cubic-bezier(.38,0,.18,1)');
    });

    const fade = (node, delay, length) =>
      play(node, { opacity: 0 }, { opacity: 1 }, length, delay, 'ease-in-out');
    fade(document.getElementById('itaca-next'), 550, 265);
    story.querySelectorAll('p:not(:first-child)').forEach((p, i) => fade(p, 215 + Math.min(i, 4) * 70, 510));
    fade(document.querySelector('.site-header'), 475, 500);
    fade(document.querySelector('.elephant-credit'), 595, 465);

    // Revert to ordinary document flow, including on an orientation change.
    const finish = () => {
      root.classList.remove('opening');
      animations.forEach(a => a.cancel());
      window.removeEventListener('resize', resize);
      window.removeEventListener('beforeprint', finish);
      skip.removeEventListener('change', finish);
    };
    const resize = () => { if (innerWidth !== size) finish(); };
    window.addEventListener('resize', resize);
    window.addEventListener('beforeprint', finish);
    skip.addEventListener('change', finish);
    animations[0].onfinish = finish;
  }

  function open(animate = true) {
    if (once.signal.aborted) return;
    once.abort();
    clearTimeout(timer);
    const focus = document.activeElement === button;
    const start = measure();
    root.classList.remove('folded');
    first.prepend(line);
    button.remove();
    if (focus) first.focus({ preventScroll: true });
    try { sessionStorage.setItem(key, '1'); } catch {}
    if (!animate || skip.matches) return;
    root.classList.add('opening');
    try { reveal(start, measure()); }
    catch (error) { root.classList.remove('opening'); throw error; }
  }

  // Wait for actual motion: a pointer parked in the centre at load is inert.
  button.addEventListener('pointermove', e => {
    if (e.pointerType === 'mouse' && !timer) timer = setTimeout(open, 120);
  }, options);
  button.addEventListener('pointerleave', () => {
    clearTimeout(timer);
    timer = undefined;
  }, options);
  main.addEventListener('click', () => open(), options);
  window.addEventListener('wheel', e => {
    if (once.signal.aborted || e.deltaY <= 0 || e.ctrlKey) return;
    if (e.cancelable) e.preventDefault();
    open();
  }, { ...options, passive: false });
  window.addEventListener('touchstart', e => {
    startY = e.touches.length === 1 ? e.touches[0].clientY : null;
  }, { ...options, passive: true });
  window.addEventListener('touchmove', e => {
    if (startY != null && e.touches.length === 1 && startY - e.touches[0].clientY > 10) open();
  }, { ...options, passive: true });
  window.addEventListener('keydown', e => {
    if (once.signal.aborted || e.defaultPrevented) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'f') open(false);
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if ([' ', 'PageDown', 'ArrowDown', 'End', 'Enter'].includes(e.key)) {
      e.preventDefault();
      open();
    }
  }, options);
  window.addEventListener('beforeprint', () => open(false), options);
  window.addEventListener('hashchange', () => open(false), options);
  skip.addEventListener('change', () => open(false), options);
  root.classList.add('folded');
})();
