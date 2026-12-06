const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('#mobile-menu');
const projectModals = document.querySelectorAll('.modal:not(.image-modal)');
const imageModal = document.querySelector('#image-modal');
const expandedImage = document.querySelector('#expanded-image');
let lastTrigger = null;
let openProjectModal = null;

function setMenu(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mobileMenu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}
function openModal(modal, trigger) {
  lastTrigger = trigger || document.activeElement;
  modal.hidden = false;
  document.body.classList.add('modal-open');
  modal.querySelector('button').focus();
}
function closeModal(modal) {
  modal.hidden = true;
  if (modal !== imageModal) openProjectModal = null;
  if ([...projectModals].every((m) => m.hidden) && imageModal.hidden) document.body.classList.remove('modal-open');
  lastTrigger?.focus();
}

menuToggle.addEventListener('click', () => setMenu(mobileMenu.hidden));
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.querySelectorAll('[data-project-card]').forEach((card) => {
  const openCardModal = () => {
    openProjectModal = document.getElementById(card.dataset.modalTarget);
    openModal(openProjectModal, card);
  };
  card.addEventListener('click', (event) => { if (!event.target.closest('a')) openCardModal(); });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); openCardModal(); }
  });
});
document.querySelectorAll('[data-close-modal]').forEach((button) => button.addEventListener('click', () => closeModal(button.closest('.modal'))));
document.querySelectorAll('[data-close-image]').forEach((button) => button.addEventListener('click', () => closeModal(imageModal)));
projectModals.forEach((modal) => modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(modal); }));
imageModal.addEventListener('click', (event) => { if (event.target === imageModal) closeModal(imageModal); });
document.querySelectorAll('.gallery-image').forEach((button) => button.addEventListener('click', () => {
  expandedImage.src = button.dataset.imageSrc;
  expandedImage.alt = button.dataset.imageAlt;
  openModal(imageModal, button);
}));
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (!imageModal.hidden) closeModal(imageModal);
  else if (openProjectModal && !openProjectModal.hidden) closeModal(openProjectModal);
  else if (!mobileMenu.hidden) setMenu(false);
});
document.querySelector('#current-year').textContent = new Date().getFullYear();
