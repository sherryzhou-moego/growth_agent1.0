/* Shared sample data for the three Autopilot variants.
   Business: KLOS Fine Pet Salon (in-store salon, owner Kevin). Client names are made up.
   Moment in the demo: Wednesday 9:37 AM, Autopilot switched on Monday. */

// Person: [name, pet, step index, events, next, outcome?, needsYou?]
// Event: "Day h:mm AM|kind|what happened"   kind = call | text | email | done
function P(name, pet, step, events, next, outcome, needs) {
  return {
    name, pet, step, next: next || '', outcome: outcome || '', needs: needs || '',
    events: events.map(e => { const [when, kind, what] = e.split('|'); return { when, kind, what }; })
  };
}

const TASKS = [
  {
    id: 'lead', name: 'New lead follow-up', aim: 'Get every prospect to a first appointment',
    // One plain sentence: what sets it off, then what I do.
    when: 'When someone new asks about a groom',
    plain: 'I call within 5 minutes. No answer? I text on Day 7 and email on Day 30.',
    fact: '42 of your last 67 website leads never got a reply.',
    trigger: 'New lead comes in',
    steps: [
      { name: 'Call within 5 min', orig: 'Step 1', rule: 'Same day' },
      { name: 'Text on Day 7', orig: 'Day 7', rule: 'If no reply and no booking', first: 'First one goes out Mon' },
      { name: 'Email on Day 30', orig: 'Day 30', rule: 'If still no reply', first: 'First one goes out in January' }
    ],
    doneName: 'Booked', unit: 'leads', result: '5 new leads · 2 booked',
    people: [
      P('Kayla D.', 'Murphy', 0, ['Tue 3:09 PM|lead|Asked about a full groom on your website', 'Tue 3:11 PM|call|Called, no answer · left voicemail + text'], 'Text on Day 7 · Tue'),
      P('Troy N.', 'Sunny', 0, ['Mon 11:16 AM|call|Called, no answer · left voicemail + text'], 'Text on Day 7 · Mon'),
      P('Omar H.', 'Stella', 0, ['Mon 10:23 AM|call|Called, no answer · left voicemail + text'], 'Text on Day 7 · Mon'),
      P('Priya S.', 'Biscuit', 0, ['Tue 9:04 AM|call|Called · answered', 'Tue 9:07 AM|done|Booked a first groom · Fri 10:00 AM'], '', 'Booked · Fri 10:00 AM'),
      P('Dana W.', 'Koda', 0, ['Mon 6:42 PM|lead|Asked about a bath on your website, after closing', 'Mon 6:44 PM|call|Called · answered', 'Mon 6:47 PM|done|Booked a first bath · Sat 1:30 PM'], '', 'Booked · Sat 1:30 PM')
    ]
  },
  {
    id: 'review', name: 'Post-visit review', aim: 'Ask for a rating after every visit',
    when: 'After every visit',
    plain: 'I text 2 hours later to ask for a rating. Happy clients get your Google link. Low scores go to you the same day.',
    trigger: 'Visit checked out',
    steps: [
      { name: 'Text 2 hours later', orig: 'Step 1', rule: 'Ask for a rating' },
      { name: 'One reminder on Day 3', orig: 'Day 3', rule: 'If no rating', first: 'First one goes out Thu' }
    ],
    doneName: 'Rated', unit: 'visits', result: '18 asked · 7 rated', moreIn: 7, moreDone: 4,
    people: [
      P('Hannah R.', 'Moose', 0, ['Tue 4:40 PM|text|Asked for a rating'], 'Reminder on Day 3 · Fri'),
      P('Luis M.', 'Pepper', 0, ['Tue 2:15 PM|text|Asked for a rating'], 'Reminder on Day 3 · Fri'),
      P('Grace T.', 'Winston', 0, ['Tue 12:05 PM|text|Asked for a rating'], 'Reminder on Day 3 · Fri'),
      P('Ben A.', 'Tilly', 0, ['Mon 5:10 PM|text|Asked for a rating'], 'Reminder on Day 3 · Thu'),
      P('Nora K.', 'Archie', 0, ['Tue 1:30 PM|text|Asked for a rating', 'Tue 1:52 PM|done|Rated 5 stars · sent your Google link'], '', '5 stars · Google link sent'),
      P('Sam P.', 'Lulu', 0, ['Mon 3:20 PM|text|Asked for a rating', 'Mon 4:02 PM|done|Rated 5 stars · sent your Google link'], '', '5 stars · Google link sent'),
      P('Ivy C.', 'Bruno', 0, ['Mon 1:45 PM|text|Asked for a rating', 'Mon 6:15 PM|done|Rated 4 stars · sent your Google link'], '', '4 stars · Google link sent')
    ]
  },
  {
    id: 'rebook', name: 'Due-for-groom rebooking', aim: 'When a dog is due, someone invites them back',
    when: 'When a dog is due and has nothing booked',
    plain: 'I text the owner 2–3 open times. No reply? I text again on Day 7 and email on Day 30.',
    fact: '16 regulars are due this week with nothing booked.',
    trigger: 'Dog is due, nothing booked',
    steps: [
      { name: 'Text 2–3 open times', orig: 'Step 1', rule: 'On the due date' },
      { name: 'Text again on Day 7', orig: 'Day 7', rule: 'If no reply', first: 'First one goes out Mon' },
      { name: 'Email on Day 30', orig: 'Day 30', rule: 'If still no reply', first: 'First one goes out in January' }
    ],
    doneName: 'Booked', unit: 'clients', result: '6 invited · 2 booked',
    people: [
      P('Megan F.', 'Teddy', 0, ['Wed 9:02 AM|text|Texted Thu 10:00 AM or Fri 2:00 PM'], 'Text again on Day 7 · Wed'),
      P('Carlos V.', 'Nala', 0, ['Tue 9:05 AM|text|Texted Thu 1:00 PM or Sat 9:30 AM'], 'Text again on Day 7 · Tue'),
      P('Ruth B.', 'Ollie', 0, ['Tue 9:03 AM|text|Texted Wed 3:00 PM or Thu 11:00 AM'], 'Text again on Day 7 · Tue'),
      P('Jon E.', 'Maple', 0, ['Mon 9:04 AM|text|Texted Wed 10:30 AM or Thu 2:30 PM'], 'Text again on Day 7 · Mon'),
      P('Tessa L.', 'Gus', 0, ['Mon 9:02 AM|text|Texted Thu 9:00 AM or Fri 1:00 PM', 'Mon 9:40 AM|done|Replied 1 · booked Thu 9:00 AM'], '', 'Booked · Thu 9:00 AM'),
      P('Andre W.', 'Poppy', 0, ['Tue 9:02 AM|text|Texted Thu 3:30 PM or Sat 11:00 AM', 'Tue 12:18 PM|done|Replied 2 · booked Sat 11:00 AM'], '', 'Booked · Sat 11:00 AM')
    ]
  },
  {
    id: 'winback', name: 'Win back lapsed clients', aim: 'Call clients who haven’t booked in 90+ days',
    when: 'When a client hasn’t booked in 90 days',
    plain: 'I call up to 12 a day. No answer? I leave a voicemail and a text. If they say yes, I book them.',
    fact: '83 clients have gone quiet.',
    trigger: '90 days without a booking',
    pool: { n: 47, label: 'waiting their turn', note: '12 more calls today' },
    steps: [
      { name: 'Call, up to 12 a day', orig: 'Step 1', rule: 'No answer: voicemail + text' }
    ],
    stepLabel: 'Waiting on a reply',
    doneName: 'Booked or closed', unit: 'clients', result: '24 called · 3 booked', moreIn: 14, moreDone: 2,
    people: [
      P('Elaine G.', 'Duke', 0, ['Tue 2:20 PM|call|Called · answered · wants a price for two dogs'], '', '', 'Wants a price for two dogs'),
      P('Marcus J.', 'Zoey', 0, ['Tue 11:40 AM|call|Called, no answer · left voicemail + text'], 'Waiting on a reply'),
      P('Wendy S.', 'Rocky', 0, ['Tue 10:15 AM|call|Called, no answer · left voicemail + text'], 'Waiting on a reply'),
      P('Phil D.', 'Daisy', 0, ['Mon 3:30 PM|call|Called · answered · will check her calendar'], 'Check back Thu'),
      P('Sofia N.', 'Bear', 0, ['Mon 2:05 PM|call|Called, no answer · left voicemail + text'], 'Waiting on a reply'),
      P('Greg H.', 'Luna', 0, ['Tue 10:50 AM|call|Called · answered', 'Tue 10:54 AM|done|Booked a full groom · Thu 11:30 AM'], '', 'Booked · Thu 11:30 AM'),
      P('Amy Z.', 'Finn', 0, ['Mon 1:10 PM|call|Called · answered', 'Mon 1:15 PM|done|Booked a bath · Fri 9:30 AM'], '', 'Booked · Fri 9:30 AM'),
      P('Cole R.', 'Mochi', 0, ['Mon 11:25 AM|call|Called · answered', 'Mon 11:27 AM|done|Asked not to be called again'], '', 'Opted out · never contacted again')
    ]
  },
  {
    id: 'recurring', name: 'Recurring schedule invite', aim: 'Invite regulars to a standing 6-week slot',
    when: 'After a regular’s 3rd visit',
    plain: 'I text an invite to a standing 6-week slot, with one reminder on Day 14.',
    fact: '172 regulars come back on their own. Only 25 have a recurring schedule.',
    trigger: '3rd visit, no recurring schedule',
    steps: [
      { name: 'Text an invite on Day 3', orig: 'Day 3', rule: '3 days after the visit' },
      { name: 'One reminder on Day 14', orig: 'Day 14', rule: 'If no reply', first: 'First one goes out next week' }
    ],
    doneName: 'Joined', unit: 'regulars', result: '5 invited · 1 joined',
    people: [
      P('Lena O.', 'Cooper', 0, ['Wed 9:15 AM|text|Invited to every 6 weeks, Wed 10:00 AM'], 'Reminder on Day 14'),
      P('Victor A.', 'Hazel', 0, ['Tue 9:12 AM|text|Invited to every 6 weeks, Fri 2:00 PM'], 'Reminder on Day 14'),
      P('Joy M.', 'Ziggy', 0, ['Tue 9:10 AM|text|Invited to every 4 weeks, Sat 9:00 AM'], 'Reminder on Day 14'),
      P('Paul K.', 'Rosie', 0, ['Mon 9:12 AM|text|Invited to every 6 weeks, Thu 1:00 PM'], 'Reminder on Day 14'),
      P('Erin Y.', 'Otis', 0, ['Mon 9:10 AM|text|Invited to every 6 weeks, Tue 11:00 AM', 'Mon 10:31 AM|done|Said yes · every 6 weeks, Tue 11:00 AM'], '', 'Joined · every 6 weeks')
    ]
  }
];

const RULES = 'One contact per client every 7 days · 9 AM–7 PM only · every message has an opt-out.';
const PROTECTED = { n: 5, why: 'These clients have asked not to be contacted, or have no phone or email on file. Autopilot skips them in every task.' };
const NOW = 'Wed 9:37 AM';

/* Helpers */
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const isDone = p => !!p.outcome;
const inProg = t => t.people.filter(p => !isDone(p));
const done = t => t.people.filter(isDone);
const nIn = t => inProg(t).length + (t.moreIn || 0);
const nDone = t => done(t).length + (t.moreDone || 0);
const last = p => p.events[p.events.length - 1];
const nextText = p => (/^Waiting/.test(p.next) ? p.next : 'Next: ' + p.next);
const needsYou = t => t.people.filter(p => p.needs).length;
function avatar(p) {
  const ini = p.name.split(' ').map(w => w[0]).join('').replace('.', '').slice(0, 2);
  let h = 0; for (const c of p.name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return `<span class="pp-av" style="--h:${h}">${esc(ini)}</span>`;
}
const who = p => `<span class="who"><b>${esc(p.name)}</b> <span>· ${esc(p.pet)}</span></span>`;
// "Tue 3:11 PM" -> sortable number (later = bigger)
function stamp(when) {
  const m = when.match(/^(\w+) (\d+):(\d+) (AM|PM)$/);
  const d = { Mon: 0, Tue: 1, Wed: 2 }[m[1]];
  const h = (Number(m[2]) % 12) + (m[4] === 'PM' ? 12 : 0);
  return d * 1440 + h * 60 + Number(m[3]);
}
// On / off state shared by a page
const ON = Object.fromEntries(TASKS.map(t => [t.id, true]));
function switchHtml(id) {
  return `<button class="switch ${ON[id] ? 'on' : ''}" data-switch="${id}" type="button" role="switch" aria-checked="${ON[id]}" aria-label="Turn this task on or off">${ON[id] ? 'On' : 'Paused'}<span class="switch-track"></span></button>`;
}
function shell(inner) {
  return `<div class="app-shell">
    <header class="topnav">
      <div class="topnav-left"><div class="brand-mark">M</div>Growth Agent <span>· KLOS Fine Pet Salon</span></div>
      <div class="owner"><div class="owner-av">K</div><div class="owner-info"><b>Kevin</b><span>Owner</span></div></div>
    </header>
    <div class="body-split">
      <nav class="subnav"><div class="subnav-btn">Dashboard</div><div class="subnav-btn active">Autopilot</div><div class="subnav-btn">Memory</div></nav>
      <main class="stage">${inner}</main>
    </div>
  </div>`;
}
function footHtml() {
  return `<div class="ap-foot">
    <div class="ap-foot-row"><span><b>Protected:</b> ${PROTECTED.n} clients never contacted</span><button class="link" data-why type="button">Why</button></div>
    <div class="why hidden" id="why">${esc(PROTECTED.why)}</div>
    <div>${esc(RULES)} Client names are samples.</div>
  </div>`;
}
