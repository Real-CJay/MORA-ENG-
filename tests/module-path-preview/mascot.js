'use strict';

const MoraMascot = (() => {
  const poses = ['Idle', 'Happy', 'Excited', 'Focused', 'Curious', 'Thinking', 'Celebrating', 'Surprised', 'Jump', 'Land', 'Loading', 'Completion', 'Error'];
  const art = `<svg viewBox="0 0 128 122" aria-hidden="true" focusable="false">
    <g class="mascot-float"><g class="mascot-body">
      <g fill="#20213a"><path d="M32 91h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z"/><path d="M70 91h20v9a8 8 0 0 1-8 8h-4a8 8 0 0 1-8-8z"/></g>
      <rect x="14" y="35" width="99" height="66" rx="26" class="mascot-base"/>
      <rect x="14" y="29" width="99" height="63" rx="25" class="mascot-shell"/>
      <path d="M22 51c0-8 8-15 18-15h40c9 0 17 3 22 9-7-3-14-4-23-4H41c-8 0-15 3-19 10Z" class="mascot-glint"/>
      <path d="M25 52v18l4 4V55m3-7v29l4 4V54l4 4 4-4v27l4-4V48l-8 7Zm19 7v19l4-4V52l-4 3ZM35 46l5-4 5 4-5 4Z" fill="#fff"/>
      <rect x="55" y="46" width="50" height="37" rx="12" fill="#141528"/>
      <g class="mascot-gaze"><g class="mascot-eyes" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="3" fill="none">
        <g class="eyes eyes-open" fill="#fff" stroke="none"><rect x="65" y="56" width="8" height="16" rx="4"/><rect x="87" y="56" width="8" height="16" rx="4"/></g>
        <path class="eyes eyes-happy" d="M64 67q5-10 11 0m11 0q5-10 11 0"/>
        <path class="eyes eyes-excited" d="m64 68 5-7 6 7m11 0 5-7 6 7"/>
        <path class="eyes eyes-focused" d="M64 60h11q-5 16-11 0Zm22 0h11q-5 16-11 0Z" fill="#fff" stroke="none"/>
        <path class="eyes eyes-thinking" d="M64 63q5 8 11 0m11 0q5 8 11 0"/>
        <path class="eyes eyes-error" d="m65 60 8 8m0-8-8 8m22-8 8 8m0-8-8 8"/>
      </g></g>
      <g class="mascot-cap" transform="rotate(8 63 30)"><rect x="31" y="18" width="66" height="16" rx="8" class="mascot-shell"/><ellipse cx="64" cy="19" rx="33" ry="7" class="mascot-glint"/></g>
      <g class="mascot-accent" fill="currentColor"><path d="m105 23 5-11q2-4 6-2t2 5l-8 10Zm9 4 10-5q4-2 4 2l-1 3-11 5Z"/></g>
      <g class="mascot-confetti" fill="currentColor"><circle cx="11" cy="27" r="4"/><circle cx="113" cy="96" r="4"/><path d="m2 64 7-3 2 6-7 3ZM85 4l7-3 2 6-7 3Zm33 48 7 2-2 7-7-2Z"/></g>
    </g></g>
  </svg>`;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reactions = {
    happy: { y: [0, -5, 0], rotate: [0, 4, 0] },
    focused: { y: [0, 2], rotate: [0, 2] },
    curious: { rotate: [0, -9, -4], y: [0, -3, 0] },
    thinking: { rotate: [0, 5, 2] },
    surprised: { y: [0, -6, 0], scale: [1, 1.08, 1] },
    error: { x: [0, -3, 3, 0], rotate: [0, -4, 0] },
    loading: { rotate: [0, 5, 0], y: [0, -3, 0] }
  };

  function mount(slot, quiet = false) {
    slot.insertAdjacentHTML('afterbegin', art);
    const body = slot.querySelector('.mascot-body');
    const eyes = slot.querySelector('.mascot-eyes');
    const gaze = slot.querySelector('.mascot-gaze');
    let visible = false;
    let timer;
    let gesture;

    function animate(target, frames, options) {
      gesture?.cancel();
      if (!reduced.matches && !document.hidden && slot.getClientRects().length) gesture = window.Motion?.animate(target, frames, options);
    }

    function schedule() {
      clearTimeout(timer);
      const awake = visible && !document.hidden && !reduced.matches;
      slot.dataset.awake = String(awake);
      if (!awake) {
        gesture?.cancel();
        return;
      }
      if (slot.dataset.pose !== 'idle') return;
      timer = setTimeout(() => {
        const choice = Math.random();
        if (!quiet && choice < .08) {
          animate(body, { y: [0, -5, 0], rotate: [0, 3, 0] }, { duration: .36 });
        } else if (choice < .32) {
          const side = Math.random() < .5 ? -1 : 1;
          animate(gaze, { x: [0, side * (quiet ? 1 : 2.5), 0] }, { duration: .9, times: [0, .38, 1] });
        } else {
          const blink = Math.random() < .18 ? [1, .08, 1, .08, 1] : [1, .08, 1];
          animate(eyes, { scaleY: blink }, { duration: blink.length > 3 ? .36 : .17 });
        }
        schedule();
      }, (quiet ? 4000 : 2600) + Math.random() * 3600);
    }

    function pose(name) {
      const next = name.toLowerCase();
      if (slot.dataset.pose === next) return;
      gesture?.cancel();
      body.style.removeProperty('transform');
      slot.dataset.pose = next;
      schedule();
      if (['jump', 'excited', 'celebrating', 'completion'].includes(next)) {
        animate(body, { y: [0, -10, 0], rotate: [0, -6, 0], scaleY: [1, 1.06, 1] }, { duration: .42 });
      } else if (next === 'land') {
        animate(body, { scaleX: [1.13, 1], scaleY: [.83, 1] }, { type: 'spring', stiffness: 360, damping: 19 });
      } else if (reactions[next]) {
        animate(body, reactions[next], { duration: .32, ease: 'easeOut' });
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    });
    observer.observe(slot);
    document.addEventListener('visibilitychange', schedule);
    reduced.addEventListener('change', schedule);
    pose('Idle');
    return { pose };
  }

  return { mount, poses, art };
})();
