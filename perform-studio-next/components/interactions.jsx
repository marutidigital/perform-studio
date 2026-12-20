'use client';

import { useEffect, useRef, useState } from 'react';

export function Menu({ label, closeLabel, links }) {
  const [open, setOpen] = useState(false);
  const button = useRef(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <div className="menu">
      <button ref={button} className="menu-toggle" type="button" aria-controls="site-menu"
        aria-label={open ? closeLabel : label} aria-expanded={open} onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="site-menu" className="menu-panel" hidden={!open}>
        {links.map(({ href, text }) => (
          <a href={href} key={href} onClick={() => setOpen(false)}>{text}<span aria-hidden="true">↗</span></a>
        ))}
      </nav>
    </div>
  );
}

export function ApproachReveal({ children }) {
  const grid = useRef(null);

  useEffect(() => {
    const element = grid.current;
    const desktop = window.matchMedia('(min-width: 761px)');
    let frame = null;

    function updateReveal() {
      frame = null;
      if (!desktop.matches) return;
      const viewport = window.innerHeight;
      const top = element.getBoundingClientRect().top;
      const start = viewport * .58;
      const end = viewport * .36;
      const remaining = Math.max(0, Math.min(1, (top - end) / (start - end)));
      element.style.setProperty('--approach-closed', remaining);
    }

    function scheduleReveal() {
      if (frame === null) frame = window.requestAnimationFrame(updateReveal);
    }

    desktop.addEventListener('change', scheduleReveal);
    window.addEventListener('resize', scheduleReveal);
    window.addEventListener('scroll', scheduleReveal, { passive: true });
    updateReveal();

    return () => {
      desktop.removeEventListener('change', scheduleReveal);
      window.removeEventListener('resize', scheduleReveal);
      window.removeEventListener('scroll', scheduleReveal);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return <div className="approach-grid" ref={grid}>{children}</div>;
}

export function ServiceRail({ children, label, previous, next }) {
  const section = useRef(null);
  const sticky = useRef(null);
  const track = useRef(null);
  const scrollBounds = useRef({ distance: 0, length: 0 });

  useEffect(() => {
    const root = section.current;
    const pin = sticky.current;
    const view = track.current;
    const desktop = window.matchMedia('(min-width: 900px) and (min-height: 580px)');
    let frame = null;

    function updateScroll() {
      frame = null;
      if (!root.hasAttribute('data-pinned')) return;
      const { distance, length } = scrollBounds.current;
      const progress = Math.max(0, Math.min(1, -root.getBoundingClientRect().top / length));
      const offset = progress * distance;
      if (Math.abs(view.scrollLeft - offset) >= 0.5) view.scrollLeft = offset;
    }

    function scheduleScroll() {
      if (frame === null) frame = window.requestAnimationFrame(updateScroll);
    }

    function measure() {
      root.toggleAttribute('data-pinned', desktop.matches);
      const distance = view.scrollWidth - view.clientWidth;
      const length = distance / 1.18;
      root.style.setProperty('--rail-sticky-height', `${pin.offsetHeight}px`);
      root.style.setProperty('--rail-length', `${length}px`);
      scrollBounds.current = { distance, length };
      scheduleScroll();
    }

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(pin);
    resizeObserver.observe(view);
    desktop.addEventListener('change', measure);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', scheduleScroll, { passive: true });
    measure();

    return () => {
      resizeObserver.disconnect();
      desktop.removeEventListener('change', measure);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', scheduleScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  function showCard(card, behavior) {
    const view = track.current;
    const centerOffset = (view.clientWidth - card.offsetWidth) / 2;
    const target = Math.max(0, Math.min(view.scrollWidth - view.clientWidth, card.offsetLeft - centerOffset));
    if (section.current.hasAttribute('data-pinned')) {
      const start = window.scrollY + section.current.getBoundingClientRect().top;
      const { distance, length } = scrollBounds.current;
      window.scrollTo({ top: start + target / distance * length, behavior });
    } else {
      view.scrollTo({ left: target, behavior });
    }
  }

  function step(direction) {
    const view = track.current;
    const cards = Array.from(view.children);
    const offset = view.scrollLeft + view.clientWidth / 2;
    const cardCenter = (card) => card.offsetLeft + card.offsetWidth / 2;
    const target = direction > 0
      ? cards.find((card) => cardCenter(card) > offset + 3) ?? cards.at(-1)
      : cards.findLast((card) => cardCenter(card) < offset - 3) ?? cards[0];
    showCard(target, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth');
  }

  function revealFocusedCard(event) {
    const card = event.target.closest('.feature-card');
    if (card && event.target.matches(':focus-visible') && section.current.hasAttribute('data-pinned')) {
      showCard(card, 'instant');
    }
  }

  return (
    <div className="service-rail" id="sticky-service" ref={section}>
      <div className="service-pin" ref={sticky}>
        <div className="featured-services" ref={track} role="region" aria-label={label} onFocusCapture={revealFocusedCard}>
          {children}
        </div>
        <div className="service-rail-controls">
          <button type="button" aria-label={previous} onClick={() => step(-1)}>←</button>
          <button type="button" aria-label={next} onClick={() => step(1)}>→</button>
        </div>
      </div>
    </div>
  );
}

export function Gallery({ images, label, beforeLabel, afterLabel, caption, previous, next, pause, play }) {
  const gallery = useRef(null);
  const track = useRef(null);
  const rotation = useRef(0);
  const turnBy = useRef(null);
  const drag = useRef(null);
  const [playing, setPlaying] = useState(false);
  const panelSpacing = 360 / images.length;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    function updateAutoplay() {
      setPlaying(!preference.matches);
    }
    updateAutoplay();
    preference.addEventListener('change', updateAutoplay);
    return () => preference.removeEventListener('change', updateAutoplay);
  }, []);

  useEffect(() => {
    const root = gallery.current;
    const view = track.current;
    const panels = Array.from(view.children);
    let frame = null;
    let seen = false;
    let lastTime = null;
    let lastScroll = window.scrollY;

    function addRotation(degrees) {
      rotation.current = ((rotation.current + degrees) % 360 + 360) % 360;
    }

    function draw() {
      for (const [index, panel] of panels.entries()) {
        const angle = ((rotation.current - index * panelSpacing + 540) % 360) - 180;
        const radians = angle * Math.PI / 180;
        panel.style.setProperty('--gallery-angle', `${angle}deg`);
        panel.style.setProperty('--gallery-scan', Math.tan(radians));
        panel.style.visibility = Math.abs(angle) <= 89 ? 'visible' : 'hidden';
      }
    }

    function render(time) {
      frame = null;
      const autoplay = playing && seen;
      if (autoplay && lastTime !== null) addRotation(Math.min(time - lastTime, 40) * .012);
      lastTime = autoplay ? time : null;
      draw();
      if (autoplay) scheduleRender();
    }

    function scheduleRender() {
      if (frame === null) frame = window.requestAnimationFrame(render);
    }

    function turn(degrees) {
      addRotation(degrees);
      scheduleRender();
    }

    function onPageScroll() {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      if (seen && delta) turn(delta * .14);
    }

    turnBy.current = turn;
    root.setAttribute('data-rotating', '');
    view.scrollLeft = 0;
    draw();
    const observer = new IntersectionObserver(([entry]) => {
      seen = entry.isIntersecting;
      lastTime = null;
      if (seen && playing) scheduleRender();
    });
    observer.observe(view);
    window.addEventListener('scroll', onPageScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onPageScroll);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, [panelSpacing, playing]);

  function step(direction) {
    turnBy.current?.(direction * panelSpacing);
    setPlaying(false);
  }

  function beginDrag(event) {
    if (!event.isPrimary || event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function moveDrag(event) {
    const pointer = drag.current;
    if (pointer?.id !== event.pointerId) return;
    const distance = pointer.x - event.clientX;
    if (!distance) return;
    pointer.x = event.clientX;
    turnBy.current?.(distance * .2);
    setPlaying(false);
  }

  function endDrag(event) {
    if (drag.current?.id === event.pointerId) drag.current = null;
  }

  return (
    <div className="photo-gallery" ref={gallery} role="region" aria-label={label}>
      <div className="gallery-comparison">
        <span>{afterLabel}</span>
        <span>{beforeLabel}</span>
        <p>{caption}</p>
      </div>
      <div className="gallery-visual">
        <div className="gallery-track" ref={track} onPointerDown={beginDrag} onPointerMove={moveDrag}
          onPointerUp={endDrag} onLostPointerCapture={endDrag}>
          {images.map(({ before, after }) => (
            <div className="gallery-tile" key={`${before}-${after}`}>
              <img className="gallery-color" src={after} alt="" loading="lazy" decoding="async" draggable={false} />
              <img className="gallery-monochrome" src={before} alt="" loading="lazy" decoding="async" draggable={false} />
            </div>
          ))}
        </div>
      </div>
      <div className="gallery-controls">
        <button type="button" aria-label={previous} onClick={() => step(-1)}>←</button>
        <button type="button" aria-label={playing ? pause : play}
          onClick={() => setPlaying(!playing)}>{playing ? 'Ⅱ' : '▶'}</button>
        <button type="button" aria-label={next} onClick={() => step(1)}>→</button>
      </div>
    </div>
  );
}

export function BookingForm({ form, options, recipient }) {
  const [messageLink, setMessageLink] = useState('');

  useEffect(() => {
    const serviceId = new URLSearchParams(window.location.search).get('service');
    const select = document.getElementById('book-service');
    if (select && serviceId && options.some((option) => option.id === serviceId)) {
      select.value = serviceId;
    }
  }, [options]);

  function prepareEmail(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const service = options.find((option) => option.id === data.get('service'));
    const body = [
      `${form.name}: ${data.get('name')}`,
      `${form.email}: ${data.get('email')}`,
      `${form.service}: ${service?.label ?? form.choose}`,
      `${form.goal}: ${data.get('goal')}`,
      '',
      `${form.message}:`,
      data.get('message'),
    ].join('\n');
    const href = `mailto:${recipient}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setMessageLink(href);
    window.location.href = href;
  }

  return (
    <form className="booking-form" onSubmit={prepareEmail}>
      <label>{form.name}<input required name="name" autoComplete="name" placeholder={form.namePlaceholder} maxLength={100} /></label>
      <label>{form.email}<input required name="email" type="email" autoComplete="email" placeholder={form.emailPlaceholder} maxLength={180} /></label>
      <label>{form.service}
        <select name="service" id="book-service" defaultValue="">
          <option value="">{form.choose}</option>
          {options.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
        </select>
      </label>
      <label>{form.goal}
        <select name="goal">{form.goals.map((goal) => <option key={goal}>{goal}</option>)}</select>
      </label>
      <label className="form-wide">{form.message}<textarea name="message" rows={5} placeholder={form.messagePlaceholder} maxLength={1200} /></label>
      <button className="button blue form-wide" type="submit">{form.submit}</button>
      <p className="form-note form-wide">{form.note}</p>
      {messageLink && <p className="form-note form-wide" role="status">{form.opened} <a href={messageLink}>{form.emailLink}</a></p>}
    </form>
  );
}
