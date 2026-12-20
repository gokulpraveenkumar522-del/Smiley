# Ex07 Smiley Drawing using HTML5 Canvas

**Date:** 20-12-2026  
**Name:** Gokul S.P  
**Register Number:** 26019369

---

## AIM

To design a simple web application to draw a smiley face using HTML5 Canvas, CSS, and JavaScript inside a Django project.

## DESIGN STEPS

### Step 1:
Fork and clone the repository and set up the Django project (`smile`) with app `canvas_app`.

### Step 2:
Create three separate files inside `smile/canvas_app/static/`: `smiley.html`, `style.css`, and `script.js`.

### Step 3:
Add a `450 × 350` `<canvas>` element in `smiley.html` and link `style.css` and `script.js`.

### Step 4:
Style the page in `style.css` with a soft mint background, dark green heading, and dashed border around the canvas.

### Step 5:
Use basic Canvas 2D methods (`beginPath()`, `arc()`, `fill()`, `stroke()`, and `fillText()`) in `script.js` to draw the face, cheeks, eyes, nose, smile, and student details.

### Step 6:
Configure Django URLs and view redirect to serve `/static/smiley.html` and run the server in the browser.

## PROGRAM

Full source code is located in [`smile/canvas_app/static/`](smile/canvas_app/static/) (`smiley.html`, `style.css`, and `script.js`).

### `smiley.html`
```html
<!DOCTYPE html>
<html>
<head>
    <title>Smiley Canvas - Gokul S.P</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h2>Happy Smiley Face</h2>
    <p>HTML5 Canvas Drawing</p>
    <canvas id="smileyBox" width="450" height="350"></canvas>
    <script src="script.js"></script>
</body>
</html>
```

### `style.css`
```css
body {
    margin: 0;
    padding: 30px;
    background-color: #eaf7f0;
    font-family: "Trebuchet MS", Arial, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
}

h2 {
    color: #1b5e20;
    margin-bottom: 4px;
}

p {
    color: #388e3c;
    margin-top: 0;
    margin-bottom: 18px;
    font-size: 14px;
}

canvas {
    background-color: #ffffff;
    border: 4px dashed #2e7d32;
    border-radius: 16px;
    padding: 10px;
}
```

### `script.js`
```javascript
var canvas = document.getElementById("smileyBox");
var ctx = canvas.getContext("2d");

ctx.beginPath();
ctx.arc(225, 155, 100, 0, Math.PI * 2);
ctx.fillStyle = "#ffd54f";
ctx.fill();
ctx.strokeStyle = "#795548";
ctx.lineWidth = 4;
ctx.stroke();

ctx.beginPath();
ctx.arc(162, 165, 14, 0, Math.PI * 2);
ctx.fillStyle = "#ffab91";
ctx.fill();

ctx.beginPath();
ctx.arc(288, 165, 14, 0, Math.PI * 2);
ctx.fillStyle = "#ffab91";
ctx.fill();

ctx.beginPath();
ctx.arc(185, 125, 12, 0, Math.PI * 2);
ctx.fillStyle = "#3e2723";
ctx.fill();

ctx.beginPath();
ctx.arc(181, 121, 4, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

ctx.beginPath();
ctx.arc(265, 125, 12, 0, Math.PI * 2);
ctx.fillStyle = "#3e2723";
ctx.fill();

ctx.beginPath();
ctx.arc(261, 121, 4, 0, Math.PI * 2);
ctx.fillStyle = "white";
ctx.fill();

ctx.beginPath();
ctx.arc(225, 152, 7, 0, Math.PI * 2);
ctx.fillStyle = "#e65100";
ctx.fill();

ctx.beginPath();
ctx.arc(225, 162, 55, 0.2 * Math.PI, 0.8 * Math.PI);
ctx.strokeStyle = "#5d4037";
ctx.lineWidth = 5;
ctx.stroke();

ctx.font = "bold 18px Trebuchet MS";
ctx.fillStyle = "#1b5e20";
ctx.textAlign = "center";
ctx.fillText("Gokul S.P - (26019369)", 225, 310);
```

## OUTPUT

![Smiley Canvas Output](output_smiley.png)

## RESULT

The smiley face web application using HTML5 Canvas, CSS, JavaScript, and Django was successfully created.
