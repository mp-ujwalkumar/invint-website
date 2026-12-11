{
  /* ---------- content (edit here to change sections) ---------- */
  const ai = [
    { t: 'GenAI apps and assistants', d: 'Chat, search and writing tools on your content' },
    { t: 'Predictive analytics', d: 'Forecasting, scoring and anomaly detection' },
    { t: 'Document intelligence', d: 'Read, classify and extract from files at scale' },
    { t: 'AI platforms and MLOps', d: 'Secure APIs, monitoring and retraining' }
  ];
  const services = [
    { t: 'Microsoft 365', d: 'Modernise collaboration, productivity and business operations across the Microsoft ecosystem.',
      icon: '<rect x="5" y="5" width="9.5" height="9.5" rx="2"/><rect x="17.5" y="5" width="9.5" height="9.5" rx="2"/><rect x="5" y="17.5" width="9.5" height="9.5" rx="2"/><rect x="17.5" y="17.5" width="9.5" height="9.5" rx="2"/>' },
    { t: 'SharePoint development', d: 'Intranets, portals, document solutions, custom web parts and business-focused SharePoint experiences.',
      icon: '<rect x="4" y="6" width="24" height="20" rx="3"/><path d="M4 12h24M11 12v14"/>' },
    { t: 'Power Apps', d: 'Replace spreadsheets and manual processes with tailored low-code business applications.',
      icon: '<rect x="9" y="3" width="14" height="26" rx="3"/><path d="M14 24h4"/><path d="M13 10h6M13 14h6M13 18h3"/>' },
    { t: 'Power Automate', d: 'Connect systems, automate approvals and remove repetitive work with intelligent workflows.',
      icon: '<path d="M18 3L7 18h8l-2 11 12-16h-8z"/>' },
    { t: 'Copilot and AI agents', d: 'AI-powered assistants that help employees find information, answer questions and get work done.',
      icon: '<path d="M6 8a3 3 0 013-3h14a3 3 0 013 3v10a3 3 0 01-3 3h-8l-6 5v-5H9a3 3 0 01-3-3z"/><path d="M12 13h.01M16 13h.01M20 13h.01"/>' },
    { t: 'Web design and development', d: 'Fast, responsive and conversion-focused websites designed to turn visitors into opportunities.',
      icon: '<rect x="3" y="5" width="26" height="22" rx="3"/><path d="M3 11h26M13 17l-3 3 3 3M19 17l3 3-3 3"/>' }
  ];
  const feats = [
    { t: 'Business case first', d: 'Every project starts with the result it should deliver and how we will measure it.' },
    { t: 'Microsoft and AI together', d: 'One team that knows both your Microsoft 365 tenant and modern AI, so solutions fit what you already run.' },
    { t: 'Your data stays yours', d: 'We build inside your cloud and tenant, under your security and access rules.' },
    { t: 'Built to hand over', d: 'Documentation, training and clean code, so your team can run and extend the work.' }
  ];
  const steps = [
    { t: 'Discover', d: 'Workshops with your team to map goals, processes, systems and the data you already hold.', time: '1 to 2 weeks' },
    { t: 'Design and prove', d: 'Clickable designs and a focused pilot on real data, so you see it working before you scale.', time: '3 to 6 weeks' },
    { t: 'Build', d: 'A production-grade product or solution, integrated with your tools, tested and secured.', time: '6 to 12 weeks' },
    { t: 'Launch and support', d: 'Rollout, training, monitoring and improvements so results hold up as you grow.', time: 'Ongoing' }
  ];

  const $ = (id) => document.getElementById(id);
  const svgIco = (p) => `<svg class="ico" viewBox="0 0 32 32" aria-hidden="true">${p}</svg>`;
  $('aiList').innerHTML = ai.map(a => `<li><b>${a.t}</b><span>${a.d}</span></li>`).join('');
  $('serviceCards').innerHTML = services.map((s, i) => `
    <article class="card rv">
      <span class="num">0${i + 1}</span>
      ${svgIco(s.icon)}
      <h3>${s.t}</h3><p>${s.d}</p>
      <a class="more" href="#contact">Explore service <span aria-hidden="true">&rarr;</span></a>
    </article>`).join('');
  $('featList').innerHTML = feats.map(f => `<li class="rv"><h3>${f.t}</h3><p>${f.d}</p></li>`).join('');
  $('route').innerHTML = steps.map((s, i) => `
    <li class="rv"><div class="stop">${i + 1}</div><h3>${s.t}</h3><p>${s.d}</p></li>`).join('');
  $('fTopic').innerHTML = ['AI product development'].concat(services.map(s => s.t), ['Not sure yet']).map(t => `<option>${t}</option>`).join('');

  /* ---------- scroll reveal, staggered within each group ---------- */
  for (const box of document.querySelectorAll('.head.rv, .ctarow.rv, .feature.rv, .whygrid > .rv, .contactgrid > div.rv')) {
    box.classList.remove('rv');
    box.querySelectorAll('h2, h3, p, .btn, .more, .ico, dl, li').forEach(el => el.classList.add('rv'));
  }
  const groups = new Map();
  for (const el of document.querySelectorAll('.rv')) {
    const k = el.parentElement;
    const n = groups.get(k) || 0;
    el.style.setProperty('--d', (Math.min(n, 6) * 0.1).toFixed(2) + 's');
    groups.set(k, n + 1);
  }
  const route = $('route');
  /* stage-to-stage animation in How we work */
  const token = document.createElement('span');
  token.className = 'token';
  token.setAttribute('aria-hidden', 'true');
  const fill = document.createElement('span');
  fill.className = 'fill';
  fill.setAttribute('aria-hidden', 'true');
  route.append(fill, token);
  const items = [...route.querySelectorAll('li')];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let stage = -1, timer = null;
  const centre = (i) => { const st = items[i].querySelector('.stop'); return items[i].offsetLeft + st.offsetLeft + st.offsetWidth / 2; };
  const show = (i) => {
    stage = i;
    items.forEach((li, k) => { li.classList.toggle('act', k === i); li.classList.toggle('done', k < i); });
    const x = centre(i);
    route.style.setProperty('--x', x + 'px');
    route.style.setProperty('--w', Math.max(0, x - 23) + 'px');
  };
  const play = () => {
    if (timer) return;
    show(0);
    if (calm) { show(items.length - 1); return; }
    timer = setInterval(() => show((stage + 1) % items.length), 2200);
  };
  const ro2 = new ResizeObserver(() => { if (stage >= 0) show(stage); });
  ro2.observe(route);
  /* content is visible by default; it is only hidden for the reveal once the script is running */
  const root = document.documentElement;
  /* reveal on scroll by measuring positions: works on scroll events and on a timer,
     so it still works where observers or scroll events are paused */
  let pending = [...document.querySelectorAll('.rv')], routeDone = false, poll = 0;
  const check = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const line = vh * 0.9;
    pending = pending.filter(el => {
      const r = el.getBoundingClientRect();
      if (r.top < line && r.bottom > 0) { el.classList.add('on'); return false; }
      return true;
    });
    if (!routeDone) {
      const r = route.getBoundingClientRect();
      if (r.top < line && r.bottom > 0) { routeDone = true; play(); }
    }
    if (!pending.length && routeDone) { clearInterval(poll); window.removeEventListener('scroll', check); }
  };
  check();
  root.classList.add('io');
  window.addEventListener('scroll', check, { passive: true });
  window.addEventListener('resize', check);
  if (pending.length || !routeDone) poll = setInterval(check, 250);

  /* ---------- mobile menu ---------- */
  const btn = $('menuBtn'), links = $('navLinks');
  const setMenu = (open) => { links.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); };
  btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* ---------- contact form (no backend yet) ---------- */
  const form = $('contactForm'), note = $('formNote');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    for (const el of form.querySelectorAll('[required]')) {
      const bad = !el.value.trim() || (el.type === 'email' && !/^\S+@\S+\.\S+$/.test(el.value));
      el.classList.toggle('bad', bad);
      if (bad) ok = false;
    }
    note.textContent = ok
      ? 'Thanks. This is a preview, so nothing was sent; the form will be connected to email before launch.'
      : 'Please fill in your name, a valid work email and a short message.';
  });

  /* ---------- hero: agents talking to each other (illustrative) ---------- */
  const nodes = {
    orc: { n: 'Copilot orchestrator', s: 'Plans and delegates', x: .5, y: .40, hub: 1 },
    intake: { n: 'Intake agent', s: 'Outlook', x: .15, y: .16 },
    doc: { n: 'Document agent', s: 'SharePoint', x: .15, y: .68 },
    fin: { n: 'Finance agent', s: 'ERP and budgets', x: .85, y: .16 },
    appr: { n: 'Approvals agent', s: 'Power Automate', x: .85, y: .68 },
    teams: { n: 'Teams agent', s: 'Notifications', x: .5, y: .93 }
  };
  const edges = [['intake', 'orc'], ['doc', 'orc'], ['fin', 'orc'], ['appr', 'orc'], ['appr', 'teams'], ['orc', 'teams']];
  const flow = [
    ['intake', 'orc', 'New invoice INV-2291 received by email', 'Invoice found'],
    ['orc', 'doc', 'Read the invoice and match it to a purchase order', 'Extract'],
    ['doc', 'orc', '12 line items read, matched to PO 7781', 'PO matched'],
    ['orc', 'fin', 'Check budget and pricing against the PO', 'Check budget'],
    ['fin', 'orc', 'Within budget, one price difference of 2%', 'Within budget'],
    ['orc', 'appr', 'Send to the finance manager for approval', 'Approve?'],
    ['appr', 'teams', 'Approval card posted in Teams for the finance manager', 'Approval sent']
  ];
  const net = $('agentNet'), log = $('agentLog');
  let geo = null, step = 0, msgs = 0, t0 = 0, active = null;
  const keyOf = (a, b) => edges.findIndex(e => (e[0] === a && e[1] === b) || (e[0] === b && e[1] === a));
  const curve = (A, B) => {
    const mx = (A.x + B.x) / 2, my = (A.y + B.y) / 2, dx = B.x - A.x, dy = B.y - A.y, L = Math.hypot(dx, dy) || 1;
    return { A, B, C: { x: mx - dy / L * L * .08, y: my + dx / L * L * .08 } };
  };
  const at = (c, t) => ({ x: (1 - t) ** 2 * c.A.x + 2 * (1 - t) * t * c.C.x + t * t * c.B.x, y: (1 - t) ** 2 * c.A.y + 2 * (1 - t) * t * c.C.y + t * t * c.B.y });
  const drawNet = () => {
    const W = net.clientWidth, H = net.clientHeight;
    if (!W || !H) return;
    const narrow = W < 480, bw = narrow ? 104 : 150, bh = narrow ? 34 : 48;
    const pos = {};
    for (const k in nodes) {
      const d = nodes[k];
      pos[k] = { x: Math.min(Math.max(d.x * W, bw / 2 + 2), W - bw / 2 - 2), y: Math.min(Math.max(d.y * H, bh / 2 + 2), H - bh / 2 - 2) };
    }
    const curves = edges.map(([a, b]) => curve(pos[a], pos[b]));
    geo = { pos, curves };
    const label = (d) => narrow ? d.n.replace(' agent', '').replace('Copilot orchestrator', 'Orchestrator') : d.n;
    net.innerHTML =
      curves.map((c, i) => `<path class="edge" data-e="${i}" d="M${c.A.x},${c.A.y} Q${c.C.x},${c.C.y} ${c.B.x},${c.B.y}"/>`).join('') +
      Object.keys(nodes).map(k => {
        const d = nodes[k], p = pos[k];
        return `<g class="node${d.hub ? ' hub' : ''}" data-n="${k}" transform="translate(${p.x - bw / 2},${p.y - bh / 2})">
          <rect width="${bw}" height="${bh}" rx="10"/>
          <circle class="dot" cx="${narrow ? 10 : 14}" cy="${narrow ? bh / 2 : 17}" r="3.5"/>
          <text class="nm" x="${narrow ? 19 : 24}" y="${narrow ? bh / 2 + 5 : 21}">${label(d)}</text>
          ${narrow ? '' : `<text class="sub" x="24" y="38">${d.s}</text>`}
        </g>`;
      }).join('') +
      `<text class="tip" id="pkTip" text-anchor="middle" opacity="0"></text><circle class="pk" id="pk" r="6" opacity="0"/>`;
    mark();
  };
  const mark = () => {
    if (!geo) return;
    net.querySelectorAll('.node').forEach(g => g.classList.toggle('on', !!active && (g.dataset.n === active[0] || g.dataset.n === active[1])));
    net.querySelectorAll('.edge').forEach(e => e.classList.toggle('on', !!active && +e.dataset.e === keyOf(active[0], active[1])));
  };
  const addLog = (f) => {
    const li = document.createElement('li');
    if (f[1] === 'teams') li.className = 'hm';
    const b = document.createElement('b');
    const nm = (k) => k === 'orc' ? 'Orchestrator' : nodes[k].n;
    b.textContent = `${nm(f[0])} to ${nm(f[1])}`;
    li.append(b, document.createTextNode(f[2]));
    log.prepend(li);
    while (log.children.length > 4) log.lastElementChild.remove();
  };
  const setK = () => {
    $('kStep').textContent = `${Math.min(step + 1, flow.length)} of ${flow.length}`;
    $('kMsgs').textContent = msgs;
    $('kAppr').textContent = step >= flow.length - 1 && !active ? '1 pending' : 'Not yet';
  };
  const HOP = 1100, REST = 700;
  /* next frame, with a timer fallback for browsers or panes that pause animation frames */
  const frame = (fn) => {
    let done = false;
    requestAnimationFrame((t) => { if (!done) { done = true; fn(t); } });
    setTimeout(() => { if (!done) { done = true; fn(performance.now()); } }, 60);
  };
  const tick = (now) => {
    if (!geo) { frame(tick); return; }
    if (!t0) t0 = now;
    const f = flow[step], e = Math.max(0, now - t0);
    const pk = $('pk'), tip = $('pkTip');
    if (e < HOP) {
      if (!active) { active = f; mark(); }
      const i = keyOf(f[0], f[1]), c = geo.curves[i];
      const fwd = edges[i][0] === f[0];
      let t = e / HOP; t = t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2;
      const p = at(c, fwd ? t : 1 - t);
      pk.setAttribute('cx', p.x); pk.setAttribute('cy', p.y); pk.setAttribute('opacity', 1);
      tip.textContent = f[3];
      tip.setAttribute('x', p.x); tip.setAttribute('y', p.y - 14);
      tip.setAttribute('opacity', net.clientWidth < 480 ? 0 : 1);
    } else {
      if (active) {
        active = null; msgs++; addLog(f); mark(); setK();
        pk.setAttribute('opacity', 0); tip.setAttribute('opacity', 0);
      }
      const pause = step === flow.length - 1 ? 2600 : REST;
      if (e > HOP + pause) {
        step = (step + 1) % flow.length;
        if (step === 0) { msgs = 0; log.innerHTML = ''; }
        t0 = now; setK();
      }
    }
    frame(tick);
  };
  const roNet = new ResizeObserver(drawNet);
  roNet.observe(net);
  drawNet();
  window.addEventListener('load', drawNet);
  window.addEventListener('resize', drawNet);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    flow.slice().forEach(addLog); msgs = flow.length; step = flow.length - 1; setK();
    $('flowState').textContent = 'Completed';
  } else {
    setK();
    frame(tick);
  }
}
