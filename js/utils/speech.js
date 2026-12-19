// Japanese Web Speech API helper with normal / slow speed support

let cachedJaVoice = null;

function pickJapaneseVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;
  // Prefer high-quality Japanese voices
  return (
    voices.find((v) => v.lang === 'ja-JP' && /Kyoko|O-Ren|Google|Microsoft/i.test(v.name)) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('ja')) ||
    null
  );
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    cachedJaVoice = pickJapaneseVoice();
  };
}

export function speakJapanese(text, { slow = false } = {}) {
  if (!text) return false;
  if (!('speechSynthesis' in window)) {
    return false;
  }

  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'ja-JP';
    utter.rate = slow ? 0.62 : 0.94;
    utter.pitch = 1.0;

    if (!cachedJaVoice) {
      cachedJaVoice = pickJapaneseVoice();
    }
    if (cachedJaVoice) {
      utter.voice = cachedJaVoice;
    }

    window.speechSynthesis.speak(utter);
    return true;
  } catch {
    return false;
  }
}
