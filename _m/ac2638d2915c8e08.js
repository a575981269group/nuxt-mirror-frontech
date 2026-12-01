
document.addEventListener('DOMContentLoaded', function () {
  function renderProgress() {
    const subEls = document.querySelectorAll(
      '#unit-4H6mOQj8CW .unit-list__subtitle'
    );

    if (subEls.length === 0) {
      setTimeout(renderProgress, 200);
      return;
    }

    subEls.forEach(el => {
      if (el.querySelector('.progress-underlay')) return;

      let text = el.innerText.trim();
      let match = text.match(/(\d+)%/);

      if (!match) return;

      // 原始百分比
      let percent = Number(match[1]);

      // 30% 作为 100% 满载
      let progress = Math.min((percent / 30) * 100, 100);

      const bar = document.createElement('span');
      bar.className = 'progress-underlay';

      bar.style.background = `
        linear-gradient(
          to right,
          #2563EB ${progress}%,
          rgba(18 44 83 / 50%) ${progress}%
        )
      `;

      el.prepend(bar);
    });
  }

  renderProgress();
});
