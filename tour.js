const decisions=['Pilot expansion','Premium access','EU rollout','Data migration','Partner access','Regional failover','Help center launch'];
const plans=[
  {checks:['Security review','Rollback drill'],ready:[2,3,4,5],note:'Neither check unlocks a review alone. Together they unlock four. Try “Security slips”.'},
  {checks:['Security delayed','Rollback drill'],ready:[],note:'The same four decisions need both checks. If security slips before work starts, choose Plan B.'},
  {checks:['Load test','Help center QA'],ready:[0,1,6],note:'Changing both checks recovers three reviews in the same two slots. Even if one reopens, at least one review stays ready.'}
];
const find=id=>document.getElementById(id);
function rehearse(index){
  const plan=plans[index];
  for(const button of document.querySelectorAll('.modes button'))button.setAttribute('aria-pressed',String(Number(button.dataset.mode)===index));
  find('demo').dataset.mode=index;
  find('score').textContent=plan.ready.length;
  find('gauge').setAttribute('stroke-dasharray',plan.ready.length+' 7');
  find('left').textContent=plan.checks[0];
  find('right').textContent=plan.checks[1];
  find('explain').textContent=plan.note;
  find('outcomes').replaceChildren(...decisions.map((title,i)=>{
    const chip=document.createElement('span'),ready=plan.ready.includes(i);
    chip.className=ready?'ready':'waiting';
    chip.textContent=(ready?'✓ ':'· ')+title;
    chip.setAttribute('aria-label',title+(ready?' ready':' waiting'));
    return chip;
  }));
}
for(const button of document.querySelectorAll('.modes button'))button.onclick=()=>rehearse(Number(button.dataset.mode));
rehearse(0);
for(const button of document.querySelectorAll('#steps button')){
  button.onclick=()=>{
    document.querySelector('#steps [aria-pressed=true]').setAttribute('aria-pressed','false');
    button.setAttribute('aria-pressed','true');
    find('shot').alt=button.textContent;
    find('full').href=find('shot').src='/'+button.dataset.img+'.jpg';
  };
}
