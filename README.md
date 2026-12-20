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
<html>
<head>
    <title>SMILEY</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h2>SMILEY</h2>
    <canvas id="myCanvas" width="400" height="350"></canvas>
    <script src="script.js"></script>
</body>
</html>
```

### `style.css`
```css
body {
    height: 100vh;
    margin: 0;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background: #f0f0f0;
}

h2 {
    color: #333333;
    font-family: Arial;
}

canvas {
    background: white;
    border: 2px solid black;
}
```

### `script.js`
```javascript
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
```

## OUTPUT

![Smiley Canvas Output](output_smiley.png)

## RESULT

The smiley face web application using HTML5 Canvas, CSS, JavaScript, and Django was successfully created.
