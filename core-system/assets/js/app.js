document.addEventListener("DOMContentLoaded", () => {

    /* =========================
       LOGIN SYSTEM
    ========================== */
    const loginForm = document.getElementById("loginForm");

    if (loginForm) {
        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const role = document.getElementById("role")?.value;
            const username = document.getElementById("username")?.value;
            const password = document.getElementById("password")?.value;
            const error = document.getElementById("loginError");

            if (!error) return;

            // reset error style every submit
            error.style.color = "#ef4444";

            const cleanUser = (username || "").trim().toLowerCase();
            const cleanPass = (password || "").trim();

            const accounts = {
                admin:    { username: "admin",    password: "Admin@123" },
                manager:  { username: "manager",  password: "Manager@123" },
                engineer: { username: "engineer", password: "Engineer@123" },
                finance:  { username: "finance",  password: "Finance@123" }
            };

            if (!role || !cleanUser || !cleanPass) {
                error.textContent = "Please fill in all fields.";
                return;
            }

            const account = accounts[role];

            if (!account || cleanUser !== account.username || cleanPass !== account.password) {
                error.textContent = "Invalid credentials.";
                return;
            }

            localStorage.setItem("core_user", JSON.stringify({
                role,
                username: cleanUser
            }));

            error.style.color = "#22c55e";
            error.textContent = "Login successful... redirecting";

            setTimeout(() => {
                window.location.href = "dashboard.html";
            }, 800);
        });
    }

    /* =========================
       DASHBOARD CHECK
    ========================== */
    if (document.body.classList.contains("dashboard-body")) {
        const user = localStorage.getItem("core_user");

        if (!user) {
            window.location.href = "login.html";
            return;
        }

        initDashboard();
    }
});


/* =========================
   DASHBOARD FUNCTIONS
========================= */
function initDashboard() {

    /* CLOCK */
    const clockEl = document.getElementById("clock");
    if (clockEl) {
        setInterval(() => {
            clockEl.textContent = new Date().toLocaleTimeString();
        }, 1000);
    }

    /* WEATHER */
    const weatherEl = document.getElementById("weather");
    if (weatherEl) {
        weatherEl.textContent = "29°C | Partly Cloudy";
    }

    /* SAFETY CHECK */
    if (typeof Chart === "undefined") {
        console.error("Chart.js not loaded");
        return;
    }

    Chart.defaults.color = "#94a3b8";

    /* DESTROY OLD CHARTS (prevents stacking bugs) */
    Object.values(Chart.instances || {}).forEach(chart => chart.destroy?.());

    /* =========================
       PROGRESS CHART
    ========================== */
    const progress = document.getElementById("progressChart");
    if (progress) {
        const ctx = progress.getContext("2d");

        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, "#38bdf8");
        gradient.addColorStop(1, "#0ea5e9");

        new Chart(ctx, {
            type: "bar",
            data: {
                labels: ["P1", "P2", "P3", "P4"],
                datasets: [{
                    data: [70, 45, 60, 90],
                    backgroundColor: gradient,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: {
                    x: { grid: { display: false } },
                    y: { grid: { color: "rgba(255,255,255,0.05)" } }
                }
            }
        });
    }

    /* =========================
       COST CHART
    ========================== */
    const cost = document.getElementById("costChart");
    if (cost) {
        new Chart(cost, {
            type: "doughnut",
            data: {
                labels: ["Materials", "Labor", "Equipment"],
                datasets: [{
                    data: [40, 30, 30],
                    backgroundColor: ["#38bdf8", "#f59e0b", "#ef4444"],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: "70%",
                plugins: {
                    legend: { position: "top" }
                }
            }
        });
    }

    /* =========================
       FORECAST CHART
    ========================== */
    const forecast = document.getElementById("forecastChart");
    if (forecast) {
        const ctx = forecast.getContext("2d");

        const gradient = ctx.createLinearGradient(0, 0, 0, 300);
        gradient.addColorStop(0, "rgba(56,189,248,0.4)");
        gradient.addColorStop(1, "rgba(56,189,248,0)");

        new Chart(ctx, {
            type: "line",
            data: {
                labels: ["W1", "W2", "W3", "W4"],
                datasets: [{
                    data: [500, 800, 1200, 1600],
                    borderColor: "#38bdf8",
                    backgroundColor: gradient,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } }
            }
        });
    }
}


/* =========================
   LOGOUT
========================= */
function logout() {
    localStorage.removeItem("core_user");
    window.location.href = "login.html";
}

/* =========================
   PARTICLES SYSTEM
========================= */
const canvas = document.getElementById("particles");

if (canvas) {
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    let particles = [];

    for (let i = 0; i < 60; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            r: Math.random() * 2 + 1,
            dx: (Math.random() - 0.5) * 0.5,
            dy: (Math.random() - 0.5) * 0.5
        });
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p => {
            p.x += p.dx;
            p.y += p.dy;

            if (p.x < 0 || p.x > canvas.width) p.dx *= -1;
            if (p.y < 0 || p.y > canvas.height) p.dy *= -1;

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(255,255,255,0.3)";
            ctx.fill();
        });

        requestAnimationFrame(animate);
    }

    animate();
}