// Links reales de Cal.com
const CAL_LINKS = {
  'pelado':       'annalitvictor/pelado',
  'barba':        'annalitvictor/barba',
  'pelado-barba': 'annalitvictor/combo',
};

function openCal(service) {
  const calLink = CAL_LINKS[service];
  if (!calLink) return;

  // Abre directamente en una pestaña nueva como fallback seguro
  window.open('https://cal.com/' + calLink, '_blank');
}
