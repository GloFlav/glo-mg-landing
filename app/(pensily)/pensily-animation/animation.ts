type Context = CanvasRenderingContext2D;

function shape(ctx: Context, color: string, outline: string) {
  ctx.fillStyle = color;
  ctx.fill(new Path2D(outline));
}

function oval(ctx: Context, color: string, x: number, y: number, rx: number, ry: number) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fillStyle = color;
  ctx.fill();
}

function line(ctx: Context, color: string, width: number, outline: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke(new Path2D(outline));
}

function baobab(ctx: Context, x: number, y: number, size: number, distant: boolean) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  const bark = distant ? "#48534a" : "#27362e";
  const edge = distant ? "#5b6253" : "#555746";
  shape(ctx, bark, "M-28 0 Q-17-21-17-65 L-15-128 Q-16-143-41-154 L-71-162 L-73-169 Q-46-167-18-153 L-14-157 Q-21-177-41-187 L-37-192 Q-13-181-3-160 Q9-173 17-198 L24-198 Q21-174 9-157 Q36-159 61-183 L67-181 Q47-155 22-151 Q15-143 17-116 L21-31 Q23-10 32 0Z");
  shape(ctx, edge, "M-15-6 Q-9-39-10-89 L-9-128 Q-10-146-20-152 L-13-151 Q-4-144-3-128 L-1-33 Q-1-15 4-1Z");
  for (const [tx, ty, rx] of [[-61, -170, 28], [-34, -193, 32], [18, -201, 39], [58, -184, 28], [72, -174, 18]]) {
    oval(ctx, bark, tx, ty, rx, 7);
    oval(ctx, distant ? "#565f4c" : "#39483a", tx - 7, ty - 4, rx * .7, 5);
  }
  ctx.restore();
}

function ravinala(ctx: Context, x: number, y: number, size: number, wind: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size, size);
  line(ctx, "#20342b", 9, "M0 0 Q-8-24-4-78");
  for (let i = 0; i < 11; i++) {
    ctx.save();
    ctx.translate(-4, -76);
    ctx.rotate((i - 5) * .235 + Math.sin(wind + i * .22) * .035);
    line(ctx, "#3c5141", 2.5, "M0 0 Q0-33 0-59");
    shape(ctx, i % 2 ? "#3a4d3d" : "#53604a", "M0-46 Q-14-68-1-105 Q12-80 0-46Z");
    line(ctx, "#65705a", .8, "M0-49 Q-2-77-1-101");
    ctx.restore();
  }
  ctx.restore();
}

function wheel(ctx: Context, x: number, y: number, radius: number, rotation: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.strokeStyle = "#262921";
  ctx.lineWidth = 5;
  ctx.stroke();
  for (let spoke = 0; spoke < 8; spoke++) {
    ctx.rotate(Math.PI / 4);
    line(ctx, "#8c7656", 2.3, `M0 0 L${radius - 1} 0`);
  }
  oval(ctx, "#b49b70", 0, 0, 4, 4);
  ctx.restore();
}

function zebu(ctx: Context, x: number, y: number, phase: number, far: boolean) {
  const body = far ? "#62675a" : "#8e8e7b";
  const shadow = far ? "#3e4940" : "#4d5548";
  const bounce = Math.sin(phase * 2) * 1.4;
  ctx.save();
  ctx.translate(x, y + bounce);
  for (let i = 0; i < 4; i++) {
    const hip = [-28, -20, 23, 30][i];
    const step = Math.sin(phase + (i % 2 ? Math.PI : 0) + i * .53);
    const lift = Math.max(0, -Math.cos(phase + i * 2.02)) * 7;
    line(ctx, i % 2 ? body : shadow, 6, `M${hip} -22 Q${hip + step * 5} -12 ${hip + step * 12} ${-lift - bounce}`);
    oval(ctx, "#292e26", hip + step * 12, -lift - bounce, 4, 2);
  }
  shape(ctx, shadow, "M-38-42 Q-23-54 0-52 Q11-51 15-59 Q23-78 39-65 Q47-61 48-50 L63-46 L69-32 Q66-24 54-29 L43-37 Q41-25 33-23 L-28-22 Q-41-24-38-42Z");
  shape(ctx, body, "M-37-43 Q-22-54 4-50 Q17-51 20-62 Q25-72 36-65 Q43-61 45-48 Q36-41 28-41 Q7-29-23-31 Q-37-33-37-43Z");
  shape(ctx, body, "M46-48 Q54-52 64-44 L69-33 Q64-31 58-34 L52-40Z");
  line(ctx, "#c8c0a4", 3.1, "M54-47 Q56-56 64-58 M49-49 Q48-57 51-61");
  line(ctx, shadow, 3, `M-37 -42 Q-49 -31 ${-44 + Math.sin(phase) * 6} -16`);
  oval(ctx, "#252b23", 59, -43, 1.7, 1.7);
  ctx.restore();
}

function caravan(ctx: Context, x: number, y: number, scale: number, distance: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  const phase = distance / 8;
  const lift = Math.sin(phase * 1.7) * 1.5;
  oval(ctx, "#292e2a66", 7, 4, 180, 15);
  oval(ctx, "#292e2a48", 42, 10, 146, 11);

  wheel(ctx, -85, -26, 24, distance / 24);
  zebu(ctx, 78, -6, phase, true);

  ctx.save();
  ctx.translate(0, lift);
  shape(ctx, "#463e31", "M-142-62 L-30-61 L-31-34 L-139-36Z");
  shape(ctx, "#897353", "M-145-66 L-27-67 L-32-57 L-142-55Z");
  line(ctx, "#ab9269", 1.4, "M-136-47 L-37-47 M-134-41 L-38-40");
  line(ctx, "#514734", 4, "M-109-69 L-109-38 M-63-67 L-63-38 M-30-60 L61-47");
  line(ctx, "#6b573e", 2.5, "M-130-64 Q-126-128-102-127 M-38-63 Q-40-128-65-126");
  shape(ctx, "#7c7660", "M-141-61 Q-139-102-124-118 Q-105-132-59-120 Q-40-113-33-64 L-51-63 L-55-82 L-119-82 L-121-65Z");
  shape(ctx, "#aaa184", "M-140-63 Q-138-114-115-121 Q-90-129-62-119 Q-42-110-41-66 L-50-64 Q-55-96-63-108 Q-93-118-113-109 Q-128-102-131-65Z");
  line(ctx, "#b7ad8e", 1.4, "M-124-117 Q-113-123-103-122 M-75-120 Q-53-115-48-91");

  shape(ctx, "#5c624b", "M-47-61 L-44-91 Q-39-98-29-95 L-18-77 L-14-59 L-24-57 L-34-72 L-35-56Z");
  shape(ctx, "#8e7257", "M-34-101 Q-38-107-35-116 L-22-117 L-19-106 L-24-100Z");
  shape(ctx, "#514b39", "M-43-116 L-36-120 L-33-126 L-23-127 L-16-120 L-9-117 L-20-114Z");
  line(ctx, "#91886b", 5, "M-30-83 Q-18-75-4-77");
  line(ctx, "#514b38", 1.3, "M-4-77 Q30-49 81-46");
  ctx.restore();

  wheel(ctx, -101, -25, 26, distance / 26);
  zebu(ctx, 56, 1, phase + 1.5, false);
  line(ctx, "#62543d", 4, "M71-47 L104-53");
  ctx.restore();
}

function maki(ctx: Context, x: number, y: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.sin(time) * .07);
  for (let i = 0; i < 10; i++) {
    const a = i / 10;
    const b = (i + 1) / 10;
    const sway = Math.sin(time) * 5;
    line(ctx, i % 2 ? "#b2ad98" : "#394339", 6,
      `M${-7 - Math.sin(a * 2.4) * (29 + sway)} ${-5 - a * 49} L${-7 - Math.sin(b * 2.4) * (29 + sway)} ${-5 - b * 49}`);
  }
  oval(ctx, "#6d7364", 0, -6, 12, 8);
  oval(ctx, "#c9c3aa", 10, -16, 7, 7);
  oval(ctx, "#393f34", 14, -16, 4, 3);
  oval(ctx, "#d9ad73", 14, -17, 1.05, 1.05);
  ctx.restore();
}

export function drawAnimation(ctx: Context, width: number, height: number, progress: number, pointer: number) {
  const zoom = Math.max(width / 1160, height / 620);
  const center = width / zoom / 2;
  const portrait = width / height < .8;
  const camera = progress * 108 + pointer * 23;
  ctx.setTransform(zoom, 0, 0, zoom, width / 2, height / 2 - 310 * zoom);

  const sky = ctx.createLinearGradient(0, 0, 0, 440);
  sky.addColorStop(0, "#273e3d");
  sky.addColorStop(.56, "#5f6c5d");
  sky.addColorStop(1, "#b39b73");
  ctx.fillStyle = sky;
  ctx.fillRect(-center - 1, -400, center * 2 + 2, 1460);

  const sunX = 172 - camera * .13;
  const sunY = 227 + progress * 23;
  const light = ctx.createRadialGradient(sunX, sunY, 12, sunX, sunY, 190);
  light.addColorStop(0, "#d4b7878c");
  light.addColorStop(1, "#d4b78700");
  ctx.fillStyle = light;
  ctx.fillRect(-center, 0, center * 2, 485);
  oval(ctx, "#d8be8e", sunX, sunY, 31, 31);

  ctx.save();
  ctx.translate(-camera * .27, 0);
  shape(ctx, "#69766a", "M-1000 363 Q-610 314-475 323 Q-384 331-320 294 Q-193 243-82 306 Q-25 327 11 316 Q123 286 225 310 Q401 342 474 289 Q568 247 650 306 L1000 310 L1000 650 L-1000 650Z");
  shape(ctx, "#4b6054", "M-1000 364 Q-590 278-448 339 Q-336 395-205 340 Q-128 308-34 362 Q41 389 169 347 Q274 311 409 350 Q557 401 720 328 L1000 317 L1000 650 L-1000 650Z");
  shape(ctx, "#384e41", "M-1000 408 Q-646 326-490 394 Q-365 451-284 405 Q-130 330-28 400 Q63 438 183 385 Q284 340 394 398 Q524 459 660 392 L1000 362 L1000 650 L-1000 650Z");
  ctx.restore();

  for (let i = 0; i < 15; i++) {
    const x = -690 + i * 94 - camera * .55;
    baobab(ctx, x, 397 + Math.sin(i * 2.3) * 19, .24 + (i * 19 % 9) * .032, true);
  }

  shape(ctx, "#4d5545", `M-1500 467 Q-330 354 ${130 - camera * .44} 388 Q415 366 1500 420 L1500 940 L-1500 940Z`);
  shape(ctx, "#7f7157", `M-1000 588 Q-410 452 45 440 Q191 429 ${130 - camera * .44} 388 Q237 420 172 446 Q-44 486-523 940 L-1000 940Z`);
  line(ctx, "#9b876147", 1.3, "M-632 617 Q-390 505-36 458 Q143 438 159 425 M-537 627 Q-223 484 52 459");

  const flora = [[-600, 461, 1.68], [-370, 421, 1.08], [332, 440, 1.25], [540, 484, 1.65], [822, 445, 1.18], [1060, 481, 1.3]];
  for (const [x, y, scale] of flora) baobab(ctx, x - camera * 1.35, y, scale, false);

  for (let i = 0; i < 78; i++) {
    const x = -770 + ((i * 273) % 1500) - camera * .8;
    const y = 407 + (i * 32 % 138);
    if (x > -245 && x < 174 && y > 445) continue;
    line(ctx, i % 2 ? "#62705a" : "#394f40", 1.35, `M${x} ${y} l${-2 - i % 5} ${-4 - i % 7} m${i % 5} 6 l4 -8`);
  }

  const cartDistance = progress * 243 + pointer * 11;
  caravan(ctx, -10 + progress * 58 - pointer * 30, 463 - progress * 16, (1.04 + Math.sin(progress * 2.05) * .34) * (portrait ? .78 : 1), cartDistance);
  const makiX = portrait ? -104 - Math.cos(progress * 4) * 24 : -259 - camera * 1.53;
  maki(ctx, makiX, 490 - Math.abs(Math.sin(progress * 13 + pointer)) * 9, progress * 12 + pointer);
  ravinala(ctx, 471 - camera * 1.56, 603, 1.85, progress * 4 + pointer);
  ravinala(ctx, -437 - camera * 1.64, 610, 1.46, progress * 4 - pointer);
  ravinala(ctx, 840 - camera * 1.56, 610, 1.65, progress * 4 + pointer);

  const flight = Math.max(0, progress - .74);
  for (let i = 0; i < 5; i++) {
    const x = 82 + i * 17 + flight * 207;
    const y = 151 + i * 9 - flight * (58 + i * 12);
    const wing = Math.sin(progress * 45 + i) * 3.5;
    line(ctx, "#ccd0b8ad", 1.3, `M${x - 5} ${y - wing} Q${x - 3} ${y - 3} ${x} ${y} Q${x + 3} ${y - 3} ${x + 5} ${y - wing}`);
  }
}
