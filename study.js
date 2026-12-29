'use strict';
(() => {
const tabs = document.querySelector('#switch');
const buttons = [...tabs.querySelectorAll('button')];
function select(btn) {
  for (const b of buttons) {
    b.setAttribute('aria-pressed', String(b === btn));
    document.getElementById(b.getAttribute('aria-controls')).hidden = b !== btn;
  }
}
for (const b of buttons) b.addEventListener('click', () => select(b));
tabs.hidden = false;
function route(){
  const current = buttons.find(b => '#' + b.getAttribute('aria-controls') === location.hash);
  if (current) {
    select(current);
    document.querySelector('#try').scrollIntoView();
  }
}
select(buttons[0]);
window.addEventListener('hashchange', route);
route();

})();
