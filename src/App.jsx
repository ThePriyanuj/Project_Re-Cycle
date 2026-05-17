import {
    useState,
    useEffect,
    useRef,
    useCallback
}

from "react";

// --- GLOBAL STYLES -------------------------------------------
const globalCSS=` @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,opsz,wght@0,9..40,100..1000;1,9..40,100..1000&display=swap');

html {
    scroll-behavior: smooth;
}

:root {
    --bg: #050b12;
    --surface: #081420;
    --card: #0c1926;
    --card-elevated: #112030;
    --border: #14303e;
    --border-bright: #1e4050;
    --green: #5ec4d4;
    --green-dim: #3ba8c418;
    --green-glow: #3ba8c430;
    --lime: #4ecdc4;
    --text: #e8f4f8;
    --text-secondary: #b8d8e4;
    --muted: #6a9baa;
    --accent: #7ed8d0;
    --amber: #fbbf24;
    --red: #f87171;
    --blue: #5ec4d4;
    --radius-sm: 8px;
    --radius-md: 14px;
    --radius-lg: 20px;
    --radius-xl: 28px;
    --shadow-card: 0 4px 24px rgba(0,0,0,.35), 0 0 0 1px rgba(30,41,69,.5);
    --shadow-card-hover: 0 16px 56px rgba(0,0,0,.55), 0 0 0 1px rgba(59,168,196,.2);
    --shadow-glow: 0 0 40px rgba(94,196,212,.12);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    color: var(--text);
    overflow-x: hidden;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
}

/* === REALISTIC PIXEL-ART BACKGROUND (OPTION A) === */
body::after {
    content: '';
    position: fixed;
    inset: 0;
    pointer-events: none;
    z-index: -3;
    background: linear-gradient(rgba(5, 11, 18, 0.4), rgba(5, 11, 18, 0.6)), url('/pixel_bg.png') center center / cover no-repeat fixed;
    image-rendering: crisp-edges;
    image-rendering: pixelated;
    -ms-interpolation-mode: nearest-neighbor;
}

/* Vertical sweeping curtains of Northern Lights */
.aurora-bg {
    position: fixed;
    top: -20%;
    left: -50%;
    width: 200%;
    height: 120%;
    background: 
        repeating-linear-gradient(
            100deg,
            rgba(44, 226, 212, 0.05) 0%,
            transparent 10%,
            rgba(68, 205, 196, 0.3) 25%,
            transparent 35%,
            rgba(94, 255, 212, 0.2) 45%,
            transparent 50%
        ),
        repeating-linear-gradient(
            115deg,
            transparent 0%,
            rgba(154, 246, 255, 0.1) 15%,
            transparent 30%,
            rgba(48, 155, 196, 0.35) 45%,
            transparent 60%
        );
    background-size: 200% 100%, 150% 100%;
    filter: blur(28px);
    animation: auroraWave 45s linear infinite;
    mix-blend-mode: color-dodge;
    z-index: -2;
    pointer-events: none;
    -webkit-mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 65%);
    mask-image: linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 65%);
}

.aurora-glow {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 60vh;
    background: 
        radial-gradient(ellipse at 30% -10%, rgba(44, 226, 212, 0.35) 0%, transparent 65%),
        radial-gradient(ellipse at 70% 5%, rgba(68, 205, 196, 0.25) 0%, transparent 60%),
        radial-gradient(ellipse at 50% 20%, rgba(94, 255, 212, 0.2) 0%, transparent 55%);
    animation: auroraBreathe 10s ease-in-out infinite alternate;
    mix-blend-mode: screen;
    z-index: -2;
    pointer-events: none;
    filter: blur(45px);
}

@keyframes auroraWave {
    0% { background-position: 0% 0%, 0% 0%; transform: scale(1.1) skewX(0deg); }
    50% { background-position: -100% 0%, -75% 0%; transform: scale(1.15) skewX(-3deg); }
    100% { background-position: -200% 0%, -150% 0%; transform: scale(1.1) skewX(0deg); }
}

@keyframes auroraBreathe {
    0% { opacity: 0.55; transform: scaleY(1); }
    50% { opacity: 1; transform: scaleY(1.15); }
    100% { opacity: 0.65; transform: scaleY(1); }
}

@keyframes pulse-orb {

    0%,
    100% {
        transform: translateX(-50%) scale(1);
        opacity: .7
    }

    50% {
        transform: translateX(-50%) scale(1.15);
        opacity: 1
    }
}

@keyframes blink {

    0%,
    100% {
        opacity: 1
    }

    50% {
        opacity: .2
    }
}

@keyframes cyber-scan {
    0% {
        transform: translateX(-130%) skewX(-18deg);
        opacity: 0;
    }

    4% {
        opacity: 1;
    }

    38% {
        transform: translateX(340%) skewX(-18deg);
        opacity: .6;
    }

    39%,
    100% {
        transform: translateX(340%) skewX(-18deg);
        opacity: 0;
    }
}

@keyframes fadeSlideUp {
    from {
        opacity: 0;
        transform: translateY(20px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes spin {
    from {
        transform: rotate(0deg)
    }

    to {
        transform: rotate(360deg)
    }
}

@keyframes slideIn {
    from {
        opacity: 0;
        transform: translateY(16px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes toastIn {
    from {
        transform: translateY(80px);
        opacity: 0
    }

    to {
        transform: translateY(0);
        opacity: 1
    }
}

@keyframes toastOut {
    from {
        transform: translateY(0);
        opacity: 1
    }

    to {
        transform: translateY(80px);
        opacity: 0
    }
}

@keyframes tickerScroll {
    0% {
        transform: translateX(0)
    }

    100% {
        transform: translateX(-50%)
    }
}

@keyframes modalIn {
    from {
        opacity: 0;
        transform: scale(.95) translateY(12px)
    }

    to {
        opacity: 1;
        transform: scale(1) translateY(0)
    }
}

@keyframes heartPop {
    0% {
        transform: scale(1)
    }

    40% {
        transform: scale(1.4)
    }

    70% {
        transform: scale(.85)
    }

    100% {
        transform: scale(1)
    }
}

@keyframes shimmerBadge {
    0% {
        transform: translateX(-130%) skewX(-18deg);
        opacity: 0;
    }

    4% {
        opacity: 1;
    }

    38% {
        transform: translateX(340%) skewX(-18deg);
        opacity: .6;
    }

    39%,
    100% {
        transform: translateX(340%) skewX(-18deg);
        opacity: 0;
    }
}

@keyframes confettiFall {
    0% {
        transform: translateY(-20px) rotate(0deg);
        opacity: 1;
    }

    100% {
        transform: translateY(100vh) rotate(720deg);
        opacity: 0;
    }
}

@keyframes milestoneUnlock {
    0% {
        transform: scale(.85);
        opacity: 0;
    }

    60% {
        transform: scale(1.06);
        opacity: 1;
    }

    100% {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes progressFill {
    from {
        width: 0%
    }
}

@keyframes scorePop {
    0% {
        transform: scale(0.5);
        opacity: 0;
    }

    70% {
        transform: scale(1.12);
    }

    100% {
        transform: scale(1);
        opacity: 1;
    }
}

@keyframes tierGlow {

    0%,
    100% {
        box-shadow: 0 0 18px rgba(148, 163, 184, .15);
    }

    50% {
        box-shadow: 0 0 40px rgba(148, 163, 184, .45);
    }
}

@keyframes tierGlowGold {

    0%,
    100% {
        box-shadow: 0 0 18px rgba(251, 191, 36, .15);
    }

    50% {
        box-shadow: 0 0 45px rgba(251, 191, 36, .5);
    }
}

.hero-orb {
    position: absolute;
    width: 500px;
    height: 500px;
    border-radius: 50%;
    background: radial-gradient(circle, #3ba8c411 0%, transparent 70%);
    top: 10%;
    left: 50%;
    transform: translateX(-50%);
    animation: pulse-orb 6s ease-in-out infinite;
}

.hero-badge {
    position: relative;
    overflow: hidden;
}

.hero-badge::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 40%;
    height: 100%;
    background: linear-gradient(105deg, transparent 20%, rgba(147, 197, 253, 0.45) 50%, transparent 80%);
    animation: shimmerBadge 5s ease-in-out infinite;
    pointer-events: none;
    border-radius: 100px;
}

.cert-bg::before {
    content: '';
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(ellipse at center, #3ba8c408 0%, transparent 60%);
    animation: spin 20s linear infinite;
    pointer-events: none;
}

.reveal {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity .7s ease, transform .7s ease;
}

.reveal.visible {
    opacity: 1;
    transform: translateY(0);
}

.step-card:hover .step-num {
    color: var(--green-dim) !important;
}

.item-card-wrap:hover {
    border-color: #3ba8c450 !important;
    transform: translateY(-6px) scale(1.01) !important;
    box-shadow: 0 20px 60px rgba(0,0,0,.6), 0 0 0 1px rgba(59,168,196,.25), 0 0 30px rgba(94,196,212,.08) !important;
}

.sdg-goal-row:hover {
    border-color: #3ba8c444 !important;
}

.kpi-card-wrap:hover {
    border-color: #3ba8c433 !important;
}

.verify-row:hover {
    background: #101e2c !important;
}

.cert-card-wrap:hover {
    box-shadow: 0 8px 30px #3ba8c418 !important;
    transform: translateY(-2px) !important;
}

.profile-tab-btn {
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    font-family: 'DM Sans', sans-serif;
    font-size: .875rem;
    font-weight: 600;
    color: var(--muted);
    padding: .85rem 1.5rem;
    cursor: pointer;
    transition: all .2s;
}

.profile-tab-btn.active {
    color: var(--green);
    border-bottom-color: var(--green);
}

.filter-chip-btn {
    padding: .5rem 1rem;
    border-radius: 100px;
    border: 1px solid var(--border);
    background: transparent;
    color: var(--muted);
    font-size: .8rem;
    font-family: 'DM Sans', sans-serif;
    cursor: pointer;
    transition: all .2s;
    white-space: nowrap;
}

.filter-chip-btn.active {
    background: var(--green-dim);
    border-color: #3ba8c455;
    color: var(--green);
    font-weight: 600;
}

.filter-chip-btn:hover:not(.active) {
    border-color: #3ba8c433;
    color: var(--text);
}

.upload-zone-wrap:hover {
    border-color: var(--green) !important;
    background: var(--green-dim) !important;
}

input:focus,
select:focus,
textarea:focus {
    border-color: var(--green) !important;
    outline: none;
}

input::placeholder {
    color: var(--muted);
    opacity: .5;
}

.save-btn-anim {
    animation: heartPop .35s ease both;
}

.modal-overlay {
    position: fixed;
    inset: 0;
    background: rgba(4, 6, 14, .92);
    backdrop-filter: blur(20px) saturate(1.2);
    z-index: 200;
    display: grid;
    place-items: center;
    padding: 1rem;
    overflow-y: auto;
}

.modal-box {
    animation: modalIn .32s cubic-bezier(.34, 1.2, .64, 1) both;
    box-shadow: 0 32px 80px rgba(0,0,0,.7), 0 0 0 1px rgba(30,41,69,.6), 0 0 60px rgba(94,196,212,.06) !important;
}

.ticker-track {
    display: flex;
    white-space: nowrap;
    animation: tickerScroll 28s linear infinite;
}

.ticker-track:hover {
    animation-play-state: paused;
}

::-webkit-scrollbar {
    width: 7px;
}

::-webkit-scrollbar-track {
    background: var(--bg);
}

::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, var(--border), var(--border-bright));
    border-radius: 10px;
    border: 1px solid var(--bg);
}

::-webkit-scrollbar-thumb:hover {
    background: linear-gradient(180deg, var(--border-bright), var(--green));
}

.sort-select {
    background: var(--surface);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: .48rem .85rem;
    color: var(--text);
    font-family: 'DM Sans', sans-serif;
    font-size: .82rem;
    cursor: pointer;
}

.sort-select:focus {
    border-color: var(--green);
    outline: none;
}

.range-slider {
    -webkit-appearance: none;
    width: 100%;
    height: 4px;
    border-radius: 2px;
    background: var(--border);
    outline: none;
}

.range-slider::-webkit-slider-thumb {
    -webkit-appearance: none;
    width: 16px;
    height: 16px;
    border-radius: 50%;
    background: var(--green);
    cursor: pointer;
    border: 2px solid var(--bg);
}

.star-btn {
    background: none;
    border: none;
    cursor: pointer;
    font-size: 1.25rem;
    padding: .1rem;
    transition: transform .15s;
    line-height: 1;
}

.star-btn:hover {
    transform: scale(1.2);
}

/* ==========================================
     VISUAL GRAPHICS & ANIMATION LAYER
  ========================================== */

/* Particle dot grid */
@keyframes particleDrift {
    0% {
        transform: translate(0, 0) scale(1);
        opacity: .4;
    }

    33% {
        transform: translate(8px, -12px) scale(1.3);
        opacity: .8;
    }

    66% {
        transform: translate(-6px, 6px) scale(.8);
        opacity: .3;
    }

    100% {
        transform: translate(0, 0) scale(1);
        opacity: .4;
    }
}

@keyframes orbFloat {

    0%,
    100% {
        transform: translateX(-50%) translateY(0) scale(1);
        opacity: .7;
    }

    30% {
        transform: translateX(-48%) translateY(-30px) scale(1.08);
        opacity: .9;
    }

    70% {
        transform: translateX(-52%) translateY(20px) scale(.95);
        opacity: .6;
    }
}

@keyframes orbFloat2 {

    0%,
    100% {
        transform: translate(0, 0) scale(1);
        opacity: .35;
    }

    40% {
        transform: translate(-40px, 30px) scale(1.15);
        opacity: .55;
    }

    80% {
        transform: translate(30px, -20px) scale(.9);
        opacity: .25;
    }
}

@keyframes gridLineScan {
    0% {
        background-position: 0 0;
    }

    100% {
        background-position: 0 60px;
    }
}

@keyframes hexRotate {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(360deg);
    }
}

@keyframes hexRotateReverse {
    from {
        transform: rotate(0deg);
    }

    to {
        transform: rotate(-360deg);
    }
}

@keyframes glowPulse {

    0%,
    100% {
        opacity: .18;
        transform: scale(1);
    }

    50% {
        opacity: .45;
        transform: scale(1.12);
    }
}

@keyframes scanLine {
    0% {
        transform: translateY(-100%);
        opacity: 0;
    }

    5% {
        opacity: .6;
    }

    95% {
        opacity: .4;
    }

    100% {
        transform: translateY(100vh);
        opacity: 0;
    }
}

@keyframes cornerBracketIn {
    from {
        opacity: 0;
        transform: scale(.85);
    }

    to {
        opacity: 1;
        transform: scale(1);
    }
}

@keyframes neonFlicker {

    0%,
    100% {
        opacity: 1;
    }

    92% {
        opacity: 1;
    }

    93% {
        opacity: .4;
    }

    94% {
        opacity: 1;
    }

    96% {
        opacity: .6;
    }

    97% {
        opacity: 1;
    }
}

@keyframes statsGlow {

    0%,
    100% {
        box-shadow: inset 0 0 0 transparent;
    }

    50% {
        box-shadow: inset 0 -2px 20px rgba(94, 196, 212, .08);
    }
}

@keyframes cardShimmer {
    0% {
        transform: translateX(-100%) skewX(-15deg);
    }

    100% {
        transform: translateX(300%) skewX(-15deg);
    }
}

@keyframes dotGrid {

    0%,
    100% {
        opacity: .25;
    }

    50% {
        opacity: .5;
    }
}

@keyframes ringExpand {
    0% {
        transform: scale(.6);
        opacity: .8;
    }

    100% {
        transform: scale(2.5);
        opacity: 0;
    }
}

@keyframes floatGeo {

    0%,
    100% {
        transform: translateY(0) rotate(0deg);
        opacity: .12;
    }

    33% {
        transform: translateY(-18px) rotate(60deg);
        opacity: .22;
    }

    66% {
        transform: translateY(10px) rotate(120deg);
        opacity: .08;
    }
}

@keyframes typewriterBlink {

    0%,
    100% {
        opacity: 1;
    }

    50% {
        opacity: 0;
    }
}

@keyframes lineGrow {
    from {
        width: 0;
        opacity: 0;
    }

    to {
        width: 100%;
        opacity: 1;
    }
}

@keyframes badgeSlide {
    from {
        opacity: 0;
        transform: translateY(-12px) scale(.9);
    }

    to {
        opacity: 1;
        transform: translateY(0) scale(1);
    }
}

@keyframes heroTextReveal {
    from {
        opacity: 0;
        transform: translateY(32px) skewY(2deg);
    }

    to {
        opacity: 1;
        transform: translateY(0) skewY(0deg);
    }
}

@keyframes statsCounterGlow {

    0%,
    100% {
        text-shadow: none;
    }

    50% {
        text-shadow: 0 0 24px rgba(94, 196, 212, .5);
    }
}

/* Background dot grid pattern */
.bg-dot-grid {
    position: absolute;
    inset: 0;
    pointer-events: none;
    z-index: 0;
    background-image: radial-gradient(circle, rgba(94, 196, 212, .18) 1px, transparent 1px);
    background-size: 40px 40px;
    animation: dotGrid 4s ease-in-out infinite;
    mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
}

/* Animated scan line overlay */
.scan-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent, rgba(94, 196, 212, .25), rgba(78, 205, 196, .3), rgba(94, 196, 212, .25), transparent);
    animation: scanLine 8s linear infinite;
    pointer-events: none;
    z-index: 1;
}

/* Floating geometric shapes */
.geo-shape {
    position: absolute;
    pointer-events: none;
    z-index: 0;
    border: 1px solid rgba(94, 196, 212, .15);
    animation: floatGeo 8s ease-in-out infinite;
}

/* Hero specific enhancements */
.hero-orb {
    position: absolute;
    width: 640px;
    height: 640px;
    border-radius: 50%;
    background: radial-gradient(circle, #3ba8c418 0%, #4ecdc408 40%, transparent 70%);
    top: 5%;
    left: 50%;
    animation: orbFloat 8s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
}

.hero-orb-2 {
    position: absolute;
    width: 400px;
    height: 400px;
    border-radius: 50%;
    background: radial-gradient(circle, #4ecdc414 0%, transparent 70%);
    bottom: 10%;
    right: 5%;
    animation: orbFloat2 11s ease-in-out infinite;
    pointer-events: none;
    z-index: 0;
}

/* Corner bracket decorations */
.corner-bracket {
    position: absolute;
    width: 24px;
    height: 24px;
    animation: cornerBracketIn .6s ease both;
    pointer-events: none;
}

.corner-bracket::before,
.corner-bracket::after {
    content: '';
    position: absolute;
    background: var(--green);
    opacity: .6;
}

.corner-tl::before {
    top: 0;
    left: 0;
    width: 100%;
    height: 2px;
}

.corner-tl::after {
    top: 0;
    left: 0;
    width: 2px;
    height: 100%;
}

.corner-tr::before {
    top: 0;
    right: 0;
    width: 100%;
    height: 2px;
}

.corner-tr::after {
    top: 0;
    right: 0;
    width: 2px;
    height: 100%;
}

.corner-bl::before {
    bottom: 0;
    left: 0;
    width: 100%;
    height: 2px;
}

.corner-bl::after {
    bottom: 0;
    left: 0;
    width: 2px;
    height: 100%;
}

.corner-br::before {
    bottom: 0;
    right: 0;
    width: 100%;
    height: 2px;
}

.corner-br::after {
    bottom: 0;
    right: 0;
    width: 2px;
    height: 100%;
}

/* Card shimmer on hover */
.shimmer-card {
    position: relative;
    overflow: hidden;
}

.shimmer-card::after {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(105deg, transparent 30%, rgba(255, 255, 255, .04) 50%, transparent 70%);
    transition: none;
    pointer-events: none;
}

.shimmer-card:hover::after {
    animation: cardShimmer .7s ease both;
}

/* Neon text glow */
.neon-text {
    animation: neonFlicker 6s ease-in-out infinite;
}

/* Stats bar glow */
.stats-cell-hover {
    transition: all .3s ease;
    cursor: default;
}

.stats-cell-hover:hover {
    background: rgba(94, 196, 212, .04) !important;
    animation: statsGlow .5s ease !important;
}

/* Section divider glow line */
.section-glow-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94, 196, 212, .4), rgba(78, 205, 196, .5), rgba(94, 196, 212, .4), transparent);
    animation: glowLine 3s ease-in-out infinite;
    margin: 0;
}

/* Ping ring animation for live indicators */
.ping-ring {
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 2px solid var(--green);
    animation: ringExpand 2s ease-out infinite;
}

/* Hero stats counter glow */
.stat-num-glow {
    animation: statsCounterGlow 3s ease-in-out infinite;
}

/* Section reveal with clip */
@keyframes clipReveal {
    from {
        clip-path: inset(0 100% 0 0);
        opacity: .5;
    }

    to {
        clip-path: inset(0 0% 0 0);
        opacity: 1;
    }
}

.section-tag-line::after {
    content: '';
    display: block;
    height: 1px;
    margin-top: .4rem;
    background: linear-gradient(90deg, var(--green), transparent);
    animation: lineGrow .8s ease both;
}

@keyframes navSlideDown {
    from {
        opacity: 0;
        transform: translateY(-8px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes navLinkIn {
    from {
        opacity: 0;
        transform: translateY(-4px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes dotPulse {

    0%,
    100% {
        transform: scale(1);
        opacity: 1
    }

    50% {
        transform: scale(1.6);
        opacity: .5
    }
}

@keyframes logoSpin {
    from {
        transform: rotate(0deg)
    }

    to {
        transform: rotate(360deg)
    }
}

@keyframes navUnderline {
    from {
        width: 0%;
        left: 50%
    }

    to {
        width: 100%;
        left: 0%
    }
}

@keyframes pageEnter {
    from {
        opacity: 0;
        transform: translateY(14px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

@keyframes cardHoverIn {
    from {
        transform: translateY(0) scale(1)
    }

    to {
        transform: translateY(-6px) scale(1.01)
    }
}

@keyframes btnPulse {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(94, 196, 212, .4)
    }

    50% {
        box-shadow: 0 0 0 8px rgba(94, 196, 212, 0)
    }
}

@keyframes glowLine {

    0%,
    100% {
        opacity: .3
    }

    50% {
        opacity: 1
    }
}

@keyframes floatY {

    0%,
    100% {
        transform: translateY(0)
    }

    50% {
        transform: translateY(-6px)
    }
}

@keyframes navIndicator {
    from {
        transform: scaleX(0)
    }

    to {
        transform: scaleX(1)
    }
}

@keyframes ripple {
    from {
        transform: scale(0);
        opacity: .5
    }

    to {
        transform: scale(4);
        opacity: 0
    }
}

@keyframes avatarGlow {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(94, 196, 212, .3)
    }

    50% {
        box-shadow: 0 0 0 6px rgba(94, 196, 212, .08)
    }
}

.nav-wrap {
    animation: navSlideDown .4s cubic-bezier(.34, 1.2, .64, 1) both;
}

.nav-link {
    position: relative;
    text-decoration: none;
    cursor: pointer;
    font-size: .875rem;
    font-weight: 500;
    padding: .4rem .1rem;
    transition: color .2s ease;
}

.nav-link::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 0;
    width: 0%;
    height: 2px;
    background: var(--green);
    border-radius: 100px;
    transition: width .25s cubic-bezier(.4, 0, .2, 1);
}

.nav-link:hover::after,
.nav-link.active::after {
    width: 100%;
}

.nav-link.active {
    color: var(--green) !important;
    font-weight: 600 !important;
}

.nav-link:hover {
    color: var(--text) !important;
}

.nav-logo-icon {
    transition: transform .4s cubic-bezier(.34, 1.56, .64, 1);
}

.nav-logo-icon:hover {
    transform: rotate(180deg) scale(1.1);
}

.nav-cta-btn {
    position: relative;
    overflow: hidden;
    transition: transform .2s ease, box-shadow .2s ease !important;
}

.nav-cta-btn:hover {
    transform: translateY(-1px) !important;
    box-shadow: 0 4px 20px rgba(94, 196, 212, .35) !important;
    animation: btnPulse .6s ease !important;
}

.nav-avatar {
    transition: all .2s ease;
    animation: avatarGlow 3s ease-in-out infinite;
}

.nav-avatar:hover {
    transform: scale(1.05) !important;
}

.nav-wishlist-btn {
    transition: all .2s ease !important;
}

.nav-wishlist-btn:hover {
    transform: scale(1.08) translateY(-1px) !important;
    border-color: var(--green) !important;
    color: var(--text) !important;
}

/* -- SITE-WIDE INTERACTION ANIMATIONS -- */
.page-section {
    animation: pageEnter .5s ease both;
}

.btn-primary-anim {
    transition: all .2s cubic-bezier(.34, 1.2, .64, 1) !important;
}

.btn-primary-anim:hover {
    transform: translateY(-2px) !important;
    box-shadow: 0 6px 24px rgba(94, 196, 212, .3) !important;
}

.btn-primary-anim:active {
    transform: translateY(0) scale(.97) !important;
}

.item-card-wrap {
    transition: transform .25s cubic-bezier(.34, 1.2, .64, 1), box-shadow .25s ease, border-color .25s ease !important;
}

.item-card-wrap:hover {
    transform: translateY(-6px) scale(1.015) !important;
    box-shadow: 0 16px 48px rgba(0, 0, 0, .5), 0 0 0 1px rgba(94, 196, 212, .2) !important;
    border-color: #3ba8c455 !important;
}

.cert-card-wrap {
    transition: transform .25s cubic-bezier(.34, 1.2, .64, 1), box-shadow .25s ease !important;
}

.cert-card-wrap:hover {
    transform: translateY(-4px) !important;
    box-shadow: 0 12px 40px rgba(94, 196, 212, .12) !important;
}

.step-card {
    transition: transform .25s ease, box-shadow .25s ease, border-color .25s ease !important;
}

.step-card:hover {
    transform: translateY(-4px) !important;
    box-shadow: 0 12px 30px rgba(0, 0, 0, .4) !important;
    border-color: #3ba8c444 !important;
}

.float-card {
    animation: floatY 4s ease-in-out infinite;
}

.float-card:nth-child(2) {
    animation-delay: 1.3s;
}

.float-card:nth-child(3) {
    animation-delay: 2.6s;
}

/* Hamburger bar animation */
.hamburger-bar {
    display: block;
    width: 20px;
    height: 2px;
    border-radius: 2px;
    transition: all .3s cubic-bezier(.4, 0, .2, 1);
}

.hamburger-open .bar1 {
    transform: translateY(7px) rotate(45deg);
}

.hamburger-open .bar2 {
    opacity: 0;
    transform: scaleX(0);
}

.hamburger-open .bar3 {
    transform: translateY(-7px) rotate(-45deg);
}

/* Mobile menu */
@keyframes mobileMenuIn {
    from {
        opacity: 0;
        transform: translateY(-8px)
    }

    to {
        opacity: 1;
        transform: translateY(0)
    }
}

.mobile-menu-link {
    transition: all .15s ease;
    border-left: 2px solid transparent !important;
}

.mobile-menu-link:hover {
    padding-left: 1.5rem !important;
    border-left-color: var(--green) !important;
    color: var(--text) !important;
    background: var(--surface) !important;
}

/* Glowing bottom accent on nav */
.nav-glow-line {
    animation: glowLine 3s ease-in-out infinite;
}

/* ==========================================
     SECTION GRAPHIC ENHANCEMENTS
  ========================================== */
@keyframes stepNumPop {
    0% {
        transform: scale(.8);
        opacity: 0
    }

    70% {
        transform: scale(1.1)
    }

    100% {
        transform: scale(1);
        opacity: 1
    }
}

@keyframes sdgPing {

    0%,
    100% {
        box-shadow: 0 0 0 0 rgba(94, 196, 212, .35)
    }

    50% {
        box-shadow: 0 0 0 12px rgba(94, 196, 212, 0)
    }
}

@keyframes borderGlow {

    0%,
    100% {
        border-color: #3ba8c433
    }

    50% {
        border-color: #3ba8c488
    }
}

@keyframes certFloat {

    0%,
    100% {
        transform: translateY(0) rotate(-.4deg)
    }

    50% {
        transform: translateY(-10px) rotate(.4deg)
    }
}

@keyframes gridPulse {

    0%,
    100% {
        opacity: .04
    }

    50% {
        opacity: .10
    }
}

@keyframes shimmerMove {
    0% {
        background-position: -200% 0
    }

    100% {
        background-position: 200% 0
    }
}

@keyframes iconBounce {

    0%,
    100% {
        transform: translateY(0)
    }

    40% {
        transform: translateY(-5px)
    }

    70% {
        transform: translateY(-2px)
    }
}

.grid-bg {
    background-image:
        linear-gradient(rgba(94, 196, 212, .055) 1px, transparent 1px),
        linear-gradient(90deg, rgba(94, 196, 212, .055) 1px, transparent 1px);
    background-size: 56px 56px;
    animation: gridPulse 7s ease-in-out infinite;
}

.step-card-inner {
    position: relative;
    overflow: hidden;
}

.step-card-inner::before {
    content: '';
    position: absolute;
    top: -40px;
    right: -40px;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(94, 196, 212, .07) 0%, transparent 70%);
    transition: transform .5s ease, opacity .5s ease;
    opacity: .6;
}

.step-card:hover .step-card-inner::before {
    transform: scale(2.2);
    opacity: 1;
}

.sdg-goal-row {
    transition: all .3s cubic-bezier(.34, 1.2, .64, 1) !important;
    position: relative;
    overflow: hidden;
}

.sdg-goal-row::after {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: linear-gradient(180deg, var(--green), var(--lime));
    transform: scaleY(0);
    transform-origin: bottom;
    transition: transform .35s ease;
}

.sdg-goal-row:hover::after {
    transform: scaleY(1);
}

.sdg-goal-row:hover {
    transform: translateX(5px) !important;
    border-color: #3ba8c466 !important;
}

.sdg-icon-box {
    animation: sdgPing 4s ease-in-out infinite;
}

.cert-preview-card {
    animation: certFloat 6s ease-in-out infinite;
}

.cert-preview-card:hover {
    animation-play-state: paused;
}

.item-card-wrap {
    transition: transform .3s cubic-bezier(.34, 1.2, .64, 1), box-shadow .3s ease, border-color .3s ease !important;
    position: relative;
}

.item-card-wrap::before {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: 14px;
    z-index: 0;
    background: linear-gradient(135deg, rgba(94, 196, 212, .04) 0%, transparent 55%);
    opacity: 0;
    transition: opacity .3s ease;
    pointer-events: none;
}

.item-card-wrap:hover::before {
    opacity: 1;
}

.cert-glow-border {
    animation: borderGlow 3s ease-in-out infinite;
}

.step-icon-bounce:hover {
    animation: iconBounce .5s ease both;
    display: inline-block;
}

.shimmer-text {
    background: linear-gradient(90deg, var(--text) 0%, var(--green) 40%, var(--text) 60%, var(--text) 100%);
    background-size: 200% auto;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: shimmerMove 4s linear infinite;
}

@media(max-width:900px) {
    .col-4 {
        grid-template-columns: 1fr 1fr !important
    }

    .col-3 {
        grid-template-columns: 1fr 1fr !important
    }

    .col-2-wide {
        grid-template-columns: 1fr !important
    }

    .donate-two-col {
        grid-template-columns: 1fr !important
    }

    .admin-two-col {
        grid-template-columns: 1fr !important
    }

    .profile-header {
        grid-template-columns: auto 1fr !important;
        gap: 1rem !important
    }

    .profile-stats {
        display: flex !important;
        gap: 1.5rem !important;
        flex-wrap: wrap !important;
        grid-column: 1/-1 !important
    }

    .sdg-grid {
        grid-template-columns: 1fr !important;
        gap: 2rem !important
    }

    .filter-panel {
        grid-template-columns: 1fr 1fr !important
    }
}

/* -- Nav responsive -- */
@media(max-width:820px) {
    .nav-desktop {
        display: none !important
    }

    .nav-mobile {
        display: flex !important
    }

    .nav-brand-ext {
        display: none !important
    }
}

@media(min-width:821px) and (max-width:1060px) {
    .nav-link {
        padding: .4rem .6rem !important;
        font-size: .82rem !important;
    }
}

@media(max-width:640px) {
    .col-4 {
        grid-template-columns: 1fr !important
    }

    .col-3 {
        grid-template-columns: 1fr !important
    }

    .col-2 {
        grid-template-columns: 1fr !important
    }

    .col-2-wide {
        grid-template-columns: 1fr !important
    }

    .donate-two-col {
        grid-template-columns: 1fr !important
    }

    .admin-two-col {
        grid-template-columns: 1fr !important
    }

    .sdg-grid {
        grid-template-columns: 1fr !important;
        gap: 1.5rem !important
    }

    .hide-mobile {
        display: none !important
    }

    .hero-section {
        padding: 6rem 1.25rem 3rem !important;
        min-height: auto !important
    }

    .hero-title {
        font-size: clamp(2.2rem, 10vw, 3.5rem) !important
    }

    .hero-btns {
        flex-direction: column !important;
        align-items: stretch !important;
        gap: .75rem !important
    }

    .hero-btns button,
    .hero-btns a {
        width: 100% !important;
        justify-content: center !important
    }

    .stats-grid {
        grid-template-columns: repeat(2, 1fr) !important
    }

    .stats-grid>div {
        border-right: none !important;
        border-bottom: 1px solid var(--border) !important
    }

    .stats-grid>div:nth-child(odd) {
        border-right: 1px solid var(--border) !important
    }

    .stats-grid>div:nth-child(3),
    .stats-grid>div:nth-child(4) {
        border-bottom: none !important
    }

    .section-pad {
        padding: 3.5rem 1.25rem !important
    }

    .section-title {
        font-size: clamp(1.6rem, 7vw, 2.2rem) !important
    }

    .hiw-grid {
        grid-template-columns: 1fr 1fr !important
    }

    .cert-preview {
        padding: 1.5rem !important
    }

    .donate-form-pad {
        padding: 1.5rem !important
    }

    .filter-bar {
        flex-wrap: wrap !important;
        gap: .5rem !important
    }

    .filter-bar input {
        min-width: 100% !important;
        order: -1 !important
    }

    .filter-panel {
        grid-template-columns: 1fr !important
    }

    .profile-header {
        grid-template-columns: 1fr !important;
        text-align: center !important
    }

    .profile-avatar {
        margin: 0 auto !important
    }

    .profile-stats {
        justify-content: center !important
    }

    .profile-tabs {
        overflow-x: auto !important;
        white-space: nowrap !important
    }

    .cert-card {
        flex-direction: column !important;
        gap: .75rem !important
    }

    .milestone-row {
        grid-template-columns: 100px 1fr !important;
        gap: .5rem !important;
        font-size: .78rem !important
    }

    .milestone-header {
        display: none !important
    }

    .milestone-desktop-row {
        display: none !important
    }

    .milestone-mobile-card {
        display: flex !important
    }

    .kpi-grid {
        grid-template-columns: 1fr 1fr !important
    }

    .verify-row-inner {
        grid-template-columns: auto 1fr !important
    }

    .verify-row-btn {
        flex-direction: column !important
    }

    .form-grid {
        grid-template-columns: 1fr !important
    }

    .hub-grid {
        grid-template-columns: 1fr !important
    }

    .roles-grid {
        grid-template-columns: 1fr !important
    }

    .steps-grid {
        grid-template-columns: 1fr !important
    }

    .hiw-cta {
        flex-direction: column !important;
        align-items: stretch !important
    }

    .hiw-cta button {
        width: 100% !important;
        justify-content: center !important
    }

    footer.site-footer .footer-top {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: .75rem !important;
        padding: 1.5rem 1.25rem !important
    }

    .footer-bottom-row {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: .35rem !important;
        padding: 1rem 1.25rem !important
    }

    .footer-bottom-row>div:last-child {
        text-align: left !important
    }

    .modal-inner {
        padding: 1.5rem !important
    }

    .detail-grid {
        grid-template-columns: 1fr !important
    }
}

@media(max-width:400px) {
    .hiw-grid {
        grid-template-columns: 1fr !important
    }

    .kpi-grid {
        grid-template-columns: 1fr !important
    }
}

/* ==========================================
     PREMIUM DESIGN TOKENS
  ========================================== */

/* Glassmorphism utility */
.glass {
    background: rgba(15,23,42,.65) !important;
    backdrop-filter: blur(16px) saturate(1.3) !important;
    border: 1px solid rgba(30,41,69,.6) !important;
}

/* Enhanced focus states */
input:focus, select:focus, textarea:focus {
    border-color: var(--green) !important;
    outline: none;
    box-shadow: 0 0 0 3px rgba(94,196,212,.12), 0 0 20px rgba(94,196,212,.06) !important;
}

/* Premium gradient text */
.gradient-text {
    background: linear-gradient(135deg, #5ec4d4 0%, #4ecdc4 50%, #7ed8d0 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

/* Enhanced stat counter */
.stat-counter {
    background: linear-gradient(180deg, rgba(94,196,212,.08) 0%, transparent 100%);
    position: relative;
}

.stat-counter::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 20%;
    right: 20%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94,196,212,.2), transparent);
}

/* Card inner glow */
.card-glow {
    position: relative;
    overflow: hidden;
}

.card-glow::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94,196,212,.3), transparent);
    opacity: 0;
    transition: opacity .3s ease;
}

.card-glow:hover::before {
    opacity: 1;
}

/* Enhanced item card emoji area */
.item-emoji-area {
    background: linear-gradient(135deg, rgba(13,24,41,.9) 0%, rgba(6,13,26,.95) 100%) !important;
    position: relative;
    overflow: hidden;
}

.item-emoji-area::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(circle at 30% 40%, rgba(94,196,212,.08) 0%, transparent 60%);
    pointer-events: none;
}

.item-emoji-area::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 40%;
    background: linear-gradient(180deg, transparent, rgba(15,23,41,.5));
    pointer-events: none;
}

/* Premium button glow on hover */
.btn-glow {
    position: relative;
    overflow: hidden;
}

.btn-glow::after {
    content: '';
    position: absolute;
    inset: -2px;
    border-radius: inherit;
    background: linear-gradient(135deg, rgba(94,196,212,.4), rgba(78,205,196,.4));
    z-index: -1;
    opacity: 0;
    filter: blur(12px);
    transition: opacity .3s ease;
}

.btn-glow:hover::after {
    opacity: 1;
}

/* Section separator with glow */
.section-separator {
    height: 1px;
    border: none;
    background: linear-gradient(90deg, transparent 5%, rgba(30,41,69,.8) 30%, rgba(94,196,212,.2) 50%, rgba(30,41,69,.8) 70%, transparent 95%);
}

/* Premium footer */
.premium-footer {
    background: linear-gradient(180deg, var(--surface) 0%, rgba(6,10,18,.98) 100%) !important;
    position: relative;
}

.premium-footer::before {
    content: '';
    position: absolute;
    top: 0;
    left: 10%;
    right: 10%;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(94,196,212,.3), transparent);
}

/* Stats cell enhanced */
.stats-cell-hover {
    transition: all .3s ease;
    cursor: default;
    position: relative;
}

.stats-cell-hover::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(94,196,212,.04) 0%, transparent 60%);
    opacity: 0;
    transition: opacity .3s ease;
}

.stats-cell-hover:hover::before {
    opacity: 1;
}

/* Smooth scale on interactive elements */
::selection {
    background: rgba(94,196,212,.3);
    color: #e8f4f8;
}

/* ==========================================
     GLACIER THEME SPECIALS
  ========================================== */

/* Frost shimmer - subtle horizontal light sweep */
@keyframes frostShimmer {
    0% { background-position: -200% 0; }
    100% { background-position: 200% 0; }
}

/* Aurora gradient shift */
@keyframes auroraShift {
    0%, 100% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
}

/* Glacier card with frosted glass border */
.glacier-card {
    background: rgba(12,25,38,.7) !important;
    backdrop-filter: blur(12px) saturate(1.2);
    border: 1px solid rgba(94,196,212,.12) !important;
    box-shadow: 0 4px 24px rgba(0,0,0,.3), inset 0 1px 0 rgba(94,196,212,.06);
}

.glacier-card:hover {
    border-color: rgba(94,196,212,.25) !important;
    box-shadow: 0 12px 48px rgba(0,0,0,.4), inset 0 1px 0 rgba(94,196,212,.1), 0 0 30px rgba(94,196,212,.05) !important;
}

/* Frosted divider */
.frost-divider {
    height: 1px;
    background: linear-gradient(90deg, transparent 5%, rgba(94,196,212,.15) 30%, rgba(78,205,196,.2) 50%, rgba(94,196,212,.15) 70%, transparent 95%);
}

/* Icy text glow */
.ice-glow {
    text-shadow: 0 0 20px rgba(94,196,212,.3), 0 0 40px rgba(78,205,196,.1);
}

/* Aurora border animation */
.aurora-border {
    border-image: linear-gradient(135deg, rgba(94,196,212,.3), rgba(78,205,196,.4), rgba(94,196,212,.3)) 1;
}

/* Glacier selection */
::selection {
    background: rgba(94,196,212,.3);
    color: #e8f4f8;
}

`;

// --- DATA -----------------------------------------------------
const INITIAL_ITEMS=[ {
    id: 1, emoji:'📚', cat:'Books', title:'Data Structures & Algorithms — Cormen CLRS', donor:"Priya Gogoi · CSE '23", dept:'CSE', cond:'Very Good', price:0, status:'Available', rating:4.8, reviews:12, tags:['algorithms', 'sem5', 'cse'], desc:'The gold-standard DSA textbook. 3rd edition, light annotations in first 3 chapters only. All pages intact. Perfect for CSE 3rd-4th year.'
}

,
{
id: 2, emoji:'📗', cat:'Books', title:'Engineering Mathematics Vol. I & II', donor:"Ananya Das · ME '24", dept:'ME', cond:'Good', price:0, status:'Available', rating:4.5, reviews:8, tags:['maths', 'sem1', 'sem2'], desc:'Complete set of both volumes. Minor wear on cover, all content clear and readable.'
}

,
{
id: 3, emoji:'📘', cat:'Books', title:'Signals & Systems — Oppenheim', donor:"Barasha Das · ETE '23", dept:'ETE', cond:'Good', price:0, status:'Available', rating:4.6, reviews:6, tags:['signals', 'ete', 'sem4'], desc:'Classic S&S textbook. 2nd edition. Some highlighting in chapters 3 and 5.'
}

,
{
id: 4, emoji:'📙', cat:'Books', title:'Fluid Mechanics — R.K. Bansal', donor:"Subham Nath · ME '23", dept:'ME', cond:'Very Good', price:0, status:'Exchanged', rating:4.9, reviews:14, tags:['fluid', 'me', 'sem4'], desc:'Excellent condition. All practice problems solved in notebook (not in book).'
}

,
{
id: 5, emoji:'📒', cat:'Books', title:'Basic Electrical Engineering — D.C. Kulshreshtha', donor:"Dipankar Nath · EE '24", dept:'EE', cond:'Good', price:0, status:'Available', rating:4.3, reviews:5, tags:['electrical', 'sem2'], desc:'Solid textbook for first-year electrical fundamentals.'
}

,
{
id: 6, emoji:'📓', cat:'Books', title:'Chemical Process Principles — Hougen & Watson', donor:"Rima Hazarika · Chemical '23", dept:'Chemical', cond:'Good', price:0, status:'Available', rating:4.4, reviews:4, tags:['chemical', 'sem5'], desc:'Complete with solved examples in margin. Good for exam prep.'
}

,
{
id: 7, emoji:'📔', cat:'Books', title:'Theory of Machines — S.S. Rattan', donor:"Rajib Saikia · ME '24", dept:'ME', cond:'Very Good', price:0, status:'Available', rating:4.7, reviews:9, tags:['machines', 'me', 'sem5'], desc:'Near-mint condition. Used for one semester only.'
}

,
{
id: 8, emoji:'📐', cat:'Drawing Instruments', title:'Drawing Instrument Box (Rotring)', donor:"Rohit Sharma · CSE '24", dept:'CSE', cond:'Good', price:80, status:'Available', rating:4.6, reviews:7, tags:['drawing', 'sem1'], desc:'Full Rotring set: compass, divider, ruling pen. All pieces present. Minor scuffs on case.'
}

,
{
id: 9, emoji:'📏', cat:'Drawing Instruments', title:'Drafter + Set Square + T-Scale Bundle', donor:"Puja Roy · CE '24", dept:'CE', cond:'Good', price:120, status:'Available', rating:4.5, reviews:5, tags:['drafter', 'civil', 'sem1'], desc:'Complete drafting bundle. T-square has small crack at base (non-functional impact). Set squares and drafter in excellent shape.'
}

,
{
id: 10, emoji:'🔺', cat:'Drawing Instruments', title:'Set Square Pair (30-60 & 45°)', donor:"Himanshu Borah · ETE '24", dept:'ETE', cond:'Excellent', price:40, status:'Available', rating:5.0, reviews:3, tags:['setsquare', 'drawing'], desc:'Essentially new. Used only for first-year drawing lab. Clear acrylic, no scratches.'
}

,
{
id: 11, emoji:'📏', cat:'Drawing Instruments', title:'Compass & Divider Set', donor:"Mridusmita Kalita · CE '23", dept:'CE', cond:'Very Good', price:60, status:'Available', rating:4.8, reviews:6, tags:['compass', 'drawing'], desc:'Precision compass and divider set. Smooth action, holds setting well.'
}

,
{
id: 12, emoji:'📏', cat:'Drawing Instruments', title:'Protractor + Scale + Drawing Clips Kit', donor:"Pronob Gogoi · ME '24", dept:'ME', cond:'Good', price:30, status:'Available', rating:4.2, reviews:4, tags:['protractor', 'drawing'], desc:'Basic drawing accessories bundle. All items functional.'
}

,
{
id: 13, emoji:'🧥', cat:'Workshop Coat', title:'Workshop Coat — Size M', donor:"Sneha Kalita · CSE '23", dept:'CSE', cond:'Good', price:50, status:'Available', rating:4.4, reviews:5, tags:['workshop', 'coat'], desc:'Clean white workshop coat, size M. Washed twice. No stains. All buttons intact.'
}

,
{
id: 14, emoji:'🧥', cat:'Workshop Coat', title:'Workshop Coat — Size L', donor:"Arjun Bora · ETE '24", dept:'ETE', cond:'Very Good', price:50, status:'Available', rating:4.7, reviews:4, tags:['workshop', 'coat'], desc:'Very good condition, size L. Barely worn — missed most workshops senior year.'
}

,
{
id: 15, emoji:'🧥', cat:'Workshop Coat', title:'Workshop Coat — Size S', donor:"Barasha Das · Chemical '23", dept:'Chemical', cond:'Good', price:50, status:'Pending', rating:4.3, reviews:2, tags:['workshop', 'coat'], desc:'Pending MSSC verification.'
}

,
{
id: 16, emoji:'🔢', cat:'Calculator', title:'Casio fx-991EX ClassWiz Scientific Calculator', donor:"Ankur Das · EE '24", dept:'EE', cond:'Excellent', price:200, status:'Available', rating:4.9, reviews:18, tags:['calculator', 'casio', 'fx991'], desc:'Top-of-line scientific calculator. Perfect working condition. All functions tested. Solar + battery powered. Original cover included.'
}

,
{
id: 17, emoji:'🔢', cat:'Calculator', title:'Casio fx-82MS Scientific Calculator', donor:"Parishmita Bora · IPE '23", dept:'IPE', cond:'Good', price:120, status:'Available', rating:4.5, reviews:8, tags:['calculator', 'casio'], desc:'Reliable workhorse. Battery replaced recently. Good for all engineering exams.'
}

,
{
id: 18, emoji:'💻', cat:'Laptops & Devices', title:'Laptop — Dell Inspiron 15 (i5, 8GB RAM)', donor:"Ratul Gogoi · CSE '22", dept:'CSE', cond:'Good', price:18000, status:'Available', rating:4.2, reviews:3, tags:['laptop', 'dell', 'cse'], desc:'Good working condition. Battery holds ~3 hours. Windows 11 installed, clean install. Charger included.'
}

,
{
id: 19, emoji:'📱', cat:'Laptops & Devices', title:'Android Phone — Redmi Note 11', donor:"Priya Gogoi · MCA '23", dept:'MCA', cond:'Good', price:6000, status:'Pending', rating:4.1, reviews:2, tags:['phone', 'redmi'], desc:'6GB RAM, 64GB storage. Good condition, minor screen scratch.'
}

,
{
id: 20, emoji:'📱', cat:'Laptops & Devices', title:'Tablet — Samsung Galaxy Tab A7', donor:"Himanshu Borah · ETE '24", dept:'ETE', cond:'Very Good', price:8500, status:'Available', rating:4.6, reviews:5, tags:['tablet', 'samsung'], desc:'Very good condition. Used mainly for reading and notes. Comes with original charger and basic case.'
}

,
];

const USERS= {
    coordinator: {
        name: 'Priyanuj Das', initials:'PD', dept:'CSE', year:'4th Year', roll:'21CSE042', email:'priyanuj@aec.ac.in', role:'coordinator', roleLabel:'MSSC Coordinator', donated:3, received:1, certs:4, totalExchanges:3
    }

    ,
    senior: {
        name: 'Rohit Sharma', initials:'RS', dept:'CSE', year:'3rd Year', roll:'22CSE018', email:'rohit@aec.ac.in', role:'senior', roleLabel:'Senior Student', donated:2, received:0, certs:2, totalExchanges:2
    }

    ,
    junior: {
        name: 'Ankur Gogoi', initials:'AG', dept:'CSE', year:'2nd Year', roll:'24CSE071', email:'ankur@aec.ac.in', role:'junior', roleLabel:'Junior Student', donated:0, received:3, certs:3, totalExchanges:3
    }

    ,
}

;

// --- EXCHANGE HISTORY (per user) -----------------------------
// Each completed exchange that contributes to impact score
const INITIAL_HISTORY= {
    coordinator: [ {
        id: 'TXN-001', date:'12 Jan 2026', emoji:'📚', title:'Data Structures — Cormen CLRS', category:'Textbooks', condition:'Very Good', role:'donor', recipient:'Ankur Gogoi · CSE 2nd Year', rating:4.9
    }

    ,
    {
    id: 'TXN-002', date:'08 Feb 2026', emoji:'🔬', title:'Digital Multimeter (UT-33C)', category:'Lab Equipment', condition:'Excellent', role:'donor', recipient:'Rima Bordoloi · ECE 1st Year', rating:4.7
}

,
{
id: 'TXN-003', date:'22 Nov 2025', emoji:'📐', title:'Drawing Instruments Set', category:'Tools', condition:'Good', role:'recipient', donor:'Rohit Sharma · CSE 4th Year', rating:4.8
}

,
],
senior: [ {
    id: 'TXN-004', date:'15 Jan 2026', emoji:'📗', title:'Engineering Mathematics Vol I', category:'Textbooks', condition:'Good', role:'donor', recipient:'Priya Das · ME 1st Year', rating:4.5
}

,
{
id: 'TXN-005', date:'20 Feb 2026', emoji:'📐', title:'Compass & Divider Set', category:'Tools', condition:'Very Good', role:'donor', recipient:'Rahul Nath · CE 2nd Year', rating:4.8
}

,
],
junior: [ {
    id: 'TXN-006', date:'10 Dec 2025', emoji:'📚', title:'Signals & Systems — Oppenheim', category:'Textbooks', condition:'Good', role:'recipient', donor:'Barasha Das · ETE 3rd Year', rating:4.6
}

,
{
id: 'TXN-007', date:'18 Jan 2026', emoji:'🔢', title:'Casio fx-82MS Calculator', category:'Calculators', condition:'Good', role:'recipient', donor:'Parishmita Bora · IPE 3rd Year', rating:4.5
}

,
{
id: 'TXN-008', date:'05 Feb 2026', emoji:'🧥', title:'Workshop Coat — Size M', category:'Tools', condition:'Excellent', role:'recipient', donor:'Sneha Kalita · CSE 3rd Year', rating:4.4
}

,
],
}

;

// --- CALCULATE IMPACT SCORE ENGINE ---------------------------
//
// Implements the MSSC sustainability weighting formula:
//   Score = (basePts × roleMultiplier) + conditionBonus + jitter
//
// Category weights (Lifecycle Value × Reusability Index):
//   Lab Equipment  → 25 pts  (highest impact)
//   Tools          → 20 pts  (drawing instruments, workshop gear)
//   Textbooks      → 15 pts
//   Calculators    → 10 pts  (minor devices)
//
// Role multiplier:
//   Donor (Senior) → ×1.2  (rewards circular supply)
//   Recipient      → ×1.0
//
// Quality bonus (MSSC physical verification):
//   "Excellent" or "Like New" → +5 pts
//
const CATEGORY_BASE_POINTS= {
    'Lab Equipment': 25,
        'Tools': 20,
        'Textbooks': 15,
        'Calculators': 10,
}

;

const CONDITION_BONUS_ELIGIBLE=['Excellent',
'Like New'];

const calculateImpactScore=({
    category, condition, role

})=> {
    const base=CATEGORY_BASE_POINTS[category] !==undefined ? CATEGORY_BASE_POINTS[category]: 15;
    const roleMultiplier=role==='donor' ? 1.2: 1.0;
    const conditionBonus=CONDITION_BONUS_ELIGIBLE.includes(condition) ? 5: 0;
    // Small deterministic jitter (±2) for authenticity — seeded by category length
    const jitter=((base % 3) - 1);
    const raw=(base * roleMultiplier)+conditionBonus+jitter;
    return Math.round(raw);
}

;

// Build full cert objects from exchange history, driven by calculateImpactScore
const buildCertsFromHistory=(userRole, history)=> {
    const TIER_THRESHOLDS=[ {
        min: 1, max:9, tier:'Standard', icon:'🌱', color:'#5ec4d4', label:'Sustainability Contributor'
    }

    ,
    {
    min: 10, max:24, tier:'Silver', icon:'⭐', color:'#7ba3b0', label:'Sustainability Leader'
}

,
{
min: 25, max:Infinity, tier:'Golden', icon:'🏆', color:'#fbbf24', label:'Sustainability Champion'
}

,
];
const getTier=(exchangeNum)=>TIER_THRESHOLDS.find(t=> exchangeNum >=t.min && exchangeNum <=t.max) || TIER_THRESHOLDS[0];

return history.map((txn, idx)=> {
        const score=calculateImpactScore({
            category: txn.category, condition: txn.condition, role: txn.role
        });
    const exchNum=idx + 1;
    const tierInfo=getTier(exchNum);
    const sdgTag=txn.role==='donor' ? 'SDG 12' : 'SDG 4';
    const roleLabel=txn.role==='donor' ? 'Donor' : 'Recipient';

    return {

        id: txn.id,
        title: 'Sustainability Impact Certificate',
        sub: roleLabel + ' · Exchange #' + exchNum,
        meta: 'Issued by MSSC · AEC · ' + txn.date,
        tags: [sdgTag, roleLabel, txn.category, 'MSSC Verified'],
        score,
        tier: tierInfo.tier,
        icon: tierInfo.icon,
        color: tierInfo.color,
        tierLabel:tierInfo.label,
        // breakdown shown in the card
        breakdown: {
            base: CATEGORY_BASE_POINTS[txn.category] !==undefined ? CATEGORY_BASE_POINTS[txn.category] : 15,
            roleMultiplier: txn.role==='donor' ? 1.2 : 1.0,
            conditionBonus: CONDITION_BONUS_ELIGIBLE.includes(txn.condition) ? 5 : 0,
            category: txn.category,
            condition: txn.condition,
            role: txn.role,
        }

        ,
        progress: {
            val: exchNum, max:10, label:'Exchanges until Silver'
        }

        ,
        txn,
    }

    ;
});
}

;

// Milestone thresholds used by the progress panel
const MILESTONES=[ {
    exchanges: 1, tier:'Standard', icon:'🌱', color:'#5ec4d4', label:'Sustainability Contributor'
}

,
{
exchanges: 10, tier:'Silver', icon:'⭐', color:'#7ba3b0', label:'Sustainability Leader'
}

,
{
exchanges: 25, tier:'Golden', icon:'🏆', color:'#fbbf24', label:'Sustainability Champion'
}

,
];

const INITIAL_FEED=[ '🎓 Priya Gogoi donated CLRS to Ankur Gogoi · 2 min ago',
'🏆 Certificate #RC-127 issued to Rimal Bordoloi · 8 min ago',
'✅ Drawing Instruments Set verified by MSSC · 14 min ago',
'📘 Himanshu Borah requested Signals & Systems · 22 min ago',
'🔄 Fluid Mechanics exchanged — loop closed · 35 min ago',
'🌱 Rajib Saikia earned Sustainability Contributor badge · 51 min ago',
'📦 Samsung Tablet added to MSSC shelf · 1h ago',
'🎓 3 new items listed by seniors today · 2h ago',
];


// --- PRIMITIVES -----------------------------------------------
const s= {
    bg: '#050b12', surface:'#081420', card:'#0c1926', cardElevated:'#112030',
    border:'#14303e', borderBright:'#1e4050',
    green:'#5ec4d4', greenDim:'#3ba8c418', greenGlow:'#3ba8c430',
    lime:'#4ecdc4', text:'#e8f4f8', textSecondary:'#b8d8e4', muted:'#6a9baa',
    amber:'#fbbf24', red:'#f87171', blue:'#5ec4d4',
}

;

const BtnPrimary=({
    children, onClick, style= {}

    , disabled=false

})=>(<button onClick= {
        onClick
    }

    disabled= {
        disabled
    }

    style= {
            {
            display:'inline-flex', alignItems:'center', gap:'.5rem', background:disabled?s.border:'linear-gradient(135deg,#5ec4d4,#4ecdc4)', color:disabled?s.muted:'#050b12', fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:'.95rem', padding:'.9rem 2.2rem', borderRadius:'10px', border:'none', cursor:disabled?'not-allowed':'pointer', transition:'all .25s cubic-bezier(.34,1.2,.64,1)', opacity:disabled?0.6:1, boxShadow:disabled?'none':'0 2px 12px rgba(94,196,212,.2)', letterSpacing:'.01em', ...style
        }
    }

    onMouseEnter= {
        e=> {
            if( !disabled) {
                e.currentTarget.style.background='linear-gradient(135deg,#4ecdc4,#5cc4b8)'; e.currentTarget.style.transform='translateY(-3px) scale(1.02)'; e.currentTarget.style.boxShadow='0 12px 40px rgba(94,196,212,.3), 0 0 0 1px rgba(78,205,196,.3)';
            }
        }
    }

    onMouseLeave= {
        e=> {
            if( !disabled) {
                e.currentTarget.style.background='linear-gradient(135deg,#5ec4d4,#4ecdc4)'; e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='0 2px 12px rgba(94,196,212,.2)';
            }
        }
    }

    > {
        children
    }

    </button>);

const BtnGhost=({
    children, onClick, style= {}

})=>(<button onClick= {
        onClick
    }

    style= {
            {
            display:'inline-flex', alignItems:'center', gap:'.5rem', background:'rgba(11,17,32,.5)', color:s.text, fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:'.95rem', padding:'.9rem 2.2rem', borderRadius:'10px', border:'1px solid ' + s.border, cursor:'pointer', transition:'all .25s cubic-bezier(.34,1.2,.64,1)', backdropFilter:'blur(8px)', ...style
        }
    }

    onMouseEnter= {
        e=> {
            e.currentTarget.style.borderColor='rgba(94,196,212,.4)'; e.currentTarget.style.background='rgba(59,168,196,.08)'; e.currentTarget.style.transform='translateY(-3px)'; e.currentTarget.style.boxShadow='0 8px 30px rgba(0,0,0,.3), 0 0 0 1px rgba(94,196,212,.15)';
        }
    }

    onMouseLeave= {
        e=> {
            e.currentTarget.style.borderColor=s.border; e.currentTarget.style.background='rgba(11,17,32,.5)'; e.currentTarget.style.transform=''; e.currentTarget.style.boxShadow='';
        }
    }

    > {
        children
    }

    </button>);

const SectionTag=({
    children

})=>(<div className="section-tag-line" style= {
            {
            fontSize:'.75rem', letterSpacing:'.12em', textTransform:'uppercase', color:s.green, fontWeight:700, marginBottom:'1rem', display:'inline-block'
        }
    }

    > {
        children
    }

    </div>);

const SectionTitle=({
    children, style= {}

})=>(<h2 style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'clamp(2rem,4vw,3rem)', fontWeight:800, letterSpacing:'-.03em', lineHeight:1.1, marginBottom:'1rem', ...style
        }
    }

    > {
        children
    }

    </h2>);

const roleBadgeStyle= {
    coordinator: {
        background: '#c084fc22', border:'1px solid #c084fc44', color:'#c084fc'
    }

    ,
    senior: {
        background: '#3ba8c422', border:'1px solid #3ba8c444', color:s.green
    }

    ,
    junior: {
        background: '#5ec4d422', border:'1px solid #5ec4d444', color:s.blue
    }

    ,
}

;

const roleIcons= {
    coordinator: '⚡', senior:'🎓', junior:'📘'
}

;

const RoleBadge=({
    role, label

})=>(<span style= {
            {
            display:'inline-flex', alignItems:'center', gap:'.4rem', padding:'.3rem .85rem', borderRadius:'100px', fontSize:'.75rem', fontWeight:700, letterSpacing:'.05em', textTransform:'uppercase', ...roleBadgeStyle[role]
        }
    }

    > {
        roleIcons[role]
    }

        {
        label
    }

    </span>);

// --- STAR RATING ----------------------------------------------
const StarDisplay=({
    rating, size='.9rem', count=null

})=>(<div style= {
            {
            display:'flex', alignItems:'center', gap:'.25rem'
        }
    }

    > {
        [1, 2, 3, 4, 5].map(i=>(<span key= {
                    i
                }

                style= {
                        {
                        fontSize:size, opacity:i<=Math.round(rating)?1:.25
                    }
                }

                >★</span>))
    }

        {
        count !==null&&<span style= {
                {
                fontSize:'.72rem', color:s.muted, marginLeft:'.2rem'
            }
        }

        >({
            count
        })</span>
}

</div>);

// --- ACTIVITY TICKER -----------------------------------------
function ActivityTicker({
    feed=[]

}) {
    const doubled=[...feed,
    ...feed];

    return (<div style= {
                {
                background:s.surface, borderBottom:'1px solid ' + s.border, padding:'.45rem 0', overflow:'hidden', position:'relative'
            }
        }

        > {
            /* fade edges */
        }

        <div style= {
                {
                position:'absolute', left:0, top:0, bottom:0, width:'60px', background:'linear-gradient(90deg,' + s.surface + ',transparent)', zIndex:2, pointerEvents:'none'
            }
        }

        /> <div style= {
                {
                position:'absolute', right:0, top:0, bottom:0, width:'60px', background:'linear-gradient(-90deg,' + s.surface + ',transparent)', zIndex:2, pointerEvents:'none'
            }
        }

        /> <div className="ticker-track" style= {
                {
                gap:'3rem'
            }
        }

        > {
            doubled.map((item, i)=>(<span key= {
                        i
                    }

                    style= {
                            {
                            fontSize:'.77rem', color:s.muted, flexShrink:0, paddingRight:'3rem'
                        }
                    }

                    > {
                        item
                    }

                    </span>))
        }

        </div> </div>);
}

;

// --- ANNOUNCEMENT BAR ----------------------------------------

// --- TOAST ----------------------------------------------------
function Toast({
    toast

}) {
    if ( !toast) return null;

    return (<div style= {
                {
                position:'fixed', bottom:'2rem', right:'2rem', zIndex:300, background:s.card, border:'1px solid ' + s.green, borderRadius:'12px', padding:'1rem 1.5rem', display:'flex', alignItems:'center', gap:'.75rem', boxShadow:'0 8px 30px #000a, 0 0 0 1px #3ba8c422', maxWidth:'340px', animation:(toast.out?'toastOut':'toastIn') + ' .35s cubic-bezier(.34,1.56,.64,1) both'
            }
        }

        > <span style= {
                {
                fontSize:'1.2rem'
            }
        }

        > {
            toast.icon||'✅'
        }

        </span> <div><div style= {
                {
                fontSize:'.875rem', fontWeight:500
            }
        }

        > {
            toast.text
        }

        </div> {
            toast.sub&&<div style= {
                    {
                    fontSize:'.78rem', color:s.muted, marginTop:'.1rem'
                }
            }

            > {
                toast.sub
            }

            </div>
        }

        </div> </div>);
}

;

// --- ITEM DETAIL MODAL (Sharetribe listing page pattern) ------
function ItemDetailModal({
    item, onClose, onRequest, user, saved, onToggleSave

}) {
    if ( !item) return null;
    const isSaved=saved.includes(item.id);
    const [reviewText,
    setReviewText]=useState('');
    const [reviewRating,
    setReviewRating]=useState(5);
    const [reviewHover,
    setReviewHover]=useState(0);
    const [submittedReview,
    setSubmittedReview]=useState(false);
    const [saveAnim,
    setSaveAnim]=useState(false);

    const handleSave=()=> {
        setSaveAnim(true);
        setTimeout(()=>setSaveAnim(false), 400);
        onToggleSave(item.id);
    }

    ;

    const priceDisplay=item.price===0?'Free Donation':'₹'+item.price.toLocaleString('en-IN');

    const statusColor= {
        Available: s.green, Pending:s.amber, Exchanged:s.blue
    }

    [item.status];

    const statusBg= {
        Available: '#5ec4d420', Pending:'#fbbf2420', Exchanged:'#5ec4d415'
    }

    [item.status];

    return (<div className="modal-overlay" onClick= {
            e=> {
                if(e.target===e.currentTarget)onClose();
            }
        }

        > <div className="modal-box" style= {
                {
                background:s.card, border:'1px solid ' + s.border, borderRadius:'20px', width:'90%', maxWidth:'780px', maxHeight:'90vh', overflow:'auto', position:'relative'
            }
        }

        > {
            /* Header bar */
        }

        <div style= {
                {
                position:'sticky', top:0, background:s.card, borderBottom:'1px solid ' + s.border, padding:'1rem 1.5rem', display:'flex', alignItems:'center', justifyContent:'space-between', zIndex:10
            }
        }

        > <div style= {
                {
                fontSize:'.75rem', color:s.muted, letterSpacing:'.08em', textTransform:'uppercase'
            }
        }

        > {
            item.cat
        }

        </div> <div style= {
                {
                display:'flex', gap:'.5rem', alignItems:'center'
            }
        }

        > <button className= {
            saveAnim?'save-btn-anim':''
        }

        onClick= {
            handleSave
        }

        style= {
                {
                background:isSaved?'#f87171':'none', border:'1px solid ' + (isSaved?'#f87171':'rgba(255,255,255,.1)'), borderRadius:'8px', padding:'.4rem .75rem', cursor:'pointer', display:'flex', alignItems:'center', gap:'.35rem', color:isSaved?'#060d14':s.muted, fontSize:'.8rem', fontWeight:600, transition:'all .2s', fontFamily:"'DM Sans',sans-serif"
            }
        }

        > {
            isSaved?'♥ Saved':'♡ Save'
        }

        </button> <button onClick= {
            onClose
        }

        style= {
                {
                background:'none', border:'1px solid ' + s.border, borderRadius:'8px', padding:'.4rem .8rem', color:s.muted, cursor:'pointer', fontSize:'.9rem', lineHeight:1
            }
        }

        >✕</button> </div> </div> <div className="modal-inner detail-grid" style= {
                {
                display:'grid', gridTemplateColumns:'1fr 1fr', gap:0
            }
        }

        > {
            /* Left — item info */
        }

        <div style= {
                {
                padding:'2rem', borderRight:'1px solid ' + s.border
            }
        }

        > {
            /* Emoji hero */
        }

        <div style= {
                {
                width:'100%', aspectRatio:'4/3', background:'linear-gradient(135deg,#0a1a26,#060d1a)', borderRadius:'12px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'5rem', marginBottom:'1.5rem', border:'1px solid ' + s.border
            }
        }

        > {
            item.emoji
        }

        </div> <div style= {
                {
                display:'flex', alignItems:'center', gap:'.5rem', marginBottom:'.65rem', flexWrap:'wrap'
            }
        }

        > <span style= {
                {
                fontSize:'.75rem', fontWeight:700, padding:'.25rem .7rem', borderRadius:'100px', background:statusBg, color:statusColor, border:'1px solid ' + statusColor + '40'
            }
        }

        > {
            item.status
        }

        </span> <span style= {
                {
                fontSize:'.72rem', color:s.green, background:s.greenDim, borderRadius:'4px', padding:'.15rem .5rem', fontWeight:600
            }
        }

        > {
            item.dept
        }

        </span> <span style= {
                {
                fontSize:'.72rem', color:s.muted
            }
        }

        >· {
            item.cond
        }

        </span> </div> <h2 style= {
                {
                fontFamily:"'Syne',sans-serif", fontSize:'1.25rem', fontWeight:800, lineHeight:1.3, marginBottom:'.75rem'
            }
        }

        > {
            item.title
        }

        </h2> <p style= {
                {
                fontSize:'.85rem', color:s.muted, lineHeight:1.7, marginTop:'1rem', marginBottom:'1rem'
            }
        }

        > {
            item.desc
        }

        </p> {
            /* Tags */
        }

        <div style= {
                {
                display:'flex', gap:'.4rem', flexWrap:'wrap', marginBottom:'1rem'
            }
        }

        > {
            item.tags.map(t=>(<span key= {
                        t
                    }

                    style= {
                            {
                            fontSize:'.68rem', background:s.surface, border:'1px solid ' + s.border, borderRadius:'4px', padding:'.2rem .5rem', color:s.muted
                        }
                    }

                    ># {
                        t
                    }

                    </span>))
        }

        </div> {
            /* Asset tag */
        }

        <div style= {
                {
                display:'flex', alignItems:'center', gap:'.5rem', background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.6rem .9rem'
            }
        }

        > <span style= {
                {
                fontSize:'.68rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:s.muted
            }
        }

        >Asset Tag</span> <span style= {
                {
                fontFamily:'monospace', fontSize:'.78rem', color:s.green, background:'#3b82f210', borderRadius:'4px', padding:'.1rem .4rem'
            }
        }

        >RC- {
            String(item.id).padStart(4, '0')
        }

        </span> <span style= {
                {
                marginLeft:'auto', fontSize:'.72rem', color:s.muted
            }
        }

        >📍 MSSC Shelf</span> </div> </div> {
            /* Right — request panel + reviews */
        }

        <div style= {
                {
                padding:'2rem', display:'flex', flexDirection:'column', gap:'1.5rem'
            }
        }

        > {
            /* Price & CTA */
        }

        <div style= {
                {
                background:s.surface, border:'1px solid ' + s.border, borderRadius:'14px', padding:'1.5rem'
            }
        }

        > <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontSize:'2rem', fontWeight:800, color:item.price===0?s.green:s.text, marginBottom:'.25rem'
            }
        }

        > {
            priceDisplay
        }

        </div> {
            item.price>0&&<div style= {
                    {
                    fontSize:'.75rem', color:s.muted, marginBottom:'1rem'
                }
            }

            >Payable in-person at MSSC Centre</div>
        }

            {
            item.price===0&&<div style= {
                    {
                    fontSize:'.75rem', color:s.muted, marginBottom:'1rem'
                }
            }

            >This item is a free donation</div>
        }

        <div style= {
                {
                display:'flex', flexDirection:'column', gap:'.65rem'
            }
        }

        > {
            item.status==='Available' ?(<button onClick= {
                    ()=>onRequest(item.title)
                }

                style= {
                        {
                        padding:'1rem', background:s.green, color:'#060d14', fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:'.95rem', border:'none', borderRadius:'10px', cursor:'pointer', transition:'all .2s'
                    }
                }

                onMouseEnter= {
                    e=> {
                        e.currentTarget.style.background=s.lime; e.currentTarget.style.transform='translateY(-1px)';
                    }
                }

                onMouseLeave= {
                    e=> {
                        e.currentTarget.style.background=s.green; e.currentTarget.style.transform='';
                    }
                }

                > Request Item ↗ </button>):(<div style= {
                        {
                        padding:'1rem', background:s.surface, border:'1px solid ' + s.border, borderRadius:'10px', textAlign:'center', color:s.muted, fontSize:'.88rem'
                    }
                }

                > {
                    item.status==='Exchanged' ?'✓ Already Exchanged':'⏳ Pending Verification'
                }

                </div>)
        }

        <button onClick= {
            handleSave
        }

        style= {
                {
                padding:'.75rem', background:'none', border:'1px solid ' + (isSaved?'#f8717150':s.border), borderRadius:'10px', color:isSaved?'#f87171':s.muted, fontFamily:"'DM Sans',sans-serif", fontWeight:500, fontSize:'.88rem', cursor:'pointer', transition:'all .2s'
            }
        }

        > {
            isSaved?'♥ Saved to Wishlist':'♡ Add to Wishlist'
        }

        </button> </div> </div> {
            /* Donor */
        }

        <div style= {
                {
                background:s.surface, border:'1px solid ' + s.border, borderRadius:'12px', padding:'1.25rem'
            }
        }

        > <div style= {
                {
                fontSize:'.72rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'.75rem'
            }
        }

        >Listed By</div> <div style= {
                {
                display:'flex', alignItems:'center', gap:'.75rem'
            }
        }

        > <div style= {
                {
                width:'38px', height:'38px', borderRadius:'50%', background:s.greenDim, border:'1.5px solid ' + s.green, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.82rem', color:s.green, flexShrink:0
            }
        }

        > {
            item.donor.split(' ')[0][0]+item.donor.split(' ')[1][0]
        }

        </div> <div> <div style= {
                {
                fontWeight:600, fontSize:'.88rem'
            }
        }

        > {
            item.donor
        }

        </div> <div style= {
                {
                fontSize:'.72rem', color:s.muted
            }
        }

        > {
            item.dept
        }

        Department</div> </div> <div style= {
                {
                marginLeft:'auto', textAlign:'right'
            }
        }

        > <div style= {
                {
                fontSize:'.7rem', color:s.green, fontWeight:600
            }
        }

        >Verified Donor</div> <div style= {
                {
                fontSize:'.68rem', color:s.muted
            }
        }

        >MSSC ✓</div> </div> </div> </div> {
            /* Write a review */
        }

            {
            user && !submittedReview && (<div style= {
                        {
                        background:s.surface, border:'1px solid ' + s.border, borderRadius:'12px', padding:'1.25rem'
                    }
                }

                > <div style= {
                        {
                        fontSize:'.72rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'.75rem'
                    }
                }

                >Leave a Review</div> <div style= {
                        {
                        display:'flex', gap:'.2rem', marginBottom:'.75rem'
                    }
                }

                > {
                    [1, 2, 3, 4, 5].map(i=>(<button key= {
                                i
                            }

                            className="star-btn"

                            onMouseEnter= {
                                ()=>setReviewHover(i)
                            }

                            onMouseLeave= {
                                ()=>setReviewHover(0)
                            }

                            onClick= {
                                ()=>setReviewRating(i)
                            }

                            style= {
                                    {
                                    color:i<=(reviewHover||reviewRating)?s.amber:s.border
                                }
                            }

                            > ★ </button>))
                }

                </div> <textarea value= {
                    reviewText
                }

                onChange= {
                    e=>setReviewText(e.target.value)
                }

                placeholder="Share your experience with this item…" rows= {
                    2
                }

                style= {
                        {
                        width:'100%', background:s.card, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.6rem .85rem', color:s.text, fontFamily:"'DM Sans',sans-serif", fontSize:'.85rem', resize:'none', marginBottom:'.75rem'
                    }
                }

                /> <button onClick= {
                    ()=>setSubmittedReview(true)
                }

                style= {
                        {
                        background:s.greenDim, border:'1px solid ' + s.green + '33', color:s.green, borderRadius:'7px', padding:'.45rem 1rem', fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:'.8rem', cursor:'pointer'
                    }
                }

                >Post Review</button> </div>)
        }

            {
            submittedReview&&(<div style= {
                        {
                        background:'#3b82f210', border:'1px solid ' + s.green + '33', borderRadius:'10px', padding:'1rem', fontSize:'.82rem', color:s.green
                    }
                }

                >✓ Review posted ! Thank you for your feedback.</div>)
        }

            {
            /* Location info */
        }

        <div style= {
                {
                background:'#fbbf2408', border:'1px solid #fbbf2420', borderRadius:'10px', padding:'1rem 1.1rem', display:'flex', gap:'.75rem', alignItems:'flex-start'
            }
        }

        > <span style= {
                {
                fontSize:'1rem', flexShrink:0
            }
        }

        >📍</span> <div style= {
                {
                fontSize:'.8rem', color:s.muted, lineHeight:1.6
            }
        }

        > Collect in person at <strong style= {
                {
                color:s.text
            }
        }

        >MSSC Centre, Canteen Top Floor, AEC</strong><br/> Open Mon–Sat · 11am–4pm · Bring AEC ID </div> </div> </div> </div> </div> </div>);
}

;

// --- LOGIN MODAL ----------------------------------------------
function LoginModal({
    open, onClose, onLogin

}) {
    const [email,
    setEmail]=useState('');
    const [password,
    setPassword]=useState('');
    const [error,
    setError]=useState('');
    const [googleLoading,
    setGoogleLoading]=useState(false);
    const [showPass,
    setShowPass]=useState(false);

    const handleLogin=()=> {
        if ( !email.trim()) {
            setError('Please enter your AEC email.');
            return;
        }

        if ( !email.endsWith ('@aec.ac.in')) {
            setError('Only @aec.ac.in email addresses are permitted.');
            return;
        }

        if ( !password.trim()) {
            setError('Please enter your password.');
            return;
        }

        setError('');
        onLogin('coordinator');
    }

    ;

    const handleGoogleLogin=()=> {
        setGoogleLoading(true);

        setTimeout(()=> {
                setGoogleLoading(false); onLogin('coordinator');
            }

            , 1400);
    }

    ;

    if ( !open) return null;

    const GoogleIcon=()=>(<svg width="18" height="18" viewBox="0 0 48 48" style= {
                {
                flexShrink:0
            }
        }

        > <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /> <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /> <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /> <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.35-8.16 2.35-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /> </svg>);

    const DEMO_ROLES=[ {
        role: 'coordinator', label:'Coordinator', icon:'⚡', bg:'#c084fc18', border:'#c084fc44', color:'#c084fc'
    }

    ,
    {
    role: 'senior', label:'Senior', icon:'🎓', bg:'#5ec4d415', border:'#5ec4d444', color:'#7ed8d0'
}

,
{
role: 'junior', label:'Junior', icon:'📘', bg:'#3ba8c415', border:'#3ba8c444', color:s.blue
}

,
];

return (<div onClick= {
        e=> {
            if(e.target===e.currentTarget) onClose();
        }
    }

    style= {
            {
            position:'fixed', inset:0,
            background:'rgba(0,0,0,.85)',
            backdropFilter:'blur(12px)',
            zIndex:200,
            display:'flex',
            alignItems:'center',
            justifyContent:'center',
            padding:'1rem',
            overflowY:'auto',
        }
    }

    > <div style= {
            {
            background:s.card,
            border:'1px solid ' + s.border,
            borderRadius:'20px',
            width:'100%',
            maxWidth:'400px',
            position:'relative',
            boxShadow:'0 24px 80px rgba(0,0,0,.6)',
            animation:'modalIn .25s ease both',
        }
    }

    > {
        /* ── Close button ── */
    }

    <button onClick= {
        onClose
    }

    style= {
            {
            position:'absolute', top:'.9rem', right:'1rem',
            background:'none', border:'none',
            color:s.muted, fontSize:'1.1rem',
            cursor:'pointer', lineHeight:1,
            width:'32px', height:'32px',
            display:'flex', alignItems:'center', justifyContent:'center',
            borderRadius:'6px',
        }
    }

    onMouseEnter= {
        e=>e.currentTarget.style.background=s.surface
    }

    onMouseLeave= {
        e=>e.currentTarget.style.background='none'
    }

    >✕</button> {
        /* ── Scrollable inner ── */
    }

    <div style= {
            {
            padding:'2rem 1.75rem', overflowY:'auto', maxHeight:'90vh'
        }
    }

    > {
        /* Header */
    }

    <div style= {
            {
            marginBottom:'1.5rem', paddingRight:'1.5rem'
        }
    }

    > <div style= {
            {
            display:'flex', alignItems:'center', gap:'.6rem', marginBottom:'.6rem'
        }
    }

    > <div style= {
            {
            width:'28px', height:'28px', background:'linear-gradient(135deg,#3ba8c4,#4ecdc4)', borderRadius:'7px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1rem', fontWeight:800, color:'#060d14'
        }
    }

    >♻</div> <span style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1rem', color:s.green
        }
    }

    >Re:Cycle</span> </div> <h2 style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'1.35rem', fontWeight:800, marginBottom:'.35rem', lineHeight:1.2
        }
    }

    >Login to Re:Cycle</h2> <p style= {
            {
            color:s.muted, fontSize:'.82rem', lineHeight:1.55
        }
    }

    >Access the marketplace, donate items, and earn certificates using your AEC account.</p> </div> {
        /* ── Google CTA ── */
    }

    <button onClick= {
        handleGoogleLogin
    }

    disabled= {
        googleLoading
    }

    style= {
            {
            width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:'.65rem',
            background:'#fff', border:'1.5px solid #e2e8f0', borderRadius:'10px',
            padding:'.8rem 1rem', cursor:googleLoading?'wait':'pointer',
            fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:'.9rem', color:'#1a1a2e',
            transition:'all .2s', marginBottom:'1.25rem',
            boxShadow:'0 1px 4px rgba(0,0,0,.1)',
        }
    }

    onMouseEnter= {
        e=> {
            if( !googleLoading) {
                e.currentTarget.style.boxShadow='0 3px 12px rgba(66,133,244,.25)'; e.currentTarget.style.borderColor='#4285F4';
            }
        }
    }

    onMouseLeave= {
        e=> {
            e.currentTarget.style.boxShadow='0 1px 4px rgba(0,0,0,.1)'; e.currentTarget.style.borderColor='#e2e8f0';
        }
    }

    > {
        googleLoading ? <><div style= {
                {
                width:'16px', height:'16px', borderRadius:'50%', border:'2px solid #e2e8f0', borderTopColor:'#4285F4', animation:'spin .7s linear infinite', flexShrink:0
            }
        }

        /><span>Connecting…</span></> : <><GoogleIcon/><span>Continue with Google AEC Account</span></>
    }

    </button> {
        /* ── Divider ── */
    }

    <div style= {
            {
            display:'flex', alignItems:'center', gap:'.6rem', marginBottom:'1.25rem'
        }
    }

    > <div style= {
            {
            flex:1, height:'1px', background:s.border
        }
    }

    /> <span style= {
            {
            fontSize:'.72rem', color:s.muted, fontWeight:500, whiteSpace:'nowrap'
        }
    }

    >or sign in with email</span> <div style= {
            {
            flex:1, height:'1px', background:s.border
        }
    }

    /> </div> {
        /* ── Email ── */
    }

    <div style= {
            {
            marginBottom:'.85rem'
        }
    }

    > <label style= {
            {
            display:'block', fontSize:'.72rem', fontWeight:700, color:s.muted, letterSpacing:'.07em', textTransform:'uppercase', marginBottom:'.35rem'
        }
    }

    >AEC Email</label> <input type="email"

    value= {
        email
    }

    onChange= {
        e=> {
            setEmail(e.target.value); setError('');
        }
    }

    placeholder="rollno@aec.ac.in"

    style= {
            {
            width:'100%', background:s.surface,
            border:'1px solid ' + (error && !email ? s.red : s.border),
            borderRadius:'8px', padding:'.7rem .9rem',
            color:s.text, fontFamily:"'DM Sans',sans-serif",
            fontSize:'.9rem', outline:'none',
            transition:'border-color .2s',
        }
    }

    onFocus= {
        e=>e.target.style.borderColor=s.green
    }

    onBlur= {
        e=>e.target.style.borderColor=error&& !email?s.red:s.border
    }

    /> </div> {
        /* ── Password ── */
    }

    <div style= {
            {
            marginBottom:'1rem', position:'relative'
        }
    }

    > <label style= {
            {
            display:'block', fontSize:'.72rem', fontWeight:700, color:s.muted, letterSpacing:'.07em', textTransform:'uppercase', marginBottom:'.35rem'
        }
    }

    >Password</label> <div style= {
            {
            position:'relative'
        }
    }

    > <input type= {
        showPass?'text':'password'
    }

    value= {
        password
    }

    onChange= {
        e=>setPassword(e.target.value)
    }

    placeholder="••••••••"

    onKeyDown= {
        e=> {
            if(e.key==='Enter') handleLogin();
        }
    }

    style= {
            {
            width:'100%', background:s.surface,
            border:'1px solid ' + s.border,
            borderRadius:'8px', padding:'.7rem 2.75rem .7rem .9rem',
            color:s.text, fontFamily:"'DM Sans',sans-serif",
            fontSize:'.9rem', outline:'none',
            transition:'border-color .2s',
        }
    }

    onFocus= {
        e=>e.target.style.borderColor=s.green
    }

    onBlur= {
        e=>e.target.style.borderColor=s.border
    }

    /> <button onClick= {
        ()=>setShowPass(p=> !p)
    }

    style= {
            {
            position:'absolute', right:'.75rem', top:'50%', transform:'translateY(-50%)', background:'none', border:'none', color:s.muted, cursor:'pointer', fontSize:'.85rem', padding:0, lineHeight:1
        }
    }

    > {
        showPass?'🙈':'👁'
    }

    </button> </div> </div> {
        /* ── Error ── */
    }

        {
        error && (<div style= {
                    {
                    background:'#f8717112', border:'1px solid #f8717130', borderRadius:'8px', padding:'.6rem .9rem', fontSize:'.8rem', color:s.red, marginBottom:'.9rem', display:'flex', alignItems:'center', gap:'.45rem'
                }
            }

            > <span style= {
                    {
                    flexShrink:0
                }
            }

            >⚠</span> {
                error
            }

            </div>)
    }

        {
        /* ── Sign In CTA ── */
    }

    <BtnPrimary onClick= {
        handleLogin
    }

    style= {
            {
            width:'100%', justifyContent:'center', marginBottom:'1.25rem', borderRadius:'10px'
        }
    }

    > Sign In with AEC ID → </BtnPrimary> {
        /* ── Demo Access ── */
    }

    <div style= {
            {
            background:s.surface, border:'1px solid ' + s.border, borderRadius:'10px', padding:'.9rem 1rem', marginBottom:'1rem'
        }
    }

    > <div style= {
            {
            fontSize:'.68rem', fontWeight:700, color:s.muted, letterSpacing:'.09em', textTransform:'uppercase', marginBottom:'.65rem'
        }
    }

    > Demo Access </div> <div style= {
            {
            display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'.5rem'
        }
    }

    > {
        DEMO_ROLES.map(({
                role, label, icon, bg, border, color

            })=>(<button key= {
                role
            }

            onClick= {
                ()=>onLogin(role)
            }

            style= {
                    {
                    background:bg, border:'1px solid ' + border, color,
                    borderRadius:'8px', padding:'.55rem .5rem',
                    fontSize:'.75rem', fontWeight:600,
                    cursor:'pointer', fontFamily:"'DM Sans',sans-serif",
                    transition:'all .2s',
                    display:'flex', flexDirection:'column',
                    alignItems:'center', gap:'.2rem',
                    lineHeight:1.3,
                }
            }

            onMouseEnter= {
                e=> {
                    e.currentTarget.style.opacity='.8'; e.currentTarget.style.transform='translateY(-1px)';
                }
            }

            onMouseLeave= {
                e=> {
                    e.currentTarget.style.opacity='1'; e.currentTarget.style.transform='translateY(0)';
                }
            }

            > <span style= {
                    {
                    fontSize:'1.1rem'
                }
            }

            > {
                icon
            }

            </span> <span> {
                label
            }

            </span> </button>))
}

</div> </div> {
    /* ── Footer note ── */
}

<div style= {
        {
        display:'flex', alignItems:'center', justifyContent:'center', gap:'.35rem', fontSize:'.72rem', color:s.muted, opacity:.75, textAlign:'center'
    }
}

> <span>🔒</span> <span>Restricted to @aec.ac.in accounts only</span> </div> </div> {
    /* end scrollable inner */
}

</div> </div>);
}

;

// --- ITEM CARD ------------------------------------------------
const statusStyle= {
    Available: {
        background: '#5ec4d420', color:s.green, border:'1px solid #5ec4d440'
    }

    ,
    Pending: {
        background: '#fbbf2420', color:s.amber, border:'1px solid #fbbf2440'
    }

    ,
    Exchanged: {
        background: '#5ec4d420', color:s.blue, border:'1px solid #5ec4d440'
    }
}

;

function ItemCard({
    item, onRequest, onOpenDetail, saved, onToggleSave

}) {
    const isSaved=saved.includes(item.id);
    const [saveAnim,
    setSaveAnim]=useState(false);

    const handleSave=(e)=> {
        e.stopPropagation();
        setSaveAnim(true);
        setTimeout(()=>setSaveAnim(false), 400);
        onToggleSave(item.id);
    }

    ;

    return (<div className="item-card-wrap" style= {
                {
                background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', overflow:'hidden', transition:'border-color .3s,transform .3s cubic-bezier(.34,1.2,.64,1),box-shadow .3s', display:'flex', flexDirection:'column', width:'100%', cursor:'pointer', boxShadow:'0 4px 24px rgba(0,0,0,.3), 0 0 0 1px rgba(26,41,68,.3)'
            }
        }

        onClick= {
            ()=>onOpenDetail(item)
        }

        > <div style= {
                {
                width:'100%', aspectRatio:'16/9', minHeight:'140px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'3.8rem', background:'linear-gradient(135deg,#0a1a26,#060e18)', borderBottom:'1px solid ' + s.border, position:'relative', flexShrink:0, overflow:'hidden'
            }
        }

        > {
            item.emoji
        }

        <span style= {
                {
                position:'absolute', top:'.65rem', right:'.65rem', fontSize:'.68rem', fontWeight:700, letterSpacing:'.06em', textTransform:'uppercase', padding:'.22rem .6rem', borderRadius:'100px', ...statusStyle[item.status]
            }
        }

        > {
            item.status
        }

        </span> {
            /* Save button */
        }

        <button className= {
            saveAnim?'save-btn-anim':''
        }

        onClick= {
            handleSave
        }

        style= {
                {
                position:'absolute', top:'.6rem', left:'.6rem', background:isSaved?'rgba(248,113,113,.9)':'rgba(13,18,32,.8)', border:'1px solid ' + (isSaved?'#f87171':'rgba(255,255,255,.12)'), borderRadius:'7px', width:'30px', height:'30px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:isSaved?'#060d14':'#7ba3b0', fontSize:'.85rem', transition:'all .2s'
            }
        }

        > {
            isSaved?'♥':'♡'
        }

        </button> </div> <div style= {
                {
                padding:'1rem 1.25rem', flex:1, display:'flex', flexDirection:'column', gap:'.25rem'
            }
        }

        > <div style= {
                {
                fontSize:'.68rem', color:s.muted, letterSpacing:'.08em', textTransform:'uppercase'
            }
        }

        > {
            item.cat
        }

        </div> <h3 style= {
                {
                fontFamily:"'Syne',sans-serif", fontSize:'.95rem', fontWeight:700, lineHeight:1.3, color:s.text
            }
        }

        > {
            item.title
        }

        </h3> <div style= {
                {
                fontSize:'.78rem', color:s.muted
            }
        }

        >By {
            item.donor
        }

        </div> <div style= {
                {
                display:'flex', alignItems:'center', justifyContent:'space-between', marginTop:'.3rem', flexWrap:'wrap', gap:'.35rem'
            }
        }

        > <div style= {
                {
                display:'flex', alignItems:'center', gap:'.4rem'
            }
        }

        > <span style= {
                {
                fontSize:'.68rem', fontWeight:600, color:s.green, background:s.greenDim, borderRadius:'4px', padding:'.12rem .45rem'
            }
        }

        > {
            item.dept
        }

        </span> <span style= {
                {
                fontSize:'.7rem', color:s.muted
            }
        }

        >· {
            item.cond
        }

        </span> </div> </div> </div> <div style= {
                {
                padding:'.75rem 1.25rem', borderTop:'1px solid ' + s.border, display:'flex', alignItems:'center', justifyContent:'space-between', background:'rgba(13,18,32,0.6)'
            }
        }

        > <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.05rem', color:item.price===0?s.green:s.text
            }
        }

        > {
            item.price===0?'Free':'₹' + item.price.toLocaleString('en-IN')
        }

        </div> {
            item.status==='Available'

            ? <button onClick= {
                e=> {
                    e.stopPropagation(); onRequest(item.title);
                }
            }

            style= {
                    {
                    padding:'.45rem .9rem', background:s.green, color:'#060d14', fontFamily:"'DM Sans',sans-serif", fontWeight:700, fontSize:'.8rem', border:'none', borderRadius:'7px', cursor:'pointer', transition:'background .2s'
                }
            }

            onMouseEnter= {
                e=>e.currentTarget.style.background=s.lime
            }

            onMouseLeave= {
                e=>e.currentTarget.style.background=s.green
            }

            > Request ↗ </button> : <div style= {
                    {
                    fontSize:'.78rem', color:s.muted, fontStyle:'italic'
                }
            }

            > {
                item.status
            }

            </div>
        }

        </div> </div>);
}

;

// --- WISHLIST PANEL -------------------------------------------
function WishlistPanel({
    items, savedIds, onOpenDetail, onRequest, onToggleSave

}) {
    const wishlist=items.filter(i=>savedIds.includes(i.id));

    if ( !wishlist.length) return (<div style= {
                {
                textAlign:'center', padding:'3rem 2rem', color:s.muted
            }
        }

        > <div style= {
                {
                fontSize:'3rem', marginBottom:'1rem'
            }
        }

        >♡</div> <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'1.1rem', marginBottom:'.5rem'
            }
        }

        >No saved items yet</div> <div style= {
                {
                fontSize:'.875rem'
            }
        }

        >Click the ♡ on any item card to save it to your wishlist.</div> </div>);

    return (<div style= {
                {
                display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(min(260px,100%),1fr))', gap:'1.25rem'
            }
        }

        > {
            wishlist.map(item=><ItemCard key= {
                    item.id
                }

                item= {
                    item
                }

                onRequest= {
                    onRequest
                }

                onOpenDetail= {
                    onOpenDetail
                }

                saved= {
                    savedIds
                }

                onToggleSave= {
                    onToggleSave
                }

                />)
        }

        </div>);
}

;

// --- NAV ------------------------------------------------------
function Nav({
    user, onLogin, onNav, currentPage, savedCount

}) {
    const [menuOpen,
    setMenuOpen]=useState(false);
    const [scrolled,
    setScrolled]=useState(false);
    const [logoHovered,
    setLogoHovered]=useState(false);

    useEffect(()=> {
            const onScroll=()=> setScrolled(window.scrollY > 12);

            window.addEventListener('scroll', onScroll, {
                passive:true
            });
        return ()=> window.removeEventListener('scroll', onScroll);
    }

    , []);

// Close mobile menu on page change
useEffect(()=> {
        setMenuOpen(false);
    }

    , [currentPage]);

const links= !user ? [['Marketplace',
'marketplace-page'],
['How It Works',
'how-it-works'],
['Donate',
'donate-page']] : [ ['Marketplace',
'marketplace-page'],
['Donate',
'donate-page'],
['My Profile',
'profile'],
...(user.role==='coordinator' ? [['Admin', 'admin']] : []),
];

return (<> {
        /* -- Main nav bar -- */
    }

    <nav className="nav-wrap" style= {
            {
            position:'fixed', top:0, left:0, right:0, zIndex:100,
            height:'64px',
            background: scrolled ? 'rgba(5,11,18,.96)' : 'rgba(5,11,18,.82)',
            backdropFilter:'blur(28px) saturate(1.3)',
            borderBottom:'1px solid ' + (scrolled ? 'rgba(20,48,62,.6)' : 'rgba(20,48,62,.3)'),
            boxShadow: scrolled ? '0 4px 40px rgba(0,0,0,.5), 0 1px 0 rgba(94,196,212,.06)' : 'none',
            transition:'all .4s cubic-bezier(.4,0,.2,1)',
        }
    }

    > {
        /* Inner layout: 3-column grid — logo | links | actions */
    }

    <div style= {
            {
            height:'100%',
            display:'grid',
            gridTemplateColumns:'auto 1fr auto',
            alignItems:'center',
            gap:'1rem',
            padding:'0 1.75rem',
            maxWidth:'1400px',
            margin:'0 auto',
        }
    }

    > {
        /* -- LEFT: Logo -- */
    }

    <div onClick= {
        ()=> onNav('home')
    }

    onMouseEnter= {
        ()=> setLogoHovered(true)
    }

    onMouseLeave= {
        ()=> setLogoHovered(false)
    }

    style= {
            {
            display:'flex', alignItems:'center', gap:'.55rem', cursor:'pointer', userSelect:'none', flexShrink:0
        }
    }

    > {
        /* Icon */
    }

    <div className="nav-logo-icon" style= {
            {
            width:'32px', height:'32px', borderRadius:'9px', flexShrink:0,
            background:'linear-gradient(135deg,#3ba8c4,#4ecdc4)',
            display:'flex', alignItems:'center', justifyContent:'center',
            fontSize:'1rem', fontWeight:800, color:'#060d14',
            boxShadow: logoHovered ? '0 0 18px rgba(94,196,212,.5)' : '0 0 0 transparent',
            transition:'box-shadow .3s ease',
            transform: logoHovered ? 'rotate(180deg) scale(1.08)' : 'rotate(0deg) scale(1)',
        }
    }

    >♻</div> {
        /* Wordmark */
    }

    <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.15rem', letterSpacing:'-.03em', lineHeight:1
        }
    }

    > <span style= {
            {
            color:s.green, transition:'color .2s'
        }
    }

    >Re</span> <span style= {
            {
            color:s.muted, fontWeight:300
        }
    }

    >:</span> <span style= {
            {
            color:s.green, transition:'color .2s'
        }
    }

    >Cycle</span> </div> {
        /* AEC badge */
    }

    <span className="nav-brand-ext" style= {
            {
            fontSize:'.6rem', fontWeight:700, letterSpacing:'.07em', textTransform:'uppercase',
            color:s.muted, background:s.card,
            border:'1px solid ' + s.border, borderRadius:'5px',
            padding:'.18rem .4rem', lineHeight:1, flexShrink:0,
        }
    }

    >MSSC · AEC</span> </div> {
        /* -- CENTER: Nav links (desktop only) -- */
    }

    <div className="nav-desktop" style= {
            {
            display:'flex', alignItems:'center', justifyContent:'center',
            gap:'0',
        }
    }

    > {
        links.map(([label, page], i)=> {
                const isActive=currentPage===page;
                const isAdmin=label==='Admin';

                return (<a key= {
                        label
                    }

                    onClick= {
                        ()=> onNav(page)
                    }

                    className= {
                        'nav-link' + (isActive ? ' active' : '')
                    }

                    style= {
                            {
                            color: isActive ? s.green : s.muted,
                            padding:'.4rem 1rem',
                            display:'flex', alignItems:'center', gap:'.4rem',
                            animation:'navLinkIn .35s ' + i * 0.06 + 's ease both',
                        }
                    }

                    > {
                        isAdmin && (<span style= {
                                    {
                                    fontSize:'.62rem', background:'#3ba8c422', color:s.green,
                                    border:'1px solid #3ba8c444', borderRadius:'100px',
                                    padding:'.1rem .4rem', fontWeight:700, letterSpacing:'.04em',
                                }
                            }

                            >⚡</span>)
                    }

                        {
                        label
                    }

                    </a>);
            })
    }

    </div> {
        /* -- RIGHT: Actions -- */
    }

    <div className="nav-desktop" style= {
            {
            display:'flex', alignItems:'center', gap:'.65rem', flexShrink:0
        }
    }

    > {
        /* Wishlist */
    }

        {
        user && (<button className="nav-wishlist-btn"

            onClick= {
                ()=> onNav('wishlist')
            }

            style= {
                    {
                    background:'none', border:'1px solid ' + s.border, borderRadius:'9px',
                    padding:'.38rem .65rem', cursor:'pointer',
                    color: savedCount > 0 ? '#f87171' : s.muted,
                    fontSize:'.88rem', display:'flex', alignItems:'center', gap:'.3rem',
                    position:'relative', fontFamily:"'DM Sans',sans-serif",
                }
            }

            > {
                savedCount > 0 ? '♥' : '♡'
            }

                {
                savedCount > 0 && (<span style= {
                            {
                            position:'absolute', top:'-7px', right:'-7px',
                            background:'#f87171', color:'#fff', borderRadius:'50%',
                            width:'17px', height:'17px', display:'flex', alignItems:'center', justifyContent:'center',
                            fontSize:'.55rem', fontWeight:700,
                            animation:'scorePop .3s ease both',
                            border:'2px solid ' + s.bg,
                        }
                    }

                    > {
                        savedCount
                    }

                    </span>)
            }

            </button>)
    }

        {
        /* Login CTA / User pill */
    }

        {
        !user ? (<button onClick= {
                onLogin
            }

            className="nav-cta-btn"

            style= {
                    {
                    background:'linear-gradient(135deg,#3ba8c4,#4ecdc4)',
                    color:'#fff', fontWeight:700,
                    padding:'.48rem 1.15rem', borderRadius:'8px',
                    fontSize:'.85rem', cursor:'pointer', border:'none',
                    fontFamily:"'DM Sans',sans-serif", letterSpacing:'.01em',
                }
            }

            > Login with AEC ID </button>) : (<div className="nav-avatar"

            onClick= {
                ()=> onNav('profile')
            }

            style= {
                    {
                    display:'flex', alignItems:'center', gap:'.5rem',
                    background:s.card, border:'1px solid ' + s.border,
                    borderRadius:'100px', padding:'.28rem .8rem .28rem .35rem',
                    cursor:'pointer', transition:'all .2s ease',
                }
            }

            onMouseEnter= {
                e=> {
                    e.currentTarget.style.borderColor=s.green;
                }
            }

            onMouseLeave= {
                e=> {
                    e.currentTarget.style.borderColor=s.border;
                }
            }

            > <div style= {
                    {
                    width:'27px', height:'27px', borderRadius:'50%',
                    background:'linear-gradient(135deg,' + s.greenDim + ',#1e3a5f)',
                    border:'1.5px solid ' + s.green,
                    display:'flex', alignItems:'center', justifyContent:'center',
                    fontSize:'.68rem', fontWeight:800, color:s.green, flexShrink:0,
                }
            }

            > {
                user.initials
            }

            </div> <div style= {
                    {
                    lineHeight:1
                }
            }

            > <div style= {
                    {
                    fontSize:'.82rem', fontWeight:700, color:s.text
                }
            }

            > {
                user.name.split(' ')[0]
            }

            </div> <div style= {
                    {
                    fontSize:'.6rem', color:s.muted, letterSpacing:'.04em', textTransform:'uppercase', marginTop:'.05rem'
                }
            }

            > {
                user.role==='coordinator' ? '⚡ Coord.' : user.role==='senior' ? '🎓 Senior' : '📘 Junior'
            }

            </div> </div> </div>)
    }

    </div> {
        /* -- MOBILE: Hamburger -- */
    }

    <button className= {
        'nav-mobile' + (menuOpen ? ' hamburger-open' : '')
    }

    onClick= {
        ()=> setMenuOpen(p=> !p)
    }

    style= {
            {
            display:'none', background:'none',
            border:'1px solid ' + (menuOpen ? s.green : s.border),
            borderRadius:'9px',
            width:'38px', height:'38px',
            padding:'0', cursor:'pointer',
            flexDirection:'column', gap:'5px',
            alignItems:'center', justifyContent:'center',
            transition:'border-color .2s ease, background .2s ease',
            flexShrink:0,
            background: menuOpen ? s.greenDim : 'transparent',
        }
    }

    > <span className="hamburger-bar bar1" style= {
            {
            background: menuOpen ? s.green : s.text
        }
    }

    /> <span className="hamburger-bar bar2" style= {
            {
            background: menuOpen ? s.green : s.text
        }
    }

    /> <span className="hamburger-bar bar3" style= {
            {
            background: menuOpen ? s.green : s.text
        }
    }

    /> </button> </div> {
        /* Animated bottom glow line */
    }

    <div className="nav-glow-line" style= {
            {
            position:'absolute', bottom:0, left:'10%', right:'10%', height:'1px',
            background:'linear-gradient(90deg,transparent,' + s.green + '44,transparent)',
            opacity: scrolled ? 1 : 0, transition:'opacity .4s ease',
        }
    }

    /> </nav> {
        /* -- MOBILE DROPDOWN MENU -- */
    }

        {
        menuOpen && (<div style= {
                    {
                    position:'fixed', top:'62px', left:0, right:0, zIndex:99,
                    background:'rgba(8,12,20,.99)', backdropFilter:'blur(24px)',
                    borderBottom:'1px solid ' + s.border,
                    padding:'1rem 1.25rem 1.5rem',
                    display:'flex', flexDirection:'column', gap:'.25rem',
                    animation:'mobileMenuIn .22s cubic-bezier(.34,1.2,.64,1) both',
                }
            }

            > {
                links.map(([label, page], i)=> {
                        const isActive=currentPage===page;

                        return (<a key= {
                                label
                            }

                            onClick= {
                                ()=> onNav(page)
                            }

                            className="mobile-menu-link"

                            style= {
                                    {
                                    display:'flex', alignItems:'center', gap:'.75rem',
                                    padding:'.85rem 1rem', borderRadius:'9px',
                                    color: isActive ? s.green : s.text,
                                    fontSize:'.95rem', fontWeight: isActive ? 700 : 400,
                                    cursor:'pointer', textDecoration:'none',
                                    background: isActive ? s.greenDim : 'transparent',
                                    borderLeft: '2px solid ' + (isActive ? s.green : 'transparent'),
                                    animation:'navLinkIn .2s ' + i*0.05 + 's ease both',
                                }
                            }

                            > <span> {
                                label
                            }

                            </span> {
                                isActive && <span style= {
                                        {
                                        marginLeft:'auto', color:s.green, fontSize:'.7rem'
                                    }
                                }

                                >●</span>
                            }

                            </a>);
                    })
            }

                {
                user && (<a onClick= {
                        ()=> onNav('wishlist')
                    }

                    className="mobile-menu-link"

                    style= {
                            {
                            display:'flex', alignItems:'center', gap:'.75rem',
                            padding:'.85rem 1rem', borderRadius:'9px',
                            color: s.text, fontSize:'.95rem', cursor:'pointer',
                            textDecoration:'none', borderLeft:'2px solid transparent',
                        }
                    }

                    > <span> {
                        savedCount > 0 ? '♥' : '♡'
                    }

                    Wishlist</span> {
                        savedCount > 0 && (<span style= {
                                    {
                                    background:'#f87171', color:'#fff', borderRadius:'100px',
                                    fontSize:'.65rem', fontWeight:700, padding:'.1rem .45rem',
                                }
                            }

                            > {
                                savedCount
                            }

                            </span>)
                    }

                    </a>)
            }

            <div style= {
                    {
                    marginTop:'.75rem', paddingTop:'.75rem', borderTop:'1px solid ' + s.border
                }
            }

            > {
                !user ? (<button onClick= {
                        ()=> {
                            onLogin(); setMenuOpen(false);
                        }
                    }

                    style= {
                            {
                            width:'100%', background:'linear-gradient(135deg,#3ba8c4,#4ecdc4)',
                            color:'#fff', fontWeight:700, padding:'.75rem', borderRadius:'10px',
                            fontSize:'.95rem', cursor:'pointer', border:'none',
                            fontFamily:"'DM Sans',sans-serif",
                        }
                    }

                    >Login with AEC ID →</button>) : (<div style= {
                            {
                            display:'flex', alignItems:'center', gap:'.85rem',
                            padding:'.9rem 1rem', background:s.card,
                            border:'1px solid ' + s.border, borderRadius:'12px',
                        }
                    }

                    > <div style= {
                            {
                            width:'38px', height:'38px', borderRadius:'50%', flexShrink:0,
                            background:'linear-gradient(135deg,' + s.greenDim + ',#1e3a5f)',
                            border:'1.5px solid ' + s.green,
                            display:'flex', alignItems:'center', justifyContent:'center',
                            fontWeight:800, color:s.green, fontSize:'.9rem',
                        }
                    }

                    > {
                        user.initials
                    }

                    </div> <div> <div style= {
                            {
                            fontWeight:700, fontSize:'.95rem'
                        }
                    }

                    > {
                        user.name
                    }

                    </div> <div style= {
                            {
                            fontSize:'.75rem', color:s.muted, marginTop:'.1rem'
                        }
                    }

                    > {
                        user.roleLabel
                    }

                    · {
                        user.dept
                    }

                    </div> </div> </div>)
            }

            </div> </div>)
    }

    </>);
}

;

// --- PARTICLE CANVAS BACKGROUND -------------------------------
function ParticleCanvas({
    style= {}

}) {
    const canvasRef=useRef(null);

    useEffect(()=> {
            const canvas=canvasRef.current;
            if ( !canvas) return;
            const ctx=canvas.getContext('2d');
            let animId;

            const resize=()=> {
                canvas.width=canvas.offsetWidth; canvas.height=canvas.offsetHeight;
            }

            ;
            resize();
            window.addEventListener('resize', resize);

            const COLORS=['rgba(94,196,212,', 'rgba(78,205,196,', 'rgba(147,197,253,'];

            const particles=Array.from({
                length: 55
            }

            , ()=> ({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.4,
                vy: (Math.random() - 0.5) * 0.4,
                r: Math.random() * 1.8 + 0.4,
                color: COLORS[Math.floor(Math.random() * COLORS.length)],
                alpha: Math.random() * 0.5 + 0.15,
            }));

    const draw=()=> {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(p=> {
                p.x +=p.vx; p.y +=p.vy;
                if (p.x < 0) p.x=canvas.width;
                if (p.x > canvas.width) p.x=0;
                if (p.y < 0) p.y=canvas.height;
                if (p.y > canvas.height) p.y=0;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle=p.color + p.alpha + ')';
                ctx.fill();
            });

        // Draw connecting lines between close particles
        for (let i=0; i < particles.length; i++) {
            for (let j=i + 1; j < particles.length; j++) {
                const dx=particles[i].x - particles[j].x;
                const dy=particles[i].y - particles[j].y;
                const dist=Math.sqrt(dx*dx + dy*dy);

                if (dist < 110) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle='rgba(94,196,212,' + (0.06 * (1 - dist/110)) + ')';
                    ctx.lineWidth=0.7;
                    ctx.stroke();
                }
            }
        }

        animId=requestAnimationFrame(draw);
    }

    ;
    draw();

    return ()=> {
        cancelAnimationFrame(animId); window.removeEventListener('resize', resize);
    }

    ;
}

, []);

return <canvas ref= {
    canvasRef
}

style= {
        {
        position: 'absolute', inset:0, width:'100%', height:'100%', pointerEvents:'none', zIndex:0, ...style
    }
}

/>;
}

;

// --- COUNTER HOOK ---------------------------------------------
const useCounter=(target, duration=2000, trigger=true)=> {
    const [val,
    setVal]=useState(0);

    useEffect(()=> {
            if ( !trigger) return;
            let start=0; const step=target/(duration/16);

            const t=setInterval(()=> {
                    start+=step; if(start>=target) {
                        setVal(target); clearInterval(t);
                    }

                    else setVal(Math.floor(start));
                }

                , 16);
            return ()=>clearInterval(t);
        }

        , [trigger]);
    return val;
}

;

// --- HOME PAGE ------------------------------------------------
function HomePage({
    onLogin, onNav, items, saved, onToggleSave, onOpenDetail, feed=[]

}) {
    const statsRef=useRef();
    const [statsVisible,
    setStatsVisible]=useState(false);
    const c1=useCounter(127, 2000, statsVisible),
    c2=useCounter(89, 2000, statsVisible),
    c3=useCounter(342, 2000, statsVisible),
    c4=useCounter(48, 2000, statsVisible);

    useEffect(()=> {
            const obs=new IntersectionObserver(e=> {
                    if(e[0].isIntersecting)setStatsVisible(true);
                }

                , {
                threshold:.1
            });
        if(statsRef.current)obs.observe(statsRef.current);
        return()=>obs.disconnect();
    }

    , []);

const revealRefs=useRef([]);

useEffect(()=> {
        const obs=new IntersectionObserver(e=>e.forEach(en=> {
                    if(en.isIntersecting)en.target.classList.add('visible');

                }), {
            threshold:.08
        });

    revealRefs.current.forEach(el=> {
            if(el)obs.observe(el);
        });
    return()=>obs.disconnect();
}

, []);

const addReveal=i=>el=> {
    revealRefs.current[i]=el;
}

;

const requestItem=(title)=> {
    if( !true) onLogin();
}

;

return (<div> <div style= {
            {
            paddingTop:'62px'
        }
    }

    > {
        /* HERO */
    }

    <section className="hero-section" style= {
            {
            minHeight:'92vh', display:'grid', placeItems:'center', padding:'5rem 2rem 4rem', position:'relative', overflow:'hidden', maxWidth:'100%'
        }
    }

    > {
        /* -- Layer 0: Particle canvas -- */
    }

    <ParticleCanvas/> {
        /* -- Layer 1: Dot grid -- */
    }

    <div className="bg-dot-grid" /> {
        /* -- Layer 2: Radial gradient atmosphere -- */
    }

    <div style= {
            {
            position:'absolute', inset:0, background:'radial-gradient(ellipse 90% 55% at 50% 5%,rgba(94,196,212,.12) 0%,transparent 60%),radial-gradient(ellipse 50% 50% at 80% 75%,rgba(78,205,196,.08) 0%,transparent 50%),radial-gradient(ellipse 45% 40% at 15% 60%,rgba(94,196,212,.06) 0%,transparent 55%),radial-gradient(ellipse 35% 35% at 50% 45%,rgba(94,196,212,.04) 0%,transparent 50%)', pointerEvents:'none', zIndex:0
        }
    }

    /> {
        /* -- Layer 3: Main pulsing orb -- */
    }

    <div className="hero-orb" /> {
        /* -- Layer 4: Secondary orb -- */
    }

    <div className="hero-orb-2" /> {
        /* -- Content -- */
    }

    <div style= {
            {
            position:'relative', textAlign:'center', maxWidth:'840px', zIndex:2
        }
    }

    > {
        /* Badge */
    }

    <div className="hero-badge" style= {
            {
            display:'inline-flex', alignItems:'center', gap:'.55rem', background:'rgba(59,168,196,.12)', border:'1px solid rgba(94,196,212,.35)', borderRadius:'100px', padding:'.35rem 1rem .35rem .75rem', fontSize:'.76rem', color:s.green, letterSpacing:'.07em', textTransform:'uppercase', fontWeight:700, marginBottom:'2rem', animation:'badgeSlide .7s ease both', position:'relative', overflow:'hidden', backdropFilter:'blur(8px)'
        }
    }

    > {
        /* Live ping dot */
    }

    <span style= {
            {
            position:'relative', width:'8px', height:'8px', flexShrink:0
        }
    }

    > <span style= {
            {
            display:'block', width:'8px', height:'8px', borderRadius:'50%', background:s.green
        }
    }

    /> <span className="ping-ring" style= {
            {
            width:'8px', height:'8px', borderRadius:'50%'
        }
    }

    /> </span> <span style= {
            {
            position:'relative', zIndex:1
        }
    }

    >Empowering the AEC Circular Loop • MSSC</span> </div> {
        /* Main headline */
    }

    <h1 className="hero-title" style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'clamp(3rem,7vw,5.5rem)', fontWeight:800, lineHeight:1.05, letterSpacing:'-.04em', marginBottom:'1.5rem', animation:'heroTextReveal .9s .1s cubic-bezier(.34,1.2,.64,1) both', opacity:0, animationFillMode:'forwards'
        }
    }

    > Pass It Forward.<br/> <em className="neon-text shimmer-text" style= {
            {
            fontStyle:'normal', display:'inline-block', position:'relative'
        }
    }

    > Close the Loop. {
        /* Underline accent */
    }

    <span style= {
            {
            position:'absolute', bottom:'-4px', left:0, right:0, height:'3px', background:'linear-gradient(90deg,transparent,' + s.green + ',transparent)', borderRadius:'100px', animation:'lineGrow 1s .8s ease both', opacity:0, animationFillMode:'forwards'
        }
    }

    /> </em> </h1> <p style= {
            {
            fontSize:'1.15rem', color:s.muted, lineHeight:1.75, maxWidth:'560px', margin:'0 auto 2.5rem', fontWeight:300, animation:'fadeSlideUp 1s .25s ease both', opacity:0, animationFillMode:'forwards'
        }
    }

    > From 2nd year onwards, seniors donate books, drawing instruments, workshop coats, calculators & devices. Juniors receive them — <span style= {
            {
            color:s.text, fontWeight:500
        }
    }

    >MSSC verified, certified, and completely free.</span> </p> <div className="hero-btns" style= {
            {
            display:'flex', gap:'1rem', justifyContent:'center', flexWrap:'wrap', animation:'fadeSlideUp 1.1s .35s ease both', opacity:0, animationFillMode:'forwards'
        }
    }

    > <BtnPrimary onClick= {
        ()=>onNav('marketplace-page')
    }

    style= {
            {
            position:'relative', overflow:'hidden'
        }
    }

    >↗ Browse Items</BtnPrimary> <BtnGhost onClick= {
        ()=>onNav('donate-page')
    }

    >Donate as Senior →</BtnGhost> </div> </div> </section> {
        /* SECTION GLOW DIVIDER */
    }

    <div className="section-glow-divider" /> {
        /* STATS */
    }

    <div ref= {
        statsRef
    }

    style= {
            {
            borderBottom:'1px solid ' + s.border, background:'linear-gradient(180deg,#081420 0%,#08101c 100%)', position:'relative', overflow:'hidden', borderTop:'1px solid rgba(94,196,212,.06)'
        }
    }

    > {
        /* Subtle scan line on stats */
    }

    <div style= {
            {
            position:'absolute', inset:0, background:'linear-gradient(180deg,transparent 0%,rgba(94,196,212,.02) 50%,transparent 100%)', pointerEvents:'none'
        }
    }

    /> <div className="stats-grid" style= {
            {
            display:'grid', gridTemplateColumns:'repeat(4,1fr)', maxWidth:'1200px', margin:'0 auto'
        }
    }

    > {
        [ {
            val:c1, unit:'', label:'Items Exchanged'
        }

        ,
        {
        val:c2, unit:'', label:'Certificates Issued'
    }

    ,
    {
    val:c3, unit:'', label:'Active Students'
}

,
{
val:c4, unit:'kg', label:'Waste Diverted'
}

,
].map(({
        val, unit, label
    }

    , i)=>(<div key= {
        i
    }

    className="stats-cell-hover" style= {
            {
            textAlign:'center',
            padding:'1.75rem 1rem',
            borderRight:i<3?'1px solid ' + s.border:'none',
            position:'relative',
        }
    }

    > <div className="stat-num-glow" style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'clamp(1.6rem,3.5vw,2.25rem)', fontWeight:800, color:s.green, letterSpacing:'-.04em', lineHeight:1.1
        }
    }

    > {
        val
    }

        {
        unit&&<span style= {
                {
                fontSize:'clamp(.9rem,2vw,1.2rem)', fontWeight:700
            }
        }

        > {
            unit
        }

        </span>
    }

    </div> <div style= {
            {
            fontSize:'clamp(.65rem,.85vw,.78rem)', color:s.muted, letterSpacing:'.07em', textTransform:'uppercase', marginTop:'.4rem', lineHeight:1.3
        }
    }

    > {
        label
    }

    </div> </div>))
}

</div> </div> {
    /* SECTION GLOW DIVIDER */
}

<div className="section-glow-divider" /> {
    /* HOW IT WORKS — directly after stats */
}

<section className="section-pad" style= {
        {
        padding:'6rem 2rem 7rem', maxWidth:'1200px', margin:'0 auto', position:'relative'
    }
}

> <div style= {
        {
        display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'3rem', flexWrap:'wrap', gap:'1rem'
    }
}

> <div> <SectionTag>How It Works</SectionTag> <SectionTitle style= {
        {
        marginBottom:'.5rem'
    }
}

>The Re:Cycle System</SectionTitle> <p style= {
        {
        color:s.muted, fontSize:'1rem', lineHeight:1.7, maxWidth:'480px', fontWeight:300
    }
}

>From listing to collection — every step verified and certified by MSSC.</p> </div> <BtnGhost onClick= {
    ()=>onNav('how-it-works')
}

style= {
        {
        whiteSpace:'nowrap'
    }
}

>Full system details →</BtnGhost> </div> <div ref= {
    addReveal(9)
}

className="reveal hiw-grid" style= {
        {
        display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1px', background:s.border, border:'1px solid ' + s.border, borderRadius:'16px', overflow:'hidden', boxShadow:'0 0 60px rgba(0,0,0,.4)'
    }
}

> {
    [ {
        n:'01', title:'Senior Lists', desc:'Upload item details via the web app. Open to 2nd year and above.', color:'#5ec4d4'
    }

    ,
    {
    n:'02', title:'MSSC Verifies', desc:'Coordinator inspects physically and marks it "In Stock" at the Canteen Center.', color:'#4ecdc4'
}

,
{
n:'03', title:'Junior Requests', desc:'Browse the live marketplace and request any in-stock item with one click.', color:'#5ec4d4'
}

,
{
n:'04', title:'Certificates', desc:'Both parties instantly receive a milestone certificate after every completed exchange.', color:'#fbbf24'
}

,
].map(({
        n, title, desc, color
    }

    , i)=>(<div key= {
        n
    }

    className="step-card" style= {
            {
            background:s.card, transition:'background .25s', borderRight:i<3?'1px solid ' + s.border:'none', position:'relative'
        }
    }

    onMouseEnter= {
        e=> {
            e.currentTarget.style.background='#0c1a28'; e.currentTarget.querySelector('.step-accent-line').style.opacity='1';
        }
    }

    onMouseLeave= {
        e=> {
            e.currentTarget.style.background=s.card; e.currentTarget.querySelector('.step-accent-line').style.opacity='0';
        }
    }

    > <div className="step-accent-line" style= {
            {
            position:'absolute', top:0, left:0, right:0, height:'2px', background:'linear-gradient(90deg,transparent,' + color + '66,transparent)', opacity:0, transition:'opacity .3s'
        }
    }

    /> <div className="step-card-inner" style= {
            {
            padding:'2.25rem 1.75rem 2rem'
        }
    }

    > <div style= {
            {
            position:'absolute', top:'1rem', right:'1.25rem', fontFamily:"'Syne',sans-serif", fontSize:'3.5rem', fontWeight:800, color:color + '0a', lineHeight:1, pointerEvents:'none', userSelect:'none'
        }
    }

    > {
        n
    }

    </div> <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'.62rem', fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color, marginBottom:'.5rem', opacity:.8
        }
    }

    >Step {
        n
    }

    </div> <h3 style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'1.05rem', fontWeight:800, marginBottom:'.65rem', color:s.text, lineHeight:1.2
        }
    }

    > {
        title
    }

    </h3> <div style= {
            {
            width:'24px', height:'1.5px', background:color + '55', borderRadius:'100px', marginBottom:'.75rem'
        }
    }

    /> <p style= {
            {
            fontSize:'.82rem', color:s.muted, lineHeight:1.7, fontWeight:300
        }
    }

    > {
        desc
    }

    </p> </div> </div>))
}

</div> </section> {
    /* SECTION GLOW DIVIDER */
}

<div className="section-glow-divider" /> {
    /* MARKETPLACE PREVIEW */
}

<section style= {
        {
        padding:'5rem 2rem 6rem', maxWidth:'1200px', margin:'0 auto'
    }
}

> <SectionTag>Live Listings</SectionTag> <SectionTitle>Available Right Now</SectionTitle> <p style= {
        {
        color:s.muted, fontSize:'1.05rem', lineHeight:1.7, maxWidth:'560px', fontWeight:300, marginBottom:'3rem'
    }
}

>Verified items from seniors, ready for a second life. Click any card to view full details.</p> <div ref= {
    addReveal(1)
}

className="reveal" style= {
        {
        display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(min(280px,100%),1fr))', gap:'1.5rem'
    }
}

> {
    items.filter(i=>i.status==='Available').slice(0, 6).map(item=><ItemCard key= {
            item.id
        }

        item= {
            item
        }

        onRequest= {
            onLogin
        }

        onOpenDetail= {
            onOpenDetail
        }

        saved= {
            saved
        }

        onToggleSave= {
            onToggleSave
        }

        />)
}

</div> <div style= {
        {
        textAlign:'center', marginTop:'2.5rem'
    }
}

> <BtnGhost onClick= {
    ()=>onNav('marketplace-page')
}

>View All {
    items.filter(i=>i.status==='Available').length
}

Listings →</BtnGhost> </div> </section> {
    /* SDG */
}

<div style= {
        {
        padding:'5rem 2rem', background:s.surface, borderTop:'1px solid ' + s.border, borderBottom:'1px solid ' + s.border, position:'relative', overflow:'hidden'
    }
}

> {
    /* Grid bg */
}

<div className="grid-bg" style= {
        {
        position:'absolute', inset:0, pointerEvents:'none'
    }
}

/> {
    /* Orb accent */
}

<div style= {
        {
        position:'absolute', top:'-100px', right:'-100px', width:'400px', height:'400px', borderRadius:'50%', background:'radial-gradient(circle,#4ecdc408 0%,transparent 70%)', pointerEvents:'none'
    }
}

/> <div className="sdg-grid" style= {
        {
        maxWidth:'1200px', margin:'0 auto', display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'center', position:'relative', zIndex:1
    }
}

> <div ref= {
    addReveal(2)
}

className="reveal" > <SectionTag>UN SDGs</SectionTag> <SectionTitle>Built Around<br/><span style= {
        {
        color:s.green
    }
}

>Global Goals</span></SectionTitle> <p style= {
        {
        color:s.muted, fontSize:'1.05rem', lineHeight:1.7, maxWidth:'560px', fontWeight:300, marginBottom:'2rem'
    }
}

>Re:Cycle directly advances two United Nations Sustainable Development Goals — woven into every exchange on the platform.</p> <BtnPrimary onClick= {
    ()=>onNav('profile')
}

style= {
        {
        display:'inline-flex', marginTop:'1rem'
    }
}

>See My Impact Score ↗</BtnPrimary> </div> <div ref= {
    addReveal(3)
}

className="reveal" style= {
        {
        display:'flex', flexDirection:'column', gap:'1rem'
    }
}

> {

    [['12', 'Responsible Consumption & Production', 'Every item exchanged is waste diverted. We track sustainability impact scores for every transaction on the platform.', '#5ec4d4'],
    ['04', 'Quality Education', 'By making textbooks and lab tools freely accessible, Re:Cycle removes cost barriers for junior students at AEC.', '#4ecdc4']].map(([num, title, desc, col])=>(<div key= {
                num
            }

            className="sdg-goal-row" style= {
                    {
                    display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 1.25rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'12px', transition:'border-color .2s'
                }
            }

            > <div className="sdg-icon-box" style= {
                    {
                    display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', minWidth:'58px', height:'58px', borderRadius:'10px', background:col + '15', border:'1.5px solid ' + col + '33', flexShrink:0
                }
            }

            > <div style= {
                    {
                    fontFamily:"'Syne',sans-serif", fontSize:'.55rem', fontWeight:700, color:col, letterSpacing:'.1em', textTransform:'uppercase', lineHeight:1
                }
            }

            >SDG</div> <div style= {
                    {
                    fontFamily:"'Syne',sans-serif", fontSize:'1.35rem', fontWeight:800, color:col, lineHeight:1.1
                }
            }

            > {
                num
            }

            </div> </div> <div><h4 style= {
                    {
                    fontSize:'.9rem', fontWeight:700, marginBottom:'.2rem'
                }
            }

            > {
                title
            }

            </h4><p style= {
                    {
                    fontSize:'.8rem', color:s.muted, lineHeight:1.55
                }
            }

            > {
                desc
            }

            </p></div> </div>))
}

<div className="sdg-goal-row" style= {
        {
        display:'flex', alignItems:'center', gap:'1rem', padding:'1rem 1.25rem', background:'linear-gradient(135deg,#0a1a26,#060e18)', border:'1px solid #3ba8c433', borderRadius:'12px'
    }
}

> <div style= {
        {
        fontSize:'1.5rem', minWidth:'3rem'
    }
}

>🎯</div> <div><h4 style= {
        {
        fontSize:'.9rem', fontWeight:700, marginBottom:'.2rem', color:s.green
    }
}

>Target: December 2026</h4><p style= {
        {
        fontSize:'.8rem', color:s.muted, lineHeight:1.55
    }
}

>500+ items exchanged · 250+ certificates issued · 1 AEC transformed into a circular economy hub.</p></div> </div> </div> </div> </div> {
    /* CERTIFICATE PREVIEW */
}

<section className="section-pad" style= {
        {
        padding:'6rem 2rem', maxWidth:'1200px', margin:'0 auto'
    }
}

> <div ref= {
    addReveal(4)
}

className="reveal donate-two-col" style= {
        {
        display:'grid', gridTemplateColumns:'1fr 1fr', gap:'4rem', alignItems:'start'
    }
}

> <div> <SectionTag>Seniors</SectionTag> <SectionTitle>Donate an Item</SectionTitle> <p style= {
        {
        color:s.muted, fontSize:'1.05rem', fontWeight:300, marginBottom:'2rem'
    }
}

>You've finished using it. A junior needs it. Close the loop.</p>
 <div style= {
        {
        background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', padding:'2.5rem'
    }
}

> {
    [['Item Name', 'text', 'e.g. Cormen CLRS'], ['Category', 'select', '']].map(([label, type, ph], i)=>(<div key= {
                i
            }

            style= {
                    {
                    marginBottom:'1rem'
                }
            }

            > <label style= {
                    {
                    display:'block', fontSize:'.78rem', fontWeight:600, color:s.muted, letterSpacing:'.06em', textTransform:'uppercase', marginBottom:'.4rem'
                }
            }

            > {
                label
            }

            </label> {
                type==='select'

                ? <select onClick= {
                    onLogin
                }

                style= {
                        {
                        width:'100%', background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.65rem .9rem', color:s.text, fontFamily:"'DM Sans',sans-serif", fontSize:'.9rem'
                    }
                }

                > <option>Books</option><option>Drawing Instruments</option><option>Workshop Coat</option><option>Calculator</option><option>Laptops &amp; Devices</option> </select> : <input onClick= {
                    onLogin
                }

                type= {
                    type
                }

                placeholder= {
                    ph
                }

                style= {
                        {
                        width:'100%', background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.65rem .9rem', color:s.text, fontFamily:"'DM Sans',sans-serif", fontSize:'.9rem'
                    }
                }

                />
            }

            </div>))
}

<div onClick= {
    onLogin
}

style= {
        {
        border:'2px dashed ' + s.border, borderRadius:'10px', padding:'2rem', textAlign:'center', cursor:'pointer', marginBottom:'1.25rem', transition:'all .2s'
    }
}

onMouseEnter= {
    e=> {
        e.currentTarget.style.borderColor=s.green; e.currentTarget.style.background=s.greenDim;
    }
}

onMouseLeave= {
    e=> {
        e.currentTarget.style.borderColor=s.border; e.currentTarget.style.background='transparent';
    }
}

> <div style= {
        {
        fontSize:'2rem', marginBottom:'.5rem'
    }
}

>📷</div> <div style= {
        {
        fontSize:'.85rem', color:s.muted
    }
}

>Click to upload photo of item<br/><span style= {
        {
        fontSize:'.75rem', opacity:.5
    }
}

>JPG, PNG up to 5MB</span></div> </div> <BtnPrimary onClick= {
    onLogin
}

style= {
        {
        width:'100%', justifyContent:'center'
    }
}

>Submit for Verification →</BtnPrimary> </div> </div> {
    /* ENHANCED Certificate card */
}

<div> <SectionTag>Certification</SectionTag> <SectionTitle>Earn Your Certificate</SectionTitle> <p style= {
        {
        color:s.muted, fontSize:'1.05rem', fontWeight:300, marginBottom:'2rem'
    }
}

>Both donor and recipient receive a verifiable PDF certificate after every successful exchange.</p> {
    /* Certificate preview card — animated float */
}

<div className="cert-preview-card cert-glow-border cert-bg" style= {
        {
        background:'linear-gradient(135deg,#0a1a26 0%,#060e18 100%)', border:'1px solid #3ba8c444', borderRadius:'16px', padding:'2.5rem', position:'relative', overflow:'hidden', boxShadow:'0 0 80px #5ec4d410'
    }
}

> {
    /* Top accent line */
}

<div style= {
        {
        position:'absolute', top:0, left:0, right:0, height:'3px', background:'linear-gradient(90deg,transparent,#5ec4d4,#4ecdc4,transparent)'
    }
}

/> <div style= {
        {
        position:'relative', textAlign:'center'
    }
}

> {
    /* Tier badges */
}

<div style= {
        {
        display:'flex', justifyContent:'center', gap:'.75rem', marginBottom:'1.5rem'
    }
}

> {
    [['🌱', 'Standard', '#5ec4d4'], ['⭐', 'Silver', '#7ba3b0'], ['🏆', 'Golden', '#fbbf24']].map(([icon, label, color])=>(<div key= {
                label
            }

            style= {
                    {
                    textAlign:'center', background:color + '12', border:'1px solid ' + color + '35', borderRadius:'12px', padding:'.85rem .7rem', minWidth:'80px'
                }
            }

            > <div style= {
                    {
                    fontSize:'1.5rem', marginBottom:'.3rem'
                }
            }

            > {
                icon
            }

            </div> <div style= {
                    {
                    fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.75rem', color, letterSpacing:'.04em'
                }
            }

            > {
                label
            }

            </div> <div style= {
                    {
                    fontSize:'.62rem', color:s.muted, marginTop:'.2rem'
                }
            }

            > {
                label==='Standard' ?'1st':'Silver'===label?'10th':'25th'
            }

            exchange</div> </div>))
}

</div> <div style= {
        {
        fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1rem', letterSpacing:'.1em', textTransform:'uppercase', color:s.muted, marginBottom:'.35rem'
    }
}

>Certificate of</div> <div style= {
        {
        fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.5rem', color:s.text, marginBottom:'.5rem'
    }
}

>Sustainability Impact</div> <p style= {
        {
        fontSize:'.85rem', color:s.muted, lineHeight:1.6, marginBottom:'1.5rem'
    }
}

>Issued by MSSC, Assam Engineering College. Verified on the Re:Cycle ledger. SDG 12 aligned.</p> <div style= {
        {
        display:'flex', gap:'.6rem', justifyContent:'center', flexWrap:'wrap', marginBottom:'1.5rem'
    }
}

> {
    ['SDG 12 Aligned', 'MSSC Verified', 'AEC Endorsed'].map(t=>(<span key= {
                t
            }

            style= {
                    {
                    background:s.greenDim, border:'1px solid #3ba8c444', borderRadius:'6px', padding:'.35rem .75rem', fontSize:'.72rem', fontWeight:600, color:s.green
                }
            }

            > {
                t
            }

            </span>))
}

</div> <BtnPrimary onClick= {
    onLogin
}

style= {
        {
        justifyContent:'center'
    }
}

>View My Certificates ↗</BtnPrimary> </div> {
    /* Bottom accent line */
}

<div style= {
        {
        position:'absolute', bottom:0, left:0, right:0, height:'2px', background:'linear-gradient(90deg,transparent,#5ec4d430,transparent)'
    }
}

/> </div> </div> </div> </section> {
    /* LIVE ACTIVITY — scroll reveal */
}

<div className="reveal" ref= {
    addReveal(5)
}

style= {
        {
        borderTop:'1px solid ' + s.border
    }
}

> <div style= {
        {
        maxWidth:'1200px', margin:'0 auto', padding:'3rem 2rem 2.5rem'
    }
}

> {
    /* Header row */
}

<div style= {
        {
        display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.5rem'
    }
}

> <div style= {
        {
        display:'flex', alignItems:'center', gap:'.55rem'
    }
}

> {
    /* Live pulse dot */
}

<span style= {
        {
        position:'relative', width:'8px', height:'8px', display:'inline-block', flexShrink:0
    }
}

> <span style= {
        {
        display:'block', width:'8px', height:'8px', borderRadius:'50%', background:s.green
    }
}

/> <span className="ping-ring" /> </span> <span style= {
        {
        fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.8rem', letterSpacing:'.1em', textTransform:'uppercase', color:s.green
    }
}

>Live Activity</span> </div> <div style= {
        {
        flex:1, height:'1px', background:'linear-gradient(90deg,' + s.border + ',transparent)'
    }
}

/> <span style= {
        {
        fontSize:'.7rem', color:s.muted, opacity:.6
    }
}

>Re:Cycle · MSSC Centre</span> </div> {
    /* Scrolling ticker */
}

<div style= {
        {
        overflow:'hidden', position:'relative', borderRadius:'10px', border:'1px solid ' + s.border, background:s.surface
    }
}

> <div style= {
        {
        position:'absolute', left:0, top:0, bottom:0, width:'80px', background:'linear-gradient(90deg,' + s.surface + ',transparent)', zIndex:2, pointerEvents:'none'
    }
}

/> <div style= {
        {
        position:'absolute', right:0, top:0, bottom:0, width:'80px', background:'linear-gradient(-90deg,' + s.surface + ',transparent)', zIndex:2, pointerEvents:'none'
    }
}

/> <div className="ticker-track" style= {
        {
        gap:'0', padding:'.85rem 0'
    }
}

> {
    [...feed, ...feed].map((item, i)=>(<span key= {
                i
            }

            style= {
                    {
                    display:'inline-flex', alignItems:'center', fontSize:'.8rem', color:s.muted, flexShrink:0, padding:'0 2.5rem', borderRight:'1px solid ' + s.border, whiteSpace:'nowrap'
                }
            }

            > {
                item
            }

            </span>))
}

</div> </div> </div> </div> {
    /* FOOTER */
}

<footer className="premium-footer" style= {
        {
        borderTop:'1px solid ' + s.border, background:'linear-gradient(180deg,' + s.surface + ',#050b12)'
    }
}

> <div style= {
        {
        padding:'1.5rem 2rem', display:'flex', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'.75rem', borderBottom:'1px solid ' + s.border
    }
}

> <div style= {
        {
        fontFamily:"'Syne',sans-serif", fontSize:'1.1rem', fontWeight:800, color:s.green
    }
}

> Re<span style= {
        {
        color:s.muted, fontWeight:400
    }
}

>:</span>Cycle <span style= {
        {
        fontSize:'.62rem', marginLeft:'.3rem', color:s.muted, fontWeight:500, background:s.card, border:'1px solid ' + s.border, borderRadius:'4px', padding:'.1rem .3rem', verticalAlign:'middle'
    }
}

>AEC</span> </div> <div style= {
        {
        display:'flex', gap:'.4rem', flexWrap:'wrap'
    }
}

> {
    ['SDG 12', 'SDG 4', '♻ Circular Economy', 'Millennium Fellowship 2026'].map(t=>(<span key= {
                t
            }

            style= {
                    {
                    fontSize:'.68rem', fontWeight:600, padding:'.2rem .55rem', borderRadius:'100px', background:s.greenDim, border:'1px solid ' + s.green + '33', color:s.green, whiteSpace:'nowrap'
                }
            }

            > {
                t
            }

            </span>))
}

</div> </div> <div className="footer-bottom-row" style= {
        {
        padding:'1rem 2rem', display:'flex', flexDirection:'row', alignItems:'center', justifyContent:'space-between', flexWrap:'wrap', gap:'.4rem'
    }
}

> <div style= {
        {
        fontSize:'.76rem', color:s.muted, lineHeight:1.6
    }
}

> Built by <a href="#" style= {
        {
        color:s.green, textDecoration:'none', fontWeight:600
    }
}

>Priyanuj Das</a> · CSE Coordinator, MSSC · Millennium Fellowship 2026 </div> <div style= {
        {
        fontSize:'.72rem', color:s.muted, opacity:.7, textAlign:'right'
    }
}

> MSSC Centre · Canteen Top Floor, AEC · Jalukbari, Guwahati </div> </div> </footer> </div> </div>);
}

;

// --- MARKETPLACE PAGE (Sharetribe-inspired advanced filters) --
function MarketplacePage({
    items, onRequest, onNav, saved, onToggleSave, onOpenDetail

}) {
    const [activeCat,
    setActiveCat]=useState('All');
    const [statusOnly,
    setStatusOnly]=useState(false);
    const [search,
    setSearch]=useState('');
    const [sortBy,
    setSortBy]=useState('newest');
    const [maxPrice,
    setMaxPrice]=useState(20000);
    const [activeDept,
    setActiveDept]=useState('All');
    const [activeCond,
    setActiveCond]=useState('All');
    const [showFilters,
    setShowFilters]=useState(false);
    const [viewMode,
    setViewMode]=useState('grid'); // 'grid' | 'list'

    const cats=['All',
    'Books',
    'Drawing Instruments',
    'Workshop Coat',
    'Calculator',
    'Laptops & Devices'];
    const depts=['All',
    'CSE',
    'ETE',
    'EE',
    'ME',
    'CE',
    'Chemical',
    'IPE',
    'MCA'];
    const conds=['All',
    'Excellent',
    'Very Good',
    'Good'];

    const catEmojis= {
        'Books': '📚', 'Drawing Instruments':'📐', 'Workshop Coat':'🧥', 'Calculator':'🔢', 'Laptops & Devices':'💻'
    }

    ;

    const filtered=items.filter(item=> {
            const matchCat=activeCat==='All' || item.cat===activeCat;
            const matchStatus= !statusOnly || item.status==='Available';
            const matchDept=activeDept==='All' || item.dept===activeDept;
            const matchCond=activeCond==='All' || item.cond===activeCond;
            const matchPrice=item.price<=maxPrice;
            const q=search.toLowerCase();
            const matchSearch= !q || item.title.toLowerCase().includes(q)||item.donor.toLowerCase().includes(q)||item.tags.some(t=>t.includes(q));
            return matchCat&&matchStatus&&matchDept&&matchCond&&matchPrice&&matchSearch;

        }).sort((a, b)=> {
            if (sortBy==='price-asc') return a.price-b.price;
            if (sortBy==='price-desc') return b.price-a.price;
            if (sortBy==='rating') return b.rating-a.rating;
            if (sortBy==='free') return a.price-b.price;
            return b.id-a.id; // newest
        });

    const activeFilterCount=[activeCat !=='All',
    activeDept !=='All',
    activeCond !=='All',
    statusOnly,
    maxPrice<20000].filter(Boolean).length;

    return (<div style= {
                {
                paddingTop:'62px'
            }
        }

        > <section style= {
                {
                padding:'2rem 2rem 6rem', maxWidth:'1200px', margin:'0 auto'
            }
        }

        > {
            /* Header */
        }

        <div style= {
                {
                display:'flex', justifyContent:'space-between', alignItems:'flex-end', marginBottom:'1.5rem', flexWrap:'wrap', gap:'1rem'
            }
        }

        > <div> <SectionTag>Marketplace</SectionTag> <SectionTitle style= {
                {
                marginBottom:'.25rem'
            }
        }

        >All Listings</SectionTitle> <div style= {
                {
                fontSize:'.82rem', color:s.muted
            }
        }

        > {
            filtered.length
        }

        of {
            items.length
        }

        items</div> </div> <BtnPrimary onClick= {
            ()=>onNav('donate-page')
        }

        style= {
                {
                padding:'.5rem 1.1rem', fontSize:'.82rem', borderRadius:'6px'
            }
        }

        >+ Donate Item</BtnPrimary> </div> {
            /* Search + Sort bar */
        }

        <div className="filter-bar" style= {
                {
                display:'flex', gap:'.75rem', marginBottom:'1rem', alignItems:'center', flexWrap:'wrap'
            }
        }

        > <div style= {
                {
                position:'relative', flex:1, minWidth:'220px'
            }
        }

        > <span style= {
                {
                position:'absolute', left:'.85rem', top:'50%', transform:'translateY(-50%)', color:s.muted, fontSize:'.9rem', pointerEvents:'none'
            }
        }

        >🔍</span> <input value= {
            search
        }

        onChange= {
            e=>setSearch(e.target.value)
        }

        placeholder="Search items, donors, tags…"

        style= {
                {
                width:'100%', background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.6rem 1rem .6rem 2.4rem', color:s.text, fontFamily:"'DM Sans',sans-serif", fontSize:'.88rem'
            }
        }

        /> </div> <select className="sort-select" value= {
            sortBy
        }

        onChange= {
            e=>setSortBy(e.target.value)
        }

        > <option value="newest" >Newest First</option> <option value="rating" >Highest Rated</option> <option value="price-asc" >Price: Low → High</option> <option value="price-desc" >Price: High → Low</option> <option value="free" >Free Items First</option> </select> {
            /* Filter toggle */
        }

        <button onClick= {
            ()=>setShowFilters(p=> !p)
        }

        style= {
                {
                background:showFilters?s.greenDim:'transparent', border:'1px solid ' + (showFilters?s.green:s.border), borderRadius:'8px', padding:'.5rem .9rem', color:showFilters?s.green:s.muted, fontFamily:"'DM Sans',sans-serif", fontSize:'.82rem', fontWeight:600, cursor:'pointer', display:'flex', alignItems:'center', gap:'.4rem', transition:'all .2s', whiteSpace:'nowrap'
            }
        }

        > ⚙ Filters {
            activeFilterCount>0&&<span style= {
                    {
                    background:s.green, color:'#060d14', borderRadius:'50%', width:'16px', height:'16px', display:'inline-flex', alignItems:'center', justifyContent:'center', fontSize:'.62rem', fontWeight:700
                }
            }

            > {
                activeFilterCount
            }

            </span>
        }

        </button> {
            /* View toggle */
        }

        <div style= {
                {
                display:'flex', background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', overflow:'hidden'
            }
        }

        > {
            [['grid', '⊞'], ['list', '☰']].map(([m, icon])=>(<button key= {
                        m
                    }

                    onClick= {
                        ()=>setViewMode(m)
                    }

                    style= {
                            {
                            padding:'.45rem .7rem', background:viewMode===m?s.greenDim:'transparent', border:'none', color:viewMode===m?s.green:s.muted, cursor:'pointer', fontSize:'.9rem', transition:'all .2s'
                        }
                    }

                    > {
                        icon
                    }

                    </button>))
        }

        </div> </div> {
            /* Advanced filter panel */
        }

            {
            showFilters&&(<div className="filter-panel" style= {
                        {
                        display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'1rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'12px', padding:'1.25rem 1.5rem', marginBottom:'1rem', animation:'slideIn .25s ease both'
                    }
                }

                > <div> <div style= {
                        {
                        fontSize:'.7rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'.6rem'
                    }
                }

                >Department</div> <select className="sort-select" value= {
                    activeDept
                }

                onChange= {
                    e=>setActiveDept(e.target.value)
                }

                style= {
                        {
                        width:'100%'
                    }
                }

                > {
                    depts.map(d=><option key= {
                            d
                        }

                        > {
                            d
                        }

                        </option>)
                }

                </select> </div> <div> <div style= {
                        {
                        fontSize:'.7rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'.6rem'
                    }
                }

                >Condition</div> <select className="sort-select" value= {
                    activeCond
                }

                onChange= {
                    e=>setActiveCond(e.target.value)
                }

                style= {
                        {
                        width:'100%'
                    }
                }

                > {
                    conds.map(c=><option key= {
                            c
                        }

                        > {
                            c
                        }

                        </option>)
                }

                </select> </div> <div> <div style= {
                        {
                        fontSize:'.7rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'.6rem'
                    }
                }

                >Max Price: {
                    maxPrice>=20000?'Any':'₹' + maxPrice.toLocaleString('en-IN')
                }

                </div> <input type="range" className="range-slider" min= {
                    0
                }

                max= {
                    20000
                }

                step= {
                    500
                }

                value= {
                    maxPrice
                }

                onChange= {
                    e=>setMaxPrice(Number(e.target.value))
                }

                /> </div> <div> <div style= {
                        {
                        fontSize:'.7rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'.6rem'
                    }
                }

                >Availability</div> <label style= {
                        {
                        display:'flex', alignItems:'center', gap:'.6rem', cursor:'pointer'
                    }
                }

                > <div onClick= {
                    ()=>setStatusOnly(p=> !p)
                }

                style= {
                        {
                        width:'36px', height:'20px', borderRadius:'100px', background:statusOnly?s.green:s.border, position:'relative', transition:'background .2s', cursor:'pointer', flexShrink:0
                    }
                }

                > <div style= {
                        {
                        position:'absolute', top:'2px', left:statusOnly?'18px':'2px', width:'16px', height:'16px', borderRadius:'50%', background:'white', transition:'left .2s'
                    }
                }

                /> </div> <span style= {
                        {
                        fontSize:'.82rem', color:s.muted
                    }
                }

                >Available only</span> </label> </div> {
                    (activeFilterCount>0)&&(<div style= {
                                {
                                gridColumn:'1/-1', display:'flex', justifyContent:'flex-end'
                            }
                        }

                        > <button onClick= {
                            ()=> {
                                setActiveCat('All'); setActiveDept('All'); setActiveCond('All'); setStatusOnly(false); setMaxPrice(20000);
                            }
                        }

                        style= {
                                {
                                background:'none', border:'1px solid ' + s.border, borderRadius:'6px', padding:'.3rem .75rem', color:s.muted, fontSize:'.78rem', cursor:'pointer', fontFamily:"'DM Sans',sans-serif"
                            }
                        }

                        >Clear all filters</button> </div>)
                }

                </div>)
        }

            {
            /* Category chips */
        }

        <div style= {
                {
                marginBottom:'1.5rem'
            }
        }

        > <div style= {
                {
                fontSize:'.68rem', fontWeight:700, letterSpacing:'.1em', textTransform:'uppercase', color:s.muted, marginBottom:'.6rem'
            }
        }

        >Category</div> <div style= {
                {
                display:'flex', gap:'.5rem', flexWrap:'wrap'
            }
        }

        > {
            cats.map(cat=> {
                    const isActive=activeCat===cat;

                    return (<button key= {
                            cat
                        }

                        onClick= {
                            ()=>setActiveCat(cat)
                        }

                        style= {
                                {
                                display:'inline-flex', alignItems:'center', gap:'.35rem',
                                padding:'.4rem .9rem',
                                borderRadius:'100px',
                                border:'1px solid ' + (isActive ? s.green : s.border),
                                background: isActive ? s.greenDim : s.surface,
                                color: isActive ? s.green : s.muted,
                                fontFamily:"'DM Sans',sans-serif",
                                fontSize:'.82rem', fontWeight: isActive ? 600 : 400,
                                cursor:'pointer',
                                transition:'all .18s ease',
                                whiteSpace:'nowrap',
                            }
                        }

                        > {
                            catEmojis[cat] && <span style= {
                                    {
                                    fontSize:'.9rem'
                                }
                            }

                            > {
                                catEmojis[cat]
                            }

                            </span>
                        }

                            {
                            cat
                        }

                        </button>);
                })
        }

        </div> </div> {
            /* Results */
        }

            {
            filtered.length===0 ? <div style= {
                    {
                    textAlign:'center', padding:'4rem 2rem', color:s.muted
                }
            }

            > <div style= {
                    {
                    fontSize:'3rem', marginBottom:'1rem'
                }
            }

            >🔍</div> <div style= {
                    {
                    fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'1.1rem', marginBottom:'.5rem'
                }
            }

            >No items found</div> <div style= {
                    {
                    fontSize:'.875rem', marginBottom:'1.5rem'
                }
            }

            >Try adjusting your filters or search term.</div> <button onClick= {
                ()=> {
                    setActiveCat('All'); setActiveDept('All'); setActiveCond('All'); setStatusOnly(false); setMaxPrice(20000); setSearch('');
                }
            }

            style= {
                    {
                    background:s.greenDim, border:'1px solid ' + s.green + '33', color:s.green, borderRadius:'8px', padding:'.5rem 1.25rem', fontFamily:"'DM Sans',sans-serif", fontWeight:600, fontSize:'.88rem', cursor:'pointer'
                }
            }

            >Clear filters</button> </div> : viewMode==='grid'

            ? <div style= {
                    {
                    display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(min(270px,100%),1fr))', gap:'1.5rem'
                }
            }

            > {
                filtered.map(item=><ItemCard key= {
                        item.id
                    }

                    item= {
                        item
                    }

                    onRequest= {
                        onRequest
                    }

                    onOpenDetail= {
                        onOpenDetail
                    }

                    saved= {
                        saved
                    }

                    onToggleSave= {
                        onToggleSave
                    }

                    />)
            }

            </div> : <div style= {
                    {
                    display:'flex', flexDirection:'column', gap:'.75rem'
                }
            }

            > {
                filtered.map(item=>(<div key= {
                            item.id
                        }

                        className="item-card-wrap" style= {
                                {
                                background:s.card, border:'1px solid ' + s.border, borderRadius:'12px', display:'flex', alignItems:'center', gap:'1.25rem', padding:'1rem 1.25rem', cursor:'pointer', transition:'all .2s'
                            }
                        }

                        onClick= {
                            ()=>onOpenDetail(item)
                        }

                        > <div style= {
                                {
                                width:'52px', height:'52px', borderRadius:'10px', background:'#0a1a26', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.75rem', flexShrink:0
                            }
                        }

                        > {
                            item.emoji
                        }

                        </div> <div style= {
                                {
                                flex:1, minWidth:0
                            }
                        }

                        > <div style= {
                                {
                                fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.92rem', marginBottom:'.2rem', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'
                            }
                        }

                        > {
                            item.title
                        }

                        </div> <div style= {
                                {
                                fontSize:'.78rem', color:s.muted
                            }
                        }

                        > {
                            item.donor
                        }

                        · {
                            item.dept
                        }

                        · {
                            item.cond
                        }

                        </div> </div> <div style= {
                                {
                                textAlign:'right', flexShrink:0
                            }
                        }

                        > <div style= {
                                {
                                fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.05rem', color:item.price===0?s.green:s.text
                            }
                        }

                        > {
                            item.price===0?'Free':'₹' + item.price.toLocaleString('en-IN')
                        }

                        </div> <span style= {
                                {
                                fontSize:'.7rem', padding:'.18rem .55rem', borderRadius:'100px', ...statusStyle[item.status]
                            }
                        }

                        > {
                            item.status
                        }

                        </span> </div> <button onClick= {
                            e=> {
                                e.stopPropagation(); onToggleSave(item.id);
                            }
                        }

                        style= {
                                {
                                background:'none', border:'1px solid ' + (saved.includes(item.id)?'#f87171':s.border), borderRadius:'7px', width:'32px', height:'32px', display:'flex', alignItems:'center', justifyContent:'center', cursor:'pointer', color:saved.includes(item.id)?'#f87171':s.muted, flexShrink:0, fontSize:'.9rem', transition:'all .2s'
                            }
                        }

                        > {
                            saved.includes(item.id)?'♥':'♡'
                        }

                        </button> </div>))
            }

            </div>
        }

        </section> </div>);
}

;

// --- DONATE PAGE ----------------------------------------------
// Category → engine key mapping
const DONATE_CATEGORIES=[ {
    label: 'Books / Textbooks', engine:'Textbooks', emoji:'📚', hint:'Semester textbooks, reference books, manuals'
}

,
{
label: 'Drawing Instruments', engine:'Tools', emoji:'📐', hint:'Compass, drafter, set square, T-scale'
}

,
{
label: 'Workshop / Lab Coat', engine:'Tools', emoji:'🧥', hint:'Apron, safety gear, protective clothing'
}

,
{
label: 'Calculator', engine:'Calculators', emoji:'🔢', hint:'Scientific calculators, graphing calculators'
}

,
{
label: 'Lab Equipment', engine:'Lab Equipment', emoji:'🔬', hint:'Multimeter, oscilloscope accessories, breadboard'
}

,
{
label: 'Laptops & Devices', engine:'Lab Equipment', emoji:'💻', hint:'Laptops, tablets, peripherals'
}

,
{
label: 'Notes / Printed Materials', engine:'Textbooks', emoji:'📝', hint:'Hand-written notes, printed slides, study material'
}

,
{
label: 'Workshop Tools', engine:'Tools', emoji:'🔧', hint:'Soldering iron, hand tools, workshop equipment'
}

,
];

const IMPACT_PREVIEW_COLORS= {
    'Lab Equipment': '#5ec4d4', 'Tools':'#4ecdc4', 'Textbooks':'#34d399', 'Calculators':'#fbbf24'
}

;

function DonatePage({
    onToast, onNav, user, onDonateSubmit

}) {
    const [step,
    setStep]=useState(1);
    const [uploadDone,
    setUploadDone]=useState(false);
    const [uploading,
    setUploading]=useState(false);
    const [submitting,
    setSubmitting]=useState(false);
    const [dragOver,
    setDragOver]=useState(false);

    const [form,
    setForm]=useState({
        name:'', category:'', subject:'', condition:'', desc:'',
        dept: (user && user.dept) || 'CSE', year: (user && user.year) || '3rd Year',
        price:'0', donationType:'donate'
    });

const update=(k, v)=>setForm(p=>({
        ...p, [k]:v
    }));

// Live impact score preview
const selectedCat=DONATE_CATEGORIES.find(c=>c.label===form.category);
const engineCat=(selectedCat && selectedCat.engine) || null;

const previewScore=engineCat && form.condition ? calculateImpactScore({
    category:engineCat, condition:form.condition, role:'donor'
}) : null;
const previewColor=engineCat ? IMPACT_PREVIEW_COLORS[engineCat] : s.green;

// Validation
const step1Valid=form.name.trim() && form.category && form.condition;

const goNext=(n)=> {
    if (n===2 && !step1Valid) {
        onToast('⚠ Missing fields', 'Please fill all required fields.', '⚠');
        return;
    }

    if (n===3 && !uploadDone) {
        onToast('📷 Photo required', 'Please upload a photo of your item first.', '📷');
        return;
    }

    setStep(n);

    window.scrollTo({
        top:0, behavior:'smooth'
    });
}

;

const simulateUpload=()=> {
    setUploading(true);

    setTimeout(()=> {
            setUploading(false); setUploadDone(true);
        }

        , 1200);
}

;

const submit=()=> {
    setSubmitting(true);

    setTimeout(()=> {

            // Build new item object
            const newItem= {
                id: 'RC-' + String(Date.now()).slice(-4),
                assetTag: 'RC-' + String(Math.floor(1000+Math.random()*9000)),
                title: form.name,
                category: (selectedCat && selectedCat.engine) || 'Textbooks',
                emoji: (selectedCat && selectedCat.emoji) || '📦',
                dept: form.dept,
                year: form.year,
                condition:form.condition,
                price: form.donationType==='donate' ? 0 : parseInt(form.price)||0,
                status: 'Pending', // pending MSSC verification

                donor: user ? user.name + ' · ' + user.dept : 'Anonymous',
                desc: form.desc || form.subject ? form.subject+' · ' : '' + form.condition + ' condition.',
                subject: form.subject,
                rating: null,
                reviews: 0,
                tags: [form.dept, form.condition, engineCat||'General'],
                submittedAt: new Date().toLocaleDateString('en-IN', {
                    day:'2-digit', month:'short', year:'numeric'
                }),
            score: previewScore,
        }

        ;

        // Build exchange history entry
        const newTxn= {
            id: newItem.assetTag,
            date: newItem.submittedAt,
            emoji: newItem.emoji,
            title: form.name,
            category: (selectedCat && selectedCat.engine) || 'Textbooks',
            condition: form.condition,
            role: 'donor',
            status: 'Pending',
            recipient: 'Awaiting junior assignment',
            rating: null,
        }

        ;

        onDonateSubmit(newItem, newTxn, form.donationType);
        setSubmitting(false);
        onToast('✅ Item submitted!', '"' + form.name + '" is pending MSSC verification. Score: +' + previewScore + ' pts once confirmed.');
        setStep(1);

        setForm({
            name:'', category:'', subject:'', condition:'', desc:'',
            dept:(user&&user.dept)||'CSE', year:(user&&user.year)||'3rd Year', price:'0', donationType:'donate'
        });
    setUploadDone(false);
    onNav('profile');
}

, 900);
}

;

const stepCircle=(n)=> {
    const done=step>n,
    active=step===n;

    return (<div style= {
                {
                width:'30px', height:'30px', borderRadius:'50%', display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'.75rem', fontWeight:700,
                border:'2px solid ' + (done ? s.green : active ? s.green : s.border),
                color:done?'#060d14':active?s.green:s.muted,
                background:done?s.green:active?s.greenDim:'transparent',
                transition:'all .3s', flexShrink:0
            }
        }

        > {
            done?'✓':n
        }

        </div>);
}

;

const inputStyle= {
    width: '100%', background:s.surface, border:'1px solid ' + s.border,
        borderRadius:'8px', padding:'.65rem .9rem', color:s.text,
        fontFamily:"'DM Sans',sans-serif", fontSize:'.9rem', outline:'none',
}

;

const labelStyle= {
    display: 'block', fontSize:'.75rem', fontWeight:600, color:s.muted,
        letterSpacing:'.06em', textTransform:'uppercase', marginBottom:'.4rem',
}

;

return (<div style= {
            {
            paddingTop:'76px'
        }
    }

    > <section style= {
            {
            padding:'2rem 2rem 6rem', maxWidth:'720px', margin:'0 auto'
        }
    }

    > <SectionTag>Seniors · Step-by-Step</SectionTag> <SectionTitle>Donate an Item</SectionTitle> <p style= {
            {
            color:s.muted, fontSize:'1rem', fontWeight:300, marginBottom:'2.5rem', lineHeight:1.7
        }
    }

    > Complete the three steps below. Your item goes live after MSSC Coordinator verification at <span style= {
            {
            color:s.green, fontWeight:500
        }
    }

    > Canteen Top Floor, AEC</span>. </p> {
        /* -- Step progress bar -- */
    }

    <div style= {
            {
            display:'flex', alignItems:'center', marginBottom:'2.5rem'
        }
    }

    > {
        [1, 2, 3].map((n, i)=>(<div key= {
                    n
                }

                style= {
                        {
                        display:'flex', alignItems:'center', flex:i<2?1:'auto'
                    }
                }

                > <div style= {
                        {
                        display:'flex', alignItems:'center', gap:'.55rem'
                    }
                }

                > {
                    stepCircle(n)
                }

                <span style= {
                        {
                        fontSize:'.78rem', fontWeight:step===n?600:400, color:step===n?s.text:step>n?s.green:s.muted, transition:'color .3s'
                    }
                }

                > {
                    ['Item Details', 'Photo Upload', 'Review & Submit'][i]
                }

                </span> </div> {
                    i<2&&<div style= {
                            {
                            flex:1, height:'2px', background:step>n?s.green:s.border, margin:'0 .75rem', transition:'background .5s'
                        }
                    }

                    />
                }

                </div>))
    }

    </div> {
        /* ======== STEP 1 ======== */
    }

        {
        step===1&&(<div style= {
                    {
                    background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', padding:'2.25rem', animation:'slideIn .35s ease both'
                }
            }

            > {
                /* Listing type toggle */
            }

            <div style= {
                    {
                    marginBottom:'1.5rem'
                }
            }

            > <label style= {
                labelStyle
            }

            >Listing Type</label> <div style= {
                    {
                    display:'grid', gridTemplateColumns:'1fr 1fr', background:s.surface, border:'1px solid ' + s.border, borderRadius:'10px', overflow:'hidden'
                }
            }

            > {
                [['donate', '🎁', 'Donate Free', 'No cost to the recipient'], ['sell', '💰', 'Sell at Price', 'Fair price, MSSC-reviewed']].map(([val, icon, lbl, sub])=>(<button key= {
                            val
                        }

                        onClick= {
                            ()=>update('donationType', val)
                        }

                        style= {
                                {
                                padding:'.75rem 1rem', background:form.donationType===val?s.greenDim:'transparent',
                                border:'none', color:form.donationType===val?s.green:s.muted,
                                fontFamily:"'DM Sans',sans-serif", cursor:'pointer', transition:'all .2s', textAlign:'left'
                            }
                        }

                        > <div style= {
                                {
                                fontWeight:700, fontSize:'.9rem', marginBottom:'.15rem'
                            }
                        }

                        > {
                            icon
                        }

                            {
                            lbl
                        }

                        </div> <div style= {
                                {
                                fontSize:'.72rem', opacity:.75
                            }
                        }

                        > {
                            sub
                        }

                        </div> </button>))
            }

            </div> </div> {
                /* Item name + category */
            }

            <div className="form-grid" style= {
                    {
                    display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'
                }
            }

            > <div> <label style= {
                labelStyle
            }

            >Item Name *</label> <input value= {
                form.name
            }

            onChange= {
                e=>update('name', e.target.value)
            }

            placeholder="e.g. Cormen CLRS 4th Ed."

            style= {
                    {
                    ...inputStyle, borderColor: !form.name&&step>0?s.border:s.border
                }
            }

            /> </div> <div> <label style= {
                labelStyle
            }

            >Category *</label> <select value= {
                form.category
            }

            onChange= {
                e=>update('category', e.target.value)
            }

            style= {
                inputStyle
            }

            > <option value="" >Select category…</option> {
                DONATE_CATEGORIES.map(c=>(<option key= {
                            c.label
                        }

                        value= {
                            c.label
                        }

                        > {
                            c.emoji
                        }

                            {
                            c.label
                        }

                        </option>))
            }

            </select> {
                selectedCat&&<div style= {
                        {
                        fontSize:'.7rem', color:s.muted, marginTop:'.3rem'
                    }
                }

                >💡 {
                    selectedCat.hint
                }

                </div>
            }

            </div> </div> {
                /* Subject + Condition */
            }

            <div className="form-grid" style= {
                    {
                    display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'
                }
            }

            > <div> <label style= {
                labelStyle
            }

            >Subject / Use</label> <input value= {
                form.subject
            }

            onChange= {
                e=>update('subject', e.target.value)
            }

            placeholder="e.g. Algorithms, Circuit Lab" style= {
                inputStyle
            }

            /> </div> <div> <label style= {
                labelStyle
            }

            >Condition *</label> <select value= {
                form.condition
            }

            onChange= {
                e=>update('condition', e.target.value)
            }

            style= {
                inputStyle
            }

            > <option value="" >Select condition…</option> {

                [ ['Excellent', '✨ Excellent — Like new, no marks'],
                ['Like New', '🌟 Like New — Minimal use'],
                ['Very Good', '👍 Very Good — Minor wear only'],
                ['Good', '✅ Good — Normal use, fully functional'],
                ['Fair', '⚠ Fair — Visible wear, still usable'],
                ].map(([v, l])=><option key= {
                        v
                    }

                    value= {
                        v
                    }

                    > {
                        l
                    }

                    </option>)
            }

            </select> {
                CONDITION_BONUS_ELIGIBLE.includes(form.condition)&&(<div style= {
                            {
                            fontSize:'.7rem', color:'#fbbf24', marginTop:'.3rem'
                        }
                    }

                    >⭐ +5 MSSC Quality Bonus eligible</div>)
            }

            </div> </div> {
                /* Price (sell only) */
            }

                {
                form.donationType==='sell' &&(<div style= {
                            {
                            marginBottom:'1rem'
                        }
                    }

                    > <label style= {
                        labelStyle
                    }

                    >Asking Price (₹)</label> <div style= {
                            {
                            position:'relative'
                        }
                    }

                    > <span style= {
                            {
                            position:'absolute', left:'.9rem', top:'50%', transform:'translateY(-50%)', color:s.muted, fontWeight:600
                        }
                    }

                    >₹</span> <input type="number" min="0" value= {
                        form.price
                    }

                    onChange= {
                        e=>update('price', e.target.value)
                    }

                    placeholder="500" style= {
                            {
                            ...inputStyle, paddingLeft:'2rem'
                        }
                    }

                    /> </div> <div style= {
                            {
                            fontSize:'.72rem', color:s.muted, marginTop:'.3rem'
                        }
                    }

                    > 💡 Recommended: ≤50% of original price. MSSC Coordinator will review for fairness. </div> </div>)
            }

                {
                /* Description */
            }

            <div style= {
                    {
                    marginBottom:'1rem'
                }
            }

            > <label style= {
                labelStyle
            }

            >Description</label> <textarea value= {
                form.desc
            }

            onChange= {
                e=>update('desc', e.target.value)
            }

            rows= {
                3
            }

            placeholder="Describe the item's condition, edition, what's included, any damage…"

            style= {
                    {
                    ...inputStyle, resize:'vertical', lineHeight:1.6
                }
            }

            /> </div> {
                /* Dept + Year */
            }

            <div style= {
                    {
                    display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1.75rem'
                }
            }

            > <div> <label style= {
                labelStyle
            }

            >Your Department</label> <select value= {
                form.dept
            }

            onChange= {
                e=>update('dept', e.target.value)
            }

            style= {
                inputStyle
            }

            > {
                ['CSE', 'ETE', 'EE', 'ME', 'CE', 'Chemical', 'IPE', 'IE', 'MCA', 'MTech'].map(d=><option key= {
                        d
                    }

                    > {
                        d
                    }

                    </option>)
            }

            </select> </div> <div> <label style= {
                labelStyle
            }

            >Your Year</label> <select value= {
                form.year
            }

            onChange= {
                e=>update('year', e.target.value)
            }

            style= {
                inputStyle
            }

            > {
                ['2nd Year', '3rd Year', '4th Year', 'MCA', 'MTech', 'Alumni'].map(y=><option key= {
                        y
                    }

                    > {
                        y
                    }

                    </option>)
            }

            </select> </div> </div> {
                /* -- Live Impact Score Preview -- */
            }

                {
                previewScore !==null && (<div style= {
                            {
                            background:previewColor + '12', border:'1px solid ' + previewColor + '33',
                            borderRadius:'12px', padding:'1.1rem 1.4rem', marginBottom:'1.5rem',
                            display:'flex', alignItems:'center', gap:'1.25rem', animation:'slideIn .3s ease both'
                        }
                    }

                    > <div style= {
                            {
                            textAlign:'center', minWidth:'56px'
                        }
                    }

                    > <div style= {
                            {
                            fontFamily:"'Syne',sans-serif", fontSize:'2rem', fontWeight:800, color:previewColor, lineHeight:1
                        }
                    }

                    > + {
                        previewScore
                    }

                    </div> <div style= {
                            {
                            fontSize:'.6rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.06em'
                        }
                    }

                    >pts</div> </div> <div> <div style= {
                            {
                            fontWeight:700, fontSize:'.88rem', color:previewColor, marginBottom:'.25rem'
                        }
                    }

                    > Estimated Impact Score </div> <div style= {
                            {
                            fontSize:'.75rem', color:s.muted, lineHeight:1.6
                        }
                    }

                    > {
                        engineCat
                    }

                    ({
                        CATEGORY_BASE_POINTS[engineCat]
                    }

                    base) × Donor ×1.2 {
                    CONDITION_BONUS_ELIGIBLE.includes(form.condition) ? ' + 5 quality bonus' : ''
                }

                    {
                    ' '
                }

                =<strong style= {
                        {
                        color:previewColor
                    }
                }

                > {
                    previewScore
                }

                pts</strong> toward your impact score </div> </div> <div style= {
                        {
                        marginLeft:'auto', fontSize:'1.5rem'
                    }
                }

                >🌱</div> </div>)
        }

        <div style= {
                {
                display:'flex', justifyContent:'space-between', alignItems:'center'
            }
        }

        > <div style= {
                {
                fontSize:'.75rem', color:s.muted
            }
        }

        > {
            step1Valid ? <span style= {
                    {
                    color:s.green
                }
            }

            >✓ All required fields filled</span> : '* Required fields must be filled'
        }

        </div> <BtnPrimary onClick= {
            ()=>goNext(2)
        }

        style= {
                {
                opacity:step1Valid?1:.6
            }
        }

        >Continue →</BtnPrimary> </div> </div>)
}

    {
    /* ======== STEP 2 ======== */
}

    {
    step===2&&(<div style= {
                {
                background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', padding:'2.25rem', animation:'slideIn .35s ease both'
            }
        }

        > <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'1.05rem', marginBottom:'1.25rem'
            }
        }

        > 📷 Upload Item Photo </div> {
            !uploadDone ? <div onClick= {
                simulateUpload
            }

            onDragOver= {
                e=> {
                    e.preventDefault(); setDragOver(true);
                }
            }

            onDragLeave= {
                ()=>setDragOver(false)
            }

            onDrop= {
                e=> {
                    e.preventDefault(); setDragOver(false); simulateUpload();
                }
            }

            style= {
                    {
                    border:'2px dashed ' + (dragOver?s.green:s.border), borderRadius:'12px',
                    padding:'3rem 2rem', textAlign:'center', cursor:'pointer',
                    background:dragOver?s.greenDim:'transparent',
                    transition:'all .2s', marginBottom:'1.25rem'
                }
            }

            > <div style= {
                    {
                    fontSize:'3rem', marginBottom:'.75rem'
                }
            }

            > {
                uploading?'⏳':'📷'
            }

            </div> {
                uploading ? <><div style= {
                        {
                        fontSize:'.9rem', fontWeight:600, marginBottom:'.3rem'
                    }
                }

                >Uploading…</div> <div style= {
                        {
                        height:'4px', background:s.border, borderRadius:'100px', overflow:'hidden', maxWidth:'200px', margin:'0 auto'
                    }
                }

                > <div style= {
                        {
                        height:'100%', background:s.green, borderRadius:'100px', animation:'progressFill 1.2s ease both'
                    }
                }

                /> </div></> : <><div style= {
                        {
                        fontSize:'.9rem', fontWeight:500, color:s.muted, marginBottom:'.3rem'
                    }
                }

                > Click or drag & drop a photo </div> <div style= {
                        {
                        fontSize:'.75rem', color:s.muted, opacity:.65
                    }
                }

                >JPG, PNG · Max 5MB · Required for MSSC verification</div></>
            }

            </div> : <div style= {
                    {
                    display:'flex', alignItems:'center', gap:'1rem', background:'#0a1a26',
                    border:'1px solid ' + s.green + '44', borderRadius:'12px', padding:'1.1rem 1.4rem', marginBottom:'1.25rem'
                }
            }

            > <span style= {
                    {
                    fontSize:'2.5rem'
                }
            }

            > {
                (selectedCat&&selectedCat.emoji)||'📦'
            }

            </span> <div style= {
                    {
                    flex:1
                }
            }

            > <div style= {
                    {
                    fontSize:'.9rem', fontWeight:600, marginBottom:'.2rem'
                }
            }

            > {
                (form.name||'item').replace(/\s+/g, '_').toLowerCase()
            }

            .jpg </div> <div style= {
                    {
                    fontSize:'.78rem', color:s.muted
                }
            }

            >Photo uploaded · Ready for MSSC verification</div> </div> <div style= {
                    {
                    display:'flex', flexDirection:'column', alignItems:'center', gap:'.3rem'
                }
            }

            > <span style= {
                    {
                    color:s.green, fontSize:'1.4rem'
                }
            }

            >✓</span> <button onClick= {
                ()=>setUploadDone(false)
            }

            style= {
                    {
                    fontSize:'.65rem', color:s.muted, background:'none', border:'1px solid ' + s.border,
                    borderRadius:'4px', padding:'.15rem .4rem', cursor:'pointer'
                }
            }

            > Replace </button> </div> </div>
        }

        <p style= {
                {
                fontSize:'.82rem', color:s.muted, lineHeight:1.7, marginBottom:'1.5rem',
                background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.85rem 1rem'
            }
        }

        > 📸 A clear, well-lit photo helps MSSC Coordinators verify faster and helps juniors understand the item's real condition.
 Tip: photograph against a plain white surface. </p> <div style= {
                {
                display:'flex', gap:'.75rem'
            }
        }

        > <BtnGhost onClick= {
            ()=>setStep(1)
        }

        style= {
                {
                padding:'.5rem 1.1rem', fontSize:'.85rem', borderRadius:'8px'
            }
        }

        >← Back</BtnGhost> <BtnPrimary onClick= {
            ()=>goNext(3)
        }

        style= {
                {
                opacity:uploadDone?1:.6
            }
        }

        > {
            uploadDone?'Continue →':'Upload photo first'
        }

        </BtnPrimary> </div> </div>)
}

    {
    /* ======== STEP 3 ======== */
}

    {
    step===3&&(<div style= {
                {
                background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', padding:'2.25rem', animation:'slideIn .35s ease both'
            }
        }

        > <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'1.05rem', marginBottom:'1.25rem'
            }
        }

        > 📋 Review & Confirm </div> {
            /* Summary card */
        }

        <div style= {
                {
                background:s.surface, border:'1px solid ' + s.border, borderRadius:'12px',
                padding:'1.5rem', marginBottom:'1.25rem'
            }
        }

        > <div style= {
                {
                fontSize:'.72rem', textTransform:'uppercase', letterSpacing:'.09em', color:s.muted,
                marginBottom:'1.25rem', fontWeight:700
            }
        }

        >Submission Summary</div> <div style= {
                {
                display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem', marginBottom:'1rem'
            }
        }

        > {

            [ ['Item Name', form.name],
            ['Category', form.category ? ((selectedCat&&selectedCat.emoji)||'') + ' ' + form.category : '—'],
            ['Condition', form.condition],
            ['Listing', form.donationType==='donate' ?'🎁 Free Donation':'💰 For Sale · ₹' + form.price],
            ['Department', form.dept + ' · ' + form.year],
            ['Subject', form.subject||'—'],
            ].map(([k, v])=>(<div key= {
                        k
                    }

                    > <div style= {
                            {
                            fontSize:'.68rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:'.2rem'
                        }
                    }

                    > {
                        k
                    }

                    </div> <div style= {
                            {
                            fontWeight:600, fontSize:'.88rem', color:s.text
                        }
                    }

                    > {
                        v
                    }

                    </div> </div>))
        }

        </div> {
            form.desc&&(<div style= {
                        {
                        borderTop:'1px solid ' + s.border, paddingTop:'1rem', marginTop:'.25rem'
                    }
                }

                > <div style= {
                        {
                        fontSize:'.68rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.06em', marginBottom:'.3rem'
                    }
                }

                >Description</div> <div style= {
                        {
                        fontSize:'.85rem', color:s.text, lineHeight:1.6
                    }
                }

                > {
                    form.desc
                }

                </div> </div>)
        }

        </div> {
            /* Impact score confirmation */
        }

            {
            previewScore !==null&&(<div style= {
                        {
                        background:previewColor + '12', border:'1px solid ' + previewColor + '33',
                        borderRadius:'10px', padding:'1rem 1.25rem', marginBottom:'1.25rem',
                        display:'flex', alignItems:'center', gap:'1rem'
                    }
                }

                > <span style= {
                        {
                        fontSize:'1.5rem'
                    }
                }

                >🌱</span> <div> <div style= {
                        {
                        fontSize:'.82rem', fontWeight:700, color:previewColor
                    }
                }

                > + {
                    previewScore
                }

                Impact Points will be credited to your profile </div> <div style= {
                        {
                        fontSize:'.72rem', color:s.muted, marginTop:'.15rem'
                    }
                }

                > Once MSSC Coordinator confirms physical inspection · Certificate issued automatically </div> </div> <div style= {
                        {
                        marginLeft:'auto', fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.8rem', color:previewColor
                    }
                }

                > + {
                    previewScore
                }

                </div> </div>)
        }

            {
            /* MSSC notice */
        }

        <div style= {
                {
                background:'#fbbf2410', border:'1px solid #fbbf2430', borderRadius:'10px',
                padding:'1rem 1.25rem', marginBottom:'1.75rem', lineHeight:1.7
            }
        }

        > <div style= {
                {
                fontSize:'.82rem', color:s.amber
            }
        }

        > ⚠ <strong>Next step after submission:</strong> An MSSC Coordinator will review your listing and contact you to bring the item to <strong> MSSC Centre, Canteen Top Floor, AEC</strong> for physical verification. </div> <div style= {
                {
                fontSize:'.75rem', color:s.muted, marginTop:'.4rem'
            }
        }

        > Mon – Sat · 11:00 am – 4:00 pm · Bring your AEC ID card </div> </div> <div style= {
                {
                display:'flex', gap:'.75rem'
            }
        }

        > <BtnGhost onClick= {
            ()=>setStep(2)
        }

        style= {
                {
                padding:'.5rem 1.1rem', fontSize:'.85rem', borderRadius:'8px'
            }
        }

        >← Back</BtnGhost> <BtnPrimary onClick= {
            submit
        }

        style= {
                {
                display:'flex', alignItems:'center', gap:'.5rem', opacity:submitting?0.7:1
            }
        }

        > {
            submitting ? <><div style= {
                    {
                    width:'14px', height:'14px', borderRadius:'50%', border:'2px solid rgba(255,255,255,.3)', borderTopColor:'#fff', animation:'spin .6s linear infinite'
                }
            }

            />Submitting…</> : '✅ Submit for Verification'
        }

        </BtnPrimary> </div> </div>)
}

</section> </div>);
}

;

// --- PROGRESS BAR ---------------------------------------------
const ProgBar=({
    label, val, max, color=s.green

})=>(<div style= {
            {
            marginBottom:'1.25rem'
        }
    }

    > <div style= {
            {
            display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'.5rem'
        }
    }

    > <span style= {
            {
            fontSize:'.82rem', fontWeight:600
        }
    }

    > {
        label
    }

    </span> <span style= {
            {
            fontSize:'.82rem', color:s.muted
        }
    }

    > {
        val
    }

    / {
        max
    }

    </span> </div> <div style= {
            {
            height:'6px', background:s.border, borderRadius:'100px', overflow:'hidden'
        }
    }

    > <div style= {
            {
            height:'100%', borderRadius:'100px', background:color, width:Math.min(100, val/max*100) + '%', transition:'width 1.2s ease'
        }
    }

    /> </div> </div>);

// --- CERTIFICATE PDF GENERATOR -------------------------------
const generateCertPDF=(cert, user)=> {
    // Build an A4 landscape certificate on an off-screen canvas, then save as PNG-wrapped PDF blob
    const W=1122,
    H=794; // A4 landscape @ 96dpi
    const canvas=document.createElement('canvas');
    canvas.width=W;
    canvas.height=H;
    const ctx=canvas.getContext('2d');

    // -- Background --
    const bgGrad=ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#060d14');
    bgGrad.addColorStop(1, '#0a1a26');
    ctx.fillStyle=bgGrad;
    ctx.fillRect(0, 0, W, H);

    // -- Subtle grid lines --
    ctx.strokeStyle='rgba(30,45,69,0.6)';
    ctx.lineWidth=1;

    for (let x=0; x < W; x +=60) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
    }

    for (let y=0; y < H; y +=60) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
    }

    // -- Top accent bar --
    const accentColor=cert.color===s.green ? '#5ec4d4' : cert.color==='#7ba3b0' ? '#7ba3b0' : '#fbbf24';
    const accentGrad=ctx.createLinearGradient(0, 0, W, 0);
    accentGrad.addColorStop(0, 'transparent');
    accentGrad.addColorStop(0.3, accentColor);
    accentGrad.addColorStop(0.7, accentColor);
    accentGrad.addColorStop(1, 'transparent');
    ctx.fillStyle=accentGrad;
    ctx.fillRect(0, 0, W, 5);

    // -- Bottom accent bar --
    ctx.fillRect(0, H - 5, W, 5);

    // -- Outer border --
    ctx.strokeStyle=accentColor+'55';
    ctx.lineWidth=2;
    ctx.strokeRect(24, 24, W - 48, H - 48);

    // -- Corner dots --
    [[30,
    30],
    [W-30,
    30],
    [30,
    H-30],
    [W-30,
    H-30]].forEach(([cx, cy])=> {
            ctx.fillStyle=accentColor;
            ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
        });

    // -- Watermark glow circle --
    const radGrad=ctx.createRadialGradient(W/2, H/2, 0, W/2, H/2, 320);
    radGrad.addColorStop(0, accentColor + '08');
    radGrad.addColorStop(1, 'transparent');
    ctx.fillStyle=radGrad;
    ctx.fillRect(0, 0, W, H);

    // -- Tier icon --
    ctx.font='64px serif';
    ctx.textAlign='center';
    ctx.fillText(cert.icon, W / 2, 160);

    // -- "CERTIFICATE OF" --
    ctx.fillStyle='rgba(148,163,184,0.8)';
    ctx.font='bold 13px sans-serif';
    ctx.letterSpacing='8px';
    ctx.fillText('CERTIFICATE OF', W / 2, 210);

    // -- "SUSTAINABILITY IMPACT" --
    ctx.fillStyle='#e8f4f8';
    ctx.font='bold 42px sans-serif';
    ctx.letterSpacing='2px';
    ctx.fillText('SUSTAINABILITY IMPACT', W / 2, 268);

    // -- Divider line --
    ctx.strokeStyle=accentColor+'66';
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 200, 290);
    ctx.lineTo(W / 2 + 200, 290);
    ctx.stroke();

    // -- "This certifies that" --
    ctx.fillStyle='rgba(148,163,184,0.7)';
    ctx.font='16px sans-serif';
    ctx.letterSpacing='0px';
    ctx.fillText('This certifies that', W / 2, 330);

    // -- Recipient name --
    ctx.fillStyle=accentColor;
    ctx.font='bold 34px sans-serif';
    ctx.fillText(user.name, W / 2, 378);

    // -- Roll + Dept --
    ctx.fillStyle='rgba(148,163,184,0.75)';
    ctx.font='15px sans-serif';
    ctx.fillText(user.dept + ' Department · Roll No. ' + user.roll + ' · Assam Engineering College', W / 2, 412);

    // -- Achievement line --
    ctx.fillStyle='#e8f4f8';
    ctx.font='17px sans-serif';
    ctx.fillText('has successfully completed: ' + cert.sub, W / 2, 452);

    // -- Tags --
    const tags=cert.tags;
    const tagW=130,
    tagH=28,
    tagGap=14;
    const totalW=tags.length * tagW+(tags.length - 1) * tagGap;
    let tx=(W - totalW) / 2;

    tags.forEach(tag=> {
            ctx.fillStyle=accentColor + '22';
            ctx.strokeStyle=accentColor + '55';
            ctx.lineWidth=1;
            roundRect(ctx, tx, 475, tagW, tagH, 6);
            ctx.fillStyle=accentColor;
            ctx.font='bold 11px sans-serif';
            ctx.fillText(tag, tx + tagW / 2, 494);
            tx +=tagW + tagGap;
        });

    // -- Bottom divider --
    ctx.strokeStyle='rgba(30,45,69,0.8)';
    ctx.lineWidth=1;
    ctx.beginPath();
    ctx.moveTo(60, 560);
    ctx.lineTo(W - 60, 560);
    ctx.stroke();

    // -- Footer left: Issuer --
    ctx.fillStyle='rgba(148,163,184,0.6)';
    ctx.font='12px sans-serif';
    ctx.textAlign='left';
    ctx.fillText('Issued by', 80, 590);
    ctx.fillStyle='#e8f4f8';
    ctx.font='bold 14px sans-serif';
    ctx.fillText('MSSC · Assam Engineering College', 80, 610);
    ctx.fillStyle='rgba(148,163,184,0.5)';
    ctx.font='12px sans-serif';
    ctx.fillText(cert.meta.split('·').slice(-1)[0].trim(), 80, 628);

    // -- Footer center: SDG --
    ctx.textAlign='center';
    ctx.fillStyle=accentColor;
    ctx.font='bold 13px sans-serif';
    ctx.fillText('UN SDG 12 · Responsible Consumption', W / 2, 595);
    ctx.fillStyle='rgba(148,163,184,0.55)';
    ctx.font='11px sans-serif';
    ctx.fillText('Millennium Fellowship 2026 · Re:Cycle Platform', W / 2, 615);

    // -- Footer right: Asset ID --
    ctx.textAlign='right';
    ctx.fillStyle='rgba(148,163,184,0.6)';
    ctx.font='12px sans-serif';
    ctx.fillText('Impact Score', W - 80, 590);
    ctx.fillStyle=accentColor;
    ctx.font='bold 28px sans-serif';
    ctx.fillText(String(cert.score), W - 80, 622);

    // -- Convert canvas → data URL → trigger download --
    const dataURL=canvas.toDataURL('image/png');
    const link=document.createElement('a');
    link.href=dataURL;
    link.download='ReCycle_Certificate_'+user.name.replace(/\s+/g, '_')+'_'+cert.tier+'.png';
    link.click();
}

;

// Helper: rounded rect fill + stroke
const roundRect=(ctx, x, y, w, h, r)=> {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
}

;

// --- SHARE CERTIFICATE ----------------------------------------
const shareCertificate=async (cert, user, onToast)=> {
    const shareText='🏆 '+user.name+' earned the "'+cert.sub+'" certificate on Re:Cycle — the circular economy platform of MSSC, Assam Engineering College. Impact Score: '+cert.score+' · '+cert.tags.filter(t=>t.startsWith ('SDG')).join(', ')+' #SDG12 #AEC #Sustainability';
    const shareUrl=window.location.href;

    if (navigator.share) {
        try {
            await navigator.share({
                title: 'Re:Cycle Sustainability Certificate', text: shareText, url: shareUrl
            });
    }

    catch (e) {
        if (e.name !=='AbortError') fallbackCopy(shareText + '\n' + shareUrl, onToast);
    }
}

else {
    fallbackCopy(shareText + '\n' + shareUrl, onToast);
}
}

;

const fallbackCopy=(text, onToast)=> {
    navigator.clipboard.writeText(text).then(()=> {
            onToast('🔗 Copied to clipboard!', 'Share link + message ready to paste.');

        }).catch(()=> {
            onToast('🔗 Share text ready', text.slice(0, 80) + '…');
        });
}

;

// --- CERTS TAB COMPONENT --------------------------------------
function CertsTab({
    certs, user, expandBreakdown, setExpand

}) {
    const [downloading,
    setDownloading]=useState(null);
    const [sharing,
    setSharing]=useState(null);
    const [toastMsg,
    setToastMsg]=useState(null);
    const toastRef=useRef();

    const showLocalToast=(text, sub)=> {
        clearTimeout(toastRef.current);

        setToastMsg({
            text, sub
        });
    toastRef.current=setTimeout(()=> setToastMsg(null), 3000);
}

;

const handleDownload=(cert, i)=> {
    setDownloading(i);

    setTimeout(()=> {
            generateCertPDF(cert, user); setDownloading(null);
        }

        , 600);
}

;

const handleShare=async (cert, i)=> {
    setSharing(i);
    await shareCertificate(cert, user, showLocalToast);
    setSharing(null);
}

;

return (<div style= {
            {
            animation: 'slideIn .3s ease both'
        }
    }

    > {
        certs.map((cert, i)=> {
                const isOpen=expandBreakdown===cert.id;
                const bd=cert.breakdown;

                return (<div key= {
                        cert.id
                    }

                    className="cert-card-wrap cert-card"

                    style= {
                            {
                            background: 'linear-gradient(135deg,#0a1a26,#0a1620)', border: '1px solid ' + cert.color + '44', borderRadius: '14px', padding: '1.75rem 2rem', position: 'relative', overflow: 'hidden', marginBottom: '1rem', transition: 'all .2s',
                            animation: 'milestoneUnlock .4s ' + i * 0.08 + 's ease both'
                        }
                    }

                    > {
                        /* Tier accent line */
                    }

                    <div style= {
                            {
                            position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg,transparent,' + cert.color + ',transparent)'
                        }
                    }

                    /> <div style= {
                            {
                            display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem'
                        }
                    }

                    > {
                        /* -- Left: metadata -- */
                    }

                    <div style= {
                            {
                            flex: 1, minWidth: 0
                        }
                    }

                    > <div style= {
                            {
                            display: 'flex', alignItems: 'center', gap: '.6rem', marginBottom: '.4rem'
                        }
                    }

                    > <span style= {
                            {
                            fontSize: '1.25rem'
                        }
                    }

                    > {
                        cert.icon
                    }

                    </span> <span style= {
                            {
                            fontSize: '.68rem', fontWeight: 700, letterSpacing: '.09em', textTransform: 'uppercase', color: cert.color,
                            padding: '.2rem .6rem', background: cert.color + '18', border: '1px solid ' + cert.color + '44', borderRadius: '100px'
                        }
                    }

                    > {
                        cert.tier
                    }

                    · {
                        cert.tierLabel
                    }

                    </span> </div> <div style= {
                            {
                            fontFamily: "'Syne',sans-serif", fontSize: '1rem', fontWeight: 700, marginBottom: '.2rem'
                        }
                    }

                    > {
                        cert.title
                    }

                    </div> <div style= {
                            {
                            fontSize: '.82rem', color: cert.color, fontWeight: 600, marginBottom: '.2rem'
                        }
                    }

                    > {
                        cert.sub
                    }

                    </div> <div style= {
                            {
                            fontSize: '.78rem', color: s.muted, marginBottom: '.75rem'
                        }
                    }

                    > {
                        cert.meta
                    }

                    </div> {
                        /* Tags */
                    }

                    <div style= {
                            {
                            display: 'flex', gap: '.4rem', flexWrap: 'wrap', marginBottom: '.9rem'
                        }
                    }

                    > {
                        cert.tags.map(t=> (<span key= {
                                    t
                                }

                                style= {
                                        {
                                        fontSize: '.66rem', fontWeight: 600, padding: '.18rem .52rem', borderRadius: '4px',
                                        background: t.startsWith ('SDG') ? '#3ba8c420' : s.greenDim,
                                        color: t.startsWith ('SDG') ? '#7ed8d0' : s.green,
                                        border: '1px solid ' + t.startsWith ('SDG') ? '#3ba8c433' : '#5ec4d422'
                                    }
                                }

                                > {
                                    t
                                }

                                </span>))
                    }

                    </div> {
                        /* -- Score formula toggle -- */
                    }

                    <button onClick= {
                        ()=> setExpand(isOpen ? null : cert.id)
                    }

                    style= {
                            {
                            display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontSize: '.74rem', color: s.muted,
                            background: 'none', border: '1px solid ' + s.border, borderRadius: '6px',
                            padding: '.3rem .75rem', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif",
                            marginBottom: '.85rem', transition: 'all .2s'
                        }
                    }

                    onMouseEnter= {
                        e=> {
                            e.currentTarget.style.borderColor=cert.color; e.currentTarget.style.color=cert.color;
                        }
                    }

                    onMouseLeave= {
                        e=> {
                            e.currentTarget.style.borderColor=s.border; e.currentTarget.style.color=s.muted;
                        }
                    }

                    > {
                        isOpen ? '▲ Hide score formula' : '▼ How this score was calculated'
                    }

                    </button> {
                        /* Score breakdown panel */
                    }

                        {
                        isOpen && (<div style= {
                                    {
                                    background: s.bg, border: '1px solid ' + s.border, borderRadius: '10px',
                                    padding: '1rem 1.25rem', marginBottom: '.9rem', animation: 'slideIn .2s ease both'
                                }
                            }

                            > <div style= {
                                    {
                                    fontSize: '.72rem', fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase',
                                    color: s.muted, marginBottom: '.75rem'
                                }
                            }

                            >Score Formula · calculateImpactScore()</div> {
                                /* Formula rows */
                            }

                                {
                                [ {
                                    label: 'Base points — ' + bd.category, val: bd.base, color: s.text, suffix: 'pts', op: ''
                                }

                                ,
                                {
                                label: 'Role multiplier — ' + bd.role==='donor' ? 'Donor ×1.2 (circular supply bonus)' : 'Recipient ×1.0',
                                val: bd.role==='donor' ? '+' + Math.round(bd.base * 0.2) : '—',
                                color: bd.role==='donor' ? '#34d399' : s.muted, suffix: bd.role==='donor' ? 'pts' : '', op: ''
                            }

                            ,
                            {
                            label: 'MSSC quality bonus — ' + bd.condition + CONDITION_BONUS_ELIGIBLE.includes(bd.condition) ? ' ✓' : '',
                            val: bd.conditionBonus > 0 ? '+' + bd.conditionBonus : '—',
                            color: bd.conditionBonus > 0 ? '#fbbf24' : s.muted, suffix: bd.conditionBonus > 0 ? 'pts' : '', op: ''
                        }

                        ,
                        ].map((row, ri)=> (<div key= {
                                    ri
                                }

                                style= {
                                        {
                                        display: 'grid', gridTemplateColumns: '1fr auto',
                                        padding: '.45rem 0', borderBottom: ri < 2 ? '1px solid ' + s.border : 'none',
                                        gap: '.5rem', alignItems: 'center'
                                    }
                                }

                                > <span style= {
                                        {
                                        fontSize: '.78rem', color: s.muted
                                    }
                                }

                                > {
                                    row.label
                                }

                                </span> <span style= {
                                        {
                                        fontSize: '.82rem', fontWeight: 700, color: row.color, textAlign: 'right', whiteSpace: 'nowrap'
                                    }
                                }

                                > {
                                    row.val
                                }

                                    {
                                    row.suffix ? ' ' + row.suffix : ''
                                }

                                </span> </div>))
                    }

                        {
                        /* Total row */
                    }

                    <div style= {
                            {
                            display: 'grid', gridTemplateColumns: '1fr auto', marginTop: '.6rem',
                            padding: '.5rem .75rem', background: cert.color + '12', borderRadius: '8px',
                            border: '1px solid ' + cert.color + '33', gap: '.5rem', alignItems: 'center'
                        }
                    }

                    > <span style= {
                            {
                            fontSize: '.8rem', fontWeight: 700
                        }
                    }

                    >Total Impact Score</span> <span style= {
                            {
                            fontFamily: "'Syne',sans-serif", fontSize: '1.1rem', fontWeight: 800, color: cert.color
                        }
                    }

                    > {
                        cert.score
                    }

                    pts </span> </div> {
                        /* Code snippet hint */
                    }

                    <div style= {
                            {
                            marginTop: '.75rem', fontSize: '.68rem', color: s.muted, fontFamily: 'monospace',
                            background: s.surface, border: '1px solid ' + s.border, borderRadius: '6px', padding: '.5rem .75rem', lineHeight: 1.7
                        }
                    }

                    > <span style= {
                            {
                            color: '#4ecdc4'
                        }
                    }

                    >calculateImpactScore</span>({
                        '{'
                    }

                    <br/> &nbsp; &nbsp; category: <span style= {
                            {
                            color: '#fbbf24'
                        }
                    }

                    >"{bd.category}" </span>, <br/> &nbsp; &nbsp; condition: <span style= {
                            {
                            color: '#fbbf24'
                        }
                    }

                    >"{bd.condition}" </span>, <br/> &nbsp; &nbsp; role: <span style= {
                            {
                            color: '#fbbf24'
                        }
                    }

                    >"{bd.role}" </span><br/> {
                        '}'

                    }) → <span style= {
                        {
                        color: '#34d399'
                    }
                }

                > {
                    cert.score
                }

                </span> </div> </div>)
        }

            {
            /* Action buttons */
        }

        <div style= {
                {
                display: 'flex', gap: '.6rem', flexWrap: 'wrap'
            }
        }

        > <button onClick= {
            ()=> handleDownload(cert, i)
        }

        disabled= {
            downloading===i
        }

        style= {
                {
                display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontSize: '.78rem',
                color: downloading===i ? s.muted : '#060d14',
                background: downloading===i ? s.border : cert.color,
                border: 'none', borderRadius: '6px', padding: '.4rem .95rem',
                cursor: downloading===i ? 'wait' : 'pointer',
                fontFamily: "'DM Sans',sans-serif", fontWeight: 700, transition: 'all .2s'
            }
        }

        onMouseEnter= {
            e=> {
                if (downloading !==i) {
                    e.currentTarget.style.opacity='.85'; e.currentTarget.style.transform='translateY(-1px)';
                }
            }
        }

        onMouseLeave= {
            e=> {
                e.currentTarget.style.opacity='1'; e.currentTarget.style.transform='';
            }
        }

        > {
            downloading===i ? <><div style= {
                    {
                    width: '12px', height: '12px', borderRadius: '50%', border: '2px solid rgba(255,255,255,.3)', borderTopColor: '#fff', animation: 'spin .6s linear infinite'
                }
            }

            />Generating…</> : <>⬇ Download Certificate</>
        }

        </button> <button onClick= {
            ()=> handleShare(cert, i)
        }

        disabled= {
            sharing===i
        }

        style= {
                {
                display: 'inline-flex', alignItems: 'center', gap: '.4rem', fontSize: '.78rem',
                color: sharing===i ? s.muted : s.text,
                background: 'none', border: '1px solid ' + sharing===i ? s.border : 'rgba(255,255,255,.15)',
                borderRadius: '6px', padding: '.4rem .95rem',
                cursor: sharing===i ? 'wait' : 'pointer',
                fontFamily: "'DM Sans',sans-serif", fontWeight: 500, transition: 'all .2s'
            }
        }

        onMouseEnter= {
            e=> {
                if (sharing !==i) {
                    e.currentTarget.style.borderColor=s.green; e.currentTarget.style.color=s.green;
                }
            }
        }

        onMouseLeave= {
            e=> {
                e.currentTarget.style.borderColor='rgba(255,255,255,.15)'; e.currentTarget.style.color=s.text;
            }
        }

        > {
            sharing===i ? '🔗 Sharing…' : '🔗 Share Certificate'
        }

        </button> </div> </div> {
            /* -- Right: score bubble + mini progress -- */
        }

        <div style= {
                {
                textAlign: 'right', flexShrink: 0, minWidth: '110px'
            }
        }

        > <div style= {
                {
                fontFamily: "'Syne',sans-serif", fontSize: '3rem', fontWeight: 800, color: cert.color,
                lineHeight: 1, animation: 'scorePop .5s ease both', textShadow: '0 0 24px ' + cert.color + '66'
            }
        }

        > {
            cert.score
        }

        </div> <div style= {
                {
                fontSize: '.65rem', color: s.muted, textTransform: 'uppercase', letterSpacing: '.07em', marginBottom: '1rem'
            }
        }

        > Impact Score </div> {
            /* Mini cert progress */
        }

        <div style= {
                {
                minWidth: '110px'
            }
        }

        > <div style= {
                {
                fontSize: '.62rem', color: s.muted, marginBottom: '.3rem', textAlign: 'right'
            }
        }

        > {
            cert.progress.label
        }

        </div> <div style= {
                {
                height: '4px', background: s.border, borderRadius: '100px', overflow: 'hidden'
            }
        }

        > <div style= {
                {
                height: '100%', background: 'linear-gradient(90deg,' + cert.color + '99,' + cert.color + ')',
                width: (cert.progress.val / cert.progress.max) * 100 + '%', borderRadius: '100px',
                transition: 'width 1.2s cubic-bezier(.4,0,.2,1)'
            }
        }

        /> </div> <div style= {
                {
                fontSize: '.6rem', color: s.muted, marginTop: '.2rem', textAlign: 'right'
            }
        }

        > {
            cert.progress.val
        }

        / {
            cert.progress.max
        }

        </div> </div> </div> </div> </div>);
})
}

    {
    /* Local share toast */
}

    {
    toastMsg && (<div style= {
                {
                position: 'fixed', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 400,
                background: s.card, border: '1px solid ' + s.green, borderRadius: '12px',
                padding: '.85rem 1.5rem', display: 'flex', alignItems: 'center', gap: '.75rem',
                boxShadow: '0 8px 30px #000a', animation: 'toastIn .3s ease both', whiteSpace: 'nowrap'
            }
        }

        > <span style= {
                {
                fontSize: '1rem'
            }
        }

        >✅</span> <div> <div style= {
                {
                fontSize: '.875rem', fontWeight: 600
            }
        }

        > {
            toastMsg.text
        }

        </div> {
            toastMsg.sub && <div style= {
                    {
                    fontSize: '.75rem', color: s.muted
                }
            }

            > {
                toastMsg.sub
            }

            </div>
        }

        </div> </div>)
}

</div>);
}

;

// --- PROFILE PAGE ---------------------------------------------
// --- CONFETTI COMPONENT --------------------------------------
function Confetti({
    active

}) {
    const pieces=Array.from({
        length:60
    }

    , (_, i)=> ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 2,
        dur: 2.5 + Math.random() * 2,
        color: ['#5ec4d4', '#fbbf24', '#f87171', '#4ecdc4', '#34d399', '#f472b6'][i % 6],
        size: 6 + Math.random() * 8,
        shape: i % 3===0 ? 'circle' : 'rect',
    }));
if ( !active) return null;

return (<div style= {
            {
            position:'fixed', inset:0, pointerEvents:'none', zIndex:9998, overflow:'hidden'
        }
    }

    > {
        pieces.map(p=>(<div key= {
                    p.id
                }

                style= {
                        {
                        position:'absolute', top:'-20px', left:p.left + '%',
                        width:p.size + 'px', height:p.size + 'px',
                        background:p.color, borderRadius:p.shape==='circle' ?'50%':'2px',
                        animation:'confettiFall ' + p.dur + 's ' + p.delay + 's ease-in forwards',
                        opacity:0,
                    }
                }

                />))
    }

    </div>);
}

;

// --- IMPACT SCORE BREAKDOWN TOOLTIP --------------------------
const ScoreBreakdown=({
    breakdown

})=>(<div style= {
            {
            background:s.bg, border:'1px solid ' + s.border, borderRadius:'10px', padding:'1rem 1.25rem', marginTop:'.75rem', display:'grid', gridTemplateColumns:'1fr auto', gap:'.3rem .75rem', fontSize:'.78rem'
        }
    }

    > <span style= {
            {
            color:s.muted
        }
    }

    >Category ({
        breakdown.category

    })</span> <span style= {
        {
        color:s.text, fontWeight:600, textAlign:'right'
    }
}

> {
    breakdown.base
}

pts</span> <span style= {
        {
        color:s.muted
    }
}

>Role multiplier ({
    breakdown.role==='donor' ?'Donor ×1.2':'Recipient ×1.0'

})</span> <span style= {
        {
        color:breakdown.role==='donor' ?'#34d399':s.muted, fontWeight:600, textAlign:'right'
    }
}

> {
    breakdown.role==='donor' ?'+' + Math.round(breakdown.base*0.2) + ' pts':'—'
}

</span> <span style= {
        {
        color:s.muted
    }
}

>MSSC quality bonus ({
    breakdown.condition

})</span> <span style= {
        {
        color:breakdown.conditionBonus>0?'#fbbf24':s.muted, fontWeight:600, textAlign:'right'
    }
}

> {
    breakdown.conditionBonus>0?'+' + breakdown.conditionBonus + ' pts':'—'
}

</span> <div style= {
        {
        gridColumn:'1/-1', height:'1px', background:s.border, margin:'.3rem 0'
    }
}

/> <span style= {
        {
        fontWeight:700
    }
}

>Total Impact Score</span> <span style= {
        {
        fontWeight:800, color:s.green, textAlign:'right'
    }
}

> {
    Math.round((breakdown.base*breakdown.roleMultiplier)+breakdown.conditionBonus)
}

pts </span> </div>);

// --- MILESTONE PROGRESS PANEL --------------------------------
function MilestoneProgressPanel({
    totalExchanges, onUnlock

}) {
    const [animated,
    setAnimated]=useState(false);
    const [unlockedTier,
    setUnlockedTier]=useState(null);
    const barRef=useRef();

    // Current milestone bracket
    const nextMilestone=MILESTONES.find(m=> totalExchanges < m.exchanges) || MILESTONES[MILESTONES.length-1];
    const prevMilestone=MILESTONES.slice().reverse().find(m=> totalExchanges >=m.exchanges) || MILESTONES[0];
    const isMaxTier=totalExchanges>=25;
    const progressMax=nextMilestone.exchanges;
    const progressVal=Math.min(totalExchanges, progressMax);
    const progressPct=(progressVal / progressMax) * 100;

    // Color shifts: green → silver → gold
    const barColor=prevMilestone.color;

    // Trigger animation on mount
    useEffect(()=> {
            const t=setTimeout(()=> setAnimated(true), 100);
            return ()=> clearTimeout(t);
        }

        , []);

    // Check for milestone unlock
    useEffect(()=> {
            const justUnlocked=MILESTONES.find(m=> totalExchanges===m.exchanges);

            if (justUnlocked) {
                setUnlockedTier(justUnlocked); if (onUnlock) onUnlock();
            }
        }

        , [totalExchanges]);

    const remaining=isMaxTier ? 0 : nextMilestone.exchanges - totalExchanges;

    return (<div style= {
                {
                background:s.card, border:'1px solid ' + s.border, borderRadius:'14px', padding:'1.5rem 1.75rem', marginBottom:'1.5rem', position:'relative', overflow:'hidden'
            }
        }

        > {
            /* Subtle tier-colored top line */
        }

        <div style= {
                {
                position:'absolute', top:0, left:0, right:0, height:'2px', background:'linear-gradient(90deg,transparent,' + barColor + ',transparent)'
            }
        }

        /> {
            /* Unlocked banner */
        }

            {
            unlockedTier && (<div style= {
                        {
                        background:unlockedTier.color + '18', border:'1px solid ' + unlockedTier.color + '55', borderRadius:'10px', padding:'.75rem 1.1rem', marginBottom:'1.25rem', display:'flex', alignItems:'center', gap:'.75rem', animation:'milestoneUnlock .5s ease both'
                    }
                }

                > <span style= {
                        {
                        fontSize:'1.5rem'
                    }
                }

                > {
                    unlockedTier.icon
                }

                </span> <div> <div style= {
                        {
                        fontWeight:700, fontSize:'.9rem', color:unlockedTier.color
                    }
                }

                > {
                    unlockedTier.tier
                }

                Tier Unlocked !</div> <div style= {
                        {
                        fontSize:'.78rem', color:s.muted
                    }
                }

                > {
                    unlockedTier.label
                }

                — Certificate auto-generated ✓</div> </div> </div>)
        }

            {
            /* Header */
        }

        <div style= {
                {
                display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'1rem', flexWrap:'wrap', gap:'.5rem'
            }
        }

        > <div> <div style= {
                {
                fontSize:'.72rem', fontWeight:700, letterSpacing:'.09em', textTransform:'uppercase', color:s.muted, marginBottom:'.3rem'
            }
        }

        >Milestone Progress</div> <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1rem', display:'flex', alignItems:'center', gap:'.5rem'
            }
        }

        > <span style= {
                {
                color:prevMilestone.color
            }
        }

        > {
            prevMilestone.icon
        }

        </span> <span> {
            prevMilestone.label
        }

        </span> {
            !isMaxTier && <> <span style= {
                    {
                    color:s.muted, fontWeight:400, fontSize:'.85rem'
                }
            }

            >→</span> <span style= {
                    {
                    color:nextMilestone.color, opacity:.7
                }
            }

            > {
                nextMilestone.icon
            }

                {
                nextMilestone.tier
            }

            </span> </>
        }

        </div> </div> <div style= {
                {
                textAlign:'right'
            }
        }

        > <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontSize:'1.6rem', fontWeight:800, color:barColor, lineHeight:1, animation:animated?'scorePop .5s .1s ease both':'none'
            }
        }

        > {
            totalExchanges
        }

        </div> <div style= {
                {
                fontSize:'.68rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.06em'
            }
        }

        > {
            isMaxTier?'max tier':'total exchanges'
        }

        </div> </div> </div> {
            /* Progress bar */
        }

        <div style= {
                {
                height:'10px', background:s.border, borderRadius:'100px', overflow:'hidden', marginBottom:'.65rem', position:'relative'
            }
        }

        > {
            /* Glow layer */
        }

        <div style= {
                {
                position:'absolute', inset:0, background:'linear-gradient(90deg,transparent,' + barColor + '22)', borderRadius:'100px'
            }
        }

        /> {
            /* Fill */
        }

        <div ref= {
            barRef
        }

        style= {
                {
                height:'100%', borderRadius:'100px',
                background:'linear-gradient(90deg,' + barColor + 'cc,' + barColor + ')',
                width: animated ? progressPct + '%' : '0%',
                transition:'width 1.4s cubic-bezier(.4,0,.2,1)',
                boxShadow:'0 0 12px ' + barColor + '66',
                position:'relative',
            }
        }

        > {
            /* Moving dot at tip */
        }

            {
            animated && progressPct > 2 && (<div style= {
                        {
                        position:'absolute', right:'-4px', top:'50%', transform:'translateY(-50%)', width:'14px', height:'14px', borderRadius:'50%', background:barColor, border:'2px solid ' + s.card, boxShadow:'0 0 8px ' + barColor
                    }
                }

                />)
        }

        </div> </div> {
            /* Scale labels */
        }

        <div style= {
                {
                display:'flex', justifyContent:'space-between', fontSize:'.68rem', color:s.muted, marginBottom:'.5rem'
            }
        }

        > <span> {
            totalExchanges
        }

        / {
            progressMax
        }

        exchanges</span> {
            !isMaxTier && <span style= {
                    {
                    color:barColor
                }
            }

            > {
                remaining
            }

            more to {
                nextMilestone.tier
            }

            </span>
        }

            {
            isMaxTier && <span style= {
                    {
                    color:'#fbbf24'
                }
            }

            >🏆 Maximum tier achieved !</span>
        }

        </div> {
            /* Milestone dots row */
        }

        <div style= {
                {
                display:'flex', alignItems:'center', gap:0, marginTop:'.75rem', position:'relative'
            }
        }

        > <div style= {
                {
                position:'absolute', top:'9px', left:0, right:0, height:'1px', background:s.border
            }
        }

        /> {
            MILESTONES.map((m, i)=> {
                    const reached=totalExchanges >=m.exchanges;

                    return (<div key= {
                            i
                        }

                        style= {
                                {
                                display:'flex', flexDirection:'column', alignItems:'center', gap:'.4rem', position:'relative', zIndex:1, flex:i<MILESTONES.length-1?1:'auto'
                            }
                        }

                        > <div style= {
                                {
                                width:'20px', height:'20px', borderRadius:'50%', background:reached?m.color:s.border, border:'2px solid ' + (reached?m.color:s.border), display:'flex', alignItems:'center', justifyContent:'center', fontSize:'.65rem', transition:'all .4s', boxShadow:reached?'0 0 10px ' + m.color + '88':'none'
                            }
                        }

                        > {
                            reached?'✓':''
                        }

                        </div> <div style= {
                                {
                                fontSize:'.62rem', fontWeight:600, color:reached?m.color:s.muted, whiteSpace:'nowrap'
                            }
                        }

                        > {
                            m.exchanges
                        }

                        ×</div> </div>);
                })
        }

        </div> </div>);
}

;

// --- PROFILE PAGE ---------------------------------------------
function ProfilePage({
    user, saved, items, onToggleSave, onOpenDetail, onRequest, liveHistory

}) {
    const [tab,
    setTab]=useState('certs');
    const [showConfetti,
    setConfetti]=useState(false);
    const [expandBreakdown,
    setExpand]=useState(null); // cert id with open breakdown
    if ( !user) return null;

    // Derive exchange key from user role
    const historyKey=user.role==='coordinator' ? 'coordinator': user.role==='senior' ? 'senior': 'junior';
    // Use liveHistory (reflects new donations) with fallback to static seed data
    const history=(liveHistory && liveHistory[historyKey]) || INITIAL_HISTORY[historyKey];
    const certs=buildCertsFromHistory(user.role, history);
    const totalEx=user.totalExchanges;
    const totalScore=certs.reduce((sum, c)=> sum + c.score, 0);

    // SDG breakdown
    const sdg12Score=certs.filter(c=>c.breakdown.role==='donor').reduce((s, c)=>s+c.score, 0);
    const sdg4Score=certs.filter(c=>c.breakdown.role==='recipient').reduce((s, c)=>s+c.score, 0);

    // Pending donation
    const pendingDonation= {
        emoji: '📖', title:'Engineering Mathematics Vol I & II', sub:'Category: Textbooks · Condition: Good · 28 Feb 2026', status:'Pending'
    }

    ;

    const handleMilestoneUnlock=()=> {
        setConfetti(true);
        setTimeout(()=> setConfetti(false), 4500);
    }

    ;

    return (<div style= {
                {
                paddingTop:'76px'
            }
        }

        > <Confetti active= {
            showConfetti
        }

        /> <div style= {
                {
                maxWidth:'1200px', margin:'0 auto', padding:'2rem 2rem 6rem'
            }
        }

        > {
            /* -- Hero card -- */
        }

        <div className="profile-header" style= {
                {
                display:'grid', gridTemplateColumns:'auto 1fr auto', gap:'2rem', alignItems:'center', background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', padding:'2rem 2.5rem', marginBottom:'1.5rem'
            }
        }

        > <div className="profile-avatar" style= {
                {
                width:'72px', height:'72px', borderRadius:'50%', background:s.greenDim, border:'2px solid ' + s.green, display:'flex', alignItems:'center', justifyContent:'center', fontFamily:"'Syne',sans-serif", fontSize:'1.8rem', fontWeight:800, color:s.green
            }
        }

        > {
            user.initials
        }

        </div> <div> <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontSize:'1.5rem', fontWeight:800, marginBottom:'.25rem'
            }
        }

        > {
            user.name
        }

        </div> <div style= {
                {
                fontSize:'.85rem', color:s.muted, marginBottom:'.6rem'
            }
        }

        > {
            user.dept
        }

        · {
            user.year
        }

        · Roll: {
            user.roll
        }

        · {
            user.email
        }

        </div> <RoleBadge role= {
            user.role
        }

        label= {
            user.roleLabel
        }

        /> </div> <div className="profile-stats" style= {
                {
                display:'flex', gap:'1.5rem', flexWrap:'wrap'
            }
        }

        > {

            [ ['Donated', user.donated, s.green],
            ['Received', user.received, s.green],
            ['Certs', certs.length, s.green],
            ['Impact', totalScore, s.lime],
            ].map(([l, v, c])=>(<div key= {
                        l
                    }

                    style= {
                            {
                            textAlign:'center'
                        }
                    }

                    > <div style= {
                            {
                            fontFamily:"'Syne',sans-serif", fontSize:'1.5rem', fontWeight:800, color:c, animation:'scorePop .5s ease both'
                        }
                    }

                    > {
                        v
                    }

                    </div> <div style= {
                            {
                            fontSize:'.72rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.06em'
                        }
                    }

                    > {
                        l
                    }

                    </div> </div>))
        }

        </div> </div> {
            /* -- Milestone Progress Panel (engine-driven) -- */
        }

        <MilestoneProgressPanel totalExchanges= {
            totalEx
        }

        onUnlock= {
            handleMilestoneUnlock
        }

        /> {
            /* -- Tabs -- */
        }

        <div className="profile-tabs" style= {
                {
                display:'flex', gap:0,
                borderBottom:'1px solid ' + s.border,
                marginBottom:'2rem',
                overflowX:'auto',
                scrollbarWidth:'none',
            }
        }

        > {
            [ {
                id:'certs', emoji:'🏅', label:'Certificates'
            }

            ,
            {
            id:'activity', emoji:'🔄', label:'History'
        }

        ,
        {
        id:'donations', emoji:'📦', label:'Donations'
    }

    ,
    {
    id:'wishlist', emoji:'♡', label:'Wishlist', badge: saved.length > 0 ? saved.length : null
}

,
].map(({
        id, emoji, label, badge

    })=> {
    const isActive=tab===id;

    return (<button key= {
            id
        }

        onClick= {
            ()=>setTab(id)
        }

        style= {
                {
                display:'inline-flex', alignItems:'center', gap:'.4rem',
                background:'none',
                border:'none',
                borderBottom:'2px solid ' + (isActive ? s.green : 'transparent'),
                fontFamily:"'DM Sans',sans-serif",
                fontSize:'.875rem',
                fontWeight: isActive ? 700 : 500,
                color: isActive ? s.green : s.muted,
                padding:'.85rem 1.4rem',
                cursor:'pointer',
                transition:'all .2s',
                whiteSpace:'nowrap',
                flexShrink:0,
            }
        }

        > <span style= {
                {
                fontSize:'1rem'
            }
        }

        > {
            emoji
        }

        </span> {
            label
        }

            {
            badge && (<span style= {
                        {
                        background: isActive ? s.green : s.border,
                        color: isActive ? '#060d14' : s.muted,
                        fontSize:'.62rem', fontWeight:700,
                        borderRadius:'100px',
                        padding:'.1rem .45rem',
                        lineHeight:1,
                        transition:'all .2s',
                    }
                }

                > {
                    badge
                }

                </span>)
        }

        </button>);
})
}

</div> {
    /* -- CERTS TAB -- */
}

    {
    tab==='certs' &&(<div style= {
                {
                animation:'slideIn .3s ease both'
            }
        }

        > <CertsTab certs= {
            certs
        }

        user= {
            user
        }

        expandBreakdown= {
            expandBreakdown
        }

        setExpand= {
            setExpand
        }

        /> {
            /* SDG Impact Summary (computed from engine) */
        }

        <div style= {
                {
                marginTop:'1.75rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'14px', padding:'1.5rem 1.75rem'
            }
        }

        > <div style= {
                {
                fontFamily:"'Syne',sans-serif", fontSize:'.95rem', fontWeight:700, marginBottom:'1.25rem'
            }
        }

        >♻ My SDG Impact Summary</div> <ProgBar label= {
            'SDG 12 — Responsible Consumption (' + certs.filter(c=>c.breakdown.role==='donor').length + ' donations)'
        }

        val= {
            Math.min(sdg12Score, 100)
        }

        max= {
            100
        }

        /> <ProgBar label= {
            'SDG 4 — Quality Education (' + certs.filter(c=>c.breakdown.role==='recipient').length + ' receipts)'
        }

        val= {
            Math.min(sdg4Score, 100)
        }

        max= {
            100
        }

        color= {
            s.blue
        }

        /> <ProgBar label= {
            'Overall Impact Score · ' + totalScore + ' pts'
        }

        val= {
            Math.min(totalScore, 200)
        }

        max= {
            200
        }

        color= {
            s.amber
        }

        /> <div style= {
                {
                marginTop:'.5rem', fontSize:'.75rem', color:s.muted, lineHeight:1.6
            }
        }

        > Score formula: <code style= {
                {
                background:s.surface, padding:'.1rem .4rem', borderRadius:'4px', color:s.green
            }
        }

        > (BasePts × RoleMultiplier) + ConditionBonus </code> </div> </div> </div>)
}

    {
    /* -- ACTIVITY TAB -- */
}

    {
    tab==='activity' &&(<div style= {
                {
                animation:'slideIn .3s ease both', display:'flex', flexDirection:'column', gap:'.75rem'
            }
        }

        > {
            history.map((txn, i)=> {
                    const score=calculateImpactScore({
                        category:txn.category, condition:txn.condition, role:txn.role
                    });

                return (<div key= {
                        i
                    }

                    style= {
                            {
                            display:'flex', alignItems:'center', gap:'1.25rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'10px', padding:'1rem 1.25rem'
                        }
                    }

                    > <div style= {
                            {
                            fontSize:'1.75rem', width:'44px', textAlign:'center', flexShrink:0
                        }
                    }

                    > {
                        txn.emoji
                    }

                    </div> <div style= {
                            {
                            flex:1, minWidth:0
                        }
                    }

                    > <div style= {
                            {
                            fontSize:'.9rem', fontWeight:600, marginBottom:'.15rem', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap'
                        }
                    }

                    > {
                        txn.role==='donor' ?'Donated:':'Received:'
                    }

                        {
                        txn.title
                    }

                    </div> <div style= {
                            {
                            fontSize:'.78rem', color:s.muted
                        }
                    }

                    > {
                        txn.role==='donor' ?'Recipient: ' + txn.recipient:'From: ' + txn.donor
                    }

                    · {
                        txn.date
                    }

                    </div> <div style= {
                            {
                            display:'flex', gap:'.4rem', marginTop:'.3rem', alignItems:'center', flexWrap:'wrap'
                        }
                    }

                    > <span style= {
                            {
                            fontSize:'.68rem', background:s.greenDim, color:s.green, borderRadius:'4px', padding:'.1rem .45rem', fontWeight:600
                        }
                    }

                    > {
                        txn.category
                    }

                    </span> <span style= {
                            {
                            fontSize:'.68rem', color:s.muted
                        }
                    }

                    >· {
                        txn.condition
                    }

                    </span> </div> </div> <div style= {
                            {
                            textAlign:'right', flexShrink:0, display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'.3rem'
                        }
                    }

                    > <span style= {
                            {
                            fontSize:'.72rem', fontWeight:700, letterSpacing:'.05em', textTransform:'uppercase', padding:'.2rem .6rem', borderRadius:'100px', background:'#5ec4d420', color:s.green, border:'1px solid #5ec4d440'
                        }
                    }

                    >Exchanged</span> <StarDisplay rating= {
                        txn.rating
                    }

                    size='.72rem' /> <div style= {
                            {
                            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.95rem', color:s.lime
                        }
                    }

                    >+ {
                        score
                    }

                    pts</div> </div> </div>);
            })
    }

        {
        /* Pending */
    }

    <div style= {
            {
            display:'flex', alignItems:'center', gap:'1.25rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'10px', padding:'1rem 1.25rem', opacity:.7
        }
    }

    > <div style= {
            {
            fontSize:'1.75rem', width:'44px', textAlign:'center', flexShrink:0
        }
    }

    >📖</div> <div style= {
            {
            flex:1
        }
    }

    > <div style= {
            {
            fontSize:'.9rem', fontWeight:600, marginBottom:'.15rem'
        }
    }

    >Donated: {
        pendingDonation.title
    }

    </div> <div style= {
            {
            fontSize:'.78rem', color:s.muted
        }
    }

    > {
        pendingDonation.sub
    }

    </div> </div> <span style= {
            {
            fontSize:'.72rem', fontWeight:700, textTransform:'uppercase', padding:'.2rem .6rem', borderRadius:'100px', background:s.amber+'20', color:s.amber, border:'1px solid ' + s.amber + '40', flexShrink:0
        }
    }

    >Pending</span> </div> </div>)
}

    {
    /* -- DONATIONS TAB -- */
}

    {
    tab==='donations' &&(<div style= {
                {
                animation:'slideIn .3s ease both', display:'flex', flexDirection:'column', gap:'.75rem'
            }
        }

        > {
            history.filter(t=>t.role==='donor').map((txn, i)=> {
                    const score=calculateImpactScore({
                        category:txn.category, condition:txn.condition, role:'donor'
                    });

                return (<div key= {
                        i
                    }

                    style= {
                            {
                            display:'flex', alignItems:'center', gap:'1.25rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'10px', padding:'1rem 1.25rem'
                        }
                    }

                    > <div style= {
                            {
                            fontSize:'1.75rem', width:'44px', textAlign:'center', flexShrink:0
                        }
                    }

                    > {
                        txn.emoji
                    }

                    </div> <div style= {
                            {
                            flex:1, minWidth:0
                        }
                    }

                    > <div style= {
                            {
                            fontSize:'.9rem', fontWeight:600, marginBottom:'.15rem'
                        }
                    }

                    > {
                        txn.title
                    }

                    </div> <div style= {
                            {
                            fontSize:'.78rem', color:s.muted
                        }
                    }

                    >Category: {
                        txn.category
                    }

                    · Condition: {
                        txn.condition
                    }

                    · {
                        txn.date
                    }

                    </div> </div> <div style= {
                            {
                            display:'flex', flexDirection:'column', alignItems:'flex-end', gap:'.3rem', flexShrink:0
                        }
                    }

                    > <span style= {
                            {
                            fontSize:'.72rem', fontWeight:700, textTransform:'uppercase', padding:'.2rem .6rem', borderRadius:'100px', background:'#5ec4d420', color:s.green, border:'1px solid #5ec4d440'
                        }
                    }

                    >✓ Exchanged</span> <div style= {
                            {
                            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.9rem', color:s.lime
                        }
                    }

                    >+ {
                        score
                    }

                    pts</div> </div> </div>);
            })
    }

    <div style= {
            {
            display:'flex', alignItems:'center', gap:'1.25rem', background:s.card, border:'1px solid ' + s.border, borderRadius:'10px', padding:'1rem 1.25rem', opacity:.7
        }
    }

    > <div style= {
            {
            fontSize:'1.75rem', width:'44px', textAlign:'center', flexShrink:0
        }
    }

    >📖</div> <div style= {
            {
            flex:1
        }
    }

    ><div style= {
            {
            fontSize:'.9rem', fontWeight:600, marginBottom:'.15rem'
        }
    }

    > {
        pendingDonation.title
    }

    </div><div style= {
            {
            fontSize:'.78rem', color:s.muted
        }
    }

    > {
        pendingDonation.sub
    }

    </div></div> <span style= {
            {
            fontSize:'.72rem', fontWeight:700, textTransform:'uppercase', padding:'.2rem .6rem', borderRadius:'100px', background:s.amber+'20', color:s.amber, border:'1px solid ' + s.amber + '40', flexShrink:0
        }
    }

    >Pending</span> </div> </div>)
}

    {
    /* -- WISHLIST TAB -- */
}

    {
    tab==='wishlist' &&(<div style= {
                {
                animation:'slideIn .3s ease both'
            }
        }

        > <WishlistPanel items= {
            items
        }

        savedIds= {
            saved
        }

        onOpenDetail= {
            onOpenDetail
        }

        onRequest= {
            onRequest
        }

        onToggleSave= {
            onToggleSave
        }

        /> </div>)
}

</div> </div>);
}

;

// --- ADMIN PAGE -----------------------------------------------
function AdminPage({
    onToast, onNav, liveItems=[], onApprove, onReject, onConfirmExchange

}) {

    const [pendingItems,
    setPendingItems]=useState([ {
            id:1, emoji:'📐', title:'Drafter + Set Square + T-Scale Bundle', donor:'Puja Roy · CE 4th Year', submitted:'3 Mar 2026', cond:'Good', dept:'CE'
        }

        ,
        {
        id:2, emoji:'🧥', title:'Workshop Coat — Size L', donor:'Arjun Bora · ETE 4th Year', submitted:'2 Mar 2026', cond:'Very Good', dept:'ETE'
    }

    ,
    {
    id:3, emoji:'📗', title:'Engineering Mathematics Vol I & II', donor:'Priyanuj Das · CSE 4th Year', submitted:'1 Mar 2026', cond:'Good', dept:'CSE'
}

,
{
id:4, emoji:'🔢', title:'Casio fx-991EX ClassWiz Calculator', donor:'Ankur Das · EE 3rd Year', submitted:'28 Feb 2026', cond:'Excellent', dept:'EE'
}

,
]);
const [confirmItem,
setConfirmItem]=useState(null); // Exchange confirmation flow
const [verifyCode,
setVerifyCode]=useState('');

const [activityLog,
setActivityLog]=useState([ {
        color:s.green, text:<><strong>Ankur Gogoi</strong> confirmed receipt of Drawing Instruments Set</>, time:'2h ago'
    }

    ,
    {
    color:s.amber, text:<><strong>Ananya Das</strong> submitted a new item for verification</>, time:'4h ago'
}

,
{
color:s.blue, text:<>Certificate #RC-089 issued to <strong>Rima Bordoloi</strong></>, time:'6h ago'
}

,
{
color:s.green, text:<><strong>Himanshu Borah</strong> listed Arduino Uno R3 + Sensor Kit</>, time:'1d ago'
}

,
]);

const approve=(item)=> {
    setPendingItems(p=>p.filter(i=>i.id !==item.id));

    setActivityLog(p=>[ {
            color:s.green, text:<>Approved: <strong> {
                item.title
            }

            </strong> — now live on marketplace</>, time:'just now'
        }

        , ...p]);
    if (onApprove) onApprove(item); // sync to global state
    onToast('✅ Item Approved', '"' + item.title + '" is now live on the marketplace.');
}

;

const reject=(item)=> {
    setPendingItems(p=>p.filter(i=>i.id !==item.id));

    setActivityLog(p=>[ {
            color:s.red, text:<>Rejected: <strong> {
                item.title
            }

            </strong> — donor notified</>, time:'just now'
        }

        , ...p]);
    if (onReject) onReject(item); // sync to global state
    onToast('Item rejected', 'The donor will be notified.', '⚠');
}

;

const confirmExchange=()=> {
    if ( !verifyCode.trim()) {
        onToast('Enter verification code', 'Ask the junior for their 6-digit code.', '⚠');
        return;
    }

    setActivityLog(p=>[ {
            color:s.lime, text:<>Exchange confirmed · Certificate auto-issued to junior</>, time:'just now'
        }

        , ...p]);
    if (onConfirmExchange && confirmItem) onConfirmExchange(confirmItem, verifyCode); // sync to global state
    onToast('🏆 Exchange confirmed!', 'Certificate issued to both parties. Loop closed!');
    setConfirmItem(null);
    setVerifyCode('');
}

;

const kpis=[ {
    label: 'Total Items Exchanged', val:'127', color:s.green, change:'↑ +18 this month · Target: 500'
}

,
{
label: 'Pending Verification', val:String(liveItems.filter(i=>i.status==='Pending').length || pendingItems.length), color:s.amber, change:'Requires physical inspection'
}

,
{
label: 'Certificates Issued', val:'89', color:s.blue, change:'↑ +12 this month · Target: 250'
}

,
{
label: 'Active Students', val:'342', color:s.green, change:'Across 6 departments'
}

,
{
label: 'Waste Diverted', val:'48kg', color:s.green, change:'SDG 12 impact estimate'
}

,
{
label: 'SDG 12 Progress', val:'25%', color:s.amber, change:'127 of 500 item target'
}

,
];

return (<div style= {
            {
            paddingTop:'76px'
        }
    }

    > <div style= {
            {
            maxWidth:'1200px', margin:'0 auto', padding:'2rem 2rem 6rem'
        }
    }

    > {
        /* Header */
    }

    <div style= {
            {
            display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'2rem', flexWrap:'wrap', gap:'1rem'
        }
    }

    > <div> <div style= {
            {
            display:'flex', alignItems:'center', gap:'.75rem', marginBottom:'.5rem'
        }
    }

    ><RoleBadge role="coordinator" label="MSSC Coordinator Dashboard" /></div> <SectionTitle style= {
            {
            marginBottom:0
        }
    }

    >Admin Panel</SectionTitle> <div style= {
            {
            fontSize:'.85rem', color:s.muted, marginTop:'.25rem'
        }
    }

    >Assam Engineering College · Re:Cycle Platform · March 2026</div> </div> <div style= {
            {
            display:'flex', gap:'.75rem'
        }
    }

    > <BtnGhost onClick= {
        ()=>onNav('marketplace-page')
    }

    style= {
            {
            padding:'.5rem 1.1rem', fontSize:'.82rem', borderRadius:'6px'
        }
    }

    >View Marketplace</BtnGhost> <BtnPrimary onClick= {
        ()=>onToast('Report generated!', 'SDG Impact Report for Q1 2026 ready.')
    }

    style= {
            {
            padding:'.5rem 1.1rem', fontSize:'.82rem', borderRadius:'6px'
        }
    }

    >Export SDG Report</BtnPrimary> </div> </div> {
        /* KPIs */
    }

    <div className="kpi-grid" style= {
            {
            display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:'1rem', marginBottom:'2rem'
        }
    }

    > {
        kpis.map(kpi=>(<div key= {
                    kpi.label
                }

                className="kpi-card-wrap" style= {
                        {
                        background:s.card, border:'1px solid ' + s.border, borderRadius:'12px', padding:'1.5rem 1.75rem', transition:'border-color .2s'
                    }
                }

                > <div style= {
                        {
                        fontSize:'.75rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.08em', marginBottom:'.5rem'
                    }
                }

                > {
                    kpi.label
                }

                </div> <div style= {
                        {
                        fontFamily:"'Syne',sans-serif", fontSize:'2rem', fontWeight:800, color:kpi.color, lineHeight:1, marginBottom:'.25rem'
                    }
                }

                > {
                    kpi.val
                }

                </div> <div style= {
                        {
                        fontSize:'.78rem', color:s.muted
                    }
                }

                > {
                    kpi.change
                }

                </div> </div>))
    }

    </div> {
        /* Exchange Confirmation Modal */
    }

        {
        confirmItem&&(<div className="modal-overlay" onClick= {
                e=> {
                    if(e.target===e.currentTarget)setConfirmItem(null);
                }
            }

            > <div className="modal-box" style= {
                    {
                    background:s.card, border:'1px solid ' + s.border, borderRadius:'16px', padding:'2rem', width:'90%', maxWidth:'420px'
                }
            }

            > <h3 style= {
                    {
                    fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.2rem', marginBottom:'.5rem'
                }
            }

            >Confirm Exchange</h3> <p style= {
                    {
                    fontSize:'.85rem', color:s.muted, marginBottom:'1.25rem', lineHeight:1.6
                }
            }

            >Ask the junior for their 6-digit verification code and enter it below to close the loop and trigger certificate issuance.</p> <div style= {
                    {
                    background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.85rem 1rem', marginBottom:'1.25rem', fontSize:'.85rem'
                }
            }

            > <strong>Item:</strong> {
                confirmItem.title
            }

            </div> <label style= {
                    {
                    display:'block', fontSize:'.75rem', fontWeight:600, color:s.muted, letterSpacing:'.08em', textTransform:'uppercase', marginBottom:'.4rem'
                }
            }

            >Junior's Verification Code</label>
 <input value= {
                verifyCode
            }

            onChange= {
                e=>setVerifyCode(e.target.value)
            }

            placeholder="e.g. RC-4829" style= {
                    {
                    width:'100%', background:s.surface, border:'1px solid ' + s.border, borderRadius:'8px', padding:'.7rem 1rem', color:s.text, fontFamily:'monospace', fontSize:'1.1rem', letterSpacing:'.1em', marginBottom:'1.25rem', textAlign:'center'
                }
            }

            /> <div style= {
                    {
                    display:'flex', gap:'.75rem'
                }
            }

            > <BtnGhost onClick= {
                ()=>setConfirmItem(null)
            }

            style= {
                    {
                    padding:'.55rem 1rem', fontSize:'.82rem', flex:1, justifyContent:'center'
                }
            }

            >Cancel</BtnGhost> <BtnPrimary onClick= {
                confirmExchange
            }

            style= {
                    {
                    flex:2, justifyContent:'center', padding:'.55rem 1rem', fontSize:'.82rem'
                }
            }

            >🏆 Confirm & Issue Cert</BtnPrimary> </div> </div> </div>)
    }

    <div className="admin-two-col" style= {
            {
            display:'grid', gridTemplateColumns:'1.4fr 1fr', gap:'1.5rem', marginBottom:'1.5rem'
        }
    }

    > {
        /* Verify Queue */
    }

    <div style= {
            {
            background:s.card, border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden'
        }
    }

    > <div style= {
            {
            display:'flex', justifyContent:'space-between', alignItems:'center', padding:'1.25rem 1.5rem', borderBottom:'1px solid ' + s.border
        }
    }

    > <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'.95rem', fontWeight:700
        }
    }

    >🔍 Items Awaiting Verification</div> <span style= {
            {
            fontSize:'.72rem', fontWeight:700, padding:'.2rem .6rem', borderRadius:'100px', background:s.amber+'20', color:s.amber, border:'1px solid ' + s.amber + '40'
        }
    }

    > {
        pendingItems.length
    }

    Pending</span> </div> {
        pendingItems.length===0 ? <div style= {
                {
                padding:'2rem', textAlign:'center', color:s.muted, fontSize:'.88rem'
            }
        }

        >✅ All items verified ! Great work.</div> : pendingItems.map(item=>(<div key= {
                    item.id
                }

                className="verify-row" style= {
                        {
                        padding:'1.25rem 1.5rem', borderBottom:'1px solid ' + s.border, transition:'background .2s'
                    }
                }

                > <div style= {
                        {
                        display:'flex', gap:'1rem', alignItems:'center', marginBottom:'.75rem'
                    }
                }

                > <div style= {
                        {
                        width:'48px', height:'48px', borderRadius:'8px', background:'#101e2c', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'1.5rem', border:'1px solid ' + s.border, flexShrink:0
                    }
                }

                > {
                    item.emoji
                }

                </div> <div style= {
                        {
                        flex:1, minWidth:0
                    }
                }

                > <div style= {
                        {
                        fontSize:'.88rem', fontWeight:600, marginBottom:'.15rem', whiteSpace:'nowrap', overflow:'hidden', textOverflow:'ellipsis'
                    }
                }

                > {
                    item.title
                }

                </div> <div style= {
                        {
                        fontSize:'.75rem', color:s.muted
                    }
                }

                >By: {
                    item.donor
                }

                · {
                    item.submitted
                }

                · {
                    item.cond
                }

                </div> <span style= {
                        {
                        display:'inline-block', fontSize:'.68rem', fontWeight:600, color:s.green, background:s.greenDim, borderRadius:'3px', padding:'.1rem .4rem', marginTop:'.2rem'
                    }
                }

                > {
                    item.dept
                }

                </span> </div> </div> <div className="verify-row-btn" style= {
                        {
                        display:'flex', gap:'.5rem', flexWrap:'wrap'
                    }
                }

                > <button onClick= {
                    ()=>approve(item)
                }

                style= {
                        {
                        flex:1, minWidth:'80px', background:'#3ba8c422', color:s.green, border:'1px solid #3ba8c444', borderRadius:'6px', padding:'.45rem .85rem', fontSize:'.75rem', fontWeight:700, cursor:'pointer', fontFamily:"'DM Sans',sans-serif"
                    }
                }

                >✓ Approve</button> <button onClick= {
                    ()=>setConfirmItem(item)
                }

                style= {
                        {
                        flex:1, minWidth:'100px', background:'#4ecdc420', color:s.lime, border:'1px solid #4ecdc444', borderRadius:'6px', padding:'.45rem .85rem', fontSize:'.75rem', fontWeight:700, cursor:'pointer', fontFamily:"'DM Sans',sans-serif"
                    }
                }

                >🔄 Confirm Exchange</button> <button onClick= {
                    ()=>reject(item)
                }

                style= {
                        {
                        background:'transparent', color:s.red, border:'1px solid ' + s.red + '33', borderRadius:'6px', padding:'.45rem .75rem', fontSize:'.75rem', fontWeight:700, cursor:'pointer', fontFamily:"'DM Sans',sans-serif"
                    }
                }

                >✕</button> </div> </div>))
    }

    </div> {
        /* Right col */
    }

    <div style= {
            {
            display:'flex', flexDirection:'column', gap:'1.5rem'
        }
    }

    > <div style= {
            {
            background:s.card, border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden'
        }
    }

    > <div style= {
            {
            padding:'1.25rem 1.5rem', borderBottom:'1px solid ' + s.border
        }
    }

    > <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'.95rem', fontWeight:700
        }
    }

    >📊 SDG Progress (2026 Targets)</div> </div> <div style= {
            {
            padding:'1.5rem'
        }
    }

    > <ProgBar label="Items Exchanged" val= {
        127
    }

    max= {
        500
    }

    /> <ProgBar label="Certificates Issued" val= {
        89
    }

    max= {
        250
    }

    color= {
        s.blue
    }

    /> <ProgBar label="Active Students" val= {
        342
    }

    max= {
        500
    }

    color= {
        s.amber
    }

    /> <ProgBar label="Dept. Coverage" val= {
        6
    }

    max= {
        6
    }

    /> </div> </div> <div style= {
            {
            background:s.card, border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden', flex:1
        }
    }

    > <div style= {
            {
            padding:'1.25rem 1.5rem', borderBottom:'1px solid ' + s.border
        }
    }

    > <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'.95rem', fontWeight:700
        }
    }

    >⚡ Recent Activity</div> </div> {
        activityLog.slice(0, 5).map((a, i)=>(<div key= {
                    i
                }

                style= {
                        {
                        display:'flex', alignItems:'flex-start', gap:'1rem', padding:'1rem 1.5rem', borderBottom:'1px solid ' + s.border, animation:i===0?'slideIn .4s ease both':'none'
                    }
                }

                > <div style= {
                        {
                        width:'8px', height:'8px', borderRadius:'50%', background:a.color, marginTop:'.3rem', flexShrink:0
                    }
                }

                /> <div style= {
                        {
                        fontSize:'.82rem', color:s.muted, lineHeight:1.5, flex:1
                    }
                }

                > {
                    a.text
                }

                </div> <div style= {
                        {
                        fontSize:'.72rem', color:s.muted, opacity:.6, whiteSpace:'nowrap'
                    }
                }

                > {
                    a.time
                }

                </div> </div>))
    }

    </div> </div> </div> {
        /* Dept breakdown */
    }

    <div style= {
            {
            background:s.card, border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden'
        }
    }

    > <div style= {
            {
            padding:'1.25rem 1.5rem', borderBottom:'1px solid ' + s.border
        }
    }

    > <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'.95rem', fontWeight:700
        }
    }

    >🏫 Exchange Activity by Department</div> </div> <div style= {
            {
            display:'grid', gridTemplateColumns:'repeat(6,1fr)', borderTop:'1px solid ' + s.border
        }
    }

    > {
        [['CSE', 41], ['ETE', 26], ['ME', 22], ['EE', 15], ['CE', 10], ['Chemical', 8]].map(([dept, val], i)=>(<div key= {
                    dept
                }

                style= {
                        {
                        padding:'1.25rem 1.5rem', borderRight:i<5?'1px solid ' + s.border:'none', textAlign:'center'
                    }
                }

                > <div style= {
                        {
                        fontFamily:"'Syne',sans-serif", fontSize:'1.5rem', fontWeight:800, color:s.green
                    }
                }

                > {
                    val
                }

                </div> <div style= {
                        {
                        fontSize:'.75rem', color:s.muted, textTransform:'uppercase', letterSpacing:'.06em', marginTop:'.25rem'
                    }
                }

                > {
                    dept
                }

                </div> </div>))
    }

    </div> </div> </div> </div>);
}

;

// --- HOW IT WORKS PAGE ----------------------------------------
function HowItWorksPage({
    onNav, onLogin

}) {
    const revealRefs=useRef([]);

    useEffect(()=> {
            const obs=new IntersectionObserver(e=>e.forEach(en=> {
                        if(en.isIntersecting)en.target.classList.add('visible');

                    }), {
                threshold:.07
            });

        revealRefs.current.forEach(el=> {
                if(el)obs.observe(el);
            });
        return()=>obs.disconnect();
    }

    , []);

const r=i=>el=> {
    revealRefs.current[i]=el;
}

;

const Divider=({
    n, label

})=>(<div style= {
            {
            display:'flex', alignItems:'center', gap:'1rem', marginBottom:'1.75rem'
        }
    }

    > <span style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'.7rem', fontWeight:700, letterSpacing:'.12em', textTransform:'uppercase', color:s.green, whiteSpace:'nowrap'
        }
    }

    > {
        n
    }

    · {
        label
    }

    </span> <div style= {
            {
            flex:1, height:'1px', background:s.border
        }
    }

    /> </div>);

return (<div style= {
            {
            paddingTop:'64px'
        }
    }

    > <div style= {
            {
            padding:'5rem 2.5rem 4rem', maxWidth:'1200px', margin:'0 auto', borderBottom:'1px solid ' + s.border
        }
    }

    > <SectionTag>System Logic</SectionTag> <SectionTitle style= {
            {
            marginBottom:'1rem'
        }
    }

    >Re:Cycle — P2P<br/><span style= {
            {
            color:s.green
        }
    }

    >Circular Economy Hub</span></SectionTitle> <p style= {
            {
            color:s.muted, fontSize:'1.05rem', lineHeight:1.75, maxWidth:'600px', fontWeight:300
        }
    }

    > A complete peer-to-peer exchange platform governed by MSSC Coordinators, physically anchored at the <strong style= {
            {
            color:s.text, fontWeight:500
        }
    }

    >Top Floor, AEC Canteen, Jalukbari</strong> — with gamified certificates, QR-coded inventory, and full SDG 12 alignment. </p> </div> <div style= {
            {
            maxWidth:'1200px', margin:'0 auto', padding:'4rem 2.5rem 6rem'
        }
    }

    > {
        /* 1. ROLES */
    }

    <div ref= {
        r(0)
    }

    className="reveal" style= {
            {
            marginBottom:'4rem'
        }
    }

    > <Divider n="01" label="User Roles & Permissions" /> <div className="roles-grid" style= {
            {
            display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'1px', background:s.border, border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden'
        }
    }

    > {
        [ {
            icon:'🎓', title:'Senior', sub:'Donor', color:s.green, points:['List items — donate free or set a fair price', 'Track cumulative Sustainability Score', 'Eligible from 2nd year and above', 'Receive payment via Coordinator after exchange']
        }

        ,
        {
        icon:'📘', title:'Junior', sub:'Recipient', color:s.blue, points:['Browse verified, in-stock items on the web app', 'Request items and get notified for collection', 'Pay the Coordinator at the MSSC Center', 'Track Resource Steward milestone progress']
    }

    ,
    {
    icon:'⚡', title:'MSSC Coordinator', sub:'Admin', color:'#c084fc', points:['Approve or reject digital listings with reason', 'Physically verify & intake items at the Center', 'Manage shelf inventory with QR code labels', 'Handle payments and trigger certificates']
}

,
].map(({
        icon, title, sub, color, points

    })=>(<div key= {
        title
    }

    style= {
            {
            background:s.card, padding:'2rem 1.75rem', transition:'background .2s'
        }
    }

    onMouseEnter= {
        e=>e.currentTarget.style.background='#101e2c'
    }

    onMouseLeave= {
        e=>e.currentTarget.style.background=s.card
    }

    > <div style= {
            {
            fontSize:'2rem', marginBottom:'.85rem'
        }
    }

    > {
        icon
    }

    </div> <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'1.05rem', color, marginBottom:'.15rem'
        }
    }

    > {
        title
    }

    </div> <div style= {
            {
            fontSize:'.72rem', fontWeight:600, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted, marginBottom:'1.25rem'
        }
    }

    > {
        sub
    }

    </div> <div style= {
            {
            display:'flex', flexDirection:'column', gap:'.55rem'
        }
    }

    > {
        points.map(p=>(<div key= {
                    p
                }

                style= {
                        {
                        display:'flex', gap:'.5rem', alignItems:'flex-start'
                    }
                }

                > <span style= {
                        {
                        color, fontSize:'.7rem', marginTop:'.2rem', flexShrink:0
                    }
                }

                >▸</span> <span style= {
                        {
                        fontSize:'.82rem', color:s.muted, lineHeight:1.55
                    }
                }

                > {
                    p
                }

                </span> </div>))
    }

    </div> </div>))
}

</div> </div> {
    /* 2. WORKFLOW */
}

<div ref= {
    r(1)
}

className="reveal" style= {
        {
        marginBottom:'4rem'
    }
}

> <Divider n="02" label="Operational Workflow — End to End" /> <div style= {
        {
        border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden'
    }
}

> {
    [ {
        n:'01', icon:'📤', title:'Digital Listing', desc:'Senior logs in with @aec.ac.in email and uploads item details — title, category, condition, price (or marks "Donate Free") — and photos via the web app.', note:null
    }

    ,
    {
    n:'02', icon:'🔍', title:'Admin Moderation', desc:'MSSC Coordinator reviews the listing on the dashboard.', note: {
        type:'split', left: {
            label:'If Rejected', color:'#f87171', bg:'rgba(248,113,113,0.06)', border:'rgba(248,113,113,0.2)', text:'Senior is notified immediately with a specific reason.'
        }

        , right: {
            label:'If Approved', color:s.green, bg:s.greenDim, border:s.green + '33', text:'Senior is instructed to physically bring the item to the MSSC Center.'
        }
    }
}

,
{
n:'03', icon:'📦', title:'Physical In-Take', desc:'Item arrives at the MSSC Center. Coordinator inspects, assigns a QR asset tag (RC-XXXX), and updates status to "In Stock."', note:null
}

,
{
n:'04', icon:'🖱️', title:'Junior Request', desc:'Junior browses the live marketplace, finds an in-stock item, and clicks "Request." The system generates a 6-digit verification code for the junior.', note:null
}

,
{
n:'05', icon:'🤝', title:'The Exchange', desc:'Junior visits MSSC Centre with their verification code, pays the listed fee, and collects the physical item. Coordinator enters the code to confirm.', note:null
}

,
{
n:'06', icon:'🏆', title:'Closure & Certificates', desc:'Loop is closed. Payment passed to Senior. Both parties instantly receive digital milestone certificates. Impact scores updated.', note:null
}

,
].map(({
        n, icon, title, desc, note
    }

    , i, arr)=>(<div key= {
        n
    }

    style= {
            {
            borderBottom:i<arr.length-1?'1px solid ' + s.border:'none', transition:'background .2s'
        }
    }

    onMouseEnter= {
        e=>e.currentTarget.style.background='#101e2c'
    }

    onMouseLeave= {
        e=>e.currentTarget.style.background='transparent'
    }

    > <div style= {
            {
            display:'grid', gridTemplateColumns:'56px 1fr'
        }
    }

    > <div style= {
            {
            padding:'1.25rem .75rem', borderRight:'1px solid ' + s.border, display:'flex', flexDirection:'column', alignItems:'center', gap:'.4rem', paddingTop:'1.6rem'
        }
    }

    > <span style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.68rem', color:s.green, background:s.greenDim, border:'1px solid ' + s.green + '33', borderRadius:'5px', padding:'.12rem .35rem'
        }
    }

    > {
        n
    }

    </span> <span style= {
            {
            fontSize:'1.2rem'
        }
    }

    > {
        icon
    }

    </span> </div> <div style= {
            {
            padding:'1.5rem 1.75rem'
        }
    }

    > <h3 style= {
            {
            fontFamily:"'Syne',sans-serif", fontSize:'1rem', fontWeight:700, marginBottom:'.4rem'
        }
    }

    > {
        title
    }

    </h3> <p style= {
            {
            fontSize:'.85rem', color:s.muted, lineHeight:1.7
        }
    }

    > {
        desc
    }

    </p> {
        (note&&note.type==='split')&&(<div style= {
                    {
                    display:'flex', gap:'.75rem', marginTop:'1rem', flexWrap:'wrap'
                }
            }

            > {
                [note.left, note.right].map(side=>(<div key= {
                            side.label
                        }

                        style= {
                                {
                                flex:'1 1 200px', background:side.bg, border:'1px solid ' + side.border, borderRadius:'8px', padding:'.85rem 1rem'
                            }
                        }

                        > <div style= {
                                {
                                fontWeight:700, fontSize:'.75rem', color:side.color, marginBottom:'.35rem', letterSpacing:'.04em'
                            }
                        }

                        > {
                            side.label
                        }

                        </div> <div style= {
                                {
                                fontSize:'.8rem', color:s.muted, lineHeight:1.55
                            }
                        }

                        > {
                            side.text
                        }

                        </div> </div>))
            }

            </div>)
    }

    </div> </div> </div>))
}

</div> </div> {
    /* 3. MILESTONES */
}

<div ref= {
    r(2)
}

className="reveal" style= {
        {
        marginBottom:'4rem'
    }
}

> <Divider n="03" label="Gamification & Certificate Milestones" /> <div style= {
        {
        border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden', marginBottom:'1rem'
    }
}

> <div className="milestone-header" style= {
        {
        display:'grid', gridTemplateColumns:'120px 1fr 1fr 1fr', background:s.surface, borderBottom:'1px solid ' + s.border, padding:'.7rem 1.5rem', gap:'1rem'
    }
}

> {
    ['Milestone', 'Senior (Donor) Tier', 'Junior (Recipient) Tier', 'Certificate Type'].map(h=>(<div key= {
                h
            }

            style= {
                    {
                    fontSize:'.68rem', fontWeight:700, letterSpacing:'.08em', textTransform:'uppercase', color:s.muted
                }
            }

            > {
                h
            }

            </div>))
}

</div> {
    [ {
        n:'1st Exchange', sc:'🌱 Sustainability Contributor', jc:'📗 Resource Steward', cert:'Standard PDF', dot:s.green, accent:s.green
    }

    ,
    {
    n:'10 Exchanges', sc:'⭐ Sustainability Leader', jc:'🥈 Silver Steward', cert:'Silver PDF + Badge', dot:'#7ba3b0', accent:'#7ba3b0'
}

,
{
n:'25 Exchanges', sc:'🏆 Sustainability Champion', jc:'🥇 Golden Steward', cert:'Golden PDF + Badge', dot:s.amber, accent:s.amber
}

,
].map(({
        n, sc, jc, cert, dot, accent
    }

    , i, arr)=>(<div key= {
        n
    }

    style= {
            {
            borderBottom:i<arr.length-1?'1px solid ' + s.border:'none', transition:'background .2s'
        }
    }

    onMouseEnter= {
        e=>e.currentTarget.style.background='#101e2c'
    }

    onMouseLeave= {
        e=>e.currentTarget.style.background='transparent'
    }

    > <div className="milestone-desktop-row" style= {
            {
            display:'grid', gridTemplateColumns:'120px 1fr 1fr 1fr', padding:'1.1rem 1.5rem', gap:'1rem', alignItems:'center'
        }
    }

    > <div style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.88rem', color:accent
        }
    }

    > {
        n
    }

    </div> <div style= {
            {
            fontSize:'.84rem'
        }
    }

    > {
        sc
    }

    </div> <div style= {
            {
            fontSize:'.84rem'
        }
    }

    > {
        jc
    }

    </div> <div style= {
            {
            display:'flex', alignItems:'center', gap:'.45rem'
        }
    }

    > <span style= {
            {
            width:'6px', height:'6px', borderRadius:'50%', background:dot, flexShrink:0
        }
    }

    /> <span style= {
            {
            fontSize:'.8rem', color:s.muted
        }
    }

    > {
        cert
    }

    </span> </div> </div> <div className="milestone-mobile-card" style= {
            {
            display:'none', padding:'1rem 1.25rem', gap:'.5rem', flexDirection:'column'
        }
    }

    > <div style= {
            {
            display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:'.35rem'
        }
    }

    > <span style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:'.9rem', color:accent
        }
    }

    > {
        n
    }

    </span> <div style= {
            {
            display:'flex', alignItems:'center', gap:'.35rem'
        }
    }

    ><span style= {
            {
            width:'6px', height:'6px', borderRadius:'50%', background:dot
        }
    }

    /><span style= {
            {
            fontSize:'.75rem', color:s.muted
        }
    }

    > {
        cert
    }

    </span></div> </div> <div style= {
            {
            display:'grid', gridTemplateColumns:'1fr 1fr', gap:'.5rem'
        }
    }

    > <div style= {
            {
            background:s.surface, borderRadius:'8px', padding:'.6rem .75rem', border:'1px solid ' + s.border
        }
    }

    > <div style= {
            {
            fontSize:'.6rem', fontWeight:700, textTransform:'uppercase', color:s.muted, marginBottom:'.25rem'
        }
    }

    >Senior</div> <div style= {
            {
            fontSize:'.78rem', lineHeight:1.4
        }
    }

    > {
        sc
    }

    </div> </div> <div style= {
            {
            background:s.surface, borderRadius:'8px', padding:'.6rem .75rem', border:'1px solid ' + s.border
        }
    }

    > <div style= {
            {
            fontSize:'.6rem', fontWeight:700, textTransform:'uppercase', color:s.muted, marginBottom:'.25rem'
        }
    }

    >Junior</div> <div style= {
            {
            fontSize:'.78rem', lineHeight:1.4
        }
    }

    > {
        jc
    }

    </div> </div> </div> </div> </div>))
}

</div> </div> {
    /* 4. PHYSICAL HUB */
}

<div ref= {
    r(3)
}

className="reveal" > <Divider n="04" label="Physical Hub" /> <div className="hub-grid" style= {
        {
        display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1px', background:s.border, border:'1px solid ' + s.border, borderRadius:'14px', overflow:'hidden'
    }
}

> {
    [ {
        icon:'📍', title:'MSSC Center Location', body:<>Top Floor, AEC Canteen<br/>Jalukbari, Guwahati, Assam<br/><br/>All physical drop-offs, pickups, and cash payments are handled here in person by the MSSC Coordinator. Open Monday–Saturday, 11am–4pm.</>
    }

    ,
    {
    icon:'🏷️', title:'QR Code & Asset Tag System', body:<>Once a listing is verified and marked "In Stock," the app generates a unique RC-XXXX asset tag and QR code. The Coordinator prints and attaches it to the physical item on the shelf for easy identification. Juniors scan the QR at collection to confirm receipt.</>
}

,
].map(({
        icon, title, body

    })=>(<div key= {
        title
    }

    style= {
            {
            background:s.card, padding:'2rem 1.75rem', display:'flex', gap:'1.25rem', alignItems:'flex-start', flexWrap:'wrap'
        }
    }

    > <div style= {
            {
            fontSize:'2rem', flexShrink:0, lineHeight:1
        }
    }

    > {
        icon
    }

    </div> <div style= {
            {
            flex:1, minWidth:'180px'
        }
    }

    > <h3 style= {
            {
            fontFamily:"'Syne',sans-serif", fontWeight:700, fontSize:'.95rem', marginBottom:'.6rem'
        }
    }

    > {
        title
    }

    </h3> <p style= {
            {
            fontSize:'.83rem', color:s.muted, lineHeight:1.75
        }
    }

    > {
        body
    }

    </p> </div> </div>))
}

</div> <div className="hiw-cta" style= {
        {
        marginTop:'3rem', display:'flex', gap:'1rem', justifyContent:'center'
    }
}

> <BtnPrimary onClick= {
    ()=>onNav('marketplace-page')
}

>Browse the Marketplace →</BtnPrimary> <BtnGhost onClick= {
    ()=>onNav('donate-page')
}

>Donate an Item</BtnGhost> </div> </div> </div> </div>);
}

;

// --- ROOT APP -------------------------------------------------
export default function App() {
    const [page,
    setPage]=useState('home');
    const [user,
    setUser]=useState(null);
    const [modalOpen,
    setModalOpen]=useState(false);
    const [toast,
    setToast]=useState(null);
    const [saved,
    setSaved]=useState([]);
    const [detailItem,
    setDetailItem]=useState(null);
    // Lift mutable state so donations reflect everywhere
    const [liveItems,
    setLiveItems]=useState(INITIAL_ITEMS);
    const [liveHistory,
    setLiveHistory]=useState(INITIAL_HISTORY);
    const [liveUsers,
    setLiveUsers]=useState(USERS);
    const [feed,
    setFeed]=useState(INITIAL_FEED);
    const toastTimer=useRef();

    useEffect(()=> {
            if ( !document.querySelector('meta[name="viewport"]')) {
                const meta=document.createElement('meta');
                meta.name='viewport'; meta.content='width=device-width, initial-scale=1.0';
                document.head.appendChild(meta);
            }

            const style=document.createElement('style');
            style.textContent=globalCSS;
            document.head.appendChild(style);
            return()=>document.head.removeChild(style);
        }

        , []);

    const showToast=(text, sub='', icon='✅')=> {
        clearTimeout(toastTimer.current);

        setToast({
            text, sub, icon, out:false
        });

    toastTimer.current=setTimeout(()=>setToast(p=>p? {
                ...p, out:true
            }

            :null), 3200);
    setTimeout(()=>setToast(null), 3700);
}

;

// Push a live activity message (capped at 15)
const pushActivity=(msg)=> {
    setFeed(prev=> [msg, ...prev].slice(0, 15));
}

;

const handleLogin=(role)=> {
    const u=liveUsers[role];
    setUser(u);
    setModalOpen(false);
    showToast('Welcome back, ' + u.name.split(' ')[0] + '! 👋', 'Logged in as ' + u.roleLabel);
    setPage('marketplace-page');
}

;

// ── STEP 1: Senior donates ─────────────────────────────────────
// DonatePage passes the fully-built (newItem, newTxn) objects
const handleDonateSubmit=(newItem, newTxn)=> {
    // 1. Add to live marketplace (Pending — goes to admin queue, not public)
    setLiveItems(prev=> [newItem, ...prev]);

    // 2. Add to donor's exchange history
    if (user) {
        const roleKey=user.role;

        setLiveHistory(prev=> ({
                ...prev, [roleKey]: [newTxn, ...(prev[roleKey] || [])]
            }));

    // 3. Increment donated count + totalExchanges
    const updatedUser= {
        ...user,
        donated: (user.donated || 0) + 1,
            totalExchanges: (user.totalExchanges || 0) + 1,
    }

    ;
    setUser(updatedUser);

    // 4. Sync back into liveUsers
    setLiveUsers(prev=> ({
            ...prev, [roleKey]: updatedUser
        }));
}

pushActivity('🎓 ' + (user ? user.name : 'A student') + ' submitted ' + newItem.title + ' for verification · just now');
}

;

// ── STEP 2: Admin approves ─────────────────────────────────────
const handleApprove=(item)=> {
    setLiveItems(prev=> prev.map(i=> i.id===item.id ? {
                ...i, status: 'Available'
            }

            : i));
    pushActivity('✅ ' + item.title + ' verified by MSSC — now live! · just now');
    showToast('Item Approved!', '"' + item.title + '" is now visible to juniors.', '✅');
}

;

// ── STEP 3: Admin rejects ───────────────────────────────────────
const handleReject=(item)=> {
    setLiveItems(prev=> prev.filter(i=> i.id !==item.id));
    pushActivity('⚠ ' + item.title + ' removed by MSSC Coordinator · just now');
    showToast('Item rejected', 'The donor has been notified.', '⚠');
}

;

// ── STEP 5: Admin confirms exchange (loop closed) ───────────────
const handleConfirmExchange=(item, code)=> {
    setLiveItems(prev=> prev.map(i=> i.id===item.id ? {
                ...i, status: 'Exchanged'
            }

            : i));

    // Add to junior's history as recipient
    const newTxn= {
        id: 'TXN-' + Date.now(), date: new Date().toLocaleDateString('en-IN'),
            emoji: item.emoji, title: item.title,
            category: item.cat, condition: item.cond,
            role: 'recipient', donor: item.donor,
    }

    ;

    setLiveHistory(prev=> ({
            ...prev, junior: [newTxn, ...(prev.junior || [])]
        }));

setLiveUsers(prev=> ({

        ...prev,
        junior: {
            ...prev.junior, received: (prev.junior.received || 0) + 1, totalExchanges: (prev.junior.totalExchanges || 0) + 1
        }

        ,
    }));
pushActivity('🏆 Exchange confirmed for ' + item.title + ' — loop closed! · just now');
showToast('Exchange confirmed!', 'Certificates issued to both parties.', '🏆');
}

;

const nav=(p)=> {
    if (p==='profile' && !user) {
        setModalOpen(true);
        return;
    }

    setPage(p);

    window.scrollTo({
        top:0, behavior:'smooth'
    });
}

;

const openLogin=()=> {
    if(user)nav('marketplace-page');
    else setModalOpen(true);
}

;

// ── STEP 4: Junior requests ────────────────────────────────────
const requestItem=(itemOrTitle)=> {
    if ( !user) {
        setModalOpen(true);
        return;
    }

    const title=typeof itemOrTitle==='string' ? itemOrTitle : itemOrTitle.title;
    const code='RC-'+Math.floor(100000 + Math.random() * 900000);
    pushActivity('🖱️ ' + user.name + ' requested ' + title + ' · just now');
    showToast('Request sent!', title + ' — collect code: ' + code, '🔑');
    setDetailItem(null);
}

;

const toggleSave=(id)=> {
    setSaved(prev=> {
            const isNowSaved= !prev.includes(id);
            showToast(isNowSaved?'♥ Saved to Wishlist':'Removed from Wishlist', isNowSaved?'Find it in My Profile → Wishlist':'', isNowSaved?'♥':'');
            return isNowSaved?[...prev, id]:prev.filter(x=>x !==id);
        });
}

;

const openDetail=(item)=>setDetailItem(item);

const sharedProps= {
    saved,
    onToggleSave: toggleSave, onOpenDetail:openDetail
}

;

return (<div style= {
            {
            minHeight:'100vh', background:'transparent', color:s.text
        }
    }

    > 
    <div className="aurora-bg"></div>
    <div className="aurora-glow"></div>
    
    <Nav user= {
        user
    }

    onLogin= {
        ()=>setModalOpen(true)
    }

    onNav= {
        nav
    }

    currentPage= {
        page
    }

    savedCount= {
        saved.length
    }

    /> {
        page==='home' && <HomePage onLogin= {
            openLogin
        }

        onNav= {
            nav
        }

        items= {
            liveItems
        }

        feed= {
            feed
        }

            {
            ...sharedProps
        }

        />
    }

        {
        page==='how-it-works' && <HowItWorksPage onNav= {
            nav
        }

        onLogin= {
            openLogin
        }

        />
    }

        {
        page==='marketplace-page' &&<MarketplacePage items= {
            liveItems.filter(i=>i.status==='Available')
        }

        onRequest= {
            requestItem
        }

        onNav= {
            nav
        }

            {
            ...sharedProps
        }

        />
    }

        {
        page==='donate-page' && <DonatePage onToast= {
            showToast
        }

        onNav= {
            nav
        }

        user= {
            user
        }

        onDonateSubmit= {
            handleDonateSubmit
        }

        />
    }

        {
        page==='profile' && <ProfilePage user= {
            user
        }

        items= {
            liveItems
        }

        onRequest= {
            requestItem
        }

        liveHistory= {
            liveHistory
        }

            {
            ...sharedProps
        }

        />
    }

        {
        page==='admin' && <AdminPage onToast= {
            showToast
        }

        onNav= {
            nav
        }

        liveItems= {
            liveItems
        }

        onApprove= {
            handleApprove
        }

        onReject= {
            handleReject
        }

        onConfirmExchange= {
            handleConfirmExchange
        }

        />
    }

        {
        page==='wishlist' && (<div style= {
                    {
                    paddingTop:'76px'
                }
            }

            > <section style= {
                    {
                    padding:'2rem 2rem 6rem', maxWidth:'1200px', margin:'0 auto'
                }
            }

            > <SectionTag>My Collection</SectionTag> <SectionTitle>Wishlist</SectionTitle> <p style= {
                    {
                    color:s.muted, marginBottom:'2rem', fontSize:'.95rem'
                }
            }

            >Items you've saved. Sign in to request any available item.</p>
 <WishlistPanel items= {
                liveItems
            }

            savedIds= {
                saved
            }

            onOpenDetail= {
                openDetail
            }

            onRequest= {
                requestItem
            }

            onToggleSave= {
                toggleSave
            }

            /> </section> </div>)
    }

    <LoginModal open= {
        modalOpen
    }

    onClose= {
        ()=>setModalOpen(false)
    }

    onLogin= {
        handleLogin
    }

    /> <ItemDetailModal item= {
        detailItem
    }

    onClose= {
        ()=>setDetailItem(null)
    }

    onRequest= {
        requestItem
    }

    user= {
        user
    }

    saved= {
        saved
    }

    onToggleSave= {
        toggleSave
    }

    /> <Toast toast= {
        toast
    }

    /> </div>);
}