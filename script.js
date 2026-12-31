document.getElementById('year').textContent = new Date().getFullYear();

// Remplacer par le numéro WhatsApp Business complet, chiffres seulement, sans + ni espaces.
// Exemple de format : 447XXXXXXXXX (ne pas utiliser cet exemple comme vrai numéro).
const WHATSAPP_NUMBER = '212626533877';
const whatsappCta = document.getElementById('whatsappCta');
if (WHATSAPP_NUMBER) {
  whatsappCta.href = 'https://wa.me/' + WHATSAPP_NUMBER;
  whatsappCta.hidden = false;
}

document.getElementById('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const d = new FormData(this);
  const subject = encodeURIComponent('Demande de devis MTZ GLOBAL — ' + d.get('service'));
  const body = encodeURIComponent(
    'Nom : ' + d.get('name') + '\nE-mail : ' + d.get('email') +
    '\nService : ' + d.get('service') + '\n\nMessage :\n' + d.get('message')
  );
  window.location.href = 'mailto:tyssmanteza@gmail.com?subject=' + subject + '&body=' + body;
});
