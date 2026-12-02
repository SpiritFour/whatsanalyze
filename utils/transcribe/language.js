/** Whisper hears at 16 kHz. */
export const SAMPLE_RATE = 16000;

/**
 * The language Whisper thinks it hears: the language token with the highest
 * score after the start-of-transcript token. `languageIds` maps "<|de|>" to
 * that token's id, as in the model's generation config.
 */
/**
 * @param {ArrayLike<number>} logits
 * @param {Record<string, number>} languageIds
 * @returns {string | null}
 */
export function pickLanguage(logits, languageIds) {
  let best = null;
  let score = -Infinity;
  for (const [token, id] of Object.entries(languageIds)) {
    const value = Number(logits[id]);
    if (value > score) {
      score = value;
      best = token;
    }
  }
  const code = best?.match(/^<\|(.+)\|>$/)?.[1];
  return code ?? null;
}

/**
 * Mono, by averaging the channels.
 * @param {Float32Array[]} channels
 */
export function downmix(channels) {
  if (channels.length === 1) return channels[0];
  const length = Math.min(...channels.map((channel) => channel.length));
  const mono = new Float32Array(length);
  for (const channel of channels) {
    for (let i = 0; i < length; i++) mono[i] += channel[i] / channels.length;
  }
  return mono;
}

/**
 * Linear resampling, for a browser that would not decode at 16 kHz.
 * @param {Float32Array} samples
 * @param {number} from
 * @param {number} [to]
 */
export function resample(samples, from, to = SAMPLE_RATE) {
  if (from === to) return samples;
  const ratio = from / to;
  const length = Math.floor(samples.length / ratio);
  const out = new Float32Array(length);
  for (let i = 0; i < length; i++) {
    const at = i * ratio;
    const left = Math.floor(at);
    const right = Math.min(left + 1, samples.length - 1);
    const weight = at - left;
    out[i] = samples[left] * (1 - weight) + samples[right] * weight;
  }
  return out;
}

/**
 * About how long the rest will take: the seconds of audio still to go at
 * the pace so far (seconds of work per second of audio). Null until there
 * is a pace to go by.
 */
export function remainingSeconds(workSeconds, audioDone, audioLeft) {
  if (audioDone <= 0 || workSeconds <= 0) return null;
  return Math.round((workSeconds / audioDone) * audioLeft);
}
