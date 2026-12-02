/* Chodící fotbalový avatar u spodku streamu (převzato z Penalty Arena — Avatar Studio) */
(function () {
  var S = "avatars/sprites/";
  var CFG = { avatarHeight: 156, walkSpeed: 76, speechIntervalMin: 9, speechDuration: 5.5, bottomOffset: 8 };
  // [soubor, sloupce, fps]
  var SHEETS = {
    walk: ["walking", 6, 8], sprint: ["run", 6, 11], slide: ["sliding", 3, 5], idle: ["chilling", 6, 4],
    rest: ["rest", 6, 3], wave: ["wave", 6, 3], warmup: ["warmup", 6, 3], taunt: ["fakujici", 6, 7],
    celebrate: ["celebrate", 6, 5], kick: ["kick", 6, 7], juggle: ["juggle", 6, 7]
  };
  // {name} = aktuální hráč, {next} = další na řadě
  var PHRASES = [
    ["Dělej a dej do toho všechno! {name}, ukaž bombu k tyči!", "kick"],
    ["{name}, choď se rozehřát, za chvíli jdeš na plac!", "sprint"],
    ["Pozor! {name}, pusť ten ovladač a začni kmitat!", "sprint"],
    ["Góóól! Čistá šibenice, brankář neměl šanci!", "taunt"],
    ["Sleťte ty nožičky, dneska míč nespadne na zem!", "juggle"],
    ["Další na řadě je {next}. Připrav si kopačky!", "idle"],
    ["Kdo nedá penaltu, platí rundu na baru!", "taunt"],
    ["Čistej skluz na balón, rozhodčí pouští hru dál!", "slide"]
  ];
  var ACTIONS = ["walk", "walk", "walk", "sprint", "slide", "idle", "taunt", "kick", "juggle", "celebrate", "warmup", "wave", "rest"];
  var FRONT = { idle: 1, rest: 1, wave: 1, warmup: 1, taunt: 1, celebrate: 1 };
  var ONCE = { slide: 1, kick: 1, rest: 1, celebrate: 1 }; // animace se nezacyklí, zůstane na posledním snímku

  var imgs = {};
  Object.keys(SHEETS).forEach(function (k) { var im = new Image(); im.src = S + SHEETS[k][0] + ".png"; imgs[k] = im; });

  var wrap = document.createElement("div");
  wrap.id = "herna-avatars-stage";
  wrap.style.cssText = "position:absolute;left:0;right:0;bottom:0;height:300px;pointer-events:none;overflow:hidden;z-index:25;";
  var canvas = document.createElement("canvas");
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  var bubble = document.createElement("div");
  bubble.style.cssText = "position:absolute;display:none;background:#fff;color:#111;font-family:'Barlow Condensed',sans-serif;font-weight:700;font-size:13px;padding:8px 12px;border-radius:8px;max-width:220px;box-shadow:0 4px 16px rgba(0,0,0,0.45);transform:translateX(-50%);";
  wrap.appendChild(canvas);
  wrap.appendChild(bubble);

  var av = { x: 120, vx: CFG.walkSpeed, facing: 1, action: "walk", timer: 4, t: 0, speech: null, speechTimer: 0 };
  var ball = { x: 240, y: 12, vx: 70, vy: 0 };
  var speechTick = 4;

  function text(id) { var el = document.getElementById(id); var t = el && el.textContent.trim(); return t && t !== "—" ? t : "Hráči"; }

  function pickAction(act) {
    var sp = CFG.walkSpeed;
    av.action = act;
    av.timer = act === "slide" ? 1.3 : act === "kick" ? 0.95 : act === "celebrate" ? 1.8 : act === "rest" ? 3.8 : 2.5 + Math.random() * 4;
    av.t = 0;
    av.vx = 0;
    if (act === "walk") { av.facing = Math.random() > 0.5 ? 1 : -1; av.vx = av.facing * sp; }
    else if (act === "sprint") av.vx = av.facing * sp * 2.25;
    else if (act === "slide") av.vx = av.facing * sp * 2.55;
    else if (act === "kick") { ball.x = av.x + av.facing * 24; ball.y = 14; ball.vx = av.facing * 360; ball.vy = 260; }
  }

  var last = performance.now();
  function loop(now) {
    // #yt-wrap se přepisuje přes innerHTML při změně streamu, takže se připojíme znovu
    var host = document.getElementById("yt-wrap");
    if (host && wrap.parentNode !== host) host.appendChild(wrap);

    var dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    var w = wrap.clientWidth || 900, h = wrap.clientHeight || 300;
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    var ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var floorY = h - CFG.bottomOffset, avH = CFG.avatarHeight;

    speechTick -= dt;
    if (speechTick <= 0) {
      speechTick = CFG.speechIntervalMin + Math.random() * 8;
      var ph = PHRASES[Math.floor(Math.random() * PHRASES.length)];
      av.speech = ph[0].replace(/\{name\}/gi, text("phase-name")).replace(/\{next\}/gi, text("next0-name"));
      av.speechTimer = CFG.speechDuration;
      pickAction(ph[1]);
    }

    av.t += dt;
    av.timer -= dt;
    if (av.speechTimer > 0 && (av.speechTimer -= dt) <= 0) av.speech = null;
    av.x += av.vx * dt;
    if (av.x < 54) { av.x = 54; av.facing = 1; av.vx = Math.abs(av.vx); }
    if (av.x > w - 54) { av.x = w - 54; av.facing = -1; av.vx = -Math.abs(av.vx); }
    if (av.action === "slide") av.vx *= Math.pow(0.22, dt);
    if (av.timer <= 0) pickAction(ACTIONS[Math.floor(Math.random() * ACTIONS.length)]);

    var sh = SHEETS[av.action], im = imgs[av.action];
    if (im.complete && im.naturalWidth > 0) {
      var cols = sh[1];
      var fi = ONCE[av.action] ? Math.min(cols - 1, Math.floor(av.t * sh[2])) : Math.floor(av.t * sh[2]) % cols;
      var fw = im.naturalWidth / cols, fh = im.naturalHeight, dw = (fw / fh) * avH;
      ctx.save();
      ctx.translate(av.x, floorY);
      ctx.scale(FRONT[av.action] ? 1 : av.facing, 1);
      ctx.drawImage(im, fi * fw, 0, fw, fh, -dw / 2, -avH, dw, avH);
      ctx.restore();
    }

    if (av.speech) {
      bubble.textContent = av.speech;
      bubble.style.display = "block";
      bubble.style.left = Math.max(120, Math.min(w - 120, av.x)) + "px";
      bubble.style.bottom = (h - floorY + avH + 14) + "px";
    } else bubble.style.display = "none";

    ball.x += ball.vx * dt; ball.y += ball.vy * dt; ball.vy -= 680 * dt;
    if (ball.y <= 11) { ball.y = 11; ball.vy = Math.abs(ball.vy) > 55 ? -ball.vy * 0.6 : 0; ball.vx *= Math.pow(0.6, dt); }
    if (ball.x < 20 || ball.x > w - 20) { ball.x = Math.max(20, Math.min(w - 20, ball.x)); ball.vx = -ball.vx * 0.85; }
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(ball.x, floorY - ball.y, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#111"; ctx.lineWidth = 2; ctx.stroke();

    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
})();
