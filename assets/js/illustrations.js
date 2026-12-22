// Give touch users a single preview. The book and horse remain ordinary links.
(() => {
  const svg = document.querySelector('.people-intro > svg, .mentor-owl, .teaching-intro > a > svg');
  if (!svg) return;

  const touch = matchMedia('(hover: none), (pointer: coarse)');
  const hybrid = matchMedia('(any-pointer: coarse)');
  const motion = matchMedia('(prefers-reduced-motion: no-preference)');
  const strokes = svg.querySelectorAll('animateTransform');
  const target = svg.querySelector('.owl-head') || svg;
  const linked = !!svg.closest('a');
  if (strokes.length ? !strokes[0].beginElement : !target.animate) return;

  let button, observer, tilt, shown = false;

  function play() {
    if (!motion.matches) return;
    shown = true;
    observer?.disconnect();
    if (strokes.length) {
      // Reuse the same timing and pivots as desktop. SMIL ignores mid-stroke taps.
      strokes.forEach(part => part.beginElement());
    } else if (tilt?.playState !== 'running') {
      const pose = getComputedStyle(target).getPropertyValue('--art-tilt').trim();
      tilt = target.animate({ transform: ['none', pose, pose, 'none'] }, {
        duration: linked ? 800 : 1100, easing: 'ease-in-out'
      });
    }
  }

  function update() {
    observer?.disconnect();
    if (!motion.matches || !(touch.matches || hybrid.matches)) {
      tilt?.cancel();
      button?.replaceWith(svg);
      button = null;
      return;
    }

    if (!linked && !button) {
      button = document.createElement('button');
      button.type = 'button';
      button.className = 'art-replay';
      button.setAttribute('aria-label', strokes.length ? 'Row the boat' : 'Tilt the owl’s head');
      button.addEventListener('click', play);
      svg.replaceWith(button);
      button.append(svg);
    }

    if (!touch.matches || shown) return;
    if (!('IntersectionObserver' in window)) return play();
    observer = new IntersectionObserver(([entry]) => {
      if (!shown && entry.intersectionRatio >= .6) play();
    }, { threshold: .6 });
    observer.observe(svg);
  }

  for (const setting of [touch, hybrid, motion]) setting.addEventListener?.('change', update);
  update();
})();
