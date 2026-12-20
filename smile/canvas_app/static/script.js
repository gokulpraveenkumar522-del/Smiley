var canvas = document.getElementById("smileyBox");
var ctx = canvas.getContext("2d");

// Draw face circle
ctx.beginPath();
ctx.arc(225, 155, 100, 0, Math.PI * 2);
ctx.fillStyle = "#ffd54f";
ctx.fill();
ctx.strokeStyle = "#795548";
ctx.lineWidth = 4;
ctx.stroke();

// Draw rosy cheeks
ctx.beginPath();
ctx.arc(162, 165, 14, 0, Math.PI * 2);
ctx.fillStyle = "#ffab91";
ctx.fill();

ctx.beginPath();
ctx.arc(288, 165, 14, 0, Math.PI * 2);
ctx.fillStyle = "#ffab91";
ctx.fill();

// Draw left eye
ctx.beginPath();
ctx.arc(185, 125, 12, 0, Math.PI * 2);
ctx.fillStyle = "#3e2723";
ctx.fill();

ctx.beginPath();
ctx.arc(181, 121, 4, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

// Draw right eye
ctx.beginPath();
ctx.arc(265, 125, 12, 0, Math.PI * 2);
ctx.fillStyle = "#3e2723";
ctx.fill();

ctx.beginPath();
ctx.arc(261, 121, 4, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

// Draw nose
ctx.beginPath();
ctx.arc(225, 152, 7, 0, Math.PI * 2);
ctx.fillStyle = "#e65100";
ctx.fill();

// Draw smiling mouth
ctx.beginPath();
ctx.arc(225, 162, 55, 0.2 * Math.PI, 0.8 * Math.PI);
ctx.strokeStyle = "#5d4037";
ctx.lineWidth = 5;
ctx.stroke();

// Draw student name and register number
ctx.font = "bold 18px Trebuchet MS";
ctx.fillStyle = "#1b5e20";
ctx.textAlign = "center";
ctx.fillText("Gokul S.P - (26019369)", 225, 310);
