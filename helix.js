// Home page background: a DNA strand drifts down and dissolves into 0s and 1s.
(function () {
  var canvas = document.getElementById('helix');
  var ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  // Easy things to tweak
  var SPEED = 16;          // downward drift, pixels per second
  var TURN = 0.2;          // rotation speed (0.2 = one turn in about 30 seconds)
  var STEP = 15;           // spacing between base pairs
  var DISSOLVE_FROM = 0.3; // where strands start to break up (0 = top, 1 = bottom)
  var DISSOLVE_TO = 0.75;  // where the last pieces let go
  var BASES = [['#6fd08c', '#f08a80'], ['#74aef0', '#e9b95c']]; // A-T, C-G
  var BACKBONE = '#f2b866';

  var W, H, strands;
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Repeatable pseudo-random number from 0 to 1
  function rand(a, b, c) {
    var n = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453;
    return n - Math.floor(n);
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var margin = (W - 704) / 2; // space beside the text column
    if (margin >= 150) {
      var amp = Math.min(58, margin * 0.24);
      strands = [{ x: W - margin * 0.45, amp: amp, alpha: 0.85 }]; // right side
    } else {
      strands = [{ x: W * 0.84, amp: Math.min(46, W * 0.11), alpha: 0.2 }];
    }
  }

  // One piece of a strand: a dot while attached, a falling bit once it lets go
  function piece(s, k, id, slot, x, y, size, color, depth, t) {
    var letGo = H * (DISSOLVE_FROM + (DISSOLVE_TO - DISSOLVE_FROM) * rand(id, slot, k));
    var fall = (y - letGo) / (H - letGo);
    ctx.fillStyle = color;
    if (fall <= 0) {
      ctx.globalAlpha = s.alpha * depth;
      ctx.beginPath(); ctx.arc(x, y, size, 0, 6.2832); ctx.fill();
      return true;
    }
    if (fall < 1) {
      var drift = (rand(slot, id, k + 5) - 0.5) * s.amp * 2.2;
      var flip = Math.floor(t * 0.7 + rand(id, k, slot) * 9) % 2;
      ctx.globalAlpha = s.alpha * depth * (1 - fall);
      ctx.fillText(flip ? '1' : '0', x + drift * fall, y + fall * fall * H * 0.15);
    }
    return false;
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px ui-monospace, Menlo, Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 1.5;
    var shift = t * SPEED, first = Math.floor(-shift / STEP) - 1;
    strands.forEach(function (s, k) {
      for (var id = first; id * STEP + shift < H + STEP; id++) {
        var y = id * STEP + shift;
        var angle = id * STEP * 0.021 + t * TURN + k * 1.6;
        var dx = Math.cos(angle) * s.amp, z = Math.sin(angle);
        var near = 0.7 + 0.3 * z, far = 0.7 - 0.3 * z;
        var pair = BASES[rand(id, k, 1) < 0.5 ? 0 : 1];
        var swap = rand(id, k, 2) < 0.5 ? 0 : 1;
        var left = pair[swap], right = pair[1 - swap];

        var a = piece(s, k, id, 1, s.x + dx * 0.5, y, 2, left, near, t);
        var b = piece(s, k, id, 2, s.x - dx * 0.5, y, 2, right, far, t);
        var c = piece(s, k, id, 3, s.x + dx, y, 3.2, BACKBONE, near, t);
        var d = piece(s, k, id, 4, s.x - dx, y, 3.2, BACKBONE, far, t);
        if (a && c) rung(s, s.x + dx, s.x, y, left, near);
        if (b && d) rung(s, s.x - dx, s.x, y, right, far);
      }
    });
    ctx.globalAlpha = 1;
  }

  function rung(s, x1, x2, y, color, depth) {
    ctx.globalAlpha = s.alpha * depth * 0.6;
    ctx.strokeStyle = color;
    ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x2, y); ctx.stroke();
  }

  var frame = 0;
  function loop(ms) { draw(ms / 1000); frame = requestAnimationFrame(loop); }
  function start() {
    cancelAnimationFrame(frame);
    if (still.matches) draw(8); else frame = requestAnimationFrame(loop);
  }

  window.addEventListener('resize', function () { resize(); if (still.matches) draw(8); });
  if (still.addEventListener) still.addEventListener('change', start);
  resize(); start();
})();
