const certificateTrigger = document.getElementById('certificate-trigger');
const certificateDialog = document.getElementById('certificate-dialog');
if (certificateTrigger && certificateDialog && typeof certificateDialog.showModal === 'function') {
  certificateTrigger.addEventListener('click', (event) => {
    // Preserve native link behavior for opening the original image in a new tab.
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!certificateDialog.open) certificateDialog.showModal();
  });
  certificateDialog.addEventListener('click', (event) => {
    if (event.target === certificateDialog) certificateDialog.close();
  });
  certificateDialog.addEventListener('close', () => certificateTrigger.focus());
}
