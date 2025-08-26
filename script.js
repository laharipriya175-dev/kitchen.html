// Single-page like navigation for 10 screens using goToPage(n)
(function () {
  const pages = Array.from(document.querySelectorAll('.page'));
  let currentIndex = Math.max(0, pages.findIndex(p => p.classList.contains('active')));

  function showIndex(nextIndex) {
    if (nextIndex === currentIndex || nextIndex < 0 || nextIndex >= pages.length) return;
    const current = pages[currentIndex];
    const target = pages[nextIndex];
    if (!target) return;
    current.classList.remove('active');
    target.classList.add('active');
    currentIndex = nextIndex;
  }

  // Expose global goToPage(n)
  window.goToPage = function (n) {
    const idx = typeof n === 'number' ? n - 1 : parseInt(String(n), 10) - 1;
    if (Number.isNaN(idx)) return;
    showIndex(idx);
  };

  // Keyboard navigation (optional): Left/Right arrows
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      showIndex(Math.min(currentIndex + 1, pages.length - 1));
    } else if (e.key === 'ArrowLeft') {
      showIndex(Math.max(currentIndex - 1, 0));
    }
  });

  // Submission form handling with thank-you animation
  const form = document.getElementById('feedback-form');
  const thank = document.getElementById('thank-you');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = /** @type {HTMLInputElement} */(document.getElementById('name')).value.trim();
      const feedback = /** @type {HTMLTextAreaElement} */(document.getElementById('feedback')).value.trim();
      const ratingChecked = /** @type {HTMLInputElement|null} */(document.querySelector('input[name="rating"]:checked'));
      if (!name || !feedback || !ratingChecked) {
        alert('Please fill your name, feedback, and select a rating.');
        return;
      }

      // Simple UX response
      form.reset();
      if (thank) {
        thank.classList.add('show');
        // nudge animation by toggling
        setTimeout(() => thank.classList.remove('show'), 2400);
        setTimeout(() => thank.classList.add('show'), 10);
      }

      // Optionally navigate back to start after a short delay
      setTimeout(() => {
        window.goToPage(1);
      }, 2600);
    });
  }
})();


