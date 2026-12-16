// A real enquiry through the existing contact channels, not a fictional booking system.
const contactDialog = document.getElementById('training-contact-dialog');
if (contactDialog && typeof contactDialog.showModal === 'function') {
  const title = document.getElementById('training-contact-title');
  const mail = document.getElementById('training-contact-email');
  const subjects = {
    training: 'Prihlásenie na tréning',
    group: 'Prihlásenie dieťaťa na skupinový tréning',
    individual: 'Rezervácia individuálneho tréningu'
  };
  let previousTrigger = null;
  document.querySelectorAll('[data-interest]').forEach((trigger) => {
    trigger.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const subject = subjects[trigger.dataset.interest] || subjects.training;
      title.textContent = subject;
      mail.href = 'mailto:michal.pudela@gmail.com?subject=' + encodeURIComponent('PLAYINMOVE – ' + subject);
      previousTrigger = trigger;
      if (!contactDialog.open) contactDialog.showModal();
    });
  });
  contactDialog.addEventListener('click', (event) => {
    if (event.target === contactDialog) contactDialog.close();
  });
  contactDialog.addEventListener('close', () => previousTrigger?.focus());
}
