document.querySelectorAll('[data-tabs]').forEach(box=>{
  const buttons=box.querySelectorAll('.steps button'),panels=box.querySelectorAll('.panel');
  buttons.forEach((button,i)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    panels.forEach((panel,j)=>panel.toggleAttribute('data-later',i!==j));
  });
});
