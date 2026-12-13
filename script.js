
const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = form.querySelector('input[type="text"]').value;

    document.getElementById("message").textContent =
        `Շնորհակալություն, ${name}։ Հաղորդագրության ձևը լրացված է։`;

    form.reset();
});
