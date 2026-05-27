import { useEffect } from 'react';

export default function useInvalidateMapOnResize(map, containerRef, options = {}) {
  useEffect(() => {
    if (!map || !containerRef?.current) return undefined;

    const { debounceMs = 100 } = options;

    let timeout = null;
    const scheduleInvalidate = () => {
      if (timeout) clearTimeout(timeout);
      timeout = setTimeout(() => {
        try { map.invalidateSize({ animate: true }); } catch (e) { /* ignore */ }
      }, debounceMs);
    };

    const onResize = () => scheduleInvalidate();

    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    // Listen to map zoom events as well
    const onZoom = () => scheduleInvalidate();
    if (map?.on) map.on('zoomend', onZoom);

    let ro;
    if (window.ResizeObserver) {
      ro = new ResizeObserver(() => scheduleInvalidate());
      try { ro.observe(containerRef.current); } catch (e) { /* ignore */ }
    }

    // initial invalidate
    scheduleInvalidate();

    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      if (map?.off) map.off('zoomend', onZoom);
      if (ro && containerRef.current) ro.unobserve(containerRef.current);
      if (ro) ro.disconnect();
      if (timeout) clearTimeout(timeout);
    };
  }, [map, containerRef, options]);
}
