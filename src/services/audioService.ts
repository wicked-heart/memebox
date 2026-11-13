export interface AudioPlaybackListener {
  onTimeUpdate: (positionSeconds: number) => void;
  onEnded: () => void;
}

class AudioService {
  private audioCtx: AudioContext | null = null;
  private timer: number | null = null;
  private currentPosition: number = 0;
  private duration: number = 10;
  private isPlaying: boolean = false;
  private listener: AudioPlaybackListener | null = null;

  constructor() {
    // Lazy initialize Web Audio API on user interaction
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtxClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public playSynthesizedChime(frequency: number = 540, type: OscillatorType = 'sine', duration: number = 0.12) {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequency, ctx.currentTime);
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // AudioContext policy suppression fallback
    }
  }

  public setListener(listener: AudioPlaybackListener | null) {
    this.listener = listener;
  }

  public loadTrack(durationSeconds: number, startPosition: number = 0) {
    this.stop();
    this.duration = Math.max(durationSeconds, 1);
    this.currentPosition = startPosition;
    this.listener?.onTimeUpdate(this.currentPosition);
  }

  public play() {
    if (this.isPlaying) return;
    this.isPlaying = true;
    this.playSynthesizedChime(660, 'sine', 0.1);

    const stepMs = 150;
    const stepSeconds = stepMs / 1000;

    this.timer = window.setInterval(() => {
      if (!this.isPlaying) return;
      this.currentPosition += stepSeconds;

      if (this.currentPosition >= this.duration) {
        this.currentPosition = this.duration;
        this.listener?.onTimeUpdate(this.currentPosition);
        this.stop();
        this.listener?.onEnded();
      } else {
        this.listener?.onTimeUpdate(this.currentPosition);
      }
    }, stepMs);
  }

  public pause() {
    this.isPlaying = false;
    this.playSynthesizedChime(380, 'sine', 0.08);
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  public stop() {
    this.pause();
    this.currentPosition = 0;
  }

  public seek(positionSeconds: number) {
    this.currentPosition = Math.max(0, Math.min(positionSeconds, this.duration));
    this.listener?.onTimeUpdate(this.currentPosition);
  }

  public getPosition(): number {
    return this.currentPosition;
  }

  public getDuration(): number {
    return this.duration;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}

export const audioService = new AudioService();

