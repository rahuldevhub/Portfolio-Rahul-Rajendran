import { useEffect, useRef, useState } from "react";
import face from "../assets/pass.webp";

export function Mark({metal=false}:{metal?:boolean} = {}) {
  return (
    <svg viewBox="0 0 94 39" aria-hidden="true" fill="currentColor">
      {metal && <defs>
        <linearGradient id="steel" x1="0" y1="0" x2=".28" y2="1">
          {["#393b41","#fcfcff","#93939b","#f6f0e9","#55565b","#18191c","#b7ada5","#fff7ed","#59555a","#f07831","#252426"].map((color,i)=>
            <stop key={color} offset={i/10} stopColor={color}/>)}
        </linearGradient>
      </defs>}
      <path fill={metal?"url(#steel)":undefined} d="M0 1h29a14 14 0 0 1 3 28l10 9H25L6 19h22a4 4 0 0 0 0-8H0zm43 0h18a14 14 0 0 1 3 28l10 9H57L40 22l2-3h18a4 4 0 0 0 0-8H48z" />
      <path fill="#ff5800" d="M81 25h13v13H81z" />
    </svg>
  );
}

export function Badge() {
  const rig = useRef<HTMLDivElement>(null);
  const [back, setBack] = useState(false);
  const suppress = useRef(false);
  useEffect(() => {
    const root = rig.current!;
    const badge = root.querySelector("button")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let x = reduced.matches ? 0 : -85,
      y = 0,
      vx = 0,
      vy = 0,
      roll = 0,
      spin = 0;
    let frame = 0,
      last = 0,
      drag: number | null = null,
      startX = 0,
      startY = 0,
      grabX = 0,
      grabY = 0;
    let tiltX = 0,
      tiltY = 0,
      rx = 0,
      ry = 0;
    const clamp = (value: number, limit: number) =>
      Math.max(-limit, Math.min(limit, value));
    function render(time: number) {
      const dt = Math.min((time - last) / 1000, 0.032);
      last = time;
      const width = root.offsetWidth;
      const length = root.offsetHeight;
      if (drag === null) {
        // Spring return with a separate rotational joint at the clasp.
        vx += (-92 * x - 7.4 * vx) * dt;
        vy += (-132 * y - 10 * vy) * dt;
        x += vx * dt;
        y += vy * dt;
      }
      spin += (-108 * (roll + clamp((x / width) * 39, 28)) - 8 * spin) * dt;
      roll += spin * dt;
      rx += (tiltX - rx) * 0.16;
      ry += (tiltY - ry) * 0.16;
      const scroll = reduced.matches
        ? 0
        : Math.min(1, Math.max(0, window.scrollY / innerHeight));
      const offset = x + width * (0.29 - scroll * 0.52);
      const drop = length + y + scroll * length * 0.38;
      root.style.setProperty("--reach", Math.hypot(offset, drop) + "px");
      root.style.setProperty("--angle", -Math.atan2(offset, drop) + "rad");
      root.style.setProperty("--dx", offset + "px");
      root.style.setProperty("--dy", drop + "px");
      root.style.setProperty("--roll", roll - 10 + scroll * 16 + "deg");
      root.style.setProperty("--rx", rx + "deg");
      root.style.setProperty("--ry", ry + "deg");
      root.style.setProperty("--shine", 50 + ry * 3 + roll + "%");
      root.style.setProperty("--scale", String(1 - 0.24 * scroll));
      frame = 0;
      if (
        (drag === null &&
          Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > 0.05) ||
        Math.abs(spin) +
          Math.abs(roll + clamp((x / width) * 39, 28)) +
          Math.abs(rx - tiltX) +
          Math.abs(ry - tiltY) >
          0.05
      )
        wake();
    }
    function wake() {
      if (!frame) frame = requestAnimationFrame(render);
    }
    function down(e: PointerEvent) {
      suppress.current = false;
      if (!e.isPrimary || e.button !== 0 || reduced.matches) return;
      drag = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      grabX = x;
      grabY = y;
      vx = vy = 0;
      badge.setPointerCapture(drag);
    }
    function move(e: PointerEvent) {
      if (reduced.matches) return;
      const rect = badge.getBoundingClientRect();
      tiltY = clamp((e.clientX - rect.left) / rect.width - 0.5, 0.5) * 25;
      tiltX = -clamp((e.clientY - rect.top) / rect.height - 0.5, 0.5) * 17;
      if (drag === e.pointerId) {
        const dx = e.clientX - startX,
          dy = e.clientY - startY;
        if (Math.hypot(dx, dy) > 6) suppress.current = true;
        const next = clamp(grabX + dx, root.offsetWidth * 0.66);
        const drop = clamp(grabY + dy, root.offsetHeight * 0.38);
        vx = clamp((next - x) * 32, 560);
        vy = clamp((drop - y) * 30, 450);
        x = next;
        y = drop;
      }
      wake();
    }
    function up(e: PointerEvent) {
      if (drag !== e.pointerId) return;
      drag = null;
      tiltX = tiltY = 0;
      wake();
    }
    function leave() {
      if (drag === null) {
        tiltX = tiltY = 0;
        wake();
      }
    }
    badge.onpointerdown = down;
    badge.onpointermove = move;
    badge.onpointerleave = leave;
    badge.onlostpointercapture = up;
    badge.onpointerup = up;
    badge.onpointercancel = up;
    window.addEventListener("resize", wake);
    window.addEventListener("scroll", wake, { passive: true });
    wake();
    return () => {
      cancelAnimationFrame(frame);
      badge.onpointerdown =
        badge.onpointermove =
        badge.onpointerup =
        badge.onpointercancel =
          null;
      badge.onpointerleave = badge.onlostpointercapture = null;
      window.removeEventListener("resize", wake);
      window.removeEventListener("scroll", wake);
    };
  }, []);
  return (
    <div className="rig" ref={rig}>
      <div className="strap">
        <Mark />
        <i />
        <Mark />
        <span />
      </div>
      <div className="hinge">
        <button
          className="badge"
          aria-label={back ? "Show ID portrait" : "Flip ID to see profile"}
          aria-pressed={back}
          onClick={(event) => {
            if (!event.detail || !suppress.current) setBack(!back);
          }}
        >
          <span className="card">
            <span className="side front">
              <img
                draggable={false}
                src={face}
                alt="Rahul Rajendran, Product Engineer. Based in Erode, India. Open to work."
              />
            </span>
            <span className="side back">
              <Mark />
              <em>Product engineer</em>
              <strong>
                Rahul
                <br />
                Rajendran.
              </strong>
              <span>Proprietor, Ritera Publishing</span>
              <span>Design · Full stack · AR</span>
              <span>Bengaluru or remote</span>
              <em>Tap to return ↻</em>
            </span>
          </span>
        </button>
        <span className="hook" />
      </div>
      <span className="hint" aria-hidden="true">
        <i>drag me</i>
        <b>flip me</b>
        <svg viewBox="0 0 80 40">
          <path
            d="M77 1Q71 36 5 30m10-9L4 30l10 8"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </span>
    </div>
  );
}
