// import { useEffect, useRef, useState } from "react";

// export function ClickBurstLayer() {
//   const [bursts, setBursts] = useState([]);
//   const glowRef = useRef(null);

//   useEffect(() => {
//     let itemId = 0;
//     let raf = 0;
//     const target = { x: -80, y: -80 };
//     const current = { x: -80, y: -80 };
//     const colors = [
//       "#0D9488",
//       "#0EA5E9",
//       "#2DD4BF",
//       "#14B8A6",
//       "#0891B2",
//       "#99F6E4",
//     ];

//     const setCursorVisible = (visible) => {
//       if (glowRef.current)
//         glowRef.current.style.opacity = visible ? ".55" : "0";
//     };

//     const paintCursor = () => {
//       current.x += (target.x - current.x) * 0.24;
//       current.y += (target.y - current.y) * 0.24;

//       if (glowRef.current) {
//         glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
//       }

//       if (
//         Math.abs(target.x - current.x) > 0.12 ||
//         Math.abs(target.y - current.y) > 0.12
//       ) {
//         raf = window.requestAnimationFrame(paintCursor);
//       } else {
//         raf = 0;
//       }
//     };

//     const handlePointerMove = (event) => {
//       if (event.pointerType === "touch") return;
//       const targetEl = event.target;
//       if (targetEl?.closest?.("input, textarea, select")) {
//         setCursorVisible(false);
//         return;
//       }

//       target.x = event.clientX;
//       target.y = event.clientY;
//       setCursorVisible(true);
//       if (!raf) raf = window.requestAnimationFrame(paintCursor);
//     };

//     const handlePointerLeave = () => setCursorVisible(false);

//     const handlePointerDown = (event) => {
//       const targetEl = event.target;
//       if (targetEl?.closest?.("input, textarea, select")) return;

//       const points = Array.from({ length: 8 }, (_, index) => {
//         const angle = (Math.PI * 2 * index) / 8 + Math.random() * 0.22;
//         const distance = 18 + Math.random() * 32;
//         return {
//           id: index,
//           dx: Math.cos(angle) * distance,
//           dy: Math.sin(angle) * distance,
//           size: 5 + Math.random() * 5,
//           color: colors[index % colors.length],
//         };
//       });

//       const burst = {
//         id: itemId++,
//         x: event.clientX,
//         y: event.clientY,
//         points,
//       };

//       setBursts((currentBursts) => [...currentBursts.slice(-2), burst]);
//       window.setTimeout(() => {
//         setBursts((currentBursts) =>
//           currentBursts.filter((item) => item.id !== burst.id),
//         );
//       }, 680);
//     };

//     window.addEventListener("pointermove", handlePointerMove, {
//       passive: true,
//     });
//     window.addEventListener("pointerdown", handlePointerDown, {
//       passive: true,
//     });
//     window.addEventListener("pointerleave", handlePointerLeave, {
//       passive: true,
//     });
//     window.addEventListener("blur", handlePointerLeave);

//     return () => {
//       window.removeEventListener("pointermove", handlePointerMove);
//       window.removeEventListener("pointerdown", handlePointerDown);
//       window.removeEventListener("pointerleave", handlePointerLeave);
//       window.removeEventListener("blur", handlePointerLeave);
//       if (raf) window.cancelAnimationFrame(raf);
//     };
//   }, []);

//   return (
//     <div className="cp-click-layer" aria-hidden="true">
//       <span ref={glowRef} className="cp-cursor-glow" />

//       {bursts.map((burst) => (
//         <div
//           className="cp-click-burst"
//           key={burst.id}
//           style={{ "--x": `${burst.x}px`, "--y": `${burst.y}px` }}
//         >
//           <span className="cp-click-ring" />
//           {burst.points.map((point) => (
//             <span
//               className="cp-click-dot"
//               key={point.id}
//               style={{
//                 "--dx": `${point.dx}px`,
//                 "--dy": `${point.dy}px`,
//                 "--size": `${point.size}px`,
//                 "--color": point.color,
//               }}
//             />
//           ))}
//         </div>
//       ))}
//     </div>
//   );
// }


import { useEffect, useRef, useState } from "react";

export function ClickBurstLayer() {
  const [bursts, setBursts] = useState([]);
  const glowRef = useRef(null);

  useEffect(() => {
    let itemId = 0;
    let raf = 0;

    const target = { x: -80, y: -80 };
    const current = { x: -80, y: -80 };

    const colors = [
      "#235347",
      "#8EB69B",
      "#BFD4C5",
      "#1B3F35",
      "#6F967A",
      "#E7F1E8",
    ];

    const setCursorVisible = (visible) => {
      if (glowRef.current) {
        glowRef.current.style.opacity = visible ? ".48" : "0";
      }
    };

    const paintCursor = () => {
      current.x += (target.x - current.x) * 0.22;
      current.y += (target.y - current.y) * 0.22;

      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${current.x}px, ${current.y}px, 0) translate(-50%, -50%)`;
      }

      if (
        Math.abs(target.x - current.x) > 0.12 ||
        Math.abs(target.y - current.y) > 0.12
      ) {
        raf = window.requestAnimationFrame(paintCursor);
      } else {
        raf = 0;
      }
    };

    const handlePointerMove = (event) => {
      if (event.pointerType === "touch") return;

      const targetEl = event.target;

      if (targetEl?.closest?.("input, textarea, select")) {
        setCursorVisible(false);
        return;
      }

      target.x = event.clientX;
      target.y = event.clientY;
      setCursorVisible(true);

      if (!raf) raf = window.requestAnimationFrame(paintCursor);
    };

    const handlePointerLeave = () => setCursorVisible(false);

    const handlePointerDown = (event) => {
      const targetEl = event.target;
      if (targetEl?.closest?.("input, textarea, select")) return;

      const points = Array.from({ length: 7 }, (_, index) => {
        const angle = (Math.PI * 2 * index) / 7 + Math.random() * 0.2;
        const distance = 16 + Math.random() * 28;

        return {
          id: index,
          dx: Math.cos(angle) * distance,
          dy: Math.sin(angle) * distance,
          size: 4 + Math.random() * 5,
          color: colors[index % colors.length],
        };
      });

      const burst = {
        id: itemId++,
        x: event.clientX,
        y: event.clientY,
        points,
      };

      setBursts((currentBursts) => [...currentBursts.slice(-2), burst]);

      window.setTimeout(() => {
        setBursts((currentBursts) =>
          currentBursts.filter((item) => item.id !== burst.id),
        );
      }, 680);
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    window.addEventListener("pointerdown", handlePointerDown, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave, {
      passive: true,
    });
    window.addEventListener("blur", handlePointerLeave);

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerleave", handlePointerLeave);
      window.removeEventListener("blur", handlePointerLeave);

      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="cp-click-layer" aria-hidden="true">
      <span ref={glowRef} className="cp-cursor-glow" />

      {bursts.map((burst) => (
        <div
          className="cp-click-burst"
          key={burst.id}
          style={{ "--x": `${burst.x}px`, "--y": `${burst.y}px` }}
        >
          <span className="cp-click-ring" />

          {burst.points.map((point) => (
            <span
              className="cp-click-dot"
              key={point.id}
              style={{
                "--dx": `${point.dx}px`,
                "--dy": `${point.dy}px`,
                "--size": `${point.size}px`,
                "--color": point.color,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}