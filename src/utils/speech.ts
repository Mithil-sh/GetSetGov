// Utility for text-to-speech and speech-to-text handling

export interface VoiceOption {
  name: string;
  lang: string;
  voiceURI: string;
  default?: boolean;
}

// Strip markdown characters so speech synthesis sounds natural
export function cleanTextForSpeech(markdown: string): string {
  if (!markdown) return "";
  return markdown
    .replace(/#{1,6}\s?/g, "") // headers
    .replace(/\*\*(.*?)\*\*/g, "$1") // bold
    .replace(/\*(.*?)\*/g, "$1") // italic
    .replace(/\[(.*?)\]\(.*?\)/g, "$1") // markdown links
    .replace(/`{1,3}(.*?)`{1,3}/g, "$1") // inline code
    .replace(/>\s?/g, "") // blockquotes
    .replace(/- \[( |x)\]/g, "") // checkboxes
    .replace(/[-*+]\s/g, "") // list bullets
    .replace(/\n{2,}/g, ". ") // line breaks into pauses
    .replace(/\n/g, " ")
    .trim();
}

class SpeechManager {
  private currentUtterance: SpeechSynthesisUtterance | null = null;
  private audioContext: AudioContext | null = null;
  private currentAudioSource: AudioBufferSourceNode | null = null;

  public isAvailable(): boolean {
    return typeof window !== "undefined" && "speechSynthesis" in window;
  }

  public getAvailableVoices(): VoiceOption[] {
    if (!this.isAvailable()) return [];
    const voices = window.speechSynthesis.getVoices();
    return voices.map((v) => ({
      name: v.name,
      lang: v.lang,
      voiceURI: v.voiceURI,
      default: v.default,
    }));
  }

  public stopSpeaking(): void {
    if (this.isAvailable()) {
      window.speechSynthesis.cancel();
      this.currentUtterance = null;
    }
    if (this.currentAudioSource) {
      try {
        this.currentAudioSource.stop();
      } catch {
        // ignore if already stopped
      }
      this.currentAudioSource = null;
    }
  }

  public speakText(
    text: string,
    options: {
      rate?: number;
      pitch?: number;
      voiceURI?: string;
      onStart?: () => void;
      onEnd?: () => void;
      onError?: (err: any) => void;
    } = {}
  ): void {
    if (!this.isAvailable()) {
      options.onError?.(new Error("Speech synthesis is not supported on this browser."));
      return;
    }

    this.stopSpeaking();

    const cleaned = cleanTextForSpeech(text);
    if (!cleaned) {
      options.onEnd?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.rate = options.rate ?? 1.0;
    utterance.pitch = options.pitch ?? 1.0;

    if (options.voiceURI) {
      const voices = window.speechSynthesis.getVoices();
      const match = voices.find((v) => v.voiceURI === options.voiceURI || v.name === options.voiceURI);
      if (match) {
        utterance.voice = match;
      }
    }

    utterance.onstart = () => {
      options.onStart?.();
    };

    utterance.onend = () => {
      this.currentUtterance = null;
      options.onEnd?.();
    };

    utterance.onerror = (e) => {
      this.currentUtterance = null;
      // 'interrupted' or 'canceled' are standard when user skips
      if (e.error !== "interrupted" && e.error !== "canceled") {
        console.warn("Speech error:", e);
      }
      options.onEnd?.();
    };

    this.currentUtterance = utterance;
    window.speechSynthesis.speak(utterance);
  }

  // Server-side Gemini PCM TTS playback
  public async playGeminiPcmAudio(base64Pcm: string, onEnd?: () => void): Promise<void> {
    this.stopSpeaking();

    try {
      const binaryString = window.atob(base64Pcm);
      const len = binaryString.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binaryString.charCodeAt(i);
      }

      // 16-bit PCM mono 24000Hz
      const sampleRate = 24000;
      const dataView = new DataView(bytes.buffer);
      const numSamples = Math.floor(bytes.length / 2);

      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!this.audioContext) {
        this.audioContext = new AudioCtxClass({ sampleRate });
      }
      if (this.audioContext.state === "suspended") {
        await this.audioContext.resume();
      }

      const audioBuffer = this.audioContext.createBuffer(1, numSamples, sampleRate);
      const channelData = audioBuffer.getChannelData(0);

      for (let i = 0; i < numSamples; i++) {
        const int16 = dataView.getInt16(i * 2, true); // little-endian
        channelData[i] = int16 / 32768.0;
      }

      const source = this.audioContext.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(this.audioContext.destination);

      source.onended = () => {
        this.currentAudioSource = null;
        onEnd?.();
      };

      this.currentAudioSource = source;
      source.start();
    } catch (err) {
      console.error("Failed to play Gemini PCM audio:", err);
      onEnd?.();
    }
  }
}

export const speechManager = new SpeechManager();

// Speech recognition helper
export function createSpeechRecognition(
  onResult: (text: string, isFinal: boolean) => void,
  onEnd: () => void,
  onError: (error: string) => void
): any {
  const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
  if (!SpeechRec) {
    onError("Speech recognition is not supported in this browser. You can type your question directly.");
    return null;
  }

  try {
    const recognition = new SpeechRec();
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.lang = "en-US";

    recognition.onresult = (event: any) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const text = finalTranscript || interimTranscript;
      const isFinal = Boolean(finalTranscript);
      onResult(text, isFinal);
    };

    recognition.onerror = (event: any) => {
      onError(event.error || "Speech recognition error");
    };

    recognition.onend = () => {
      onEnd();
    };

    return recognition;
  } catch (err: any) {
    onError(err?.message || "Failed to initialize microphone.");
    return null;
  }
}
