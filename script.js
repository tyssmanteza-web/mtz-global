const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

const WHATSAPP_NUMBER = '212626533877';
const whatsappCta = document.getElementById('whatsappCta');
const emailAddress = 'tyssmanteza@gmail.com';

function makeWhatsAppUrl(message) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}

if (whatsappCta && /^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
  whatsappCta.href = makeWhatsAppUrl('Bonjour MTZ GLOBAL CROWN, je souhaite obtenir des informations sur vos produits et services.');
  whatsappCta.hidden = false;
}

document.querySelectorAll('[data-interest]').forEach(function (link) {
  link.addEventListener('click', function () {
    const select = document.querySelector('#contactForm select[name="service"]');
    const interest = link.getAttribute('data-interest');
    if (select && interest) {
      const option = Array.from(select.options).find(function (item) {
        return item.text.toLowerCase().includes(interest.toLowerCase()) ||
          interest.toLowerCase().includes(item.text.toLowerCase());
      });
      if (option) select.value = option.value;
    }
  });
});

document.querySelectorAll('.filter-button').forEach(function (button) {
  button.addEventListener('click', function () {
    const filter = button.getAttribute('data-filter');
    document.querySelectorAll('.filter-button').forEach(function (item) {
      item.classList.toggle('active', item === button);
    });
    document.querySelectorAll('.product-card[data-category]').forEach(function (card) {
      card.hidden = filter !== 'all' && card.getAttribute('data-category') !== filter;
    });
  });
});

document.querySelectorAll('.order-link').forEach(function (link) {
  link.addEventListener('click', function () {
    const select = document.querySelector('#contactForm select[name="service"]');
    const product = link.getAttribute('data-product');
    if (select && product) {
      const option = Array.from(select.options).find(function (item) {
        return item.text === product;
      });
      if (option) select.value = option.value;
    }
  });
});

document.querySelectorAll('.copy-rib').forEach(function (button) {
  button.addEventListener('click', async function () {
    const rib = button.getAttribute('data-copy');
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(rib);
      button.textContent = 'RIB copié ✓';
    } catch (error) {
      button.textContent = rib;
    }
    window.setTimeout(function () { button.textContent = original; }, 2200);
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const data = new FormData(contactForm);
    const subject = encodeURIComponent('Commande / demande MTZ GLOBAL — ' + data.get('service'));
    const body = encodeURIComponent(
      'Nom : ' + data.get('name') +
      '\nE-mail : ' + data.get('email') +
      '\nProduit / service : ' + data.get('service') +
      '\nPaiement souhaité : ' + data.get('payment') +
      '\n\nMessage :\n' + data.get('message') +
      '\n\nEnvoyé depuis le site MTZ GLOBAL CROWN.'
    );
    const mailto = 'mailto:' + emailAddress + '?subject=' + subject + '&body=' + body;
    const note = document.getElementById('formNote');
    if (note) note.textContent = 'Votre application e-mail va s’ouvrir. Votre commande ne sera confirmée qu’après réponse de MTZ GLOBAL et vérification du paiement.';
    window.location.href = mailto;
    if (whatsappCta) {
      whatsappCta.href = makeWhatsAppUrl('Bonjour MTZ GLOBAL. Je suis ' + data.get('name') +
        '. Produit / service : ' + data.get('service') +
        '. Paiement souhaité : ' + data.get('payment') +
        '. E-mail : ' + data.get('email') +
        '. Message : ' + data.get('message'));
    }
  });
}