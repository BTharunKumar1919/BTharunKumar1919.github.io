// Turns {{ side thought }} in Markdown into a small glowing dot that opens a floating note.
// Works even when the thought contains emphasis, links or inline HTML (shown as plain text).
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function plain(node) {
  if (node.type === 'text' || node.type === 'inlineCode' || node.type === 'html') return node.value || '';
  if (node.type === 'break') return ' ';
  return (node.children || []).map(plain).join('');
}

const asideHtml = (text) => ({
  type: 'html',
  value: `<button type="button" class="aside-dot" aria-label="Side thought" aria-expanded="false"></button><span class="aside-note">${esc(text.trim())}</span>`,
});

function process(children) {
  const out = [];
  let i = 0;
  while (i < children.length) {
    const c = children[i];
    const open = c.type === 'text' ? c.value.indexOf('{{') : -1;
    if (open === -1) { out.push(c); i++; continue; }
    // find the closing }} in this or a later sibling
    const head = c.value.slice(open + 2);
    let buf = head;
    let j = i;
    let close = buf.indexOf('}}');
    const pieces = [];
    while (close === -1 && ++j < children.length) {
      const n = children[j];
      if (n.type === 'text') {
        const k = n.value.indexOf('}}');
        if (k === -1) { pieces.push(n.value); } else { pieces.push(n.value.slice(0, k)); close = k; var tail = n.value.slice(k + 2); break; }
      } else pieces.push(plain(n));
    }
    if (close === -1) { out.push(c); i++; continue; }     // no closing braces: leave as is
    let note, after;
    if (j === i) { note = buf.slice(0, close); after = buf.slice(close + 2); }
    else { note = head + pieces.join(''); after = tail; }
    if (open > 0) out.push({ type: 'text', value: c.value.slice(0, open) });
    out.push(asideHtml(note));
    // keep scanning the rest of the closing node's text for more asides
    const rest = { type: 'text', value: after };
    children.splice(j, 1, rest);
    i = j;
  }
  return out;
}

function walk(node) {
  if (!node.children) return;
  node.children = process(node.children);
  node.children.forEach(walk);
}

export default function remarkAside() {
  return (tree) => walk(tree);
}
