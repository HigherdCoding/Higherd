/* =========================================================
   Higherd – UC07 Railway Electrification Project (landing page)
   Language (EN in the HTML, DE from here), project gallery, image
   information panels with copyable prompts, appointment gate.
   ========================================================= */
(function () {
  var DE = document.documentElement.lang === 'de';
  var IMG = '/assets/img/uc07/';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  function L(en, de) { return DE ? de : en; }

  // ---------- German page copy (approved website frames) ----------
  var T = {
    talk: 'Kontakt', eyebrow: 'Personalplanung · Bahnelektrifizierung',
    h1: '148 Menschen im Projekt. Warum haken Ingenieure bei Freigaben nach?',
    lead: 'Sie sind Gerda Maybach, Projektleiterin. Fehlt eine Vertretung, bleiben Freigaben und offene Aufgaben liegen. Mit Higherd AI formulieren Sie zwei Stellen und entscheiden auf dem Dashboard über beide Einstellungen.',
    viewDemo: 'Direkt zur Demo', credits: 'Bildnachweise · Bahnfotografien und Stadtkarte', earth: 'Stadt in Google Earth erkunden ↗', official: 'Offizielle Projektseite ↗',
    goalT: 'Das Projektziel', goalP: 'Im Workshop beziffert das Team die Kapazitätslücke auf 15 Vollzeitäquivalente. Gerda beginnt mit zwei Aufgaben. Wer übernimmt eine Freigabe bei Abwesenheit, und wer verfolgt Beschlüsse nach einer Besprechung?',
    st1: 'Erfasste Personen', st2: 'Kapazitätslücke', st3: 'Benötigte Rollen',
    reqT: 'Stellenanforderungen definieren', reqP: 'Sie können jede Skill-Karte umdrehen. Auf der Rückseite steht die Interviewfrage, die Higherd AI dafür entworfen hat.',
    mapT: 'Aufgaben aus dem Workshop', mapS: '148 erfasste Personen · 15 FTE Lücke · 3 Wochen ohne verlässliche Vertretung', mapH1: 'Aufgabenbereich', mapH2: 'Vorgeschlagene Zuständigkeit',
    w1: 'Arbeitsverteilung', o1: 'Projektleitung und Verantwortliche der Bereiche', w2: 'SAP-Transparenz', o2: 'Fachkraft und Datenverantwortliche', w3: 'Workflow-Automatisierung', o3: 'Power Platform Developer',
    w4: 'Besprechungen und Maßnahmen', o4: 'Werkstudium unter Leitung des PM', w5: 'Dokumentenlenkung', o5: 'Fachkraft richtet ein, Werkstudium pflegt', w6: 'Vertretung bei Abwesenheit', o6: 'Projektleitung benennt, Werkstudium übernimmt delegierte Aufgaben',
    mapG: 'So kam Higherd AI zu diesem Ergebnis →',
    wayT: 'Was steht im Weg?', wayP: 'Im Register stehen 148 Personen. Im Workshop zeigt sich, warum Ingenieure trotzdem Zeit mit Routineaufgaben verlieren.',
    way1: 'Wiederkehrende Freigaben brauchen eine verantwortliche Person und eine Vertretung.', way2: 'Offene Beschlüsse und Termine bleiben bei Abwesenheit liegen.', way3: 'Die im Workshop ermittelte Kapazitätslücke beträgt 15 Vollzeitäquivalente.',
    ownT: 'Wer übernimmt Freigaben und Übergaben?', ownP: 'Der Power Platform Developer richtet in Power Automate und SharePoint die Vertretung für Freigaben ein. Wer die Stelle als Werkstudent Projektmanagement übernimmt, hält im PMO fest, wer welche Aufgabe bis wann erledigt.', openBrief: 'Rollenprofil öffnen',
    jT: 'Sehen Sie die Entscheidung, bevor Sie sich festlegen.', jP: 'Higherd AI leitet auf Gerdas Dashboard Aufgaben und Kompetenzen ab. Drehen Sie die Karten für Interviewfragen, sprechen Sie mit dem Vertrieb oder veröffentlichen Sie die Stellen.', toNum: 'Was sagen diese Zahlen aus? ↓',
    nT: 'Was sagen diese Zahlen aus?', nP: 'Die Fallzahlen beschreiben den Personalbedarf und das Ziel der Demo.', n1: 'Erfasste Personen', n1p: 'Personen im Projektregister.', n2: 'Vollzeitäquivalente', n2p: 'Im Workshop ermittelte Kapazitätslücke.', n3: 'Benötigte Rollen', n3p: 'Power Platform Developer und Werkstudent Projektmanagement.', n4: 'Ziel in der Demo', n4p: 'Beide Aufgabenbereiche haben eine verantwortliche Person.',
    cT: 'Ihre Strategie gibt das Ziel vor.', cP: 'Ihr Team entscheidet, wie Sie es erreichen.',
    kT: 'Was soll sich ändern?', kP: 'Erzählen Sie uns, was Ihr Team erreichen muss und welche Aufgaben heute liegen bleiben.', fT: 'Gespräch starten',
    fName: 'Ihr Name', fComp: 'Unternehmen', fMail: 'Geschäftliche E-Mail', fPhone: 'Telefon', fRole: 'Funktion im Unternehmen', fInt: 'Wofür interessieren Sie sich?', fMsg: 'Was möchten Sie erreichen?', fSend: 'Anfrage senden',
    okT: 'Vielen Dank!', okP: 'Wir haben Ihre Nachricht erhalten und melden uns in Kürze.', apptNote: 'Sie buchen einen Termin, um zu sehen, wie Higherd AI zu diesen Ergebnissen kam.'
  };
  var PH = { 'field-name': 'Ihr Name', 'field-company': 'Firmenname', 'field-email': 'E-Mail-Adresse', 'field-phone': 'Telefonnummer', 'field-role': 'Funktion', 'field-message': 'Beschreiben Sie die Aufgabe und den Personalbedarf.' };
  if (DE) {
    $$('[data-t]').forEach(function (e) { var v = T[e.getAttribute('data-t')]; if (v) e.textContent = v; });
    Object.keys(PH).forEach(function (id) { var f = document.getElementById(id); if (f) f.placeholder = PH[id]; });
    document.title = 'Bahnelektrifizierung | Engineering Recruiting | Higherd';
    try {
      Object.assign(messages, { name: 'Bitte geben Sie Ihren Namen ein.', company: 'Bitte geben Sie Ihr Unternehmen ein.', email: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.', phone: 'Bitte geben Sie eine gültige Telefonnummer ein.', role: 'Bitte geben Sie Ihre Funktion ein.', requestType: 'Bitte wählen Sie ein Thema.', message: 'Bitte schreiben Sie uns, worum es geht.', sending: 'Wird gesendet …', failed: 'Beim Senden ist etwas schiefgelaufen. Bitte versuchen Sie es erneut.' });
    } catch (e) { /* main.js not loaded */ }
  }
  $$('[data-lang]').forEach(function (a) { if (a.getAttribute('data-lang') === (DE ? 'de' : 'en')) a.setAttribute('aria-current', 'true'); });

  // =========================================================
  // Image information
  // =========================================================
  var SA3 = ['https://creativecommons.org/licenses/by-sa/3.0/de/', 'CC BY-SA 3.0 DE'], SA4 = ['https://creativecommons.org/licenses/by-sa/4.0/', 'CC BY-SA 4.0'];
  var COM = 'https://commons.wikimedia.org/wiki/File:';
  var how = L('How the image was made', 'So entstand das Bild');
  var lic = L('Licence · ', 'Lizenz · '), orig = L('Original photo by ', 'Originalfoto von ');
  var envato = L('Search terms from the Envato brief', 'Suchbegriffe aus dem Envato-Briefing');
  var PROMPT = {
    original: {
      eyebrow: L('Original prompt · English', 'Originalprompt · Englisch'), title: L('Cable trough in the trackside image', 'Kabeltrog im Gleisfoto'), back: 'trough',
      note: L('Original wording in English. Reuse it for free by attaching your own trackside photograph.', 'Originalwortlaut auf Englisch. Zum kostenlosen Nachmachen ein eigenes Gleisfoto als Referenz anhängen.'), lang: 'en',
      text: 'Create a restrained photo + BIM overlay from this exact trackside reference for an engineering workforce case study. Keep the identical camera, existing worker in orange, concrete pillars, overhead line masts, rails, buildings and original photographic color/light. The whole frame must remain recognizable as this actual source photo. A small localized BIM cutaway on the lower RIGHT shoulder of the track ONLY, at lower right at the edge of the ballast, reveals a short buried precast cable trough with 2 orange sheathed cables under its removable pale concrete covers. It should be grounded in the perspective and surface level of the real ground, quite discrete (only 15 to 20 percent of picture), shallow below grade. Exposed window with short sand/ballast layers, cream BIM geometry, clean precise thin lines, no cyan glow. Surroundings remain original photography. This must read as a conceptual example of a hidden service only, not an invented signal building at this project. NO labels, watermarks, titles, icons, montage panels, diagram or graphics. Preserve original aspect ratio 3:2, render crisply.'
    },
    example: {
      eyebrow: L('Example prompt · BIM', 'Beispielprompt · BIM'), title: L('Interlocking cutaway', 'Stellwerk im Schnitt'), back: 'interlocking',
      note: L('Free example prompt for use with your own approved BIM model.', 'Kostenlose Vorlage für einen eigenen freigegebenen BIM-Modellstand.'), lang: DE ? 'de' : 'en',
      text: L('Use my approved BIM model of an interlocking building. Create an oblique cutaway from above. Open the roof and front wall enough to show the rooms, cabinets and workstations present in the model. Preserve their positions and proportions. Render the building in warm grey with pale beige cut faces. Leave undocumented areas empty. Use a plain background and export one 16:9 image.',
        'Nutze meinen freigegebenen BIM-Modellstand eines Stellwerksgebäudes. Erstelle einen schrägen Schnitt von oben. Öffne Dach und Vorderwand so weit, dass die im Modell vorhandenen Räume, Schränke und Arbeitsplätze lesbar sind. Erhalte ihre Positionen und Proportionen. Zeige den Baukörper in warmem Grau und die Schnittflächen in hellem Beige. Lasse unbelegte Bereiche frei. Verwende einen ruhigen Hintergrund und exportiere eine Ansicht im Format 16:9.')
    }
  };
  // src, title, subtitle, text, how, extra (search terms), links [label, href | view]
  var INFO = {
    team: { src: 'team', t: L('Railway site team', 'Baustellenteam am Gleis'), s: L('Higherd image collection', 'Bildbestand von Higherd'),
      p: L('Asset A-05 from Higherd’s Engineering Recruiting image collection shows a representative site team.', 'Aus dem Website-Bildbestand für Engineering Recruiting, Motiv A-05. Das Bild zeigt eine typische Projektsituation.'),
      h: L('The gallery crops the picture around the two people in the foreground.', 'Für die Galerie wurde das Motiv auf die beiden Personen im Vordergrund zugeschnitten.'),
      terms: 'electrical engineer substation, civil engineer infrastructure site, pharma engineering professional',
      l: [[L('View source image', 'Ausgangsbild ansehen'), 'src:team', L('Higherd website image collection · A-05', 'Higherd Website-Bildbestand · A-05')]] },
    city: { src: 'city', t: L('Rail connections in 3D', 'Die Bahn im Stadtmodell'), s: L('Geographic data and 3D model', 'Geodaten und 3D-Modell'),
      p: L('Bavaria’s surveying authority supplies the aerial imagery and buildings, Copernicus the elevation, and OpenStreetMap the rail lines and stops.', 'Luftbilder und Gebäudemodelle stammen von der Bayerischen Vermessungsverwaltung, Geländehöhen von Copernicus und Gleise und Haltepunkte von OpenStreetMap.'),
      h: L('The aerial images were projected onto the terrain. City-centre buildings were added and rail lines traced in orange. The camera rotates around the same geometry.', 'Die Luftbilder wurden auf das Gelände projiziert, die Gebäude im Stadtkern ergänzt und die Gleise orange markiert. Die Kameradrehung zeigt dieselbe Geometrie aus mehreren Blickwinkeln.'),
      l: [[L('Aerial imagery and 3D buildings', 'Luftbilder und 3D-Gebäude'), 'https://geodaten.bayern.de/opengeodata/index.html'], [L('Elevation · Copernicus', 'Geländehöhen · Copernicus'), 'https://doi.org/10.5270/ESA-c5d3d65'], [L('Rail data · OpenStreetMap', 'Gleisdaten · OpenStreetMap'), 'https://www.openstreetmap.org/copyright'], [L('Full image credits', 'Vollständige Bildnachweise'), 'info:credits']] },
    signals: { src: 'signals', t: L('Trackside semaphore signals', 'Formsignale am Gleis'), s: L('Archive photograph · 2006', 'Archivfoto · 2006'),
      p: L('In 2006, Störfix photographed the signals for trains leaving the goods yard towards the passenger station. The horizontal signal arms sit at the tops of the masts.', 'Störfix fotografierte 2006 die Ausfahrsignale vom Güterbahnhof in Richtung Personenbahnhof. Die waagerechten Signalflügel sitzen oben an den Masten.'),
      h: L('Higherd cropped the photograph and added a label.', 'Higherd hat das Foto für die Galerie zugeschnitten und beschriftet.'),
      l: [[orig + 'Störfix', COM + 'Coburg-G%C3%BCterbahnhof-Signale-Nord.jpg'], [lic + SA3[1], SA3[0]]] },
    signalbox: { src: 'signalbox', t: L('Signal box Eo', 'Stellwerk Eo'), s: L('Documentary photograph · 2026', 'Dokumentarfoto · 2026'),
      p: L('Störfix photographed the historic Eo signal box in Ebersdorf. The glazed bay on the upper floor is visible above the track.', 'Störfix fotografierte das historische Stellwerk Eo in Ebersdorf. Der verglaste Vorbau im Obergeschoss ist gut erkennbar.'),
      h: L('Higherd selected the crop and labelled the building.', 'Higherd hat den Bildausschnitt gewählt und das Gebäude beschriftet.'),
      l: [[orig + 'Störfix', COM + 'Ebersdorf-bC-Stellwerk-Ost.jpg'], [lic + SA3[1], SA3[0]]] },
    pointmachine: { src: 'pointmachine', t: L('S700 point machine', 'Weichenantrieb S700'), s: L('Reference photograph · Bonn', 'Technisches Referenzfoto · Bonn'),
      p: L('Falk2 photographed turnout 103 at Olof-Palme-Allee in Bonn. The grey housing beside the rail is the electric point machine.', 'Falk2 fotografierte Weiche 103 an der Olof-Palme-Allee in Bonn. Der graue Kasten am Gleis ist der elektrische Weichenantrieb.'),
      h: L('Higherd cropped the image and marked the drive housing with a yellow ring.', 'Higherd hat das Bild zugeschnitten und den Antrieb gelb eingekreist.'),
      l: [[orig + 'Falk2', COM + 'I12_359_Bf_Olof-Palme-Allee,_Weiche_103.jpg'], [lic + SA4[1], SA4[0]]] },
    ks: { src: 'ks', t: L('Ks light signal', 'Ks-Lichtsignal'), s: L('Reference photograph · Dresden', 'Technisches Referenzfoto · Dresden'),
      p: L('Bugfix24 photographed this Ks signal at Dresden-Neustadt station. The signal head is visible on the mast beside the tracks.', 'Bugfix24 fotografierte das Ks-Signal im Bahnhofsteil Dresden-Neustadt. Der Signalschirm sitzt oben auf dem Mast neben dem Gleis.'),
      h: L('Higherd cropped the photograph vertically and placed it beside the interlocking cutaway.', 'Higherd hat einen Hochformatausschnitt gewählt und ihn neben den Stellwerkschnitt gesetzt.'),
      l: [[orig + 'Bugfix24', COM + 'Ks-Mehrabschnittssignal.jpg'], [lic + SA4[1], SA4[0]]] },
    interlocking: { src: 'interlocking', t: L('Inside the interlocking building', 'Das Stellwerk im Schnitt'), s: L('Higherd BIM concept', 'BIM-Konzept von Higherd'),
      p: L('The cutaway comes from Higherd’s concept model of an interlocking building. It shows the arrangement of rooms and equipment cabinets.', 'Der Schnitt stammt aus Higherds Modell eines Stellwerksgebäudes. Er macht die Raumaufteilung und die Technikschränke sichtbar.'),
      h: L('The gallery pairs the model with a real signal photograph. The example prompt describes how to create a similar view using your own model.', 'Für die Galerie steht der Modellschnitt neben einem echten Signalfoto. Der Beispielprompt beschreibt, wie sich eine ähnliche Ansicht aus einem eigenen Modell erstellen lässt.'),
      l: [[L('View Higherd model', 'Higherd-Modell ansehen'), 'src:interlocking', L('Higherd · Concept model of an interlocking building.', 'Higherd · Konzeptmodell eines Stellwerksgebäudes.')]], pr: ['example', L('Open example prompt', 'Beispielprompt öffnen')] },
    track: { src: 'track', t: L('The trackside source image', 'Das Gleisfoto vor der Bearbeitung'), s: L('Higherd image collection', 'Bildbestand von Higherd'),
      p: L('This trackside image is asset A-01 in Higherd’s website image collection. It shows a worker, overhead line masts and ballast.', 'Das Gleisfoto ist Motiv A-01 im Website-Bildbestand von Higherd. Zu sehen sind eine Person im Gleisbereich, Oberleitungsmasten und Schotter.'),
      h: L('The before and after views use the same crop so you can see exactly where the model has been added.', 'Für den Vorher-Nachher-Vergleich verwendet Higherd denselben Bildausschnitt wie beim Modellschnitt.'),
      terms: 'major railway infrastructure construction, station construction documentary, infrastructure megaproject Europe',
      l: [[L('View source image', 'Ausgangsbild ansehen'), 'src:track', L('Higherd website image collection · A-01', 'Higherd Website-Bildbestand · A-01')]] },
    trough: { src: 'trough', t: L('The cable trough beneath the ballast', 'Der Kabeltrog unter dem Schotter'), s: L('Trackside photograph with AI cutaway', 'Gleisfoto mit KI-Modellschnitt'),
      p: L('Higherd’s A-01 trackside image is the source. An illustrative cable trough was added on the right. Its route and depth cannot be read from the photograph.', 'Grundlage ist das Higherd-Gleisfoto A-01. An der rechten Gleisschulter wurde ein beispielhafter Kabeltrog ergänzt. Verlauf und Tiefe sind im Foto nicht erkennbar.'),
      h: L('A mask confines the AI-generated cutaway to the trough. The original image is visible outside the mask. Construction drawings would establish the actual position.', 'Eine Maske begrenzt den KI-generierten Schnitt auf den Kabeltrog. Außerhalb der Maske ist das ursprüngliche Bild sichtbar. Die genaue Lage lässt sich erst mit den Ausführungsplänen prüfen.'),
      l: [[L('View source image', 'Ausgangsbild ansehen'), 'src:track', L('Higherd website image collection · A-01', 'Higherd Website-Bildbestand · A-01')]], pr: ['original', L('Open original prompt', 'Originalprompt öffnen')] }
  };
  var ALT = {
    team: L('Two site engineers in Higherd jackets survey a railway construction site.', 'Zwei Personen in Higherd-Jacken vermessen eine Bahnbaustelle.'),
    city: L('Aerial 3D view of the city with the railway lines traced in orange and the stations named.', 'Luftbild der Stadt in 3D mit orange markierten Gleisen und benannten Haltepunkten.'),
    signals: L('Three semaphore signals beside the tracks, photographed in 2006.', 'Drei Formsignale am Gleis, aufgenommen 2006.'),
    signalbox: L('The brick signal box Eo with its glazed upper floor.', 'Das gemauerte Stellwerk Eo mit verglastem Obergeschoss.'),
    pointmachine: L('A turnout in Bonn; the grey point machine is circled in yellow.', 'Eine Weiche in Bonn, der graue Antrieb ist gelb eingekreist.'),
    ks: L('A modern Ks light signal on its mast beside the tracks.', 'Ein modernes Ks-Lichtsignal am Mast neben dem Gleis.'),
    interlocking: L('BIM cutaway of an interlocking building with rooms and equipment cabinets.', 'BIM-Schnitt eines Stellwerksgebäudes mit Räumen und Technikschränken.'),
    track: L('A worker in orange beside curved tracks under a viaduct.', 'Eine Person in Orange neben gekrümmten Gleisen unter einer Brücke.'),
    trough: L('The same trackside view with a cutaway of a cable trough beside the rail.', 'Dieselbe Gleisansicht mit freigelegtem Kabeltrog neben der Schiene.')
  };

  // ---------- dialog ----------
  var dlg = document.createElement('dialog');
  dlg.className = 'r7-dlg';
  dlg.setAttribute('aria-labelledby', 'r7-dlg-t');
  document.body.appendChild(dlg);
  var from = null;
  function open(html, label) {
    if (!dlg.open) from = document.activeElement;
    dlg.innerHTML = '<div class="r7-dlg__in"><div class="r7-dlg__top"><span>' + esc(label) + '</span><button type="button" class="r7-dlg__x" data-close aria-label="' + L('Close', 'Schließen') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#icon-x"/></svg></button></div>' + html + '</div>';
    if (!dlg.open) { if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); }
    dlg.scrollTop = 0;
    $('.r7-dlg__x', dlg).focus();
  }
  function close() { if (dlg.close && dlg.open) dlg.close(); else dlg.removeAttribute('open'); }
  dlg.addEventListener('close', function () { if (from && from.focus) from.focus({ preventScroll: true }); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg || e.target.closest('[data-close]')) close(); });

  function info(k) {
    if (k === 'credits') return credits();
    var i = INFO[k];
    open('<h2 id="r7-dlg-t">' + esc(i.t) + '</h2><div class="r7-dlg__img' + (k === 'ks' ? ' is-tall' : '') + (k === 'pointmachine' ? ' r7-ringed' : '') + '"><img src="' + IMG + i.src + '.webp" alt="' + esc(ALT[k]) + '"></div>' +
      '<h3>' + esc(i.s) + '</h3><p>' + esc(i.p) + '</p><h3>' + esc(how) + '</h3><p>' + esc(i.h) + '</p>' +
      (i.terms ? '<h4>' + envato + '</h4><p class="r7-dlg__sm" lang="en">' + esc(i.terms) + '</p>' : '') +
      '<ul class="r7-dlg__links">' + i.l.map(function (l) {
        return '<li>' + (/^https/.test(l[1]) ? '<a class="r7-link" href="' + esc(l[1]) + '" target="_blank" rel="noopener">' + esc(l[0]) + ' ↗</a>'
          : '<button type="button" class="r7-link" data-view="' + esc(l[1]) + '" data-back="' + k + '" data-cap="' + esc(l[2] || '') + '">' + esc(l[0]) + ' →</button>') + '</li>';
      }).join('') + '</ul>' +
      (i.pr ? '<button type="button" class="r7-dlg__prompt" data-prompt="' + i.pr[0] + '">' + esc(i.pr[1]) + ' →</button>' : ''), L('Image info', 'Bildinfo'));
  }
  function backBtn(k) { return '<button type="button" class="r7-link" data-info="' + k + '">← ' + L('Back to image info', 'Zurück zur Bildinfo') + '</button>'; }
  function source(k, back, cap) {
    open('<h2 id="r7-dlg-t">' + esc(INFO[k].t) + '</h2><div class="r7-dlg__img"><img src="' + IMG + k + '.webp" alt="' + esc(ALT[k]) + '"></div><p class="r7-dlg__sm">' + esc(cap) + '</p>' + backBtn(back), L('Image source', 'Bildquelle'));
  }
  function prompt(k) {
    var p = PROMPT[k];
    open('<h2 id="r7-dlg-t">' + esc(p.title) + '</h2><p>' + esc(p.note) + '</p><pre class="r7-prompt" id="r7-prompt" tabindex="0" lang="' + p.lang + '">' + esc(p.text) + '</pre>' +
      '<button type="button" class="r7-dlg__prompt" data-copy="' + k + '">' + L('Copy prompt', 'Prompt kopieren') + '</button><p class="r7-dlg__sm" id="r7-copied" role="status"></p>' + backBtn(p.back), p.eyebrow);
  }
  function credits() {
    var rows = ['signals', 'signalbox', 'pointmachine', 'ks'].map(function (k) {
      var i = INFO[k];
      return '<li><b>' + esc(i.t) + '</b><br><a class="r7-link" href="' + esc(i.l[0][1]) + '" target="_blank" rel="noopener">' + esc(i.l[0][0]) + ' ↗</a> · <a class="r7-link" href="' + i.l[1][1] + '" target="_blank" rel="noopener license">' + esc(i.l[1][0]) + ' ↗</a><br><span>' + esc(i.h) + '</span></li>';
    }).join('');
    open('<h2 id="r7-dlg-t">' + L('Image credits', 'Bildnachweise') + '</h2><ul class="r7-dlg__credits">' + rows +
      '<li><b>' + L('City view', 'Stadtansicht') + '</b><br>' + L('Orthophotos and LoD2 building data: Bayerische Vermessungsverwaltung', 'Orthofotos und LoD2-Gebäudedaten der Bayerischen Vermessungsverwaltung') + ' · <a class="r7-link" href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener license">CC BY 4.0 ↗</a><br>' +
      L('Rail lines and stops © OpenStreetMap contributors', 'Gleise und Haltepunkte © OpenStreetMap-Mitwirkende') + ' · <a class="r7-link" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener license">openstreetmap.org/copyright ↗</a><br><span lang="en">produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA; all rights reserved</span></li>' +
      '<li><b>' + L('Site team, trackside image and BIM views', 'Baustellenteam, Gleisfoto und BIM-Ansichten') + '</b><br>Higherd</li></ul>' +
      '<p class="r7-dlg__sm">' + L('Higherd provides the two prompt texts for free reuse. The stated usage rights apply to the images.', 'Die zwei Prompt-Texte stellt Higherd zur kostenlosen Nachnutzung bereit. Für die Bilder gelten die jeweils angegebenen Nutzungsrechte.') + '</p>', L('Image info', 'Bildinfo'));
  }
  // copy: confirm only after success, otherwise select the text
  function copy(k) {
    var out = $('#r7-copied'), pre = $('#r7-prompt');
    function ok() { out.textContent = L('Copied.', 'Kopiert.'); }
    function pick() {
      var r = document.createRange(); r.selectNodeContents(pre);
      var s = window.getSelection(); s.removeAllRanges(); s.addRange(r); pre.focus();
      out.textContent = L('Clipboard access is unavailable. The text is selected – press Ctrl+C or ⌘C, or copy it from the menu.', 'Kein Zugriff auf die Zwischenablage. Der Text ist markiert – mit Strg+C, ⌘C oder über das Menü kopieren.');
    }
    out.textContent = '';
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(PROMPT[k].text).then(ok, pick); else pick();
  }

  // =========================================================
  // Appointment gate: the full AI working is not part of this page
  // =========================================================
  function gate() {
    open('<div class="r7-gate"><svg aria-hidden="true" focusable="false"><use href="#icon-lock"/></svg><h2 id="r7-dlg-t">' + L('See how Higherd AI reached these results', 'So kam Higherd AI zu diesen Ergebnissen') + '</h2><p>' +
      L('The demo shows the results. The full working behind them is for Higherd clients, or you can book an appointment and we will walk you through it.', 'Die Demo zeigt die Ergebnisse. Die vollständige Auswertung dahinter sehen Higherd-Kunden. Oder Sie buchen einen Termin und wir gehen sie gemeinsam durch.') + '</p><ul><li>' +
      [L('The workshop evidence and the open work', 'Workshop-Ergebnisse und offene Aufgaben'), L('The task and skill map behind both roles', 'Die Aufgaben- und Skill-Zuordnung beider Rollen'), L('The checks behind every matching report', 'Die Prüfungen hinter jedem Matchingbericht')].join('</li><li>') +
      '</li></ul><button type="button" class="r7-dlg__main" data-book>' + L('Book an appointment', 'Termin buchen') + '</button><button type="button" class="r7-link" data-close>' + L('Back to the demo', 'Zurück zur Demo') + '</button></div>', 'Higherd AI');
  }
  function contact(msg, appt) {
    var f = document.getElementById('field-message'), n = document.getElementById('r7-appt');
    if (n) n.hidden = !appt;
    if (f && msg && (!f.value.trim() || f.getAttribute('data-auto') === f.value)) { f.value = msg; f.setAttribute('data-auto', msg); }
    from = null; close();
    document.getElementById('contact').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    var first = document.getElementById('field-name');
    if (first && appt) setTimeout(function () { first.focus({ preventScroll: true }); }, 500);
  }
  var APPT = L('I would like an appointment to see how Higherd AI reached the results in the Railway Electrification demo (UC07).', 'Ich möchte einen Termin, um zu sehen, wie Higherd AI zu den Ergebnissen der Demo Bahnelektrifizierung (UC07) kam.');

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-info],[data-view],[data-prompt],[data-copy],[data-gate],[data-book]');
    if (!b) return;
    if (b.hasAttribute('data-info')) info(b.getAttribute('data-info'));
    else if (b.hasAttribute('data-view')) { var v = b.getAttribute('data-view').split(':'); if (v[0] === 'info') info(v[1]); else source(v[1], b.getAttribute('data-back'), b.getAttribute('data-cap')); }
    else if (b.hasAttribute('data-prompt')) prompt(b.getAttribute('data-prompt'));
    else if (b.hasAttribute('data-copy')) copy(b.getAttribute('data-copy'));
    else if (b.hasAttribute('data-book')) contact(APPT, true);
    else gate();
  });

  // =========================================================
  // Gallery: team + city, city, LST, cable trough, Ks + interlocking
  // =========================================================
  var G = document.getElementById('r7-gallery'), RM = matchMedia('(prefers-reduced-motion: reduce)');
  var CAP = {
    team: L('Railway site team · Representative project image', 'Baustellenteam im Gleisbereich · Beispielbild'),
    city: L('City rail network · The highlighted tracks connect the stations.', 'Schienennetz der Stadt · Die markierten Gleise verbinden die Bahnhöfe.'),
    lst: L('Signalling and interlocking (LST) · The signals and signal box are on the project corridor. The point machine is pictured in Bonn.', 'Leit- und Sicherungstechnik (LST) · Formsignale und Stellwerk liegen an der Projektstrecke. Das Foto des Weichenantriebs stammt aus Bonn.'),
    track: L('Trackside photograph · The buried cable route is hidden from view.', 'Foto am Gleis · Unter dem Schotter ist der Kabelverlauf nicht sichtbar.'),
    trough: L('Illustrative cable trough · The construction drawings would establish its position and depth.', 'Kabeltrog als Modell · Lage und Tiefe ergeben sich aus den Ausführungsplänen.'),
    ks: L('The Ks signal was photographed in Dresden. The BIM section illustrates an interlocking equipment building.', 'Das Ks-Signal wurde in Dresden fotografiert. Der BIM-Schnitt zeigt beispielhaft ein Stellwerksgebäude.')
  };
  function ib(k) { return '<button type="button" class="r7-i" data-info="' + k + '" aria-label="' + esc(L('Image info: ', 'Bildinfo: ') + INFO[k].t) + '"><span aria-hidden="true">i</span></button>'; }
  function pic(k, label, cls, media) {
    return '<figure class="r7-pic ' + (cls || '') + '">' + (media || '<img src="' + IMG + k + '.webp" alt="' + esc(ALT[k]) + '" decoding="async">') + (label ? '<span class="r7-tag">' + esc(label) + '</span>' : '') + ib(k) + '</figure>';
  }
  function to(v, t) { return '<button type="button" class="r7-link r7-link--u" data-g="' + v + '">' + t + '</button>'; }
  var VIEW = {
    team: function () { return '<div class="r7-st r7-st--two">' + pic('team') + '<figure class="r7-pic"><img src="' + IMG + 'city.webp" alt="' + esc(ALT.city) + '" decoding="async"><button type="button" class="r7-tag r7-tag--b" data-g="city">' + L('City rail network', 'Schienennetz der Stadt') + ' ↗</button>' + ib('city') + '</figure></div>'; },
    city: function () {
      var m = RM.matches ? null : '<video src="/assets/video/uc07-city-orbit.mp4" poster="' + IMG + 'city.webp" muted loop playsinline autoplay aria-label="' + esc(ALT.city) + '"></video><button type="button" class="r7-tag r7-tag--b r7-pause" data-pause aria-pressed="false">' + L('Pause rotation', 'Drehung anhalten') + '</button>';
      return '<div class="r7-st">' + pic('city', '', 'r7-wide', m) + '</div>';
    },
    lst: function () { return '<div class="r7-st r7-st--lst">' + pic('signals', L('Semaphore signals · 2006', 'Formsignale · 2006'), 'r7-big') + pic('signalbox', L('Signal box Eo', 'Stellwerk Eo'), 'r7-lowi') + pic('pointmachine', L('Point machine', 'Weichenantrieb'), 'r7-ringed r7-lowi') + '</div>'; },
    track: function () { return '<div class="r7-st">' + trough('track') + '</div>'; },
    trough: function () { return '<div class="r7-st">' + trough('trough') + '</div>'; },
    ks: function () { return '<div class="r7-st r7-st--ks">' + pic('ks', L('Ks light signal', 'Ks-Lichtsignal'), 'r7-lowt') + pic('interlocking', L('Interlocking · BIM', 'Stellwerk · BIM'), 'r7-fit') + '</div>'; }
  };
  function trough(k) {
    return '<figure class="r7-pic r7-wide"><img src="' + IMG + k + '.webp" alt="' + esc(ALT[k]) + '" decoding="async"><button type="button" class="r7-tag r7-tag--b" data-g="' + (k === 'track' ? 'trough' : 'track') + '">' + (k === 'track' ? L('Show model detail', 'Modelldetail einblenden') : L('View original photo', 'Originalfoto ansehen')) + '</button>' + ib(k) + '</figure>';
  }
  var LINKS = {
    lst: [['ks', L('View the Ks signal and interlocking BIM →', 'Ks-Signal und Stellwerk im BIM ansehen →')]],
    ks: [['lst', L('← Back to trackside equipment', '← Zurück zur LST am Gleis')], ['trough', L('View cable BIM cutaway →', 'Kabeltrog im BIM-Schnitt ansehen →')]],
    track: [['ks', L('← Back to the Ks signal and BIM', '← Zurück zu Ks-Signal und BIM')]]
  };
  LINKS.trough = LINKS.track;
  function show(v, focusSel) {
    var grp = v === 'team' || v === 'city' ? v : 'lst';
    $('.r7-g__main', G).innerHTML = VIEW[v]();
    $('.r7-g__cap', G).textContent = CAP[v];
    $('.r7-g__links', G).innerHTML = (LINKS[v] || []).map(function (l) { return to(l[0], l[1]); }).join('');
    $$('.r7-g__thumbs button', G).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-g') === grp)); });
    var vid = $('video', G);
    if (vid) vid.play().catch(function () { /* poster stays */ });
    if (focusSel) { var f = $(focusSel, G); if (f) f.focus({ preventScroll: true }); }
  }
  if (G) {
    G.innerHTML = '<div class="r7-g__main"></div><div class="r7-g__thumbs" role="group" aria-label="' + L('Project pictures', 'Projektbilder') + '">' +
      [['team', 'team', INFO.team.t], ['city', 'city', L('City rail network', 'Schienennetz der Stadt')], ['lst', 'signals', L('Signalling and interlocking (LST)', 'Leit- und Sicherungstechnik (LST)')]].map(function (a) {
        return '<button type="button" data-g="' + a[0] + '" aria-pressed="false" aria-label="' + esc(a[2]) + '"><img src="' + IMG + a[1] + '-thumb.webp" alt="" width="200" height="150">' + (a[0] === 'lst' ? '<span aria-hidden="true">LST</span>' : '') + '</button>';
      }).join('') + '</div><p class="r7-g__cap" aria-live="polite"></p><p class="r7-g__links"></p>';
    show('team');
    G.addEventListener('click', function (e) {
      var p = e.target.closest('[data-pause]');
      if (p) {
        var v = $('video', G), on = !v.paused;
        if (on) v.pause(); else v.play();
        p.setAttribute('aria-pressed', String(on)); p.textContent = on ? L('Resume rotation', 'Drehung fortsetzen') : L('Pause rotation', 'Drehung anhalten');
        return;
      }
      var b = e.target.closest('[data-g]');
      if (!b) return;
      var thumb = b.closest('.r7-g__thumbs');
      show(b.getAttribute('data-g'), thumb ? null : b.classList.contains('r7-tag') ? '.r7-tag--b, .r7-i' : '.r7-g__links button');
    });
  }

  window.UC07_UI = { de: DE, L: L, esc: esc, $: $, $$: $$, contact: contact, gate: gate };
})();
