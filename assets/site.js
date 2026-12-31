{
  const root = document.documentElement;
  root.classList.remove('js-off');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // header rule once the page scrolls
  const top = document.querySelector('.top');
  const onScroll = () => top && top.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // reveal on scroll
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  // looping clips: play only while visible, never under reduced motion, always pausable
  const loops = [...document.querySelectorAll('video.loop')];
  const setIcon = (btn, playing) => {
    if (!btn) return;
    btn.classList.toggle('paused', !playing);
    btn.setAttribute('aria-label', playing ? 'Pause the animation' : 'Play the animation');
  };
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (v.dataset.user === 'paused' || still) return;
    if (e.isIntersecting) { if (v.preload === 'none') v.preload = 'auto'; v.play().catch(() => {}); }
    else v.pause();
  }), { threshold: .25 });
  loops.forEach(v => {
    const btn = v.parentElement.querySelector('.toggle');
    v.addEventListener('play', () => setIcon(btn, true));
    v.addEventListener('pause', () => setIcon(btn, false));
    setIcon(btn, false);
    btn && btn.addEventListener('click', () => {
      if (v.paused) { v.dataset.user = ''; v.play().catch(() => {}); }
      else { v.dataset.user = 'paused'; v.pause(); }
    });
    vio.observe(v);
  });

  // film: poster button swaps to a real player with controls and captions
  document.querySelectorAll('.film').forEach(f => {
    const v = f.querySelector('video'), b = f.querySelector('.play');
    if (!v || !b) return;
    b.addEventListener('click', () => {
      v.controls = true; b.remove(); v.preload = 'auto';
      v.play().catch(() => {}); v.focus();
    });
  });

  // reels: native scroller with buttons and arrow keys
  document.querySelectorAll('.reel').forEach(reel => {
    const scope = reel.closest('section') || document;
    const step = dir => {
      const fig = reel.querySelector('figure');
      const w = fig ? fig.getBoundingClientRect().width + 16 : reel.clientWidth * .8;
      reel.scrollBy({ left: dir * w, behavior: still ? 'auto' : 'smooth' });
    };
    scope.querySelectorAll('[data-reel]').forEach(b => b.addEventListener('click', () => step(+b.dataset.reel)));
    reel.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
    });
  });

  // typed sample terminal
  document.querySelectorAll('pre[data-type]').forEach(pre => {
    if (still) return;
    const html = pre.innerHTML;
    const lines = html.split('\n');
    pre.innerHTML = '';
    const tio = new IntersectionObserver(es => {
      if (!es[0].isIntersecting) return;
      tio.disconnect();
      let i = 0;
      const next = () => {
        if (i >= lines.length) return;
        pre.innerHTML = lines.slice(0, ++i).join('\n');
        setTimeout(next, i === 1 ? 700 : 260);
      };
      next();
    }, { threshold: .5 });
    tio.observe(pre);
  });

}

document.querySelectorAll('.daylight').forEach(study=>{
  const buttons=study.querySelectorAll('button');
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    study.querySelectorAll('.meter').forEach((row,j)=>{
      const hours=[[0,4.3],[6,7.5]][i][j];
      row.querySelector('b').textContent=hours+' h';
      row.querySelector('i').style.setProperty('--daylight',hours/8*100+'%');
    });
  });
});
