document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");

  form.addEventListener("submit", function (e) {
    e.preventDefault(); // Empêche l'envoi classique

    // Récupération des données
    const name = form.querySelector('input[type="text"]').value;
    const email = form.querySelector('input[type="email"]').value;
    const message = form.querySelector('textarea').value;

    // Simple validation
    if (!name || !email || !message) {
      alert("Veuillez remplir tous les champs obligatoires.");
      return;
    }

    // Message de confirmation
    alert("Merci " + name + ", votre message a bien été envoyé !");
    
    // Réinitialiser le formulaire
    form.reset();
  });
});