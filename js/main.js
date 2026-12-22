/**
 * Unified Single-Page Portfolio Controller
 * Edit `PROFILE` below to swap in your real name, handle, stats, contests & papers.
 */

const PROFILE = {
  name: 'Sanjay D S',
  bio: 'Computer Science student focused on competitive programming, chess, and research.',
  email: 'dssanjay764@gmail.com',
  cfHandle: 'sanjayds35',
  chessHandle: 'ds_sanjay',
  // Verified real baseline fetched from Codeforces API (auto-refreshed live on load)
  rating: '981',
  maxRating: 'max 981',
  rank: 'Newbie',
  solved: '193',
  solvedSub: '291 submissions',
  ratingPoints: [
    { ts: 1788627600, rating: 383, oldRating: 0, rank: 15302, contestName: 'Codeforces Round 1119 (Div. 3)' },
    { ts: 1790010300, rating: 662, oldRating: 383, rank: 11120, contestName: 'Codeforces Round 1122 (Div. 3)' },
    { ts: 1790442300, rating: 826, oldRating: 662, rank: 8283, contestName: 'Codeforces Round 1124 (Div. 2)' },
    { ts: 1791393300, rating: 917, oldRating: 826, rank: 12115, contestName: 'Codeforces Round 1125 (Div. 3)' },
    { ts: 1791995700, rating: 981, oldRating: 917, rank: 8004, contestName: 'Educational Codeforces Round 195 (Rated for Div. 2)' }
  ],
  contests: [
    { name: 'Educational Codeforces Round 195 (Rated for Div. 2)', date: 'Oct 14, 2026', rank: '#8004', delta: '+64' },
    { name: 'Codeforces Round 1125 (Div. 3)', date: 'Oct 7, 2026', rank: '#12115', delta: '+91' },
    { name: 'Codeforces Round 1124 (Div. 2)', date: 'Sep 26, 2026', rank: '#8283', delta: '+164' },
    { name: 'Codeforces Round 1122 (Div. 3)', date: 'Sep 21, 2026', rank: '#11120', delta: '+279' },
    { name: 'Codeforces Round 1119 (Div. 3)', date: 'Sep 5, 2026', rank: '#15302', delta: '+383' }
  ],
  // Verified real baseline fetched from Chess.com PubAPI (auto-refreshed live on load)
  chessStats: {
    matches: 1453,
    peak: 869,
    wins: 748,
    winPct: 51.5,
    drawPct: 2.1,
    lossPct: 46.4,
    formats: [
      ['Rapid Peak', '869'],
      ['Blitz Peak', '427'],
      ['Bullet Peak', '349'],
      ['Puzzles Peak', '1403']
    ]
  },
  research: [
    {
      id: 'r1',
      pip: '01',
      pipClass: '',
      status: 'Interests · Exploring',
      title: 'Algorithms & Game Search',
      desc: 'Interested in how ideas from competitive programming — graph algorithms, dynamic programming, and search trees — carry over into systems and chess engines.',
      tags: ['Graph Theory', 'Dynamic Programming', 'Alpha-Beta Search']
    },
    {
      id: 'r2',
      pip: '02',
      pipClass: 'amber',
      status: 'Currently · Building Foundation',
      title: 'Core CS & Problem Solving',
      desc: 'Sharpening fundamentals through live contests, coursework, and technical reading ahead of a first formal research project.',
      tags: ['Data Structures', 'Complexity', 'Systems']
    },
    {
      id: 'r3',
      pip: '03',
      pipClass: 'mint',
      status: 'Status · Open to Collaborate',
      title: 'First Paper — Coming Soon',
      desc: 'No published research yet. Open to joining an undergraduate lab, reading group, or collaborative project to start building here.',
      actions: [
        { label: 'Reach out →', href: '#contact' },
        { label: 'View CP progress →', href: '#cp' }
      ]
    }
  ],
  links: [
    { label: 'Codeforces', value: 'sanjayds35', href: 'https://codeforces.com/profile/sanjayds35', accent: '#32a5f0' },
    { label: 'Chess.com', value: 'ds_sanjay', href: 'https://www.chess.com/member/ds_sanjay', accent: '#81b64c' },
    { label: 'GitHub', value: 'sanjayds35', href: 'https://github.com/sanjayds35', accent: '#f3f2ee' },
    { label: 'LeetCode', value: 'sanjay__ds', href: 'https://leetcode.com/u/sanjay__ds/', accent: '#ffa116' },
    { label: 'LinkedIn', value: 'sanjayds35', href: 'https://www.linkedin.com/in/sanjayds35', accent: '#4d9fff' },
    { label: 'Email', value: 'dssanjay764@gmail.com', href: 'mailto:dssanjay764@gmail.com', accent: '#ffe033' }
  ]
};

function toast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => el.classList.remove('show'), 2200);
}

/* ---------- Silky GPU-Only Mouse Parallax (Isolated on Inner <img>) ---------- */
function initCardParallax() {
  if (!window.matchMedia || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const hero = document.getElementById('intro');
  const cards = [...document.querySelectorAll('.spread-card')];
  if (!hero || !cards.length) return;

  const imgs = cards.map((c) => c.querySelector('img')).filter(Boolean);
  if (!imgs.length) return;

  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;
  let rafId = 0;

  function tick() {
    curX += (targetX - curX) * 0.08;
    curY += (targetY - curY) * 0.08;

    imgs.forEach((img, i) => {
      const card = cards[i];
      const isLeft = card.classList.contains('sc-left');
      const depth = i % 4 === 1 || i % 4 === 2 ? 14 : 9;
      const dx = (curX * depth * (isLeft ? -1 : 1)).toFixed(2);
      const dy = (curY * depth * (i < 4 ? 0.65 : -0.65)).toFixed(2);
      img.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.015)`;
    });

    if (Math.abs(targetX - curX) > 0.001 || Math.abs(targetY - curY) > 0.001) {
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = 0;
    }
  }

  const schedule = () => {
    if (!rafId) rafId = requestAnimationFrame(tick);
  };

  hero.addEventListener('mousemove', (e) => {
    if (window.scrollY > window.innerHeight) return;
    targetX = e.clientX / window.innerWidth - 0.5;
    targetY = e.clientY / window.innerHeight - 0.5;
    schedule();
  }, { passive: true });

  hero.addEventListener('mouseleave', () => {
    targetX = 0;
    targetY = 0;
    schedule();
  }, { passive: true });
}

/* ---------- Codeforces Rank Color & Graph Renderer ---------- */
function cfRankColor(rankStr = '') {
  const r = rankStr.toLowerCase();
  if (r.includes('grandmaster')) return '#ff4d4d';
  if (r.includes('master')) return r.includes('candidate') ? '#f08cff' : '#ffa733';
  if (r.includes('expert')) return '#6699ff';
  if (r.includes('specialist')) return '#3ed6c6';
  if (r.includes('pupil')) return '#5ee05e';
  return '#c8c8cf';
}

function formatShortDate(unixSeconds, withYear = false) {
  const opts = withYear
    ? { month: 'short', day: 'numeric', year: 'numeric' }
    : { month: 'short', day: 'numeric' };
  return new Date(unixSeconds * 1000).toLocaleDateString('en-US', opts);
}

/* ---------- Safe DOM & URL Helpers (XSS Prevention) ---------- */
const SVG_NS = 'http://www.w3.org/2000/svg';

function safeHref(raw) {
  if (typeof raw !== 'string') return '#';
  const trimmed = raw.trim();
  if (trimmed.startsWith('#') || trimmed.startsWith('mailto:')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.href : '#';
  } catch {
    return '#';
  }
}

function createEl(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = String(text);
  return node;
}

function createSvgEl(tag, attrs = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    node.setAttribute(k, String(v));
  }
  return node;
}

function renderContestRows(items) {
  const cEl = document.getElementById('contest-list');
  if (!cEl || !Array.isArray(items) || !items.length) return;
  const frag = document.createDocumentFragment();
  items.forEach((x) => {
    const dNum = Number.isFinite(Number(x.delta)) ? Math.trunc(Number(x.delta)) : 0;
    const dStr = dNum >= 0 ? `+${dNum}` : String(dNum);
    const dCol = dNum >= 0 ? '#77ff77' : '#ff6b6b';

    const row = createEl('div', 'list-row');
    const info = createEl('div', 'contest-info');
    info.appendChild(createEl('span', '', String(x.name || 'Contest')));
    if (x.date) info.appendChild(createEl('span', 'contest-date', String(x.date)));

    const meta = createEl('span', 'meta', `${String(x.rank || '')} · `);
    const deltaEl = createEl('strong', '', dStr);
    deltaEl.style.color = dCol;
    meta.appendChild(deltaEl);

    row.append(info, meta);
    frag.appendChild(row);
  });
  cEl.replaceChildren(frag);
}

function renderCFGraph(points) {
  const svg = document.getElementById('cf-svg');
  const readout = document.getElementById('cf-readout');
  if (!svg || !Array.isArray(points) || !points.length) return;

  const cleanPts = points.filter((p) => p && Number.isFinite(p.ts) && Number.isFinite(p.rating));
  if (!cleanPts.length) return;

  const W = 640, H = 265, padL = 48, padR = 20, padT = 16, padB = 40;
  const pW = W - padL - padR, pH = H - padT - padB;
  const vals = cleanPts.map((p) => p.rating);
  const minR = Math.max(0, Math.floor((Math.min(...vals) - 120) / 100) * 100);
  const maxR = Math.max(1300, Math.ceil((Math.max(...vals) + 180) / 100) * 100);
  const yAt = (r) => padT + (1 - (r - minR) / (maxR - minR)) * pH;

  const times = cleanPts.map((p) => p.ts);
  const minT = Math.min(...times);
  const maxT = Math.max(...times);
  const tSpan = maxT - minT;
  const innerL = padL + 26;
  const innerW = pW - 52;
  const xAt = (p, i) => {
    if (cleanPts.length === 1) return padL + pW / 2;
    if (tSpan <= 0) return innerL + (i / (cleanPts.length - 1)) * innerW;
    return innerL + ((p.ts - minT) / tSpan) * innerW;
  };

  const allBands = [
    [0, 1200, 'rgba(150,150,160,0.22)'],
    [1200, 1400, 'rgba(0,200,60,0.26)'],
    [1400, 1600, 'rgba(0,196,184,0.26)'],
    [1600, 1900, 'rgba(40,142,235,0.28)'],
    [1900, 2100, 'rgba(200,70,220,0.32)'],
    [2100, 2400, 'rgba(255,152,0,0.28)'],
    [2400, 4000, 'rgba(255,60,60,0.28)']
  ];

  const frag = document.createDocumentFragment();
  allBands.forEach(([a, b, col]) => {
    const lo = Math.max(a, minR);
    const hi = Math.min(b, maxR);
    if (hi > lo) {
      frag.appendChild(createSvgEl('rect', {
        x: padL, y: yAt(hi).toFixed(1), width: pW, height: (yAt(lo) - yAt(hi)).toFixed(1), fill: col
      }));
      frag.appendChild(createSvgEl('line', {
        x1: padL, y1: yAt(hi).toFixed(1), x2: padL + pW, y2: yAt(hi).toFixed(1), stroke: 'rgba(255,255,255,0.16)'
      }));
    }
  });

  const step = maxR - minR > 1200 ? 400 : 200;
  for (let t = Math.ceil(minR / step) * step; t <= maxR; t += step) {
    const txt = createSvgEl('text', {
      x: padL - 8, y: (yAt(t) + 4).toFixed(1), 'text-anchor': 'end', class: 'cf-axis'
    });
    txt.textContent = String(t);
    frag.appendChild(txt);
  }

  // Real Codeforces date timeline ticks with collision avoidance
  const labelIndices = [];
  const lastIdx = cleanPts.length - 1;
  const lastX = xAt(cleanPts[lastIdx], lastIdx);
  let prevX = -Infinity;
  const minGap = 62;
  cleanPts.forEach((p, i) => {
    const px = xAt(p, i);
    const isLast = i === lastIdx;
    if (isLast) {
      if (labelIndices.length && px - prevX < minGap) labelIndices.pop();
      labelIndices.push(i);
      prevX = px;
    } else if (i === 0 || (px - prevX >= minGap && lastX - px >= minGap)) {
      labelIndices.push(i);
      prevX = px;
    }
  });

  const multiYear = new Date(minT * 1000).getFullYear() !== new Date(maxT * 1000).getFullYear();
  labelIndices.forEach((i) => {
    const p = cleanPts[i];
    const px = xAt(p, i);
    const d = new Date(p.ts * 1000);
    frag.appendChild(createSvgEl('line', {
      x1: px.toFixed(1), y1: padT, x2: px.toFixed(1), y2: padT + pH,
      stroke: 'rgba(255,255,255,0.1)', 'stroke-dasharray': '3 4'
    }));
    const lblEl = createSvgEl('text', {
      x: px.toFixed(1), y: padT + pH + 17, 'text-anchor': 'middle', class: 'cf-axis'
    });
    lblEl.textContent = formatShortDate(p.ts, false);
    frag.appendChild(lblEl);

    if (multiYear || i === 0 || i === lastIdx) {
      const yrEl = createSvgEl('text', {
        x: px.toFixed(1), y: padT + pH + 30, 'text-anchor': 'middle', class: 'cf-axis-year'
      });
      yrEl.textContent = String(d.getFullYear());
      frag.appendChild(yrEl);
    }
  });

  const dPath = cleanPts.map((p, i) => `${i === 0 ? 'M' : 'L'}${xAt(p, i).toFixed(1)} ${yAt(p.rating).toFixed(1)}`).join(' ');
  frag.appendChild(createSvgEl('path', { class: 'cf-line', id: 'cf-line', d: dPath }));

  cleanPts.forEach((p, i) => {
    const dot = createSvgEl('circle', {
      class: 'cf-dot', cx: xAt(p, i).toFixed(1), cy: yAt(p.rating).toFixed(1), r: 6
    });
    const isTouch = window.matchMedia && window.matchMedia('(hover: none)').matches;
    dot.addEventListener('click', () => {
      if (!readout) return;
      const delta = p.rating - (Number.isFinite(p.oldRating) ? p.oldRating : 0);
      const dStr = delta >= 0 ? `+${delta}` : String(delta);
      readout.textContent = `${formatShortDate(p.ts, true)} · Rating ${p.rating} (${dStr})`;
    });
    dot.addEventListener('mouseenter', () => {
      if (!readout) return;
      const delta = p.rating - (Number.isFinite(p.oldRating) ? p.oldRating : 0);
      const dStr = delta >= 0 ? `+${delta}` : String(delta);
      readout.textContent = `${formatShortDate(p.ts, true)} · Rating ${p.rating} (${dStr})`;
    });
    dot.addEventListener('mouseleave', () => {
      if (readout) readout.textContent = isTouch ? 'Tap a point' : 'Hover a point';
    });
    frag.appendChild(dot);
  });

  svg.replaceChildren(frag);

  const line = document.getElementById('cf-line');
  if (line) {
    const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 1000;
    line.style.strokeDasharray = String(len);
    const cpEl = document.getElementById('cp');
    const inCP = cpEl && cpEl.classList.contains('in-view');
    if (inCP && window.gsap) {
      window.gsap.fromTo(line, { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.out' });
    } else if (inCP) {
      line.style.strokeDashoffset = '0';
    } else {
      line.style.strokeDashoffset = String(len);
    }
  }
}

function renderChessStatsUI(cs) {
  const mEl = document.getElementById('cs-matches');
  const pEl = document.getElementById('cs-peak');
  const wEl = document.getElementById('cs-wins');
  if (mEl) mEl.dataset.target = String(cs.matches);
  if (pEl) pEl.dataset.target = String(cs.peak);
  if (wEl) wEl.dataset.target = String(cs.wins);
  if (document.getElementById('chess')?.classList.contains('in-view')) {
    if (mEl) mEl.textContent = cs.matches.toLocaleString();
    if (pEl) pEl.textContent = cs.peak.toLocaleString();
    if (wEl) wEl.textContent = cs.wins.toLocaleString();
  }
  const wp = document.getElementById('cs-win-pct');
  const dp = document.getElementById('cs-draw-pct');
  const lp = document.getElementById('cs-loss-pct');
  if (wp) wp.textContent = `${cs.winPct}%`;
  if (dp) dp.textContent = `${cs.drawPct}%`;
  if (lp) lp.textContent = `${cs.lossPct}%`;
  document.getElementById('wdl-w')?.style.setProperty('--w', `${cs.winPct}%`);
  document.getElementById('wdl-d')?.style.setProperty('--w', `${cs.drawPct}%`);
  document.getElementById('wdl-l')?.style.setProperty('--w', `${cs.lossPct}%`);
  const fmtEl = document.getElementById('chess-format-row');
  if (fmtEl && Array.isArray(cs.formats)) {
    const frag = document.createDocumentFragment();
    cs.formats.forEach(([lbl, val]) => {
      const box = createEl('div', 'cf-fmt');
      box.append(createEl('strong', '', String(val)), createEl('span', '', String(lbl)));
      frag.appendChild(box);
    });
    fmtEl.replaceChildren(frag);
  }
}

async function syncLiveProfiles() {
  const ts = encodeURIComponent(String(Date.now()));
  const cfHandle = encodeURIComponent(PROFILE.cfHandle);
  const chessHandle = encodeURIComponent(PROFILE.chessHandle);

  // Codeforces API
  try {
    const [infoRes, ratingRes, statusRes] = await Promise.all([
      fetch(`https://codeforces.com/api/user.info?handles=${cfHandle}&_=${ts}`, { cache: 'no-store' }),
      fetch(`https://codeforces.com/api/user.rating?handle=${cfHandle}&_=${ts}`, { cache: 'no-store' }),
      fetch(`https://codeforces.com/api/user.status?handle=${cfHandle}&_=${ts}`, { cache: 'no-store' })
    ]);

    if (infoRes.ok) {
      const u = (await infoRes.json())?.result?.[0];
      if (u) {
        const ratingEl = document.getElementById('stat-rating');
        const rankEl = document.getElementById('stat-rank');
        if (ratingEl && Number.isFinite(u.rating)) {
          ratingEl.dataset.target = String(u.rating);
          ratingEl.textContent = String(u.rating);
        }
        if (rankEl && typeof u.rank === 'string') {
          rankEl.textContent = u.rank.replace(/\b\w/g, (m) => m.toUpperCase());
          rankEl.style.color = cfRankColor(u.rank);
        }
      }
    }

    if (ratingRes.ok) {
      const rawList = (await ratingRes.json())?.result;
      const list = Array.isArray(rawList)
        ? rawList.filter((x) => x && Number.isFinite(x.ratingUpdateTimeSeconds) && Number.isFinite(x.newRating))
        : [];
      if (list.length) {
        const pts = list.map((x) => ({
          ts: x.ratingUpdateTimeSeconds,
          rating: x.newRating,
          oldRating: Number.isFinite(x.oldRating) ? x.oldRating : 0,
          rank: Number.isFinite(x.rank) ? x.rank : 0,
          contestName: typeof x.contestName === 'string' ? x.contestName : 'Contest'
        }));
        renderCFGraph(pts);

        const contestItems = [...pts].reverse().slice(0, 5).map((x) => ({
          name: x.contestName,
          date: formatShortDate(x.ts, true),
          rank: `#${x.rank}`,
          delta: x.rating - x.oldRating
        }));
        renderContestRows(contestItems);
      }
    }

    if (statusRes.ok) {
      const rawSubs = (await statusRes.json())?.result;
      const solved = new Set();
      if (Array.isArray(rawSubs)) {
        for (const s of rawSubs) {
          if (s && s.verdict === 'OK' && s.problem) {
            solved.add(`${s.problem.contestId}-${s.problem.index}-${s.problem.name}`);
          }
        }
      }
      const solEl = document.getElementById('stat-solved');
      if (solEl && solved.size > 0) {
        solEl.dataset.target = String(solved.size);
        solEl.textContent = solved.size.toLocaleString();
      }
    }
  } catch { /* fall back to verified baseline in PROFILE */ }

  // Chess.com Public API
  try {
    const res = await fetch(`https://api.chess.com/pub/player/${chessHandle}/stats?_=${ts}`, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const data = await res.json();
    let wins = 0, losses = 0, draws = 0;
    for (const k of ['chess_daily', 'chess960_daily', 'chess_rapid', 'chess_bullet', 'chess_blitz']) {
      const rec = data?.[k]?.record;
      if (rec) {
        wins += Number.isFinite(rec.win) ? rec.win : 0;
        losses += Number.isFinite(rec.loss) ? rec.loss : 0;
        draws += Number.isFinite(rec.draw) ? rec.draw : 0;
      }
    }
    const matches = wins + losses + draws;
    if (matches > 0) {
      const numOr0 = (v) => (Number.isFinite(v) ? v : 0);
      const rPeak = numOr0(data.chess_rapid?.best?.rating ?? data.chess_rapid?.last?.rating);
      const bPeak = numOr0(data.chess_blitz?.best?.rating ?? data.chess_blitz?.last?.rating);
      const uPeak = numOr0(data.chess_bullet?.best?.rating ?? data.chess_bullet?.last?.rating);
      const tPeak = numOr0(data.tactics?.highest?.rating);
      const winPct = Number(((wins / matches) * 100).toFixed(1));
      const drawPct = Number(((draws / matches) * 100).toFixed(1));
      const lossPct = Number((100 - winPct - drawPct).toFixed(1));
      renderChessStatsUI({
        matches,
        peak: Math.max(rPeak, bPeak, uPeak),
        wins,
        winPct,
        drawPct,
        lossPct,
        formats: [
          ['Rapid Peak', String(rPeak || '—')],
          ['Blitz Peak', String(bPeak || '—')],
          ['Bullet Peak', String(uPeak || '—')],
          ['Puzzles Peak', String(tPeak || '—')]
        ]
      });
    }
  } catch { /* fall back to verified baseline in PROFILE */ }
}

function hydrate() {
  initCardParallax();

  document.getElementById('nav-name').textContent = PROFILE.name;
  document.getElementById('hero-name').textContent = PROFILE.name;
  document.getElementById('hero-bio').textContent = PROFILE.bio;
  document.getElementById('foot-copy').textContent = `© ${new Date().getFullYear()} ${PROFILE.name}`;
  const ratingInitEl = document.getElementById('stat-rating');
  const solvedInitEl = document.getElementById('stat-solved');
  ratingInitEl.textContent = PROFILE.rating;
  ratingInitEl.dataset.target = PROFILE.rating.replace(/[^\d]/g, '') || '0';
  const rankEl = document.getElementById('stat-rank');
  rankEl.textContent = PROFILE.rank;
  rankEl.style.color = cfRankColor(PROFILE.rank);
  solvedInitEl.textContent = PROFILE.solved;
  solvedInitEl.dataset.target = PROFILE.solved.replace(/[^\d]/g, '') || '0';

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); toast(`Copied ${PROFILE.email}`); }
    catch { toast(PROFILE.email); }
  };
  document.getElementById('copy-email-hero').addEventListener('click', copyEmail);
  document.getElementById('copy-email-contact')?.addEventListener('click', copyEmail);

  const emailLink = document.getElementById('contact-email-link');
  const sendMail = document.getElementById('send-email-contact');
  if (emailLink) { emailLink.textContent = PROFILE.email; emailLink.href = `mailto:${PROFILE.email}`; }
  if (sendMail) { sendMail.href = `mailto:${PROFILE.email}`; }

  const readoutInit = document.getElementById('cf-readout');
  if (readoutInit && window.matchMedia && window.matchMedia('(hover: none)').matches) {
    readoutInit.textContent = 'Tap a point';
  }

  renderCFGraph(PROFILE.ratingPoints);
  renderContestRows(PROFILE.contests);

  const rList = document.getElementById('research-list');
  const rFrag = document.createDocumentFragment();
  PROFILE.research.forEach((r) => {
    const article = createEl('article', 'res-entry');
    const pip = createEl('div', r.pipClass ? `pip ${r.pipClass}` : 'pip', r.pip);
    const body = createEl('div');
    body.append(
      createEl('div', 'res-status', r.status),
      createEl('h3', 'res-title', r.title),
      createEl('p', 'res-desc', r.desc)
    );
    if (r.tags?.length) {
      const tagsWrap = createEl('div', 'res-tags');
      r.tags.forEach((t) => tagsWrap.appendChild(createEl('span', 'res-tag', t)));
      body.appendChild(tagsWrap);
    }
    if (r.actions?.length) {
      const linksWrap = createEl('div', 'res-links');
      r.actions.forEach((a) => {
        const link = createEl('a', '', a.label);
        link.href = safeHref(a.href);
        linksWrap.appendChild(link);
      });
      body.appendChild(linksWrap);
    }
    article.append(pip, body);
    rFrag.appendChild(article);
  });
  rList.replaceChildren(rFrag);

  const cLinks = document.getElementById('contact-links');
  const cFrag = document.createDocumentFragment();
  PROFILE.links.forEach((item) => {
    const href = safeHref(item.href);
    const isExt = href.startsWith('https:');
    const card = createEl('a', 'contact-card');
    card.style.setProperty('--accent', item.accent);
    card.href = href;
    card.target = isExt ? '_blank' : '_self';
    if (isExt) card.rel = 'noopener noreferrer';

    const meta = createEl('div', 'contact-card-meta');
    const kicker = createEl('span', 'contact-card-kicker');
    const dot = createEl('i', 'contact-card-dot');
    dot.setAttribute('aria-hidden', 'true');
    kicker.append(dot, document.createTextNode(item.label));
    meta.append(kicker, createEl('span', 'contact-card-val', item.value));

    const arrow = createEl('span', 'contact-card-arrow', '↗');
    arrow.setAttribute('aria-hidden', 'true');
    card.append(meta, arrow);
    cFrag.appendChild(card);
  });
  cLinks.replaceChildren(cFrag);

  renderChessStatsUI(PROFILE.chessStats);
}

function initScroll() {
  const prog = document.getElementById('nav-progress');
  const links = document.querySelectorAll('.nav-links a, .nav-contact');
  const secs = [...document.querySelectorAll('main section[id]')];

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    prog.style.width = `${Math.min(100, (y / max) * 100).toFixed(1)}%`;

    let cur = 'intro';
    for (const s of secs) if (y + 260 >= s.offsetTop) cur = s.id;
    links.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${cur}`));
  }, { passive: true });

  if (!window.gsap) {
    const line = document.getElementById('cf-line');
    if (line) line.style.strokeDashoffset = '0';
    document.getElementById('chess')?.classList.add('in-view');
    document.querySelectorAll('#chess-kpi-grid .ck-num').forEach((el) => {
      el.textContent = Number(el.dataset.target || 0).toLocaleString();
    });
    return;
  }

  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  let lenis = null;
  if (window.Lenis && window.ScrollTrigger) {
    lenis = new window.Lenis({ duration: 1.05, smoothWheel: true });
    lenis.on('scroll', window.ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Opening Deal Animation for Home (can replay cleanly on load or when clicking Home)
  let homeTweens = [];
  function playHomeDeal() {
    homeTweens.forEach((tw) => tw.kill());
    homeTweens = [];
    const topCards = document.querySelectorAll('.sc-1, .sc-2, .sc-3, .sc-4');
    const botCards = document.querySelectorAll('.sc-5, .sc-6, .sc-7, .sc-8');
    const heroItems = document.querySelectorAll('.hero-inner > *');

    homeTweens.push(
      gsap.set('.hero-inner', { yPercent: 0, opacity: 1 }),
      gsap.fromTo(topCards,
        { xPercent: 0, yPercent: 0, y: '-42vh', rotate: (i) => [-6, -2, 2, 6][i] ?? 0, scale: 0.86, opacity: 0 },
        { xPercent: 0, yPercent: 0, y: 0, rotate: (i) => [-14, -6, 6, 14][i] ?? 0, scale: (i) => (i === 1 || i === 2 ? 1.0 : 0.96), opacity: 1, duration: 0.78, stagger: 0.055, ease: 'power3.out', force3D: true }
      ),
      gsap.fromTo(botCards,
        { xPercent: 0, yPercent: 0, y: '42vh', rotate: (i) => [6, 2, -2, -6][i] ?? 0, scale: 0.86, opacity: 0 },
        { xPercent: 0, yPercent: 0, y: 0, rotate: (i) => [12, 5, -5, -12][i] ?? 0, scale: (i) => (i === 1 || i === 2 ? 1.0 : 0.96), opacity: 1, duration: 0.78, stagger: 0.055, ease: 'power3.out', force3D: true }
      ),
      gsap.fromTo(heroItems,
        { y: 18, opacity: 0.9 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.05, delay: 0.04, ease: 'power3.out', force3D: true }
      )
    );
  }

  // Dynamic Codeforces animations (always targets current #cf-line even after live API redraw)
  let cpCounterTweens = [];
  function playCPGraphAndCounters() {
    cpCounterTweens.forEach((tw) => tw.kill());
    cpCounterTweens = [];

    const line = document.getElementById('cf-line');
    if (line) {
      const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 1000;
      line.style.strokeDasharray = String(len);
      gsap.fromTo(line,
        { strokeDashoffset: len },
        { strokeDashoffset: 0, duration: 0.85, ease: 'power2.out', overwrite: 'auto' }
      );
    }

    ['stat-rating', 'stat-solved'].forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const target = Number(el.dataset.target || String(el.textContent).replace(/[^\d]/g, '') || 0);
      if (!target) return;
      const proxy = { v: 0 };
      const tw = gsap.to(proxy, {
        v: target,
        duration: 0.7,
        ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(proxy.v).toLocaleString(); }
      });
      cpCounterTweens.push(tw);
    });
  }

  function resetCPGraph() {
    cpCounterTweens.forEach((tw) => tw.kill());
    cpCounterTweens = [];
    const line = document.getElementById('cf-line');
    if (line) {
      const len = typeof line.getTotalLength === 'function' ? line.getTotalLength() : 1000;
      line.style.strokeDasharray = String(len);
      gsap.to(line, { strokeDashoffset: len, duration: 0.35, ease: 'power1.in', overwrite: 'auto' });
    }
  }

  // Smooth navbar / anchor scrolling that plays nicely with Lenis & ScrollTrigger
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      if (history.replaceState) history.replaceState(null, '', href);

      const finishScroll = () => {
        if (window.ScrollTrigger) window.ScrollTrigger.update();
      };

      if (lenis) {
        lenis.scrollTo(href === '#intro' ? 0 : target, {
          duration: 0.9,
          force: true,
          onComplete: finishScroll
        });
      } else {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Play Home opening animation when landing at top
  if (window.scrollY < 160 && (!window.location.hash || window.location.hash === '#intro')) {
    playHomeDeal();
  }

  if (!window.ScrollTrigger) {
    document.getElementById('cp')?.classList.add('in-view');
    playCPGraphAndCounters();
    return;
  }

  // Double Curtain-Part Scroll Transition: smooth GPU-only scrub with zero jitter!
  gsap.to('.sc-1, .sc-2', {
    xPercent: -80, yPercent: -20, rotate: -26, opacity: 0, ease: 'none', immediateRender: false, force3D: true,
    scrollTrigger: { trigger: '#intro', start: 'top top', end: 'bottom top', scrub: 0.35 }
  });
  gsap.to('.sc-3, .sc-4', {
    xPercent: 80, yPercent: -20, rotate: 26, opacity: 0, ease: 'none', immediateRender: false, force3D: true,
    scrollTrigger: { trigger: '#intro', start: 'top top', end: 'bottom top', scrub: 0.35 }
  });
  gsap.to('.sc-5, .sc-6', {
    xPercent: -80, yPercent: 20, rotate: 24, opacity: 0, ease: 'none', immediateRender: false, force3D: true,
    scrollTrigger: { trigger: '#intro', start: 'top top', end: 'bottom top', scrub: 0.35 }
  });
  gsap.to('.sc-7, .sc-8', {
    xPercent: 80, yPercent: 20, rotate: -24, opacity: 0, ease: 'none', immediateRender: false, force3D: true,
    scrollTrigger: { trigger: '#intro', start: 'top top', end: 'bottom top', scrub: 0.35 }
  });

  gsap.to('.hero-inner', {
    yPercent: -18,
    opacity: 0,
    ease: 'none',
    immediateRender: false,
    force3D: true,
    scrollTrigger: { trigger: '#intro', start: '24% top', end: '86% top', scrub: 0.35 }
  });

  // Giant Codeforces 3-bar background scrub-rises organically in sync with scrolling into CP!
  gsap.fromTo('.cf-bar-yellow',
    { yPercent: 70, opacity: 0 },
    { yPercent: 0, opacity: 0.52, ease: 'none', scrollTrigger: { trigger: '#cp', start: 'top 95%', end: 'top 25%', scrub: true } }
  );
  gsap.fromTo('.cf-bar-blue',
    { yPercent: 95, opacity: 0 },
    { yPercent: 0, opacity: 0.56, ease: 'none', scrollTrigger: { trigger: '#cp', start: 'top 98%', end: 'top 20%', scrub: true } }
  );
  gsap.fromTo('.cf-bar-red',
    { yPercent: 60, opacity: 0 },
    { yPercent: 0, opacity: 0.50, ease: 'none', scrollTrigger: { trigger: '#cp', start: 'top 92%', end: 'top 28%', scrub: true } }
  );

  // CP content entrance choreography (replays smoothly down & up)
  gsap.from('.cp-head, .cp-stats, .cp-grid-full > div', {
    y: 44,
    opacity: 0,
    duration: 0.78,
    stagger: 0.1,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#cp',
      start: 'top 80%',
      end: 'bottom 18%',
      toggleActions: 'play reverse play reverse'
    }
  });

  // Codeforces rating line & counters (always targets the live SVG line)
  window.ScrollTrigger.create({
    trigger: '#cp',
    start: 'top 80%',
    end: 'bottom 18%',
    onEnter: () => {
      document.getElementById('cp')?.classList.add('in-view');
      playCPGraphAndCounters();
    },
    onEnterBack: () => {
      document.getElementById('cp')?.classList.add('in-view');
      playCPGraphAndCounters();
    },
    onLeave: () => {
      document.getElementById('cp')?.classList.remove('in-view');
      resetCPGraph();
    },
    onLeaveBack: () => {
      document.getElementById('cp')?.classList.remove('in-view');
      resetCPGraph();
    }
  });

  // Handle direct page load onto a specific hash (e.g., /#cp or /#intro)
  window.addEventListener('load', () => {
    window.ScrollTrigger.refresh();
    const cpEl = document.getElementById('cp');
    if (cpEl) {
      const r = cpEl.getBoundingClientRect();
      if (r.top < window.innerHeight * 0.85 && r.bottom > window.innerHeight * 0.15) {
        cpEl.classList.add('in-view');
        playCPGraphAndCounters();
      }
    }
  });

  // Research Section Choreography — plays BOTH scrolling down & back up!
  gsap.from('#res-mega-title', {
    x: -70, opacity: 0, duration: 0.8, ease: 'power4.out',
    scrollTrigger: {
      trigger: '#research', start: 'top 80%', end: 'bottom 18%',
      toggleActions: 'play reverse play reverse'
    }
  });

  gsap.from('#robot-img', {
    y: 80, opacity: 0, scale: 0.88, duration: 0.95, ease: 'power3.out',
    scrollTrigger: {
      trigger: '#research', start: 'top 80%', end: 'bottom 18%',
      toggleActions: 'play reverse play reverse'
    }
  });

  gsap.to('.robot-art', {
    y: -26, ease: 'none',
    scrollTrigger: { trigger: '#research', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // 3 Frosted glass research blocks — scrub cleanly to razor-aligned x: 0!
  gsap.fromTo('.res-entry',
    { x: 64, opacity: 0 },
    {
      x: 0, opacity: 1, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: '#research', start: 'top 90%', end: 'center 62%', scrub: 0.65 }
    }
  );

  gsap.fromTo('.res-entry .pip',
    { scale: 0.4, rotate: -60 },
    {
      scale: 1, rotate: 0, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: '#research', start: 'top 88%', end: 'center 62%', scrub: 0.65 }
    }
  );

  // Flanking Chess Pieces (All 10!) — 1-to-1 SCRUBbed so scrolling DOWN & UP ALWAYS reverses smoothly!
  const leftSpecs = [
    ['.fp-king', -8],
    ['.fp-pawn-lt', 12],
    ['.fp-rook', 7],
    ['.fp-bishop', -6],
    ['.fp-knight-lb', 10]
  ];
  leftSpecs.forEach(([sel, rot]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.fromTo(el,
      { x: -150, opacity: 0, rotate: rot - 22, scale: 0.82 },
      {
        x: 0, opacity: el.matches('.fp-pawn-lt, .fp-knight-lb') ? 0.62 : 1,
        rotate: rot, scale: 1, ease: 'none',
        scrollTrigger: { trigger: '#chess', start: 'top 95%', end: 'center 55%', scrub: 0.7 }
      }
    );
  });

  const rightSpecs = [
    ['.fp-knight', -7, -1],
    ['.fp-bishop-rt', -12, 1],
    ['.fp-queen', -8, 1],
    ['.fp-pawn-r', 9, 1],
    ['.fp-rook-rb', -10, 1]
  ];
  rightSpecs.forEach(([sel, rot, sx]) => {
    const el = document.querySelector(sel);
    if (!el) return;
    gsap.fromTo(el,
      { x: 150, opacity: 0, rotate: rot + 22, scaleX: sx * 0.82, scaleY: 0.82 },
      {
        x: 0, opacity: el.matches('.fp-bishop-rt, .fp-rook-rb') ? 0.6 : 1,
        rotate: rot, scaleX: sx, scaleY: 1, ease: 'none',
        scrollTrigger: { trigger: '#chess', start: 'top 95%', end: 'center 55%', scrub: 0.7 }
      }
    );
  });

  gsap.to('.chess-flank-left', {
    y: -48, ease: 'none',
    scrollTrigger: { trigger: '#chess', start: 'top bottom', end: 'bottom top', scrub: true }
  });
  gsap.to('.chess-flank-right', {
    y: 48, ease: 'none',
    scrollTrigger: { trigger: '#chess', start: 'top bottom', end: 'bottom top', scrub: true }
  });

  // Chess Center KPIs — 1-to-1 SCRUBbed so scrolling UP reverses them cleanly every single time!
  gsap.fromTo('.chess-kpi',
    { y: 56, opacity: 0, scale: 0.94 },
    {
      y: 0, opacity: 1, scale: 1, stagger: 0.08, ease: 'none',
      scrollTrigger: { trigger: '#chess', start: 'top 92%', end: 'center 58%', scrub: 0.6 }
    }
  );

  // Counters & WDL Bar: reliably animate on enter AND reset/reverse cleanly when scrolled back up!
  let activeCounterTweens = [];
  function runChessCounters() {
    activeCounterTweens.forEach((tw) => tw.kill());
    activeCounterTweens = [];
    document.querySelectorAll('#chess-kpi-grid .ck-num').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const proxy = { v: 0 };
      const tw = gsap.to(proxy, {
        v: target, duration: 0.7, ease: 'power2.out',
        onUpdate: () => { el.textContent = Math.round(proxy.v).toLocaleString(); }
      });
      activeCounterTweens.push(tw);
    });
  }

  function resetChessCounters() {
    if (window.innerWidth <= 640) return;
    activeCounterTweens.forEach((tw) => tw.kill());
    activeCounterTweens = [];
    document.querySelectorAll('#chess-kpi-grid .ck-num').forEach((el) => {
      el.textContent = '0';
    });
  }

  window.ScrollTrigger.create({
    trigger: '#chess',
    start: 'top 82%',
    end: 'bottom 18%',
    onEnter: () => {
      document.getElementById('chess')?.classList.add('in-view');
      runChessCounters();
    },
    onEnterBack: () => {
      document.getElementById('chess')?.classList.add('in-view');
      runChessCounters();
    },
    onLeave: () => {
      document.getElementById('chess')?.classList.remove('in-view');
      resetChessCounters();
    },
    onLeaveBack: () => {
      document.getElementById('chess')?.classList.remove('in-view');
      resetChessCounters();
    }
  });

  // Contact entrance choreography (replays cleanly scrolling down & back up)
  gsap.from('.contact-top, .contact-email-bar', {
    y: 44,
    opacity: 0,
    duration: 0.78,
    stagger: 0.12,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 84%',
      end: 'bottom 15%',
      toggleActions: 'play reverse play reverse'
    }
  });
  gsap.from('.contact-card', {
    y: 34,
    opacity: 0,
    duration: 0.65,
    stagger: 0.06,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: '#contact',
      start: 'top 78%',
      end: 'bottom 15%',
      toggleActions: 'play reverse play reverse'
    }
  });
}

document.addEventListener('DOMContentLoaded', () => {
  hydrate();
  initScroll();
  syncLiveProfiles();
});
