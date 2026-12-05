import { useEffect, useState } from "react";

export function useActiveSection(
  sectionIds: readonly string[],
  enabled = true
): string {
  const [activeId, setActiveId] = useState<string>(sectionIds[0] ?? "home");

  useEffect(() => {
    if (!enabled || typeof window === "undefined") {
      return;
    }

    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const offset = 150;
      let current = sectionIds[0] ?? "home";
      let closestTop = -Infinity;

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.top > closestTop) {
          closestTop = rect.top;
          current = id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    updateActive();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sectionIds, enabled]);

  return activeId;
}
