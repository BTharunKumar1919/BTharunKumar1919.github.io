// Turns {{ side thought }} in Markdown into a small glowing dot that opens a floating note.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function walk(node) {
  if (!node.children) return;
  const out = [];
  for (const child of node.children) {
    if (child.type === 'text' && child.value.includes('{{')) {
      const re = /\{\{([\s\S]+?)\}\}/g;
      let last = 0, m;
      while ((m = re.exec(child.value))) {
        if (m.index > last) out.push({ type: 'text', value: child.value.slice(last, m.index) });
        const note = esc(m[1].trim());
        out.push({
          type: 'html',
          value: `<button type="button" class="aside-dot" aria-label="Side thought" aria-expanded="false"></button><span class="aside-note">${note}</span>`,
        });
        last = m.index + m[0].length;
      }
      if (last < child.value.length) out.push({ type: 'text', value: child.value.slice(last) });
    } else {
      walk(child);
      out.push(child);
    }
  }
  node.children = out;
}

export default function remarkAside() {
  return (tree) => walk(tree);
}
