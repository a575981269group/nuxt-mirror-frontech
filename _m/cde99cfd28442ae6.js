
document.addEventListener('DOMContentLoaded',function(){
  function renderProgress(){
    const subEls = document.querySelectorAll('#unit-uQOblH6c94 .unit-list__subtitle');
    if(subEls.length === 0){
      setTimeout(renderProgress,200);
      return;
    }
    subEls.forEach(el=>{
      //é²æ­¢éå¤åå»ºè¿åº¦æ¡
      if(el.querySelector('.progress-underlay')) return;

      let text = el.innerText.trim();
      let match = text.match(/(\d+)%/);
      if(!match) return;
      let percent = Number(match[1]);

      //åå»ºåºå±è¿åº¦æ¡
      const bar = document.createElement('span');
      bar.className = 'progress-underlay';
      bar.style.background = `linear-gradient(to right, #2563EB ${percent}%, rgb(154 195 255) ${percent}%)`;
      el.prepend(bar);
    })
  }
  renderProgress();
})
