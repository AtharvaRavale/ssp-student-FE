// import { useEffect, useRef, useState } from "react";

// export function useInView(ref, threshold = 0.12) {
//   const [inView, setInView] = useState(false);
//   useEffect(() => {
//     if (!ref.current) return;
//     const obs = new IntersectionObserver(
//       ([e]) => {
//         if (e.isIntersecting) setInView(true);
//       },
//       { threshold },
//     );
//     obs.observe(ref.current);
//     return () => obs.disconnect();
//   }, [ref, threshold]);
//   return inView;
// }

// export function AnimIn({ children, delay = 0, dir = "up", style = {} }) {
//   const ref = useRef(null);
//   const v = useInView(ref);
//   const from =
//     dir === "up"
//       ? "translateY(36px)"
//       : dir === "left"
//         ? "translateX(-36px)"
//         : dir === "right"
//           ? "translateX(36px)"
//           : "translateY(-36px)";
//   return (
//     <div
//       ref={ref}
//       style={{
//         opacity: v ? 1 : 0,
//         transform: v ? "none" : from,
//         transition: `opacity .65s ease ${delay}s, transform .65s cubic-bezier(.16,1,.3,1) ${delay}s`,
//         ...style,
//       }}
//     >
//       {children}
//     </div>
//   );
// }

// export function CountUp({ to, suffix = "" }) {
//   const [val, setVal] = useState(0);
//   const ref = useRef(null);
//   const v = useInView(ref);
//   useEffect(() => {
//     if (!v) return;
//     let n = 0;
//     const s = () => {
//       n += Math.ceil(to / 35);
//       if (n >= to) {
//         setVal(to);
//         return;
//       }
//       setVal(n);
//       requestAnimationFrame(s);
//     };
//     requestAnimationFrame(s);
//   }, [v, to]);
//   return (
//     <span ref={ref}>
//       {val}
//       {suffix}
//     </span>
//   );
// }

// export function useTypewriter(words) {
//   const [txt, setTxt] = useState("");
//   const [wordIndex, setWordIndex] = useState(0);

//   // IMPORTANT:
//   // Theme components pass words like useTypewriter(["real projects.", ...]).
//   // That array is recreated on every render. If we put `words` directly in
//   // the dependency array, the animation restarts after every typed character,
//   // so only 1-2 letters like "r" / "re" become visible.
//   const wordsKey = words.join("|");

//   useEffect(() => {
//     const list = wordsKey.split("|");
//     const word = list[wordIndex] || "";
//     let charIndex = 0;
//     let deleting = false;
//     let timer;

//     const tick = () => {
//       if (!deleting) {
//         charIndex += 1;
//         setTxt(word.slice(0, charIndex));

//         if (charIndex >= word.length) {
//           deleting = true;
//           timer = setTimeout(tick, 1100);
//           return;
//         }
//       } else {
//         charIndex -= 1;
//         setTxt(word.slice(0, Math.max(charIndex, 0)));

//         if (charIndex <= 0) {
//           setWordIndex((prev) => (prev + 1) % list.length);
//           return;
//         }
//       }

//       timer = setTimeout(tick, deleting ? 55 : 85);
//     };

//     timer = setTimeout(tick, 80);
//     return () => clearTimeout(timer);
//   }, [wordIndex, wordsKey]);

//   return txt;
// }




import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

export function useInView(ref, threshold = 0.12) {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref.current) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold },
    );

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);

  return inView;
}

const directionMap = {
  up: { y: 30, x: 0 },
  down: { y: -30, x: 0 },
  left: { x: 30, y: 0 },
  right: { x: -30, y: 0 },
};

export function AnimIn({
  children,
  delay = 0,
  dir = "up",
  style = {},
  className = "",
  once = true,
}) {
  const reduceMotion = useReducedMotion();
  const offset = directionMap[dir] || directionMap.up;

  if (reduceMotion) {
    return (
      <div className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      style={style}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.18 }}
      transition={{
        duration: 0.75,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}

export function CountUp({ to, suffix = "" }) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, 0.3);

  useEffect(() => {
    if (!inView) return undefined;

    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / 1100, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(to * eased));

      if (progress < 1) requestAnimationFrame(tick);
      else setValue(to);
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

export function useTypewriter(words = []) {
  const safeWords = useMemo(
    () => words.filter(Boolean).map(String),
    [words.join("|")],
  );

  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!safeWords.length) return undefined;

    const word = safeWords[wordIndex % safeWords.length];
    let charIndex = 0;
    let deleting = false;
    let timer;

    const tick = () => {
      if (!deleting) {
        charIndex += 1;
        setText(word.slice(0, charIndex));

        if (charIndex >= word.length) {
          deleting = true;
          timer = window.setTimeout(tick, 1300);
          return;
        }
      } else {
        charIndex -= 1;
        setText(word.slice(0, Math.max(0, charIndex)));

        if (charIndex <= 0) {
          setWordIndex((prev) => (prev + 1) % safeWords.length);
          return;
        }
      }

      timer = window.setTimeout(tick, deleting ? 42 : 72);
    };

    timer = window.setTimeout(tick, 120);
    return () => window.clearTimeout(timer);
  }, [safeWords, wordIndex]);

  return text;
}