 // DOM references
    const textEl = document.getElementById('text');
    const speedRange = document.getElementById('speedRange');
    const speedNumber = document.getElementById('speedNumber');
    const pauseBtn = document.getElementById('pauseBtn');

    // The text to type
    const text = 'I love programming';
    let idx = 1;

    // control flags
    let paused = false;
    let timeoutId = null;

    // baseDelay determines the slowest delay (when speed=1)
    // We'll map speed 1..10 to delays roughly 200ms .. 20ms (higher speed => shorter delay)
    const baseDelay = 200;

    function getDelayFromSpeed(speedValue) {
      // safety: clamp
      const s = Math.max(1, Math.min(10, Number(speedValue) || 5));
      // compute delay and ensure it's at least 10ms
      return Math.max(10, Math.round(baseDelay / s));
    }

    function writeText() {
      // show substring
      textEl.innerText = text.slice(0, idx);

      idx++;

      if (idx > text.length) {
        // when finished, pause briefly then restart from 1
        idx = 1;
        // small pause between loops
        const loopPause = 700;
        timeoutId = setTimeout(() => {
          if (!paused) writeText();
        }, loopPause);
        return;
      }

      // schedule next character using current speed input
      const delay = getDelayFromSpeed(speedRange.value);
      timeoutId = setTimeout(() => {
        if (!paused) writeText();
      }, delay);
    }

    // start
    writeText();

    // sync range and number inputs both ways
    function syncSpeedInputs(source) {
      if (source === 'range') speedNumber.value = speedRange.value;
      else speedRange.value = speedNumber.value;
    }

    speedRange.addEventListener('input', () => {
      syncSpeedInputs('range');
      // no need to clear timeout — new delay will be used on next scheduled tick
    });

    speedNumber.addEventListener('input', () => {
      // clamp value
      let v = Number(speedNumber.value) || 1;
      if (v < 1) v = 1;
      if (v > 10) v = 10;
      speedNumber.value = v;
      syncSpeedInputs('number');
    });

    // Pause / Resume button
    pauseBtn.addEventListener('click', () => {
      paused = !paused;
      pauseBtn.textContent = paused ? 'Resume' : 'Pause';
      if (!paused) {
        // resume typing immediately
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
        writeText();
      } else {
        // pause: clear any pending timeout
        if (timeoutId) {
          clearTimeout(timeoutId);
          timeoutId = null;
        }
      }
    });

    // Accessibility: allow arrow keys on number input to adjust speed
    speedNumber.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowUp') { speedNumber.stepUp(); speedNumber.dispatchEvent(new Event('input')); }
      if (e.key === 'ArrowDown') { speedNumber.stepDown(); speedNumber.dispatchEvent(new Event('input')); }
    });