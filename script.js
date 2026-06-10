const quotes = [
    "Build small things so well that bigger things start trusting you.",
    "Every model begins as a question written clearly enough to test.",
    "Consistency is the quiet superpower behind every strong engineer.",
    "Learn the math, write the code, explain the result.",
    "A good AI engineer respects both data and the person using it.",
    "Debugging is just curiosity with a stopwatch.",
    "Ship the prototype, study the feedback, sharpen the system."
];

const tilFacts = [
    "Transformers use attention to decide which words or tokens matter most for context.",
    "A confusion matrix shows where a classifier is correct and where it gets mixed up.",
    "Overfitting happens when a model memorizes training data instead of learning patterns.",
    "Feature scaling can help many ML algorithms learn faster and behave more predictably.",
    "Prompt engineering is clearer when you define role, task, context, constraints, and output.",
    "Embeddings turn text into numbers that preserve meaning for search and recommendation.",
    "Human feedback is often used to make AI systems more useful and aligned with expectations."
];

const chatAnswers = [
    {
        keys: ["skill", "python", "java", "sql"],
        text: "Devidas is building strength in Python, Java, SQL, and ML fundamentals, with a focus on practical student projects."
    },
    {
        keys: ["project", "grading", "dashboard"],
        text: "The grading system idea turns marks into useful signals: averages, pass rate, weak topics, and student progress."
    },
    {
        keys: ["chatbot", "ai"],
        text: "The chatbot demo is rule-based here, but it shows the interface thinking needed before connecting a real model."
    },
    {
        keys: ["contact", "email", "linkedin", "github"],
        text: "Use the contact buttons below. Replace the placeholder links with Devidas's real profiles when ready."
    }
];

function dayIndex(length) {
    const start = new Date(new Date().getFullYear(), 0, 0);
    const diff = new Date() - start;
    return Math.floor(diff / 86400000) % length;
}

function initClock() {
    const clock = document.getElementById("clock");
    const tick = () => {
        clock.textContent = new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit"
        });
    };
    tick();
    setInterval(tick, 1000);
}

function initDailyText() {
    document.getElementById("quote").textContent = quotes[dayIndex(quotes.length)];
    document.getElementById("til").textContent = tilFacts[dayIndex(tilFacts.length)];
}

function initTimeline() {
    document.querySelectorAll(".timeline-card").forEach((card) => {
        card.addEventListener("click", () => {
            document.querySelectorAll(".timeline-card").forEach((item) => {
                if (item !== card) item.classList.remove("is-open");
            });
            card.classList.toggle("is-open");
        });
    });
}

function initSentimentDemo() {
    const input = document.getElementById("sentiment-input");
    const output = document.getElementById("sentiment-output");
    const button = document.getElementById("sentiment-run");
    const positive = ["great", "love", "win", "smart", "good", "excellent", "happy", "fast", "clear", "useful"];
    const negative = ["bad", "slow", "hate", "fail", "confusing", "sad", "weak", "error", "hard"];

    button.addEventListener("click", () => {
        const text = input.value.toLowerCase();
        const pos = positive.filter((word) => text.includes(word)).length;
        const neg = negative.filter((word) => text.includes(word)).length;
        const score = pos - neg;
        const label = score > 0 ? "Positive" : score < 0 ? "Needs review" : "Neutral";
        const confidence = Math.min(96, 55 + Math.abs(score) * 18);

        output.innerHTML = `<strong>${label}</strong><br>Confidence: ${confidence}%<br>Signal: ${pos} positive token(s), ${neg} review token(s).`;
    });
}

function animateNumber(element, value, suffix = "") {
    const start = parseInt(element.textContent, 10) || 0;
    const range = value - start;
    const duration = 550;
    const startTime = performance.now();

    function frame(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = `${Math.round(start + range * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
}

function initGradeSimulator() {
    document.getElementById("simulate-grades").addEventListener("click", () => {
        animateNumber(document.getElementById("avg-grade"), 76 + Math.floor(Math.random() * 18), "%");
        animateNumber(document.getElementById("student-count"), 105 + Math.floor(Math.random() * 65));
        animateNumber(document.getElementById("pass-rate"), 84 + Math.floor(Math.random() * 13), "%");
    });
}

function initChatbot() {
    const log = document.getElementById("chat-log");
    const input = document.getElementById("chat-input");
    const send = document.getElementById("chat-send");

    function addBubble(text, type = "bot") {
        const bubble = document.createElement("div");
        bubble.className = `bubble ${type}`;
        bubble.textContent = text;
        log.appendChild(bubble);
        log.scrollTop = log.scrollHeight;
    }

    function reply() {
        const message = input.value.trim();
        if (!message) return;
        addBubble(message, "user");
        input.value = "";

        const lower = message.toLowerCase();
        const match = chatAnswers.find((answer) => answer.keys.some((key) => lower.includes(key)));
        setTimeout(() => addBubble(match ? match.text : "I am a small portfolio bot. Ask me about skills, projects, AI, or contact details."), 260);
    }

    addBubble("Lab assistant online. Ask about Devidas's skills, projects, or AI journey.");
    send.addEventListener("click", reply);
    input.addEventListener("keydown", (event) => {
        if (event.key === "Enter") reply();
    });
}

function initCharts() {
    const readout = document.getElementById("chart-readout");
    document.querySelectorAll(".viz button").forEach((bar) => {
        bar.addEventListener("mouseenter", () => {
            readout.textContent = bar.dataset.tip;
        });
        bar.addEventListener("focus", () => {
            readout.textContent = bar.dataset.tip;
        });
    });
}

function initQr() {
    const box = document.getElementById("qrcode");
    const resumeUrl = new URL("resume.html", window.location.href).href;

    if (window.QRCode) {
        new QRCode(box, {
            text: resumeUrl,
            width: 168,
            height: 168,
            colorDark: "#0f9f9a",
            colorLight: "#ffffff",
            correctLevel: QRCode.CorrectLevel.H
        });
        return;
    }

    const fallback = document.createElement("div");
    fallback.className = "qr-fallback";
    for (let i = 0; i < 81; i += 1) {
        const cell = document.createElement("i");
        if ((i * 7 + i.toString(2).length) % 3 !== 0) fallback.appendChild(cell);
        else fallback.appendChild(document.createElement("span"));
    }
    box.appendChild(fallback);
}

function initShareButtons() {
    const title = "Devidas Kulkarni | Student AI Portfolio";
    const text = "Check out my portfolio: Devidas Kulkarni, Third Year Diploma Student and aspiring AI Engineer.";
    const url = window.location.href;
    const encodedText = encodeURIComponent(`${text} ${url}`);
    const encodedUrl = encodeURIComponent(url);

    document.getElementById("whatsapp-share").addEventListener("click", () => {
        window.open(`https://wa.me/?text=${encodedText}`, "_blank", "noopener,noreferrer");
    });

    document.getElementById("linkedin-share").addEventListener("click", async () => {
        if (navigator.share) {
            try {
                await navigator.share({ title, text, url });
                return;
            } catch (error) {
                if (error.name === "AbortError") return;
            }
        }
        window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`, "_blank", "noopener,noreferrer");
    });
}

function initNeuralBackground() {
    const canvas = document.getElementById("neural-bg");
    const ctx = canvas.getContext("2d");
    const nodes = [];
    const nodeCount = 72;

    function resize() {
        canvas.width = window.innerWidth * devicePixelRatio;
        canvas.height = window.innerHeight * devicePixelRatio;
        ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    }

    function seed() {
        nodes.length = 0;
        for (let i = 0; i < nodeCount; i += 1) {
            nodes.push({
                x: Math.random() * window.innerWidth,
                y: Math.random() * window.innerHeight,
                vx: (Math.random() - 0.5) * 0.42,
                vy: (Math.random() - 0.5) * 0.42,
                fire: Math.random()
            });
        }
    }

    function draw() {
        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        nodes.forEach((node, index) => {
            node.x += node.vx;
            node.y += node.vy;
            node.fire += 0.025;

            if (node.x < 0 || node.x > window.innerWidth) node.vx *= -1;
            if (node.y < 0 || node.y > window.innerHeight) node.vy *= -1;

            for (let j = index + 1; j < nodes.length; j += 1) {
                const other = nodes[j];
                const dx = node.x - other.x;
                const dy = node.y - other.y;
                const distance = Math.hypot(dx, dy);
                if (distance < 155) {
                    const pulse = (Math.sin(node.fire + j) + 1) / 2;
                    ctx.strokeStyle = `rgba(${45 + pulse * 20}, ${105 + pulse * 55}, ${180 + pulse * 35}, ${0.13 * (1 - distance / 155)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(node.x, node.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.stroke();
                }
            }

            const glow = (Math.sin(node.fire * 2) + 1) / 2;
            ctx.fillStyle = glow > 0.82 ? "rgba(15, 159, 154, 0.74)" : "rgba(47, 111, 221, 0.45)";
            ctx.shadowColor = glow > 0.82 ? "#0f9f9a" : "#2f6fdd";
            ctx.shadowBlur = 8;
            ctx.beginPath();
            ctx.arc(node.x, node.y, 2.2 + glow * 1.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.shadowBlur = 0;
        });

        requestAnimationFrame(draw);
    }

    resize();
    seed();
    draw();
    window.addEventListener("resize", () => {
        resize();
        seed();
    });
}

document.addEventListener("DOMContentLoaded", () => {
    initNeuralBackground();
    initClock();
    initDailyText();
    initTimeline();
    initSentimentDemo();
    initGradeSimulator();
    initChatbot();
    initCharts();
    initQr();
});
