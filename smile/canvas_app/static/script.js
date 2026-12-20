const canvas = document.getElementById("myCanvas");
const ctx = canvas.getContext("2d");

ctx.beginPath();
ctx.arc(200, 150, 90, 0, Math.PI * 2);
ctx.fillStyle = "yellow";
ctx.fill();
ctx.strokeStyle = "black";
ctx.lineWidth = 3;
ctx.stroke();

ctx.beginPath();
ctx.arc(165, 125, 10, 0, Math.PI * 2);
ctx.fillStyle = "black";
ctx.fill();

ctx.beginPath();
ctx.arc(235, 125, 10, 0, Math.PI * 2);
ctx.fill();

ctx.beginPath();
ctx.arc(200, 155, 50, 0.15 * Math.PI, 0.85 * Math.PI);
ctx.strokeStyle = "black";
ctx.lineWidth = 4;
ctx.stroke();

ctx.font = "18px Arial";
ctx.fillStyle = "black";
ctx.textAlign = "center";
ctx.fillText("Gokul S.P - (26019369)", 200, 295);
