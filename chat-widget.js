// Chatbot gratis y sencillo (sin IA, sin servidor) para Milandingpage.net
// Se instala con: <script src="chat-widget.js" defer></script>
(function () {
  // ====== CONFIGURACIÓN (edita aquí) ======
  var WHATSAPP = '584128824494';
  var WA_TEXT = 'Hola, vengo de Milandingpage.net y quiero información para mi landing page.';
  var SALUDO = '¡Hola! Soy el asistente de Milandingpage.net. Elige una opción o escribe tu pregunta.';
  var BTN_BOTTOM = 96; // distancia del botón 💬 al borde inferior (px). Súbelo si queda pegado al botón de WhatsApp
  var BTN_IMAGE = ''; // nombre de tu imagen para el botón, por ejemplo 'logo.png'. Déjalo vacío para usar el símbolo de abajo
  var BTN_EMOJI = '?'; // símbolo o emoji que se usa si BTN_IMAGE está vacío (por ejemplo '?', '💬' o '🤖')
  var NO_ENTIENDO = 'No tengo esa información a la mano. Escríbenos por WhatsApp y te respondemos personalmente.';

  // Cada respuesta: label (botón), keywords (palabras que activan la respuesta), text, wa (muestra botón de WhatsApp)
  var FAQ = [
    {
      label: '¿Qué es una landing page?',
      keywords: ['landing', 'que es', 'qué es', 'pagina', 'página', 'sirve'],
      text: 'Una landing page es una página web enfocada en presentar tu negocio o servicio y lograr que tus clientes te contacten. Es sencilla, rápida de ver y va directo al grano.'
    },
    {
      label: '¿Cuánto cuesta?',
      keywords: ['precio', 'cuesta', 'costo', 'cuanto', 'cuánto', 'vale', 'tarifa', '$', 'dolar', 'dólar'],
      text: 'Nuestras landing pages cuestan desde 17$ cada una.',
      wa: true
    },
    {
      label: '¿Qué incluye?',
      keywords: ['incluye', 'incluido', 'trae', 'formulario', 'botones', 'telegram', 'whatsapp', 'correo'],
      text: 'Cada landing incluye botones a WhatsApp y/o Telegram, y un formulario de contacto: lo que escriban tus clientes te llega directo a tu correo personal.'
    },
    {
      label: '¿Necesito dominio y hosting?',
      keywords: ['dominio', 'hosting', 'alojamiento', 'alojar', 'servidor', 'comprar'],
      text: 'No. No tienes que comprar dominio ni hosting: tu página se aloja en nuestro portal.'
    },
    {
      label: '¿Cuánto tarda la entrega?',
      keywords: ['plazo', 'plazos', 'espera', 'entrega', 'entregan', 'tarda', 'tardan', 'demora', 'demoran', 'cuanto tarda', 'cuanto demora', 'dias', 'listo', 'lista', 'tiempo'],
      text: 'El tiempo de entrega de una landing page es de 3 días hábiles.'
    },
    {
      label: 'Formas de pago',
      keywords: ['pago', 'pagos', 'pagar', 'forma de pago', 'formas de pago', 'deposito', 'transferencia', 'bolivares', 'dolares', 'banesco', 'binance', 'paypal', 'pay pal', 'artm', 'bcv', 'cambio'],
      text: 'Estas son las formas de pago:\n• Depósito en bolívares al cambio del BCV del día.\n• Depósito en dólares en Banesco, Binance, PayPal o ARTM.',
      wa: true
    },
    {
      label: 'Quiero mi landing page',
      keywords: ['quiero', 'contratar', 'comprar', 'solicitar', 'cotizar', 'cotización', 'cotizacion', 'avanzar', 'empezar', 'pedir', 'hablar', 'asesor', 'persona', 'contacto', 'contactar'],
      text: '¡Excelente! Para avanzar, escríbenos por WhatsApp y te atendemos personalmente.',
      wa: true
    }
  ];
  // ========================================

  var css = '' +
  '#mlp-btn{position:fixed;right:20px;bottom:' + BTN_BOTTOM + 'px;z-index:99999;width:60px;height:60px;border-radius:50%;border:0;background:#3b1d08;color:#fff;font-size:34px;font-weight:700;line-height:1;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,.3)}' +
  '#mlp-btn{padding:0;overflow:hidden}#mlp-btn img{width:100%;height:100%;object-fit:cover;display:block}' +
  '#mlp-btn:focus-visible,#mlp-send:focus-visible,.mlp-q:focus-visible{outline:3px solid #3b1d08;outline-offset:2px}' +
  '#mlp-box{position:fixed;right:20px;bottom:' + (BTN_BOTTOM + 72) + 'px;z-index:99999;width:340px;max-width:calc(100vw - 24px);height:480px;max-height:calc(100vh - ' + (BTN_BOTTOM + 100) + 'px);background:#fff;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.35);display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,Roboto,sans-serif}' +
  '#mlp-box.open{display:flex}' +
  '#mlp-head{background:#3b1d08;color:#fff;padding:14px 16px;font-weight:600;font-size:15px}' +
  '#mlp-msgs{flex:1;overflow-y:auto;padding:12px;background:#fdf6ef;display:flex;flex-direction:column;gap:8px}' +
  '.mlp-m{max-width:85%;padding:9px 12px;border-radius:12px;font-size:14px;line-height:1.4;white-space:pre-wrap;word-wrap:break-word}' +
  '.mlp-bot{background:#fff;color:#2b1a0f;align-self:flex-start;border:1px solid #f0dcc8}' +
  '.mlp-user{background:#e86903;color:#fff;align-self:flex-end}' +
  '.mlp-wa{display:inline-block;margin-top:8px;background:#25d366;color:#0b3d1d;text-decoration:none;font-weight:700;padding:8px 14px;border-radius:20px;font-size:14px}' +
  '#mlp-quick{display:flex;flex-wrap:wrap;gap:6px;padding:8px 10px;background:#fdf6ef;border-top:1px solid #f0dcc8}' +
  '.mlp-q{border:1px solid #e86903;background:#fff;color:#a84a00;border-radius:16px;padding:6px 10px;font-size:12.5px;cursor:pointer}' +
  '.mlp-q:hover{background:#e86903;color:#fff}' +
  '#mlp-form{display:flex;gap:6px;padding:10px;border-top:1px solid #f0dcc8;background:#fff}' +
  '#mlp-input{flex:1;border:1px solid #d9c3ac;border-radius:20px;padding:9px 14px;font-size:14px;outline:none}' +
  '#mlp-input:focus{border-color:#e86903}' +
  '#mlp-send{border:0;background:#e86903;color:#fff;border-radius:20px;padding:0 16px;font-weight:600;cursor:pointer}';
  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var btn = document.createElement('button');
  btn.id = 'mlp-btn';
  btn.setAttribute('aria-label', 'Abrir chat');
  if (BTN_IMAGE) {
    var img = document.createElement('img');
    img.src = BTN_IMAGE;
    img.alt = '';
    img.onerror = function () { img.remove(); btn.textContent = BTN_EMOJI; };
    btn.appendChild(img);
  } else {
    btn.textContent = BTN_EMOJI;
  }

  var box = document.createElement('div');
  box.id = 'mlp-box';
  box.innerHTML =
    '<div id="mlp-head">Asistente de Milandingpage.net</div>' +
    '<div id="mlp-msgs" aria-live="polite"></div>' +
    '<div id="mlp-quick"></div>' +
    '<form id="mlp-form"><input id="mlp-input" type="text" placeholder="Escribe tu pregunta..." autocomplete="off" maxlength="200">' +
    '<button id="mlp-send" type="submit">Enviar</button></form>';
  document.body.appendChild(box);
  document.body.appendChild(btn);

  var msgs = box.querySelector('#mlp-msgs');
  var quick = box.querySelector('#mlp-quick');
  var form = box.querySelector('#mlp-form');
  var input = box.querySelector('#mlp-input');

  function addMsg(text, who, withWhatsApp) {
    var d = document.createElement('div');
    d.className = 'mlp-m ' + (who === 'user' ? 'mlp-user' : 'mlp-bot');
    d.textContent = text;
    if (withWhatsApp) {
      d.appendChild(document.createElement('br'));
      var a = document.createElement('a');
      a.className = 'mlp-wa';
      a.target = '_blank';
      a.rel = 'noopener';
      a.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(WA_TEXT);
      a.textContent = 'Continuar por WhatsApp';
      d.appendChild(a);
    }
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function normalize(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function findAnswer(text) {
    var t = normalize(text);
    var best = null, bestScore = 0;
    FAQ.forEach(function (item) {
      var score = 0;
      var seen = {};
      item.keywords.forEach(function (k) {
        var nk = normalize(k);
        if (!seen[nk] && t.indexOf(nk) !== -1) score++;
        seen[nk] = true;
      });
      if (score > bestScore) { best = item; bestScore = score; }
    });
    return best;
  }

  function answer(item) {
    if (item) addMsg(item.text, 'bot', item.wa);
    else addMsg(NO_ENTIENDO, 'bot', true);
  }

  FAQ.forEach(function (item) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'mlp-q';
    b.textContent = item.label;
    b.addEventListener('click', function () {
      addMsg(item.label, 'user');
      answer(item);
    });
    quick.appendChild(b);
  });

  addMsg(SALUDO, 'bot');

  btn.addEventListener('click', function () {
    box.classList.toggle('open');
    if (box.classList.contains('open')) input.focus();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    addMsg(text, 'user');
    answer(findAnswer(text));
  });
})();
