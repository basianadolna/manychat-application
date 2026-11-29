import c from './content.js?v=4';
const el = (tag, value, cls) => {
  const node = document.createElement(tag);
  if (value) node.textContent = value;
  if (cls) node.className = cls;
  return node;
};
const add = (parent, tag, value, cls) => parent.appendChild(el(tag, value, cls));
const chrome = add(document.body, 'header', '', 'chrome');
add(chrome, 'strong', c.title);
const avatars = add(chrome, 'div', '', 'avatars');
add(avatars, 'span', 'BN').setAttribute('aria-label', c.name);
const horse = add(avatars, 'span', '🐴');
horse.title = 'Anonymous Horse (view only)';
horse.setAttribute('role', 'img');
horse.setAttribute('aria-label', horse.title);
const nav = add(chrome, 'div', '', 'tools');
const file = add(nav, 'details');
add(file, 'summary', 'File');
const versions = add(file, 'ul', '', 'versions');
for (const version of c.history) add(versions, 'li', version);
add(nav, 'span', 'Edit    View    Insert    Format    Tools    Help', 'menu');
add(nav, 'small', c.labels.status, 'saved');
const toolbar = add(chrome, 'div', '', 'document-tools');
add(toolbar, 'span', 'Reading view');
add(toolbar, 'span', 'Suggested edits visible');
const main = add(document.body, 'main');
add(main, 'p', 'Application for Manychat', 'kicker');
add(main, 'h1', 'B2B Marketing Director');
add(main, 'p', c.name + ' · ' + c.location, 'byline');
const typing = add(main, 'p', c.typing[0], 'typing');
typing.setAttribute('aria-hidden', 'true');
const section = key => {
  const block = add(main, 'section', '', key);
  add(block, 'h2', c.labels[key]);
  return block;
};
const lines = (block, values) => values.forEach(value => add(block, 'p', value));
const comments = [];
function comment(block, index) {
  const [author, note] = c.comments[index];
  const aside = add(block, 'aside', '', 'comment');
  comments.push(aside);
  add(aside, 'strong', author);
  add(aside, 'p', note);
  const button = add(aside, 'button', 'Resolve');
  button.addEventListener('click', () => {
    aside.classList.add('resolved');
    aside.inert = true;
    const next = comments.find(item => !item.inert);
    if (next) next.querySelector('button').focus();
    else {
      status.textContent = c.labels.resolved;
      status.focus();
    }
  });
}
const who = section('who');
const editing = add(who, "p", "", "tracked");
add(editing, "del", "Dear Hiring Manager,");
const greeting = add(editing, 'ins', 'Hi, Manychat.');
greeting.appendChild(el('span', '', 'live-caret')).setAttribute('aria-hidden', 'true');
const opening = add(who, 'p');
add(opening, 'mark', c.intro[0].replace('Hi, Manychat. ', ''));
comment(who, 0);
lines(who, c.intro.slice(1));
const exhibit = section('exhibit');
add(exhibit, 'blockquote', c.story);
lines(exhibit, c.exhibit);
const ledger = section('ledger');
const table = add(ledger, 'table');
const head = add(add(table, 'thead'), 'tr');
add(head, 'th', 'You asked for').scope = 'col';
add(head, 'th', 'What I have').scope = 'col';
const rows = add(table, 'tbody');
for (const [label, value] of c.ledger) {
  const row = add(rows, 'tr');
  add(row, 'th', label).scope = 'row';
  add(row, 'td', value);
}

const receipts = section('stats');
add(receipts, 'p', c.range);
const band = add(receipts, 'ul', '', 'receipt-lines');
for (const [number, label] of c.stats) {
  const line = add(band, 'li');
  add(line, 'strong', number);
  line.append(' · ' + label);
}

comment(receipts, 1);
main.insertBefore(receipts, ledger);
const work = section('work');
const list = add(work, 'dl');
for (const [label, value] of c.work) {
  add(list, 'dt', label);
  add(list, 'dd', value);
}
const days = section('days');
add(days, 'p', "By day 90, Sales and I should agree on what counts as a qualified opportunity and be able to say which campaigns are bringing them in.");
const roadmap = add(days, 'div', '', 'roadmap');
for (const [period, heading, bullets] of c.days) {
  const card = add(roadmap, 'div');
  add(card, 'small', period);
  add(card, 'h3', heading);
  const points = add(card, 'ul');
  for (const bullet of bullets) add(points, 'li', bullet);
}
comment(days, 2);
const status = add(main, 'p', '', 'status');
status.setAttribute('role', 'status');
status.tabIndex = -1;
const offer = add(section('offer'), 'ul');
for (const item of c.offer) add(offer, 'li', item);
add(section('fine'), 'p', c.fine);
const closing = add(main, 'footer');
add(closing, 'p', c.close);
const actions = add(closing, 'div', '', 'actions');
add(actions, 'a', c.labels.interview, 'primary').href = 'mailto:' + c.email + '?subject=' + encodeURIComponent("B2B Marketing Director: let's talk");
const share = add(actions, 'button', c.labels.share);
share.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(location.href);
    share.textContent = c.labels.copied;
  } catch {
    status.textContent = 'Copy this link: ' + location.href;
    status.focus();
  }
});
add(actions, 'a', 'LinkedIn').href = c.linkedin;
add(closing, 'small', c.labels.footer);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let ticker;
function updateMotion() {
  clearInterval(ticker);
  if (motion.matches) {
    typing.textContent = c.typing[0];
    return;
  }
  let message = 0;
  ticker = setInterval(() => {
    message = (message + 1) % c.typing.length;
    typing.textContent = c.typing[message];
  }, 4500);
}
motion.addEventListener('change', updateMotion);
updateMotion();
