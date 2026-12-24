// Home page background: a DNA strand drifts down and dissolves into 0s and 1s.
(function () {
  var canvas = document.getElementById('helix');
  var ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  // Easy things to tweak
  var SPEED = 16;          // downward drift, pixels per second
  var TURN = 0.2;          // rotation speed (0.2 = one turn in about 30 seconds)
  var PER_TURN = 10.5;     // base pairs per full turn, as in real DNA
  var RISE = 0.34;         // spacing between base pairs, as a share of the strand's radius
  var GROOVE = 130;        // degrees between the two edges (180 would make the grooves equal)
  var DISSOLVE_FROM = 0.3; // where strands start to break up (0 = top, 1 = bottom)
  var DISSOLVE_TO = 0.75;  // where the last pieces let go
  // Four bases need two bits each. Partners are exact opposites: A 00 with T 11, C 01 with G 10
  var BASES = [
    [{ color: '#6fd08c', bits: '00' }, { color: '#f08a80', bits: '11' }], // A-T
    [{ color: '#74aef0', bits: '01' }, { color: '#cf9af2', bits: '10' }]  // C-G
  ];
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

  // One piece of a strand: a dot while attached. Once it lets go, a base falls as its
  // two bits; the edges carry no sequence, so they fall as fading dots.
  function piece(s, k, id, slot, x, y, size, color, depth, bits) {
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
      ctx.globalAlpha = s.alpha * depth * (1 - fall);
      x += drift * fall; y += fall * fall * H * 0.15;
      if (bits) ctx.fillText(bits, x, y);
      else { ctx.beginPath(); ctx.arc(x, y, size * (1 - fall * 0.5), 0, 6.2832); ctx.fill(); }
    }
    return false;
  }

  function draw(t) {
    ctx.clearRect(0, 0, W, H);
    ctx.font = '13px ui-monospace, Menlo, Consolas, monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.lineWidth = 1.5;
    var shift = t * SPEED;
    strands.forEach(function (s, k) {
      var step = s.amp * RISE, first = Math.floor(-shift / step) - 1;
      for (var id = first; id * step + shift < H + step; id++) {
        var y = id * step + shift;
        var angle = id * 2 * Math.PI / PER_TURN + t * TURN + k * 1.6;
        var pair = BASES[rand(id, k, 1) < 0.5 ? 0 : 1];
        var swap = rand(id, k, 2) < 0.5 ? 0 : 1;
        var one = side(s, angle, pair[swap], 1);
        var two = side(s, angle + GROOVE * Math.PI / 180, pair[1 - swap], 2);
        var mid = (one.x + two.x) / 2;
        // Back side first, so the front one covers it where they cross
        (one.z < two.z ? [one, two] : [two, one]).forEach(function (p) {
          var base = piece(s, k, id, p.slot, (p.x + mid) / 2, y, 2, p.base.color, p.depth, p.base.bits);
          var edge = piece(s, k, id, p.slot + 2, p.x, y, 3.2, BACKBONE, p.depth);
          if (base && edge) rung(s, p.x, mid, y, p.base.color, p.depth);
        });
      }
    });
    ctx.globalAlpha = 1;
  }

  // Where one edge of the strand sits: x across the page, z toward the viewer
  function side(s, angle, base, slot) {
    var z = Math.sin(angle);
    return { x: s.x + Math.cos(angle) * s.amp, z: z, depth: 0.7 + 0.3 * z, base: base, slot: slot };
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
