/**
 * Scroll-scrubbed image sequence on a <canvas> (CLAUDE.md §5).
 * - Draws with object-fit: cover maths, sharp on high-DPI screens.
 * - Loads the first `eager` frames immediately, the rest progressively in small batches.
 * - If the wanted frame isn't loaded yet, draws the nearest loaded one (never blank).
 * Progress (0–1) is supplied by the caller, usually from GSAP ScrollTrigger.
 */
export interface SequenceOptions {
  canvas: HTMLCanvasElement;
  path: string; // e.g. /frames/hero
  count: number;
  ext?: string;
  eager?: number;
  onLoadProgress?: (loaded: number, total: number) => void;
}

export class ScrollSequence {
  private frames: (HTMLImageElement | null)[];
  private ctx: CanvasRenderingContext2D;
  private current = -1;
  private wanted = 0;
  private raf = 0;
  private loaded = 0;
  readonly ready: Promise<void>;

  constructor(private o: SequenceOptions) {
    this.frames = new Array(o.count).fill(null);
    this.ctx = o.canvas.getContext('2d', { alpha: false })!;
    const eager = Math.min(o.eager ?? 10, o.count);
    // Spread the eager frames across the whole sequence so early scrubbing has coverage.
    const eagerIdx = [...new Set(Array.from({ length: eager }, (_, i) => Math.round((i * (o.count - 1)) / Math.max(1, eager - 1))))];
    this.ready = Promise.all(eagerIdx.map((i) => this.load(i))).then(() => {
      this.resize();
      this.progressiveLoad();
    });
    new ResizeObserver(() => this.resize()).observe(o.canvas);
  }

  private src(i: number) {
    return `${this.o.path}/frame-${String(i + 1).padStart(4, '0')}.${this.o.ext ?? 'webp'}`;
  }

  private load(i: number): Promise<void> {
    if (this.frames[i]) return Promise.resolve();
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        this.frames[i] = img;
        this.loaded++;
        this.o.onLoadProgress?.(this.loaded, this.o.count);
        if (i === this.wanted || this.current === -1) this.draw(true);
        resolve();
      };
      img.onerror = () => resolve();
      img.src = this.src(i);
    });
  }

  private async progressiveLoad() {
    const idle = (cb: () => void) => ('requestIdleCallback' in window ? requestIdleCallback(cb, { timeout: 300 }) : setTimeout(cb, 16));
    const todo = this.frames.map((f, i) => (f ? -1 : i)).filter((i) => i >= 0);
    for (let k = 0; k < todo.length; k += 4) {
      await new Promise<void>((r) => idle(r));
      await Promise.all(todo.slice(k, k + 4).map((i) => this.load(i)));
    }
  }

  private nearestLoaded(i: number) {
    for (let d = 0; d < this.frames.length; d++) {
      if (this.frames[i - d]) return i - d;
      if (this.frames[i + d]) return i + d;
    }
    return -1;
  }

  resize() {
    const c = this.o.canvas;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.round(c.clientWidth * dpr), h = Math.round(c.clientHeight * dpr);
    if (w && h && (c.width !== w || c.height !== h)) {
      c.width = w;
      c.height = h;
      this.draw(true);
    }
  }

  setProgress(p: number) {
    this.wanted = Math.round(Math.min(1, Math.max(0, p)) * (this.o.count - 1));
    if (!this.raf) this.raf = requestAnimationFrame(() => { this.raf = 0; this.draw(); });
  }

  private draw(force = false) {
    const i = this.nearestLoaded(this.wanted);
    if (i < 0 || (i === this.current && !force)) return;
    const img = this.frames[i]!;
    const { width: cw, height: ch } = this.o.canvas;
    const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight); // cover
    const w = img.naturalWidth * s, h = img.naturalHeight * s;
    this.ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    this.current = i;
  }
}
