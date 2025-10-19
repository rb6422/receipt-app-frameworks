export function uid(prefix = '') {
  return prefix + Math.random().toString(36).slice(2, 9);
}

export function clamp(text: string, max = 140) {
  return text.length > max ? text.slice(0, max - 3) + '...' : text;
}
