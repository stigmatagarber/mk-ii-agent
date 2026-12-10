document.addEventListener('keydown', (event) => {
  const menu = document.querySelector('.burger[open]');
  if (event.key === 'Escape' && menu) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
