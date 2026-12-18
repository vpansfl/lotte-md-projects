// 나타나기 + 숫자 올라가기
const fmt = n => n.toLocaleString('ko-KR');
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('in');
  e.target.querySelectorAll('[data-n]').forEach(el => {
    const end = +el.dataset.n, t0 = performance.now(), d = 1100;
    const step = t => { const k = Math.min(1, (t - t0) / d); el.textContent = fmt(Math.round(end * (1 - Math.pow(1 - k, 3)))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  io.unobserve(e.target);
}), { threshold: .18 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));

// 뒤집기 카드: 터치 기기에서는 눌러서
document.querySelectorAll('.fl').forEach(c => c.addEventListener('click', () => c.classList.toggle('on')));

// 전후 비교
const ba = document.getElementById('ba');
if (ba) { const r = ba.querySelector('input'); const set = () => ba.style.setProperty('--x', r.value + '%'); r.addEventListener('input', set); set(); }

// 갤러리 크게 보기
const lb = document.getElementById('lbx'), lbi = lb.querySelector('img'), lbp = lb.querySelector('p');
let list = [], idx = 0;
const show = i => { idx = (i + list.length) % list.length; lbi.src = list[idx].src; lbp.textContent = list[idx].alt + '  (' + (idx + 1) + ' / ' + list.length + ')'; };
document.querySelectorAll('.gal').forEach(g => g.querySelectorAll('img').forEach((im, i) => im.addEventListener('click', () => { list = [...g.querySelectorAll('img')]; show(i); lb.hidden = false; })));
lb.querySelector('.x').onclick = () => lb.hidden = true;
lb.querySelector('.pv').onclick = e => { e.stopPropagation(); show(idx - 1); };
lb.querySelector('.nx').onclick = e => { e.stopPropagation(); show(idx + 1); };
lb.addEventListener('click', e => { if (e.target === lb) lb.hidden = true; });
document.addEventListener('keydown', e => { if (lb.hidden) return; if (e.key === 'Escape') lb.hidden = true; if (e.key === 'ArrowLeft') show(idx - 1); if (e.key === 'ArrowRight') show(idx + 1); });
