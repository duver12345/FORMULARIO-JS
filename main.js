import {showModal, hideModal} from ',/modal.js';

document.addEventListener('DOMcontentLoaded', () => {
    const form = document.getElementById('survey-form');
    const closeBtn = document.getElementById('close-modal');
    

form.addEventListener('submit', (e) => {
    e.preventDefault();
    showModal();
});

closeBtn.addEventListener('click', hideModal);
});