const shot=document.querySelector('#shot');
for(const button of document.querySelectorAll('#steps button')){
 button.onclick=()=>{
 document.querySelector('[aria-pressed=true]').setAttribute('aria-pressed','false');
 button.setAttribute('aria-pressed','true');
 shot.alt=button.textContent;
 document.querySelector('#full').href=shot.src='/'+button.dataset.img+'.jpg';
 };
}
