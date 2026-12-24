/* TOT Biodigesters — interactions */
(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var WHATSAPP = 'https://wa.me/2348127345050?text=';
  var fmt = new Intl.NumberFormat('en-NG', { maximumFractionDigits: 0 });
  function naira(n) { return '\u20A6' + fmt.format(Math.round(Math.abs(n))); }
  function signedNaira(n) { return (n < 0 ? '\u2212' : '') + naira(n); }
  function onReduceChange(fn) {
    if (reduceMotion.addEventListener) reduceMotion.addEventListener('change', fn);
    else if (reduceMotion.addListener) reduceMotion.addListener(fn);
  }

  /* ---------------- Header state ---------------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------- Mobile menu ---------------- */
  var nav = document.getElementById('primary-nav');
  var navToggle = document.querySelector('.nav-toggle');
  var scrim = document.querySelector('.menu-scrim');
  function closeMenu() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    if (scrim) scrim.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('nav-open');
  }
  function openMenu() {
    if (!nav || !navToggle) return;
    nav.classList.add('is-open');
    if (scrim) scrim.classList.add('is-open');
    navToggle.setAttribute('aria-expanded', 'true');
    navToggle.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('nav-open');
  }
  if (nav && navToggle) {
    navToggle.addEventListener('click', function () {
      if (nav.classList.contains('is-open')) closeMenu(); else openMenu();
    });
    if (scrim) scrim.addEventListener('click', closeMenu);
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 1020) closeMenu(); });
  }

  /* ---------------- Scroll reveals ---------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            revealObserver.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
      reveals.forEach(function (el) { revealObserver.observe(el); });
    }
  }

  /* ---------------- Hero bubbles ---------------- */
  function initBubbles() {
    var canvas = document.getElementById('bubbles');
    if (!canvas) return;
    var ctx = canvas.getContext && canvas.getContext('2d');
    if (!ctx) return;

    var w = 0, h = 0, bubbles = [], raf = null, visible = true, running = false;
    function rand(a, b) { return a + Math.random() * (b - a); }
    function makeBubble(initial) {
      var r = 3 + Math.random() * Math.random() * 42;
      return {
        x: rand(0, w || 1),
        y: initial ? rand(0, h || 1) : (h || 1) + r + rand(0, 80),
        r: r,
        speed: rand(0.16, 0.62),
        sway: rand(0, Math.PI * 2),
        swaySpeed: rand(0.004, 0.013),
        alpha: rand(0.06, 0.22),
        drift: rand(5, 20)
      };
    }
    function size() {
      var rect = canvas.parentElement.getBoundingClientRect();
      w = Math.max(1, rect.width);
      h = Math.max(1, rect.height);
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var count = Math.max(9, Math.min(30, Math.round((w * h) / 34000)));
      bubbles = [];
      for (var i = 0; i < count; i++) bubbles.push(makeBubble(true));
    }
    function draw() {
      ctx.clearRect(0, 0, w, h);
      for (var i = 0; i < bubbles.length; i++) {
        var b = bubbles[i];
        b.y -= b.speed;
        b.sway += b.swaySpeed;
        if (b.y + b.r < -12) {
          bubbles[i] = makeBubble(false);
          continue;
        }
        var x = b.x + Math.sin(b.sway) * b.drift;
        ctx.beginPath();
        ctx.arc(x, b.y, b.r, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(200,245,63,' + b.alpha.toFixed(3) + ')';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        if (b.r > 13) {
          ctx.beginPath();
          ctx.arc(x - b.r * 0.32, b.y - b.r * 0.32, Math.max(1.3, b.r * 0.13), 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(244,236,217,' + Math.min(0.4, b.alpha * 1.3).toFixed(3) + ')';
          ctx.fill();
        }
      }
    }
    function loop() {
      raf = null;
      if (!running) return;
      draw();
      raf = window.requestAnimationFrame(loop);
    }
    function sync() {
      running = visible && !document.hidden && !reduceMotion.matches;
      if (running) {
        if (raf === null) raf = window.requestAnimationFrame(loop);
      } else if (raf !== null) {
        window.cancelAnimationFrame(raf);
        raf = null;
        draw();
      }
    }
    size();
    draw();
    sync();

    var resizeTimer = null;
    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () { size(); draw(); }, 140);
    });
    document.addEventListener('visibilitychange', sync);
    onReduceChange(sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        sync();
      }, { threshold: 0.02 }).observe(canvas.parentElement);
    }
  }
  initBubbles();

  /* ---------------- How it works: flush to flame ---------------- */
  function initHow() {
    var steps = Array.prototype.slice.call(document.querySelectorAll('.step'));
    var visual = document.getElementById('how-visual');
    var howSection = document.getElementById('how');
    var howGrid = document.getElementById('howGrid');
    if (!steps.length || !visual) return;

    var current = 1;
    var timer = null;
    var inView = true;

    function selectStage(n, focus) {
      n = ((n - 1) % steps.length + steps.length) % steps.length + 1;
      current = n;
      visual.dataset.active = String(n);
      visual.setAttribute('aria-labelledby', 'step-tab-' + n);
      steps.forEach(function (s) {
        s.classList.remove('is-active');
        s.setAttribute('aria-selected', 'false');
        s.tabIndex = -1;
      });
      var active = steps[n - 1];
      void active.offsetWidth; /* restart the progress bar */
      active.classList.add('is-active');
      active.setAttribute('aria-selected', 'true');
      active.tabIndex = 0;
      if (focus) active.focus();
    }
    function stopAuto() {
      if (timer !== null) { window.clearInterval(timer); timer = null; }
    }
    function startAuto() {
      stopAuto();
      if (reduceMotion.matches || !inView || document.hidden) return;
      timer = window.setInterval(function () { selectStage(current + 1); }, 6000);
    }

    steps.forEach(function (btn, i) {
      btn.addEventListener('click', function () {
        selectStage(Number(btn.dataset.stage));
        startAuto();
        if (window.innerWidth <= 1020) {
          var r = visual.getBoundingClientRect();
          if (r.top < 70 || r.bottom > window.innerHeight) {
            visual.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'center' });
          }
        }
      });
      btn.addEventListener('keydown', function (e) {
        var target = null;
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') target = steps[(i + 1) % steps.length];
        else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') target = steps[(i - 1 + steps.length) % steps.length];
        else if (e.key === 'Home') target = steps[0];
        else if (e.key === 'End') target = steps[steps.length - 1];
        if (target) {
          e.preventDefault();
          selectStage(Number(target.dataset.stage), true);
          startAuto();
        }
      });
    });

    if (howGrid) {
      howGrid.addEventListener('mouseenter', stopAuto);
      howGrid.addEventListener('mouseleave', startAuto);
      howGrid.addEventListener('focusin', stopAuto);
      howGrid.addEventListener('focusout', function (e) {
        if (!howGrid.contains(e.relatedTarget)) startAuto();
      });
    }

    selectStage(1);

    if ('IntersectionObserver' in window && howSection) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) { selectStage(current); startAuto(); } else stopAuto();
      }, { threshold: 0.12 }).observe(howSection);
    } else {
      startAuto();
    }

    document.addEventListener('visibilitychange', startAuto);
    onReduceChange(function () { selectStage(current); startAuto(); });
  }
  initHow();

  /* ---------------- Savings calculator ---------------- */
  function initCalc() {
    var people = document.getElementById('people');
    var gas = document.getElementById('gas');
    var evac = document.getElementById('evac');
    if (!people || !gas || !evac) return;

    var peopleOut = document.getElementById('peopleOut');
    var gasOut = document.getElementById('gasOut');
    var evacOut = document.getElementById('evacOut');
    var annualEl = document.getElementById('annualSaving');
    var fiveEl = document.getElementById('fiveYear');
    var paybackEl = document.getElementById('payback');
    var installEl = document.getElementById('installCost');
    var oldFiveEl = document.getElementById('oldFive');
    var totFiveEl = document.getElementById('totFive');
    var coverNote = document.getElementById('coverNote');
    var waLink = document.getElementById('calcWhatsApp');
    var oldBar = document.getElementById('oldBar');
    var totBar = document.getElementById('totBar');

    function paintRange(el) {
      var min = Number(el.min), max = Number(el.max), val = Number(el.value);
      el.style.setProperty('--fill', (((val - min) / (max - min)) * 100).toFixed(1) + '%');
    }
    function paybackText(months) {
      if (!isFinite(months) || months > 120) return '10+ yrs';
      if (months < 12) return Math.max(1, Math.round(months)) + ' mo';
      var years = Math.floor(months / 12);
      var rem = Math.round(months - years * 12);
      if (rem === 12) { years += 1; rem = 0; }
      return years + (years > 1 ? ' yrs' : ' yr') + (rem ? ' ' + rem + ' mo' : '');
    }
    function update() {
      var p = Number(people.value), g = Number(gas.value), e = Number(evac.value);
      var coverPct = Math.round((Math.min(0.8, Math.max(0.35, p / 10)) * 100) / 5) * 5;
      var cover = coverPct / 100;
      var install = Math.round((550000 + p * 90000) / 10000) * 10000;
      var annual = g * 12 * cover + e;
      var fiveNet = annual * 5 - install;
      var oldFive = (g * 12 + e) * 5;
      var totFive = install + g * 12 * (1 - cover) * 5;
      var months = install / (annual / 12);

      peopleOut.textContent = p + ' people';
      gasOut.textContent = naira(g);
      evacOut.textContent = naira(e);
      paintRange(people); paintRange(gas); paintRange(evac);

      annualEl.textContent = naira(annual);
      fiveEl.textContent = signedNaira(fiveNet);
      fiveEl.classList.toggle('is-neg', fiveNet < 0);
      paybackEl.textContent = paybackText(months);
      installEl.textContent = naira(install);
      oldFiveEl.textContent = naira(oldFive);
      totFiveEl.textContent = naira(totFive);

      var max = Math.max(oldFive, totFive, 1);
      oldBar.style.width = Math.max(4, Math.round((oldFive / max) * 100)) + '%';
      totBar.style.width = Math.max(4, Math.round((totFive / max) * 100)) + '%';

      var note = 'At ' + p + ' people, we assume your biogas covers about ' + coverPct + '% of your cooking gas.';
      if (fiveNet < 0) note += ' With these numbers, payback is slow. We will tell you honestly if it is worth it.';
      coverNote.textContent = note;

      people.setAttribute('aria-valuetext', p + ' people');
      gas.setAttribute('aria-valuetext', naira(g) + ' per month');
      evac.setAttribute('aria-valuetext', naira(e) + ' per year');

      if (waLink) {
        var msg = 'Hello TOT Biodigesters! I used your savings calculator.\n\n' +
          'Household: ' + p + ' people\n' +
          'Monthly cooking gas spend: ' + naira(g) + '\n' +
          'Evacuator / soakaway spend per year: ' + naira(e) + '\n\n' +
          'Estimated yearly saving: ' + naira(annual) + '\n' +
          'Estimated installed cost: ' + naira(install) + '\n' +
          'Typical payback: ' + paybackText(months) + '\n\n' +
          'Please book my free site check.';
        waLink.href = WHATSAPP + encodeURIComponent(msg);
      }
    }
    [people, gas, evac].forEach(function (el) {
      el.addEventListener('input', update);
      el.addEventListener('change', update);
    });
    update();
  }
  initCalc();

  /* ---------------- Projects carousel ---------------- */
  function initProjects() {
    var track = document.getElementById('projectsTrack');
    var prev = document.getElementById('projPrev');
    var next = document.getElementById('projNext');
    var section = document.getElementById('projects');
    if (!track || !prev || !next) return;

    var timer = null;
    var inView = true;
    var hovering = false;
    var focusing = false;
    var dragging = false;

    function stepSize() {
      var card = track.querySelector('.project-card');
      if (!card) return track.clientWidth * 0.8;
      var styles = window.getComputedStyle(track);
      var gap = parseFloat(styles.columnGap || styles.gap || '20') || 20;
      return card.getBoundingClientRect().width + gap;
    }
    function update() {
      var max = track.scrollWidth - track.clientWidth;
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= max - 4;
    }
    function advance() {
      var max = track.scrollWidth - track.clientWidth;
      if (max <= 4) return;
      var behavior = reduceMotion.matches ? 'auto' : 'smooth';
      if (track.scrollLeft >= max - 8) {
        track.scrollTo({ left: 0, behavior: behavior });
      } else {
        track.scrollBy({ left: stepSize(), behavior: behavior });
      }
    }
    function stopAuto() {
      if (timer !== null) { window.clearInterval(timer); timer = null; }
    }
    function startAuto() {
      stopAuto();
      if (reduceMotion.matches || !inView || hovering || focusing || dragging || document.hidden) return;
      timer = window.setInterval(advance, 5000);
    }

    prev.addEventListener('click', function () {
      track.scrollBy({ left: -stepSize(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      startAuto();
    });
    next.addEventListener('click', function () {
      track.scrollBy({ left: stepSize(), behavior: reduceMotion.matches ? 'auto' : 'smooth' });
      startAuto();
    });

    function onDragStart() {
      dragging = true;
      stopAuto();
    }
    function onDragEnd() {
      if (!dragging) return;
      dragging = false;
      startAuto();
    }
    track.addEventListener('touchstart', onDragStart, { passive: true });
    track.addEventListener('touchend', onDragEnd, { passive: true });
    track.addEventListener('touchcancel', onDragEnd, { passive: true });
    track.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'touch') onDragStart();
    });
    window.addEventListener('pointerup', onDragEnd);
    window.addEventListener('pointercancel', onDragEnd);

    var hoverTarget = section || track;
    hoverTarget.addEventListener('mouseenter', function () {
      hovering = true;
      stopAuto();
    });
    hoverTarget.addEventListener('mouseleave', function () {
      hovering = false;
      startAuto();
    });
    hoverTarget.addEventListener('focusin', function () {
      focusing = true;
      stopAuto();
    });
    hoverTarget.addEventListener('focusout', function (e) {
      if (!hoverTarget.contains(e.relatedTarget)) {
        focusing = false;
        startAuto();
      }
    });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if ('IntersectionObserver' in window && section) {
      new IntersectionObserver(function (entries) {
        inView = entries[0].isIntersecting;
        if (inView) startAuto(); else stopAuto();
      }, { threshold: 0.15 }).observe(section);
    } else {
      startAuto();
    }

    document.addEventListener('visibilitychange', startAuto);
    onReduceChange(startAuto);
  }
  initProjects();

  /* ---------------- FAQ: one open at a time ---------------- */
  var faqItems = Array.prototype.slice.call(document.querySelectorAll('.faq-item'));
  faqItems.forEach(function (item) {
    item.addEventListener('toggle', function () {
      if (!item.open) return;
      faqItems.forEach(function (other) { if (other !== item) other.open = false; });
    });
  });

  /* ---------------- Lead form -> WhatsApp ---------------- */
  function initLeadForm() {
    var form = document.getElementById('leadForm');
    if (!form) return;
    var name = document.getElementById('name');
    var phone = document.getElementById('phone');
    var nameErr = document.getElementById('nameErr');
    var phoneErr = document.getElementById('phoneErr');
    var status = document.getElementById('formStatus');
    var city = document.getElementById('city');
    var need = document.getElementById('need');
    var note = document.getElementById('note');

    function setError(input, errEl, show, message) {
      var field = input.closest('.field');
      if (field) field.classList.toggle('has-error', show);
      input.setAttribute('aria-invalid', show ? 'true' : 'false');
      if (errEl) {
        if (message) errEl.textContent = message;
        errEl.hidden = !show;
      }
    }
    function clearOnInput(input, errEl) {
      input.addEventListener('input', function () {
        if (input.getAttribute('aria-invalid') === 'true') setError(input, errEl, false);
      });
    }
    clearOnInput(name, nameErr);
    clearOnInput(phone, phoneErr);

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (status) status.textContent = '';

      var nameOk = name.value.trim().length >= 2;
      var digits = phone.value.replace(/\D/g, '');
      var phoneOk = digits.length >= 10 && digits.length <= 15;

      setError(name, nameErr, !nameOk);
      setError(phone, phoneErr, !phoneOk);

      if (!nameOk || !phoneOk) {
        if (status) status.textContent = 'Please check the highlighted fields and try again.';
        (nameOk ? phone : name).focus();
        return;
      }

      var lines = [
        'Hello TOT Biodigesters! I want a free site check.',
        '',
        'Name: ' + name.value.trim(),
        'Phone / WhatsApp: ' + phone.value.trim(),
        'City / area: ' + (city ? city.value : ''),
        'What I need: ' + (need ? need.value : '')
      ];
      if (note && note.value.trim()) lines.push('Note: ' + note.value.trim());

      var url = WHATSAPP + encodeURIComponent(lines.join('\n'));
      var a = document.createElement('a');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (status) status.textContent = 'Opening WhatsApp with your details\u2026 If nothing happens, tap "Send on WhatsApp" again or call 0812 734 5050.';
    });
  }
  initLeadForm();
})();
