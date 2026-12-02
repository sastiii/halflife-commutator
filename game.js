const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameRunning = false;

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#111c32";
    ctx.fillRect(0, 0, 900, 500);

    // Cyclotron ring
    ctx.beginPath();
    ctx.arc(450, 250, 150, 0, Math.PI * 2);
    ctx.strokeStyle = "#00e5ff";
    ctx.lineWidth = 8;
    ctx.stroke();

    // Inner ring
    ctx.beginPath();
    ctx.arc(450, 250, 90, 0, Math.PI * 2);
    ctx.strokeStyle = "#5479a8";
    ctx.lineWidth = 4;
    ctx.stroke();

    // Center core
    ctx.beginPath();
    ctx.arc(450, 250, 25, 0, Math.PI * 2);
    ctx.fillStyle = "#00e5ff";
    ctx.fill();

    // Game text
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("COMMUTATOR SYSTEM", 450, 460);
}

drawGame();

document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        gameRunning = !gameRunning;

        document.getElementById("game-status").textContent =
            gameRunning ? "System Activated!" : "System Paused";
    }
});
// Phase 1 - Game controls completed
// Phase 2 - Game controls completed
// Phase 3 - Game mechanics development
// Phase 3 - Game mechanics completed