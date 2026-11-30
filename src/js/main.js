import '../css/style.css';
import './contact-form.js';

document.querySelector('#current-year').textContent = new Date().getFullYear();

const galleryImages = [...document.querySelectorAll('#gallery .gallery-image img')];
const imageViewer = document.querySelector('.image-viewer');
const viewerPhoto = imageViewer.querySelector('.image-viewer-photo');
const viewerCaption = imageViewer.querySelector('.image-viewer-caption');
let activeImageIndex = 0;

function showGalleryImage(index) {
  activeImageIndex = (index + galleryImages.length) % galleryImages.length;
  const image = galleryImages[activeImageIndex];
  const card = image.closest('.gallery-card');

  viewerPhoto.src = image.currentSrc || image.src;
  viewerPhoto.alt = image.alt;
  viewerCaption.textContent = card.querySelector('.gallery-card-content h3').textContent;
}

function openImageViewer(index) {
  showGalleryImage(index);
  imageViewer.showModal();
}

galleryImages.forEach((image, index) => {
  image.tabIndex = 0;
  image.setAttribute('role', 'button');
  image.setAttribute('aria-label', `Open image: ${image.alt}`);
  image.addEventListener('click', () => openImageViewer(index));
  image.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openImageViewer(index);
    }
  });
});

imageViewer.querySelector('.image-viewer-close').addEventListener('click', () => {
  imageViewer.close();
});
imageViewer.querySelector('.image-viewer-previous').addEventListener('click', () => {
  showGalleryImage(activeImageIndex - 1);
});
imageViewer.querySelector('.image-viewer-next').addEventListener('click', () => {
  showGalleryImage(activeImageIndex + 1);
});
imageViewer.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    showGalleryImage(activeImageIndex - 1);
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    showGalleryImage(activeImageIndex + 1);
  }
});
imageViewer.addEventListener('click', (event) => {
  if (event.target === imageViewer) imageViewer.close();
});
