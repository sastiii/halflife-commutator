const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let gameRunning = false;
let angle = 0;
let pulse = 0;
let energy = 100;
let shield = 100;
let shieldBouns = 0;
let combo = 0;
let totalHits = 0;
let bestCombo = 0;
let accuracy = 0;
let totalMisses = 0;
let score = 0;
let targetHits = 0;
let targetX =700;
let target2Speed = 3;
let targetspeed = 2;
let targetHit = false;
let gameOver = false;
let levelComplete = false;
let currentLevel = 1;
let particles = [];

for (let i = 0; i < 30; i++) {
    particles.push({
        x: Math.random() * 900,
        y: Math.random() * 500,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 1 + 0.5
    });
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Background
    ctx.fillStyle = "#111c32";
    ctx.fillRect(0, 0, 900, 500);

    // Background grid
    ctx.strokeStyle = "#1c3150";
    ctx.lineWidth = 1;

    for (let x = 0; x < 900; x += 50) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 500);
        ctx.stroke();
    }

    for (let y = 0; y < 500; y += 50) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(900, y);
        ctx.stroke();
    }

    // Outer cyclotron ring
    ctx.beginPath();
    ctx.arc(450, 240, 150, 0, Math.PI * 2);
    ctx.strokeStyle = "#00e5ff";
    ctx.lineWidth = 8;
    ctx.stroke();

    // Rotating brush contacts
    ctx.save();
    ctx.translate(450, 240);
    ctx.rotate(angle);

    for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);

        ctx.fillStyle = "#ffbd45";
        ctx.fillRect(-12, -165, 24, 30);
    }

    ctx.restore();

    // Inner ring
    ctx.beginPath();
    ctx.arc(450, 240, 90, 0, Math.PI * 2);
    ctx.strokeStyle = "#5479a8";
    ctx.lineWidth = 5;
    ctx.stroke();

    // Energy core
    ctx.beginPath();
    pulse += 0.05;

    let glow = 15 + Math.sin(pulse) * 10;

    ctx.beginPath();
    ctx.arc(450, 240, 25, 0, Math.PI * 2);
    ctx.fillStyle = "#00e5ff";
    ctx.shadowBlur = glow;
    ctx.shadowColor = "#00e5ff";
    ctx.fill();
    ctx.shadowBlur = 0;


    // Energy particles
    particles.forEach(function(p) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);

        ctx.fillStyle = "#00e5ff";
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00e5ff";
        ctx.fill();

        ctx.shadowBlur = 0;

        if (gameRunning) {
            p.y -= p.speed;

            if (p.y < 0) {
                p.y = 500;
                p.x = Math.random() * 900;
            }
        }
    });

    // Level Display
    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.textAlign = "right";
    ctx.fillText("LEVEL " + currentLevel, 870, 35);

    // Energy Meter
    ctx.fillStyle = "#263b55";
    ctx.fillRect(30, 30, 180, 18);

    ctx.fillStyle = "#00e5ff";
    ctx.fillRect(30, 30, 180 * (energy / 100), 18);

    ctx.strokeStyle = "white";
    ctx.strokeRect(30, 30, 180, 18);

    ctx.fillStyle = "white";
    ctx.font = "14px Arial";
    ctx.textAlign = "left";
    ctx.fillText("ENERGY", 30, 22);

    // Score Display
    ctx.fillStyle = "white";
    ctx.font = "18px Arial";
    ctx.textAlign = "left";
    ctx.fillText("SCORE: " + score, 30, 80);
    ctx.fillStyle = "#ffbd45";
    ctx.font = "16px Arial";
    ctx.fillText("TARGET HITS: " + targetHits, 450, 260);
    ctx.fillText("COMBO: " + combo, 100, 65);
    

    // Target Object
    ctx.beginPath();
    ctx.arc(targetX, 240, 18, 0, Math.PI * 2);
    ctx.fillStyle = targetHit ? "#00ff88" : "#ff4d6d";
    ctx.shadowBlur = 15;
    ctx.shadowColor = "#ff4d6d";
    ctx.fill();
    ctx.shadowBlur = 0;
    
    // Target Hit Detection
    if (gameRunning && !targetHit && targetX >= 690 && targetX <= 710) {
    combo++;
    if (combo > bestCombo) {
    bestCombo = combo;
 }
        totalHits++;
        targetHits++;
        score += combo * 10;
    if (score >= 50) {
    levelComplete = true;
    gameRunning = false;

    document.getElementById("game-status").textContent =
        "Level 1 Completed!";
    }    
        targetHit = true;
    }

    if (targetX < 550 || targetX > 850) {
        targetHit = false;
        totalMisses++;
        combo = 0;
        
    }

    // Target Detection
    if (targetX <= 550 || targetX >= 850) {
        score += 10;
    }

    // Hit Message
    if (targetHit) {
        ctx.fillStyle = "#00ff88";
        ctx.font = "22px Arial";
        ctx.textAlign = "center";
        ctx.fillText("TARGET HIT!", 700, 190);
    }

    // Game Over Message
    if (energy <= 0) {
        ctx.fillStyle = "#ff4d6d";
        ctx.font = "32px Arial";
        ctx.textAlign = "center";
        ctx.fillText("GAME OVER", 450, 300);
    }

    // Level Objective
    ctx.fillStyle = "#00e5ff";
    ctx.font = "15px Arial";
    ctx.textAlign = "right";
    ctx.fillText("Objective: Hit the Target", 870, 60);

    // Level Complete Message
    if (levelComplete) {
        ctx.fillStyle = "#00ff88";
        ctx.font = "32px Arial";
        ctx.textAlign = "center";
        ctx.fillText(
    currentLevel === 5 ? "GAME COMPLETED!" : "LEVEL " + currentLevel + " COMPLETED!",
    450,
    350
 );
    }

    // Labels
    ctx.fillStyle = "white";
    ctx.font = "20px Arial";
    ctx.textAlign = "center";
    ctx.fillText("COMMUTATOR SYSTEM", 450, 455);

    ctx.font = "15px Arial";
    ctx.fillStyle = "#ffbd45";
    ctx.fillText("ROTATING CONTACTS", 450, 55);
    ctx.fillStyle = "#00e5ff";
    ctx.font = "16px Arial";
    ctx.fillText("BEST COMBO: " + bestCombo, 450, 85);
   accuracy = totalHits + totalMisses > 0
    ? Math.round((totalHits / (totalHits + totalMisses)) * 100)
    : 0;
    ctx.fillText("TOTAL MISSES: " + totalMisses, 450, 135);

    ctx.fillText("ACCURACY: " + accuracy + "%", 450, 110);
    ctx.fillStyle = "#ffbd45";
        ctx.font = "16px Arial";
        ctx.fillText("PERFORMANCE: " + (accuracy >= 80 ? "EXCELLENT" : accuracy >= 50 ? "GOOD" : "NEED PRACTICE"), 450, 160);
    ctx.fillStyle = "white";
    ctx.font = "16px Arial";
    ctx.fillText("LEVEL PROGRESS: " + currentLevel + " / 5", 450, 185);
    ctx.fillStyle = shield <= 20 ? "#ff4d6d" : "#00e5ff";
    ctx.font = "16px Arial";
    ctx.fillText("SHIELD: " + shield + "%", 450, 210);
    ctx.fillStyle = "white";
    ctx.font = "15px Arial";
    ctx.fillText("SHIELD BONUS: " + shieldBouns, 450, 235);
    
    // Animation
    if (gameRunning) {
    angle += 0.01;
    score += 1;
    targetX += targetspeed;
    targetX += target2Speed;

if (targetX > 850 || targetX < 550) {
    target2Speed *= -1;
}

     if (targetX > 850 || targetX < 550) {
    target2Speed *= -1;
  }
    energy -= 0.05;
    if (shield > 0) {
    shield -= 0.2;
}

if (shield > 0) {
    shield -= 0.2;
}

if (shield < 0) {
    shield = 0;
}

if (shield <= 0) {
    document.getElementById("game-status").textContent =
        "SHIELD DEPLETED!";
}
else if (shield <= 20) {
    document.getElementById("game-status").textContent =
        "WARNING! SHIELD LOW!";
}
    
 if (energy <= 0) {
        energy = 0;
        gameOver = true;
        gameRunning = false;
        document.getElementById("game-status").textContent =
            "Energy Depleted!";
    }
  }
    else {
    energy += 0.1;
    shield += 0.1;
    if (shield < 100) {
    shieldBouns = Math.min( shieldBouns + 1, 100);
}

    if (shield > 100) {
        shield = 100;
    }

    if (energy > 100) {
        energy = 100;
    }
}

    requestAnimationFrame(drawGame);
  }

    // Keyboard control
    document.addEventListener("keydown", function(event) {
    if (event.code === "Space") {
        if (levelComplete) {
    if (currentLevel < 5) {
        currentLevel++;
        levelComplete = false;
        score = 0;
        energy = 100;
        targetHit = false;
        targetX = 700;
        targetX =600;
        target2Speed = 3;
        target2Speed = 2 + (currentLevel - 1) * 0.5;

        document.getElementById("game-status").textContent =
            "Level " + currentLevel + " Started!";

        gameRunning = true;
    } else {
        document.getElementById("game-status").textContent =
            "Congratulations! Game Completed!";
    }

    return;
 }

        if (gameOver) {
    energy = 100;
    score = 0;
    targetX = 700;
    targetspeed = 2;
    targetHit = false;
    gameOver = false;
    gameRunning = false;

    document.getElementById("game-status").textContent =
        "System Paused";
    return;
 }
        event.preventDefault();

        gameRunning = !gameRunning;

        document.getElementById("game-status").textContent =
            gameRunning ? "System Activated!" : "System Paused";
            if (gameRunning) {
    requestAnimationFrame(drawGame);
 }
    }
});
 drawGame()