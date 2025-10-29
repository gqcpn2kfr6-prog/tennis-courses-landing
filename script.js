document.getElementById('contact-form')?.addEventListener('submit', async (e)=>{
  e.preventDefault();
  const form = e.target;
  const data = Object.fromEntries(new FormData(form).entries());
  const status = document.getElementById('form-status');
  status.textContent = 'Envoi en cours…';
  try{
    // Placeholder: remplacez par votre endpoint (EmailJS, Formspree, Getform…)
    await new Promise(r=>setTimeout(r,700));
    status.textContent = 'Merci ! Votre demande a été envoyée. Réponse sous 24h.';
    form.reset();
  }catch(err){
    status.textContent = 'Erreur lors de l\'envoi. Réessayez plus tard.';
  }
});
