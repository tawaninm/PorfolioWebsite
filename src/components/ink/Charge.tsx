"use client";

import { useEffect, useRef } from "react";
import { warm } from "./engine";
import { cutIn } from "./fx";

const HOLD = 700;

/** Hold to charge, then the special move. A key press or a screen reader click starts it without holding. */
export default function Charge() {
  const button = useRef<HTMLButtonElement>(null);
  const timer = useRef(0);
  const fire = () => cutIn({ word: "SUNRISE", palette: "red", move: true });
  const stop = () => {
    clearTimeout(timer.current);
    button.current?.removeAttribute("data-on");
  };
  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <button
      ref={button}
      type="button"
      className="charge"
      style={{ "--hold": `${HOLD}ms` } as React.CSSProperties}
      onPointerDown={() => {
        warm("move");
        button.current?.setAttribute("data-on", "");
        timer.current = window.setTimeout(() => {
          stop();
          fire();
        }, HOLD);
      }}
      onPointerUp={stop}
      onPointerLeave={stop}
      onPointerCancel={stop}
      onContextMenu={(e) => e.preventDefault()}
      onClick={(e) => e.detail === 0 && fire()}
    >
      <span>Hold for special move</span>
    </button>
  );
}
