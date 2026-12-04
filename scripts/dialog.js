const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('#save-dialog');

saveButton.addEventListener('click', () => {
  saveDialog.showModal();
});

// Chromium blocks external SVG references when the page is opened as a file.
if (window.location.protocol === 'file:') {
  document.documentElement.classList.add('local-preview');
}
