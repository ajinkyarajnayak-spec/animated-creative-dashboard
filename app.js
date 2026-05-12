/* app.js — View switching and interactivity */

function switchView(view) {
  const ceoView  = document.getElementById('ceo-view');
  const newView  = document.getElementById('new-view');
  const btnCeo   = document.getElementById('btn-ceo');
  const btnNew   = document.getElementById('btn-new');

  if (view === 'ceo') {
    ceoView.classList.add('active');
    newView.classList.remove('active');
    btnCeo.classList.add('active');
    btnNew.classList.remove('active');
  } else {
    newView.classList.add('active');
    ceoView.classList.remove('active');
    btnNew.classList.add('active');
    btnCeo.classList.remove('active');
  }

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* Keyboard support for toggle buttons */
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.vbtn').forEach(btn => {
    btn.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        btn.click();
      }
    });
  });
});
