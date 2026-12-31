const yearNode = document.getElementById('year');
if (yearNode) yearNode.textContent = new Date().getFullYear();

const WHATSAPP_NUMBER = '212626533877';
const whatsappCta = document.getElementById('whatsappCta');
const emailAddress = 'tyssmanteza@gmail.com';

function makeWhatsAppUrl(message) {
  return 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);
}
function makeOrderReference() {
  const date = new Date();
  const stamp = date.getFullYear().toString() +
    String(date.getMonth() + 1).padStart(2, '0') +
    String(date.getDate()).padStart(2, '0');
  const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
  return 'MTZ-' + stamp + '-' + suffix;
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
      item.setAttribute('aria-pressed', item === button ? 'true' : 'false');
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
      button.textContent = 'Copiez le numéro affiché';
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
    if (!data.get('consent')) return;

    const reference = makeOrderReference();
    const lang = document.documentElement.lang || 'fr';
    const labels = lang === 'ar'
      ? ['مرحباً MTZ GLOBAL CROWN.','رقم الطلب: ','الاسم: ','البريد الإلكتروني: ','المنتج / الخدمة: ','طريقة الدفع المفضلة: ','الرسالة: ','يرجى تأكيد التوفر والمدة وخطوات الدفع.']
      : lang === 'en'
        ? ['Hello MTZ GLOBAL CROWN.','Enquiry reference: ','Name: ','Email: ','Product / service: ','Preferred payment: ','Message: ','Please confirm availability, timing and payment steps.']
        : ['Bonjour MTZ GLOBAL CROWN.','Référence de demande : ','Nom : ','E-mail : ','Produit / service : ','Paiement souhaité : ','Message : ','Merci de confirmer la disponibilité, le délai et les étapes de paiement.'];
    const details = [
      labels[0],
      labels[1] + reference,
      labels[2] + data.get('name'),
      labels[3] + data.get('email'),
      labels[4] + data.get('service'),
      labels[5] + data.get('payment'),
      labels[6] + data.get('message'),
      labels[7]
    ].join('\\n');

    const mailSubject = encodeURIComponent((lang === 'ar' ? 'طلب ' : lang === 'en' ? 'Enquiry ' : 'Demande ') + reference + ' — MTZ GLOBAL CROWN');
    const mailBody = encodeURIComponent(details);
    const mailto = 'mailto:' + emailAddress + '?subject=' + mailSubject + '&body=' + mailBody;
    const fallback = document.getElementById('emailFallback');
    const note = document.getElementById('formNote');

    if (fallback) {
      fallback.href = mailto;
      fallback.hidden = false;
    }
    if (note) {
      note.textContent = 'Votre référence est ' + reference +
        '. WhatsApp va s’ouvrir avec votre demande préremplie : appuyez sur Envoyer pour nous la transmettre. ' +
        'Si WhatsApp ne fonctionne pas, utilisez le lien e-mail ci-dessous.';
    }

    if (whatsappCta) {
      whatsappCta.href = makeWhatsAppUrl(details);
    }
    const whatsappUrl = makeWhatsAppUrl(details);
    const opened = window.open(whatsappUrl, '_blank');
    if (opened) opened.opener = null;
    else window.location.href = mailto;
  });
}

document.querySelectorAll('.copy-site-link').forEach(function (button) {
  button.addEventListener('click', async function () {
    const value = button.getAttribute('data-copy');
    const original = button.textContent;
    try {
      await navigator.clipboard.writeText(value);
      button.textContent = 'Lien copié ✓';
    } catch (error) {
      button.textContent = value;
    }
    window.setTimeout(function () { button.textContent = original; }, 2500);
  });
});
