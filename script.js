
// === CONFIGURACIÓN ===
const CONFIG = {
  WHATSAPP_NUMBER: '59898847599',   // <-- REEMPLAZAR por tu número sin + ni 00
  LEADS_ENDPOINT: 'REEMPLAZAR_URL_APPS_SCRIPT' // <-- pega aquí tu Web App de Apps Script
};

// Utilidades simples
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// WhatsApp CTA dinámico desde el formulario
const form = document.getElementById('leadForm');
const waBtn = document.getElementById('waBtn');

// Reemplazá con tu número (sin + ni 00). Uruguay ejemplo: 5989XXXXXXX
const WHATSAPP_NUMBER = CONFIG.WHATSAPP_NUMBER;

function buildWaLink({nombre, email, telefono, plan}){
  const txt = `Hola, soy ${nombre}. Me interesa el plan "${plan}". Email: ${email}${telefono? ' | Tel: '+telefono: ''}. ¿Podemos agendar una demo?`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(txt)}`;
}

if (form && waBtn){
  form.additionals = { honeypot: '' };

  form.addEventListener('input', () => {
    const data = Object.fromEntries(new FormData(form).entries());
    waBtn.href = buildWaLink({
      nombre: data.nombre || '',
      email: data.email || '',
      telefono: data.telefono || '',
      plan: data.plan || 'Solo Software'
    });
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    // Validación mínima
    if(!data.nombre || !data.email){
      alert('Completá nombre y email.');
      return;
    }
    // 1) Enviar lead al Google Sheet (best-effort)
    const payload = {
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono || '',
      plan: data.plan || 'Solo Software',
      ts: new Date().toISOString()
    };
    try {
      if (CONFIG.LEADS_ENDPOINT && CONFIG.LEADS_ENDPOINT.startsWith('http')) {
        const resp = await fetch(CONFIG.LEADS_ENDPOINT, {
          method:'POST', headers:{'Content-Type':'application/json'},
          body: JSON.stringify(payload)
        });
        const ok = resp.ok;
        const msgEl = document.getElementById('sendStatus');
        if (msgEl) msgEl.textContent = ok ? '✅ Datos enviados. Abrimos WhatsApp…' : '⚠️ No se pudo guardar, abrimos WhatsApp igual.';
      }
    } catch(err){
      const msgEl = document.getElementById('sendStatus');
      if (msgEl) msgEl.textContent = '⚠️ No se pudo guardar (offline o endpoint sin configurar).';
    }

    // 2) Abrir WhatsApp con mensaje armado
    const link = buildWaLink({
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono,
      plan: data.plan
    });
    window.open(link, '_blank');
  });
}
