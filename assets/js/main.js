(function () {
  "use strict";

  const config = window.SURPRISE_CONFIG;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches || config.motion.reducedMotion;
  const elements = {
    terminalLines: document.getElementById("terminal-lines"),
    progressFill: document.getElementById("progress-fill"),
    progressValue: document.getElementById("progress-value"),
    progressCaption: document.getElementById("progress-caption"),
    progressBar: document.querySelector(".progress-track"),
    welcomeDate: document.getElementById("welcome-date"),
    welcomeTitle: document.getElementById("welcome-title"),
    welcomeLines: [
      document.getElementById("welcome-line-one"),
      document.getElementById("welcome-line-two"),
      document.getElementById("welcome-line-three")
    ],
    beginLabel: document.getElementById("begin-label"),
    questionTitle: document.getElementById("question-title"),
    answerList: document.getElementById("answer-list"),
    responsePanel: document.getElementById("response-panel"),
    responseCopy: document.getElementById("response-copy"),
    continueLabel: document.getElementById("continue-label"),
    typedLine: document.getElementById("typed-line"),
    birthdayLine: document.getElementById("birthday-line"),
    portraitFallback: document.getElementById("portrait-fallback"),
    replayButton: document.getElementById("replay-button"),
    replayLabel: document.getElementById("replay-label"),
    portraitContinue: document.getElementById("portrait-continue-button"),
    portraitContinueLabel: document.getElementById("portrait-continue-label"),
    wishButton: document.getElementById("wish-button"),
    wishCountdown: document.getElementById("wish-countdown"),
    reactionTitle: document.getElementById("reaction-title"),
    reactionList: document.getElementById("reaction-list"),
    reactionPanel: document.getElementById("reaction-panel"),
    reactionCopy: document.getElementById("reaction-copy"),
    reactionContinueLabel: document.getElementById("reaction-continue-label"),
    celebrationDate: document.getElementById("celebration-date"),
    celebrationMessage: document.getElementById("celebration-message"),
    celebrationContinueLabel: document.getElementById("celebration-continue-label"),
    openLetterButton: document.getElementById("open-letter-button"),
    letterReveal: document.getElementById("letter-reveal"),
    letterBody: document.getElementById("letter-body"),
    letterSignoff: document.getElementById("letter-signoff"),
    letterContinueLabel: document.getElementById("letter-continue-label"),
    replayExperienceLabel: document.getElementById("replay-experience-label")
  };

  let currentStage = document.getElementById("stage-loading");
  let transitionLocked = false;
  let loadingTimeouts = [];
  let typingTimeouts = [];
  let loadingStartedAt = 0;
  let loadingInterval = 0;

  function clearTimers(timers) {
    timers.forEach(window.clearTimeout);
    timers.length = 0;
  }

  function initializeCopy() {
    elements.welcomeDate.textContent = config.birthday.display;
    elements.welcomeTitle.textContent = config.welcome.titlePrefix + config.recipient + config.welcome.titleSuffix;
    elements.welcomeLines.forEach(function (line, index) {
      line.textContent = config.welcome.lines[index];
    });
    elements.beginLabel.textContent = config.welcome.button;
    elements.questionTitle.textContent = config.question.prompt;
    elements.continueLabel.textContent = config.question.continue;
    elements.replayLabel.textContent = config.portrait.replay;
    elements.portraitContinueLabel.textContent = config.portrait.continue;
    document.getElementById("wish-button-label").textContent = config.cake.wishButton;
    elements.celebrationDate.textContent = config.celebration.date;
    elements.celebrationMessage.textContent = config.celebration.message;
    elements.celebrationContinueLabel.textContent = config.celebration.continue;
    elements.reactionTitle.textContent = config.reaction.prompt;
    elements.reactionContinueLabel.textContent = config.reaction.continue;
    document.getElementById("open-letter-label").textContent = config.letter.openButton;
    elements.letterBody.textContent = config.letter.body;
    elements.letterSignoff.textContent = config.letter.signoff;
    elements.letterContinueLabel.textContent = config.letter.continue;
    elements.replayExperienceLabel.textContent = config.ending.replay;
    document.querySelector(".welcome-coordinate span:last-child").textContent = config.birthday.numeric;

    function appendOptions(target, options, onSelect) {
      options.forEach(function (option, index) {
        const button = document.createElement("button");
        const number = document.createElement("span");
        const label = document.createElement("span");
        button.className = "answer-option";
        button.type = "button";
        button.setAttribute("aria-pressed", "false");
        number.className = "answer-number";
        number.textContent = String(index + 1).padStart(2, "0");
        label.className = "answer-copy";
        label.textContent = option.label;
        button.append(number, label);
        button.addEventListener("click", function () {
          onSelect(index, button);
        });
        target.appendChild(button);
      });
    }

    appendOptions(elements.answerList, config.question.options, selectAnswer);
    appendOptions(elements.reactionList, config.reaction.options, selectReaction);
  }

  function resetChoice(target, panel) {
    target.querySelectorAll(".answer-option").forEach(function (button) {
      button.setAttribute("aria-pressed", "false");
    });
    panel.hidden = true;
  }

  function setProgress(value, caption) {
    const boundedValue = Math.max(0, Math.min(100, Math.round(value)));
    elements.progressFill.style.width = boundedValue + "%";
    elements.progressValue.textContent = String(boundedValue).padStart(2, "0") + "%";
    elements.progressCaption.textContent = caption;
    elements.progressBar.setAttribute("aria-valuenow", String(boundedValue));
  }

  function startLoading() {
    const lines = config.loading.messages;
    clearTimers(loadingTimeouts);
    window.clearInterval(loadingInterval);
    setProgress(0, "INITIALIZING");
    const totalDuration = reduceMotion
      ? config.loading.reducedMotionDuration
      : (lines.length - 1) * config.loading.stepDuration + 780;
    const stepDuration = reduceMotion ? totalDuration / lines.length : config.loading.stepDuration;
    loadingStartedAt = performance.now();
    lines.forEach(function (message, index) {
      const item = document.createElement("li");
      item.textContent = message;
      elements.terminalLines.appendChild(item);
      loadingTimeouts.push(window.setTimeout(function () {
        item.classList.add("is-visible");
        setProgress(((index + 1) / lines.length) * 100, config.loading.captions[Math.min(3, Math.floor(index / 2))]);
      }, index * stepDuration + 90));
    });

    loadingTimeouts.push(window.setTimeout(function () {
      navigateTo("stage-welcome");
    }, totalDuration));

    if (!reduceMotion) {
      loadingInterval = window.setInterval(function () {
        const elapsed = performance.now() - loadingStartedAt;
        const estimatedProgress = Math.min(91, elapsed / totalDuration * 88);
        const currentValue = Number(elements.progressBar.getAttribute("aria-valuenow"));
        if (estimatedProgress > currentValue) {
          elements.progressFill.style.width = estimatedProgress + "%";
          elements.progressValue.textContent = String(Math.floor(estimatedProgress)).padStart(2, "0") + "%";
        }
      }, 100);
    }
  }

  function navigateTo(stageId) {
    if (transitionLocked) return;
    const nextStage = document.getElementById(stageId);
    if (!nextStage || nextStage === currentStage) return;
    transitionLocked = true;
    window.clearInterval(loadingInterval);
    clearTimers(loadingTimeouts);

    const previousStage = currentStage;
    window.BirthdayCelebration.leave(previousStage.id);
    previousStage.classList.remove("is-active");
    previousStage.classList.add("is-leaving");
    previousStage.setAttribute("aria-hidden", "true");
    nextStage.hidden = false;
    nextStage.setAttribute("aria-hidden", "false");
    currentStage = nextStage;

    window.requestAnimationFrame(function () {
      nextStage.classList.add("is-active");
      if (stageId === "stage-portrait") startPortrait();
      if (stageId === "stage-cake") {
        elements.wishButton.disabled = false;
        elements.wishCountdown.textContent = "";
      }
      if (stageId === "stage-celebration" || stageId === "stage-ending") {
        window.BirthdayCelebration.enter(stageId);
      }
    });

    const transitionDuration = reduceMotion ? 20 : config.motion.stageTransition;
    window.setTimeout(function () {
      previousStage.classList.remove("is-leaving");
      previousStage.hidden = true;
      transitionLocked = false;
      if (stageId === "stage-question" || stageId === "stage-reaction") {
        const firstOption = nextStage.querySelector(".answer-option");
        if (firstOption) firstOption.focus({ preventScroll: true });
      }
    }, transitionDuration);

    if (stageId === "stage-welcome") {
      setProgress(100, "READY");
    }
  }

  function selectAnswer(index, selectedButton) {
    elements.answerList.querySelectorAll(".answer-option").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    });
    elements.responseCopy.textContent = config.question.options[index].response;
    elements.responsePanel.hidden = false;
    document.getElementById("continue-button").focus({ preventScroll: true });
  }

  function selectReaction(index, selectedButton) {
    elements.reactionList.querySelectorAll(".answer-option").forEach(function (button) {
      button.setAttribute("aria-pressed", String(button === selectedButton));
    });
    elements.reactionCopy.textContent = config.reaction.options[index].response;
    elements.reactionPanel.className = "response-panel reaction-response response-tone-" + index;
    elements.reactionPanel.hidden = false;
    document.getElementById("reaction-continue").focus({ preventScroll: true });
  }

  function clearTyping() {
    clearTimers(typingTimeouts);
    elements.typedLine.textContent = "";
    elements.birthdayLine.textContent = "";
  }

  function typeText(target, text, delay, onComplete) {
    const characters = Array.from(text);
    let index = 0;

    function typeNext() {
      target.textContent += characters[index];
      index += 1;
      if (index < characters.length) {
        typingTimeouts.push(window.setTimeout(typeNext, delay));
      } else if (onComplete) {
        onComplete();
      }
    }

    if (!characters.length) {
      if (onComplete) onComplete();
      return;
    }
    if (reduceMotion) {
      target.textContent = text;
      if (onComplete) onComplete();
      return;
    }
    typeNext();
  }

  function revealBirthdayCopy() {
    typeText(elements.typedLine, config.portrait.message, config.motion.typingCharacterDelay, function () {
      typingTimeouts.push(window.setTimeout(function () {
        elements.birthdayLine.textContent = config.portrait.birthdayMessage;
        elements.birthdayLine.classList.remove("birthday-pop");
        void elements.birthdayLine.offsetWidth;
        elements.birthdayLine.classList.add("birthday-pop");
      }, reduceMotion ? 0 : config.motion.birthdayMessageDelay));
    });
  }

  function startPortrait() {
    clearTyping();
    elements.portraitFallback.hidden = true;
    elements.portraitContinue.hidden = true;
    elements.portraitContinue.classList.remove("is-revealed");
    window.BinaryPortrait.start({
      onComplete: function () {
        revealPortraitContinue();
        revealBirthdayCopy();
      },
      onError: function () {
        elements.portraitFallback.textContent = config.portrait.fallback;
        elements.portraitFallback.hidden = false;
        revealPortraitContinue();
        revealBirthdayCopy();
      }
    });
  }

  function revealPortraitContinue() {
    elements.portraitContinue.hidden = false;
    elements.portraitContinue.classList.remove("is-revealed");
    void elements.portraitContinue.offsetWidth;
    elements.portraitContinue.classList.add("is-revealed");
  }

  document.getElementById("begin-button").addEventListener("click", function () {
    navigateTo("stage-question");
  });
  document.getElementById("continue-button").addEventListener("click", function () {
    navigateTo("stage-portrait");
  });
  elements.replayButton.addEventListener("click", startPortrait);
  elements.portraitContinue.addEventListener("click", function () {
    navigateTo("stage-cake");
  });
  elements.wishButton.addEventListener("click", function () {
    elements.wishButton.disabled = true;
    window.BirthdayCelebration.startWishCountdown(function () {
      navigateTo("stage-celebration");
    });
  });
  document.getElementById("celebration-continue").addEventListener("click", function () {
    navigateTo("stage-reaction");
  });
  document.getElementById("reaction-continue").addEventListener("click", function () {
    navigateTo("stage-letter");
  });
  elements.openLetterButton.addEventListener("click", function () {
    document.getElementById("envelope-scene").classList.add("is-open");
    elements.openLetterButton.hidden = true;
    elements.letterReveal.hidden = false;
    document.getElementById("letter-continue").focus({ preventScroll: true });
  });
  document.getElementById("letter-continue").addEventListener("click", function () {
    navigateTo("stage-ending");
  });
  document.getElementById("replay-experience").addEventListener("click", function () {
    clearTimers(typingTimeouts);
    clearTimers(loadingTimeouts);
    window.clearInterval(loadingInterval);
    window.BirthdayCelebration.reset();
    clearTyping();
    elements.terminalLines.replaceChildren();
    elements.responsePanel.hidden = true;
    elements.reactionPanel.hidden = true;
    elements.letterReveal.hidden = true;
    elements.openLetterButton.hidden = false;
    document.getElementById("envelope-scene").classList.remove("is-open");
    resetChoice(elements.answerList, elements.responsePanel);
    resetChoice(elements.reactionList, elements.reactionPanel);
    navigateTo("stage-loading");
    startLoading();
  });

  initializeCopy();
  startLoading();
}());
