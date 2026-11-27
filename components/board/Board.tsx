"use client";

import { MotionConfig, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { SHEETS, SHEET_IDS, isSheetId, type SheetId } from "@/lib/sheets";
import { BoardContext } from "./context";
import { Furniture } from "./Furniture";

const PAN = 1100; // ms the camera takes to slide between sheets
const SEEN_KEY = "rmm:intro-seen"; // returning visitors see the start screen at once

const noSheets = () => Object.fromEntries(SHEET_IDS.map((id) => [id, false])) as Record<SheetId, boolean>;

function fromHash(): SheetId {
  const id = window.location.hash.slice(1);
  return isSheetId(id) ? id : "hero";
}

/** One big sheet of dotted paper. The camera slides across it to each section. */
export function Board({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion() ?? false;
  const [current, setCurrent] = useState<SheetId>("hero");
  const [played, setPlayed] = useState(noSheets);
  const [skipped, setSkipped] = useState(noSheets);
  const [ready, setReady] = useState(false);
  const [moving, setMoving] = useState(false); // the very first placement is instant
  const currentRef = useRef<SheetId>("hero");
  const readyRef = useRef(false);
  const timers = useRef<number[]>([]);

  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);

  const play = useCallback((id: SheetId) => {
    setPlayed((p) => (p[id] ? p : { ...p, [id]: true }));
  }, []);

  const skip = useCallback((id: SheetId) => {
    setSkipped((s) => (s[id] ? s : { ...s, [id]: true }));
  }, []);

  // Returning visitors have seen the intro: show the start screen at once.
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- storage is only readable after hydration
      if (window.localStorage.getItem(SEEN_KEY) === "1") skip("hero");
    } catch {
      // storage blocked (private mode etc.): just play the intro
    }
  }, [skip]);

  useEffect(() => {
    if (!played.hero) return;
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // storage blocked: nothing to remember
    }
  }, [played.hero]);

  // Any click, key, scroll or tap finishes the current sheet's animation.
  useEffect(() => {
    const onInteract = () => skip(currentRef.current);
    const opts = { passive: true, capture: true } as const;
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    events.forEach((e) => window.addEventListener(e, onInteract, opts));
    return () => events.forEach((e) => window.removeEventListener(e, onInteract, opts));
  }, [skip]);

  const go = useCallback(
    (id: SheetId, push = true) => {
      if (id === currentRef.current) return;
      currentRef.current = id;
      setMoving(true);
      setCurrent(id);
      if (push) {
        const url = id === "hero" ? window.location.pathname + window.location.search : `#${id}`;
        window.history.pushState(null, "", url);
      }
      const pan = reduced ? 0 : PAN;
      // Start the sheet's writing as the camera settles, then move focus to its heading.
      later(() => {
        if (readyRef.current && currentRef.current === id) play(id);
      }, pan * 0.85);
      later(() => {
        if (currentRef.current === id) document.getElementById(`${id}-title`)?.focus({ preventScroll: true });
      }, pan);
    },
    [later, play, reduced],
  );

  // Open the sheet named in the URL, and follow the back/forward buttons.
  useEffect(() => {
    const id = fromHash();
    if (id !== "hero") {
      currentRef.current = id;
      setCurrent(id); // eslint-disable-line react-hooks/set-state-in-effect -- the URL is only readable after hydration
    }
    const onPop = () => go(fromHash(), false);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [go]);

  // Start once both fonts have loaded, so nothing is traced in a fallback font.
  useEffect(() => {
    let cancelled = false;
    const fonts = document.fonts
      ? Promise.all(["400 1em Sharpie", "700 1em Sharpie", "400 1em Comico"].map((f) => document.fonts.load(f))).catch(
          () => undefined,
        )
      : Promise.resolve();
    Promise.race([fonts, new Promise((r) => setTimeout(r, 2500))]).then(() => {
      if (cancelled) return;
      readyRef.current = true;
      setReady(true);
      later(() => play(currentRef.current), reduced ? 0 : 250);
    });
    return () => {
      cancelled = true;
    };
  }, [later, play, reduced]);

  // Arrow keys, Escape, and swipes. Up/down only move once the sheet is scrolled to its edge.
  useEffect(() => {
    const sheetEl = () => document.getElementById(`sheet-${currentRef.current}`);
    const atTop = () => (sheetEl()?.scrollTop ?? 0) <= 0;
    const atBottom = () => {
      const s = sheetEl();
      return !s || s.scrollTop + s.clientHeight >= s.scrollHeight - 2;
    };
    const move = (dx: number, dy: number) => {
      const here = SHEETS[currentRef.current];
      const target = SHEET_IDS.find((id) => SHEETS[id].c === here.c + dx && SHEETS[id].r === here.r + dy);
      if (target) go(target);
      return Boolean(target);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === "Escape") return go("hero");
      let moved = false;
      if (e.key === "ArrowLeft") moved = move(-1, 0);
      else if (e.key === "ArrowRight") moved = move(1, 0);
      else if (e.key === "ArrowUp" && atTop()) moved = move(0, -1);
      else if (e.key === "ArrowDown" && atBottom()) moved = move(0, 1);
      if (moved) e.preventDefault();
    };

    let t0: { x: number; y: number; top: boolean; bottom: boolean } | null = null;
    const onTouchStart = (e: TouchEvent) => {
      t0 = { x: e.touches[0].clientX, y: e.touches[0].clientY, top: atTop(), bottom: atBottom() };
    };
    const onTouchEnd = (e: TouchEvent) => {
      if (!t0) return;
      const dx = e.changedTouches[0].clientX - t0.x;
      const dy = e.changedTouches[0].clientY - t0.y;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1, 0);
      else if (Math.abs(dy) > 60 && Math.abs(dy) > Math.abs(dx) * 1.5) {
        if (dy < 0 && t0.bottom) move(0, 1);
        else if (dy > 0 && t0.top) move(0, -1);
      }
      t0 = null;
    };

    window.addEventListener("keydown", onKey);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [go]);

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
    const pending = timers.current;
    return () => pending.forEach((t) => clearTimeout(t));
  }, []);

  const value = useMemo(
    () => ({ current, played, skipped, go: (id: SheetId) => go(id), reduced }),
    [current, played, skipped, go, reduced],
  );
  const here = SHEETS[current];

  return (
    <MotionConfig reducedMotion="user">
      <BoardContext.Provider value={value}>
        <div className={`viewport${ready ? " is-ready" : ""}`}>
          {/* The camera is a CSS transform (see .world) so it can use dvh units on phones. */}
          <main
            ref={worldRef}
            className={`world${moving ? " is-moving" : ""}`}
            style={{ "--cx": here.c, "--cy": here.r } as CSSProperties}
          >
            {children}
          </main>
        </div>
        <Furniture />
      </BoardContext.Provider>
    </MotionConfig>
  );
}
