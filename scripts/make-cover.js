const fs = require('fs');
const path = require('path');

const out = path.join(__dirname, '..', 'assets', 'images', 'Heartfelt_Horizons_Cover.png');
const { createCanvas } = require('canvas');

const canvas = createCanvas(900, 1350);
const ctx = canvas.getContext('2d');

const bg = ctx.createLinearGradient(0, 0, 0, 1350);
bg.addColorStop(0, '#fff8f2');
bg.addColorStop(1, '#fdf4ee');
ctx.fillStyle = bg;
ctx.fillRect(0, 0, 900, 1350);

// decorative circles
ctx.fillStyle = '#f2b6c4';
ctx.beginPath();
ctx.arc(680, 240, 180, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#e8c0e0';
ctx.beginPath();
ctx.arc(230, 320, 150, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#e8afc7';
ctx.beginPath();
ctx.arc(700, 990, 220, 0, Math.PI * 2);
ctx.fill();

// soft horizon line
ctx.strokeStyle = '#d7a6b4';
ctx.lineWidth = 6;
ctx.beginPath();
ctx.moveTo(0, 910);
ctx.quadraticCurveTo(120, 900, 220, 915);
ctx.quadraticCurveTo(360, 900, 520, 920);
ctx.quadraticCurveTo(680, 900, 820, 910);
ctx.quadraticCurveTo(860, 915, 900, 900);
ctx.stroke();

// sun
ctx.fillStyle = '#ffd77a';
ctx.beginPath();
ctx.arc(650, 310, 90, 0, Math.PI * 2);
ctx.fill();
ctx.fillStyle = '#ffb347';
ctx.beginPath();
ctx.arc(650, 310, 70, 0, Math.PI * 2);
ctx.fill();

// heart silhouette
ctx.fillStyle = '#a93d63';
ctx.beginPath();
ctx.moveTo(390, 690);
ctx.bezierCurveTo(360, 630, 320, 590, 280, 600);
ctx.bezierCurveTo(250, 650, 250, 720, 315, 780);
ctx.bezierCurveTo(390, 840, 390, 840, 390, 840);
ctx.bezierCurveTo(390, 840, 390, 840, 465, 780);
ctx.bezierCurveTo(530, 720, 530, 650, 500, 600);
ctx.bezierCurveTo(460, 590, 420, 630, 390, 690);
ctx.closePath();
ctx.fill();

// title text
ctx.fillStyle = '#4a2d3a';
ctx.font = 'bold 64px Georgia, Times New Roman, serif';
ctx.textAlign = 'center';
ctx.fillText('Heartfelt Horizons', 450, 1080);

ctx.fillStyle = '#6a4a56';
ctx.font = '34px Georgia, Times New Roman, serif';
ctx.fillText('Jane and Jed’s modern love story', 450, 1160);

ctx.fillStyle = '#8a5c6b';
ctx.font = '30px Georgia, Times New Roman, serif';
ctx.fillText('A contemporary romance with heart', 450, 1230);

ctx.fillStyle = '#8a5c6b';
ctx.font = '26px Georgia, Times New Roman, serif';
ctx.fillText('By Maame', 450, 1285);

const buffer = canvas.toBuffer('image/png');
fs.writeFileSync(out, buffer);
console.log(out);
