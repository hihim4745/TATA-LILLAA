// Animation au défilement (ScrollReveal)
ScrollReveal().reveal('.hero-content', { delay: 200, origin: 'left', distance: '50px' });
ScrollReveal().reveal('.hero-image', { delay: 400, origin: 'right', distance: '50px' });
ScrollReveal().reveal('.gallery-item', { interval: 200, origin: 'bottom', distance: '50px' });

// Gestion de la Fenêtre Modale
const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");

function openModal(title, text) {
    modalTitle.innerText = title;
    modalText.innerText = text;
    modal.style.display = "flex";
}

function closeModal() {
    modal.style.display = "none";
}

// Fermer si clic en dehors
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
}

// Optionnel : Redirection vers Messenger avec le texte du message
document.querySelector('.fb-btn').addEventListener('click', function(e) {
    const text = document.getElementById('orderDesc').value;
    if(text.length > 5) {
        const url = "https://m.me/BonneSurpriise?text=" + encodeURIComponent("Bonjour, j'ai vu votre site. Voici ma commande : " + text);
        this.href = url;
    }
});