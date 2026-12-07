// Phone menu
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;
  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () {
    setOpen(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setOpen(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
})();

// Click a gallery photo to see it larger.
// The browser's dialog element keeps keyboard focus inside and closes on Escape.
(function () {
  var buttons = document.querySelectorAll('.masonry button');
  if (!buttons.length) return;
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Photo');
  box.innerHTML = '<button class="lightbox-close" aria-label="Close photo">&times;</button><img alt="">';
  document.body.appendChild(box);
  var big = box.querySelector('img');
  var closeBtn = box.querySelector('.lightbox-close');
  var opener = null;
  closeBtn.addEventListener('click', function () { box.close(); });
  box.addEventListener('click', function (e) { if (e.target === box) box.close(); });
  box.addEventListener('close', function () { if (opener) opener.focus(); });
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var img = b.querySelector('img');
      opener = b;
      big.src = img.src;
      big.alt = img.alt;
      box.setAttribute('aria-label', img.alt);
      if (box.showModal) { box.showModal(); closeBtn.focus(); } else { window.open(img.src); }
    });
  });
})();
