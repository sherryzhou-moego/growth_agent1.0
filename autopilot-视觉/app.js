/* Autopilot page, rebuilt as a static copy for the three visual attempts.
   One DOM for every attempt: only the stylesheet scope on <body> (v0–v3) changes.
   Business: KLOS Fine Pet Salon (in-store salon). Client names are made up. */

const IC = {
  bolt: '<path d="M9.2 1.8 3.5 9h4l-.7 5.2L12.5 7h-4l.7-5.2Z"/>',
  phone: '<path d="M3 2.8h2.6l1.2 3-1.6 1.1a7.4 7.4 0 0 0 3.9 3.9l1.1-1.6 3 1.2v2.6c0 .6-.5 1-1 1A10.2 10.2 0 0 1 2 3.8c0-.5.4-1 1-1Z"/>',
  text: '<path d="M2.5 3.5h11v7.5H7l-3 2.5V11H2.5V3.5Z"/>',
  mail: '<path d="M2 3.8h12v8.4H2V3.8Zm0 .6 6 4.4 6-4.4"/>',
  moon: '<path d="M13 9.6A5.6 5.6 0 0 1 6.4 3 5.6 5.6 0 1 0 13 9.6Z"/>',
  shield: '<path d="M8 1.8 13 3.6v4c0 3-2 5.4-5 6.6-3-1.2-5-3.6-5-6.6v-4L8 1.8Zm-2.2 6.4 1.6 1.6 2.9-3"/>'
};
const icon = k => `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k]}</svg>`;

// Flow card: [name, condition, icon]
const DORMANT = ['Dormant', 'Holidays and events only', 'moon'];   // a 4th item = how many are parked there
const TASKS = [
  {
    id: 'lead', name: 'New lead follow-up', aim: 'Get every prospect to a first appointment',
    flow: [['Trigger', 'New lead', 'bolt'], ['Step 1', 'Same day · within 5 min · Call', 'phone'], ['Day 7', 'No reply, no booking · Text', 'text'], ['Day 30', 'Still no reply · Email', 'mail'], [...DORMANT, 4]],
    // [name, pet, hue, step, dot, time, what, next]
    people: [
      ['Troy N.', 'Sunny', 28, 'Step 1', 'green', '10:46 AM', 'Called · asked for a call back after 5 PM', 'Call back today · 5:00 PM'],
      ['Kayla D.', 'Murphy', 268, 'Step 1', '', '10:41 AM', 'Called, no answer · left voicemail + text', 'Text on Day 7 · in 7 days'],
      ['Omar H.', 'Stella', 200, 'Step 1', '', '10:20 AM', 'Called, no answer · left voicemail + text', 'Text on Day 7 · in 7 days'],
      ['Priya S.', 'Biscuit', 320, 'Day 7', '', '9:05 AM', 'Texted 2 open times · no reply yet', 'Email on Day 30 · in 23 days'],
      ['Marcus J.', 'Zoey', 95, 'Day 7', '', '9:04 AM', 'Texted 2 open times · no reply yet', 'Email on Day 30 · in 23 days'],
      ['Elaine G.', 'Duke', 172, 'Day 30', '', '9:02 AM', 'Emailed a first-groom offer · no reply yet', 'Moves to Dormant · in 30 days']
    ],
    done: [
      ['Becca S.', 'Archie', 350, 'Booked', 'green', '10:48 AM', 'Booked Wed 1:00 PM with Taya · through the link', ''],
      ['Dana W.', 'Koda', 140, 'Booked', 'green', '9:52 AM', 'Booked Sat 1:30 PM with Taya · on the call', '']
    ]
  },
  {
    id: 'review', name: 'Post-visit review', aim: 'Ask for a rating after every visit',
    flow: [['Trigger', 'Visit checked out', 'bolt'], ['Step 1', '2 hours later · Text', 'text'], ['Day 3', 'No rating · Text', 'text']]
  },
  {
    id: 'rebook', name: 'Due-for-groom rebooking', aim: 'When a dog is due, someone invites them back',
    flow: [['Trigger', 'Due, nothing booked', 'bolt'], ['Step 1', 'On the due date · Text', 'text'], ['Day 7', 'No reply · Text', 'text'], ['Day 30', 'Still no reply · Email', 'mail'], DORMANT]
  },
  {
    id: 'winback', name: 'Win back lapsed clients', aim: 'Call clients who haven’t booked in 90+ days',
    flow: [['Trigger', '90 days without a booking', 'bolt'], ['Step 1', 'Up to 12 a day · Call', 'phone'], DORMANT]
  },
  {
    id: 'recurring', name: 'Recurring schedule invite', aim: 'Invite regulars to a standing 6-week slot',
    flow: [['Trigger', '3rd visit, no recurring schedule', 'bolt'], ['Day 3', '3 days after the visit · Text', 'text'], ['Day 14', 'No reply · Text', 'text']]
  }
];
TASKS.forEach(t => { t.people = t.people || []; t.done = t.done || []; });

const SORTS = [['latest', 'Latest activity'], ['step', 'Step'], ['name', 'Name']];
const state = { task: 'lead', tab: 'in', sort: 'latest', menu: false, why: false, fast: false, on: { lead: true }, was: { lead: true } };

const taskOf = id => TASKS.find(t => t.id === id);
const status = t => state.on[t.id] ? ['Running', 'success'] : state.was[t.id] ? ['Paused', 'neutral'] : ['Not on yet', 'neutral'];

function tabs() {
  return TASKS.map(t => {
    const [label] = status(t);
    const on = t.id === state.task;
    const n = label === 'Running' ? `<span class="ap-tab-n tnum">${t.people.length}</span>` : `<span class="ap-tab-n quiet">${label}</span>`;
    return `<button class="ap-tab ${on ? 'on' : ''} ${label === 'Running' ? '' : 'off'}" data-task="${t.id}" title="${t.name} · ${label}" role="tab" aria-selected="${on}" type="button"><span class="ap-tab-name">${t.name}</span>${n}</button>`;
  }).join('');
}

function flow(t) {
  const live = state.on[t.id];
  return `<div class="flow">${t.flow.map(([name, cond, ico], i) => {
    // Every step after the trigger shows how many people are on it right now.
    const n = t.flow[i][3] || t.people.filter(p => p[3] === name).length;
    return `${i ? '<span class="flow-arrow" aria-hidden="true"></span>' : ''}
      <div class="flow-card ${i === 0 ? 'trg' : ''} ${live && i && n ? 'has' : ''} ${name === 'Dormant' ? 'dorm' : ''}">
        <span class="flow-ico">${icon(ico)}</span>
        <span class="flow-name">${name}</span>
        <span class="flow-cond">${cond}</span>
        ${live && i ? `<span class="flow-stat tnum"><b>${n}</b> here now</span>` : ''}
      </div>`;
  }).join('')}</div>`;
}

function live(t) {
  const on = state.on[t.id];
  return `
    <div class="lv ${on ? '' : 'paused'}">
      <i class="lv-dot"></i><b>${on ? 'Live' : 'Paused'}</b><span class="lv-clock tnum">Mon 10:49 AM</span>
      <span class="lv-right">
        <span class="lv-note">Demo speed</span>
        <button class="lv-speed ${state.fast ? 'on' : ''}" data-act="speed" type="button" aria-pressed="${state.fast}"><span aria-hidden="true">⏩</span>${state.fast ? 'Fast' : 'Speed up'}</button>
      </span>
    </div>`;
}

function people(t) {
  let rows = (state.tab === 'in' ? t.people : t.done).slice();
  if (state.sort === 'name') rows.sort((a, b) => a[0].localeCompare(b[0]));
  if (state.sort === 'step') { const o = t.flow.map(f => f[0]); rows.sort((a, b) => o.indexOf(b[3]) - o.indexOf(a[3])); }
  const row = ([name, pet, hue, step, dot, time, what, next]) => `
    <div class="pp-row ${step === 'Booked' ? 'is-booked' : ''}">
      <span class="pp-who"><span class="pp-av" style="--h:${hue}">${name.split(' ').map(w => w[0]).join('')}</span><span class="pp-name"><b>${name}</b> · ${pet} <i>(Sample)</i></span></span>
      <span class="pp-step"><span class="tag ${step === 'Booked' ? 'success' : 'neutral'}">${step}</span></span>
      <span class="pp-last"><i class="dot ${dot}"></i><span><span class="pp-time tnum">${time}</span>${what}</span></span>
      <span class="pp-next">${next}</span>
    </div>`;
  return `
    <div class="pp-panel">
      <div class="pp-head">
        <h3 class="pp-title">People</h3>
        <div class="seg-group" role="tablist">
          <button class="seg-btn ${state.tab === 'in' ? 'active' : ''}" data-tab="in" type="button">In progress <span class="tnum">(${t.people.length})</span></button>
          <button class="seg-btn ${state.tab === 'done' ? 'active' : ''}" data-tab="done" type="button">Done <span class="tnum">(${t.done.length})</span></button>
        </div>
        <div class="pp-sort">
          <button class="pp-sort-btn" data-act="menu" aria-expanded="${state.menu}" type="button">Sort: ${SORTS.find(s => s[0] === state.sort)[1]} <span aria-hidden="true">▾</span></button>
          ${state.menu ? `<div class="pp-menu">${SORTS.map(([k, l]) => `<button class="${k === state.sort ? 'on' : ''}" data-sort="${k}" type="button">${l}${k === state.sort ? '<span>✓</span>' : ''}</button>`).join('')}</div>` : ''}
        </div>
      </div>
      <div class="pp-cols"><span>Client</span><span>Step</span><span>Latest</span><span>Next</span></div>
      ${rows.length ? rows.map(row).join('') : `<div class="pp-empty">No one here yet.</div>`}
    </div>`;
}

function detail(t) {
  const [label, cls] = status(t);
  const on = !!state.on[t.id];
  const started = state.was[t.id];
  const note = on ? '<b>Started Monday.</b> First results come in your weekly report.'
    : started ? '<b>Paused.</b> Nothing is sent while it’s off.'
    : '<b>Not on yet.</b> Nothing is sent until you turn it on.';
  return `
    <div class="ap-detail-head">
      <div class="ap-head-left">
        <div class="title-row"><h2 class="panel-title">${t.name}</h2><span class="tag ${cls} ap-status">${label}</span></div>
        <p class="panel-sub">${t.aim}</p>
      </div>
      <div class="ap-head-right">
        <button class="btn btn-secondary btn-sm" type="button">Settings</button>
        <button class="switch ${on ? 'on' : ''}" data-act="switch" type="button" role="switch" aria-checked="${on}" aria-label="${t.name}: on or off"><span>${on ? 'On' : 'Off'}</span><span class="switch-track"></span></button>
      </div>
    </div>
    ${flow(t)}
    ${started ? live(t) + people(t) : ''}
    <div class="ap-result tnum">${note}<button class="link" type="button">Change how this works →</button></div>`;
}

function render() {
  const t = taskOf(state.task);
  document.querySelector('.ap-list').innerHTML = tabs();
  document.querySelector('.ap-detail').innerHTML = detail(t);
  document.querySelector('.ap-foot').innerHTML = `
    <div class="fold">
      <div class="fold-top"><span class="prot-lead"><span class="prot-ico">${icon('shield')}</span><span><b>Protected:</b> 2 clients never contacted</span></span><button class="link" data-act="why" type="button">${state.why ? 'Hide' : 'Why'}</button></div>
      ${state.why ? '<div class="fold-body"><span class="tag neutral">Opted out of texts</span><span class="tag neutral">On your do-not-contact list</span></div>' : ''}
    </div>
    <div class="foot-note">One contact per client every 7 days · 9 AM–7 PM only · every message has an opt-out.</div>`;
}

document.addEventListener('click', e => {
  const b = e.target.closest('button');
  const hadMenu = state.menu;
  state.menu = false;
  if (b) {
    const d = b.dataset;
    if (d.task) { state.task = d.task; state.tab = 'in'; }
    else if (d.tab) state.tab = d.tab;
    else if (d.sort) state.sort = d.sort;
    else if (d.act === 'menu') state.menu = !hadMenu;
    else if (d.act === 'why') state.why = !state.why;
    else if (d.act === 'speed') state.fast = !state.fast;
    else if (d.act === 'switch') { state.on[state.task] = !state.on[state.task]; state.was[state.task] = true; }
    else if (d.v) { setV(d.v); return; }
  }
  if (b || hadMenu) render();
});

/* ── The switcher on top: 现状 / 1 / 2 / 3 ── */
const CLAIMS = {
  0: '现状：主 demo 当前的样子，用来对照。',
  1: '尝试 1 · 轻：去掉卡片和边框，用字号、留白和一条时间线说话；颜色只留给状态。',
  2: '尝试 2 · 密：像一张工作台，所有区块收紧成条，一屏看完，数字和时间对齐成列。',
  3: '尝试 3 · 重点：每一步同样分量，卡上的大数字是这一步现在有几个人；绿色只表示“成了 / 在运行”。'
};
function setV(v) {
  if (!CLAIMS[v]) v = '1';
  document.body.className = 'v' + v;
  document.querySelectorAll('.vbar [data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === String(v)));
  document.querySelector('.vbar-claim').textContent = CLAIMS[v];
  history.replaceState(null, '', '?v=' + v);
}

render();
setV(new URLSearchParams(location.search).get('v') || '1');
