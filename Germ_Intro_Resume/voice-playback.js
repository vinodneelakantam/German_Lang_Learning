(function () {
  function createVoicePlaybackController(options) {
    const statusEl = options.statusEl;
    const speedRangeEl = options.speedRangeEl;
    const speedValueEl = options.speedValueEl;
    const pauseSelectEl = options.pauseSelectEl;

    const state = {
      cancelled: false,
      timerId: null,
      availableVoices: [],
      isPaused: false,
      sequence: null,
      currentUtterance: null
    };

    function hasSpeechSupport() {
      return typeof window !== "undefined" && "speechSynthesis" in window && typeof window.SpeechSynthesisUtterance === "function";
    }

    function setStatus(text) {
      if (statusEl) {
        statusEl.textContent = text;
      }
    }

    function refreshVoices() {
      if (!hasSpeechSupport()) {
        state.availableVoices = [];
        return state.availableVoices;
      }

      state.availableVoices = window.speechSynthesis.getVoices() || [];
      return state.availableVoices;
    }

    function voiceScore(voice, languageKey) {
      const targetPrefix = languageKey === "de" ? "de" : "en";
      const lang = (voice.lang || "").toLowerCase();
      const name = (voice.name || "").toLowerCase();
      let score = 0;

      if (lang.startsWith(targetPrefix + "-")) {
        score += 100;
      } else if (lang.startsWith(targetPrefix)) {
        score += 80;
      }

      if (languageKey === "de") {
        if (lang.startsWith("de-de")) {
          score += 20;
        }
        if (/google deutsch|microsoft katja|microsoft conrad|deutsch|german/.test(name)) {
          score += 10;
        }
      } else if (lang.startsWith("en-us")) {
        score += 10;
      }

      if (voice.localService) {
        score += 2;
      }

      return score;
    }

    function pickPreferredVoice(languageKey) {
      const voices = refreshVoices();
      const targetPrefix = languageKey === "de" ? "de" : "en";
      const candidates = voices.filter(function (voice) {
        return (voice.lang || "").toLowerCase().startsWith(targetPrefix);
      });

      if (!candidates.length) {
        return null;
      }

      candidates.sort(function (a, b) {
        return voiceScore(b, languageKey) - voiceScore(a, languageKey);
      });

      return candidates[0] || null;
    }

    function normalizeGermanSpeechText(text) {
      return text
        .replace(/Ae/g, "\u00c4")
        .replace(/Oe/g, "\u00d6")
        .replace(/Ue/g, "\u00dc")
        .replace(/ae/g, "\u00e4")
        .replace(/oe/g, "\u00f6")
        .replace(/ue/g, "\u00fc");
    }

    function getSpeechRate() {
      if (!speedRangeEl) {
        return 0.95;
      }

      const parsed = Number.parseFloat(speedRangeEl.value);
      return Number.isFinite(parsed) ? parsed : 0.95;
    }

    function getPauseBaseMs() {
      const parsed = parseInt(pauseSelectEl ? pauseSelectEl.value : "680", 10);
      return Number.isFinite(parsed) ? parsed : 680;
    }

    function clearPendingPauseTimer() {
      if (state.timerId !== null) {
        window.clearTimeout(state.timerId);
        state.timerId = null;
      }
    }

    function clearCurrentUtterance() {
      state.currentUtterance = null;
    }

    function computeHumanPauseMs(line) {
      const base = getPauseBaseMs();
      const words = line.trim().split(/\s+/).filter(Boolean).length;
      const punctuationBreaks = (line.match(/[,:;.!?]/g) || []).length;
      const jitter = Math.floor(Math.random() * 120);
      return Math.min(2400, base + words * 18 + punctuationBreaks * 130 + jitter);
    }

    function stop(silent) {
      if (!hasSpeechSupport()) {
        setStatus("Voice playback is not supported in this browser.");
        return;
      }

      state.cancelled = true;
      state.isPaused = false;
      state.sequence = null;
      clearCurrentUtterance();
      clearPendingPauseTimer();
      window.speechSynthesis.cancel();

      if (!silent) {
        setStatus("Playback stopped.");
      }
    }

    function speakSequence(lines, languageKey, optionsArg) {
      const options = optionsArg || {};

      if (!hasSpeechSupport()) {
        setStatus("Voice playback is not supported in this browser.");
        return;
      }

      stop(true);
      state.cancelled = false;
      state.isPaused = false;

      const queue = lines.filter(function (line) {
        return line && line.trim().length > 0;
      });

      if (!queue.length) {
        setStatus("Nothing to play for the selected tense.");
        return;
      }

      const selectedVoice = pickPreferredVoice(languageKey);
      if (languageKey === "de" && !selectedVoice) {
        setStatus("No dedicated German voice found. Using the browser default voice for German playback.");
      }

      state.sequence = {
        queue: queue,
        languageKey: languageKey,
        options: options,
        index: 0
      };

      function speakNext() {
        const sequence = state.sequence;

        if (!sequence || state.cancelled || state.isPaused || sequence.index >= sequence.queue.length) {
          return;
        }

        const rawLine = sequence.queue[sequence.index];
        const line = sequence.languageKey === "de" ? normalizeGermanSpeechText(rawLine) : rawLine;
        const utterance = new window.SpeechSynthesisUtterance(line);

        state.currentUtterance = utterance;

        utterance.lang = sequence.languageKey === "de" ? "de-DE" : "en-US";
        utterance.rate = getSpeechRate();
        if (selectedVoice) {
          utterance.voice = selectedVoice;
        }

        utterance.onstart = function () {
          if (typeof sequence.options.onItemStart === "function") {
            sequence.options.onItemStart(sequence.index, rawLine);
          }
          setStatus("Playing " + (sequence.index + 1) + " of " + sequence.queue.length + " at " + utterance.rate.toFixed(2) + "x...");
        };

        utterance.onend = function () {
          clearCurrentUtterance();

          if (state.cancelled) {
            return;
          }

          sequence.index += 1;
          if (sequence.index >= sequence.queue.length) {
            state.sequence = null;
            setStatus("Playback complete.");
            return;
          }

          if (state.isPaused) {
            return;
          }

          const pauseMs = computeHumanPauseMs(line);
          setStatus("Natural pause " + (pauseMs / 1000).toFixed(1) + "s before next tense...");
          state.timerId = window.setTimeout(function () {
            state.timerId = null;
            speakNext();
          }, pauseMs);
        };

        utterance.onerror = function () {
          setStatus("Voice playback failed. Please try again.");
        };

        window.speechSynthesis.speak(utterance);
      }

      speakNext();
    }

    function pause() {
      if (!hasSpeechSupport()) {
        setStatus("Voice playback is not supported in this browser.");
        return;
      }

      if (state.cancelled || state.isPaused) {
        return;
      }

      state.isPaused = true;
      clearPendingPauseTimer();
      window.speechSynthesis.pause();
      setStatus("Playback paused.");
    }

    function resume() {
      if (!hasSpeechSupport()) {
        setStatus("Voice playback is not supported in this browser.");
        return;
      }

      if (state.cancelled || !state.isPaused) {
        return;
      }

      state.isPaused = false;
      window.speechSynthesis.resume();

      if (state.sequence && !state.currentUtterance && !state.timerId) {
        const sequence = state.sequence;
        if (sequence.index < sequence.queue.length) {
          speakSequence(sequence.queue.slice(sequence.index), sequence.languageKey, sequence.options);
          return;
        }
      }

      setStatus("Playback resumed.");
    }

    function updateSpeedLabel() {
      if (speedRangeEl && speedValueEl) {
        speedValueEl.textContent = getSpeechRate().toFixed(2) + "x";
      }
    }

    function setup() {
      if (hasSpeechSupport()) {
        refreshVoices();
        window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
      }
      updateSpeedLabel();
    }

    setup();

    return {
      hasSpeechSupport: hasSpeechSupport,
      getSpeechRate: getSpeechRate,
      getPauseBaseMs: getPauseBaseMs,
      pickPreferredVoice: pickPreferredVoice,
      pause: pause,
      speakSequence: speakSequence,
      resume: resume,
      stop: stop,
      updateSpeedLabel: updateSpeedLabel,
      isPaused: function () {
        return state.isPaused;
      }
    };
  }

  window.createVoicePlaybackController = createVoicePlaybackController;
})();
