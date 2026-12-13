function setOrderChannels(whatsappLink, instagramLink, message, available = true) {
  const phone = businessContact.whatsapp;
  const username = businessContact.instagram.trim().replace(/^@/, "");
  whatsappLink.hidden = !available || !phone;
  instagramLink.hidden = !available || !username;
  if (phone) {
    whatsappLink.href = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
    whatsappLink.textContent = 'Continuar en WhatsApp';
  }
  if (username) {
    instagramLink.href = 'https://ig.me/m/' + username;
    instagramLink.textContent = 'Abrir chat de Instagram';
  }
}
