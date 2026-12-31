function choices(selector, show) {
  const buttons = document.querySelectorAll(selector+' .steps button');
  buttons.forEach((button,index)=>button.onclick=()=>{
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
    show(index);
  });
}
choices('.meeting',index=>{
  document.querySelector('#record').textContent=[
    'Keep the current flow for this release. The transcript confirms the team agreed.',
    'Test a shorter form next week. This is still a suggestion, so it stays out of the decision log.',
    'Ask the team who could run the test. The agent can draft the question. Assigning an owner requires review.'
  ][index];
  document.querySelectorAll('.paper mark').forEach((el,i)=>el.classList.toggle('active',i===Math.min(1,index)));
});
document.querySelector('.paper mark').classList.add('active');
