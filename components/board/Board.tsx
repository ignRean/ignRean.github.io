"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type CSSProperties,
  type ReactNode,
} from "react";
import { SHEETS, SHEET_IDS, isSheetId, type SheetId } from "@/lib/sheets";
import { BoardContext } from "./context";
import { Furniture } from "./Furniture";

const PAN = 1100; // ms the camera takes to slide between sheets
const SEEN_KEY = "rmm:intro-seen"; // returning visitors see the start screen at once

const noSheets = () => Object.fromEntries(SHEET_IDS.map((id) => [id, false])) as Record<SheetId, boolean>;

const emptySubscribe = () => () => {};

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function fromHash(): SheetId {
  const id = window.location.hash.slice(1);
  return isSheetId(id) ? id : "hero";
}

function isEditableTarget(target: EventTarget | null): boolean {
  const el = target as HTMLElement | null;
  return Boolean(el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)));
}

/** One big sheet of dotted paper. The camera slides across it to each section. */
export function Board({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribeReducedMotion, getReducedMotion, () => false);
  const hydrated = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const [current, setCurrent] = useState<SheetId>("hero");
  const [played, setPlayed] = useState(noSheets);
  const [skipped, setSkipped] = useState(noSheets);
  const [ready, setReady] = useState(false);
  const [moving, setMoving] = useState(false); // the very first placement is instant
  const [overview, setOverviewState] = useState(false);
  const [xray, setXray] = useState(false);
  const [modalOpen, setModalOpenState] = useState(false);
  const [navHint, setNavHint] = useState<string | null>(null);

  const currentRef = useRef<SheetId>("hero");
  const readyRef = useRef(false);
  const skippedRef = useRef(skipped);
  const overviewRef = useRef(overview);
  const modalOpenRef = useRef(modalOpen);
  const navTimersRef = useRef<number[]>([]);
  const initTimerRef = useRef<number | null>(null);
  const hintTimerRef = useRef<number | null>(null);
  const hintShownRef = useRef(false);
  const lastPanAtRef = useRef(0);

  const setOverview = useCallback((v: boolean) => {
    overviewRef.current = v;
    setOverviewState(v);
  }, []);

  const toggleOverview = useCallback(() => {
    const next = !overviewRef.current;
    overviewRef.current = next;
    setOverviewState(next);
    setMoving(true);
    setNavHint(null);
  }, []);

  const toggleXray = useCallback(() => {
    setXray((prev) => !prev);
  }, []);

  const setModalOpen = useCallback((v: boolean) => {
    modalOpenRef.current = v;
    setModalOpenState(v);
  }, []);

  const showHint = useCallback((msg: string) => {
    if (hintShownRef.current) return;
    hintShownRef.current = true;
    setNavHint(msg);
    if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    hintTimerRef.current = window.setTimeout(() => setNavHint(null), 3600);
  }, []);

  const clearNavTimers = useCallback(() => {
    navTimersRef.current.forEach((t) => window.clearTimeout(t));
    navTimersRef.current = [];
  }, []);

  const play = useCallback((id: SheetId) => {
    setPlayed((p) => (p[id] ? p : { ...p, [id]: true }));
  }, []);

  const skip = useCallback((id: SheetId) => {
    if (skippedRef.current[id]) return;
    skippedRef.current = { ...skippedRef.current, [id]: true };
    setSkipped((s) => (s[id] ? s : { ...s, [id]: true }));
  }, []);

  // Returning visitors have seen the intro: show the start screen at once.
  useEffect(() => {
    try {
      if (window.localStorage.getItem(SEEN_KEY) === "1") {
        skippedRef.current = { ...skippedRef.current, hero: true };
        // eslint-disable-next-line react-hooks/set-state-in-effect -- storage is only readable after hydration
        setSkipped((s) => (s.hero ? s : { ...s, hero: true }));
      }
    } catch {
      // storage blocked (private mode etc.): just play the intro
    }
  }, []);

  useEffect(() => {
    if (!played.hero) return;
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage blocked: nothing to remember
    }
  }, [played.hero]);

  // Any click, key, wheel or tap finishes the current sheet's animation without remounting nodes.
  useEffect(() => {
    const onInteract = (e: Event) => {
      if (modalOpenRef.current || overviewRef.current) return;
      if (e.type === "keydown" && isEditableTarget(e.target)) return;
      skip(currentRef.current);
    };
    const opts = { passive: true, capture: true } as const;
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, onInteract, opts));
    return () => events.forEach((e) => window.removeEventListener(e, onInteract, opts));
  }, [skip]);

  const go = useCallback(
    (id: SheetId, push = true) => {
      const wasOverview = overviewRef.current;
      if (wasOverview) {
        overviewRef.current = false;
        setOverviewState(false);
      }

      if (id === currentRef.current) {
        if (wasOverview) {
          setMoving(true);
          if (readyRef.current) play(id);
        }
        return;
      }

      clearNavTimers();
      lastPanAtRef.current = performance.now();
      currentRef.current = id;
      setMoving(true);
      setCurrent(id);
      setNavHint(null);

      if (push) {
        const url = id === "hero" ? window.location.pathname + window.location.search : `#${id}`;
        window.history.pushState(null, "", url);
      }

      const pan = reduced ? 0 : PAN;
      // Start the sheet's writing right as the pan finishes so canvas thinning never drops a frame.
      navTimersRef.current.push(
        window.setTimeout(() => {
          if (readyRef.current && currentRef.current === id) play(id);
        }, pan),
      );
      navTimersRef.current.push(
        window.setTimeout(() => {
          if (currentRef.current === id && !modalOpenRef.current) {
            document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
          }
        }, pan + 20),
      );
    },
    [clearNavTimers, play, reduced],
  );

  // Open the sheet named in the URL, and follow back/forward + hash changes.
  useEffect(() => {
    const id = fromHash();
    if (id !== "hero") {
      currentRef.current = id;
      setCurrent(id); // eslint-disable-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    }
    const onUrlChange = () => go(fromHash(), false);
    window.addEventListener("popstate", onUrlChange);
    window.addEventListener("hashchange", onUrlChange);
    return () => {
      window.removeEventListener("popstate", onUrlChange);
      window.removeEventListener("hashchange", onUrlChange);
    };
  }, [go]);

  // Start once fonts have loaded, so headings aren't traced in a fallback font.
  useEffect(() => {
    let cancelled = false;
    const fonts = document.fonts
      ? Promise.all([
          "400 1em Sharpie",
          "700 1em Sharpie",
          "400 1em Comico",
          "400 1em Switzer",
        ].map((f) => document.fonts.load(f))).catch(() => undefined)
      : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 2200))]).then(() => {
      if (cancelled) return;
      readyRef.current = true;
      setReady(true);
      initTimerRef.current = window.setTimeout(() => play(currentRef.current), reduced ? 0 : 220);
    });
    return () => {
      cancelled = true;
      if (initTimerRef.current) window.clearTimeout(initTimerRef.current);
    };
  }, [play, reduced]);

  // Arrow keys, shortcuts (M/0 = overview, X = X-Ray, Esc), wheel gestures, and hardened swipes.
  useEffect(() => {
    const sheetEl = () => document.getElementById(`sheet-${currentRef.current}`);
    const atTop = () => (sheetEl()?.scrollTop ?? 0) <= 1;
    const atBottom = () => {
      const s = sheetEl();
      return !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 2;
    };
    const isScrollable = () => {
      const s = sheetEl();
      return Boolean(s && s.scrollHeight - s.clientHeight > 6);
    };
    const move = (dx: number, dy: number) => {
      const here = SHEETS[currentRef.current];
      const target = SHEET_IDS.find((id) => SHEETS[id].c === here.c + dx && SHEETS[id].r === here.r + dy);
      if (target) go(target);
      return Boolean(target);
    };

    const onKey = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      if (isEditableTarget(e.target)) return;

      if (e.key === "Escape") {
        if (overviewRef.current) {
          setOverview(false);
          e.preventDefault();
          return;
        }
        if (currentRef.current !== "hero") {
          go("hero");
          e.preventDefault();
        }
        return;
      }

      if (!e.shiftKey && (e.key === "m" || e.key === "M" || e.key === "0")) {
        e.preventDefault();
        toggleOverview();
        return;
      }

      if (!e.shiftKey && (e.key === "x" || e.key === "X")) {
        e.preventDefault();
        toggleXray();
        return;
      }

      if (e.shiftKey || overviewRef.current || e.repeat) return;

      let moved = false;
      if (e.key === "ArrowLeft") moved = move(-1, 0);
      else if (e.key === "ArrowRight") moved = move(1, 0);
      else if (e.key === "ArrowUp" && atTop()) moved = move(0, -1);
      else if (e.key === "ArrowDown" && atBottom()) moved = move(0, 1);
      if (moved) e.preventDefault();
    };

    // Wheel / Trackpad support: horizontal swipes pan horizontally; vertical wheels on non-scrolling sheets nudge politely.
    let accX = 0;
    let accY = 0;
    let wheelReset = 0;
    const onWheel = (e: WheelEvent) => {
      if (modalOpenRef.current || overviewRef.current) return;
      if (performance.now() - lastPanAtRef.current < 1150) return;

      window.clearTimeout(wheelReset);
      wheelReset = window.setTimeout(() => {
        accX = 0;
        accY = 0;
      }, 240);

      accX += e.deltaX;
      accY += e.deltaY;

      if (Math.abs(accX) > 110 && Math.abs(accX) > Math.abs(accY) * 1.5) {
        const dir = accX > 0 ? 1 : -1;
        accX = 0;
        accY = 0;
        move(dir, 0);
        return;
      }

      if (!isScrollable() && Math.abs(accY) > 140 && Math.abs(accY) > Math.abs(accX) * 1.6) {
        const dir = accY > 0 ? 1 : -1;
        accX = 0;
        accY = 0;
        if (currentRef.current === "hero" && dir > 0) {
          showHint("Use the arrows, swipe, or press M for the full table");
        } else {
          move(0, dir);
        }
      }
    };

    let t0: { id: number; x: number; y: number; top: boolean; bottom: boolean } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      if (modalOpenRef.current || overviewRef.current) {
        t0 = null;
        return;
      }
      if (e.touches.length !== 1) {
        t0 = null;
        return;
      }
      const touch = e.touches[0];
      if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) {
        t0 = null;
        return;
      }
      t0 = { id: touch.identifier, x: touch.clientX, y: touch.clientY, top: atTop(), bottom: atBottom() };
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (!t0) return;
      let match: Touch | undefined;
      for (let i = 0; i < e.changedTouches.length; i++) {
        if (e.changedTouches[i].identifier === t0.id) {
          match = e.changedTouches[i];
          break;
        }
      }
      if (!match) {
        t0 = null;
        return;
      }
      const dx = match.clientX - t0.x;
      const dy = match.clientY - t0.y;
      if (Math.abs(dx) > 64 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1, 0);
      else if (Math.abs(dy) > 64 && Math.abs(dy) > Math.abs(dx) * 1.5) {
        if (dy < 0 && t0.bottom) move(0, 1);
        else if (dy > 0 && t0.top) move(0, -1);
      }
      t0 = null;
    };

    const onTouchCancel = () => {
      t0 = null;
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    window.addEventListener("touchcancel", onTouchCancel, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchCancel);
      window.clearTimeout(wheelReset);
    };
  }, [go, setOverview, showHint, toggleOverview, toggleXray]);

  // Resizing (or a phone's address bar showing/hiding) should jump the camera, not glide it.
  const worldRef = useRef<HTMLElement>(null);
  useEffect(() => {
    let timer = 0;
    const onResize = () => {
      worldRef.current?.classList.add("is-resizing");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => worldRef.current?.classList.remove("is-resizing"), 150);
    };
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    return () => {
      clearNavTimers();
      if (hintTimerRef.current) window.clearTimeout(hintTimerRef.current);
    };
  }, [clearNavTimers]);

  const value = useMemo(
    () => ({
      current,
      played,
      skipped,
      go: (id: SheetId) => go(id),
      reduced,
      hydrated,
      overview,
      setOverview,
      toggleOverview,
      xray,
      toggleXray,
      modalOpen,
      setModalOpen,
      navHint,
    }),
    [
      current,
      played,
      skipped,
      go,
      reduced,
      hydrated,
      overview,
      setOverview,
      toggleOverview,
      xray,
      toggleXray,
      modalOpen,
      setModalOpen,
      navHint,
    ],
  );
  const here = SHEETS[current];

  const viewportClasses = [
    "viewport",
    ready && "is-ready",
    overview && "is-overview",
    xray && "is-xray",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <BoardContext.Provider value={value}>
      <div className={viewportClasses}>
        <Furniture />
        {/* The camera is a CSS transform (see .world) so it can use dvh units on phones. */}
        <main
          ref={worldRef}
          className={`world${moving ? " is-moving" : ""}`}
          style={{ "--cx": here.c, "--cy": here.r } as CSSProperties}
        >
          {children}
        </main>
      </div>
    </BoardContext.Provider>
  );
}
