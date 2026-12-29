/* 시안 전용: 실제 서비스로 아무것도 보내지 않는다. 원본 스크립트 뒤에 읽는다. */
{
  const say = text => {
    let t = document.getElementById('previewToast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'previewToast';
      t.setAttribute('role', 'status');
      t.style.cssText = 'position:fixed;left:50%;top:84px;transform:translateX(-50%);z-index:99;max-width:calc(100% - 32px);padding:12px 18px;border-radius:12px;background:#191b1e;color:#fff;font-size:14px;font-weight:600;text-align:center';
      document.body.append(t);
    }
    t.textContent = text;
    t.hidden = false;
    clearTimeout(say.timer);
    say.timer = setTimeout(() => { t.hidden = true; }, 2600);
  };
  document.addEventListener('submit', e => {
    if (e.defaultPrevented) return;
    e.preventDefault();
    say('디자인 시안이라 입력한 번호는 전송되지 않아요.');
  });
}
