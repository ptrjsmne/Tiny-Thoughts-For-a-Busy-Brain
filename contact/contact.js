const contactForm = document.querySelector(".contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    alert('Pesan terkirim! Terima kasih sudah menyapa.');
  });
}
