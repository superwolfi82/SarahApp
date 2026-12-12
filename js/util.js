export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

/** Picks `n` distinct items, always including `must`. */
export function sampleWith(list, must, n) {
  const others = shuffle(list.filter((x) => x !== must)).slice(0, n - 1);
  return shuffle([must, ...others]);
}

/** Small DOM helper: el('button', { class: 'x', onclick }, child, ...) */
export function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') node.className = v;
    else if (k === 'style' && typeof v === 'object') {
      for (const [prop, val] of Object.entries(v)) node.style.setProperty(prop, val);
    }
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (k in node && k !== 'list') node[k] = v;
    else node.setAttribute(k, v === true ? '' : v);
  }
  node.append(...children.flat().filter((c) => c != null));
  return node;
}
