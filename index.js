function hide_all() {
  let reaveal_tabs = document.querySelectorAll('.bottom-tab');

  for (let i = 0; i < reaveal_tabs.length; i++)
   reaveal_tabs[i].style.display = 'none';

  let buttons = document.querySelectorAll('.plus-button');
  for (let button of buttons)
   button.src = './assets/images/icon-plus.svg';
  
}

onClick = function() {
 const bottom_tab = this.nextElementSibling;
 const is_displayed = bottom_tab.style.display === 'block'
 hide_all()
 if (!is_displayed) {
  hide_all();
  bottom_tab.style.display = 'block';
  this.querySelector('img').src = './assets/images/icon-minus.svg';
 }
}

const top_tabs = document.querySelectorAll('.top-tab');

console.log(top_tabs);
for (let i = 0; i < top_tabs.length; i++){
 top_tabs[i].addEventListener('click', onClick);
}