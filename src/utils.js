export function add(a, b) {
  return a + b;
}

export function double(n) {
  return n * 2;
}

export function toTitleCase(s) {
  return s
    .toLowerCase()
    .split(" ")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function greet(name) {
  return toTitleCase(name);
}