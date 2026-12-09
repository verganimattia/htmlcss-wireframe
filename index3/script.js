const modal = document.getElementById("contact-modal");
const closeModalBtn = document.getElementById("close-modal");
const recipientText = document.getElementById("modal-recipient");
const contactForm = document.getElementById("contact-form");
const formFeedback = document.getElementById("form-feedback");
const contactButtons = document.querySelectorAll(".btn-contact");

let currentRecipient = "";

function openModal(name, role) {
    currentRecipient = name;
    recipientText.textContent = `Destinatario: ${name} (${role})`;
    formFeedback.hidden = true;
    contactForm.reset();
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.getElementById("sender-name").focus();
}

function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
}

contactButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const name = button.dataset.name;
        const role = button.dataset.role;
        openModal(name, role);
    });
});

closeModalBtn.addEventListener("click", closeModal);

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeModal();
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
    }
});

contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const senderName = document.getElementById("sender-name").value.trim();
    formFeedback.textContent = `Grazie ${senderName}! Il tuo messaggio per ${currentRecipient} è stato inviato.`;
    formFeedback.hidden = false;
    contactForm.reset();
});
