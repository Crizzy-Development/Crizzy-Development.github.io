// The SousCard screenshot viewer. Without JavaScript the first screenshot stays put.
(function () {
  var SIZE = { android: [560, 996], ios: [560, 1217] };
  var NAME = { android: 'Android', ios: 'iOS' };
  var gallery = document.querySelector('.gallery');
  var img = gallery.querySelector('.phone img');
  var caption = gallery.querySelector('.caption');
  var dots = Array.prototype.slice.call(gallery.querySelectorAll('.dots button'));
  var platforms = Array.prototype.slice.call(gallery.querySelectorAll('[data-pick]'));
  var platform = 'android';
  var index = 0;

  function show() {
    var shot = dots[index].dataset;
    gallery.dataset.platform = platform;
    img.width = SIZE[platform][0];
    img.height = SIZE[platform][1];
    img.src = '/assets/apps/souscard/' + platform + '-' + shot.file + '.webp';
    img.alt = 'SousCard on ' + NAME[platform] + ': ' + shot.label;
    caption.textContent = shot.label;
    dots.forEach(function (dot, i) { dot.setAttribute('aria-current', i === index ? 'true' : 'false'); });
    platforms.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === platform ? 'true' : 'false'); });
  }

  dots.forEach(function (dot, i) { dot.addEventListener('click', function () { index = i; show(); }); });
  platforms.forEach(function (b) { b.addEventListener('click', function () { platform = b.dataset.pick; show(); }); });
  gallery.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { index = (index + Number(b.dataset.step) + dots.length) % dots.length; show(); });
  });
  gallery.querySelectorAll('[hidden]').forEach(function (el) { el.hidden = false; });
  show();
})();
