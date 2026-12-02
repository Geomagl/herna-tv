/* Kostičkový maskot Penalty Arena: chodí u spodku streamu, honí míč, žongluje a hlásí hlášky */
(function () {
  var CFG = { height: 150, walkSpeed: 70, bottomOffset: 6, speechMin: 9, speechExtra: 8, speechDuration: 5.5 };
  // {name} = aktuální hráč, {next} = další na řadě; druhá položka = co u toho maskot udělá
  var PHRASES = [
    ["Dělej a dej do toho všechno! {name}, ukaž bombu k tyči!", "chase"],
    ["{name}, choď se rozehřát, za chvíli jdeš na plac!", "chase"],
    ["Pozor! {name}, pusť ten ovladač a začni kmitat!", "wave"],
    ["Góóól! Čistá šibenice, brankář neměl šanci!", "celebrate"],
    ["Sleťte ty nožičky, dneska míč nespadne na zem!", "juggle"],
    ["Další na řadě je {next}. Připrav si kopačky!", "idle"],
    ["Kdo nedá penaltu, platí rundu na baru!", "celebrate"],
    ["Čistej skluz na balón, rozhodčí pouští hru dál!", "chase"]
  ];
  var C = {
    red: "#d32a1f", redD: "#a81f16", grey: "#d8d8d8", greyD: "#b4b4b4", white: "#f4f4f4", whiteD: "#c9c9c9",
    skin: "#e3a77c", skinD: "#c68a60", beard: "#5b3b24", hair: "#3e2716", black: "#1a1a1a"
  };
  var U = CFG.height / 39; // 1 kostička v px (nohy 12 + tělo 12 + hlava 8 + klobouk 7)
  var R = 10, GRAV = 900, JUGGLE_P = 0.55;

  var wrap = document.createElement("div");
  wrap.id = "herna-avatars-stage";
  wrap.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:300px;pointer-events:none;overflow:hidden;z-index:25;";
  var canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  var bubble = document.createElement("div");
  bubble.style.cssText = "position:absolute;display:none;background:#fff;color:#111;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:13px;padding:8px 12px;border-radius:8px;max-width:220px;box-shadow:0 4px 16px rgba(0,0,0,0.45);transform:translateX(-50%);";
  wrap.appendChild(canvas);
  wrap.appendChild(bubble);
  var ctx = canvas.getContext("2d");

  var W = 900;
  var av = { x: 160, vx: 0, facing: 1, state: "walk", timer: 3, t: 0, ph: 0, wantJuggle: false, kicked: false, speech: null, speechTimer: 0 };
  var ball = { x: 360, y: R, vx: 0, vy: 0, rot: 0, held: false };
  var speechTick = 4;
  window.__hernaAvatar = { av: av, ball: ball }; // pro ladění v konzoli

  function text(id) { var el = document.getElementById(id); var t = el && el.textContent.trim(); return t && t !== "—" ? t : "Hráči"; }
  function setState(s, timer) { av.state = s; av.t = 0; av.timer = timer; av.kicked = false; }
  function startWalk() { setState("walk", 2.5 + Math.random() * 3.5); av.facing = Math.random() < 0.5 ? 1 : -1; }
  function startChase(juggle) { setState("chase", 7); av.wantJuggle = juggle; }
  function doAction(a) {
    if (av.state === "kick" || av.state === "juggle") return; // rozdělanou akci nepřerušujeme
    if (a === "chase" || a === "juggle") startChase(a === "juggle");
    else if (a === "walk") startWalk();
    else setState(a, a === "idle" ? 2.5 : 2);
  }
  function nextState() {
    var r = Math.random();
    if (r < 0.3) startWalk();
    else if (r < 0.6) startChase(false);
    else if (r < 0.72) startChase(true);
    else if (r < 0.82) setState("idle", 2 + Math.random() * 2);
    else if (r < 0.92) setState("wave", 2);
    else setState("celebrate", 1.8);
  }
  function footX() { return av.x + av.facing * 5.5 * U; }

  function update(dt) {
    av.t += dt;
    av.timer -= dt;
    var speed = 0;
    if (av.state === "walk") {
      speed = CFG.walkSpeed;
      if (av.x < 60) av.facing = 1; else if (av.x > W - 60) av.facing = -1;
      if (av.timer <= 0) nextState();
    } else if (av.state === "chase") {
      var d = ball.x - av.x;
      av.facing = d >= 0 ? 1 : -1;
      if (Math.abs(d) - 5.5 * U > 4) speed = CFG.walkSpeed * 2.4;
      else if (ball.y < R + 25) {
        if (av.wantJuggle) { setState("juggle", 3 + Math.random() * 2.5); ball.held = true; }
        else setState("kick", 0.5);
      }
      if (av.state === "chase" && av.timer <= 0) startWalk();
    } else if (av.state === "kick") {
      if (!av.kicked && av.t >= 0.24) {
        av.kicked = true;
        if (ball.held || (Math.abs(ball.x - footX()) < 30 && ball.y < R + 35)) {
          ball.held = false;
          ball.x = footX();
          ball.vx = av.facing * (260 + Math.random() * 220);
          ball.vy = 200 + Math.random() * 220;
        }
      }
      if (av.timer <= 0) { if (Math.random() < 0.35) setState("celebrate", 1.8); else startWalk(); }
    } else if (av.state === "juggle") {
      if (av.timer <= 0) setState("kick", 0.5);
    } else if (av.timer <= 0) nextState();

    av.vx = av.facing * speed;
    av.x = Math.max(40, Math.min(W - 40, av.x + av.vx * dt));
    // fáze kroku podle ujeté vzdálenosti, aby nohy neklouzaly po zemi
    if (speed) av.ph += dt * speed / (U * (av.state === "chase" ? 19.5 : 12.5)) * Math.PI;

    if (ball.held) {
      var q = (av.t % JUGGLE_P) / JUGGLE_P;
      ball.x = footX();
      ball.y = R + 6 + 60 * Math.sin(Math.PI * q);
      ball.vx = ball.vy = 0;
      ball.rot += 6 * dt;
    } else {
      ball.vy -= GRAV * dt;
      ball.x += ball.vx * dt;
      ball.y += ball.vy * dt;
      if (ball.y <= R) { ball.y = R; ball.vy = ball.vy < -60 ? -ball.vy * 0.55 : 0; ball.vx *= Math.pow(0.5, dt); }
      if (ball.x < R) { ball.x = R; ball.vx = Math.abs(ball.vx) * 0.8; }
      if (ball.x > W - R) { ball.x = W - R; ball.vx = -Math.abs(ball.vx) * 0.8; }
      if (ball.y === R && Math.abs(ball.vx) < 3) ball.vx = 0;
      ball.rot += ball.vx / R * dt;
    }
  }

  // úhly končetin v radiánech, kladný = dopředu
  function pose() {
    var t = av.t, st = av.state, p = { lf: 0, lb: 0, af: 0, ab: 0, lean: 0, bob: 0, jump: 0 };
    if (av.vx !== 0) {
      var run = st === "chase", A = run ? 0.95 : 0.55, s = Math.sin(av.ph);
      p.lf = A * s; p.lb = -A * s; p.af = -A * 0.9 * s; p.ab = A * 0.9 * s;
      p.lean = run ? 0.14 : 0.03;
      p.bob = Math.abs(Math.cos(av.ph)) * (run ? 0.9 : 0.4);
    } else if (st === "kick") {
      p.lf = t < 0.18 ? -0.9 * t / 0.18 : t < 0.3 ? -0.9 + 2.3 * (t - 0.18) / 0.12 : 1.4 * Math.max(0, 1 - (t - 0.3) / 0.2);
      p.af = -0.5; p.ab = 0.6; p.lean = -0.08;
    } else if (st === "juggle") {
      var q = (t % JUGGLE_P) / JUGGLE_P;
      p.lf = 0.9 * Math.max(0, 1 - Math.min(q, 1 - q) / 0.18);
      p.af = 0.5; p.ab = -0.5;
    } else if (st === "celebrate") {
      p.af = p.ab = 2.9 + 0.2 * Math.sin(t * 14);
      p.jump = Math.abs(Math.sin(t * 7)) * 16;
      p.lf = 0.25; p.lb = -0.15;
    } else if (st === "wave") {
      p.af = 2.7 + 0.35 * Math.sin(t * 10);
    } else {
      p.af = 0.06 * Math.sin(t * 2); p.ab = -p.af;
      p.bob = 0.08 * (1 + Math.sin(t * 2));
    }
    return p;
  }

  function part(x, y, w, h, c, shade) {
    ctx.fillStyle = c; ctx.fillRect(x, y, w, h);
    if (shade) { ctx.fillStyle = "rgba(0,0,0,0.25)"; ctx.fillRect(x, y, w, h); }
  }
  function leg(a, sh) {
    ctx.save(); ctx.translate(0, -12); ctx.rotate(-a);
    part(-2, 0, 4, 4.5, C.red, sh);      // trenky
    part(-2, 4.5, 4, 1, C.skin, sh);     // koleno
    part(-2, 5.5, 4, 4.5, C.redD, sh);   // štulpna
    part(-2, 10, 5.2, 2, C.white, sh);   // kopačka
    ctx.restore();
  }
  function arm(a, sh) {
    ctx.save(); ctx.translate(0, -23); ctx.rotate(-a);
    part(-1.5, -1, 3, 10, C.red, sh);    // rukáv
    part(-1.7, 9, 3.4, 3, C.white, sh);  // rukavice
    part(-1.7, 9, 3.4, 0.7, C.whiteD, sh);
    ctx.restore();
  }
  function drawAvatar(floorY) {
    var p = pose();
    ctx.fillStyle = "rgba(0,0,0,0.28)";
    ctx.beginPath(); ctx.ellipse(av.x, floorY, 6 * U, 1.3 * U, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(av.x, floorY - p.jump);
    ctx.scale(av.facing * U, U);
    ctx.translate(0, -p.bob);
    ctx.rotate(p.lean);
    arm(p.ab, true);
    leg(p.lb, true);
    leg(p.lf, false);
    // dres
    part(-2.5, -24, 5, 12.5, C.grey);
    part(-2.5, -24, 1, 12.5, C.greyD);
    part(-2.5, -24, 5, 0.8, C.red);
    part(1.4, -22, 1.1, 4, C.red);
    part(-2.5, -13, 5, 1.5, C.red);
    // hlava
    part(-4, -32, 8, 8, C.skin);
    part(-4, -32, 2.5, 6, C.hair);
    part(-1, -29, 1.5, 2, C.skinD);
    part(1.5, -30.8, 2.5, 0.6, C.hair);
    part(1.5, -29.8, 1, 1, "#fff");
    part(2.5, -29.8, 1, 1, C.black);
    part(0, -27, 4, 3, C.beard);
    part(-1.5, -26, 1.5, 2, C.beard);
    // cylindr
    part(-5.5, -33, 11, 1, C.white);
    part(-3.5, -39.5, 7, 6.5, C.white);
    part(-3.5, -39.5, 1.2, 6.5, C.whiteD);
    part(-3.5, -35.5, 7, 1.8, C.red);
    part(1.5, -35.2, 1.2, 1.2, C.white);
    arm(p.af, false);
    ctx.restore();
  }
  function drawBall(floorY) {
    var lift = Math.max(0, ball.y - R);
    ctx.fillStyle = "rgba(0,0,0," + (0.25 * Math.max(0.3, 1 - lift / 120)) + ")";
    ctx.beginPath(); ctx.ellipse(ball.x, floorY, R, R * 0.3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.save();
    ctx.translate(ball.x, floorY - ball.y);
    ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fillStyle = "#fff"; ctx.fill();
    ctx.save(); ctx.clip(); ctx.rotate(ball.rot); ctx.fillStyle = "#222";
    ctx.fillRect(-3, -3, 6, 6); ctx.fillRect(6, -2, 5, 4); ctx.fillRect(-11, -2, 5, 4); ctx.fillRect(-2, 6, 4, 5); ctx.fillRect(-2, -11, 4, 5);
    ctx.restore();
    ctx.strokeStyle = "#111"; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.restore();
  }

  var last = performance.now();
  function loop(now) {
    // #yt-wrap se přepisuje přes innerHTML při změně streamu, takže se připojíme znovu
    var host = document.getElementById("yt-wrap");
    if (host && wrap.parentNode !== host) host.appendChild(wrap);

    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    W = wrap.clientWidth || 900;
    var h = wrap.clientHeight || 300;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(W * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(W * dpr); canvas.height = Math.round(h * dpr); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, h);
    var floorY = h - CFG.bottomOffset;

    speechTick -= dt;
    if (speechTick <= 0) {
      speechTick = CFG.speechMin + Math.random() * CFG.speechExtra;
      var ph = PHRASES[Math.floor(Math.random() * PHRASES.length)];
      av.speech = ph[0].replace(/\{name\}/gi, text("phase-name")).replace(/\{next\}/gi, text("next0-name"));
      av.speechTimer = CFG.speechDuration;
      doAction(ph[1]);
    }
    if (av.speechTimer > 0 && (av.speechTimer -= dt) <= 0) av.speech = null;

    update(dt);
    drawAvatar(floorY);
    drawBall(floorY);

    if (av.speech) {
      bubble.textContent = av.speech;
      bubble.style.display = "block";
      bubble.style.left = Math.max(120, Math.min(W - 120, av.x)) + "px";
      bubble.style.bottom = (h - floorY + 41 * U + 10) + "px";
    } else bubble.style.display = "none";

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
