export interface AudioPlaybackListener {
  onTimeUpdate: (positionSeconds: number) => void;
  onDurationChange?: (durationSeconds: number) => void;
  onEnded: () => void;
  onError?: (message: string) => void;
}

class AudioService {
  private audioCtx: AudioContext | null = null;
  private audio: HTMLAudioElement | null = null;
  private timer: number | null = null;
  private currentPosition: number = 0;
  private duration: number = 10;
  private volume: number = 1;
  private isPlaying: boolean = false;
  private usingRealAudio: boolean = false;
  private listener: AudioPlaybackListener | null = null;

  constructor() {
    if (typeof window !== 'undefined' && typeof Audio !== 'undefined') {
      this.audio = new Audio();
      this.audio.preload = 'metadata';

      this.audio.addEventListener('loadedmetadata', () => {
        if (!this.audio) return;
        const realDuration = this.audio.duration;
        if (Number.isFinite(realDuration) && realDuration > 0) {
          this.duration = Math.max(1, Math.round(realDuration));
          this.listener?.onDurationChange?.(this.duration);
        }
      });

      this.audio.addEventListener('timeupdate', () => {
        if (!this.audio || !this.usingRealAudio) return;
        this.currentPosition = this.audio.currentTime;
        this.listener?.onTimeUpdate(this.currentPosition);
      });

      this.audio.addEventListener('ended', () => {
        if (!this.usingRealAudio) return;
        this.isPlaying = false;
        this.currentPosition = this.duration;
        this.listener?.onTimeUpdate(this.currentPosition);
        this.listener?.onEnded();
      });

      this.audio.addEventListener('error', () => {
        if (!this.usingRealAudio) return;
        // Fallback to simulated timer so UI playback never stalls if offline
        this.usingRealAudio = false;
        if (this.isPlaying) {
          this.startFallbackTimer();
        }
        this.listener?.onError?.('Audio stream unavailable; using offline fallback');
      });
    }
  }

  private getAudioContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.audioCtx) {
      const AudioCtxClass =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtxClass) {
        this.audioCtx = new AudioCtxClass();
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
    return this.audioCtx;
  }

  public playSynthesizedChime(
    frequency: number = 540,
    type: OscillatorType = 'sine',
    duration: number = 0.12
  ) {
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

  public setVolume(volumeZeroToOne: number) {
    this.volume = Math.max(0, Math.min(1, volumeZeroToOne));
    if (this.audio) {
      this.audio.volume = this.volume;
    }
  }

  public loadTrack(durationSeconds: number, startPosition: number = 0, audioUrl?: string) {
    this.stop();
    this.duration = Math.max(durationSeconds, 1);
    this.currentPosition = startPosition;

    if (this.audio && audioUrl) {
      this.usingRealAudio = true;
      this.audio.src = audioUrl;
      this.audio.volume = this.volume;
      this.audio.currentTime = startPosition;
      this.audio.load();
    } else {
      this.usingRealAudio = false;
      if (this.audio) {
        this.audio.removeAttribute('src');
        this.audio.load();
      }
    }

    this.listener?.onTimeUpdate(this.currentPosition);
  }

  private clearFallbackTimer() {
    if (this.timer !== null) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  private startFallbackTimer() {
    this.clearFallbackTimer();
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

  public play() {
    if (this.isPlaying) return;
    this.isPlaying = true;

    if (this.audio && this.usingRealAudio) {
      this.audio.play().catch(() => {
        if (this.isPlaying) {
          this.usingRealAudio = false;
          this.startFallbackTimer();
        }
      });
    } else {
      this.startFallbackTimer();
    }
  }

  public pause() {
    this.isPlaying = false;
    this.clearFallbackTimer();
    if (this.audio && this.usingRealAudio) {
      this.audio.pause();
    }
  }

  public stop() {
    this.pause();
    this.currentPosition = 0;
    if (this.audio && this.usingRealAudio) {
      try {
        this.audio.currentTime = 0;
      } catch {
        // Ignore if metadata not loaded yet
      }
    }
  }

  public seek(positionSeconds: number) {
    this.currentPosition = Math.max(0, Math.min(positionSeconds, this.duration));
    if (this.audio && this.usingRealAudio) {
      try {
        this.audio.currentTime = this.currentPosition;
      } catch {
        // Ignore if stream not seekable yet
      }
    }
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
