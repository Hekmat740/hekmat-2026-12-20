
/* =====================================================
   HEKMATULLAH ROZI — CYBER & TIMURID EXPERIENCE
   JavaScript
===================================================== */

"use strict";

/* ---------- HELPERS ---------- */

const $ = (selector, parent = document) =>
    parent.querySelector(selector);

const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];

const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


/* ---------- LOADER ---------- */

function initLoader() {
    const loader = $("#loader");
    const percent = $("#loader-percent");

    if (!loader) return;

    let value = 0;

    const timer = setInterval(() => {
        value += Math.floor(Math.random() * 8) + 2;

        if (value >= 100) {
            value = 100;
            clearInterval(timer);

            setTimeout(() => {
                loader.classList.add("loaded");
            }, 400);
        }

        if (percent) {
            percent.textContent = value + "%";
        }
    }, 70);
}


/* ---------- NAVIGATION ---------- */

function initNavigation() {
    const menu = $("#menu-toggle");
    const nav = $("#nav-links");

    if (menu && nav) {
        menu.addEventListener("click", () => {
            menu.classList.toggle("active");
            nav.classList.toggle("active");
        });
    }

    $$(".nav-link").forEach(link => {
        link.addEventListener("click", () => {
            nav?.classList.remove("active");
            menu?.classList.remove("active");
        });
    });

    // Highlight active section
    const sections = $$("section[id]");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    $$(".nav-link").forEach(link => {
                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );
                    });
                }
            });
        }, { threshold: 0.35 });

        sections.forEach(section => observer.observe(section));
    }
}


/* ---------- THEME ---------- */

function initTheme() {
    const button = $("#theme-toggle");

    if (!button) return;

    button.addEventListener("click", () => {
        document.body.classList.toggle("light-theme");

        const light = document.body.classList.contains("light-theme");

        button.setAttribute(
            "aria-label",
            light ? "Dark mode" : "Light mode"
        );
    });
}


/* ---------- SCROLL EFFECTS ---------- */

function initScrollEffects() {
    const progress = $("#scroll-progress");
    const backTop = $("#back-to-top-button");

    window.addEventListener("scroll", () => {
        const maxScroll =
            document.documentElement.scrollHeight - innerHeight;

        const percentage = maxScroll > 0
            ? (scrollY / maxScroll) * 100
            : 0;

        if (progress) {
            progress.style.width = percentage + "%";
        }

        backTop?.classList.toggle("show", scrollY > 500);
    }, { passive: true });

    backTop?.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


/* ---------- REVEAL ANIMATIONS ---------- */

function initReveal() {
    const elements = $$(".reveal");

    if (reduceMotion || !("IntersectionObserver" in window)) {
        elements.forEach(el => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    elements.forEach(el => observer.observe(el));
}


/* ---------- TYPING EFFECT ---------- */

function initTyping() {
    const element = $("#typing-text");
    if (!element) return;

    const words = [
        "Cybersecurity Enthusiast",
        "Linux Explorer",
        "Python Developer",
        "Network Learner",
        "Bug Bounty Researcher",
        "Web Security Student"
    ];

    if (reduceMotion) {
        element.textContent = words[0];
        return;
    }

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function type() {
        const word = words[wordIndex];

        element.textContent = deleting
            ? word.substring(0, charIndex--)
            : word.substring(0, charIndex++);

        let delay = deleting ? 45 : 90;

        if (!deleting && charIndex > word.length) {
            deleting = true;
            delay = 1400;
        }

        if (deleting && charIndex < 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;
            delay = 400;
        }

        setTimeout(type, delay);
    }

    type();
}


/* ---------- KALI TERMINAL ---------- */

function initTerminal() {
    const terminal = $("#terminal-dynamic");
    if (!terminal) return;

    const commands = [
        {
            command: "whoami",
            output: "hekmatullah-rozi"
        },
        {
            command: "uname -a",
            output: "Kali GNU/Linux | Security Research Environment"
        },
        {
            command: "ip addr",
            output: "Network interfaces detected."
        },
        {
            command: "python3 --version",
            output: "Python 3.x"
        },
        {
            command: "nmap --version",
            output: "Nmap - Network Exploration Tool"
        },
        {
            command: "ls",
            output: "tools  projects  scripts  security"
        },
        {
            command: "echo 'Keep Learning'",
            output: "Keep Learning. Keep Building."
        }
    ];

    let index = 0;

    async function writeLine(text, className = "") {
        const line = document.createElement("div");
        line.className = "terminal-line " + className;
        terminal.appendChild(line);

        for (const char of text) {
            line.textContent += char;

            if (!reduceMotion) {
                await new Promise(resolve =>
                    setTimeout(resolve, 22)
                );
            }
        }
    }

    async function runTerminal() {
        terminal.innerHTML = "";

        const item = commands[index];

        await writeLine(
            "┌──(hekmat㉿kali)-[~]",
            "terminal-green-text"
        );

        await writeLine(
            "└─$ " + item.command,
            "terminal-command"
        );

        await writeLine(
            item.output,
            "terminal-output"
        );

        index = (index + 1) % commands.length;

        setTimeout(runTerminal, 1800);
    }

    runTerminal();
}


/* ---------- PARTICLE NETWORK ---------- */

function initParticles() {
    const canvas = $("#particles-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let particles = [];
    let mouse = { x: -1000, y: -1000 };

    function resize() {
        const ratio = Math.min(devicePixelRatio || 1, 2);

        canvas.width = innerWidth * ratio;
        canvas.height = innerHeight * ratio;

        canvas.style.width = innerWidth + "px";
        canvas.style.height = innerHeight + "px";

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        particles = Array.from({
            length: Math.min(
                Math.floor(innerWidth / 12),
                100
            )
        }, () => ({
            x: Math.random() * innerWidth,
            y: Math.random() * innerHeight,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            size: Math.random() * 2 + 1
        }));
    }

    window.addEventListener("resize", resize);

    window.addEventListener("mousemove", event => {
        mouse.x = event.clientX;
        mouse.y = event.clientY;
    });

    function animate() {
        ctx.clearRect(0, 0, innerWidth, innerHeight);

        particles.forEach((p, i) => {
            p.x += p.vx;
            p.y += p.vy;

            if (p.x < 0 || p.x > innerWidth) p.vx *= -1;
            if (p.y < 0 || p.y > innerHeight) p.vy *= -1;

            const dx = p.x - mouse.x;
            const dy = p.y - mouse.y;
            const distance = Math.hypot(dx, dy);

            if (distance < 130) {
                p.x += dx / distance * 0.4;
                p.y += dy / distance * 0.4;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = "#00bfff";
            ctx.fill();

            for (let j = i + 1; j < particles.length; j++) {
                const other = particles[j];
                const d = Math.hypot(
                    p.x - other.x,
                    p.y - other.y
                );

                if (d < 115) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(other.x, other.y);
                    ctx.strokeStyle =
                        `rgba(0,160,255,${1 - d / 115})`;
                    ctx.lineWidth = 0.6;
                    ctx.stroke();
                }
            }
        });

        if (!reduceMotion) {
            requestAnimationFrame(animate);
        }
    }

    resize();
    animate();
}


/* ---------- MOUSE PARALLAX ---------- */

function initMouseParallax() {
    const elements = $$(".parallax");

    if (reduceMotion) return;

    window.addEventListener("mousemove", event => {
        const x = (event.clientX / innerWidth - 0.5);
        const y = (event.clientY / innerHeight - 0.5);

        elements.forEach((element, index) => {
            const strength =
                Number(element.dataset.depth) || (index + 1) * 5;

            element.style.transform =
                `translate3d(${x * strength}px, ${y * strength}px, 0)`;
        });
    });
}


/* ---------- TIMURID HORSE INTERACTION ---------- */

function initTimuridScene() {
    const scene = $("#timurid-scene");
    if (!scene) return;

    const horses = $$(".timurid-horse", scene);
    const flags = $$(".timurid-flag", scene);

    if (reduceMotion) return;

    let mouseX = 0;

    scene.addEventListener("mousemove", event => {
        const rect = scene.getBoundingClientRect();

        mouseX = (event.clientX - rect.left) / rect.width - 0.5;

        scene.style.setProperty(
            "--mouse-x",
            mouseX.toFixed(3)
        );

        horses.forEach((horse, index) => {
            const direction = index % 2 === 0 ? 1 : -1;

            horse.style.setProperty(
                "--horse-tilt",
                `${mouseX * 8 * direction}deg`
            );
        });
    });

    scene.addEventListener("mouseleave", () => {
        scene.style.setProperty("--mouse-x", "0");

        horses.forEach(horse => {
            horse.style.setProperty("--horse-tilt", "0deg");
        });
    });

    // Interactive charge effect
    scene.addEventListener("click", () => {
        scene.classList.remove("horse-charge");

        void scene.offsetWidth;

        scene.classList.add("horse-charge");

        setTimeout(() => {
            scene.classList.remove("horse-charge");
        }, 1200);
    });

    flags.forEach(flag => {
        flag.style.transformOrigin = "left center";
    });
}


/* ---------- AVATAR INTERACTION ---------- */

function initAvatar() {
    const avatar = $("#timurid-avatar");
    if (!avatar) return;

    avatar.addEventListener("mousemove", event => {
        const rect = avatar.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        avatar.style.setProperty(
            "--avatar-x",
            `${(x - 0.5) * 12}deg`
        );

        avatar.style.setProperty(
            "--avatar-y",
            `${(y - 0.5) * -10}deg`
        );
    });

    avatar.addEventListener("mouseleave", () => {
        avatar.style.setProperty("--avatar-x", "0deg");
        avatar.style.setProperty("--avatar-y", "0deg");
    });
}


/* ---------- KALI LOGO ---------- */

function initKaliLogo() {
    $$(".kali-dragon, .kali-logo-hero").forEach(logo => {
        logo.addEventListener("mouseenter", () => {
            logo.classList.add("kali-active");
        });

        logo.addEventListener("mouseleave", () => {
            logo.classList.remove("kali-active");
        });
    });
}


/* ---------- NETWORK COUNTERS ---------- */

function initCounters() {
    const counters = $$("[data-count]");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const element = entry.target;
            const target = Number(element.dataset.count);

            if (!Number.isFinite(target)) return;

            if (reduceMotion) {
                element.textContent = target;
                observer.unobserve(element);
                return;
            }

            const start = performance.now();
            const duration = 1600;

            function update(now) {
                const progress = Math.min(
                    (now - start) / duration,
                    1
                );

                const eased = 1 - Math.pow(1 - progress, 3);

                element.textContent = Math.floor(
                    target * eased
                );

                if (progress < 1) {
                    requestAnimationFrame(update);
                }
            }

            requestAnimationFrame(update);
            observer.unobserve(element);
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}


/* ---------- PROJECT FILTERS ---------- */

function initProjectFilters() {
    const buttons = $$(".filter-btn");
    const cards = $$(".project-card");

    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const filter = button.dataset.filter || "all";

            buttons.forEach(item =>
                item.classList.remove("active")
            );

            button.classList.add("active");

            cards.forEach(card => {
                const category = card.dataset.category || "";

                const visible =
                    filter === "all" ||
                    category.includes(filter);

                card.style.display = visible ? "" : "none";
            });
        });
    });
}


/* ---------- BUG BOUNTY TOOLS ---------- */

function initBugBountyTools() {
    const tools = $$(".tool-card");

    tools.forEach(tool => {
        tool.addEventListener("click", () => {
            const name = tool.dataset.tool;
            if (!name) return;

            const detail = $(`#tool-detail`);

            if (detail) {
                const descriptions = {
                    nmap:
                        "Nmap: ابزار بررسی شبکه و شناسایی سرویس‌ها. فقط روی سیستم‌هایی که اجازه تست آن‌ها را داری استفاده کن.",
                    burpsuite:
                        "Burp Suite: ابزار بررسی امنیت درخواست‌ها و پاسخ‌های وب.",
                    wireshark:
                        "Wireshark: ابزار تحلیل ترافیک شبکه.",
                    metasploit:
                        "Metasploit: چارچوب آزمایش امنیت و ارزیابی آسیب‌پذیری‌ها در محیط مجاز.",
                    sqlmap:
                        "SQLmap: ابزار تست SQL Injection در برنامه‌های مجاز.",
                    john:
                        "John the Ripper: ابزار ارزیابی قدرت رمز عبور.",
                    hydra:
                        "Hydra: ابزار تست امنیت احراز هویت در محیط آزمایش مجاز.",
                    nikto:
                        "Nikto: اسکنر بررسی مشکلات رایج سرورهای وب.",
                    gobuster:
                        "Gobuster: ابزار کشف مسیرها و منابع وب.",
                    aircrack:
                        "Aircrack-ng: مجموعه ابزار تحلیل امنیت شبکه‌های بی‌سیم."
                };

                detail.textContent =
                    descriptions[name] ||
                    "اطلاعات این ابزار در دسترس نیست.";

                detail.classList.add("open");
            }
        });
    });
}


/* ---------- CONTACT FORM ---------- */

function initContactForm() {
    const form = $("#contact-form");
    const status = $("#form-status");

    if (!form) return;

    form.addEventListener("submit", event => {
        event.preventDefault();

        const name = $("#contact-name")?.value.trim();
        const email = $("#contact-email")?.value.trim();
        const subject = $("#contact-subject")?.value.trim();
        const message = $("#contact-message")?.value.trim();

        if (!name || !email || !message) {
            if (status) {
                status.textContent =
                    "Please complete all required fields.";
            }
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            if (status) {
                status.textContent =
                    "Please enter a valid email address.";
            }
            return;
        }

        // Replace with your real email address
        const recipient = "hekmatullahrozi740@gmail.com";

        const body =
            `Name: ${name}\nEmail: ${email}\n\n${message}`;

        const mailto =
            `mailto:${recipient}?subject=${encodeURIComponent(subject || "Website message")}&body=${encodeURIComponent(body)}`;

        if (status) {
            status.textContent = "Opening your email application...";
        }

        window.location.href = mailto;
    });
}


/* ---------- CURRENT YEAR ---------- */

function initYear() {
    const year = $("#current-year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }
}


/* ---------- CARD TILT ---------- */

function initCardTilt() {
    if (reduceMotion) return;

    $$(".skill-card, .project-card, .service-card").forEach(card => {
        card.addEventListener("mousemove", event => {
            const rect = card.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width;
            const y = (event.clientY - rect.top) / rect.height;

            card.style.transform =
                `perspective(900px) rotateX(${(0.5 - y) * 7}deg) rotateY(${(x - 0.5) * 7}deg) translateY(-5px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
        });
    });
}


/* ---------- LIVE CLOCK ---------- */

function initClock() {
    const clock = $("#live-clock");
    if (!clock) return;

    function update() {
        clock.textContent = new Date().toLocaleTimeString();
    }

    update();
    setInterval(update, 1000);
}


/* ---------- INITIALIZE EVERYTHING ---------- */

function initPortfolio() {
    initNavigation();
    initTheme();
    initScrollEffects();
    initReveal();
    initTyping();
    initTerminal();
    initParticles();
    initMouseParallax();
    initTimuridScene();
    initAvatar();
    initKaliLogo();
    initCounters();
    initProjectFilters();
    initBugBountyTools();
    initContactForm();
    initYear();
    initCardTilt();
    initClock();
}

document.addEventListener("DOMContentLoaded", () => {
    initPortfolio();
    initLoader();
});
