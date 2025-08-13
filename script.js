// Ambil canvas
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

// Sesuaikan ukuran canvas
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Array untuk kembang api & partikel
let fireworks = [];
let particles = [];

// Fungsi partikel
class Particle {
    constructor(x, y, color, speedX, speedY) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speedX = speedX;
        this.speedY = speedY;
        this.alpha = 1;
    }

    update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.alpha -= 0.01;
    }

    draw() {
        ctx.globalAlpha = this.alpha;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

// Fungsi membuat kembang api
function createFirework(x, y) {
    const colors = ["#ff4d6d", "#ffd700", "#4dd2ff", "#ffffff"];
    for (let i = 0; i < 50; i++) {
        let angle = (Math.PI * 2) / 50 * i;
        let speed = Math.random() * 4 + 1;
        particles.push(
            new Particle(
                x, y,
                colors[Math.floor(Math.random() * colors.length)],
                Math.cos(angle) * speed,
                Math.sin(angle) * speed
            )
        );
    }
}

// Efek balon 🎈
class Balloon {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = canvas.height + 100;
        this.size = Math.random() * 30 + 20;
        this.color = `hsl(${Math.random() * 360}, 80%, 60%)`;
        this.speed = Math.random() * 1 + 0.5;
    }

    update() {
        this.y -= this.speed;
        if (this.y + this.size < 0) {
            this.y = canvas.height + 100;
            this.x = Math.random() * canvas.width;
        }
    }

    draw() {
        ctx.beginPath();
        ctx.ellipse(this.x, this.y, this.size * 0.7, this.size, 0, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
    }
}

let balloons = [];
for (let i = 0; i < 10; i++) {
    balloons.push(new Balloon());
}

// Animasi
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Update partikel kembang api
    particles.forEach((p, index) => {
        p.update();
        p.draw();
        if (p.alpha <= 0) {
            particles.splice(index, 1);
        }
    });

    // Update balon
    balloons.forEach(b => {
        b.update();
        b.draw();
    });

    requestAnimationFrame(animate);
}
animate();

// Bikin kembang api otomatis setiap 1 detik
setInterval(() => {
    createFirework(
        Math.random() * canvas.width,
        Math.random() * canvas.height / 2
    );
}, 1000);

// Resize saat layar berubah
window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});
