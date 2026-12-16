type Canvas = CanvasRenderingContext2D;

function ellipse(ctx: Canvas, x: number, y: number, rx: number, ry: number, color: string) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  ctx.fill();
}

function stroke(ctx: Canvas, color: string, width: number, path: (ctx: Canvas) => void) {
  ctx.beginPath();
  path(ctx);
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.stroke();
}

function zebu(ctx: Canvas, x: number, y: number, scale: number, stride: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);
  for (const [index, leg] of [-31, -19, 23, 36].entries()) {
    const step = Math.sin(stride + index * Math.PI / 2) * 10;
    stroke(ctx, index % 2 ? "#2b4638" : "#142b24", 7, (path) => {
      path.moveTo(leg, -20);
      path.lineTo(leg + step * 0.5, -9);
      path.lineTo(leg + step, 0);
    });
  }
  ellipse(ctx, 0, -31, 48, 19, "#263c2c");
  ellipse(ctx, 24, -43, 19, 17, "#263c2c");
  ellipse(ctx, 46, -32, 17, 14, "#263c2c");
  ellipse(ctx, 57, -27, 9, 6, "#3b5541");
  stroke(ctx, "#d9c792", 3.8, (path) => {
    path.moveTo(50, -41);
    path.quadraticCurveTo(59, -51, 68, -56);
    path.moveTo(43, -42);
    path.quadraticCurveTo(45, -56, 52, -62);
  });
  stroke(ctx, "#263c2c", 4, (path) => {
    path.moveTo(-43, -38);
    path.quadraticCurveTo(-57, -26, -52, -13 - Math.sin(stride) * 3);
  });
  ctx.restore();
}

function maki(ctx: Canvas, x: number, y: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  const flick = Math.sin(time * 3) * 5;

  for (let band = 0; band < 11; band++) {
    const position = (index: number) => {
      const t = index / 11;
      return [-9 - 41 * Math.sin(t * Math.PI * 0.84), -8 - t * (68 + flick)] as const;
    };
    const [x0, y0] = position(band);
    const [x1, y1] = position(band + 1);
    stroke(ctx, band % 2 ? "#f1ecd6" : "#202d29", 8, (path) => {
      path.moveTo(x0, y0);
      path.lineTo(x1, y1);
    });
  }

  ellipse(ctx, 0, -13, 15, 11, "#a9ad97");
  ellipse(ctx, 13, -24, 11, 11, "#eeebd5");
  ellipse(ctx, 7, -32, 4.5, 5, "#e7e3ca");
  ellipse(ctx, 18, -33, 4, 4.5, "#e7e3ca");
  ellipse(ctx, 17, -25, 4.5, 3.6, "#28322a");
  ellipse(ctx, 22, -21, 4.7, 2.8, "#202d26");
  ellipse(ctx, 18, -25, 1.3, 1.3, "#e8b767");
  ctx.restore();
}

function world(ctx: Canvas, time: number) {
  ctx.save();
  ctx.translate(752, 287);
  ctx.strokeStyle = "#a5d8b7";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, 0, 114, 0, 2 * Math.PI);
  ctx.stroke();
  for (const size of [34, 75]) {
    ctx.beginPath();
    ctx.ellipse(0, 0, size, 114, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 114, size, 0, 0, 2 * Math.PI);
    ctx.stroke();
  }
  const origins = [[24, 42], [44, -83], [-87, -47], [104, -32]];
  for (const [index, point] of origins.entries()) {
    const [x, y] = point;
    ellipse(ctx, x, y, 3, 3, "#e8c580");
    if (index === 0) continue;
    stroke(ctx, "#e8c580", 1.4, (path) => {
      path.moveTo(24, 42);
      path.quadraticCurveTo((x + 24) / 2, (y + 42) / 2 - 60, x, y);
    });
    const t = (time * 0.5 + index / 3) % 1;
    const dotY = 42 * (1 - t) ** 2 + 2 * t * (1 - t) * ((y + 42) / 2 - 60) + y * t ** 2;
    ellipse(ctx, 24 + (x - 24) * t, dotY, 4, 4, "#fff2be");
  }
  ctx.restore();
}

export function paintScene(ctx: Canvas, width: number, height: number, chapter: number, time: number) {
  ctx.clearRect(0, 0, width, height);
  const portrait = width < height;
  const scale = portrait ? Math.min(width / 540, height / 550) : Math.min(width / 1000, height / 550);
  const offsetX = (width - (portrait ? 1510 : 1000) * scale) / 2;
  const offsetY = (height - 550 * scale) / 2 + (portrait ? height * .12 : 0);
  ctx.save();
  ctx.translate(offsetX, offsetY);
  ctx.scale(scale, scale);

  for (let i = 0; i < 16; i++) {
    const x = 510 + (i * 73 + time * (6 + i % 3)) % 420;
    const y = 125 + (i * 61 + Math.sin(time + i) * 18) % 342;
    ctx.globalAlpha = 0.25 + 0.55 * Math.abs(Math.sin(time + i));
    ellipse(ctx, x, y, 1.3 + i % 2, 1.3 + i % 2, "#e9ce91");
  }
  ctx.globalAlpha = 1;

  if (chapter === 2) {
    world(ctx, time);
  } else if (chapter === 1) {
    const step = Math.sin(time * 0.62);
    maki(ctx, 690 + 44 * step, 414 - Math.abs(Math.sin(time * 2.4)) * 19, time);
    zebu(ctx, 806 + 32 * step, 447, 0.48, time * 4);
    zebu(ctx, 875 + 26 * step, 443, 0.37, time * 4 + 2);
  } else {
    for (let i = 0; i < 4; i++) {
      const x = 710 + i * 25 + Math.sin(time * 0.55) * 55;
      const y = 165 + i * 11 + Math.sin(time + i);
      stroke(ctx, "#f2db9b", 1.4, (path) => {
        path.moveTo(x - 5, y);
        path.quadraticCurveTo(x - 2, y - Math.sin(time * 5 + i) * 5, x, y + 2);
        path.quadraticCurveTo(x + 2, y - Math.sin(time * 5 + i) * 5, x + 5, y);
      });
    }
  }
  ctx.restore();
}
