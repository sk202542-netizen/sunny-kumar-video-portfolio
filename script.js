const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('.main-nav');
const driveToast = document.querySelector('#drive-toast');

// Paste each service's shareable Google Drive folder URL here.
const DRIVE_PROJECT_LINKS = {
  podcastEditing: 'https://drive.google.com/drive/folders/1NoaZu8x6LxFO2ysfpkd3TWnQorqySb4-?usp=sharing',
  podcastReels: 'https://drive.google.com/drive/folders/1nSUqT6SPRS4EkRkoXUUxPk-8RER3Tjtj?usp=sharing',
  explainerVideos: 'https://drive.google.com/drive/folders/1OCZrNIEo_YlvjO3bRSJ6UKR_xsKBuPc8?usp=sharing',
  talkingHeadReels: 'https://drive.google.com/drive/folders/1zbAAEw0W6uTIaiSbagaRyj-0DalIHEQO?usp=sharing',
  aiVideoEditing: 'https://drive.google.com/drive/folders/1ZGpXV67JzRn02koahQSaLAqghrQE-OpK?usp=sharing',
};

let driveToastTimer;

document.querySelectorAll('[data-drive-project]').forEach((link) => {
  const driveUrl = DRIVE_PROJECT_LINKS[link.dataset.driveProject].trim();
  if (driveUrl) {
    link.href = driveUrl;
    return;
  }

  link.addEventListener('click', (event) => {
    event.preventDefault();
    driveToast.textContent = `The Google Drive link for ${link.dataset.driveLabel} has not been added yet.`;
    driveToast.classList.add('is-visible');
    window.clearTimeout(driveToastTimer);
    driveToastTimer = window.setTimeout(() => driveToast.classList.remove('is-visible'), 3200);
  });
});

menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  mainNav.classList.toggle('is-open', !isOpen);
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation');
    mainNav.classList.remove('is-open');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();
