function calculate() {
    let income = parseFloat(document.getElementById("income").value) || 0;
    
    let needsPercent = 50;
    let wantsPercent = 30;
    let savingsPercent = 20;

    let needs = income * (needsPercent / 100);
    let wants = income * (wantsPercent / 100);
    let savings = income * (savingsPercent / 100);

  document.getElementById("Need").innerText = `Need (${needsPercent}%): #${needs.toLocaleString()}`;
  document.getElementById("Want").innerText = `Want (${wantsPercent}%): #${wants.toLocaleString()}`;
  document.getElementById("Savings").innerText = `Savings (${savingsPercent}%): #${savings.toLocaleString()}`;
  
  let circle = document.getElementById("circle");
    circle.style.background = `conic-gradient(
        red 0% ${needsPercent}%,
        blue ${needsPercent}% ${needsPercent + wantsPercent}%,
        green ${needsPercent + wantsPercent}% 100%
    )`;

    placeLabel("needLabel", 0, needsPercent);
    placeLabel("wantLabel", needsPercent, needsPercent + wantsPercent);
    placeLabel("savingsLabel", needsPercent + wantsPercent, 100);
}

function placeLabel(id, startPercent, endPercent) {
    let circle = document.getElementById("circle");
    let label = document.getElementById(id);

    let radius = circle.offsetWidth / 2;
    let center = radius;

    let middlePercent = (startPercent + endPercent) / 2 / 100;
    let angle = middlePercent * 2 * Math.PI;

    let r = radius * 0.65;
    let x = center + r * Math.cos(angle - Math.PI / 2);
    let y = center + r * Math.sin(angle - Math.PI / 2);

    label.style.left = x + "px";
    label.style.top = y + "px";
}
