const symbols = ["❄", "•"];

function createFlake() {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.setAttribute("aria-hidden", "true");
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = 10 + Math.random() * 16;
    const duration = 5 + Math.random() * 6;

    flake.style.left = `${Math.random() * 100}vw`;
    flake.style.fontSize = `${size}px`;
    flake.style.opacity = `${0.4 + Math.random() * 0.6}`;
    flake.style.animationDuration = `${duration}s`;

    document.body.appendChild(flake);
    setTimeout(() => flake.remove(), duration * 1000);
}

setInterval(createFlake, 180);