/* ===== Roshan ka Birthday Surprise: script.js ===== */
(() => {
  const $ = s => document.querySelector(s);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- Roasts (apni marzi se aur add karo) ---- */
  const roasts = [
    "Teri neend itni lambi hai ke alarm bhi tujhse haar maan chuka hai 😴",
    "Tu Google Maps se bhi zyada raste bhoolta hai 🗺️",
    "Teri selfies dekh ke camera ne khud 'safe mode' laga liya 📸",
    "Tera 'bas 5 minute' Pakistani time mein 2 ghante hota hai ⏰",
    "Tu itna slow hai ke buffering bhi tujhe dekh ke sharma jaye 🐢",
    "Teri hasi sunke murgha bhi time se pehle bang de deta hai 🐓",
    "Tu woh banda hai jo 'last scene' bol ke 10 scene aur kar deta hai 🎬",
    "Budhaape mein bhi tu yahi harkatein karega, mujhe yaqeen hai 👴"
  ];
  let ri = -1;
  $('#roastBtn').onclick = () => {
    let n; do { n = Math.floor(Math.random() * roasts.length); } while (n === ri);
    ri = n; $('#roastOut').textContent = roasts[n];
    confetti(40, ['#ffc933', '#2f5bea']);
  };

  /* ---- Confetti (apna chhota engine, koi library nahi) ---- */
  const cv = $('#confetti'), cx = cv.getContext('2d'); let parts = [], run = false;
  const fit = () => { cv.width = innerWidth; cv.height = innerHeight; };
  addEventListener('resize', fit); fit();
  function confetti(n = 140, cols = ['#2f5bea', '#ffc933', '#f4a6b8', '#1d1d1b']) {
    if (reduce) return;
    for (let i = 0; i < n; i++) parts.push({
      x: innerWidth / 2, y: innerHeight * .6, vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 4,
      s: Math.random() * 8 + 4, r: Math.random() * 6, c: cols[i % cols.length], l: 140 });
    if (!run) { run = true; requestAnimationFrame(tick); }
  }
  function tick() {
    cx.clearRect(0, 0, cv.width, cv.height);
    parts = parts.filter(p => p.l-- > 0);
    parts.forEach(p => { p.x += p.vx; p.y += p.vy; p.vy += .35; p.r += .2; p.vx *= .99;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.globalAlpha = Math.min(1, p.l / 40);
      cx.fillStyle = p.c; cx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s / 1.6); cx.restore(); });
    if (parts.length) requestAnimationFrame(tick); else { run = false; cx.clearRect(0, 0, cv.width, cv.height); }
  }
  const burst = () => { confetti(160); setTimeout(() => confetti(120), 250); setTimeout(() => confetti(120), 500); };

  /* ---- Music: Happy Birthday tune WebAudio se (file ki zaroorat nahi) ---- */
  /* Apna gaana chahiye? assets/music/birthday.mp3 rakho aur USE_FILE = true kar do. */
  const USE_FILE = false; let audio, ac, playing = false, timer;
  const notes = [[392,.5],[392,.25],[440,1],[392,1],[523,1],[494,2],[392,.5],[392,.25],[440,1],[392,1],[587,1],[523,2],
                 [392,.5],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,2],[698,.5],[698,.25],[659,1],[523,1],[587,1],[523,2]];
  function melody() {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)(); let t = ac.currentTime + .1;
    notes.forEach(([f, d]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = 'triangle'; o.frequency.value = f;
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + d * .4 - .02);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + d * .4); t += d * .4; });
    timer = setTimeout(melody, (t - ac.currentTime + 1.5) * 1000);
  }
  function setMusic(on) {
    playing = on; $('#musicBtn').textContent = on ? '🔊' : '🔇';
    if (USE_FILE) { audio = audio || Object.assign(new Audio('assets/music/birthday.mp3'), { loop: true }); on ? audio.play().catch(() => {}) : audio.pause(); }
    else if (on) melody(); else { clearTimeout(timer); ac && ac.close(); ac = null; }
  }
  $('#musicBtn').onclick = () => setMusic(!playing);

  /* ---- Intro -> site ---- */
  $('#openBtn').onclick = () => {
    $('#intro').classList.add('gone'); document.body.classList.remove('locked');
    $('#site').hidden = false; $('#nav').classList.add('show'); $('#musicBtn').hidden = false;
    burst(); setMusic(true); initReveal(); setTimeout(() => $('#intro').remove(), 1000);
  };

  /* ---- Floating emojis ---- */
  const fl = $('#floaters');
  if (!reduce) '🎈🎉🎁🥳🎂🎈✨💜🎈🔥'.match(/./gu).forEach((e, i) => {
    const s = document.createElement('span'); s.textContent = e;
    s.style.cssText = `left:${i * 10 + Math.random() * 6}%;animation-duration:${9 + Math.random() * 8}s;animation-delay:${-Math.random() * 12}s`; fl.append(s); });

  /* ---- Scroll reveal + message text reveal ---- */
  const msg = $('#msg');
  msg.querySelectorAll('p').forEach(p => { p.innerHTML = p.textContent.split(' ').map(w => `<span class="w">${w}</span>`).join(' '); });
  msg.querySelectorAll('.w').forEach((w, i) => w.style.animationDelay = i * 0.06 + 's');
  function initReveal() {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in', 'play'); io.unobserve(e.target); } }), { threshold: .2 });
    document.querySelectorAll('.reveal, #msg').forEach(el => io.observe(el));
  }

  /* ---- Cake ---- */
  $('#blowBtn').onclick = () => {
    $('#cakeBox').classList.add('out'); burst();
    $('#cakeMsg').textContent = "Wah mere sher! Mombattiyan bujh gayi. Ab dua maang: Allah tujhe sehat, khushi aur bohat sara paisa de! 🎉🎂";
    $('#blowBtn').disabled = true; $('#blowBtn').textContent = 'WISH POORI HO GAYI ✅';
  };

  /* ---- Gift ---- */
  $('#giftBtn').onclick = () => {
    $('#giftBox').classList.add('open'); $('#giftMsg').hidden = false;
    $('#giftBtn').hidden = true; burst(); setTimeout(burst, 700); setTimeout(burst, 1400);
  };

  /* ---- Nav, back-to-top ---- */
  const menu = $('#menu'), bg = $('#burger');
  bg.onclick = () => { const o = menu.classList.toggle('open'); bg.setAttribute('aria-expanded', o); };
  menu.onclick = e => { if (e.target.tagName === 'A') { menu.classList.remove('open'); bg.setAttribute('aria-expanded', false); } };
  $('#topBtn').onclick = () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  addEventListener('scroll', () => { $('#topBtn').hidden = scrollY < 600 || $('#site').hidden; }, { passive: true });

  /* ---- Custom cursor (sirf desktop) ---- */
  if (matchMedia('(hover:hover) and (pointer:fine)').matches && !reduce) {
    const c = $('#cursor'); document.body.classList.add('cur');
    addEventListener('mousemove', e => { c.style.transform = `translate(${e.clientX}px,${e.clientY}px)`; c.classList.toggle('big', !!e.target.closest('button,a,.polaroid,.card')); });
  }
})();
