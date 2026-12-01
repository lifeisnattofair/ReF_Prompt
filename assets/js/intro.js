/* ReF_Prompt intro: "Reference → Prompt" on black, once per visit. The animation itself is CSS;
   this only removes the overlay when it ends and lets a click or key press skip it. */
(function () {
  'use strict';
  var intro = document.getElementById('intro');
  if (!intro) return;
  if (document.documentElement.classList.contains('intro-skip')) {
    intro.remove();
    return;
  }

  var done = false;
  var input = document.getElementById('ask-q');
  function finish() {
    if (done) return;
    done = true;
    try { sessionStorage.setItem('refIntroSeen', '1'); } catch (e) {}
    intro.remove();
    if (input) input.focus();
  }
  function skip() {
    if (done) return;
    intro.classList.add('intro-leave');
    setTimeout(finish, 350);
  }

  intro.addEventListener('animationend', function (ev) {
    // the ::before haze also reports here with target === intro, so match the fade-out by name
    if (ev.target === intro && ev.animationName === 'intro-out') finish();
  });
  intro.addEventListener('click', skip);
  document.addEventListener('keydown', skip, { once: true });
  // safety net in case animation events never fire (e.g. animations disabled)
  setTimeout(finish, 4000);
})();
