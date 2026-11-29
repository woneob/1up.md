// 데모 탭 공용 동작([data-demo-tablist])
// - 클릭·Enter·Space 로 선택, ←·→ 로 이동과 동시에 선택(WAI-ARIA 탭 패턴 자동 활성화)
// - 선택 상태는 aria-selected 하나로 관리 → 스타일도 이 속성에 연결
function bind(list) {
  if (list.dataset.bound) return; // ClientRouter 재실행 대비 중복 바인딩 방지
  list.dataset.bound = '1';

  const tabs = [...list.querySelectorAll('[role="tab"]')];
  const select = (tab) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    }
  };

  list.addEventListener('click', (event) => {
    const tab = event.target.closest('[role="tab"]');
    if (tab) select(tab);
  });
  list.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    const index = tabs.indexOf(document.activeElement);
    if (!step || index < 0) return;
    event.preventDefault();
    const next = tabs[(index + step + tabs.length) % tabs.length];
    select(next);
    next.focus();
  });
}

function init() {
  for (const list of document.querySelectorAll('[data-demo-tablist]')) bind(list);
}

// ClientRouter(운영)는 astro:page-load 로 매 네비게이션 재실행, dev 는 1회
if (import.meta.env.PROD) {
  document.addEventListener('astro:page-load', init);
} else if (document.readyState !== 'loading') {
  init();
} else {
  document.addEventListener('DOMContentLoaded', init);
}
