function randomHexColor() {
  return '#' + Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
}

function hexToRgb(hex) {
  const value = parseInt(hex.slice(1), 16);
  const r = (value >> 16) & 255;
  const g = (value >> 8) & 255;
  const b = value & 255;
  return `rgb(${r}, ${g}, ${b})`;
}

function hexToHsl(hex) {
  const value = parseInt(hex.slice(1), 16);
  let r = ((value >> 16) & 255) / 255;
  let g = ((value >> 8) & 255) / 255;
  let b = (value & 255) / 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = (g - b) / d + (g < b ? 6 : 0); break;
      case g: h = (b - r) / d + 2; break;
      case b: h = (r - g) / d + 4; break;
    }
    h /= 6;
  }

  return `hsl(${Math.round(h * 360)}, ${Math.round(s * 100)}%, ${Math.round(l * 100)}%)`;
}

const generateBtn = document.getElementById('generateBtn');
const copyBtn = document.getElementById('copyBtn');
const colorCard = document.getElementById('colorCard');
const colorValue = document.getElementById('colorValue');
const hexValue = document.getElementById('hexValue');
const rgbValue = document.getElementById('rgbValue');
const hslValue = document.getElementById('hslValue');

function updateColor() {
  const hex = randomHexColor();
  const rgb = hexToRgb(hex);
  const hsl = hexToHsl(hex);

  colorCard.style.backgroundColor = hex;
  colorValue.textContent = hex;
  hexValue.textContent = hex;
  rgbValue.textContent = rgb;
  hslValue.textContent = hsl;
}

generateBtn.addEventListener('click', updateColor);
copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(colorValue.textContent);
    copyBtn.textContent = 'Αντιγράφηκε!';
    setTimeout(() => (copyBtn.textContent = 'Αντιγραφή'), 1200);
  } catch (error) {
    alert('Δεν ήταν δυνατή η αντιγραφή.');
  }
});

updateColor();
