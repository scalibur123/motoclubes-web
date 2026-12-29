/* tiendas.js · MOTOCLUBes · ENLACES-TIENDA-1 (25-dic-2026, Mario: «que les lleve directamente a la tienda… prepáralo ya»)
   EL INTERRUPTOR DE TODA LA WEB. Con los dos en '' la web se queda como estaba (pruebas y «Avísame»).
     · Al verse en la App Store:  IOS = 'https://apps.apple.com/app/id6787118042'  (ID de Apple, captura de Mario del 25-dic)
     · Al verse en Google Play:   ANDROID = 'https://play.google.com/store/apps/details?id=es.motoclubes.app'
   Con solo IOS puesto: los iPhone van a la App Store y los Android siguen apuntándose a la prueba. Va en el <head>, sin defer. */
(function () {
  var IOS = 'https://apps.apple.com/app/id6787118042'; // ENCENDIDO el 26-dic-2026, 00:1x (Mario 00:11: «ya sale»)
  var ANDROID = 'https://play.google.com/store/apps/details?id=es.motoclubes.app'; // ENCENDIDO el 29-dic-2026 (ya se ve en Google Play sin sesión)

  // Solo para probar en el ordenador de casa (nunca en motoclubes.es): ?tiendas=no | ?tiendas=ios | ?tiendas=dos
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) {
    var m = /[?&]tiendas=(no|ios|dos)/.exec(location.search);
    if (m && m[1] === 'no') { IOS = ''; ANDROID = ''; }
    else if (m) { IOS = 'https://apps.apple.com/app/id6787118042'; ANDROID = m[1] === 'dos' ? 'https://play.google.com/store/apps/details?id=es.motoclubes.app' : ''; }
  }
  if (!/^https:\/\/apps\.apple\.com\/([a-z]{2}\/)?app\/([^\/?#]+\/)?id\d+$/.test(IOS)) IOS = '';
  if (!/^https:\/\/play\.google\.com\/store\/apps\/details\?id=[\w.]+$/.test(ANDROID)) ANDROID = '';

  var ua = navigator.userAgent || '';
  var movil = /Android/i.test(ua) ? 'android' : (/iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && (navigator.maxTouchPoints || 0) > 1)) ? 'ios' : '';
  var T = window.MC_TIENDAS = { ios: IOS, android: ANDROID, movil: movil, mia: movil === 'ios' ? IOS : movil === 'android' ? ANDROID : '' };
  if (!IOS && !ANDROID) return;

  var L = {
    es: { baja: 'Descárgala', beta: 'Ya está en App Store. En Android llega muy pronto: apúntate y pruébala ya.', beta2: 'Ya está en App Store y Google Play.',
      faq: 'En iPhone, ya: está en App Store. A Google Play llega muy pronto; mientras tanto, si llevas Android, apúntate en esta misma web y te mandamos la invitación.', faq2: 'Ya: está en App Store y en Google Play.',
      h2: 'Ya está en App Store', h22: 'Ya está en las dos tiendas', ent: 'Descárgala en tu iPhone. En Android, muy pronto en Google Play.', ent2: 'Descárgala y sal a rodar.', en: 'Descárgala en',
      form: '¿Tienes Android?', formt: 'Déjanos tu correo y te avisamos el día que salga en Google Play.' },
    ca: { baja: 'Descarrega-la', beta: 'Ja és a l’App Store. A Android arriba molt aviat: apunta-t’hi i prova-la ja.', beta2: 'Ja és a l’App Store i a Google Play.',
      faq: 'A l’iPhone, ja: és a l’App Store. A Google Play arriba molt aviat; mentrestant, si portes Android, apunta’t en aquesta mateixa web i t’enviem la invitació.', faq2: 'Ja: és a l’App Store i a Google Play.',
      h2: 'Ja és a l’App Store', h22: 'Ja és a les dues botigues', ent: 'Descarrega-la a l’iPhone. A Android, molt aviat a Google Play.', ent2: 'Descarrega-la i surt a rodar.', en: 'Descarrega-la a',
      form: 'Tens Android?', formt: 'Deixa’ns el teu correu i t’avisarem el dia que surti a Google Play.' },
    en: { baja: 'Download it', beta: 'Now on the App Store. Android is coming very soon: sign up and try it now.', beta2: 'Now on the App Store and Google Play.',
      faq: 'On iPhone, right now: it’s on the App Store. It’s coming to Google Play very soon; meanwhile, if you have Android, sign up on this website and we’ll send you the invitation.', faq2: 'Right now: it’s on the App Store and Google Play.',
      h2: 'Now on the App Store', h22: 'Now on both stores', ent: 'Download it on your iPhone. On Android, very soon on Google Play.', ent2: 'Download it and go for a ride.', en: 'Download on',
      form: 'On Android?', formt: 'Leave your email and we’ll let you know the day it’s out on Google Play.' },
    fr: { baja: 'Téléchargez-la', beta: 'Déjà sur l’App Store. Sur Android, c’est pour très bientôt : inscrivez-vous et essayez-la.', beta2: 'Déjà sur l’App Store et Google Play.',
      faq: 'Sur iPhone, dès maintenant : elle est sur l’App Store. Elle arrive très bientôt sur Google Play ; en attendant, si vous avez Android, inscrivez-vous sur ce site et nous vous envoyons l’invitation.', faq2: 'Dès maintenant : elle est sur l’App Store et Google Play.',
      h2: 'Déjà sur l’App Store', h22: 'Déjà sur les deux stores', ent: 'Téléchargez-la sur votre iPhone. Sur Android, très bientôt sur Google Play.', ent2: 'Téléchargez-la et partez rouler.', en: 'Télécharger sur',
      form: 'Vous avez Android ?', formt: 'Laissez-nous votre e-mail et nous vous prévenons le jour de sa sortie sur Google Play.' },
    pt: { baja: 'Descarrega-a', beta: 'Já está na App Store. No Android chega muito em breve: inscreve-te e experimenta-a já.', beta2: 'Já está na App Store e no Google Play.',
      faq: 'No iPhone, já: está na App Store. Chega muito em breve ao Google Play; entretanto, se tens Android, inscreve-te neste site e enviamos-te o convite.', faq2: 'Já: está na App Store e no Google Play.',
      h2: 'Já está na App Store', h22: 'Já está nas duas lojas', ent: 'Descarrega-a no teu iPhone. No Android, muito em breve no Google Play.', ent2: 'Descarrega-a e faz-te à estrada.', en: 'Descarrega na',
      form: 'Tens Android?', formt: 'Deixa-nos o teu e-mail e avisamos-te no dia em que sair no Google Play.' },
    it: { baja: 'Scaricala', beta: 'È già su App Store. Su Android arriva prestissimo: iscriviti e provala subito.', beta2: 'È già su App Store e Google Play.',
      faq: 'Su iPhone, subito: è su App Store. Su Google Play arriva prestissimo; intanto, se hai Android, iscriviti su questo sito e ti mandiamo l’invito.', faq2: 'Subito: è su App Store e Google Play.',
      h2: 'È già su App Store', h22: 'È già nei due store', ent: 'Scaricala sul tuo iPhone. Su Android, prestissimo su Google Play.', ent2: 'Scaricala e mettiti in strada.', en: 'Scarica su',
      form: 'Hai Android?', formt: 'Lasciaci la tua email e ti avvisiamo il giorno in cui esce su Google Play.' }
  };
  var dos = !!(IOS && ANDROID);
  // La respuesta de «¿Cuándo la puedo descargar?», igual que está escrita en cada página (se cambia también en lo que lee Google).
  var VIEJAS = [
    'Está terminando su fase de pruebas en carretera con riders reales. En cuanto esté publicada en App Store y en Google Play, los dos enlaces aparecerán en esta misma página.',
    'Está terminando su fase de pruebas en carretera con riders reales. Déjanos tu correo en la portada y te avisamos el día que salga en App Store y en Google Play. Si quieres probarla antes, apúntate como tester.',
    'Està acabant la fase de proves a la carretera amb motoristes reals. Tan bon punt estigui publicada a l\'App Store i a Google Play, els dos enllaços apareixeran en aquesta mateixa pàgina.',
    'It is finishing its road-testing phase with real riders. As soon as it is published on the App Store and Google Play, both links will appear on this very page.',
    'Elle termine sa phase de tests sur route avec de vrais motards. Dès qu\'elle sera publiée sur l\'App Store et Google Play, les deux liens apparaîtront sur cette page.',
    'Está a terminar a fase de testes na estrada com motards reais. Assim que estiver publicada na App Store e no Google Play, os dois links aparecem nesta mesma página.',
    'Sta finendo la fase di test su strada con biker veri. Appena sarà pubblicata su App Store e Google Play, i due link compariranno in questa stessa pagina.'
  ];

  function arreglar() {
    var doc = document, t = L[doc.documentElement.lang] || L.es;
    var uno = function (s) { return doc.querySelector(s); }, todos = function (s) { return Array.prototype.slice.call(doc.querySelectorAll(s)); };
    var poner = function (s, txt) { var e = uno(s); if (e) e.textContent = txt; };
    if (/\/probar\/$/.test(location.pathname)) return; // /probar/ lo hace ella misma
    var descarga = '/' + (/^(ca|en|fr|pt|it)$/.test(doc.documentElement.lang) ? doc.documentElement.lang + '/' : '') + 'probar/?o=web';

    // Botones: «Descárgala» en el móvil que ya tiene tienda y en el ordenador. En un Android sin tienda, los de las pruebas.
    if (movil !== 'android' || ANDROID) {
      var avisos = todos('a.boton[href$="#avisame"]'), pruebas = todos('a.boton[href*="/probar/?o=web"]');
      pruebas.forEach(function (a, n) { if (n === 0 || !avisos.length) { a.textContent = t.baja; a.href = descarga; a.className = 'boton boton-principal'; } });
      avisos.forEach(function (a) { if (pruebas.length) a.remove(); else { a.textContent = t.baja; a.href = descarga; } });
    }
    poner('.aviso-beta', dos ? t.beta2 : t.beta);
    todos('.faqs .faq p').forEach(function (p) { if (VIEJAS.indexOf(p.textContent.trim()) >= 0) p.textContent = dos ? t.faq2 : t.faq; });
    todos('script[type="application/ld+json"]').forEach(function (s) {
      var x = s.textContent; VIEJAS.forEach(function (v) { x = x.split(JSON.stringify(v).slice(1, -1)).join(dos ? t.faq2 : t.faq); });
      if (x !== s.textContent) s.textContent = x;
    });
    // Portada: las dos tarjetas de las tiendas y la caja «Avísame»
    var cajas = todos('.tiendas .tienda');
    if (cajas.length) {
      cajas.forEach(function (c) {
        var b = c.querySelector('b'), url = b && /App Store/.test(b.textContent) ? IOS : ANDROID;
        if (!url) return;
        var a = doc.createElement('a'); a.className = c.className; a.href = url; a.style.textDecoration = 'none'; a.style.color = 'inherit'; a.innerHTML = c.innerHTML;
        a.querySelector('em').textContent = t.en; c.replaceWith(a);
      });
      var zona = uno('.tiendas').parentNode, h2 = zona.querySelector('h2'), ent = zona.querySelector('.entradilla');
      if (h2) h2.textContent = dos ? t.h22 : t.h2;
      if (ent) ent.textContent = dos ? t.ent2 : t.ent;
    }
    var f = uno('#avisame-form');
    if (f && dos) f.remove();
    else if (f) {
      poner('#avisame-form h3', t.form); poner('#avisame-form .avisame-texto', t.formt);
      var ios = f.querySelector('input[name=plat][value=ios]'), and = f.querySelector('input[name=plat][value=android]');
      if (and) and.checked = true;
      if (ios && ios.closest('label')) ios.closest('label').remove();
    }
  }
  T.descarga = arreglar;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', arreglar); else arreglar();
})();
