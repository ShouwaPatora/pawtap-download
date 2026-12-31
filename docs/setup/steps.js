'use strict';
(() => {
  const steps = Array.from(document.querySelectorAll('article section'));
  const count = document.querySelector('#count');
  const phase = document.querySelector('#phase');
  const progress = document.querySelector('progress');
  const key = 'pawtap.setup.v1';
  const total = steps.length - 1;
  const valid = s => /^[1-8]$/.test(s);
  const label = ['準備工具','準備工具','本機連線','安裝工具','手機設定','手機設定','安裝鍵盤','啟用鍵盤'];
  let saved;
  try { saved = localStorage.getItem(key); } catch {}
  const initial = !location.hash && valid(saved) ? saved : '1';
  function render(first) {
    const hash = location.hash.slice(1);
    const done = hash === 'done';
    const step = done ? total + 1 : Number(valid(hash) ? hash : first ? initial : 1);
    steps.forEach((el,i) => { el.hidden = i !== step - 1; });
    const active = steps[step - 1];
    const title = active.querySelector('h1,h2');
    document.title = title.textContent + ' · PawTap';
    count.textContent = done ? '已完成' : '第 ' + step + ' 步，共 ' + total + ' 步';
    phase.textContent = done ? '每週續簽' : label[step - 1];
    progress.value = Math.min(total,step);
    if (!done && !valid(hash)) history.replaceState(null,'','#' + step);
    try {
      if (done) localStorage.removeItem(key);
      else localStorage.setItem(key, String(step));
    } catch {}
    if (!first) {
      title.tabIndex = -1;
      title.focus({preventScroll:true});
      window.scrollTo(0,0);
    }
    document.querySelector('#copy').textContent = '複製目前步驟的連結';
    document.querySelector('#link').hidden = true;
  }
  document.querySelector('#copyarea').hidden = !/Line\/|FBAN|FBAV|Instagram|MicroMessenger/i.test(navigator.userAgent);
  document.querySelector('#copy').addEventListener('click', async event => {
    const button = event.currentTarget;
    const url = location.href.split('#')[0].split('?')[0] + location.hash;
    try {
      await navigator.clipboard.writeText(url);
      button.textContent = '已複製，請貼到 Safari';
    } catch {
      const link = document.querySelector('#link');
      link.textContent = url;
      link.hidden = false;
      button.textContent = '請長按複製下方連結';
    }
  });
  for (const link of document.querySelectorAll('a.btn')) {
    link.addEventListener('click', () => link.closest('section').classList.add('visited'));
  }
  window.addEventListener('hashchange', () => render(false));
  render(true);
})();
