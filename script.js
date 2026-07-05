const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

let time = 0;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function lerp(a, b, t) {
  return a + (b - a) * t;
}

function easeInOut(t) {
  return t * t * (3 - 2 * t);
}

function rgba(r, g, b, a = 1) {
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function drawBackground() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const sky = ctx.createLinearGradient(0, 0, 0, canvas.height);
  sky.addColorStop(0, "#eaf8ff");
  sky.addColorStop(0.65, "#d8f0ff");
  sky.addColorStop(1, "#b8e3c0");

  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "rgba(255,255,255,0.65)";
  drawCloud(canvas.width * 0.18, canvas.height * 0.18, 1.05);
  drawCloud(canvas.width * 0.78, canvas.height * 0.23, 0.85);
}

function drawCloud(x, y, s) {
  ctx.beginPath();
  ctx.ellipse(x, y, 42 * s, 22 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 35 * s, y + 2 * s, 46 * s, 25 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x - 35 * s, y + 5 * s, 35 * s, 18 * s, 0, 0, Math.PI * 2);
  ctx.ellipse(x + 5 * s, y - 18 * s, 36 * s, 25 * s, 0, 0, Math.PI * 2);
  ctx.fill();
}

function drawStem(open) {
  ctx.save();

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 + 210;

  ctx.translate(centerX, centerY);

  const stemGradient = ctx.createLinearGradient(-18, 0, 18, 0);
  stemGradient.addColorStop(0, "#2f884c");
  stemGradient.addColorStop(0.5, "#57b668");
  stemGradient.addColorStop(1, "#23713e");

  ctx.strokeStyle = stemGradient;
  ctx.lineWidth = 18;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, 80);
  ctx.bezierCurveTo(-20, -10, 26, -120, 0, -270);
  ctx.stroke();

  drawLeaf(-26, -70, -1, open);
  drawLeaf(24, -20, 1, open);
  drawLeaf(-18, 30, -1, open * 0.85);

  ctx.restore();
}

function drawLeaf(x, y, side, open) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(side * lerp(0.35, 0.72, open));

  const leafGradient = ctx.createLinearGradient(0, 0, side * 170, 0);
  leafGradient.addColorStop(0, "#3c9d56");
  leafGradient.addColorStop(1, "#7fcf7a");
  ctx.fillStyle = leafGradient;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.bezierCurveTo(side * 55, -42, side * 150, -34, side * 185, -3);
  ctx.bezierCurveTo(side * 120, 18, side * 45, 28, 0, 0);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(10 * side, 0);
  ctx.bezierCurveTo(side * 60, -12, side * 115, -14, side * 165, -4);
  ctx.stroke();

  ctx.restore();
}

function drawPetal({ angle, x, y, width, height, color1, color2, open, layer, curve = 1 }) {
  ctx.save();

  const centerX = canvas.width / 2;
  const flowerY = canvas.height / 2 - 75;

  ctx.translate(centerX + x, flowerY + y);
  ctx.rotate(angle);
  ctx.scale(1 + open * 0.04, 1 - open * 0.03);

  const grad = ctx.createRadialGradient(0, -height * 0.28, 10, 0, 0, height * 0.72);
  grad.addColorStop(0, color2);
  grad.addColorStop(0.75, color1);
  grad.addColorStop(1, "#9e164f");
  ctx.fillStyle = grad;

  ctx.beginPath();
  ctx.moveTo(0, -height / 2);
  ctx.bezierCurveTo(-width * 0.68, -height * 0.34, -width * 0.55 * curve, height * 0.18, 0, height / 2);
  ctx.bezierCurveTo(width * 0.55 * curve, height * 0.18, width * 0.68, -height * 0.34, 0, -height / 2);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = rgba(255, 205, 225, 0.27);
  ctx.beginPath();
  ctx.moveTo(-width * 0.08, -height * 0.38);
  ctx.bezierCurveTo(-width * 0.25, -height * 0.05, -width * 0.18, height * 0.25, -width * 0.02, height * 0.38);
  ctx.bezierCurveTo(width * 0.06, height * 0.1, width * 0.08, -height * 0.18, -width * 0.08, -height * 0.38);
  ctx.fill();

  ctx.strokeStyle = rgba(116, 20, 65, layer === "back" ? 0.18 : 0.28);
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(0, -height * 0.44);
  ctx.bezierCurveTo(-width * 0.08, -height * 0.04, -width * 0.04, height * 0.22, 0, height * 0.45);
  ctx.stroke();

  ctx.restore();
}

function drawTulip(open) {
  const o = easeInOut(open);
  const centerX = canvas.width / 2;
  const flowerY = canvas.height / 2 - 75;

  ctx.save();
  ctx.translate(0, Math.sin(time * 1.4) * 2);

  ctx.fillStyle = rgba(75, 17, 47, 0.16 + o * 0.22);
  ctx.beginPath();
  ctx.ellipse(centerX, flowerY + 45, 76 + o * 20, 44 + o * 10, 0, 0, Math.PI * 2);
  ctx.fill();

  const petals = [
    { angle: lerp(-0.18, -0.9, o), x: lerp(-20, -78, o), y: lerp(0, 26, o), width: 112, height: 218, color1: "#c91e63", color2: "#fb6fa8", layer: "back" },
    { angle: lerp(0.18, 0.9, o), x: lerp(20, 78, o), y: lerp(0, 26, o), width: 112, height: 218, color1: "#d82970", color2: "#ff79ad", layer: "back" },
    { angle: lerp(-0.08, -0.58, o), x: lerp(-30, -54, o), y: lerp(18, 34, o), width: 118, height: 205, color1: "#e33578", color2: "#ff92be", layer: "front", curve: 1.08 },
    { angle: lerp(0.08, 0.58, o), x: lerp(30, 54, o), y: lerp(18, 34, o), width: 118, height: 205, color1: "#df2d73", color2: "#ff89b8", layer: "front", curve: 1.08 },
    { angle: 0, x: 0, y: lerp(-18, -54, o), width: lerp(128, 104, o), height: lerp(235, 205, o), color1: "#f04a89", color2: "#ffc0d6", layer: "front", curve: 0.96 }
  ];

  petals.slice(0, 2).forEach(p => drawPetal({ ...p, open: o }));

  ctx.fillStyle = rgba(50, 15, 38, o * 0.72);
  ctx.beginPath();
  ctx.ellipse(centerX, flowerY + 60, 44 * o, 25 * o, 0, 0, Math.PI * 2);
  ctx.fill();

  for (let i = -2; i <= 2; i++) {
    ctx.strokeStyle = rgba(70, 25, 30, o * 0.75);
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(centerX, flowerY + 65);
    ctx.quadraticCurveTo(centerX + i * 12, flowerY + 35, centerX + i * 18, flowerY + 20);
    ctx.stroke();

    ctx.fillStyle = rgba(235, 190, 45, o);
    ctx.beginPath();
    ctx.ellipse(centerX + i * 18, flowerY + 17, 5, 8, 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  petals.slice(2).forEach(p => drawPetal({ ...p, open: o }));

  ctx.fillStyle = "#b81955";
  ctx.beginPath();
  ctx.moveTo(centerX - 66, flowerY + 73);
  ctx.bezierCurveTo(centerX - 44, flowerY + 125, centerX + 44, flowerY + 125, centerX + 66, flowerY + 73);
  ctx.bezierCurveTo(centerX + 33, flowerY + 103, centerX - 33, flowerY + 103, centerX - 66, flowerY + 73);
  ctx.fill();

  ctx.restore();
}

function animate() {
  time += 0.014;

  const cycle = (Math.sin(time) + 1) / 2;
  const open = Math.pow(cycle, 0.75);

  drawBackground();
  drawStem(open);
  drawTulip(open);

  requestAnimationFrame(animate);
}

animate();