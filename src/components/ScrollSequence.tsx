import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { FrameLoader } from "./FrameLoader";

type Framing = { x: number; y: number };
export type ScrollSequenceProps = {
  children?: ReactNode;
  /** Use the entire document's scroll range for a persistent page background. */
  scrollScope?: "section" | "page";
  /** Zero-based callback, or a template such as /sequence/ezgif-frame-{frame}.jpg. */
  framePath: string | ((index: number) => string);
  frameCount: number;
  startNumber?: number;
  padding?: number;
  /** Scroll travel in small-viewport height units, in addition to the viewport. */
  scrollLength?: number;
  /** Fraction of the remaining distance per 60 Hz frame: 0.01–1. */
  smoothing?: number;
  framing?: Framing;
  mobileFraming?: Framing;
  mobileBreakpoint?: number;
  dprCap?: number;
  preloadRadius?: number;
  loadConcurrency?: number;
  reducedMotionFrame?: number;
};

const desktopDefault = { x: 0.5, y: 0.22 };
const mobileDefault = { x: 0.52, y: 0.15 };
const clamp = (n: number, min: number, max: number) =>
  Math.min(max, Math.max(min, n));

export default function ScrollSequence({
  framePath,
  frameCount,
  startNumber = 1,
  padding = 3,
  scrollLength = 500,
  smoothing = 0.24,
  framing = desktopDefault,
  mobileFraming = mobileDefault,
  mobileBreakpoint = 768,
  dprCap = 2,
  preloadRadius = 5,
  loadConcurrency = 4,
  reducedMotionFrame = 0,
  children,
  scrollScope = "section",
}: ScrollSequenceProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const posterRef = useRef<HTMLImageElement>(null);
  const animation = useRef({ target: 0, current: 0, rendered: -1 });
  const count = Math.max(1, Math.floor(frameCount));
  const staticIndex = clamp(Math.round(reducedMotionFrame), 0, count - 1);
  const path = (index: number) =>
    typeof framePath === "function"
      ? framePath(index)
      : framePath.replace(
          "{frame}",
          String(index + startNumber).padStart(padding, "0"),
        );

  useEffect(() => {
    const section = sectionRef.current!;
    const viewport = viewportRef.current!;
    const canvas = canvasRef.current!;
    const poster = posterRef.current!;
    const context = canvas.getContext("2d", { alpha: false });
    if (!context) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let loader: FrameLoader;
    let raf = 0;
    let previousTime = 0;
    let dirty = true;
    let width = 0;
    let height = 0;
    let lastImage: HTMLImageElement | undefined;
    let disposed = false;
    const values = animation.current;

    const draw = (image: HTMLImageElement, index: number) => {
      if (!image.naturalWidth || !width || !height) return;
      const crop = width < mobileBreakpoint ? mobileFraming : framing;
      const scale = Math.max(
        width / image.naturalWidth,
        height / image.naturalHeight,
      );
      const w = image.naturalWidth * scale;
      const h = image.naturalHeight * scale;
      // Atomic draw: never clear the canvas while waiting for a new frame.
      context.drawImage(
        image,
        (width - w) * clamp(crop.x, 0, 1),
        (height - h) * clamp(crop.y, 0, 1),
        w,
        h,
      );
      lastImage = image;
      values.rendered = index;
      canvas.dataset.frame = String(index + 1);
      canvas.style.opacity = "1";
      poster.style.visibility = "hidden";
      dirty = false;
    };

    const tick = (time: number) => {
      raf = 0;
      if (disposed) return;
      const delta = previousTime
        ? Math.min(time - previousTime, 50)
        : 1000 / 60;
      previousTime = time;
      const rate =
        1 - Math.pow(1 - clamp(smoothing, 0.01, 1), delta / (1000 / 60));
      values.current += (values.target - values.current) * rate;
      if (Math.abs(values.target - values.current) < 0.01)
        values.current = values.target;
      const wanted = Math.round(values.current);
      // Optional intro overlays can recede as the portrait sequence advances.
      const progress = motion.matches
        ? 0
        : values.current / Math.max(1, count - 1);
      viewport.style.setProperty("--sequence-progress", String(progress));
      viewport.style.setProperty(
        "--sequence-intro-visibility",
        progress < 0.4 ? "visible" : "hidden",
      );
      loader.request(wanted);
      let image = loader.get(wanted);
      let index = wanted;
      // Bootstrap from an available neighbor if the initial/restored target failed.
      if (!image && !lastImage) {
        index = [...loader.images.keys()].sort(
          (a, b) => Math.abs(a - wanted) - Math.abs(b - wanted),
        )[0];
        image = loader.get(index);
      }
      if (image && (dirty || values.rendered !== index)) draw(image, index);
      else if (dirty && lastImage) draw(lastImage, values.rendered);
      if (values.current !== values.target) wake();
      else previousTime = 0;
    };
    function wake() {
      if (!disposed && !raf) raf = requestAnimationFrame(tick);
    }

    const readScroll = () => {
      const rect = section.getBoundingClientRect();
      const pageScroll = document.scrollingElement ?? document.documentElement;
      const travel =
        scrollScope === "page"
          ? pageScroll.scrollHeight - pageScroll.clientHeight
          : section.offsetHeight - viewport.offsetHeight;
      const offset = scrollScope === "page" ? pageScroll.scrollTop : -rect.top;
      values.target = motion.matches
        ? staticIndex
        : clamp(offset / Math.max(1, travel), 0, 1) * (count - 1);
      // Fetch the destination immediately, even during a fast scrollbar jump.
      loader.request(Math.round(values.target));
      wake();
    };
    const resize = () => {
      width = viewport.clientWidth;
      height = viewport.clientHeight;
      const crop = width < mobileBreakpoint ? mobileFraming : framing;
      poster.style.objectPosition = `${clamp(crop.x, 0, 1) * 100}% ${clamp(crop.y, 0, 1) * 100}%`;
      const dpr = Math.min(window.devicePixelRatio || 1, Math.max(1, dprCap));
      const w = Math.round(width * dpr);
      const h = Math.round(height * dpr);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        context.setTransform(dpr, 0, 0, dpr, 0, 0);
        dirty = true;
        // Restore synchronously so resizing never leaves an empty canvas.
        if (lastImage) draw(lastImage, values.rendered);
      }
      readScroll();
    };
    const configure = () => {
      loader?.dispose();
      loader = new FrameLoader(
        count,
        path,
        wake,
        clamp(Math.floor(loadConcurrency), 1, 8),
        clamp(Math.floor(preloadRadius), 1, 12),
        28,
        motion.matches,
        staticIndex,
      );
      values.target = values.current = motion.matches ? staticIndex : 0;
      readScroll();
      values.current = values.target;
      resize();
    };
    configure();
    const observer = new ResizeObserver(resize);
    observer.observe(viewport);
    observer.observe(section);
    if (scrollScope === "page") observer.observe(document.body);
    window.addEventListener("scroll", readScroll, { passive: true });
    window.addEventListener("resize", resize);
    window.visualViewport?.addEventListener("resize", resize);
    motion.addEventListener("change", configure);
    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      loader.dispose();
      observer.disconnect();
      window.removeEventListener("scroll", readScroll);
      window.removeEventListener("resize", resize);
      window.visualViewport?.removeEventListener("resize", resize);
      motion.removeEventListener("change", configure);
    };
  }, [
    framePath,
    count,
    startNumber,
    padding,
    scrollLength,
    smoothing,
    framing.x,
    framing.y,
    mobileFraming.x,
    mobileFraming.y,
    mobileBreakpoint,
    dprCap,
    preloadRadius,
    loadConcurrency,
    staticIndex,
    scrollScope,
  ]);

  const style = {
    "--scroll-length": `${Math.max(1, scrollLength)}svh`,
    "--frame-x": `${clamp(framing.x, 0, 1) * 100}%`,
    "--frame-y": `${clamp(framing.y, 0, 1) * 100}%`,
    "--mobile-frame-x": `${clamp(mobileFraming.x, 0, 1) * 100}%`,
    "--mobile-frame-y": `${clamp(mobileFraming.y, 0, 1) * 100}%`,
  } as CSSProperties;

  return (
    <section
      id={scrollScope === "section" ? "home" : undefined}
      aria-label={
        scrollScope === "page"
          ? "Animated portfolio background"
          : "Introduction"
      }
      ref={sectionRef}
      className={`sequence relative w-full${scrollScope === "page" ? " sequence-page" : ""}`}
      style={style}
    >
      <div
        ref={viewportRef}
        className="sequence-viewport sticky top-0 w-full overflow-hidden"
      >
        <img
          ref={posterRef}
          src={path(staticIndex)}
          alt="Portrait wearing sunglasses and a beige jacket"
          fetchPriority="high"
          decoding="sync"
          className="sequence-poster absolute inset-0 h-full w-full object-cover"
        />
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Scroll-controlled portrait wearing sunglasses and a beige jacket"
          style={{ opacity: 0 }}
          className="absolute inset-0 block h-full w-full"
        />
        {children}
      </div>
    </section>
  );
}
