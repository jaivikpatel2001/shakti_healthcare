/** The snip of steel, then a glass touched with a rod. Made on the spot, so there is no file to load. */
export function ring(sound: AudioContext) {
  const now = sound.currentTime;
  const tone = (frequency: number, wait: number, loud: number, length: number, type: OscillatorType = "sine") => {
    const source = new OscillatorNode(sound, { frequency, type });
    const gain = new GainNode(sound, { gain: 0 });
    gain.gain.setValueAtTime(loud, now + wait);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + wait + length);
    source.connect(gain).connect(sound.destination);
    source.start(now + wait);
    source.stop(now + wait + length);
  };
  for (const pitch of [3100, 4730, 7210]) tone(pitch, 0, 0.035, 0.09, "square");
  // The overtones of a wine glass are not whole multiples, which is what makes it sound like glass.
  for (const [ratio, loud] of [[1, 0.13], [2.32, 0.07], [4.25, 0.035]]) tone(880 * ratio, 0.22, loud, 3.2 / ratio);
}
