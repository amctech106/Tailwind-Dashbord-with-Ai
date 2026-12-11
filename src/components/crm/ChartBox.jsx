import { useEffect, useRef, useState } from "react";

// Parent ki asli width/height naap kar chart ko deta hai,
// is se chart har screen size par bina stretch hue sahi dikhta hai.
const ChartBox = ({ children, className = "" }) => {
  const ref = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ w: Math.round(width), h: Math.round(height) });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={`min-h-0 flex-1 ${className}`}>
      {size.w > 0 && size.h > 0 && children(size.w, size.h)}
    </div>
  );
};

export default ChartBox;
