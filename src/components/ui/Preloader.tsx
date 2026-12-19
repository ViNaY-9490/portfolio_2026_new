"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { AnimatePresence, motion } from "framer-motion";

const SESSION_KEY = "vinay-portfolio-preloaded-v1";
const MIN_DURATION_MS = 1050;
const MAX_DURATION_MS = 2500;

interface PreloaderContextValue {
  ready: boolean;
}

const PreloaderContext = createContext<PreloaderContextValue>({ ready: false });

export function usePreloaderReady() {
  return useContext(PreloaderContext).ready;
}

export function PreloaderProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showOverlay, setShowOverlay] = useState(false);
  const [ready, setReady] = useState(false);
  const [progress, setProgress] = useState(0);
  const [reduced, setReduced] = useState(false);

  const finish = useCallback(() => {
    setProgress(100);
    setShowOverlay(false);
    setReady(true);
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let alreadyShown = false;
    try {
      alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      alreadyShown = false;
    }

    if (alreadyShown) {
      const doneId = requestAnimationFrame(() => {
        setReduced(prefersReduced);
        setReady(true);
      });
      return () => cancelAnimationFrame(doneId);
    }

    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // ignore storage quota / privacy mode errors
    }

    const startTime = performance.now();
    let rafId = 0;
    let dismissed = false;
    let assetsLoaded = document.readyState === "complete";

    const showId = requestAnimationFrame(() => {
      setReduced(prefersReduced);
      setShowOverlay(true);
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    });

    const completeOnce = () => {
      if (dismissed) return;
      dismissed = true;
      cancelAnimationFrame(rafId);
      finish();
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const targetProgress = assetsLoaded
        ? Math.min(100, Math.round((elapsed / MIN_DURATION_MS) * 100))
        : Math.min(88, Math.round((elapsed / MAX_DURATION_MS) * 90));

      setProgress((prev) => Math.max(prev, targetProgress));

      if (
        (assetsLoaded && elapsed >= MIN_DURATION_MS) ||
        elapsed >= MAX_DURATION_MS
      ) {
        completeOnce();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    const markReady = () => {
      assetsLoaded = true;
    };

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        if (document.readyState === "complete") {
          resolve();
        } else {
          window.addEventListener("load", () => resolve(), { once: true });
        }
      }),
    ]).then(markReady);

    const maxTimer = window.setTimeout(completeOnce, MAX_DURATION_MS + 120);

    const onSkipKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") completeOnce();
    };
    window.addEventListener("keydown", onSkipKey);

    return () => {
      cancelAnimationFrame(showId);
      cancelAnimationFrame(rafId);
      window.clearTimeout(maxTimer);
      window.removeEventListener("keydown", onSkipKey);
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [finish]);

  return (
    <PreloaderContext.Provider value={{ ready }}>
      <AnimatePresence>
        {showOverlay && (
          <motion.div
            key="site-preloader"
            role="status"
            aria-live="polite"
            aria-label="Loading Vinay Kumar Reddy portfolio"
            initial={{ opacity: 1 }}
            exit={
              reduced
                ? { opacity: 0, transition: { duration: 0.25 } }
                : {
                    clipPath: "inset(0% 0% 100% 0%)",
                    opacity: 0.96,
                    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
                  }
            }
            onClick={finish}
            className="fixed inset-0 z-[200] flex flex-col justify-between bg-background px-6 py-8 md:px-12 md:py-10 select-none"
          >
            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.2em] text-secondary uppercase">
              <span>Portfolio / 2026</span>
              <span className="tabular-nums text-primary">
                {String(progress).padStart(3, "0")}
              </span>
            </div>

            <div className="overflow-hidden">
              <motion.p
                initial={reduced ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                animate={reduced ? { opacity: 1 } : { y: 0, opacity: 1 }}
                transition={{
                  duration: reduced ? 0.2 : 0.6,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-[clamp(3.25rem,12vw,9rem)] font-bold leading-[0.9] tracking-tighter text-primary"
              >
                VINAY<span className="text-accent">.</span>
              </motion.p>
            </div>

            <div className="space-y-3">
              <div className="h-[1px] w-full bg-border overflow-hidden">
                <div
                  className="h-full bg-primary transition-[width] duration-100 ease-out"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-secondary uppercase">
                <span>Builder · Engineer</span>
                <span>Loading</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </PreloaderContext.Provider>
  );
}
