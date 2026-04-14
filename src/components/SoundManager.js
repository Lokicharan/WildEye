const SoundManager = (() => {
  let enabled = true;
  let audioCtx = null;

  const getAudioCtx = () => {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  };

  const beep = (frequency = 1000, duration = 0.12) => {
    if (!enabled) return;
    try {
      const ctx = getAudioCtx();
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      oscillator.type = 'square';
      oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

      gainNode.gain.setValueAtTime(0.35, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

      oscillator.start(ctx.currentTime);
      oscillator.stop(ctx.currentTime + duration);
    } catch (err) {
      console.warn('SoundManager beep error:', err);
    }
  };

  const setEnabled = (value) => { enabled = !!value; };
  const isEnabled = () => enabled;

  return { beep, setEnabled, isEnabled };
})();

export default SoundManager;