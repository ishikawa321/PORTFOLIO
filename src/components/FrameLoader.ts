/** Compressed blobs are retained; decoded full-resolution images use a small LRU. */
export class FrameLoader {
  readonly images = new Map<number, HTMLImageElement>();
  private blobs = new Map<number, Blob>();
  private failed = new Set<number>();
  private fetching = new Set<number>();
  private decoding = new Set<number>();
  private controller = new AbortController();
  private target = 0;
  private stopped = false;
  private cursor = 0;

  constructor(
    private count: number,
    private path: (index: number) => string,
    private notify: () => void,
    private concurrency = 4,
    private radius = 5,
    private cacheSize = 18,
    private staticOnly = false,
    private staticIndex = 0,
  ) { this.target = staticIndex; }

  request(index: number) {
    this.target = index;
    this.pump();
  }

  private nearby() {
    const result = [this.target];
    if (!this.staticOnly) {
      for (let step = 1; step <= this.radius; step++) result.push(this.target + step, this.target - step);
    }
    return result.filter((index) => index >= 0 && index < this.count);
  }

  private pump() {
    if (this.stopped) return;
    const nearby = this.nearby();
    for (const index of nearby) {
      if (this.decoding.size >= 2) break;
      if (this.blobs.has(index) && !this.images.has(index) && !this.decoding.has(index) && !this.failed.has(index)) {
        void this.decode(index);
      }
    }
    while (this.fetching.size < this.concurrency) {
      let next = nearby.find((index) => !this.blobs.has(index) && !this.fetching.has(index) && !this.failed.has(index));
      if (next === undefined && !this.staticOnly) {
        while (this.cursor < this.count && (this.blobs.has(this.cursor) || this.fetching.has(this.cursor) || this.failed.has(this.cursor))) this.cursor++;
        if (this.cursor < this.count) next = this.cursor++;
      }
      if (next === undefined) break;
      void this.fetch(next);
    }
  }

  private async fetch(index: number) {
    this.fetching.add(index);
    try {
      const response = await fetch(this.path(index), { signal: this.controller.signal, priority: index === this.target ? 'high' : 'low' });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const blob = await response.blob();
      if (!this.stopped) this.blobs.set(index, blob);
    } catch (error) {
      if (!this.stopped) {
        this.failed.add(index);
        console.warn(`Sequence frame ${index + 1} could not load. Keeping the last image.`, error);
        // In static mode, try one following image at a time if the chosen image fails.
        if (this.staticOnly && this.target + 1 < this.count) this.target++;
      }
    } finally {
      this.fetching.delete(index);
      this.pump();
    }
  }

  private async decode(index: number) {
    this.decoding.add(index);
    const url = URL.createObjectURL(this.blobs.get(index)!);
    const image = new Image();
    image.src = url;
    try {
      await image.decode();
      if (this.stopped) return;
      this.images.set(index, image);
      while (this.images.size > this.cacheSize) {
        const oldest = this.images.keys().next().value!;
        this.images.delete(oldest);
      }
      this.notify();
    } catch {
      this.failed.add(index);
      console.warn(`Sequence frame ${index + 1} could not decode.`);
      if (this.staticOnly && this.target + 1 < this.count) this.target++;
    } finally {
      URL.revokeObjectURL(url);
      this.decoding.delete(index);
      this.pump();
    }
  }

  get(index: number) {
    const image = this.images.get(index);
    if (image) {
      this.images.delete(index);
      this.images.set(index, image);
    }
    return image;
  }

  dispose() {
    this.stopped = true;
    this.controller.abort();
    this.images.clear();
    this.blobs.clear();
  }
}
