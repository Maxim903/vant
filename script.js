const canvas = document.getElementById("signal-canvas");
const context = canvas.getContext("2d");

let width = 0;
let height = 0;
let points = [];

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = Math.floor(width * ratio);
  canvas.height = Math.floor(height * ratio);
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.max(34, Math.floor((width * height) / 26000));
  points = Array.from({ length: count }, (_, index) => ({
    x: (index * 173) % width,
    y: (index * 89) % height,
    vx: Math.sin(index * 1.7) * 0.18,
    vy: Math.cos(index * 1.3) * 0.18,
    pulse: Math.random() * Math.PI * 2,
  }));
}

function draw() {
  context.clearRect(0, 0, width, height);
  context.lineWidth = 1;

  points.forEach((point, index) => {
    point.x += point.vx;
    point.y += point.vy;
    point.pulse += 0.012;

    if (point.x < -20) point.x = width + 20;
    if (point.x > width + 20) point.x = -20;
    if (point.y < -20) point.y = height + 20;
    if (point.y > height + 20) point.y = -20;

    for (let next = index + 1; next < points.length; next += 1) {
      const other = points[next];
      const dx = point.x - other.x;
      const dy = point.y - other.y;
      const distance = Math.hypot(dx, dy);

      if (distance < 175) {
        const alpha = (1 - distance / 175) * 0.2;
        context.strokeStyle = `rgba(16, 185, 129, ${alpha})`;
        context.beginPath();
        context.moveTo(point.x, point.y);
        context.lineTo(other.x, other.y);
        context.stroke();
      }
    }

    const radius = 1.4 + Math.sin(point.pulse) * 0.5;
    context.fillStyle = index % 5 === 0 ? "rgba(16, 185, 129, 0.78)" : "rgba(199, 210, 226, 0.32)";
    context.beginPath();
    context.arc(point.x, point.y, radius, 0, Math.PI * 2);
    context.fill();
  });

  requestAnimationFrame(draw);
}

resizeCanvas();
draw();
window.addEventListener("resize", resizeCanvas);
