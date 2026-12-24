/* =========================================================
   Higherd – UC09 Gateway Gardens clickable demo (front end only, sample data)
   Follows the 16 approved frames from the Figma handoff:
   01–06 shared journey (situation, six pillars, assignment, AI instructions,
   automated checks, two solutions), 07–11 hiring an engineer / team lead,
   12–16 internal part-time redeployment. Only one route is ever approved
   and forwarded; the two routes are never combined.
   Reuses the UC06 app shell (css/uc06-demo.css) plus css/uc09.css.
   ========================================================= */
(function () {
  var host = document.getElementById('hd-9');
  if (!host) return;

  // ---------- pillars: exact values from the handoff (scores out of 100) ----------
  // Order of the six-pillar board: Efficiency, Agility, L&D, D&I, ESAT, ESG
  var PIL = [
    { k: 'eff', n: 'Efficiency', s: 'Efficiency', c: '#2563EB', prev: 66, cur: 55, H: 84, R: 72, goal: 99 },
    { k: 'agl', n: 'Agility', s: 'Agility', c: '#C026D3', prev: 80, cur: 35, H: 72, R: 60, goal: 70 },
    { k: 'ld', n: 'Learning & Development', s: 'L&D', c: '#16A34A', prev: 50, cur: 52, H: 78, R: 66, goal: 90 },
    { k: 'dni', n: 'Diversity & Inclusion', s: 'D&I', c: '#F97316', prev: 46, cur: 63, H: 63, R: 63, goal: 80 },
    { k: 'esat', n: 'Employee Satisfaction', s: 'ESAT', c: '#6D28D9', prev: 77, cur: 35, H: 72, R: 58, goal: 99 },
    { k: 'esg', n: 'ESG', s: 'ESG', c: '#BE123C', prev: 90, cur: 89, H: 89, R: 89, goal: 90 }
  ];
  // Order of the "Select work type" list
  var PICK_ORDER = ['dni', 'ld', 'eff', 'agl', 'esat', 'esg'];

  // ---------- the two separate routes ----------
  var ROUTE = {
    H: {
      id: 'UC09-H', first: 7, six: 8, cands: 9, ask: 10, done: 11,
      eyebrow: 'Decision UC09-H · Hiring · Draft for review',
      title: 'Hire a structural engineer who can lead the team.',
      sub: 'New headcount · 39 h/week · Week-4 start + onboarding assumed',
      other: 'Review redeployment', candLink: 'Open candidate selection',
      biz: [
        ['New capacity', '39 h/week', '1 engineer / team lead after onboarding', '', 'Assumes one full-time hire at 39 h/week, available to Gateway Gardens after onboarding.'],
        ['Assumed start', 'Week 4', 'Two-week supported onboarding', '', 'Illustrative start in week 4, followed by two weeks of supported onboarding.'],
        ['Hiring cost', 'To confirm', 'Salary + hiring + onboarding', 'warn', 'Salary, hiring and onboarding cost are not yet confirmed by Finance.'],
        ['Role coverage', 'Full-time', 'Engineering + coordination + review', 'warn', 'One person covers engineering, coordination and senior review. Leadership evidence must be validated.']
      ],
      lesson: 'Does the lead improve team delivery?',
      flowTitle: 'Hiring decision workflow',
      flowSub: 'Approve the role and budget → Publish job → Assess evidence → Select engineer → Approve hire',
      doneFlowTitle: 'Hiring approval recorded',
      doneFlowSub: 'Department Leader (you) → HR / Recruiting → Engineering + Finance → Authorised Approver',
      sentTo: 'HR / Recruiting',
      doneTitle: 'Hiring approved. Sent to HR / Recruiting.',
      doneSub: 'Approved by you, Gherd Mann · Next: HR / Recruiting · Draft workflow only',
      q: 'Before I approve hiring, what am I committing to?',
      aTitle: 'Hire an engineer who can lead the team.',
      aText: 'You add 39 h/week after the assumed week-4 start and two-week onboarding. Engineering and coordination gain a dedicated owner. Hiring cost and leadership evidence still need review.',
      lessonText: 'Expected lesson: a dedicated lead only creates value if technical work, coordination and junior coaching have clear ownership.',
      choose: 'Approve the hiring route, or review the internal alternative first.',
      approveSub: 'Record your approval as Department Leader and send the hiring brief to HR / Recruiting.',
      switchT: 'Review internal redeployment instead',
      switchSub: 'Open the 16 h/week scenario and check its impact before deciding.'
    },
    R: {
      id: 'UC09-R', first: 12, six: 13, cands: 14, ask: 15, done: 16,
      eyebrow: 'Decision UC09-R · Redeployment · Draft for review',
      title: 'Borrow a team lead for 16 hours per week.',
      sub: '16 h/week here + 23 h/week retained on Frankenschnellweg',
      other: 'Review hiring decision', candLink: 'Review internal capacity',
      biz: [
        ['Deployable here', '16 h/week', '41% of a 39-hour full-time week', '', 'Marie Keller can give Gateway Gardens 16 of her 39 weekly hours, subject to source-project release.'],
        ['Retained elsewhere', '23 h/week', 'Frankenschnellweg commitment stays', '', 'Frankenschnellweg is an existing commitment. It is a capacity constraint only; project scores are not compared.'],
        ['Cost allocation', 'To confirm', 'No new headcount · Internal time', 'warn', 'No new headcount. Internal time allocation between the two projects still needs to be confirmed.'],
        ['Uncovered need', '23 h/week', 'Part-time only · 59% remains uncovered', 'warn', 'The need is 39 h/week. 16 h are covered, so 23 h/week (59%) of the full-time need stays open.']
      ],
      lesson: 'Do protected hours reduce delays?',
      flowTitle: 'Internal deployment approval',
      flowSub: 'Department Leader (you) → Source Project Lead → Engineering Lead · Final internal approval',
      doneFlowTitle: 'Internal approval recorded',
      doneFlowSub: 'Department Leader (you) → Source Project Lead → Engineering Lead · Final internal approval',
      sentTo: 'Source Project Lead',
      doneTitle: 'Internal route approved. Release requested.',
      doneSub: 'Approved by you, Gherd Mann · Next: Source Project Lead · Engineering Lead is final',
      q: 'Before I approve redeployment, what am I committing to?',
      aTitle: 'Assign a team lead for 16 hours per week.',
      aText: 'Marie stays 23 h/week on Frankenschnellweg and brings 16 h/week here. You gain leadership sooner without new headcount, but 23 h/week of the full-time need stays uncovered. Source-project release is required.',
      lessonText: 'Expected lesson: protected hours and clear handovers can reduce disruption. Splitting the same expert across projects still limits capacity.',
      choose: 'Approve this internal route, or review hiring first. Engineering Lead gives the final internal approval.',
      approveSub: 'Record your approval as Department Leader and request 16 h/week release from the Source Project Lead.',
      switchT: 'Review hiring instead',
      switchSub: 'Open the 39 h/week hiring scenario and check its impact before deciding.'
    }
  };

  // ---------- candidates (illustrative). Ranked by Overall Impact, WoW Impact or Skills Match only ----------
  var CANDS = {
    H: [
      { id: 'EXT-101', name: 'EXT-101', role: 'Structural Engineer / Team Lead', skills: 92, wow: 22, overall: 22, sel: true,
        text: 'Roof and structural-design delivery, BIM interfaces and team coordination. Technical and leadership evidence to validate.',
        tags: ['Steel', 'Review', 'BIM', 'Lead', 'Mentor'], more: 2,
        capL: 'Proposed role availability', capV: '39 h/week', capM: 'Full-time · Assumed start week 4', capN: 'Two-week onboarding · Hiring approval pending',
        a: 'Evidence to validate', b: 'Review this decision' },
      { id: 'EXT-103', name: 'EXT-103', role: 'Senior Structural Engineer', skills: 96, wow: 14, overall: 18,
        text: 'Experienced in technical review and package delivery. Only a part-time engagement is offered in this demo.',
        tags: ['Steel', 'Review', 'BIM', 'Lead', 'Design'], more: 2,
        capL: 'Candidate availability', capV: '24 h/week', capM: '0.62 FTE · 15 h below requirement', capN: 'Does not cover the full-time role · Not selected',
        a: 'Evidence pending', b: 'Part-time only' },
      { id: 'EXT-102', name: 'EXT-102', role: 'Structural Engineer · Skilled', skills: 84, wow: 9, overall: 12,
        text: 'Strong structural-design profile. Team-lead responsibility and coaching experience still need assessment.',
        tags: ['Steel', 'Design', 'BIM', 'CAD', 'Review'], more: 1,
        capL: 'Candidate availability', capV: '39 h/week', capM: 'Full-time · Start date unconfirmed', capN: 'Leadership evidence missing · Not selected',
        a: 'Evidence pending', b: 'Not yet lead-ready' }
    ],
    R: [
      { id: 'INT-MK', name: 'Marie Keller', role: 'Expert Engineer · Team Lead', skills: 94, wow: 13, overall: 13, sel: true,
        text: 'Existing assignment: Frankenschnellweg, 23 h/week. Available for Gateway Gardens: 16 h/week. No full-time release.',
        tags: ['Steel', 'Review', 'BIM', 'Lead', 'Mentor'], more: 2,
        capL: 'Weekly capacity · 39 h total', capV: '16 h available', capM: '23 h source + 16 h here = 39 h', capN: 'Source release pending · Shared person counted once',
        a: 'Release pending', b: 'Review this decision' },
      { id: 'INT-JW', name: 'Jonas Weber', role: 'Structural Engineer · Skilled', skills: 82, wow: 6, overall: 8,
        text: 'Existing assignment: Frankenschnellweg, 31 h/week. Up to 8 h/week remain. Design support is possible; leadership needs assessment.',
        tags: ['Design', 'Review', 'BIM', 'CAD', 'Steel'], more: 1,
        capL: 'Weekly capacity · 39 h total', capV: '8 h available', capM: '31 h committed / 39 h total', capN: '0 h assigned here · Not selected as team lead',
        a: 'Capacity visible', b: 'Leadership gap' },
      { id: 'INT-LH', name: 'Lena Hartmann', role: 'BIM Coordinator / Expert Designer', skills: 68, wow: 8, overall: 5,
        text: 'Existing assignment: Frankenschnellweg, 35 h/week. Up to 4 h/week remain for BIM support. Both roles belong to the same person.',
        tags: ['BIM', 'Model', 'CAD', 'CDE', 'Review'], more: 2,
        capL: 'Weekly capacity · 39 h total', capV: '4 h available', capM: '35 h committed / 39 h total', capN: '0 h assigned here · Does not fill engineer lead role',
        a: 'Capacity visible', b: 'BIM support only' }
    ]
  };

  // ---------- captions shown above the app, per frame ----------
  var CAP = {
    1: ['The roof is going up. The team is falling behind.', 'Review the current position for Gateway Gardens. Select work types, open all six pillars or view the assignment.'],
    2: ['Current position · All six pillars', 'Previous, current and goal values for every pillar. Agility −45 and Employee Satisfaction −42 stand out.'],
    3: ['Your assignment', 'Delivery, workforce, capacity and commercial facts for Gateway Gardens. Start Higherd AI when you are ready.'],
    4: ['Check the organisation before adding headcount.', 'Gherd instructs Higherd AI: count each person once, separate BIM and non-BIM work and model exactly two options.'],
    5: ['Higherd AI has prepared the decision.', 'Five automated checks. One item is flagged for commercial review. No hiring or deployment has been authorised.'],
    6: ['Two options. One informed decision.', 'Hire a dedicated engineering lead for 39 hours a week, or share an internal lead for 16 hours while 23 remain committed elsewhere. Review all six pillars and candidate impact before choosing a route.'],
    7: ['Hire an engineer who can lead the team.', 'Add 39 h/week after an assumed week-4 start and two weeks of onboarding. Review the modeled impact and the hiring workflow.'],
    8: ['Hiring · All six pillars', 'Previous, current, projected and goal values for the hiring scenario. Projections illustrate a 12-week scenario, not measured results.'],
    9: ['Skills and impact ranked candidates', 'Rank by Overall Impact, WoW Impact or Skills Match. Hours are shown for every candidate as a constraint, never used to sort or filter.'],
    10: ['Approve hiring or review the internal route', 'Approve this decision, or open the internal scenario directly. The two routes are never combined.'],
    11: ['Hiring approved. Sent to HR / Recruiting.', 'Only the approved hiring decision is forwarded: HR / Recruiting, then Engineering and Finance, then the Authorised Approver.'],
    12: ['Borrow a team lead for 16 hours per week.', 'Marie Keller brings 16 h/week; 23 h stay with Frankenschnellweg. 23 hours of the 39-hour need remain uncovered.'],
    13: ['Internal redeployment · All six pillars', 'Previous, current, projected and goal values for the internal scenario. Projections illustrate a 12-week scenario, not measured results.'],
    14: ['Skills, impact and shared capacity', 'Internal candidates ranked by impact and skills. Weekly capacity is visible as a constraint, and each person is counted once across roles and projects.'],
    15: ['Approve internal or review the hiring route', 'Approve the 16 h/week redeployment, or open the hiring scenario directly. Engineering Lead gives the final internal approval.'],
    16: ['Internal route approved. Release requested.', 'Sent to the Source Project Lead; Engineering Lead is the final approver. No HR step.']
  };

  // ---------- state ----------
  // order of the screens: the assignment comes first
  var SEQ = [3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16];
  var S = { f: 3, sel: ['eff', 'agl'], sort: { H: 'overall', R: 'overall' }, q: '', approved: '' };
  var playing = null;

  // ---------- helpers ----------
  function $(sel, root) { return (root || document).querySelector(sel); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function signed(n, u) { return (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n) + (u || ''); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function pil(k) { for (var i = 0; i < PIL.length; i++) if (PIL[i].k === k) return PIL[i]; return null; }
  function routeOf(f) { return f >= 12 ? 'R' : f >= 7 ? 'H' : ''; }
  function tabOf(f) { return f <= 3 ? 1 : f <= 5 ? 2 : f === 6 ? 3 : f <= 11 ? 4 : 5; }

  var ICON = {
    dash: 'M3 3h7v9H3zM14 3h7v5h-7zM14 12h7v9h-7zM3 16h7v5H3z',
    cands: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
    pool: 'M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z',
    jobs: 'M3 7h18v13H3zM8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2',
    msg: 'M3 5h18v14H3zM3 6l9 7 9-7',
    cal: 'M3 5h18v16H3zM16 3v4M8 3v4M3 10h18',
    align: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    dec: 'M12 2l10 10-10 10L2 12z',
    wow: 'M4 20V10M10 20V4M16 20v-7M22 20H2',
    report: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h6',
    ai: 'M4 4h16v12H8l-4 4zM9 9h6M9 12h4',
    set: 'M12 9a3 3 0 1 0 0 6a3 3 0 1 0 0-6zM12 1v3M12 20v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1 12h3M20 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1',
    bell: 'M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 0 0 3.4 0',
    spark: 'M12 2l2.2 6.6L21 11l-6.8 2.4L12 20l-2.2-6.6L3 11l6.8-2.4z',
    search: 'M11 4a7 7 0 1 0 0 14a7 7 0 1 0 0-14zM21 21l-4.3-4.3',
    user: 'M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2M12 3a4 4 0 1 0 0 8a4 4 0 1 0 0-8z',
    check: 'M20 6L9 17l-5-5',
    play: 'M8 5.5v13l11-6.5z',
    pause: 'M7 5h3v14H7zM14 5h3v14h-3z'
  };
  function svg(name, cls) {
    return '<svg class="' + (cls || 'hd-ico') + '" viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICON[name] + '"/></svg>';
  }

  // =========================================================
  // App frame: window bar, Higherd menu, top bar
  // =========================================================
  var NAV = [['dash', 'Dashboard', 'dash'], ['cands', 'Candidates', 'cands'], ['pool', 'Talent Pool'], ['jobs', 'Job Board'], ['msg', 'Messages'], ['cal', 'Calendar']];
  var NAV2 = [['align', 'Alignment'], ['dec', 'Decisions', 'dec'], ['wow', 'Ways of Working (WoW)'], ['report', 'Reports'], ['ai', 'Higherd AI', 'ai']];

  function activeNav() {
    var f = S.f;
    if (f === 9 || f === 14) return 'cands';
    return 'dec';
  }

  function navItem(n) {
    var on = activeNav() === n[0];
    if (n[2]) {
      return '<li><button type="button" class="hd-nav' + (on ? ' is-active' : '') + '" data-nav="' + n[2] + '"' + (on ? ' aria-current="page"' : '') + '>' +
        svg(n[0]) + '<span class="hd-nav__l">' + n[1] + '</span></button></li>';
    }
    return '<li><span class="hd-nav is-locked" aria-disabled="true" title="Not part of this demo">' + svg(n[0]) + '<span class="hd-nav__l">' + n[1] + '</span></span></li>';
  }

  function side() {
    return '<nav class="hd-side" aria-label="Higherd menu">' +
      '<p class="hd-side__logo"><img src="/assets/img/logo.svg?v=8" alt="Higherd" width="104" height="34"></p>' +
      '<ul>' + NAV.map(navItem).join('') + '</ul>' +
      '<p class="hd-side__sec">Workforce Intelligence</p>' +
      '<ul>' + NAV2.map(navItem).join('') + '</ul>' +
      '<ul class="hd-side__end">' + navItem(['set', 'Settings']) + '</ul>' +
    '</nav>';
  }

  function top(title, sub, noAi) {
    return '<header class="hd-top">' +
      '<div class="hd-top__t"><div><p class="hd-top__title">' + title + '</p>' + (sub ? '<p class="hd-top__sub">' + sub + '</p>' : '') + '</div></div>' +
      '<div class="hd-top__r">' +
        (noAi ? '' : '<button type="button" class="hd-aibtn" data-act="ai">' + svg('spark') + '<span>Higherd AI</span></button>') +
        '<span class="hd-bell" aria-hidden="true">' + svg('bell') + '</span>' +
        '<span class="hd-user"><span class="hd-user__av" aria-hidden="true">GM</span>' +
          '<span class="hd-user__t"><b>Gherd Mann <em class="g9-plan">Enterprise</em></b><small>Department Leader</small></span></span>' +
      '</div>' +
    '</header>';
  }

  function frame(body, overlay, topHtml) {
    return '<div class="hd-chrome">' +
        '<span class="hd-dots" aria-hidden="true"><i></i><i></i><i></i></span>' +
        '<span class="hd-chrome__t">Higherd · Gateway Gardens · demo data</span>' +
        '<button type="button" class="hd-link g9-play" data-act="play" aria-pressed="' + (!!playing) + '">' + svg(playing ? 'pause' : 'play') + (playing ? 'Pause demo' : 'Watch demo') + '</button>' +
        '<button type="button" class="hd-link" data-act="reset">Restart</button>' +
      '</div>' +
      '<div class="hd-shell' + (overlay ? ' g9-dim' : '') + '"' + (overlay ? ' inert' : '') + '>' + side() +
        '<div class="hd-main">' + (topHtml || top('Hi, Gherd. How are you doing today?', 'Track, manage and view your company latest updates.')) +
        '<div class="hd-body">' + body + '</div></div>' +
      '</div>' + (overlay || '');
  }

  // =========================================================
  // Widgets
  // =========================================================
  // mode: 'now' (current vs previous), 'two' (scenario, 2 selected), 'six' (scenario, all pillars)
  function gauge(p, mode, route, six) {
    var val = route ? p[route] : p.cur;
    var delta = route ? val - p.cur : p.cur - p.prev;
    var len = Math.PI * 70, arc = (len * val / 100).toFixed(1);
    var label, line1, line2, legend, foot, bar;
    var gapStart = p.goal - p.cur;

    if (!route) {
      label = six ? 'Change from previous' : 'Gap to goal ' + gapStart + ' points';
      line1 = 'Current ' + val + ' / 100';
      line2 = 'Goal ' + p.goal;
      legend = 'Previous ' + p.prev + ' · Current ' + p.cur + ' · Goal ' + p.goal;
      foot = gapStart > 0 ? gapStart + ' point' + (gapStart === 1 ? '' : 's') + ' below goal' : 'At goal';
      bar = '<i class="b1" style="width:' + p.cur + '%"></i>';
    } else {
      var left = p.goal - val;
      label = six ? 'Projected change from current' : 'Starting gap to goal ' + gapStart + ' points';
      line1 = (six ? 'Projected ' : 'Modeled ') + val + ' / 100';
      line2 = six ? 'Goal ' + p.goal : (left < 0 ? 'Goal ' + p.goal + ' exceeded by ' + (-left) + ' point' + (left === -1 ? '' : 's') : left === 0 ? 'Goal ' + p.goal + ' reached' : left + ' points remain to goal ' + p.goal);
      legend = six ? 'Previous ' + p.prev + ' · Current ' + p.cur + ' · Projected ' + val + ' · Goal ' + p.goal
                   : 'Current ' + p.cur + ' · Modeled ' + val + ' · Goal ' + p.goal;
      if (six) foot = left > 0 ? left + ' point' + (left === 1 ? '' : 's') + ' below goal' : left < 0 ? (-left) + ' points above goal' : 'At goal';
      else foot = (gapStart > 0 ? Math.min(100, Math.round(100 * (val - p.cur) / gapStart)) : 100) + '% of the planned gap closed';
      bar = '<i class="b1" style="width:' + p.cur + '%"></i><i class="b2" style="left:' + p.cur + '%;width:' + Math.max(0, val - p.cur) + '%"></i>';
    }

    return '<article class="g9-gauge" style="--c:' + p.c + '">' +
      '<p class="g9-gauge__n">' + p.n + '<span class="g9-grip" aria-hidden="true">⠿</span></p>' +
      '<p class="g9-gauge__l">' + label + '</p>' +
      '<svg viewBox="0 0 180 100" aria-hidden="true">' +
        '<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="#E9EAEE" stroke-width="16"/>' +
        '<path d="M20 90 A70 70 0 0 1 160 90" fill="none" stroke="' + p.c + '" stroke-width="16" stroke-dasharray="' + arc + ' ' + len.toFixed(1) + '"/>' +
      '</svg>' +
      '<p class="g9-gauge__v">' + (delta === 0 ? '0' : signed(delta)) + ' pts</p>' +
      '<p class="g9-gauge__c">' + line1 + '</p><p class="g9-gauge__g">' + line2 + '</p>' +
      '<p class="g9-gauge__lg">' + legend + '</p>' +
      '<span class="g9-gauge__bar">' + bar + '<i class="g9-goal" style="left:' + p.goal + '%"></i></span>' +
      '<span class="g9-gauge__ax"><span>0</span><span>100</span></span>' +
      '<p class="g9-gauge__f">' + foot + '</p>' +
    '</article>';
  }

  function picks(route, all) {
    return '<section class="hd-panel g9-picks"><p class="hd-panel__t g9-h3">Select work type</p>' +
      '<p class="hd-muted hd-mb g9-xs">Previous · Current · ' + (route || all ? 'Projected / ' : '') + 'Goal</p>' +
      '<div class="g9-picklist">' + PICK_ORDER.map(function (k) {
        var p = pil(k), on = all || S.sel.indexOf(k) !== -1;
        var d = route ? p[route] - p.cur : p.cur - p.prev;
        var vals = p.prev + ' · ' + p.cur + ' · ' + (route ? p[route] : '—') + ' / ' + p.goal;
        if (!route && !all) vals = p.prev + ' · ' + p.cur + ' / ' + p.goal;
        return '<button type="button" class="g9-pick' + (on ? ' is-on' : '') + '" data-pick="' + k + '" aria-pressed="' + on + '"' + (all ? ' disabled' : '') + '>' +
          '<span class="g9-pick__box" aria-hidden="true">' + (on ? svg('check') : '') + '</span>' +
          '<span class="g9-pick__l">' + p.s + '</span><span class="g9-pick__v">' + vals + '</span>' +
          '<b style="color:' + (d === 0 ? (k === 'dni' ? '#F59E0B' : p.c) : p.c) + '">' + (d === 0 ? '0' : signed(d)) + ' pts</b></button>';
      }).join('') + '</div></section>';
  }

  function decisionImpact(route, opts) {
    opts = opts || {};
    var sel = PIL.filter(function (p) { return S.sel.indexOf(p.k) !== -1; });
    // Agility first, as in the approved frames
    sel.sort(function (a, b) { return (a.k === 'agl' ? -1 : 0) - (b.k === 'agl' ? -1 : 0); });
    var gauges = sel.length
      ? '<div class="g9-gauges">' + sel.map(function (p) { return gauge(p, 'two', route, false); }).join('') + '</div>'
      : '<section class="hd-panel g9-empty">Select at least one work type to show its impact.</section>';
    return '<div class="hd-panel__h hd-mt0"><div><p class="hd-panel__t g9-h2">Decision impact</p><p class="hd-muted">' + opts.sub + '</p></div>' +
        (opts.right || '<button type="button" class="hd-link g9-cap" data-go="' + opts.six + '">View all 6 pillars ↗</button>') + '</div>' +
      '<div class="g9-grid">' + gauges + picks(route, false) + '</div>';
  }

  function sixPillars(route, title, sub, back) {
    return '<div class="hd-panel__h hd-mt0"><div><p class="hd-panel__t g9-h2">' + title + '</p><p class="hd-muted">' + sub + '</p></div>' +
        '<button type="button" class="hd-link g9-cap" data-go="' + back + '">Back to decision overview ↗</button></div>' +
      '<div class="g9-grid"><div class="g9-gauges g9-gauges--six">' + PIL.map(function (p) { return gauge(p, 'six', route, true); }).join('') + '</div>' + picks(route, true) + '</div>';
  }

  function bizCards(cards, lessonLabel, lesson) {
    return '<div class="hd-panel__h hd-mt0"><p class="hd-panel__t g9-h3">Business impact</p><p class="hd-muted g9-xs">Scenario inputs · Outcomes to validate</p></div>' +
      '<div class="hd-biz g9-biz">' + cards.map(function (b, i) {
        return '<div class="hd-bizc"><span>' + b[0] + '</span><b class="' + (b[3] ? 'is-warn' : '') + '">' + b[1] + '</b><small>' + b[2] + '</small>' +
          '<button type="button" class="hd-link" data-assume="' + esc(b[4]) + '">Review Assumptions ↗</button></div>';
      }).join('') +
      '<button type="button" class="hd-bizc hd-bizc--ai" data-act="ai"><span>' + lessonLabel + '</span><b>' + svg('spark') + 'Higherd AI</b><small>' + lesson + '</small><em>Investigate the situation</em></button>' +
      '</div>';
  }

  // nodes: [name, status, note, cls] ; cls: you | now | wait ; a nested array = parallel group
  function workflow(title, sub, right, nodes) {
    function node(n) {
      return '<li class="g9-node is-' + n[3] + '"><span class="g9-node__dot" aria-hidden="true">' + (n[3] === 'you' ? '1' : n[3] === 'now' ? '●' : '') + '</span>' +
        '<span class="g9-node__t"><b>' + n[0] + '</b><em>' + n[1] + '</em><small>' + n[2] + '</small></span></li>';
    }
    return '<section class="hd-panel g9-flowp"><div class="hd-panel__h"><div><p class="hd-panel__t g9-h3">' + title + '</p><p class="hd-muted g9-xs">' + sub + '</p></div>' +
      '<p class="g9-flagtxt">' + right + '</p></div>' +
      '<ol class="g9-flow">' + nodes.map(function (n) {
        return Array.isArray(n[0]) ? '<li class="g9-par"><ol>' + n.map(node).join('') + '</ol></li>' : node(n);
      }).join('') + '</ol></section>';
  }

  function routeFlow(r, approved) {
    if (r === 'H') {
      return workflow(approved ? ROUTE.H.doneFlowTitle : ROUTE.H.flowTitle, approved ? ROUTE.H.doneFlowSub : ROUTE.H.flowSub,
        approved ? '1 approval recorded · Next review pending' : 'Decision UC09-H only', [
          ['Gherd Mann (you)', approved ? 'Approved' : 'In review', 'Department Leader · Structural Engineering', 'you'],
          ['HR / Recruiting', approved ? 'Awaiting review' : 'Draft', approved ? 'Review draft job, role and selection brief' : 'Prepare and publish the approved job', 'now'],
          [['Engineering Lead', 'Pending', 'Review technical + leadership evidence', 'wait'], ['Finance Partner', 'Pending', 'Confirm hiring and onboarding cost', 'wait']],
          ['Authorised Approver', 'Pending', 'Approve the selected hire', 'wait']
        ]);
    }
    return workflow(approved ? ROUTE.R.doneFlowTitle : ROUTE.R.flowTitle, ROUTE.R.flowSub,
      approved ? '1 approval recorded · Next review pending' : 'Decision UC09-R only', [
        ['Gherd Mann (you)', approved ? 'Approved' : 'In review', 'Department Leader · Structural Engineering', 'you'],
        ['Source Project Lead', approved ? 'Awaiting review' : 'Release pending', approved ? 'Confirm 16 h/week release; retain 23 h/week' : 'Retain 23 h/week on Frankenschnellweg', 'now'],
        ['Engineering Lead', 'Final approval pending', 'Approve scope, fixed hours and team-lead mandate', 'wait']
      ]);
  }

  function banner(eyebrow, title, sub, b1, b2, link) {
    return '<section class="hd-banner g9-banner"><div><p class="g9-eyebrow">' + eyebrow + '</p>' +
      '<p class="hd-banner__big">' + title + '</p><p class="g9-banner__s">' + sub + '</p></div>' +
      '<div class="g9-banner__acts"><div class="g9-banner__btns">' + b1 + b2 + '</div>' + (link || '') + '</div></section>';
  }
  function btn(label, attrs, ghost, disabled) {
    return '<button type="button" class="hd-btn' + (ghost ? ' g9-btn-ghost' : '') + '" ' + attrs + (disabled ? ' disabled' : '') + '>' + label + '</button>';
  }

  // =========================================================
  // Screens
  // =========================================================
  function situationBody(six) {
    var steps = S.f >= 6
      ? [['Review situation', 'Done', 'Missing plans, shared people and changed scope', 'done'], ['Run automated checks', 'Done', 'Reconcile hours, roles, skills and work packages', 'done'], ['Choose one solution', 'Current step', 'Review impact, then approve or switch route', 'now']]
      : [['Review situation', 'Current step', 'Missing plans, shared people and changed scope', 'cur'], ['Run automated checks', 'Ready', 'Reconcile hours, roles, skills and work packages', 'ready'], ['Choose one solution', 'Pending', 'Review impact, then approve or switch route', 'pend']];
    return banner('Gateway Gardens · Current project position', 'The roof is going up. The team is falling behind.',
        'Structural Engineering · Eight shared people · Capacity shared across projects',
        btn('View assignment', 'data-go="3"', true), btn('Watch demo', 'data-act="play"'),
        '<button type="button" class="hd-link g9-sublink" data-go="4">Investigate with Higherd AI</button>') +
      (six ? sixPillars('', 'Current position · All six pillars', 'Previous → Current → Goal · Scores out of 100', 1)
           : decisionImpact('', { sub: 'Current project position · All scores out of 100', six: 2 })) +
      bizCards([
        ['Shared workforce', '8 people', 'Allocated across running projects', '', 'Eight people are allocated across running projects. Each person is counted once, also when they hold two roles.'],
        ['Delivery pressure', 'Roof on site', 'Required drawings still missing', '', 'The roof is being built while required plans are still missing.'],
        ['Commercial status', 'Unconfirmed', 'Changed work needs scope review', 'warn', 'Hours are rising on changed scope. Commercial approval is not confirmed, so extra effort is not treated as paid.'],
        ['Team pressure', 'ESAT −42 pts', '77 previous → 35 worst case', 'warn', 'Employee Satisfaction fell from 77 to 35 as people rotate between projects and urgent requests.']
      ], 'Ask Higherd AI', 'What should change before we hire?') +
      '<section class="hd-panel g9-flowp"><div class="hd-panel__h"><div><p class="hd-panel__t g9-h3">Your next steps</p><p class="hd-muted g9-xs">Review the situation → Run Higherd AI checks → Explore two independent solutions</p></div><p class="g9-flagtxt">No action authorised</p></div>' +
      '<ol class="g9-steps">' + steps.map(function (s, i) {
        return '<li class="g9-step is-' + s[3] + '"><span class="g9-step__dot" aria-hidden="true">' + (s[3] === 'done' ? '✓' : s[3] === 'cur' ? '1' : s[3] === 'ready' || s[3] === 'now' ? '●' : '') + '</span>' +
          '<span><b>' + s[0] + '</b><em>' + s[1] + '</em><small>' + s[2] + '</small></span>' +
          (i === 1 && S.f < 6 ? '<button type="button" class="g9-step__go" data-go="4" aria-label="Run automated checks with Higherd AI"></button>' : '') +
          (i === 2 && S.f >= 6 ? '<button type="button" class="g9-step__go" data-go="6" aria-label="Choose one solution"></button>' : '') + '</li>';
      }).join('') + '</ol></section>';
  }

  function routeBody(r, six) {
    var R = ROUTE[r], done = S.approved === r, other = S.approved && S.approved !== r;
    var otherR = r === 'H' ? 'R' : 'H';
    var b1, b2, link, ban;
    if (done) {
      ban = banner('Decision ' + R.id + ' · Approval recorded', R.doneTitle, R.doneSub,
        btn('Restart demo', 'data-act="reset"', true), btn('Sent to ' + R.sentTo, 'data-act="sent"'),
        '<span class="g9-sublink g9-sublink--muted">Demo handoff recorded · No live action has been executed</span>');
    } else {
      b1 = six ? btn(r === 'H' ? 'View internal pillars' : 'View hiring pillars', 'data-go="' + ROUTE[otherR].six + '"', true)
               : btn(R.other, 'data-go="' + ROUTE[otherR].first + '"', true);
      b2 = six ? btn('Back to decision', 'data-go="' + R.first + '"') : btn('Approve / Decline', 'data-go="' + R.ask + '"', false, other);
      link = '<button type="button" class="hd-link g9-sublink" data-go="' + R.cands + '">' + R.candLink + ' ↗</button>';
      ban = banner(R.eyebrow, R.title, R.sub, b1, b2, link);
    }
    var note = other ? '<p class="g9-note" role="note">' + (S.approved === 'H' ? 'Hiring is already approved and sent to HR / Recruiting.' : 'The internal route is already approved and sent to the Source Project Lead.') +
      ' Only one decision is forwarded. <button type="button" class="hd-link" data-act="reset">Restart the demo</button> to choose again.</p>' : '';
    var impact = six
      ? sixPillars(r, 'Decision impact · All six pillars', 'Previous → Current → Projected → Goal · Illustrative 12-week scenario', R.first)
      : decisionImpact(r, done
          ? { sub: 'Projected scenario impact · Scores remain assumptions until measured', right: '<p class="g9-cap">' + S.sel.length + ' selected · <button type="button" class="hd-link" data-go="' + R.six + '">All 6 pillars shown ↗</button></p>' }
          : { sub: 'Expected decision impact · 12-week illustrative scenario', six: R.six });
    return ban + note + impact + bizCards(R.biz, 'Expected lesson', R.lesson) + routeFlow(r, done);
  }

  function candBody(r) {
    var R = ROUTE[r], list = CANDS[r].slice(), key = S.sort[r], q = S.q.trim().toLowerCase();
    list.sort(function (a, b) { return b[key] - a[key]; });
    var shown = list.filter(function (c) {
      return !q || (c.name + ' ' + c.role + ' ' + c.tags.join(' ') + ' ' + c.text).toLowerCase().indexOf(q) !== -1;
    });
    var sel = CANDS[r][0], other = S.approved && S.approved !== r;
    var proj = PIL.map(function (p) { return p.n + ': ' + p.cur + ' → ' + p[r] + ' / ' + p.goal; }).join(' · ');
    var views = [['overall', 'Overall Impact'], ['wow', 'WoW Impact'], ['skills', 'Skills Match']];
    var ring = function (v) {
      var C = 2 * Math.PI * 15;
      return '<span class="g9-ring"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" fill="none" stroke="#EEF0F3" stroke-width="4"/>' +
        '<circle cx="18" cy="18" r="15" fill="none" stroke="#16A34A" stroke-width="4" stroke-dasharray="' + (C * v / 100).toFixed(1) + ' ' + C.toFixed(1) + '" transform="rotate(-90 18 18)"/></svg><b>+' + v + '%</b></span>';
    };
    var cards = shown.map(function (c) {
      return '<article class="g9-cand' + (c.sel ? ' is-sel' : '') + '">' +
        '<div class="g9-cand__h"><span class="g9-av" aria-hidden="true">' + svg('user') + '</span>' +
          '<span class="g9-cand__imp">' + ring(c.overall) + '<small>Overall impact</small></span></div>' +
        '<p class="g9-cand__n">' + c.name + (c.sel ? ' · Selected' : '') + '</p><p class="g9-cand__r">' + c.role + '</p>' +
        '<p class="g9-cand__m"><span' + (key === 'skills' ? ' class="is-key"' : '') + '>Skills Match ' + c.skills + '%</span> · <span' + (key === 'wow' ? ' class="is-key"' : '') + '>WoW Impact +' + c.wow + ' pts</span> · Demo</p>' +
        '<p class="g9-cand__t">' + c.text + '</p>' +
        '<p class="g9-tags">' + c.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '<span>+' + c.more + '</span></p>' +
        '<div class="g9-capbox"><p class="g9-capbox__l">' + c.capL + '</p><p><b>' + c.capV + '</b><span>' + c.capM + '</span></p><small>' + c.capN + '</small></div>' +
        '<div class="g9-cand__acts">' +
          '<button type="button" class="hd-btn g9-btn-ghost hd-btn--sm" data-evid="' + c.id + '">' + c.a + '</button>' +
          (c.sel ? btn(c.b, 'data-go="' + R.ask + '"', false, other).replace('hd-btn"', 'hd-btn hd-btn--sm"') : '<button type="button" class="hd-btn hd-btn--sm g9-btn-off" disabled>' + c.b + '</button>') +
        '</div></article>';
    }).join('');
    return '<div class="g9-tool">' +
        '<label class="g9-search">' + svg('search') + '<span class="hd-sr">Search candidates</span><input type="search" data-q value="' + esc(S.q) + '" placeholder="Search by skills, location or role"></label>' +
        btn(r === 'H' ? 'Hiring decision' : 'Deployment decision', 'data-go="' + R.first + '"') +
        '<div class="g9-seg" role="group" aria-label="Impact view (ranking)"><span class="g9-seg__l">Impact view</span>' + views.map(function (v) {
          return '<button type="button" data-sort="' + v[0] + '" aria-pressed="' + (key === v[0]) + '">' + v[1] + '</button>';
        }).join('') + '</div>' +
      '</div>' +
      '<section class="hd-panel g9-scope"><p class="g9-eyebrow">Scope</p><span class="g9-select">Project · Gateway Gardens <span aria-hidden="true">⌄</span></span>' +
        '<p class="hd-muted g9-xs">' + (r === 'H' ? 'External hiring · 39 h/week · Job posting draft' : 'Internal deployment · No full-time capacity available') + '</p>' +
        '<p class="hd-muted g9-xs g9-scope__note">Ranked by ' + views.filter(function (v) { return v[0] === key; })[0][1] + '. Capacity is shown, never used to rank or filter.</p></section>' +
      (shown.length ? '<div class="g9-cands">' + cards + '</div>' : '<section class="hd-panel g9-empty">No candidate matches “' + esc(S.q) + '”.</section>') +
      '<section class="hd-panel g9-prop"><div><p class="g9-h3">' + (r === 'H' ? 'EXT-101 proposed · Engineer and Team Lead' : 'Marie Keller proposed · 16 h/week, never full-time') + '</p>' +
        '<p class="hd-muted">' + (r === 'H' ? 'Proposed hiring route · Review skills, WoW and overall impact before approval. Next: draft job and selection workflow.'
                                             : 'Proposed internal route · Marie Keller: 16 h/week here + 23 h/week on Frankenschnellweg. Release and Engineering Lead approval pending.') + '</p>' +
        '<p class="g9-proj">' + proj + '</p>' +
        '<p class="hd-muted g9-xs">Illustrative profiles, capacity and projected scores. Current values and goals stay fixed. No job is published and no person is deployed by this prototype.</p></div>' +
        btn(r === 'H' ? 'Review hiring decision' : 'Review deployment decision', 'data-go="' + R.ask + '"', false, other) + '</section>' +
      routeFlow(r, S.approved === r);
  }

  // ---------- Higherd AI dialogs (dashboard stays visible behind) ----------
  function modal(inner, foot, label) {
    return '<div class="g9-modal" role="dialog" aria-modal="true" aria-label="' + label + '"><div class="g9-modal__card">' +
      '<div class="g9-modal__h">' + svg('spark') + '<p><b>Higherd AI</b><small>Demo responses · Sample data</small></p><span>Gateway Gardens</span>' +
        '<button type="button" class="g9-x" data-act="close" aria-label="Close Higherd AI">×</button></div>' +
      '<div class="g9-modal__b">' + inner + '</div>' + (foot ? '<div class="g9-modal__f">' + foot + '</div>' : '') +
    '</div></div>';
  }

  function m3() {
    var items = [
      ['Delivery', 'The roof is being built. Required plans are missing.', 'Engineers and designers work simultaneously. Urgent requests from older projects interrupt the same team.'],
      ['Workforce', 'Eight shared people, with different roles', '1 expert engineer · 2 skilled engineers · 1 junior · 1 BIM coordinator / expert designer (one person) · 1 expert designer · 1 assistant · 1 part-time expert designer.'],
      ['Capacity and work', '39 hours per week per full-time person', 'Capacity is shared across projects. Junior work needs senior review. BIM and non-BIM packages have different delivery and learning requirements.'],
      ['Commercial', 'Extra effort does not confirm additional payment', 'Hours are rising while changed scope and commercial approval remain unclear. The programme needs an engineering-capable team lead.']
    ];
    return modal('<p class="g9-mt">Your assignment</p><p class="g9-ml">You are Gherd Mann, Department Leader for Structural Engineering. Review Gateway Gardens while your team remains committed to other projects.</p>' +
      items.map(function (i) { return '<div class="g9-item"><p class="g9-eyebrow">' + i[0] + '</p><p class="g9-item__t">' + i[1] + '</p><p class="g9-item__s">' + i[2] + '</p></div>'; }).join(''),
      '<button type="button" class="g9-pillbtn" data-go="1">Close assignment</button>' + btn('Start Higherd AI', 'data-go="4"'), 'Your assignment');
  }

  function m4() {
    return modal('<p class="g9-mt">Check the organisation before adding headcount.</p>' +
      '<div class="g9-bub"><p class="g9-bub__w">Higherd AI</p><p>I will analyse Gateway Gardens. Commitments on other projects remain capacity constraints; I will not compare project scores.</p></div>' +
      '<div class="g9-bub g9-bub--me"><p class="g9-bub__w">You</p><p>Use the SAP hours snapshot, current assignments, role and skills data, BIM work packages and change log. Count each person once across projects. Identify recurring handovers, senior review demand and the support juniors need. Separate BIM and non-BIM work. Do not treat changed work as paid without approval. Model exactly two options: hire a structural engineer / team lead, or redeploy an internal engineer part-time. Show all six pillars, capacity, trade-offs and the next approver. Prepare the actions; wait for my approval.</p></div>' +
      '<p class="g9-scopeline">Selected project: Gateway Gardens · Department: Structural Engineering</p>',
      '<button type="button" class="g9-pillbtn" data-go="1">Back to situation</button>' + btn('Run automated checks', 'data-go="5"'), 'Higherd AI instructions');
  }

  function m5() {
    var checks = [
      ['01 · Complete', 'Reconciled hours and shared assignments', 'Used the demo SAP snapshot. Checked the 39-hour full-time week across allocations and counted the BIM coordinator’s two roles as one person.'],
      ['02 · Complete', 'Identified handover and review pressure', 'Mapped urgent roof-plan work, engineering / design dependencies, senior review demand and junior support.'],
      ['03 · Complete', 'Separated BIM and non-BIM packages', 'Kept different delivery methods, skills and learning requirements visible instead of assuming the same productivity for every task.'],
      ['04 · Flagged for review', 'Changed scope is not confirmed as paid', 'Prepared the commercial review item. Additional hours are not treated as approved revenue.', 'flag'],
      ['05 · Complete', 'Prepared exactly two alternatives', 'Modelled hiring and part-time redeployment across all six pillars. Candidate ranking uses Skills Match, WoW Impact and Overall Impact.']
    ];
    return modal('<p class="g9-mt">Higherd AI has prepared the decision.</p>' +
      checks.map(function (c, i) { return '<div class="g9-item g9-check" style="--d:' + (i * 0.35) + 's"><p class="g9-eyebrow' + (c[3] ? ' is-flag' : '') + '">' + c[0] + '</p><p class="g9-item__t">' + c[1] + '</p><p class="g9-item__s">' + c[2] + '</p></div>'; }).join('') +
      '<p class="g9-fine">Demo analysis complete · No hiring or deployment has been authorised.</p>',
      '<button type="button" class="g9-pillbtn" data-go="4">Review instruction</button>' + btn('View the two solutions', 'data-go="6"'), 'Automated checks');
  }

  function m6() {
    return modal('<p class="g9-mt">Two ways forward. Review one at a time.</p>' +
      '<div class="g9-bub"><p class="g9-bub__w">Higherd AI</p><p>The immediate need is engineering leadership and reliable coordination. Hiring adds dedicated capacity after onboarding. Internal redeployment protects continuity but remains part-time. Inspect each scenario and its six pillars before approving one.</p></div>' +
      '<button type="button" class="g9-sol" data-go="7"><span class="g9-eyebrow">Solution 1 · Hiring</span><b>Hire an engineer who can lead.</b>' +
        '<span>Add a structural engineer / team lead for 39 h/week. Assumed start: week 4, then two weeks of onboarding. Confirm leadership evidence and cost.</span><small>Review hiring impact and the selected candidate →</small></button>' +
      '<button type="button" class="g9-sol" data-go="12"><span class="g9-eyebrow">Solution 2 · Internal redeployment</span><b>Redeploy a team lead for 16 h/week.</b>' +
        '<span>Marie keeps 23 h/week on Frankenschnellweg. Allocate 16 h/week here, subject to source-project release. The full-time capacity gap remains partly open.</span><small>Review internal impact, skills and capacity →</small></button>' +
      '<p class="g9-scopeline">You can move between the two scenarios. Only the scenario you approve is forwarded to its next reviewer.</p>',
      '<button type="button" class="g9-pillbtn" data-go="5">Back to automated checks</button>', 'Two solutions');
  }

  function mAsk(r) {
    var R = ROUTE[r], otherR = r === 'H' ? 'R' : 'H', blocked = S.approved && S.approved !== r;
    var rows = PIL.map(function (p) {
      return '<tr><th scope="row">' + p.n + '</th><td>' + p.prev + '</td><td>' + p.cur + '</td><td><b>' + p[r] + '</b></td><td>' + p.goal + '</td></tr>';
    }).join('');
    return modal('<p class="g9-q">' + R.q + '</p><p class="g9-mt">' + R.aTitle + '</p><p class="g9-ml">' + R.aText + '</p>' +
      '<div class="g9-tblwrap"><table class="g9-tbl"><thead><tr><th scope="col">Pillar</th><th scope="col">Previous</th><th scope="col">Current</th><th scope="col">Expected</th><th scope="col">Goal</th></tr></thead><tbody>' + rows + '</tbody></table></div>' +
      '<p class="g9-ml g9-sm">' + R.lessonText + '</p><p class="g9-choose">' + R.choose + '</p>' +
      (blocked ? '<p class="g9-note">' + (S.approved === 'H' ? 'Hiring' : 'The internal route') + ' is already approved and forwarded. Only one decision is sent. <button type="button" class="hd-link" data-act="reset">Restart the demo</button> to choose again.</p>' : '') +
      '<button type="button" class="g9-opt" data-act="approve" data-r="' + r + '"' + (blocked ? ' disabled' : '') + '><span class="g9-opt__n">1</span><span><b>Approve this decision</b><small>' + R.approveSub + '</small></span></button>' +
      '<button type="button" class="g9-opt" data-go="' + ROUTE[otherR].first + '"><span class="g9-opt__n">2</span><span><b>' + R.switchT + '</b><small>' + R.switchSub + '</small></span></button>' +
      '<p class="g9-fine">Illustrative scenario · Gherd Mann · Department Leader</p>', '', r === 'H' ? 'Approve hiring' : 'Approve internal redeployment');
  }

  // =========================================================
  // Render
  // =========================================================
  function render(focus) {
    var f = S.f, r = routeOf(f), html;
    if (f <= 6) {
      var base = situationBody(f === 2);
      html = frame(base, { 3: m3, 4: m4, 5: m5, 6: m6 }[f] ? { 3: m3, 4: m4, 5: m5, 6: m6 }[f]() : '');
    } else if (f === ROUTE[r].cands) {
      html = frame(candBody(r), '', top((r === 'H' ? 'Candidates' : 'Internal candidates') + ' · ' + (r === 'H' ? 'Structural Engineer / Team Lead' : 'Engineer / Team Lead'), '', true));
    } else if (f === ROUTE[r].ask) {
      html = frame(routeBody(r, false), mAsk(r));
    } else {
      html = frame(routeBody(r, f === ROUTE[r].six));
    }
    host.innerHTML = html;
    host.classList.toggle('g9-has-modal', !!$('.g9-modal', host));

    // caption, tabs, nav
    var cap = CAP[f];
    $('#g9-cap-title').textContent = cap[0];
    $('#g9-cap-line').textContent = cap[1];
    $('#g9-frameno').textContent = 'Screen ' + pad(SEQ.indexOf(f) + 1) + ' of 16 · ' + (r === 'H' ? 'Hiring route' : r === 'R' ? 'Internal route' : 'Shared journey');
    var t = tabOf(f);
    document.querySelectorAll('[data-g9-tabs] [role="tab"]').forEach(function (tab) {
      var on = Number(tab.getAttribute('data-tab')) === t;
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
      if (on) $('#g9-panel').setAttribute('aria-labelledby', tab.id);
    });
    var prev = $('[data-g9-step="-1"]'), next = $('[data-g9-step="1"]'), end = $('[data-g9-end]');
    prev.disabled = f === SEQ[0];
    next.hidden = f === 16;
    end.hidden = f !== 16;

    if (focus) {
      var el = $('.g9-modal .g9-modal__b', host) || null;
      var b = el ? $('.g9-modal button:not(.g9-x)', host) : null;
      if (b) b.focus({ preventScroll: true });
    }
  }

  // go to a frame. outside = navigation from tabs / previous / next / landing links
  function go(f, outside, focus) {
    f = Math.max(1, Math.min(16, f));
    if (outside) {
      if (f === 11) S.approved = 'H';
      else if (f === 16) S.approved = 'R';
      else if (f <= 6) S.approved = '';
    }
    S.f = f;
    render(focus);
  }

  function scrollToApp() {
    var root = $('[data-g9-tabs]');
    if (root) root.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ---------- watch demo: guided sequence from frame 01 ----------
  function stopPlay() {
    if (!playing) return;
    clearInterval(playing);
    playing = null;
    render();
  }
  function play(from) {
    if (playing) clearInterval(playing);
    var seq = [3, 1, 2, 4, 5, 6, 7, 8, 9, 10, 11];
    var i = from ? seq.indexOf(from) : 0;
    if (i < 0) i = 0;
    S.approved = '';
    playing = setInterval(function () {
      i++;
      if (i >= seq.length) { clearInterval(playing); playing = null; render(); return; }
      if (seq[i] === 11) S.approved = 'H';
      S.f = seq[i];
      render();
    }, 5200);
    S.f = seq[i];
    render();
  }

  // ---------- toast ----------
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('hd-toast');
    if (!t) {
      t = document.createElement('div');
      t.id = 'hd-toast';
      t.className = 'hd-toast';
      t.setAttribute('role', 'status');
      document.body.appendChild(t);
    }
    t.innerHTML = '<span class="hd-toast__ok" aria-hidden="true">✓</span>' + esc(msg);
    t.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-on'); }, 4200);
  }

  // =========================================================
  // Events
  // =========================================================
  host.addEventListener('click', function (e) {
    var b = e.target.closest('button, [data-go]');
    if (!b || b.disabled) return;
    var act = b.getAttribute('data-act');
    if (act === 'play') { if (playing) stopPlay(); else play(); return; }
    if (playing) stopPlay();

    if (b.hasAttribute('data-go')) { go(Number(b.getAttribute('data-go')), false, true); return; }
    if (b.hasAttribute('data-nav')) {
      var n = b.getAttribute('data-nav'), r = routeOf(S.f) || 'H';
      go(n === 'dash' ? 1 : n === 'cands' ? ROUTE[r].cands : n === 'dec' ? 6 : 4, false, true);
      return;
    }
    if (b.hasAttribute('data-pick')) {
      var k = b.getAttribute('data-pick'), i = S.sel.indexOf(k);
      if (i === -1) S.sel.push(k); else S.sel.splice(i, 1);
      render();
      var again = $('[data-pick="' + k + '"]', host);
      if (again) again.focus({ preventScroll: true });
      return;
    }
    if (b.hasAttribute('data-sort')) {
      S.sort[routeOf(S.f)] = b.getAttribute('data-sort');
      render();
      var s = $('[data-sort="' + b.getAttribute('data-sort') + '"]', host);
      if (s) s.focus({ preventScroll: true });
      return;
    }
    if (b.hasAttribute('data-assume')) { toast(b.getAttribute('data-assume')); return; }
    if (b.hasAttribute('data-evid')) { toast('Evidence review is illustrative in this demo. Nothing is requested from or sent to a candidate.'); return; }

    if (act === 'approve') {
      var rr = b.getAttribute('data-r');
      S.approved = rr;
      go(ROUTE[rr].done);
      toast(rr === 'H' ? 'Hiring approved. Only this decision was sent to HR / Recruiting (demo).' : 'Internal route approved. Only this decision was sent to the Source Project Lead (demo).');
      return;
    }
    if (act === 'close') {
      var f = S.f;
      go(f === 10 ? 7 : f === 15 ? 12 : 1, false);
      return;
    }
    if (act === 'ai') {
      var ro = routeOf(S.f);
      go(ro ? ROUTE[ro].ask : 4, false, true);
      return;
    }
    if (act === 'reset') {
      S = { f: 3, sel: ['eff', 'agl'], sort: { H: 'overall', R: 'overall' }, q: '', approved: '' };
      render();
      toast('Demo restarted. No decision has been sent.');
      return;
    }
    if (act === 'sent') { toast('Demo handoff only. No job posting, staffing change or live action is executed.'); return; }
  });

  host.addEventListener('input', function (e) {
    if (!e.target.hasAttribute('data-q')) return;
    S.q = e.target.value;
    var pos = e.target.selectionStart;
    render();
    var i = $('[data-q]', host);
    if (i) { i.focus({ preventScroll: true }); try { i.setSelectionRange(pos, pos); } catch (err) { /* ignore */ } }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('.g9-modal', host)) {
      var f = S.f;
      go(f === 10 ? 7 : f === 15 ? 12 : 1, false);
    }
  });

  // tabs (arrow keys, Home/End) — each tab opens the first screen of its group
  var FIRST = { 1: 3, 2: 4, 3: 6, 4: 7, 5: 12 };
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-g9-tabs] [role="tab"]'));
  tabs.forEach(function (tab, i) {
    tab.addEventListener('click', function () {
      stopPlay();
      var n = Number(tab.getAttribute('data-tab'));
      var target = FIRST[n];
      if (n === 4 && S.approved === 'H') target = 11;
      if (n === 5 && S.approved === 'R') target = 16;
      go(target, target <= 6);
    });
    tab.addEventListener('keydown', function (e) {
      var to = null;
      if (e.key === 'ArrowRight') to = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') to = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') to = 0;
      else if (e.key === 'End') to = tabs.length - 1;
      if (to === null) return;
      e.preventDefault();
      tabs[to].click();
      tabs[to].focus();
    });
  });

  // previous / next screen
  document.querySelectorAll('[data-g9-step]').forEach(function (b) {
    b.addEventListener('click', function () {
      stopPlay();
      go(SEQ[SEQ.indexOf(S.f) + Number(b.getAttribute('data-g9-step'))] || S.f, true);
    });
  });

  // landing links: View assignment (frame 03), Watch demo (guided from 01), screenshots
  document.querySelectorAll('[data-goto-frame]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      var f = Number(a.getAttribute('data-goto-frame'));
      if (a.hasAttribute('data-watch')) play();
      else { stopPlay(); go(f, true); }
      scrollToApp();
    });
  });

  // ---------- hero gallery: thumbnails swap the main picture ----------
  var main = document.getElementById('g9-main'), cap = document.getElementById('g9-cap');
  document.querySelectorAll('.g9-thumb').forEach(function (t) {
    t.addEventListener('click', function () {
      document.querySelectorAll('.g9-thumb').forEach(function (o) { o.setAttribute('aria-pressed', o === t ? 'true' : 'false'); });
      main.src = t.getAttribute('data-src');
      main.alt = t.getAttribute('data-alt');
      cap.innerHTML = esc(t.getAttribute('data-cap')) + (t.getAttribute('data-credit') ? '<span class="g9-credit">' + t.getAttribute('data-credit') + '</span>' : '');
    });
  });

  render();
})();
