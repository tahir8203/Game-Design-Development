const stateDescriptions = {
  idle: "Idle: the zombie waits, plays an ambient animation, and listens for the player.",
  patrol: "Patrol: the zombie walks between points, making the apartment feel occupied before combat begins.",
  chase: "Chase: the zombie has detected the player and moves toward them using navigation or steering.",
  attack: "Attack: the zombie is close enough to damage the player, usually with a cooldown between hits.",
  dead: "Dead: the zombie stops moving, disables its attack, plays a death animation, and updates the objective count."
};

document.querySelectorAll(".state").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".state").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("stateDescription").textContent = stateDescriptions[button.dataset.state];
  });
});

const damageInput = document.getElementById("damageInput");
const rateInput = document.getElementById("rateInput");
const reloadInput = document.getElementById("reloadInput");
const dpsValue = document.getElementById("dpsValue");
const ttkValue = document.getElementById("ttkValue");
const pressureValue = document.getElementById("pressureValue");

function updateWeaponMetrics() {
  const damage = Number(damageInput.value);
  const rate = Number(rateInput.value);
  const reload = Number(reloadInput.value);
  const dps = damage * rate;
  const ttk = Math.max(0.1, 100 / dps);
  const pressureScore = dps / (reload * 22);
  dpsValue.textContent = Math.round(dps);
  ttkValue.textContent = `${ttk.toFixed(1)}s`;
  pressureValue.textContent = pressureScore > 3 ? "Low" : pressureScore > 1.4 ? "Medium" : "High";
}

[damageInput, rateInput, reloadInput].forEach((input) => input.addEventListener("input", updateWeaponMetrics));
updateWeaponMetrics();

const rayCanvas = document.getElementById("rayCanvas");
const rayCtx = rayCanvas.getContext("2d");
const rayReadout = document.getElementById("rayReadout");
let aimTarget = { x: 530, y: 150 };
const rayPlayer = { x: 88, y: 290 };
const rayZombies = [
  { x: 475, y: 92, r: 18, name: "Bedroom zombie" },
  { x: 360, y: 205, r: 20, name: "Hall zombie" },
  { x: 545, y: 270, r: 18, name: "Kitchen zombie" }
];
const rayWalls = [
  { x: 60, y: 54, w: 520, h: 18 },
  { x: 60, y: 322, w: 520, h: 18 },
  { x: 60, y: 54, w: 18, h: 286 },
  { x: 580, y: 54, w: 18, h: 286 },
  { x: 230, y: 54, w: 18, h: 112 },
  { x: 230, y: 228, w: 18, h: 112 },
  { x: 420, y: 54, w: 18, h: 96 },
  { x: 420, y: 214, w: 18, h: 126 }
];

function lineCircleDistance(a, b, c) {
  const ab = { x: b.x - a.x, y: b.y - a.y };
  const ac = { x: c.x - a.x, y: c.y - a.y };
  const lengthSq = ab.x * ab.x + ab.y * ab.y;
  const t = Math.max(0, Math.min(1, (ac.x * ab.x + ac.y * ab.y) / lengthSq));
  const point = { x: a.x + ab.x * t, y: a.y + ab.y * t };
  const dx = c.x - point.x;
  const dy = c.y - point.y;
  return { distance: Math.hypot(dx, dy), t };
}

function drawRayDemo() {
  rayCtx.clearRect(0, 0, rayCanvas.width, rayCanvas.height);
  rayCtx.fillStyle = "#111620";
  rayCtx.fillRect(0, 0, rayCanvas.width, rayCanvas.height);

  rayCtx.fillStyle = "#252d3a";
  rayWalls.forEach((wall) => rayCtx.fillRect(wall.x, wall.y, wall.w, wall.h));

  rayCtx.strokeStyle = "#3dd1a3";
  rayCtx.lineWidth = 3;
  rayCtx.beginPath();
  rayCtx.moveTo(rayPlayer.x, rayPlayer.y);
  rayCtx.lineTo(aimTarget.x, aimTarget.y);
  rayCtx.stroke();

  let best = null;
  rayZombies.forEach((zombie) => {
    const hit = lineCircleDistance(rayPlayer, aimTarget, zombie);
    const isHit = hit.distance <= zombie.r;
    if (isHit && (!best || hit.t < best.t)) best = { ...zombie, t: hit.t };
    rayCtx.fillStyle = isHit ? "#f1c24b" : "#3a7f66";
    rayCtx.beginPath();
    rayCtx.arc(zombie.x, zombie.y, zombie.r, 0, Math.PI * 2);
    rayCtx.fill();
    rayCtx.fillStyle = "#f3f5f8";
    rayCtx.font = "13px Arial";
    rayCtx.fillText(zombie.name, zombie.x - 38, zombie.y - 26);
  });

  rayCtx.fillStyle = "#f05f42";
  rayCtx.beginPath();
  rayCtx.arc(rayPlayer.x, rayPlayer.y, 13, 0, Math.PI * 2);
  rayCtx.fill();
  rayCtx.fillStyle = "#f3f5f8";
  rayCtx.fillText("Player", rayPlayer.x - 18, rayPlayer.y + 34);
  rayReadout.textContent = best ? `Raycast result: ${best.name} is hit first.` : "Raycast result: no zombie hit.";
}

rayCanvas.addEventListener("pointermove", (event) => {
  const rect = rayCanvas.getBoundingClientRect();
  aimTarget = {
    x: ((event.clientX - rect.left) / rect.width) * rayCanvas.width,
    y: ((event.clientY - rect.top) / rect.height) * rayCanvas.height
  };
  drawRayDemo();
});
drawRayDemo();

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const healthHud = document.getElementById("healthHud");
const ammoHud = document.getElementById("ammoHud");
const zombieHud = document.getElementById("zombieHud");
const statusHud = document.getElementById("statusHud");
const restartBtn = document.getElementById("restartBtn");
const pauseBtn = document.getElementById("pauseBtn");

const keys = new Set();
let paused = false;
let lastTime = performance.now();
let game;

function makeGame() {
  return {
    player: { x: 95, y: 460, angle: -0.35, health: 100, ammo: 8, reserve: 28, fireCooldown: 0, reload: 0, hitFlash: 0 },
    zombies: [
      { x: 350, y: 450, hp: 70, speed: 42, attack: 0, shoot: 1.4, ranged: false },
      { x: 505, y: 365, hp: 70, speed: 48, attack: 0, shoot: 0.9, ranged: true },
      { x: 705, y: 420, hp: 80, speed: 44, attack: 0, shoot: 1.8, ranged: true },
      { x: 620, y: 170, hp: 70, speed: 52, attack: 0, shoot: 1.1, ranged: false },
      { x: 270, y: 150, hp: 90, speed: 38, attack: 0, shoot: 2.0, ranged: true }
    ],
    walls: [
      { x: 40, y: 40, w: 820, h: 22 },
      { x: 40, y: 520, w: 820, h: 22 },
      { x: 40, y: 40, w: 22, h: 500 },
      { x: 838, y: 40, w: 22, h: 500 },
      { x: 210, y: 40, w: 20, h: 190 },
      { x: 210, y: 310, w: 20, h: 230 },
      { x: 425, y: 40, w: 20, h: 170 },
      { x: 425, y: 290, w: 20, h: 250 },
      { x: 650, y: 40, w: 20, h: 235 },
      { x: 650, y: 365, w: 20, h: 175 },
      { x: 500, y: 250, w: 195, h: 20 }
    ],
    pickups: [
      { x: 325, y: 88, type: "ammo", active: true },
      { x: 780, y: 110, type: "health", active: true }
    ],
    projectiles: [],
    sparks: [],
    shotTrail: 0,
    shotHit: null,
    won: false,
    lost: false
  };
}

function circleRectCollides(cx, cy, r, rect) {
  const closestX = Math.max(rect.x, Math.min(cx, rect.x + rect.w));
  const closestY = Math.max(rect.y, Math.min(cy, rect.y + rect.h));
  return Math.hypot(cx - closestX, cy - closestY) < r;
}

function canMoveTo(x, y) {
  return !game.walls.some((wall) => circleRectCollides(x, y, 16, wall));
}

function moveEntity(entity, dx, dy) {
  if (canMoveTo(entity.x + dx, entity.y)) entity.x += dx;
  if (canMoveTo(entity.x, entity.y + dy)) entity.y += dy;
}

function shoot() {
  const player = game.player;
  if (game.won || game.lost || player.reload > 0 || player.fireCooldown > 0) return;
  if (player.ammo <= 0) {
    reload();
    return;
  }

  player.ammo -= 1;
  player.fireCooldown = 0.22;
  game.shotTrail = 0.08;
  game.shotHit = null;
  const dir = { x: Math.cos(player.angle), y: Math.sin(player.angle) };
  let best = null;

  game.zombies.forEach((zombie) => {
    if (zombie.hp <= 0) return;
    const toZombie = { x: zombie.x - player.x, y: zombie.y - player.y };
    const projection = toZombie.x * dir.x + toZombie.y * dir.y;
    if (projection < 0 || projection > 460) return;
    const closest = { x: player.x + dir.x * projection, y: player.y + dir.y * projection };
    const distance = Math.hypot(zombie.x - closest.x, zombie.y - closest.y);
    if (distance < 24 && (!best || projection < best.projection)) best = { zombie, projection };
  });

  if (best) {
    best.zombie.hp -= 42;
    game.shotHit = { x: best.zombie.x, y: best.zombie.y };
    for (let i = 0; i < 7; i += 1) {
      game.sparks.push({
        x: best.zombie.x,
        y: best.zombie.y,
        dx: (Math.random() - 0.5) * 80,
        dy: (Math.random() - 0.5) * 80,
        life: 0.35,
        color: "#e94d2f"
      });
    }
  }
}

function reload() {
  const player = game.player;
  if (player.reload > 0 || player.ammo === 8 || player.reserve <= 0) return;
  player.reload = 1.15;
}

function updateGame(dt) {
  const player = game.player;
  if (game.won || game.lost) return;

  player.fireCooldown = Math.max(0, player.fireCooldown - dt);
  player.hitFlash = Math.max(0, player.hitFlash - dt);
  game.shotTrail = Math.max(0, game.shotTrail - dt);
  if (player.reload > 0) {
    player.reload = Math.max(0, player.reload - dt);
    if (player.reload === 0) {
      const needed = 8 - player.ammo;
      const taken = Math.min(needed, player.reserve);
      player.ammo += taken;
      player.reserve -= taken;
    }
  }

  if (keys.has("a") || keys.has("arrowleft")) player.angle -= 2.8 * dt;
  if (keys.has("d") || keys.has("arrowright")) player.angle += 2.8 * dt;

  const speed = 130;
  const strafeSpeed = 112;
  let moveX = 0;
  let moveY = 0;
  if (keys.has("w") || keys.has("arrowup")) {
    moveX += Math.cos(player.angle) * speed * dt;
    moveY += Math.sin(player.angle) * speed * dt;
  }
  if (keys.has("s") || keys.has("arrowdown")) {
    moveX -= Math.cos(player.angle) * speed * dt;
    moveY -= Math.sin(player.angle) * speed * dt;
  }
  if (keys.has("q")) {
    moveX += Math.cos(player.angle - Math.PI / 2) * strafeSpeed * dt;
    moveY += Math.sin(player.angle - Math.PI / 2) * strafeSpeed * dt;
  }
  if (keys.has("e")) {
    moveX += Math.cos(player.angle + Math.PI / 2) * strafeSpeed * dt;
    moveY += Math.sin(player.angle + Math.PI / 2) * strafeSpeed * dt;
  }
  moveEntity(player, moveX, moveY);

  game.pickups.forEach((pickup) => {
    if (!pickup.active || Math.hypot(pickup.x - player.x, pickup.y - player.y) > 28) return;
    pickup.active = false;
    if (pickup.type === "ammo") player.reserve += 12;
    if (pickup.type === "health") player.health = Math.min(100, player.health + 30);
  });

  game.zombies.forEach((zombie) => {
    if (zombie.hp <= 0) return;
    zombie.attack = Math.max(0, zombie.attack - dt);
    zombie.shoot = Math.max(0, zombie.shoot - dt);
    const dx = player.x - zombie.x;
    const dy = player.y - zombie.y;
    const distance = Math.hypot(dx, dy);

    if (zombie.ranged && distance > 95 && distance < 390 && zombie.shoot === 0) {
      const accuracyOffset = (Math.random() - 0.5) * 0.34;
      const angle = Math.atan2(dy, dx) + accuracyOffset;
      game.projectiles.push({
        x: zombie.x,
        y: zombie.y,
        dx: Math.cos(angle) * 185,
        dy: Math.sin(angle) * 185,
        life: 2.2
      });
      zombie.shoot = 1.65 + Math.random() * 0.8;
    }

    if (distance > 34) {
      moveEntity(zombie, (dx / distance) * zombie.speed * dt, (dy / distance) * zombie.speed * dt);
    } else if (zombie.attack === 0) {
      player.health -= 12;
      player.hitFlash = 0.24;
      zombie.attack = 0.75;
    }
  });

  game.projectiles.forEach((projectile) => {
    projectile.x += projectile.dx * dt;
    projectile.y += projectile.dy * dt;
    projectile.life -= dt;
    if (Math.hypot(projectile.x - player.x, projectile.y - player.y) < 20) {
      player.health -= 10;
      player.hitFlash = 0.28;
      projectile.life = 0;
    }
    if (game.walls.some((wall) => circleRectCollides(projectile.x, projectile.y, 7, wall))) {
      projectile.life = 0;
    }
  });
  game.projectiles = game.projectiles.filter((projectile) => projectile.life > 0);

  game.sparks.forEach((spark) => {
    spark.x += spark.dx * dt;
    spark.y += spark.dy * dt;
    spark.life -= dt;
  });
  game.sparks = game.sparks.filter((spark) => spark.life > 0);

  game.zombies = game.zombies.filter((zombie) => zombie.hp > -25);
  game.won = game.zombies.every((zombie) => zombie.hp <= 0);
  game.lost = player.health <= 0;
}

function drawGame() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#f7fbff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#e8f0f8";
  ctx.fillRect(40, 40, 820, 500);
  ctx.strokeStyle = "#c4d2e3";
  ctx.lineWidth = 2;
  for (let x = 90; x < 840; x += 70) {
    ctx.beginPath();
    ctx.moveTo(x, 40);
    ctx.lineTo(x, 540);
    ctx.stroke();
  }

  ctx.fillStyle = "#7b8798";
  game.walls.forEach((wall) => ctx.fillRect(wall.x, wall.y, wall.w, wall.h));

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(82, 84, 112, 110);
  ctx.fillRect(260, 84, 95, 110);
  ctx.fillRect(482, 315, 90, 86);
  ctx.fillRect(708, 300, 98, 90);
  ctx.strokeStyle = "#9dafc4";
  ctx.strokeRect(82, 84, 112, 110);
  ctx.strokeRect(260, 84, 95, 110);
  ctx.strokeRect(482, 315, 90, 86);
  ctx.strokeRect(708, 300, 98, 90);
  ctx.fillStyle = "#41516a";
  ctx.font = "13px Arial";
  ctx.fillText("Bedroom", 92, 106);
  ctx.fillText("Office", 270, 106);
  ctx.fillText("Kitchen", 492, 338);
  ctx.fillText("Living room", 718, 323);

  game.pickups.forEach((pickup) => {
    if (!pickup.active) return;
    ctx.fillStyle = pickup.type === "ammo" ? "#f1c24b" : "#3dd1a3";
    ctx.beginPath();
    ctx.arc(pickup.x, pickup.y, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#17202f";
    ctx.font = "12px Arial";
    ctx.fillText(pickup.type === "ammo" ? "AMMO" : "MED", pickup.x - 17, pickup.y - 18);
  });

  const player = game.player;
  if (game.shotTrail > 0) {
    ctx.strokeStyle = "rgba(233, 77, 47, 0.75)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(player.x, player.y);
    ctx.lineTo(player.x + Math.cos(player.angle) * 450, player.y + Math.sin(player.angle) * 450);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(233, 77, 47, 0.45)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(player.x, player.y);
  ctx.lineTo(player.x + Math.cos(player.angle) * 130, player.y + Math.sin(player.angle) * 130);
  ctx.stroke();

  game.zombies.forEach((zombie) => {
    ctx.fillStyle = zombie.hp > 0 ? (zombie.ranged ? "#c92a2a" : "#087f5b") : "#9aa7b8";
    ctx.beginPath();
    ctx.arc(zombie.x, zombie.y, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "16px Arial";
    ctx.fillText(zombie.ranged && zombie.hp > 0 ? "R" : "Z", zombie.x - 5, zombie.y + 5);
    ctx.fillStyle = "#d83b45";
    ctx.fillRect(zombie.x - 18, zombie.y - 32, Math.max(0, zombie.hp / 90) * 36, 5);
  });

  game.projectiles.forEach((projectile) => {
    ctx.fillStyle = "#ff7a1a";
    ctx.beginPath();
    ctx.arc(projectile.x, projectile.y, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(201, 42, 42, 0.4)";
    ctx.beginPath();
    ctx.moveTo(projectile.x, projectile.y);
    ctx.lineTo(projectile.x - projectile.dx * 0.06, projectile.y - projectile.dy * 0.06);
    ctx.stroke();
  });

  game.sparks.forEach((spark) => {
    ctx.fillStyle = spark.color;
    ctx.globalAlpha = Math.max(0, spark.life / 0.35);
    ctx.beginPath();
    ctx.arc(spark.x, spark.y, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  });

  ctx.fillStyle = "#f05f42";
  ctx.beginPath();
  ctx.arc(player.x, player.y, 16, 0, Math.PI * 2);
  ctx.fill();
  if (player.hitFlash > 0) {
    ctx.strokeStyle = "#c92a2a";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(player.x, player.y, 24 + player.hitFlash * 30, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(player.x, player.y);
  ctx.lineTo(player.x + Math.cos(player.angle) * 28, player.y + Math.sin(player.angle) * 28);
  ctx.stroke();

  ctx.fillStyle = "rgba(23,32,47,0.9)";
  ctx.fillRect(0, 0, canvas.width, 36);
  ctx.fillStyle = "#f3f5f8";
  ctx.font = "16px Arial";
  ctx.fillText("W/S move  A/D turn  Q/E strafe  Space/click shoot  R reload  Esc pause", 18, 24);

  if (game.won || game.lost || paused) {
    ctx.fillStyle = "rgba(23,32,47,0.72)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f3f5f8";
    ctx.textAlign = "center";
    ctx.font = "34px Arial";
    ctx.fillText(game.won ? "Apartment Cleared" : game.lost ? "You Were Overrun" : "Paused", canvas.width / 2, canvas.height / 2);
    ctx.font = "16px Arial";
    ctx.fillText("Press Restart to run the prototype again.", canvas.width / 2, canvas.height / 2 + 34);
    ctx.textAlign = "left";
  }
}

function updateHud() {
  const player = game.player;
  const alive = game.zombies.filter((zombie) => zombie.hp > 0).length;
  healthHud.textContent = Math.max(0, Math.round(player.health));
  ammoHud.textContent = player.reload > 0 ? "Reloading" : `${player.ammo} / ${player.reserve}`;
  zombieHud.textContent = alive;
  statusHud.textContent = game.won ? "Cleared" : game.lost ? "Overrun" : alive <= 2 ? "Final rooms" : "Clear rooms";
}

function frame(now) {
  const dt = Math.min(0.04, (now - lastTime) / 1000);
  lastTime = now;
  if (!paused) updateGame(dt);
  drawGame();
  updateHud();
  requestAnimationFrame(frame);
}

document.addEventListener("keydown", (event) => {
  keys.add(event.key.toLowerCase());
  if (event.key === " ") {
    event.preventDefault();
    shoot();
  }
  if (event.key.toLowerCase() === "r") reload();
  if (event.key === "Escape") {
    paused = !paused;
    pauseBtn.textContent = paused ? "Resume" : "Pause";
  }
});

document.addEventListener("keyup", (event) => keys.delete(event.key.toLowerCase()));
canvas.addEventListener("click", shoot);
restartBtn.addEventListener("click", () => {
  game = makeGame();
  paused = false;
  pauseBtn.textContent = "Pause";
});
pauseBtn.addEventListener("click", () => {
  paused = !paused;
  pauseBtn.textContent = paused ? "Resume" : "Pause";
});

game = makeGame();
requestAnimationFrame(frame);

const quizResult = document.getElementById("quizResult");
const answered = new Map();

document.querySelectorAll(".quiz article").forEach((article, index) => {
  article.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      article.querySelectorAll("button").forEach((item) => item.classList.remove("correct", "incorrect"));
      const correct = button.dataset.correct === "true";
      button.classList.add(correct ? "correct" : "incorrect");
      if (!correct) article.querySelector("[data-correct='true']").classList.add("correct");
      answered.set(index, correct);
      const score = [...answered.values()].filter(Boolean).length;
      quizResult.textContent = `Score: ${score} / 3 answered correctly.`;
    });
  });
});
