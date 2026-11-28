(function () {
  "use strict";

  const config = window.SURPRISE_CONFIG;
  const canvas = document.getElementById("celebration-canvas");
  const context = canvas.getContext("2d", { alpha: true });
  const soundToggle = document.getElementById("sound-toggle");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches || config.motion.reducedMotion;
  const particles = [];
  let width = 0;
  let height = 0;
  let pixelRatio = 1;
  let frameId = 0;
  let activeStage = "";
  let countdownTimers = [];
  let lastBurst = 0;
  let lastConfetti = 0;
  let muted = true;
  let audioContext = null;

  function resize() {
    pixelRatio = Math.min(window.devicePixelRatio || 1, config.portrait.maxDevicePixelRatio);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    if (activeStage) draw(0);
  }

  function addBurst(x, y, amount) {
    for (let index = 0; index < amount; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.7 + Math.random() * 3.2;
      particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.65 + Math.random() * 0.7,
        alpha: 0.75 + Math.random() * 0.25,
        size: 1 + Math.random() * 2.2,
        color: Math.random() > 0.22 ? "#f0d98a" : "#d4af37",
        confetti: false
      });
    }
  }

  function addConfetti() {
    particles.push({
      x: Math.random() * width,
      y: -8,
      vx: (Math.random() - 0.5) * 0.7,
      vy: 0.8 + Math.random() * 1.6,
      life: 2.8 + Math.random() * 1.4,
      alpha: 0.75,
      size: 2 + Math.random() * 3,
      color: Math.random() > 0.45 ? "#d4af37" : "#829c36",
      confetti: true
    });
  }

  function draw(time) {
    context.clearRect(0, 0, width, height);
    if (activeStage === "stage-celebration") {
      if (!reducedMotion && time - lastBurst > 1350) {
        addBurst(width * (0.18 + Math.random() * 0.64), height * (0.16 + Math.random() * 0.3), 34);
        lastBurst = time;
      }
      if (!reducedMotion && time - lastConfetti > 105) {
        if (particles.length < config.motion.celebrationParticleCount) addConfetti();
        lastConfetti = time;
      }
    }

    for (let index = particles.length - 1; index >= 0; index -= 1) {
      const particle = particles[index];
      if (!reducedMotion) {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.confetti) particle.vy += 0.012;
        else particle.vy += 0.018;
        particle.life -= 0.009;
      }
      if (particle.life <= 0 || particle.y > height + 20) {
        particles.splice(index, 1);
        continue;
      }
      context.globalAlpha = particle.alpha * Math.min(1, particle.life);
      context.fillStyle = particle.color;
      if (particle.confetti) {
        context.save();
        context.translate(particle.x, particle.y);
        context.rotate(particle.x * 0.03);
        context.fillRect(-particle.size / 2, -particle.size, particle.size, particle.size * 2);
        context.restore();
      } else {
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fill();
      }
    }
    context.globalAlpha = 1;

    if (activeStage === "stage-ending" || activeStage === "stage-celebration") {
      for (let index = 0; index < 38; index += 1) {
        const x = (index * 97.31) % width;
        const y = (index * 53.73) % height;
        const alpha = 0.18 + (Math.sin(time * 0.001 + index) + 1) * 0.16;
        context.globalAlpha = reducedMotion ? 0.3 : alpha;
        context.fillStyle = index % 4 === 0 ? "#f0d98a" : "#fff3d6";
        context.beginPath();
        if (index % 5 === 0) {
          context.moveTo(x, y - 3.2);
          context.lineTo(x + 1, y - 1);
          context.lineTo(x + 3.2, y);
          context.lineTo(x + 1, y + 1);
          context.lineTo(x, y + 3.2);
          context.lineTo(x - 1, y + 1);
          context.lineTo(x - 3.2, y);
          context.lineTo(x - 1, y - 1);
          context.closePath();
        } else {
          context.arc(x, y, 0.9, 0, Math.PI * 2);
        }
        context.fill();
      }
      context.globalAlpha = 1;
    }

    if (activeStage && !reducedMotion) {
      frameId = window.requestAnimationFrame(draw);
    }
  }

  function stopAnimation() {
    if (frameId) window.cancelAnimationFrame(frameId);
    frameId = 0;
    context.clearRect(0, 0, width, height);
    particles.length = 0;
  }

  function clearCountdown() {
    countdownTimers.forEach(window.clearTimeout);
    countdownTimers = [];
  }

  function playChime() {
    if (muted || !audioContext) return;
    const now = audioContext.currentTime;
    [523.25, 659.25, 783.99].forEach(function (frequency, index) {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now + index * 0.16);
      gain.gain.exponentialRampToValueAtTime(0.08, now + index * 0.16 + 0.035);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.16 + 0.48);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + index * 0.16);
      oscillator.stop(now + index * 0.16 + 0.5);
    });
  }

  function toggleSound() {
    if (muted && !audioContext) {
      const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextConstructor) {
        soundToggle.textContent = "Sound unavailable";
        soundToggle.setAttribute("aria-pressed", "false");
        return;
      }
      audioContext = new AudioContextConstructor();
    }
    muted = !muted;
    if (!muted && audioContext && audioContext.state === "suspended") {
      audioContext.resume().catch(function () {
        muted = true;
        soundToggle.textContent = "Sound unavailable";
        soundToggle.setAttribute("aria-pressed", "false");
      });
    }
    soundToggle.textContent = muted ? "Sound: Off" : "Sound: On";
    soundToggle.setAttribute("aria-pressed", String(!muted));
    if (!muted && activeStage === "stage-celebration") playChime();
  }

  function enter(stageId) {
    activeStage = stageId;
    particles.length = 0;
    if (stageId === "stage-celebration") {
      lastBurst = 0;
      lastConfetti = 0;
      if (reducedMotion) addBurst(width * 0.5, height * 0.34, 24);
      playChime();
    }
    if (stageId === "stage-ending") {
      document.querySelector(".ending-stage").classList.add("is-settled");
    }
    if (reducedMotion) {
      draw(performance.now());
    } else {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = window.requestAnimationFrame(draw);
    }
  }

  function leave(stageId) {
    if (activeStage) {
      activeStage = "";
      stopAnimation();
    }
    if (stageId === "stage-cake") clearCountdown();
  }

  function startWishCountdown(onComplete) {
    clearCountdown();
    const countdown = document.getElementById("wish-countdown");
    const candles = document.querySelectorAll(".candle");
    candles.forEach(function (candle) {
      candle.classList.remove("is-out", "is-smoking");
    });
    config.cake.countdown.forEach(function (number, index) {
      countdownTimers.push(window.setTimeout(function () {
        countdown.textContent = number;
      }, index * config.cake.countdownInterval));
    });

    const countdownEnd = config.cake.countdown.length * config.cake.countdownInterval;
    countdownTimers.push(window.setTimeout(function () {
      countdown.textContent = "ইচ্ছেটা পূরণ হোক…";
      candles.forEach(function (candle, index) {
        countdownTimers.push(window.setTimeout(function () {
          candle.classList.add("is-out", "is-smoking");
        }, index * 360));
      });
    }, countdownEnd));
    countdownTimers.push(window.setTimeout(function () {
      countdown.textContent = "";
      if (typeof onComplete === "function") onComplete();
    }, countdownEnd + (candles.length - 1) * 360 + config.cake.smokeDelay));
  }

  soundToggle.addEventListener("click", toggleSound);
  window.addEventListener("resize", resize, { passive: true });
  resize();

  window.BirthdayCelebration = {
    enter: enter,
    leave: leave,
    reset: function () {
      clearCountdown();
      activeStage = "";
      stopAnimation();
      document.querySelectorAll(".candle").forEach(function (candle) {
        candle.classList.remove("is-out", "is-smoking");
      });
      document.querySelector(".ending-stage").classList.remove("is-settled");
      muted = true;
      soundToggle.textContent = "Sound: Off";
      soundToggle.setAttribute("aria-pressed", "false");
    },
    startWishCountdown: startWishCountdown
  };
}());
