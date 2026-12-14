// Shared expressive 3D-shaded cartoon character rig for Canvas 2D
window.drawHeroCharacter = function(ctx, opts) {
  const {
    cx = 540,
    cy = 1020,
    scale = 1,
    mood = "smug", // smug | shocked | panic | terror
    lookX = 0,
    lookY = 0,
    mouthOpen = 0, // 0..1
    browLift = 0,  // -1..1
    phoneGlow = 0, // 0..1
    sweat = 0,     // 0..1
    shakeX = 0,
    shakeY = 0,
    hands = "phone" // phone | head | reach
  } = opts || {};

  ctx.save();
  ctx.translate(cx + shakeX, cy + shakeY);
  ctx.scale(scale, scale);

  // Contact shadow
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath();
  ctx.ellipse(0, 310, 210, 42, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hooded sweatshirt / torso with 3D shading
  const bodyGrad = ctx.createLinearGradient(-150, 80, 150, 320);
  bodyGrad.addColorStop(0, "#3b82f6");
  bodyGrad.addColorStop(0.55, "#1d4ed8");
  bodyGrad.addColorStop(1, "#1e1b4b");
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.moveTo(-175, 310);
  ctx.quadraticCurveTo(-170, 130, -85, 105);
  ctx.lineTo(85, 105);
  ctx.quadraticCurveTo(170, 130, 175, 310);
  ctx.closePath();
  ctx.fill();

  // Neck
  ctx.fillStyle = "#9c6644";
  ctx.fillRect(-38, 65, 76, 55);

  // Ears
  [-148, 148].forEach((ex) => {
    const earG = ctx.createRadialGradient(ex, -20, 5, ex, -20, 36);
    earG.addColorStop(0, "#d49b72");
    earG.addColorStop(1, "#8c5838");
    ctx.fillStyle = earG;
    ctx.beginPath();
    ctx.ellipse(ex, -20, 28, 40, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // 3D Shaded Head
  const headGrad = ctx.createRadialGradient(-35, -75, 25, 0, -35, 190);
  headGrad.addColorStop(0, "#e2ae86");
  headGrad.addColorStop(0.65, "#c68b59");
  headGrad.addColorStop(1, "#7f4f24");
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(0, -40, 148, 165, 0, 0, Math.PI * 2);
  ctx.fill();

  // Phone blue/cyan bounce light on face
  if (phoneGlow > 0) {
    const glowG = ctx.createRadialGradient(0, 60, 10, 0, 40, 170);
    glowG.addColorStop(0, `rgba(0, 245, 212, ${0.42 * phoneGlow})`);
    glowG.addColorStop(1, "rgba(0, 245, 212, 0)");
    ctx.fillStyle = glowG;
    ctx.beginPath();
    ctx.ellipse(0, -40, 148, 165, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stylized Messy Hair
  const hairGrad = ctx.createLinearGradient(0, -240, 0, -80);
  hairGrad.addColorStop(0, "#2b2d42");
  hairGrad.addColorStop(1, "#0b090a");
  ctx.fillStyle = hairGrad;
  ctx.beginPath();
  ctx.moveTo(-148, -65);
  ctx.quadraticCurveTo(-160, -195, -55, -215);
  ctx.quadraticCurveTo(-15, -245, 35, -215);
  ctx.quadraticCurveTo(155, -205, 148, -65);
  ctx.quadraticCurveTo(95, -135, 30, -115);
  ctx.quadraticCurveTo(-20, -145, -75, -118);
  ctx.quadraticCurveTo(-125, -130, -148, -65);
  ctx.fill();

  // Eyes (wide when shocked/panic/terror)
  const eyeScaleY = mood === "smug" ? 0.85 : mood === "shocked" ? 1.15 : 1.3;
  [-54, 54].forEach((ex) => {
    ctx.save();
    ctx.translate(ex, -42);
    ctx.scale(1, eyeScaleY);
    // sclera
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(0, 0, 34, 34, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(0,0,0,0.25)";
    ctx.lineWidth = 3;
    ctx.stroke();

    // pupil
    const pRadius = mood === "panic" || mood === "terror" ? 11 : 16;
    ctx.fillStyle = "#111111";
    ctx.beginPath();
    ctx.arc(lookX * 10, lookY * 10, pRadius, 0, Math.PI * 2);
    ctx.fill();

    // specular eye catchlight
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(lookX * 10 - 5, lookY * 10 - 6, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Eyebrows
  ctx.strokeStyle = "#141414";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  const bOff = browLift * 18;
  // left brow
  ctx.beginPath();
  if (mood === "smug") {
    ctx.moveTo(-88, -92); ctx.quadraticCurveTo(-55, -104, -22, -88);
  } else {
    ctx.moveTo(-90, -88 - bOff); ctx.quadraticCurveTo(-55, -122 - bOff, -20, -98 - bOff);
  }
  ctx.stroke();
  // right brow
  ctx.beginPath();
  if (mood === "smug") {
    ctx.moveTo(22, -88); ctx.quadraticCurveTo(55, -104, 88, -92);
  } else {
    ctx.moveTo(20, -98 - bOff); ctx.quadraticCurveTo(55, -122 - bOff, 90, -88 - bOff);
  }
  ctx.stroke();

  // 3D Nose
  const noseG = ctx.createRadialGradient(-6, -12, 3, 0, -6, 26);
  noseG.addColorStop(0, "#eab692");
  noseG.addColorStop(1, "#a66d43");
  ctx.fillStyle = noseG;
  ctx.beginPath();
  ctx.ellipse(0, -6, 22, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mouth
  ctx.save();
  ctx.translate(0, 52);
  if (mood === "smug") {
    ctx.strokeStyle = "#5c3317";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.quadraticCurveTo(0, 22, 42, -6);
    ctx.stroke();
  } else {
    const mh = 18 + mouthOpen * 44;
    const mw = 34 + mouthOpen * 22;
    ctx.fillStyle = "#4a1515";
    ctx.beginPath();
    ctx.ellipse(0, 0, mw, mh, 0, 0, Math.PI * 2);
    ctx.fill();
    // teeth
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(-mw * 0.65, -mh * 0.85, mw * 1.3, 13);
    // tongue
    ctx.fillStyle = "#fb7185";
    ctx.beginPath();
    ctx.ellipse(0, mh * 0.45, mw * 0.55, mh * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Sweat drops
  if (sweat > 0) {
    ctx.fillStyle = `rgba(56, 189, 248, ${sweat})`;
    ctx.beginPath();
    ctx.moveTo(118, -105 + sweat * 25);
    ctx.quadraticCurveTo(136, -75 + sweat * 25, 118, -62 + sweat * 25);
    ctx.quadraticCurveTo(100, -75 + sweat * 25, 118, -105 + sweat * 25);
    ctx.fill();
  }

  // Hands
  if (hands === "head") {
    [-165, 165].forEach((hx) => {
      ctx.fillStyle = "#c68b59";
      ctx.beginPath();
      ctx.ellipse(hx, -40, 34, 44, hx < 0 ? 0.3 : -0.3, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (hands === "phone") {
    // Phone held in front
    ctx.fillStyle = "#111827";
    ctx.beginPath();
    ctx.roundRect(-72, 125, 144, 210, 20);
    ctx.fill();
    ctx.fillStyle = "#00bbf9";
    ctx.beginPath();
    ctx.roundRect(-62, 137, 124, 184, 14);
    ctx.fill();
    // thumbs
    [-76, 76].forEach((tx) => {
      ctx.fillStyle = "#c68b59";
      ctx.beginPath();
      ctx.ellipse(tx, 230, 22, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  ctx.restore();
};
