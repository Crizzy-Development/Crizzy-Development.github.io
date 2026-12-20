// The screenshot viewer on the SousCard page: an Android/iOS switch, previous and
// next buttons, and a dot for each screenshot.
//
// The list of screenshots is at the top of apps/souscard/index.html. Each one needs
// two images in assets/apps/souscard/: android-<file>.webp and ios-<file>.webp.
// Without JavaScript, the page simply shows the first screenshot.

const IMAGE_FOLDER = '/assets/apps/souscard/';
const PLATFORMS = {
  android: { name: 'Android', imageWidth: 560, imageHeight: 996 },
  ios: { name: 'iOS', imageWidth: 560, imageHeight: 1217 },
};

const gallery = document.querySelector('.screenshot-gallery');
const image = gallery.querySelector('.phone-frame img');
const caption = gallery.querySelector('.screenshot-caption');
const dots = [...gallery.querySelectorAll('.screenshot-dots button')];
const platformButtons = [...gallery.querySelectorAll('[data-platform-choice]')];
const stepButtons = [...gallery.querySelectorAll('[data-step]')];

let currentPlatform = 'android';
let currentIndex = 0;

function showScreenshot() {
  const platform = PLATFORMS[currentPlatform];
  const { file, label } = dots[currentIndex].dataset;

  gallery.dataset.platform = currentPlatform;
  image.width = platform.imageWidth;
  image.height = platform.imageHeight;
  image.src = `${IMAGE_FOLDER}${currentPlatform}-${file}.webp`;
  image.alt = `SousCard on ${platform.name}: ${label}`;
  caption.textContent = label;

  dots.forEach((dot, index) => {
    dot.setAttribute('aria-current', String(index === currentIndex));
  });
  platformButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.platformChoice === currentPlatform));
  });
}

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    currentIndex = index;
    showScreenshot();
  });
});

platformButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentPlatform = button.dataset.platformChoice;
    showScreenshot();
  });
});

stepButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const step = Number(button.dataset.step); // -1 for previous, 1 for next
    currentIndex = (currentIndex + step + dots.length) % dots.length; // wraps around
    showScreenshot();
  });
});

// The controls are hidden in the HTML because they only work with JavaScript.
gallery.querySelectorAll('[hidden]').forEach((control) => {
  control.hidden = false;
});
showScreenshot();
