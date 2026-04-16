<!DOCTYPE html>

<html class="light" lang="en">

<head>
    <meta charset="utf-8" />
    <meta content="width=device-width, initial-scale=1.0" name="viewport" />
    <title>PlushYo | Coming Soon</title>
    <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
    <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,700;0,800;1,400&amp;display=swap"
        rel="stylesheet" />
    <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap"
        rel="stylesheet" />
    <script id="tailwind-config">
        tailwind.config = {
            darkMode: "class",
            theme: {
                extend: {
                    "colors": {
                        "surface-bright": "#f6f6f6",
                        "primary-fixed-dim": "#9bdcc4",
                        "surface-variant": "#dbdddd",
                        "surface-container": "#e7e8e8",
                        "on-secondary-fixed-variant": "#714c68",
                        "outline-variant": "#acadad",
                        "surface-tint": "#256653",
                        "tertiary": "#785342",
                        "secondary-fixed-dim": "#f0c1e1",
                        "surface-container-low": "#f0f1f1",
                        "on-tertiary-fixed-variant": "#704c3b",
                        "inverse-on-surface": "#9c9d9d",
                        "surface-container-highest": "#dbdddd",
                        "surface-container-lowest": "#ffffff",
                        "on-error-container": "#570008",
                        "error-dim": "#9f0519",
                        "on-background": "#2d2f2f",
                        "outline": "#767777",
                        "secondary-dim": "#68445f",
                        "on-primary": "#c5ffe9",
                        "tertiary-dim": "#6b4737",
                        "on-error": "#ffefee",
                        "inverse-surface": "#0c0f0f",
                        "on-primary-fixed-variant": "#216250",
                        "surface": "#f6f6f6",
                        "primary": "#256653",
                        "primary-container": "#a9ead2",
                        "on-surface-variant": "#5a5c5c",
                        "on-primary-fixed": "#004535",
                        "tertiary-fixed-dim": "#f0bea9",
                        "tertiary-container": "#ffccb6",
                        "secondary": "#75506b",
                        "inverse-primary": "#bafce3",
                        "on-secondary-container": "#66435e",
                        "background": "#f6f6f6",
                        "tertiary-fixed": "#ffccb6",
                        "secondary-container": "#ffcff0",
                        "error": "#b31b25",
                        "on-surface": "#2d2f2f",
                        "secondary-fixed": "#ffcff0",
                        "error-container": "#fb5151",
                        "primary-dim": "#165a48",
                        "surface-dim": "#d3d5d5",
                        "on-tertiary": "#fff0ea",
                        "on-tertiary-container": "#664232",
                        "on-tertiary-fixed": "#503021",
                        "primary-fixed": "#a9ead2",
                        "surface-container-high": "#e1e3e3",
                        "on-secondary-fixed": "#52314a",
                        "on-secondary": "#ffeef7",
                        "on-primary-container": "#145846"
                    },
                    "borderRadius": {
                        "DEFAULT": "1rem",
                        "lg": "2rem",
                        "xl": "3rem",
                        "full": "9999px"
                    },
                    "fontFamily": {
                        "headline": ["Plus Jakarta Sans"],
                        "body": ["Plus Jakarta Sans"],
                        "label": ["Plus Jakarta Sans"]
                    }
                },
            },
        }
    </script>
    <style>
        .felt-texture {
            background-color: #f6f6f6;
            background-image: radial-gradient(#dbdddd 0.5px, transparent 0.5px);
            background-size: 4px 4px;
        }

        .scalloped-border {
            mask-image: radial-gradient(circle at 10px 0, transparent 10px, white 10px);
            mask-size: 20px 100%;
        }

        /* 1. THE FLOATING PHYSICS */
        @keyframes floating {

            0%,
            100% {
                transform: translateY(0px) rotate(-1deg);
            }

            50% {
                transform: translateY(-15px) rotate(1deg);
            }
        }

        .puffy-text {
            display: inline-block;
            animation: floating 4s ease-in-out infinite;
            cursor: pointer;
            transition: transform 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            user-select: none;
            text-shadow:
                0 1px 0 #cccccc,
                0 2px 0 #c5c5c5,
                0 3px 0 #bbbbbb,
                0 4px 0 #b9b9b9,
                0 5px 0 #aaaaaa,
                0 6px 1px rgba(0, 0, 0, .1),
                0 0 5px rgba(0, 0, 0, .1),
                0 1px 3px rgba(0, 0, 0, .3),
                0 3px 5px rgba(0, 0, 0, .2),
                0 5px 10px rgba(0, 0, 0, .25),
                0 10px 10px rgba(0, 0, 0, .2),
                0 20px 20px rgba(0, 0, 0, .15);
        }

        .puffy-text:hover {
            transform: scale(1.15) rotate(5deg) !important;
            filter: saturate(1.2);
        }

        .flap-felt {
            background-image: radial-gradient(rgba(0, 0, 0, 0.05) 0.5px, transparent 0.5px);
            background-size: 3px 3px;
            animation: floating 4s ease-in-out infinite;
        }

        .stitch-border {
            box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.4), inset 0 0 0 4px rgba(0, 0, 0, 0.05);
            border: 2px dashed rgba(255, 255, 255, 0.8);
        }

        .sparkle {
            position: fixed;
            pointer-events: none;
            z-index: 9999;
            font-family: Arial;
            line-height: 1;
        }

        @keyframes pop-out {
            0% {
                transform: scale(0) translateY(0) rotate(0deg);
                opacity: 0;
            }

            50% {
                transform: scale(1.2) translateY(-100px) rotate(20deg);
                opacity: 1;
            }

            100% {
                transform: scale(1) translateY(-80px) rotate(-10deg);
                opacity: 0;
            }
        }

        .pop-surprise {
            position: absolute;
            pointer-events: none;
            animation: pop-out 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
            font-weight: 900;
            text-shadow: 2px 2px 0px white;
        }

        .giant-button-active:active {
            transform: scale(0.9) rotate(-2deg);
        }

        @keyframes box-shake {

            0%,
            100% {
                transform: rotate(0deg) scale(1);
            }

            25% {
                transform: rotate(-8deg) scale(1.1);
            }

            50% {
                transform: rotate(8deg) scale(1);
            }

            75% {
                transform: rotate(-4deg) scale(1.05);
            }
        }

        @keyframes box-jump {
            0% {
                transform: translateY(0) scale(1, 1);
            }

            20% {
                transform: translateY(10px) scale(1.2, 0.8);
            }

            50% {
                transform: translateY(-50px) scale(0.8, 1.2);
            }

            80% {
                transform: translateY(0) scale(1.1, 0.9);
            }

            100% {
                transform: translateY(0) scale(1, 1);
            }
        }

        @keyframes shockwave {
            0% {
                transform: scale(0.5);
                opacity: 0.8;
                border-width: 10px;
            }

            100% {
                transform: scale(4);
                opacity: 0;
                border-width: 1px;
            }
        }

        .magic-box-shake {
            animation: box-shake 0.4s ease-in-out;
        }

        .magic-box-jump {
            animation: box-jump 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .shockwave {
            position: absolute;
            border: 2px solid #75506b;
            border-radius: 50%;
            pointer-events: none;
            z-index: 50;
            animation: shockwave 0.6s ease-out forwards;
        }

        .confetti {
            position: absolute;
            pointer-events: none;
            z-index: 100;
        }

        .material-symbols-outlined {
            font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
        }

        @keyframes toy-wobble {

            0%,
            100% {
                transform: scale(1) rotate(0deg);
            }

            25% {
                transform: scale(1.05) rotate(-5deg);
            }

            50% {
                transform: scale(1) rotate(5deg);
            }

            75% {
                transform: scale(1.05) rotate(-3deg);
            }
        }

        .toy-element:hover {
            animation: toy-wobble 0.6s ease-in-out infinite !important;
        }
    </style>
</head>

<body class="font-body text-on-background felt-texture min-h-screen flex flex-col overflow-x-hidden">
    <!-- TopNavBar -->
    <header
        class="fixed top-0 left-0 right-0 z-50 bg-[#f6f6f6] border-b-2 border-dashed border-zinc-200 flex justify-between items-center w-full px-8 py-6 max-w-screen-2xl mx-auto shadow-[0_10px_30px_rgba(45,47,47,0.05)]">
        <div
            class="text-2xl font-black text-emerald-900 bg-emerald-50 px-4 py-1 rounded-full border-2 border-dashed border-emerald-200/50 font-headline tracking-tight">
            PlushYo
        </div>
        <div class="flex gap-4">
            <button
                class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:scale-95 transition-transform duration-200 text-on-surface-variant border-2 border-dashed border-outline-variant/30">
                <span class="material-symbols-outlined" data-icon="share">share</span>
            </button>
            <button
                class="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:scale-95 transition-transform duration-200 text-on-surface-variant border-2 border-dashed border-outline-variant/30">
                <span class="material-symbols-outlined" data-icon="mood">mood</span>
            </button>
        </div>
    </header>
    <main class="flex-grow flex flex-col items-center justify-center pt-32 px-6 relative">
        <!-- Decorative Notions -->
        <div class="absolute top-40 left-10 opacity-40 rotate-12 hidden md:block">
            <img class="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl"
                data-alt="a vintage wooden button with four holes resting on a soft off-white felt surface"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuA-1r7CLiiovS74jmd42Bts62cb4CNcivUbkrUCOpGc8uP95J7SDc1p4beYhKFvLjuACruoe41SPyeMAeyTZG9TsggDzTX-getkZKoSvYoWwy2krL_fpzIZcpey7oAcP2O7I0ca8b5S5zBnx9dE-ESrLUG5RkKG1P2UmWfnh2KT-Q784uC_SdRD0MN1mcgofsq-EMJl1B3tXaw-ISLBgFdAkJPk2dHp2N-n2LIzeJ4HHgUiLkr7zJxGSw6BmLHZ62IvnyByAKN6yRg" />
        </div>
        <div class="absolute bottom-40 right-12 opacity-40 -rotate-12 hidden md:block">
            <img class="w-24 h-24 rounded-full object-cover border-4 border-white shadow-xl"
                data-alt="a spool of mint green cotton thread with a silver needle tucked into the side"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCKvmqnylp2GXK4JhN_02THdB3TLxavaIpP7S6o0kIfJmS6D7w-Jueq6LL2jEzmjnxFqLbpsGXth6FQhh6pFswTpDve7XlkvlIDRArUoIpdMrljiCWmEwKhET9-mbAYVY0TQDH2aU_M3vDMdjkTSqDdjGrKbNbbE5NuWXoR7Enawm_3dsIVOcP4TqXnQG92ALrxteaj96HuGxGJIuqtGgtkfCNwAwhp_y7n8q0CZKCoCnxzgjkCN_t35LdnuaT2nViIlb0RHYrnM2g" />
        </div>
        <div class="absolute top-1/4 right-20 opacity-20 rotate-45 hidden lg:block">
            <span class="material-symbols-outlined text-8xl text-secondary-container" data-icon="styler">styler</span>
        </div>
        <!-- Hero Section -->
        <div class="text-center space-y-8 max-w-4xl z-10">
            <div class="relative inline-block">
                <h1
                    class="text-7xl md:text-9xl font-black font-headline tracking-tighter text-primary puffy-text uppercase">
                    Coming<br />Soon
                </h1>
                <!-- Accent "sequin" badge -->
                <div
                    class="absolute -top-4 -right-8 bg-secondary-container/80 backdrop-blur-md px-6 py-2 rounded-full border-2 border-dashed border-on-secondary-fixed-variant/30 rotate-12">
                    <span class="text-on-secondary-fixed font-bold tracking-widest text-sm">SPRING 2026</span>
                </div>
            </div>
            <!-- Toy Elements Section -->
            <div class="flex flex-wrap justify-center gap-6 md:gap-12 my-12 relative" id="toy-structures">
                <!-- Toy 1: Smart Toy -->
                <div class="group relative">
                    <div
                        class="toy-element w-24 h-24 md:w-32 md:h-32 bg-primary-fixed-dim flap-felt rounded-[2.5rem] stitch-border flex items-center justify-center shadow-[0_15px_30px_-5px_rgba(0,0,0,0.2)] border-b-8 border-primary-dim/20 rotate-3 transition-all duration-500 cursor-pointer">
                        <span
                            class="material-symbols-outlined text-4xl md:text-6xl text-on-primary-fixed-variant group-hover:animate-bounce"
                            data-icon="smart_toy">smart_toy</span>
                        <div
                            class="absolute -top-2 -right-2 w-8 h-8 bg-error-container rounded-full border-2 border-white stitch-border hidden group-hover:flex items-center justify-center">
                            <span class="text-[10px] text-white font-black">NEW</span>
                        </div>
                    </div>
                    <div
                        class="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-primary/10 px-3 py-1 rounded-full whitespace-nowrap">
                        <span class="text-[10px] font-black uppercase tracking-tighter text-primary">Robo-Buddy</span>
                    </div>
                </div>

                <!-- Toy 2: Plush Bunny -->
                <div class="group relative mt-4 md:mt-0">
                    <div
                        class="toy-element w-24 h-24 md:w-32 md:h-32 bg-secondary-fixed-dim flap-felt rounded-[3rem] stitch-border flex items-center justify-center shadow-[0_15px_30px_-5px_rgba(0,0,0,0.2)] border-b-8 border-secondary-dim/20 -rotate-6 transition-all duration-500 cursor-pointer">
                        <span
                            class="material-symbols-outlined text-4xl md:text-6xl text-on-secondary-fixed-variant group-hover:animate-pulse"
                            data-icon="cruelty_free">cruelty_free</span>
                    </div>
                    <div
                        class="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-secondary/10 px-3 py-1 rounded-full whitespace-nowrap">
                        <span class="text-[10px] font-black uppercase tracking-tighter text-secondary">Fluffy
                            Bunny</span>
                    </div>
                </div>

                <!-- Toy 3: Star -->
                <div class="group relative">
                    <div
                        class="toy-element w-24 h-24 md:w-32 md:h-32 bg-tertiary-fixed-dim flap-felt rounded-2xl stitch-border flex items-center justify-center shadow-[0_15px_30px_-5px_rgba(0,0,0,0.2)] border-b-8 border-tertiary-dim/20 rotate-12 transition-all duration-500 cursor-pointer">
                        <span
                            class="material-symbols-outlined text-4xl md:text-6xl text-on-tertiary-fixed-variant group-hover:rotate-45 transition-transform"
                            data-icon="star">star</span>
                    </div>
                    <div
                        class="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-tertiary/10 px-3 py-1 rounded-full whitespace-nowrap">
                        <span class="text-[10px] font-black uppercase tracking-tighter text-tertiary">Magic Wand</span>
                    </div>
                </div>

                <!-- Toy 4: Mascot -->
                <div class="group relative mt-4 md:mt-0">
                    <div
                        class="toy-element w-24 h-24 md:w-32 md:h-32 bg-primary-container flap-felt rounded-full stitch-border flex items-center justify-center shadow-[0_15px_30px_-5px_rgba(0,0,0,0.2)] border-b-8 border-primary-dim/20 -rotate-3 transition-all duration-500 cursor-pointer">
                        <span
                            class="material-symbols-outlined text-4xl md:text-6xl text-on-primary-container group-hover:scale-125 transition-transform"
                            data-icon="face">face</span>
                    </div>
                    <div
                        class="absolute -bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-primary-dim/10 px-3 py-1 rounded-full whitespace-nowrap">
                        <span class="text-[10px] font-black uppercase tracking-tighter text-primary-dim">Happy
                            Plush</span>
                    </div>
                </div>
            </div>
            <p
                class="text-xl md:text-2xl text-on-primary-fixed-variant max-w-2xl mx-auto font-medium leading-relaxed italic">
                We're stitching together something special. <br />
                <span class="text-primary font-bold">Be the first to see the final piece.</span>
            </p>
            <!-- Magic Box Section -->
            <div class="mt-12 flex flex-col items-center justify-center gap-6 relative" id="magic-box-zone">
                <div class="text-primary-dim font-bold italic tracking-widest text-sm uppercase opacity-60">Tap the
                    Magic Box!</div>

                <div class="relative cursor-pointer group" id="magic-box-container">
                    <!-- Confetti Blast Container -->
                    <div id="confetti-container"
                        class="absolute inset-0 flex items-center justify-center pointer-events-none"
                        style="perspective: 1000px;"></div>

                    <!-- The Magic Box -->
                    <div id="magic-box"
                        class="w-40 h-40 md:w-48 md:h-48 bg-secondary-container hover:bg-secondary-container/90 transition-all duration-300 rounded-[2rem] shadow-[0_30px_60px_rgba(117,80,107,0.4)] border-8 border-dashed border-white/40 flex items-center justify-center relative flap-felt">
                        <!-- Box Lid/Stitching -->
                        <div
                            class="absolute inset-4 border-2 border-dashed border-on-secondary-fixed/10 rounded-[1.5rem] pointer-events-none">
                        </div>

                        <span
                            class="material-symbols-outlined text-7xl md:text-9xl text-on-secondary-fixed scale-110 group-hover:scale-125 transition-transform"
                            data-icon="redeem">redeem</span>

                        <!-- Glow effect -->
                        <div
                            class="absolute inset-0 bg-white/20 rounded-[2rem] opacity-0 group-hover:opacity-100 transition-opacity blur-xl">
                        </div>
                    </div>
                </div>

                <div class="bg-primary/5 px-6 py-2 rounded-full border border-primary/10">
                    <span class="text-sm font-bold text-primary italic">A box full of fluffs and wonders...</span>
                </div>
            </div>
            <!-- Social Enamel Pins -->
        </div>
        <!-- Bento Grid Teaser (Visual only) -->
        <div class="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
            <div
                class="bg-primary-container/30 h-48 rounded-xl border-4 border-dashed border-primary/20 rotate-1 flex items-center justify-center p-6 text-center">
                <span class="text-primary-dim font-bold italic">premium Fabrics</span>
            </div>
            <div
                class="bg-tertiary-container/30 h-48 rounded-xl border-4 border-dashed border-tertiary/20 -rotate-1 flex items-center justify-center p-6 text-center">
                <span class="text-on-tertiary-container font-bold italic">Bespoke Patterns</span>
            </div>
            <div
                class="bg-secondary-container/30 h-48 rounded-xl border-4 border-dashed border-secondary/20 rotate-2 flex items-center justify-center p-6 text-center">
                <span class="text-on-secondary-container font-bold italic">Sustainable Stuffing</span>
            </div>
        </div>
    </main>
    <!-- Footer -->
    <footer class="w-full bg-emerald-50 rounded-t-[3rem] mt-20 flex flex-col items-center py-12 px-6 gap-4">
        <div class="text-lg font-bold text-emerald-900 font-headline">
            PlushYo Studio
        </div>
        <div class="font-headline italic text-emerald-900 text-3xl opacity-80 mb-2">
            Handmade with Love © 2026
        </div>
        <!-- Embroidery Divider -->
        <div class="flex gap-2 text-tertiary-dim opacity-30 mt-4">
            <span class="material-symbols-outlined text-xs" data-icon="close">close</span>
            <span class="material-symbols-outlined text-xs" data-icon="close">close</span>
            <span class="material-symbols-outlined text-xs" data-icon="close">close</span>
            <span class="material-symbols-outlined text-xs" data-icon="close">close</span>
            <span class="material-symbols-outlined text-xs" data-icon="close">close</span>
        </div>
    </footer>
    <script>
        document.addEventListener('DOMContentLoaded', () => {
            const letters = document.querySelectorAll('.puffy-text');
            const countdownBoxes = document.querySelectorAll('.flap-felt');
            const colors = ['#9bdcc4', '#f0c1e1', '#ffccb6', '#a9ead2'];

            // Add a slight delay to each letter's float so they "wave"
            letters.forEach((letter, i) => {
                letter.style.animationDelay = `${i * 0.1}s`;
            });

            // Add delay to countdown boxes as well
            countdownBoxes.forEach((box, i) => {
                box.style.animationDelay = `${i * 0.5}s`;
            });

            // THE SPARKLE TRAIL
            document.addEventListener('mousemove', (e) => {
                if (Math.random() > 0.15) {
                    createSparkle(e.clientX, e.clientY);
                }
            });

            function createSparkle(x, y) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.innerHTML = Math.random() > 0.5 ? '✦' : '•';

                const size = Math.random() * 15 + 10;
                const color = colors[Math.floor(Math.random() * colors.length)];

                sparkle.style.left = `${x}px`;
                sparkle.style.top = `${y}px`;
                sparkle.style.fontSize = `${size}px`;
                sparkle.style.color = color;

                document.body.appendChild(sparkle);

                const destinationX = (Math.random() - 0.5) * 100;
                const destinationY = (Math.random() - 0.5) * 100;

                sparkle.animate([
                    { transform: 'translate(0, 0) scale(1) rotate(0deg)', opacity: 1 },
                    { transform: `translate(${destinationX}px, ${destinationY}px) scale(0) rotate(180deg)`, opacity: 0 }
                ], {
                    duration: 800 + Math.random() * 400,
                    easing: 'cubic-bezier(0.4, 0, 0.2, 1)'
                }).onfinish = () => sparkle.remove();
            }

            // TOY ELEMENT INTERACTION
            const toys = document.querySelectorAll('.toy-element');
            toys.forEach((toy, i) => {
                toy.style.animationDelay = `${i * 0.2}s`;
                toy.addEventListener('click', () => {
                    // Spawn sparkles on click
                    const rect = toy.getBoundingClientRect();
                    const x = rect.left + rect.width / 2;
                    const y = rect.top + rect.height / 2;
                    for (let j = 0; j < 15; j++) createSparkle(x, y);
                });
            });

            // MAGIC BOX & CONFETTI LOGIC
            const magicBox = document.getElementById('magic-box');
            const confettiContainer = document.getElementById('confetti-container');
            const boxColors = ['#9bdcc4', '#f0c1e1', '#ffccb6', '#a9ead2', '#ffd700', '#75506b'];

            function blastConfetti() {
                // 1. Shockwave Effect
                const wave = document.createElement('div');
                wave.className = 'shockwave h-40 w-40';
                confettiContainer.appendChild(wave);
                setTimeout(() => wave.remove(), 600);

                // 2. High-Radius Confetti
                const count = 100; // Increased count
                for (let i = 0; i < count; i++) {
                    const confetti = document.createElement('div');
                    confetti.className = 'confetti';

                    const size = Math.random() * 10 + 6;
                    const color = boxColors[Math.floor(Math.random() * boxColors.length)];
                    const isCircle = Math.random() > 0.5;

                    confetti.style.width = `${size}px`;
                    confetti.style.height = `${size}px`;
                    confetti.style.backgroundColor = color;
                    confetti.style.borderRadius = isCircle ? '50%' : '2px';

                    confettiContainer.appendChild(confetti);

                    // Physics (Increased velocity for larger radius)
                    const angle = Math.random() * Math.PI * 2;
                    const velocity = 10 + Math.random() * 25; // Massive boost
                    const vx = Math.cos(angle) * velocity;
                    const vy = Math.sin(angle) * velocity - 15;
                    const rotation = Math.random() * 720;

                    confetti.animate([
                        { transform: `translate(0, 0) rotate(0deg)`, opacity: 1 },
                        { transform: `translate(${vx * 30}px, ${vy * 30}px) rotate(${rotation}deg)`, opacity: 0 }
                    ], {
                        duration: 2000 + Math.random() * 1000,
                        easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)',
                        fill: 'forwards'
                    }).onfinish = () => confetti.remove();
                }

                // 3. Iconic Plushie Blast (Huge Radius)
                const toys_list = [
                    { icon: 'pets' }, { icon: 'favorite' }, { icon: 'mood' },
                    { icon: 'cruelty_free' }, { icon: 'star' }, { icon: 'toys' }
                ];

                for (let i = 0; i < 12; i++) { // More icons
                    const icon = document.createElement('span');
                    icon.className = 'material-symbols-outlined confetti text-5xl';
                    icon.style.color = boxColors[Math.floor(Math.random() * boxColors.length)];
                    icon.textContent = toys_list[Math.floor(Math.random() * toys_list.length)].icon;
                    confettiContainer.appendChild(icon);

                    const angle = (Math.random() * Math.PI * 2);
                    const dist = 300 + Math.random() * 400; // Gigantic blast radius

                    icon.animate([
                        { transform: 'translate(0, 0) scale(0) rotate(0)', opacity: 1, filter: 'blur(0px)' },
                        { transform: `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px) scale(2) rotate(1080deg)`, opacity: 0, filter: 'blur(2px)' }
                    ], {
                        duration: 2500,
                        easing: 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
                    }).onfinish = () => icon.remove();
                }
            }

            if (magicBox) {
                magicBox.addEventListener('click', () => {
                    // Shake AND Jump
                    magicBox.classList.add('magic-box-jump');
                    setTimeout(() => magicBox.classList.remove('magic-box-jump'), 600);

                    // Blast confetti
                    blastConfetti();

                    // Extra sparkles
                    const rect = magicBox.getBoundingClientRect();
                    for (let i = 0; i < 40; i++) {
                        createSparkle(rect.left + rect.width / 2, rect.top + rect.height / 2);
                    }
                });
            }
        });
    </script>
</body>

</html>
