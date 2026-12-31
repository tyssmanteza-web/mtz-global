const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

// Numéro WhatsApp temporaire communiqué pour le site. À remplacer après validation du numéro professionnel.
const WHATSAPP_NUMBER = '212626533877';
const whatsappCta = document.getElementById('whatsappCta');
const emailAddress = 'tyssmanteza@gmail.com';

function makeWhatsAppUrl(message) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}

if (whatsappCta && /^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
  whatsappCta.href = makeWhatsAppUrl('Bonjour MTZ GLOBAL, je souhaite obtenir des informations sur vos services.');
  whatsappCta.hidden = false;
}

document.querySelectorAll('[data-interest]').forEach(function (link) {
  link.addEventListener('click', function () {
    const select = document.querySelector('#contactForm select[name="service"]');
    const interest = link.getAttribute('data-interest');
    if (select && interest) {
      const matching = Array.from(select.options).find(function (option) {
        return interest.toLowerCase().includes(option.text.toLowerCase()) ||
          option.text.toLowerCase().includes(interest.toLowerCase());
      });
      if (matching) select.value = matching.value;
      else if (interest.toLowerCase().includes('immobilier')) select.value = 'Projet immobilier à Marrakech';
      else if (interest.toLowerCase().includes('site')) select.value = 'Création de site ou boutique web';
      else if (interest.toLowerCase().includes('marketing')) select.value = 'Marketing et visibilité';
      else if (interest.toLowerCase().includes('prospection')) select.value = 'Prospection et acquisition clients';
      else if (interest.toLowerCase().includes('sourcing')) select.value = 'Recherche de produits / sourcing';
      else if (interest.toLowerCase().includes('numérique')) select.value = 'Produit numérique';
    }
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const subject = encodeURIComponent('Nouvelle demande MTZ GLOBAL — ' + data.get('service'));
    const body = encodeURIComponent(
      'Nom : ' + data.get('name') +
      '\nE-mail : ' + data.get('email') +
      '\nProjet : ' + data.get('service') +
      '\nBudget indicatif : ' + data.get('budget') +
      '\n\nMessage :\n' + data.get('message') +
      '\n\nEnvoyé depuis le site MTZ GLOBAL.'
    );
    const mailto = 'mailto:' + emailAddress + '?subject=' + subject + '&body=' + body;
    const whatsappMessage = 'Bonjour MTZ GLOBAL, je suis ' + data.get('name') +
      '. Mon projet : ' + data.get('service') +
      '. Budget : ' + data.get('budget') +
      '. Mon e-mail : ' + data.get('email') +
      '. Message : ' + data.get('message');
    const note = document.getElementById('formNote');
    if (note) note.textContent = 'Votre application e-mail va s’ouvrir. Si elle ne s’ouvre pas, contactez-nous directement par WhatsApp.';
    window.location.href = mailto;
    // Le lien WhatsApp reste disponible en secours ; aucune donnée de formulaire n'est envoyée à un serveur.
    if (whatsappCta) whatsappCta.href = makeWhatsAppUrl(whatsappMessage);
  });
}