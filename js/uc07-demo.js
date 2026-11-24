/* =========================================================
   Higherd – UC07 Railway Electrification recruiting demo
   (front end only, sample data from the approved 21 Nov 2026 frames)

   Dashboard with Higherd AI → requirements → two separate job posts →
   candidates, Talent Pool, profiles, matching reports → Gerda's decision
   → Agility reward. No recorded audio. The full AI working is not part of
   this file: it is shown in an appointment (see the gate in uc07.js).
   ========================================================= */
(function () {
  var U = window.UC07_UI, D = window.UC07, host = document.getElementById('r7-demo');
  if (!U || !D || !host) return;
  var L = U.L, esc = U.esc, $ = U.$, $$ = U.$$, RM = matchMedia('(prefers-reduced-motion: reduce)');
  var P = D.people, RAIL = P.filter(function (p) { return p.kind !== 'CE'; });
  var ROLE = [
    { n: 'Power Platform Developer', short: L('Power Platform Developer', 'Power Platform Developer'), code: 'UC07 IT', job: 'IT 01', kind: 'IT', h: '40 h/week',
      purpose: 'Purpose: remove repetitive coordination from engineering work and make responsibilities, records and authorised SAP data usable. Automate agreed workflows; prove each improvement with an owner, a test and a handover.',
      det: [['Team / owner', 'Project operations'], ['Qualification / role', 'Relevant degree or experience'], ['Evidence / context', 'Delivered workflow evidence'], ['Scope / status', 'Scope to agree'], ['Terms / protection', 'Terms to agree']],
      tools: ['Power Automate', 'SharePoint', 'Teams', 'Excel', 'Approved data'],
      ev: ['1 accepted pilot workflow', '1 tested deputy route', '1 reconciled data sample', '1 runbook and named operational owner'],
      as: [['Assessment', '30 minute German discovery exercise; English technical summary; practical flow with permissions, exceptions and named deputies.'], ['Engagement checks', 'Confirm weekly capacity, start date, rate, access requirements and relevant delivery references.'], ['Role boundary', 'Both hires are essential to cover automation and daily coordination. Measure the hours released against the project’s 15 FTE staffing baseline.']],
      board: ['Team: Similar project reference view', 'Studies: IT or equivalent', 'Experience: 3 to 5 years'], area: 'Project operations' },
    { n: 'Working Student, Project Management', short: L('Working Student, Project Management', 'Werkstudent Projektmanagement'), code: 'UC07 ST', job: 'ST 01', kind: 'ST', h: '16 h/week',
      purpose: 'Purpose: keep meeting records, action registers and delegated project support moving. Provide planned cover for routine administration during leave, with a named escalation owner for every open task.',
      det: [['Team / owner', 'Project support / PMO'], ['Qualification / role', 'Relevant current studies'], ['Evidence / context', 'Practical work sample'], ['Scope / status', 'Student hours to agree'], ['Terms / protection', 'Terms to agree']],
      tools: ['Excel', 'Teams', 'SharePoint', 'Action log', 'Cover plan'],
      ev: ['1 complete meeting record', '1 action log with owners and dates', '1 checked project register', '1 approved deputy checklist'],
      as: [['Assessment', 'German meeting minutes and action register; English status summary; Excel data check and a leave handover exercise.'], ['Engagement checks', 'Confirm current enrolment, weekly hours, semester constraints, start date and supervised coverage.'], ['Role boundary', 'Cover applies to delegated support tasks. Engineering decisions and project accountability remain with the authorised roles.']],
      board: ['Team: Similar project reference view', 'Studies: Relevant studies', 'Experience: Practical coordination'], area: 'Project support' }
  ];
  var CEJOBS = [['CE 01', 'Civil Engineer', 'Rail infrastructure', 'Rail modernisation'], ['CE 02', 'Structural Engineer', 'Energy infrastructure', 'Energy infrastructure'], ['CE 03', 'Construction Site Manager', 'Civil construction', 'Infrastructure delivery'], ['CE 04', 'BIM Coordinator', 'Digital infrastructure', 'Digital delivery']];

  // ---------- state (per tab) ----------
  var KEY = 'higherd.uc07.recruiting.v1', WIN = 'higherd.uc07.reward.agility';
  function read(k, d) { try { var v = JSON.parse(sessionStorage.getItem(k)); return v === null ? d : v; } catch (e) { return d; } }
  function write(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* private mode: state lives in memory */ } }
  function fresh() { return { posted: [false, false], sel: [null, null], ok: false, chat: [] }; }
  var S = read(KEY, null) || fresh(), played = read(WIN, false);
  function save() { write(KEY, S); }
  var view = 'dash', arg = null, ai = null, note = '', filter = { f: 'all', m: 0 }, origin = 'pool', timer = null, rec = null;
  var both = function (a) { return a[0] !== null && a[0] !== false && a[1] !== null && a[1] !== false; };

  // ---------- icons ----------
  var AIM = '<svg class="r7-aim" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-7l-4 3.5V17H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 7.5v6M9 10.5h6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  var INT = '<svg class="r7-aim" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2"><circle cx="7" cy="13" r="3.5"/><circle cx="17" cy="13" r="3.5"/><path d="M10.5 12.5c1-.8 2-.8 3 0"/></g></svg>';
  var ASG = '<svg class="r7-aim" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12a8 8 0 1 1-3-6.2M9 12l2.5 2.5L19 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var VER = { A: [AIM, 'ai', L('Verified by Higherd AI', 'Durch Higherd AI geprüft')], I: [INT, 'int', L('Verified by interview', 'Im Interview geprüft')], S: [ASG, 'asg', L('Verified by assignment', 'Durch Aufgabe geprüft')] };
  function ver(v) { return v ? '<span class="r7-ver r7-ver--' + VER[v][1] + '" title="' + esc(VER[v][2]) + '">' + VER[v][0] + L('Verified', 'Geprüft') + '<span class="hd-sr r7-sr"> · ' + esc(VER[v][2]) + '</span></span>' : ''; }
  function b(label, act, cls) { return '<button type="button" class="r7-b ' + (cls || '') + '" data-a="' + act + '">' + label + '</button>'; }
  function sales(role) {
    return '<button type="button" class="r7-sales" data-a="sales"><span class="r7-sales__p"><img src="/assets/img/uc07/gerda.webp" alt="" width="40" height="40"></span><span><b>' + L('Talk to sales now', 'Vertrieb kontaktieren') + '</b><small>' + esc(role) + '</small></span><span aria-hidden="true">→</span></button>';
  }
  function dots() { return '<span class="r7-dots" role="img" aria-label="' + L('Still writing', 'Schreibt noch') + '"><i></i><i></i><i></i></span>'; }

  // ---------- skill cards (one card flips, 260 ms) ----------
  function card(r, i, uid) {
    var k = D.skills[r][i], g = k[0][0] === 'G', de = U.de && r === 0 && k[0] === 'T04';
    var row = Math.floor((g ? i - 8 : i) / 2), col = (g ? i - 8 : i) % 2, tint = (row + col) % 2 === 1;
    var n = k[0] + ' · ' + (de ? 'Freigaben und Vertretungen' : k[1]), t = de ? 'Leiten Sie offene Freigaben an eine benannte Vertretung weiter.' : k[2];
    return '<button type="button" class="r7-card' + (g ? ' r7-card--g' : '') + (tint ? ' is-tint' : '') + '" data-flip="' + esc(n) + '" aria-pressed="false" id="' + uid + '-' + k[0] + '" aria-label="' + esc(n + '. ' + t + ' ' + L('Flip for the interview question', 'Zur Interviewfrage umdrehen')) + '" data-q="' + esc(k[3]) + '" data-t2="' + esc(t) + '"><span class="r7-card__in" aria-hidden="true">' +
      '<span class="r7-card__f"><small>' + (g ? L('General skill', 'Allgemeine Kompetenz') : AIM + L('AI generated task', 'Aufgabe von Higherd AI')) + '</small><b>' + esc(n) + '</b><span>' + esc(t) + '</span><em>' + L('Flip for interview question', 'Zur Interviewfrage') + ' ↻</em></span>' +
      '<span class="r7-card__k"><small>' + AIM + L('Interview verification', 'Prüfung im Interview') + '</small><b>' + esc(n) + '</b><span>' + esc(t) + '</span><strong lang="en">' + esc(k[3]) + '</strong><i>↻ ' + L('Flip back', 'Zurückdrehen') + '</i></span></span></button>';
  }
  function cards(r, a, z, uid) { var h = ''; for (var i = a; i < z; i++) h += card(r, i, uid); return '<div class="r7-cards">' + h + '</div>'; }
  document.addEventListener('click', function (e) {
    var c = e.target.closest && e.target.closest('[data-flip]');
    if (!c) return;
    var on = c.getAttribute('aria-pressed') !== 'true', n = c.getAttribute('data-flip');
    c.setAttribute('aria-pressed', String(on));
    c.classList.toggle('is-on', on);
    c.setAttribute('aria-label', on ? n + '. ' + L('Interview question: ', 'Interviewfrage: ') + c.getAttribute('data-q') + ' ' + L('Flip back', 'Zurückdrehen') : n + '. ' + c.getAttribute('data-t2') + ' ' + L('Flip for the interview question', 'Zur Interviewfrage umdrehen'));
  });
  function brief(r, uid, inDemo) {
    var o = ROLE[r], dl = function (a) { return '<dl class="r7-dl">' + a.map(function (x) { return '<div><dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd></div>'; }).join('') + '</dl>'; };
    var ul = function (a) { return '<ul class="r7-chips2">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    return '<div class="r7-brief"><div class="r7-brief__l">' +
      '<div class="r7-hi">' + '<h4>' + AIM + 'Higherd Intelligence</h4><p>' + L('Drafted from your project brief. Click a skill to see what to ask in the interview.', 'Aus Ihrem Projektbriefing entworfen. Klicken Sie auf eine Kompetenz, um die Interviewfrage zu sehen.') + '</p><div class="r7-row">' +
        (inDemo ? b(L('Talk to Higherd AI', 'Mit Higherd AI sprechen'), 'ai:ask') + b(L('View AI findings', 'KI-Ergebnisse ansehen'), 'gate') : '<a class="r7-b r7-b--p" href="#journey" data-r7-go="brief0">' + L('Post this job in the demo', 'Stelle in der Demo veröffentlichen') + '</a><button type="button" class="r7-b" data-gate>' + L('View AI findings', 'KI-Ergebnisse ansehen') + '</button>') + '</div></div>' +
      '<h4>' + L('Purpose and responsibilities', 'Zweck und Aufgaben') + '</h4><p class="r7-sm" lang="en">' + esc(o.purpose) + '</p>' +
      '<h4>' + L('Task related skills', 'Fachliche Kompetenzen') + '</h4>' + cards(r, 0, 8, uid) + '<h4>' + L('General skills', 'Allgemeine Kompetenzen') + '</h4>' + cards(r, 8, 12, uid) + '</div>' +
      '<div class="r7-brief__r" lang="en"><h4>Role details</h4>' + dl(o.det) + '<h4>Tools and deliverables</h4>' + ul(o.tools) +
      '<h4>Language requirements</h4>' + dl([['German · C1 proposed', 'Run a requirements workshop; explain a risk; write a clear decision or handover record.'], ['English · B2 proposed', 'Read software or project material; summarise an issue; communicate the next action.']]) +
      '<h4>Acceptance evidence</h4>' + ul(o.ev) + '<h4>Assessment and engagement</h4>' + dl(o.as) + '</div></div>';
  }

  // ---------- small charts ----------
  function semi(pct, col, big) {
    var len = Math.PI * 70;
    return '<svg class="r7-semi' + (big ? ' r7-semi--b' : '') + '" viewBox="0 0 180 100" aria-hidden="true"><path d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="#E7E6EC" stroke-width="' + (big ? 15 : 18) + '"/><path d="M20 90A70 70 0 0 1 160 90" fill="none" stroke="' + col + '" stroke-width="' + (big ? 15 : 18) + '" stroke-dasharray="' + (len * pct / 100).toFixed(1) + ' ' + len.toFixed(1) + '"/></svg>';
  }
  function ring(pct, col, t) {
    var c = 2 * Math.PI * 26;
    return '<span class="r7-ring"><svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26" fill="none" stroke="#EFEAF7" stroke-width="5"/><circle cx="32" cy="32" r="26" fill="none" stroke="' + col + '" stroke-width="5" stroke-linecap="round" stroke-dasharray="' + (c * pct / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 32 32)"/></svg><b style="color:' + col + '">' + t + '</b></span>';
  }
  var DIM = [['D&I', '#FF8330', 74], ['L&D', '#0FB86B', 65], ['EFF', '#0A7CFF', 75], ['AGL', '#D12EA0', 70], ['ESAT', '#4500A8', 57], ['ESG', '#A50F47', 59]];
  function wow(p) {
    return '<div class="r7-wow" role="img" aria-label="' + esc(DIM.map(function (d, i) { return d[0] + ' ' + p.chart[i][0] + '% ' + L('to', 'auf') + ' ' + p.chart[i][1] + '%, ' + L('target', 'Ziel') + ' ' + d[2] + '%'; }).join('; ')) + '">' + DIM.map(function (d, i) {
      return '<div><div class="r7-wow__b"><i style="height:' + p.chart[i][0] + '%;background:' + d[1] + ';opacity:.42"></i><i style="height:' + p.chart[i][1] + '%;background:' + d[1] + '"></i><u style="bottom:' + d[2] + '%"><span>✦ ' + d[2] + '%</span></u></div><b>' + d[0] + '</b><small>' + p.chart[i][0] + '% → ' + p.chart[i][1] + '%</small></div>';
    }).join('') + '</div>';
  }

  // ---------- shell ----------
  var NAV = [['dash', L('Dashboard', 'Dashboard')], ['search', L('Candidates', 'Kandidaten')], ['pool', 'Talent Pool'], ['board', 'Job Board'], ['', L('Messages', 'Nachrichten')], ['', L('Calendar', 'Kalender')], ['-'], ['', 'Alignment'], ['decision', L('Decisions', 'Entscheidungen')], ['', 'Ways of Working (WoW)'], ['', L('Reports', 'Berichte')], ['ai:ask', 'Higherd AI']];
  function shell(title, sub, body, act) {
    return '<div class="r7-app"><aside class="r7-side"><img src="/assets/img/logo.svg?v=8" alt="Higherd" width="112" height="36"><nav aria-label="' + L('Demo app', 'Demo-App') + '"><ul>' + NAV.map(function (n) {
      if (n[0] === '-') return '<li class="r7-side__hr" aria-hidden="true"></li>';
      return '<li>' + (n[0] ? '<button type="button" data-a="' + (n[0].indexOf(':') > 0 ? n[0] : 'go:' + n[0]) + '"' + (n[0] === act ? ' aria-current="page"' : '') + '>' + esc(n[1]) + '</button>' : '<span>' + esc(n[1]) + '</span>') + '</li>';
    }).join('') + '</ul></nav></aside><div class="r7-main"><header class="r7-head"><div><h3 tabindex="-1" id="r7-title">' + esc(title) + '</h3><p>' + esc(sub) + '</p></div><div class="r7-head__r"><button type="button" class="r7-aibtn" data-a="ai:situation">✦ Higherd AI</button><span class="r7-who"><img src="/assets/img/uc07/gerda.webp" alt="" width="36" height="36"><span><b>Gerda Maybach</b><small>' + L('Project Leader · GC Holding', 'Projektleiterin · GC Holding') + '</small></span></span></div></header><div class="r7-body">' + body + '</div></div></div>';
  }

  // ---------- views ----------
  function dash() {
    var sel = both(S.sel), st = S.ok ? 2 : sel ? 1 : 0;
    var top = [[L('Similar project reference view', 'Vergleichsprojekt'), L('148 people listed. A 15 FTE capacity gap.', '148 erfasste Personen. 15 FTE Kapazitätslücke.'), L('Assessment + client workshop · Reallocation, automation and reliable cover', 'Assessment und Workshop · Umverteilung, Automatisierung, verlässliche Vertretung'), b(L('View case evidence', 'Fallnachweise ansehen'), 'gate') + b(L('Define requirements', 'Anforderungen definieren'), 'ai:derive', 'r7-b--p')],
      [L('Recruiting · Railway Electrification Project', 'Recruiting · Bahnelektrifizierung'), L('Review the two hiring recommendations', 'Prüfen Sie die zwei Einstellungsvorschläge'), L('Gerda can now approve both hires for automation and project management.', 'Gerda kann jetzt beide Einstellungen für Automatisierung und Projektmanagement freigeben.'), b(L('Change a selection', 'Auswahl ändern'), 'go:pool') + b(L('Approve both hires', 'Beide Einstellungen freigeben'), 'approve', 'r7-b--p')],
      [L('Recruiting · Railway Electrification Project', 'Recruiting · Bahnelektrifizierung'), L('Both hires approved. Agility target reached.', 'Beide Einstellungen freigegeben. Agility-Ziel erreicht.'), L('Automation and daily project coordination now have named owners.', 'Automatisierung und tägliche Projektkoordination haben jetzt verantwortliche Personen.'), b(L('Continue with Higherd AI', 'Weiter mit Higherd AI'), 'ai:ask', 'r7-b--p')]][st];
    var agl = S.ok
      ? '<button type="button" class="r7-dim r7-dim--done" style="--c:#D12EA0" data-a="reward" aria-label="' + L('Agility, 2 of 2, target reached. Open the card', 'Agility, 2 von 2, Ziel erreicht. Karte öffnen') + '"><span class="r7-dim__n">Agility</span><small>' + L('Automation and PMO cover', 'Automatisierung und PMO') + '</small>' + semi(100, '#D12EA0', 1) + '<strong>' + L('2 of 2', '2 von 2') + '</strong><b>' + L('Agility target reached', 'Agility-Ziel erreicht') + '</b><span class="r7-dim__g">' + L('Both hires approved', 'Beide Einstellungen freigegeben') + '</span><span class="r7-dim__t">' + (played ? L('Open card', 'Karte öffnen') : L('Open your completed card', 'Öffnen Sie Ihre erreichte Karte')) + ' →</span></button>'
      : '<div class="r7-dim" style="--c:#D12EA0"><span class="r7-dim__n">Agility</span><small>' + L('Reported change · Points', 'Berichtete Änderung · Punkte') + '</small>' + semi(45, '#D12EA0', 1) + '<strong>' + L('+45 pts', '+45 Pkt.') + '</strong><b>' + (sel ? L('Agility target', 'Agility-Ziel') : L('Agility improvement', 'Verbesserung Agility')) + '</b><span class="r7-dim__g">' + (sel ? L('Hiring decision pending', 'Einstellungsentscheidung offen') : L('Measurement period to confirm', 'Messzeitraum noch zu bestätigen')) + '</span><span class="r7-dim__t">' + L('Clear responsibilities and named support cover', 'Klare Zuständigkeiten und benannte Vertretung') + '</span></div>';
    var eff = '<div class="r7-dim" style="--c:#0A7CFF"><span class="r7-dim__n">Efficiency</span><small>' + L('Reported change · Points', 'Berichtete Änderung · Punkte') + '</small>' + semi(70, '#0A7CFF', 1) + '<strong>' + L('+70 pts', '+70 Pkt.') + '</strong><b>' + L('Efficiency improvement', 'Verbesserung Efficiency') + '</b><span class="r7-dim__g">' + L('Measurement period to confirm', 'Messzeitraum noch zu bestätigen') + '</span><span class="r7-dim__t">' + L('Redistribute work and reduce manual administration', 'Arbeit umverteilen, manuelle Verwaltung verringern') + '</span></div>';
    var six = '<div class="r7-six"><h4>' + L('All six dimensions', 'Alle sechs Dimensionen') + '</h4><p class="r7-sm">' + L('Reported changes · No starting values', 'Berichtete Änderungen · Ohne Ausgangswerte') + '</p><ul>' + [['D&I', L('Reported', 'Berichtet'), '+2', '#FF8330'], ['L&D', L('Reported', 'Berichtet'), '+11', '#0B9A59'], ['Efficiency', L('Reported', 'Berichtet'), '+70', '#0A6DE0', 1], ['Agility', L('Reported', 'Berichtet'), '+45', '#C0268F', 1], ['ESAT', L('Not supplied', 'Nicht geliefert'), L('Open', 'Offen'), '#4500A8'], ['ESG', L('Label review', 'Bezeichnung in Prüfung'), '+20 / +2', '#A50F47']].map(function (d) { return '<li' + (d[4] ? ' class="is-on"' : '') + '><b>' + d[0] + '</b><span>' + d[1] + '</span><strong style="color:' + d[3] + '">' + d[2] + (/^\+\d+$/.test(d[2]) ? L(' pts', ' Pkt.') : '') + '</strong></li>'; }).join('') + '</ul></div>';
    var facts = [[L('People listed', 'Erfasste Personen'), L('148 people', '148 Personen'), L('Project register count', 'Personen im Projektregister'), ''], [L('Capacity gap', 'Kapazitätslücke'), '15 FTE', L('Assessment and workshop finding', 'Ergebnis aus Assessment und Workshop'), ''], [L('Already hired', 'Bereits besetzt'), L('2 roles', '2 Rollen'), L('External planner + contracted PM', 'Externe Planung und PM unter Vertrag'), 'o'], [[L('Additional profiles', 'Zusätzliche Profile'), L('Selected for hire', 'Zur Einstellung ausgewählt'), L('Hires confirmed', 'Bestätigte Einstellungen')][st], L('2 roles', '2 Rollen'), [L('Power Platform Developer + PMO working student', 'Power Platform Developer und Werkstudium PMO'), L('Two profiles ready for decision', 'Zwei Profile zur Entscheidung'), L('Automation and coordination staffed', 'Automatisierung und Koordination besetzt')][st], 'o']];
    var hires = st ? '<h4 class="r7-h">' + (S.ok ? L('Confirmed hires', 'Bestätigte Einstellungen') : L('Your hiring decision', 'Ihre Einstellungsentscheidung')) + '</h4><div class="r7-hires' + (S.ok ? ' is-ok' : '') + '">' + ROLE.map(function (r, i) { var p = P[S.sel[i]]; return '<div><small>' + esc(r.short) + '</small><b>' + esc(p.id + ' · ' + p.role) + '</b>' + (S.ok ? '' : '<button type="button" class="r7-link" data-a="report:' + S.sel[i] + '">' + L('View matching report', 'Matchingbericht ansehen') + ' →</button>') + '</div>'; }).join('') + '</div>'
      : '<h4 class="r7-h">' + L('Your next steps', 'Ihre nächsten Schritte') + '</h4><ol class="r7-steps">' + [[L('Review 15 FTE finding', 'Befund 15 FTE prüfen'), L('Uneven workload; missing deputies; unclear SAP utilisation', 'Ungleiche Auslastung, fehlende Vertretungen, unklare SAP-Auslastung'), 'ai:situation'], [L('Map tasks and skills', 'Aufgaben und Kompetenzen zuordnen'), L('Two role profiles; language gates; eight candidate references', 'Zwei Rollenprofile, Sprachanforderungen, acht Kandidatenprofile'), 'ai:derive'], [L('Review the role mix', 'Rollenmix prüfen'), L('Automation + defined student support', 'Automatisierung und definiertes Werkstudium'), 'go:brief']].map(function (s, i) { return '<li><button type="button" data-a="' + s[2] + '"><i>' + (i + 1) + '</i><b>' + s[0] + '</b><span>' + s[1] + '</span></button></li>'; }).join('') + '</ol>';
    return shell(L('Gerda, here is your project workforce.', 'Gerda, das ist Ihr Projektteam.'), L('GC Holding · Project Leader · Similar project reference view', 'GC Holding · Projektleiterin · Vergleichsprojekt'),
      '<div class="r7-top"><div><small>' + top[0] + '</small><h4>' + top[1] + '</h4><p>' + top[2] + '</p></div><div class="r7-row">' + top[3] + '</div></div>' +
      '<div class="r7-h2"><div><h4>' + L('Reported changes', 'Berichtete Änderungen') + '</h4><p class="r7-sm">' + L('Change in points · Client baselines hidden · Source: supplied case', 'Änderung in Punkten · Ausgangswerte verborgen · Quelle: gelieferter Fall') + '</p></div><button type="button" class="r7-link" data-a="gate">' + L('View measurement details', 'Messdetails ansehen') + ' ↗</button></div>' +
      '<div class="r7-dims">' + agl + eff + six + '</div><div class="r7-h2"><h4>' + L('Case facts', 'Fallzahlen') + '</h4><p class="r7-sm">' + L('148 is a headcount register, not FTE', '148 ist eine Personenzahl, keine FTE') + '</p></div>' +
      '<div class="r7-facts">' + facts.map(function (f) { return '<div><small>' + f[0] + '</small><b class="' + f[3] + '">' + f[1] + '</b><p>' + f[2] + '</p><button type="button" class="r7-link" data-a="gate">' + L('Review evidence', 'Nachweis ansehen') + ' ↗</button></div>'; }).join('') + '<button type="button" class="r7-facts__ai" data-a="ai:ask"><small>' + L('Ask Higherd AI', 'Higherd AI fragen') + '</small><b>✦ Higherd AI</b><span>' + L('Which tasks and skills are missing?', 'Welche Aufgaben und Kompetenzen fehlen?') + '</span></button></div>' + hires, 'dash');
  }
  function briefView(r) {
    var o = ROLE[r];
    return shell(L('Job requirements · ', 'Stellenanforderungen · ') + o.short, L('Railway Electrification Project · GC Holding · Demo', 'Bahnelektrifizierung · GC Holding · Demo'),
      '<div class="r7-post"><div><h4>' + esc(o.short) + '</h4><p class="r7-sm">' + o.code + ' · ' + (S.posted[r] ? L('Posted', 'Veröffentlicht') : L('Proposed role', 'Vorgeschlagene Rolle')) + ' · ' + L('Draft planning', 'Planungsstand') + ' ' + (U.de ? o.h.replace('/week', '/Woche') : o.h) + ' · ' + L('Roles needed: 2', 'Benötigte Rollen: 2') + '</p></div><div class="r7-row">' +
        (S.posted[r] ? '<span class="r7-done">✓ ' + L('Posted', 'Veröffentlicht') + '</span>' + b(S.posted[1 - r] ? L('Open Job Board', 'Job Board öffnen') : L('Next: the other role', 'Weiter zur anderen Rolle'), S.posted[1 - r] ? 'go:board' : 'brief:' + (1 - r), 'r7-b--p') : '<button type="button" class="r7-postjob" data-a="post:' + r + '">' + L('Post job', 'Stelle veröffentlichen') + '</button>') +
        b(r ? L('View Power Platform Developer brief', 'Profil Power Platform Developer') : L('View working student brief', 'Werkstudentenprofil'), 'brief:' + (1 - r)) + '</div></div>' +
      '<div class="r7-salesrow"><p>' + L('Questions about this role before you post?', 'Fragen zur Stelle vor der Veröffentlichung?') + '</p>' + sales(o.short) + '</div>' + brief(r, 'd' + r, true), 'board');
  }
  function board() {
    var jobs = ROLE.map(function (r, i) { return [r.job, r.short, r.area + ' · 4 coded profiles', r.board, S.posted[i], 'brief:' + i]; }).concat(CEJOBS.map(function (c) { return [c[0], c[1], c[2] + ' · 1 coded profile', ['Team: ' + c[3], 'Studies: Civil engineering', 'Experience: 3 to 5 years'], null, '']; }));
    return shell('Job Board', L('Explore role requirements and the talent connected to each opportunity.', 'Rollenanforderungen und passende Profile je Stelle.'),
      '<div class="r7-h2"><h4>' + (both(S.posted) ? L('Both jobs are posted', 'Beide Stellen sind veröffentlicht') : L('Post both railway jobs to search for candidates', 'Veröffentlichen Sie beide Bahnstellen, um zu suchen')) + '</h4>' + (both(S.posted) ? b(L('Search candidates', 'Personensuche öffnen'), 'go:search', 'r7-b--p') : b(L('Open job requirements', 'Stellenanforderungen öffnen'), 'go:brief', 'r7-b--p')) + '</div><div class="r7-jobs">' + jobs.map(function (j) {
        return '<div><span class="r7-tagj' + (j[4] ? ' is-on' : '') + '">' + (j[4] ? L('Posted', 'Veröffentlicht') : j[4] === false ? L('Draft', 'Entwurf') : L('Opportunity', 'Stelle')) + '</span><small>JOB ' + j[0] + '</small><b>' + esc(j[1]) + '</b><p class="r7-sm" lang="en">' + esc(j[2]) + '</p><ul lang="en">' + j[3].map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><div class="r7-row">' + (j[5] ? b(L('View job', 'Stelle ansehen'), j[5]) : '') + b(L('View talent', 'Profile ansehen'), both(S.posted) ? 'go:pool' : 'go:brief', 'r7-b--p') + '</div></div>';
      }).join('') + '</div>', 'board');
  }
  function list(kind) {
    var src = (kind === 'results' ? RAIL : P).slice().sort(function (a, c) { return c.overall - a.overall || c.skills - a.skills || a.id.localeCompare(c.id); });
    var got = src.filter(function (p) { return filter.f === 'all' || p[filter.f] >= filter.m; });
    var F = [['overall', L('Overall role match', 'Rollenmatch gesamt')], ['skills', L('Task skills', 'Fachkompetenzen')], ['wow', L('Ways of Working', 'Ways of Working')]];
    var H = { search: [L('Candidates', 'Kandidaten'), L('Find candidates, review their profiles and move selected candidates to your Talent Pool.', 'Finden Sie Kandidaten, prüfen Sie Profile und nutzen Sie den Talent Pool.'), L('Matching candidates', 'Passende Kandidaten'), b(L('Show railway matches', 'Bahn-Treffer anzeigen'), 'go:results', 'r7-b--p')], results: [L('Candidates', 'Kandidaten'), L('Eight profiles match the two railway jobs.', 'Acht Profile passen zu den zwei Bahnstellen.'), L('Search results', 'Suchergebnisse'), b(L('Open Talent Pool', 'Talent Pool öffnen'), 'go:pool', 'r7-b--p')], pool: ['Talent Pool', L('Open a profile or go straight to its individual matching report.', 'Öffnen Sie ein Profil oder direkt den Matchingbericht.'), 'Talent Pool', b(L('Explore Job Board', 'Job Board ansehen'), 'go:board')] }[kind];
    return shell(H[0], H[1], '<div class="r7-h2"><h4>' + H[2] + '</h4>' + H[3] + '</div><div class="r7-filter" role="group" aria-label="' + L('Minimum match', 'Mindestwert') + '"><div class="r7-filter__t"><b>' + L('Minimum match', 'Mindestwert') + '</b><button type="button" class="r7-fb" data-a="filter:all:0" aria-pressed="' + (filter.f === 'all') + '">' + L('Show all', 'Alle anzeigen') + '</button></div>' + F.map(function (f) {
      return '<div><span>' + f[1] + '</span>' + [85, 90, 95].map(function (m) { return '<button type="button" class="r7-fb" data-a="filter:' + f[0] + ':' + m + '" aria-pressed="' + (filter.f === f[0] && filter.m === m) + '" aria-label="' + f[1] + ' ' + L('at least', 'mindestens') + ' ' + m + '%">≥' + m + '%</button>'; }).join('') + '</div>';
    }).join('') + '<p class="r7-sm">' + L('Team targets show projected Ways of Working attainment.', 'Teamziele zeigen die projizierte Erreichung von Ways of Working.') + '</p></div><p class="r7-sm" role="status">' + got.length + ' ' + L('of', 'von') + ' ' + src.length + ' ' + L('profiles', 'Profilen') + '</p><div class="r7-people">' + (got.length ? got.map(function (p) {
      var i = P.indexOf(p), rail = p.kind !== 'CE', on = S.sel.indexOf(i) >= 0;
      return '<article class="r7-person' + (on ? ' is-sel' : '') + '" aria-label="' + esc(p.id + ' ' + p.role) + '"><div class="r7-person__t"><span class="r7-av r7-av--' + p.kind + '" aria-hidden="true">' + p.kind + '</span><span class="r7-mini">' + semi(p.overall, '#12B76A') + '<b>' + p.overall + '%</b><small>' + L('Overall role match', 'Rollenmatch gesamt') + '</small></span></div><h5>' + p.id + '</h5><p>' + esc(p.role) + '</p><p class="r7-sm" lang="en">' + esc(p.line) + '</p><ul class="r7-chips"><li>Job ' + p.job + '</li><li>' + L('In Talent Pool', 'Im Talent Pool') + '</li>' + (on ? '<li class="is-on">✓ ' + L('Selected', 'Ausgewählt') + '</li>' : '') + '</ul><div class="r7-md"><small>' + L('Match details', 'Matchdetails') + '</small><b class="g">' + p.skills + '% ' + L('task skills', 'Fachkompetenz') + '</b><b>' + p.wow + '% ' + L('team targets', 'Teamziele') + '</b></div><div class="r7-row">' + b(L('View profile', 'Profil ansehen'), 'profile:' + i + ':' + kind) + (rail ? b(L('View matching report', 'Matchingbericht'), 'report:' + i + ':' + kind, 'r7-b--p') : '') + '</div></article>';
    }).join('') : '<p>' + L('No matches. Choose “Show all” to reset.', 'Keine Treffer. Wählen Sie „Alle anzeigen“.') + '</p>') + '</div>', kind === 'pool' ? 'pool' : 'search');
  }
  function backTo() { return b('← ' + (origin === 'pool' ? L('Back to Talent Pool', 'Zurück zum Talent Pool') : L('Back to candidates', 'Zurück zu den Kandidaten')), 'go:' + origin); }
  function profile(i) {
    var p = P[i], li = function (a, c) { return '<ul class="r7-chips ' + c + '">' + a.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
    if (p.kind === 'CE') return shell(L('Talent profile · ', 'Talentprofil · ') + p.id, L('Railway Electrification Project · Workforce Intelligence', 'Bahnelektrifizierung · Workforce Intelligence'), '<div class="r7-row">' + backTo() + '</div><div class="r7-panel"><h4>' + p.id + '</h4><p>' + esc(p.role) + ' · ' + p.overall + '% ' + L('role match', 'Rollenmatch') + '</p><p lang="en">' + esc(p.line) + '</p><ul class="r7-chips"><li>Job ' + p.job + '</li><li lang="en">' + esc(p.area) + '</li><li>' + L('Fictional profile', 'Fiktives Profil') + '</li></ul><p class="r7-sm">' + L('This profile belongs to another opportunity and cannot be selected for the two railway jobs.', 'Dieses Profil gehört zu einer anderen Stelle und kann für die zwei Bahnstellen nicht ausgewählt werden.') + '</p></div>', 'pool');
    return shell(L('Candidate profile · ', 'Kandidatenprofil · ') + p.id, L('Railway Electrification Project · Workforce Intelligence', 'Bahnelektrifizierung · Workforce Intelligence'),
      '<div class="r7-row r7-row--s">' + backTo() + '<span class="r7-row">' + b(L('Job requirements', 'Stellenanforderungen'), 'brief:' + (p.kind === 'IT' ? 0 : 1)) + b(L('Matching report', 'Matchingbericht'), 'report:' + i + ':' + origin, 'r7-b--p') + '</span></div>' +
      '<div class="r7-panel r7-prof"><span class="r7-av r7-av--' + p.kind + '" aria-hidden="true">' + p.kind + '</span><div><h4>' + p.id + '</h4><p>' + esc(p.role) + '</p><span class="r7-mini r7-mini--l">' + semi(p.overall, '#12B76A') + '<b>' + p.overall + '%</b><small>' + L('Role match', 'Rollenmatch') + '</small></span><h5>' + L('Professional summary', 'Kurzprofil') + '</h5><p lang="en">' + esc(p.summary) + '</p>' + li(p.chips, '') + '</div></div>' +
      '<div class="r7-panel"><h4>' + L('Career history', 'Werdegang') + '</h4><div class="r7-two"><div><h5>' + L('General skills', 'Allgemeine Kompetenzen') + '</h5>' + li(p.gen, 'is-li') + '</div><div><h5>' + L('Task-related skills', 'Fachliche Kompetenzen') + '</h5>' + li(p.task, 'is-gr') + '</div><div><h5>' + L('Experience', 'Berufserfahrung') + '</h5><ol class="r7-tl" lang="en">' + p.exp.map(function (x) { return '<li><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small><p>' + esc(x[2]) + '</p></li>'; }).join('') + '</ol><h5>' + L('Education', 'Studium und Ausbildung') + '</h5><ol class="r7-tl" lang="en"><li>' + p.edu.map(function (x, k) { return k ? '<small>' + esc(x) + '</small>' : '<b>' + esc(x) + '</b>'; }).join('') + '</li></ol></div><div><h5 lang="en">' + esc(p.langT) + '</h5><p lang="en">' + p.lang.map(esc).join('<br>') + '</p><h5>' + L('Gerda’s interview question', 'Gerdas Interviewfrage') + '</h5><p lang="en">' + esc(p.q) + '</p></div></div></div>', 'pool');
  }
  function table(t, rows, n1, n2, r) {
    var n = rows.filter(function (x) { return x[2]; }).length;
    return '<div class="r7-panel r7-tab"><h4>' + t + '</h4><p class="r7-sm">' + n + ' ' + L('of', 'von') + ' ' + rows.length + ' ' + L('verified', 'geprüft') + '</p><table><thead><tr><th scope="col">' + n1 + '</th><th scope="col">' + n2 + '</th><th scope="col">' + L('Verification', 'Prüfung') + '</th></tr></thead><tbody>' + rows.map(function (x, k) {
      var q = '';
      if (x[3] && r !== undefined) D.skills[r].forEach(function (s) { if (s[1] === x[0]) q = s[3]; });
      return '<tr class="v-' + (x[2] || 'n') + '"><th scope="row" lang="en">' + esc(x[0]) + '</th><td lang="en">' + (q ? '<details><summary lang="' + (U.de ? 'de' : 'en') + '">' + L('Interview question', 'Interviewfrage') + ' ↻</summary>' + esc(q) + '</details>' : esc(x[1])) + '</td><td>' + ver(x[2]) + '</td></tr>';
    }).join('') + '</tbody></table></div>';
  }
  function report(i) {
    var p = P[i], r = p.kind === 'IT' ? 0 : 1, on = S.sel[r] === i;
    var sk = L('Task skill', 'Kompetenz'), cd = L('Candidate details', 'Angaben');
    var selB = S.ok ? '<span class="r7-done">' + L('Decision recorded', 'Entscheidung erfasst') + '</span>' : on ? '<span class="r7-done">✓ ' + L('Selected for dashboard', 'Für das Dashboard ausgewählt') + '</span>' : b(L('Select for dashboard', 'Für das Dashboard auswählen') + ' →', 'select:' + i, 'r7-b--p');
    return shell(L('Matching report · ', 'Matchingbericht · ') + p.id, L('Railway Electrification Project · Workforce Intelligence', 'Bahnelektrifizierung · Workforce Intelligence'),
      '<div class="r7-row r7-row--s">' + backTo() + b(L('View profile', 'Profil ansehen'), 'profile:' + i + ':' + origin) + '</div><div class="r7-panel r7-rep"><div><span class="r7-av r7-av--' + p.kind + '" aria-hidden="true">' + p.kind + '</span><div><h4>' + p.id + '</h4><p>' + esc(p.sub) + '</p><p class="r7-sm">' + L('The score models role fit. Exercise rows show suggested tasks. Verification marks illustrate the assessment workflow.', 'Der Wert modelliert die Rollenpassung. Übungszeilen zeigen vorgeschlagene Aufgaben. Prüfmarken veranschaulichen den Prüfablauf.') + '</p><span class="r7-ill">' + L('Illustrative assessment', 'Beispielhafte Bewertung') + '</span><p class="r7-cap">' + L('Verification methods · Interview and assignment checks are simulated', 'Prüfarten · Interview- und Aufgabenprüfungen sind simuliert') + '</p><p class="r7-row">' + ['A', 'I', 'S'].map(function (k) { return '<span class="r7-ver r7-ver--' + VER[k][1] + '">' + VER[k][0] + VER[k][2] + '</span>'; }).join('') + '</p></div></div><div class="r7-rep__r"><div class="r7-rings">' + [[p.overall, '#F0701E', L('Overall role match', 'Rollenmatch gesamt'), p.points[0]], [p.skills, '#0B9A59', L('Task skills match', 'Fachkompetenzen'), p.points[1]], [p.wow, '#4500A8', L('Team target attainment', 'Teamziele erreicht'), L('Projected from an 81% baseline', 'Projiziert ab 81 %')]].map(function (x) { return '<div><small>' + x[2] + '</small>' + ring(x[0], x[1], x[0] + '%') + '<span lang="en">' + esc(x[3]) + '</span></div>'; }).join('') + '</div>' + selB + '</div></div>' +
      '<div class="r7-cols">' + table(L('Key Requirements Match', 'Wichtige Anforderungen'), p.rkey, L('Job requirement', 'Anforderung'), cd, r) +
      '<div class="r7-panel"><h4>' + L('Ways of Working · Team projection', 'Ways of Working · Teamprojektion') + '</h4><p class="r7-sm r7-leg"><span><i style="opacity:.42"></i>' + L('Initial', 'Ausgang') + '</span><span><i></i>' + L('Projected with role', 'Mit Rolle projiziert') + '</span><span>✦ ' + L('North Star target', 'North-Star-Ziel') + '</span></p>' + wow(p) + p.chartNote.map(function (n) { return '<p class="r7-sm" lang="en">' + esc(n) + '</p>'; }).join('') + '</div>' +
      table(L('Task Related Skills', 'Fachliche Kompetenzen'), p.rtask, sk, cd, r) + table(L('General Skills', 'Allgemeine Kompetenzen'), p.rgen, L('General skill', 'Kompetenz'), cd, r) + table(L('Software Matching', 'Software'), p.rsoft, 'Software', cd) + table(L('Language Requirements', 'Sprachanforderungen'), p.rlang, L('Required level', 'Niveau'), cd) + '</div>' + (p.redu ? '<div class="r7-panel"><h4>' + L('Education', 'Studium und Ausbildung') + '</h4><p lang="en">' + esc(p.redu) + '</p></div>' : ''), 'pool');
  }
  function all() {
    var V = [[L('Dashboard', 'Dashboard'), 'go:dash'], [L('Describe the situation', 'Situation beschreiben'), 'ai:ask'], [L('How AI defines the jobs', 'Wie die KI Stellen ableitet'), 'ai:derive'], [L('Job requirements', 'Stellenanforderungen'), 'go:brief'], ['Job Board', 'go:board'], [L('Candidate search', 'Personensuche'), 'go:search'], ['Talent Pool', 'go:pool'], [L('Candidate profiles', 'Kandidatenprofile'), 'profile:0:pool'], [L('Matching reports', 'Matchingberichte'), 'report:0:pool'], [L('Hiring decision', 'Einstellungsentscheidung'), 'go:decision'], [L('View the full AI work', 'Vollständige KI-Auswertung'), 'gate']];
    return '<div class="r7-all"><h3 tabindex="-1" id="r7-title">' + L('All demo views', 'Alle Demoansichten') + '</h3><p>' + L('Open a station or continue the AI conversation.', 'Öffnen Sie eine Station oder setzen Sie das KI-Gespräch fort.') + '</p><div>' + V.map(function (v) { return b(v[0], v[1]); }).join('') + '</div></div>';
  }

  // ---------- Higherd AI panel ----------
  var Q0 = L('Where is my team stretched, and what should I hire for first?', 'Wo ist mein Team überlastet, und was sollte ich zuerst besetzen?');
  var A = {
    reg: L('The register lists 148 people. The workshop found a 15 FTE capacity gap. Engineers still chase approvals and cover handovers. Start by giving each of those jobs an owner.', 'Im Register stehen 148 Personen. Der Workshop ergab eine Kapazitätslücke von 15 FTE. Ingenieure haken weiter Freigaben nach und übernehmen Übergaben. Geben Sie zuerst jeder dieser Aufgaben eine verantwortliche Person.'),
    both: L('The Power Platform Developer builds and tests recurring workflows. The working student follows up decisions and hands over open actions. Both are essential to cover this work.', 'Der Power Platform Developer baut und testet wiederkehrende Abläufe. Das Werkstudium verfolgt Beschlüsse und übergibt offene Punkte. Beide sind nötig, um diese Arbeit abzudecken.'),
    dec: L('Read each individual matching report and select one person for each posted job. Both names appear on Gerda’s dashboard. Confirm both hires there.', 'Lesen Sie die einzelnen Matchingberichte und wählen Sie je veröffentlichter Stelle eine Person. Beide Namen erscheinen auf Gerdas Dashboard. Bestätigen Sie dort beide Einstellungen.'),
    imp: L('Compare engineering time spent chasing approvals, open actions after handover and hours released with the workshop baseline. Both hires cover the two responsibilities. The wider 15 FTE gap still needs measurement.', 'Vergleichen Sie Ingenieurzeit für Freigaben, offene Punkte nach Übergaben und frei gewordene Stunden mit dem Ausgangswert aus dem Workshop. Beide Einstellungen decken die zwei Aufgaben ab. Die Lücke von 15 FTE muss weiter gemessen werden.'),
    none: L('This guided conversation covers workload, role responsibilities, matching reports and the dashboard decision. Choose one of those topics or ask a related question.', 'Dieses geführte Gespräch behandelt Auslastung, Rollen, Matchingberichte und die Entscheidung im Dashboard. Wählen Sie eines dieser Themen oder stellen Sie eine passende Frage.')
  };
  function answer(q) {
    if (/approve.*hire|confirm|decision|select|report|candidate|bestätig|freigeben|entscheid|matchingbericht|kandidat/i.test(q)) return A.dec;
    if (/measur|impact|track|hours returned|wirkung|messen/i.test(q)) return A.imp;
    if (/(both|student|specialist|roles?\b|own|coordination|automation|beide|rolle|aufgaben|werkstud|übernimmt)/i.test(q) && !/first|stretched|gap|zuerst|überlast|lücke/i.test(q)) return A.both;
    if (/stretched|workload|team|gap|capacity|hire|workshop|148|15|handover|approval|meeting|leave|absen|delay|überlast|auslast|lücke|kapazit|übergabe|freigabe|abwesen|urlaub|besprech/i.test(q)) return A.reg;
    return A.none;
  }
  function stop() { clearTimeout(timer); if (rec) { var r = rec; rec = null; r.onend = r.onerror = r.onresult = null; try { r.abort(); } catch (e) { /* already stopped */ } } }
  function bub(w, t, c) { return '<div class="r7-bub ' + (c || '') + '"><small>' + w + '</small><p>' + esc(t) + '</p></div>'; }
  var gateB = function () { return b(L('View the full AI work', 'Vollständige KI-Auswertung'), 'gate') + '<p class="r7-lockn">' + L('With an appointment', 'Mit Termin') + '</p>'; };
  function aiHtml() {
    var h = '', k = ai.k;
    if (k === 'situation') h = '<h4>' + L('Your staffing situation', 'Ihre Personalsituation') + '</h4><p>' + L('Gerda, your register lists 148 people. The workshop identified a capacity gap of 15 full-time equivalents.', 'Gerda, im Projektregister stehen 148 Personen. Im Workshop wurde eine Kapazitätslücke von 15 Vollzeitäquivalenten ermittelt.') + '</p>' + bub('Higherd AI', L('Engineers chase approvals, and actions stall during leave. Let’s define two roles. The Power Platform Developer automates the handover. The Working Student, Project Management tracks decisions and deadlines.', 'Ingenieure haken Freigaben nach. Bei Abwesenheit bleiben offene Punkte liegen. Legen wir fest, was die Automatisierungsfachkraft und die studentische PMO-Kraft jeweils übernehmen.')) + ask(L('Describe your situation', 'Situation schildern')) + b(L('Get job requirements', 'Jobanforderungen abrufen'), 'ai:derive', 'r7-b--p') + gateB() + b(L('Stay on dashboard', 'Übersicht behalten'), 'ai:close', 'r7-b--q');
    if (k === 'ask') h = '<h4>' + L('What would you like to explore next?', 'Was möchten Sie als Nächstes klären?') + '</h4><p>' + L('Ask about a role, a matching report or the final decision on Gerda’s dashboard.', 'Fragen Sie nach einer Rolle, einem Matchingbericht oder der Einstellungsentscheidung im Dashboard.') + '</p>' + (S.chat.length ? bub(L('Last question', 'Letzte Frage'), S.chat[S.chat.length - 1][0], 'is-q') + bub('Higherd AI', S.chat[S.chat.length - 1][1]) : '') + ask(L('Describe your situation', 'Situation schildern')) + [Q0, L('How do I confirm both hires?', 'Wie bestätige ich beide Einstellungen?'), L('What does each hire own?', 'Wer übernimmt welche Aufgaben?'), L('How do we check the impact?', 'Wie messen wir die Wirkung?')].map(function (q) { return '<button type="button" class="r7-b" data-q="' + esc(q) + '">' + esc(q) + '</button>'; }).join('') + b(L('See how AI defines the jobs', 'Ableitung der Stellen ansehen'), 'ai:derive');
    if (k === 'listen') h = '<h4>' + L('Listening to Gerda', 'Gerda spricht') + '</h4><p>' + L('Ask about the workload, the roles or the two hires.', 'Fragen Sie nach Auslastung, Rollen oder den zwei Einstellungen.') + '</p><div class="r7-listen" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div><div class="r7-bub is-q"><small>Gerda Maybach</small><p id="r7-heard" aria-live="polite">' + L('Listening…', 'Hört zu …') + '</p></div>' + b(L('Finish question', 'Frage beenden'), 'ai:finish', 'r7-b--p') + b(L('Use text instead', 'Lieber tippen'), 'ai:ask');
    if (k === 'write') h = '<h4>' + L('Higherd AI is writing', 'Higherd AI schreibt') + '</h4><p>' + L('Reviewing your workshop findings and the job requirements.', 'Workshop-Ergebnisse und Anforderungen werden geprüft.') + '</p>' + bub(L('Your question', 'Ihre Frage'), ai.q, 'is-q') + dots() + b(L('Show the answer', 'Antwort anzeigen'), 'ai:answer', 'r7-b--p');
    if (k === 'answer') h = '<h4>Higherd AI</h4>' + bub(L('You', 'Sie'), ai.q, 'is-q') + bub('Higherd AI', ai.a) + b(L('Continue speaking with Higherd AI', 'Weiter mit Higherd AI sprechen'), 'ai:ask', 'r7-b--p') + (ai.a === A.reg ? b(L('Why do we need both roles?', 'Warum brauchen wir beide Rollen?'), 'ai:why') : '') + b(L('See how AI defines the jobs', 'Ableitung der Stellen ansehen'), 'ai:derive') + gateB() + b(L('Want to do more?', 'Möchten Sie mehr?'), 'ai:more');
    if (k === 'deriving') h = '<h4>' + L('Higherd AI is defining the jobs', 'Higherd AI leitet die Stellen ab') + '</h4><p>' + L('Mapping recurring work, ownership and interview checks.', 'Aufgaben, Zuständigkeiten und Interviewfragen werden zugeordnet.') + '</p>' + dots() + b(L('See tasks', 'Aufgaben ansehen') + ' →', 'ai:derived', 'r7-b--p');
    if (k === 'derived') h = '<h4>' + L('How Higherd AI defines the jobs', 'Wie Higherd AI die Stellen ableitet') + '</h4><p>' + L('Follow one delayed approval and one missing handover into the two job briefs.', 'Von einer verspäteten Freigabe und einer fehlenden Übergabe zu zwei Stellenprofilen.') + '</p><ol class="r7-der">' + [[L('Identify the work that stalls', 'Wo die Arbeit stockt'), L('Approvals wait when their owner is away. After meetings, actions can be left without an owner or a deadline.', 'Freigaben warten, wenn die zuständige Person fehlt. Nach Besprechungen bleiben Aufgaben ohne Verantwortliche oder Termin.')], [L('Give each task an owner', 'Jede Aufgabe bekommt eine Person'), L('The Power Platform Developer routes overdue approvals to a deputy. The working student records decisions, follows up deadlines and hands over open actions.', 'Der Power Platform Developer leitet überfällige Freigaben an die Vertretung. Das Werkstudium hält Beschlüsse fest, verfolgt Termine und übergibt offene Punkte.')], [L('Define the job requirements', 'Anforderungen festlegen'), L('The developer must test deputy routing in Power Automate and SharePoint. The working student must maintain an action register in Excel or Teams.', 'Der Developer testet die Vertretungsregel in Power Automate und SharePoint. Das Werkstudium pflegt ein Maßnahmenregister in Excel oder Teams.')]].map(function (x) { return '<li><b>' + x[0] + '</b><p>' + x[1] + '</p></li>'; }).join('') + '</ol><h5>' + L('Flip the skill to see the interview question.', 'Drehen Sie die Karte für die Interviewfrage um.') + '</h5>' + card(0, 3, 'ai') + b(L('Review job requirements', 'Stellenanforderungen prüfen'), 'go:brief', 'r7-b--p') + gateB() + b(L('Continue speaking with Higherd AI', 'Weiter mit Higherd AI sprechen'), 'ai:ask');
    if (k === 'more') h = '<h4>' + L('Want to do more?', 'Möchten Sie mehr?') + '</h4><p>' + L('Bring one open workforce question from your own project.', 'Bringen Sie eine offene Personalfrage aus Ihrem eigenen Projekt mit.') + '</p>' + sales(ROLE[0].short) + b(L('Continue speaking with Higherd AI', 'Weiter mit Higherd AI sprechen'), 'ai:ask', 'r7-b--p') + b(L('Review job requirements', 'Stellenanforderungen prüfen'), 'go:brief') + b(L('Book an appointment', 'Termin buchen'), 'book');
    return '<section class="r7-ai" aria-label="Higherd AI"><header><small>HIGHERD / WORKFORCE</small><h3 tabindex="-1" id="r7-ai-t">Higherd AI</h3><button type="button" data-a="ai:close" aria-label="' + L('Close Higherd AI', 'Higherd AI schließen') + '">✕</button></header><div class="r7-ai__b"><div class="r7-who"><img src="/assets/img/uc07/gerda.webp" alt="" width="40" height="40"><span><b>Gerda Maybach</b><small>' + L('Project Leader · Railway Electrification Project', 'Projektleiterin · Bahnelektrifizierung') + '</small></span></div><div aria-live="polite">' + h + '</div><p class="r7-ai__n">' + L('Guided demo conversation with sample answers.', 'Geführtes Demo-Gespräch mit Beispielantworten.') + '</p></div></section>';
  }
  function ask(label) {
    return '<form class="r7-ask"><label for="r7-q">' + label + '</label><textarea id="r7-q" rows="2" maxlength="400" placeholder="' + esc(L('Approvals wait when someone is on leave…', 'Freigaben bleiben liegen, wenn jemand fehlt …')) + '"></textarea><div><button type="submit" class="r7-b r7-b--p">' + L('Send', 'Senden') + '</button><button type="button" class="r7-b" data-a="ai:speak"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>' + L('Speak', 'Sprechen') + '</button></div><p class="r7-sm" id="r7-micn" role="status"></p></form>';
  }
  function setAi(k, o) { stop(); ai = k ? Object.assign({ k: k }, o || {}) : null; paint('ai'); }
  function askQ(q) {
    var a = answer(q);
    setAi('write', { q: q, a: a });
    timer = setTimeout(function () { reply(q, a); }, RM.matches ? 0 : 1600);
  }
  function reply(q, a) { S.chat = S.chat.concat([[q, a]]).slice(-8); save(); setAi('answer', { q: q, a: a }); }
  function derive() { setAi('deriving'); timer = setTimeout(function () { setAi('derived'); }, RM.matches ? 0 : 2600); }
  function speak() {
    var R = window.SpeechRecognition || window.webkitSpeechRecognition, n = $('#r7-micn', host);
    function no(t) { if (!ai || ai.k !== 'ask') setAi('ask'); var m = $('#r7-micn', host); if (m) m.textContent = t; var f = $('#r7-q', host); if (f) f.focus({ preventScroll: true }); }
    if (!R) { if (n) n.textContent = L('Speech input is not available in this browser. Please type your question.', 'Spracheingabe ist in diesem Browser nicht verfügbar. Bitte tippen Sie Ihre Frage.'); return; }
    setAi('listen');
    var r = new R(), heard = ''; rec = r; r.lang = U.de ? 'de-DE' : 'en-GB'; r.interimResults = true;
    r.onresult = function (e) {
      heard = [].map.call(e.results, function (x) { return x[0].transcript; }).join(' ').trim();
      var t = $('#r7-heard', host); if (t) t.textContent = heard; ai.heard = heard;
      if (e.results[e.results.length - 1].isFinal) { stop(); askQ(heard); }
    };
    r.onerror = function () { rec = null; no(L('The microphone is not available. Please type your question.', 'Das Mikrofon ist nicht verfügbar. Bitte tippen Sie Ihre Frage.')); };
    r.onend = function () { if (rec === r) { rec = null; if (heard) askQ(heard); else no(L('No speech was detected. Try again or type your question.', 'Es wurde nichts erkannt. Versuchen Sie es erneut oder tippen Sie.')); } };
    try { r.start(); } catch (e) { rec = null; no(L('The microphone is not available. Please type your question.', 'Das Mikrofon ist nicht verfügbar. Bitte tippen Sie Ihre Frage.')); }
  }

  // ---------- frame ----------
  var TABS = [['dash', L('Dashboard', 'Dashboard')], ['situation', L('01 Situation', '01 Situation')], ['brief', L('02 Requirements', '02 Anforderungen')], ['search', L('03 Candidates', '03 Talente')], ['decision', L('04 Decision', '04 Entscheidung')], ['all', L('All views', 'Ansichten')]];
  var CAPS = {
    dash: [L('Gerda’s workforce dashboard', 'Gerdas Teamübersicht'), L('Higherd AI explains where work is getting stuck.', 'Higherd AI zeigt, wo die Arbeit ins Stocken gerät.')],
    situation: [L('The project situation', 'Die Projektsituation'), L('Describe the situation by text or voice and open the requirements for both roles.', 'Schildern Sie die Situation per Text oder Sprache und öffnen Sie die Anforderungen beider Rollen.')],
    brief: [L('Post each role', 'Beide Stellen einzeln veröffentlichen'), L('Review skills and interview questions. Talk to sales or post the job.', 'Prüfen Sie Kompetenzen und Interviewfragen. Sprechen Sie mit dem Vertrieb oder veröffentlichen Sie die Stelle.')],
    search: [L('Find candidates for the railway team', 'Personen für das Bahnteam finden'), L('Filter the cards, open profiles and read the individual matching reports.', 'Filtern Sie die Karten, öffnen Sie Profile und lesen Sie die Matchingberichte.')],
    decision: [L('Gerda makes the final decision', 'Gerda trifft die Entscheidung'), L('Approve both hires on the dashboard, then open the completed Agility card.', 'Geben Sie beide Einstellungen im Dashboard frei und öffnen Sie dann die erreichte Agility-Karte.')],
    all: [L('All demo views', 'Alle Demoansichten'), L('Open a station or continue the AI conversation.', 'Öffnen Sie eine Station oder setzen Sie das KI-Gespräch fort.')]
  };
  function tab() { return view === 'dash' ? (ai && /ask|listen|write|answer/.test(ai.k) ? 'situation' : S.ok || both(S.sel) ? 'decision' : 'dash') : view === 'brief' || view === 'board' ? 'brief' : view === 'all' ? 'all' : 'search'; }
  function paint(focus) {
    var t = tab(), body = view === 'dash' ? dash() : view === 'brief' ? briefView(arg) : view === 'board' ? board() : view === 'profile' ? profile(arg) : view === 'report' ? report(arg) : view === 'all' ? all() : list(view);
    var sc = $('.r7-body', host), top = sc ? sc.scrollTop : 0, same = host.getAttribute('data-v') === view + arg;
    host.setAttribute('data-v', view + arg);
    host.innerHTML = '<div class="r7-tabs" role="group" aria-label="' + L('Demo steps', 'Demo-Schritte') + '">' + TABS.map(function (x) { return '<button type="button" data-a="tab:' + x[0] + '" aria-pressed="' + (x[0] === t) + '">' + x[1] + '</button>'; }).join('') + '</div><div class="r7-cap2"><h3>' + CAPS[t][0] + '</h3><p>' + L('Gerda Maybach · Project Leader', 'Gerda Maybach · Projektleiterin') + '</p><p>' + CAPS[t][1] + '</p></div><div class="r7-win"><div class="r7-winbar"><span>' + L('Higherd · demo data', 'Higherd · Demo-Daten') + '</span><button type="button" data-a="reset">' + L('Reset demo', 'Zurücksetzen') + '</button></div>' + (note ? '<p class="r7-note" role="status">' + note + '</p>' : '') + '<div class="r7-stage' + (ai ? ' has-ai' : '') + '">' + body + (ai ? aiHtml() : '') + '</div></div>';
    note = '';
    sc = $('.r7-body', host); if (sc) sc.scrollTop = same ? top : 0;
    var f = focus === 'ai' ? $(ai ? '#r7-ai-t' : '#r7-title', host) : focus ? $('#r7-title', host) : null;
    if (f) f.focus({ preventScroll: true });
    var win = $('.r7-win', host);
    if (focus && win && win.getBoundingClientRect().top < -40) win.scrollIntoView({ block: 'start' });
  }
  function go(v, a) {
    stop();
    if (/^(search|results|pool|profile|report)$/.test(v) && !both(S.posted)) { note = L('Post both jobs first. Then the candidate cards open.', 'Veröffentlichen Sie zuerst beide Stellen. Danach öffnen sich die Kandidatenkarten.'); v = 'brief'; a = undefined; }
    if (v === 'decision') { if (!both(S.sel)) { if (both(S.posted)) { note = L('Select one person for each role from the matching reports first.', 'Wählen Sie zuerst in den Matchingberichten je Rolle eine Person aus.'); v = 'pool'; } else return go('search'); } else v = 'dash'; }
    if (v === 'brief' && a === undefined) a = S.posted[0] && !S.posted[1] ? 1 : 0;
    view = v; arg = a === undefined ? null : a; ai = null; paint(true);
  }
  function act(s) {
    var m = s.split(':'), n = Number(m[1]);
    if (m[0] === 'go') go(m[1]);
    else if (m[0] === 'tab') { if (m[1] === 'situation') { view = 'dash'; arg = null; setAi('ask'); } else go(m[1]); }
    else if (m[0] === 'brief') go('brief', n);
    else if (m[0] === 'post') { S.posted[n] = true; save(); note = esc(ROLE[n].short) + ': ' + L('posted.', 'veröffentlicht.'); if (both(S.posted)) go('board'); else go('brief', 1 - n); }
    else if (m[0] === 'filter') { filter = { f: m[1], m: Number(m[2]) }; var id = s; paint(); var fb = $('[data-a="' + id + '"]', host); if (fb) fb.focus({ preventScroll: true }); }
    else if (m[0] === 'profile' || m[0] === 'report') { if (m[2]) origin = m[2]; go(m[0], n); }
    else if (m[0] === 'select') { S.sel[P[n].kind === 'IT' ? 0 : 1] = n; save(); if (both(S.sel)) { note = L('Both selections are on the dashboard.', 'Beide Auswahlen sind auf dem Dashboard.'); go('dash'); } else { note = P[n].id + ' ' + L('selected. Choose one person for the other role.', 'ausgewählt. Wählen Sie noch eine Person für die andere Rolle.'); go('pool'); } }
    else if (m[0] === 'approve') { if (both(S.sel)) { S.ok = true; save(); go('dash'); var c = $('[data-a="reward"]', host); if (c) c.focus({ preventScroll: true }); } }
    else if (m[0] === 'reward') reward();
    else if (m[0] === 'reset') { S = fresh(); save(); filter = { f: 'all', m: 0 }; go('dash'); ai = { k: 'situation' }; paint(); }
    else if (m[0] === 'gate') U.gate();
    else if (m[0] === 'book') { var bk = document.createElement('button'); bk.setAttribute('data-book', ''); bk.hidden = true; document.body.appendChild(bk); bk.click(); bk.remove(); }
    else if (m[0] === 'sales') U.contact(L('I would like to talk to sales about the roles in the Railway Electrification demo (UC07).', 'Ich möchte mit dem Vertrieb über die Rollen der Demo Bahnelektrifizierung (UC07) sprechen.'), false);
    else if (m[0] === 'ai') {
      var k = m[1];
      if (k === 'close') setAi(null);
      else if (k === 'derive') derive();
      else if (k === 'speak') speak();
      else if (k === 'finish') { var h = ai && ai.heard; if (h) { stop(); askQ(h); } else if (rec) { try { rec.stop(); } catch (e) { setAi('ask'); } } else setAi('ask'); }
      else if (k === 'answer') { clearTimeout(timer); reply(ai.q, ai.a); }
      else if (k === 'why') askQ(L('Why do we need both roles?', 'Warum brauchen wir beide Rollen?'));
      else setAi(k);
    }
  }
  host.addEventListener('click', function (e) {
    var q = e.target.closest('[data-q]:not([data-flip])'), x = e.target.closest('[data-a]');
    if (q) askQ(q.getAttribute('data-q')); else if (x) act(x.getAttribute('data-a'));
  });
  host.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = $('#r7-q', host), v = f.value.trim();
    if (v) askQ(v); else f.focus();
  });
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('[data-r7-go]');
    if (g) go('brief', 0);
    if (e.target.closest && e.target.closest('[data-r7-start]') && !(S.posted[0] || S.posted[1])) { view = 'dash'; arg = null; ai = { k: 'situation' }; paint(); }
  });

  // =========================================================
  // Agility reward (visual only). First opening of the completed card
  // in this tab plays the dark sequence; afterwards it opens completed.
  // =========================================================
  var box = document.createElement('dialog'), tm = [];
  box.className = 'r7-rw'; box.setAttribute('aria-labelledby', 'r7-rw-n'); document.body.appendChild(box);
  function clear() { tm.forEach(clearTimeout); tm = []; }
  box.addEventListener('close', function () { clear(); paint(); var c = $('[data-a="reward"]', host); if (c) c.focus({ preventScroll: true }); });
  box.addEventListener('click', function (e) { if (e.target === box || e.target.closest('[data-x]')) { if (box.close) box.close(); else box.removeAttribute('open'); } });
  function reward() {
    if (!S.ok) return;
    var play = !played && !RM.matches, len = Math.PI * 70, rays = '';
    played = true; write(WIN, true);
    for (var i = 0; i < 19; i++) { var a = Math.PI + Math.PI * i / 18, c = Math.cos(a), s = Math.sin(a), o = i % 2 ? 112 : 106; rays += '<line x1="' + (90 + c * 90).toFixed(1) + '" y1="' + (90 + s * 90).toFixed(1) + '" x2="' + (90 + c * o).toFixed(1) + '" y2="' + (90 + s * o).toFixed(1) + '" style="--i:' + i + ';stroke:' + ['#FFD88A', '#A855F7', '#FB8B3C'][i % 3] + '"/>'; }
    var msg = L('Congratulations, Gerda!', 'Glückwunsch, Gerda!');
    box.innerHTML = '<div class="r7-rwc ' + (play ? 'is-play' : 'is-end') + '"><button type="button" class="r7-dlg__x" data-x aria-label="' + L('Close', 'Schließen') + '">✕</button><div class="r7-rwc__h"><h2 id="r7-rw-n">' + L('Agility target', 'Agility-Ziel') + '</h2><span>DEMO</span><small>' + L('Workforce demo', 'Workforce-Demo') + '</small></div>' +
      '<div class="r7-rwc__m"><svg viewBox="-30 -30 240 135" aria-hidden="true"><defs><linearGradient id="r7g" x1="0" x2="1"><stop offset="0" stop-color="#D4268A"/><stop offset=".5" stop-color="#A333F2"/><stop offset=".78" stop-color="#F9853B"/><stop offset="1" stop-color="#FFB45C"/></linearGradient></defs><g class="r7-rays">' + rays + '</g><path class="bg" d="M20 90A70 70 0 0 1 160 90"/><path class="arc" d="M20 90A70 70 0 0 1 160 90" stroke-dasharray="' + len + ' ' + len + '"/><path class="hot" d="M20 90A70 70 0 0 1 160 90"/></svg><p class="r7-rwc__v">' + L('2 of 2', '2 von 2') + '</p><p class="r7-rwc__goal">' + L('Goal reached', 'Ziel erreicht') + '<small>' + L('Both roles filled', 'Beide Rollen besetzt') + '</small></p></div>' +
      '<div class="r7-rwc__b"><p><b>' + L('Both hires approved', 'Beide Einstellungen freigegeben') + '</b></p><small>' + L('Automation and PMO cover', 'Automatisierung und PMO') + '</small><i></i><p class="r7-rwc__r">' + L('Agility target reached', 'Agility-Ziel erreicht') + ' · +1 Token</p></div>' +
      '<div class="r7-rwc__t" aria-hidden="true"><p class="r7-rwc__msg"><span></span><u></u></p><p class="r7-rwc__s">' + L('You reached your team hiring goal.', 'Sie haben Ihr Einstellungsziel erreicht.') + '</p><p class="r7-rwc__tk"><span><svg viewBox="0 0 24 24"><path d="M12 3l2 6.5L20.5 12 14 14l-2 6.5L10 14l-6.5-2L10 9.5z" fill="#fff"/></svg></span>+1 Token</p><p class="r7-rwc__go">' + L('Let’s go, Gerda!', 'Los geht’s, Gerda!') + '</p></div>' +
      '<p class="r7-sr" role="status">' + msg + ' ' + L('You reached your team hiring goal. Agility target reached, 2 of 2. Plus one Higherd AI token, a visual reward.', 'Einstellungsziel erreicht, 2 von 2. Plus ein Higherd-AI-Token als visuelle Belohnung.') + '</p></div>';
    if (box.showModal) box.showModal(); else box.setAttribute('open', '');
    if (!play) return;
    var el = $('.r7-rwc', box), arc = $('.arc', el), v = $('.r7-rwc__v', el), typ = $('.r7-rwc__msg span', el);
    function at(ms, f) { tm.push(setTimeout(f, ms)); }
    // 0.00–0.20 rest on the completed card
    at(200, function () {
      var t0 = performance.now();
      (function sweep(now) {
        if (!box.open) return;
        var x = Math.min(1, Math.max(0, (now - t0) / 480)), e = 1 - Math.pow(1 - x, 3);
        arc.setAttribute('stroke-dasharray', (len * e).toFixed(1) + ' ' + len);
        v.textContent = (x < .33 ? 0 : x < .85 ? 1 : 2) + L(' of 2', ' von 2');
        if (x < 1) requestAnimationFrame(sweep);
      })(t0);
    });
    at(690, function () { arc.setAttribute('stroke-dasharray', len + ' ' + len); v.textContent = L('2 of 2', '2 von 2'); el.classList.add('is-hot'); });
    at(1120, function () { el.classList.add('is-dark', 'is-burst'); });
    at(1400, function () {
      el.classList.add('is-text');
      var n = 0, step = setInterval(function () { typ.textContent = msg.slice(0, ++n); if (n >= msg.length) clearInterval(step); }, 780 / msg.length);
      tm.push(step);
    });
    at(1950, function () { el.classList.add('is-sub'); });
    at(2400, function () { typ.textContent = msg; el.classList.add('is-tk'); });
    at(3200, function () { el.classList.add('is-settle'); el.classList.remove('is-dark', 'is-hot', 'is-text', 'is-burst'); });
    at(4000, function () { el.className = 'r7-rwc is-end'; });
  }

  // ---------- "View demo": same launch as UC05 (photo slides right, ring spins) ----------
  (function () {
    var btn = document.querySelector('[data-live-demo]'), target = document.getElementById('journey'), busy = false;
    if (!btn || !target) return;
    function open() {
      target.scrollIntoView({ behavior: RM.matches ? 'instant' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#journey');
    }
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      if (RM.matches) { open(); return; }
      if (busy) return;
      busy = true;
      var pad = parseFloat(getComputedStyle(btn).paddingLeft) || 0;
      btn.style.setProperty('--travel', (btn.clientWidth - $('.uc-live__orb', btn).offsetWidth - pad * 2) + 'px');
      btn.classList.add('is-launching');
      setTimeout(open, 650);
      setTimeout(function () { btn.classList.remove('is-launching'); busy = false; }, 1600);
    });
  })();

  // ---------- start ----------
  var pb = document.getElementById('r7-page-brief');
  if (pb) pb.innerHTML = '<div class="r7-pbh"><div><h3>' + L('Job requirements · ', 'Stellenanforderungen · ') + ROLE[0].n + '</h3><p>' + ROLE[0].code + ' · ' + L('Proposed role', 'Vorgeschlagene Rolle') + ' · ' + L('40 h/week', '40 h/Woche') + '</p></div>' + sales(ROLE[0].short) + '</div>' + brief(0, 'pg', false);
  if (pb) pb.addEventListener('click', function (e) { if (e.target.closest('[data-a="sales"]')) act('sales'); });
  var oc = document.getElementById('r7-own-card');
  if (oc) oc.innerHTML = card(0, 3, 'own');
  // Higherd AI is open on Gerda's dashboard from the start
  if (!S.ok && !both(S.sel)) ai = { k: S.posted[0] || S.posted[1] ? 'ask' : 'situation' };
  paint();
})();
