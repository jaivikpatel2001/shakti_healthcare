/** Frames kept decoded on each side of the current one. A decoded frame takes about 6 MB, a file about 40 KB. */
const SPREAD = 6;

/** Plays numbered AVIF files on a canvas. A frame that has not arrived is covered by its nearest neighbour. */
export function createFrames(canvas: HTMLCanvasElement, folder: string) {
  const pen = canvas.getContext("2d")!;
  const files = new Map<number, Blob>();
  const bitmaps = new Map<number, ImageBitmap | null>(); // null while it decodes
  const stop = new AbortController();
  let wanted = 0;
  let painted = -1;

  const nearest = (frames: number[]) => frames.reduce((best, n) => (Math.abs(n - wanted) < Math.abs(best - wanted) ? n : best), frames[0]);
  const close = (n: number) => {
    bitmaps.get(n)?.close();
    bitmaps.delete(n);
  };

  const paint = () => {
    const ready = [...bitmaps].flatMap(([n, bitmap]) => (bitmap ? [n] : []));
    const best = nearest(ready);
    if (best === undefined || best === painted) return;
    pen.drawImage(bitmaps.get(best)!, 0, 0, canvas.width, canvas.height);
    painted = best;
  };

  const decode = () => {
    const keep = [...files.keys()].filter((n) => Math.abs(n - wanted) <= SPREAD);
    if (files.size) keep.push(nearest([...files.keys()]));
    for (const n of [...bitmaps.keys()]) if (bitmaps.get(n) && !keep.includes(n)) close(n);
    for (const n of keep) {
      if (bitmaps.has(n)) continue;
      bitmaps.set(n, null);
      createImageBitmap(files.get(n)!).then(
        (bitmap) => {
          if (stop.signal.aborted) return bitmap.close();
          bitmaps.set(n, bitmap);
          paint();
        },
        () => files.delete(n), // A browser without AVIF keeps the still picture underneath.
      );
    }
  };

  return {
    show(n: number) {
      if (n === wanted && painted === n) return;
      wanted = n;
      decode();
      paint();
    },
    /** Fetches the given frames, six at a time, in the order given. */
    async load(frames: number[]) {
      const queue = frames.filter((n) => !files.has(n));
      const worker = async () => {
        for (let n = queue.shift(); n !== undefined; n = queue.shift()) {
          try {
            const response = await fetch(`${folder}/frame-${String(n + 1).padStart(4, "0")}.avif`, { signal: stop.signal });
            if (!response.ok) continue;
            files.set(n, await response.blob());
            if (Math.abs(n - wanted) <= SPREAD || painted < 0) decode();
          } catch {
            // Offline or leaving the page: the nearest frame stays on screen.
          }
        }
      };
      await Promise.all(Array.from({ length: 6 }, worker));
    },
    dispose() {
      stop.abort();
      [...bitmaps.keys()].forEach(close);
      files.clear();
    },
  };
}
