"use client";

import Image from "next/image";
import { Box, RotateCcw, X } from "lucide-react";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import type { OxpalConfiguration, OxpalView, startOxpalOrbit } from "../lib/oxpal-orbit";
import styles from "./OxpalViewer.module.css";

type Figure = { src: string; alt: string };
type Orbit = ReturnType<typeof startOxpalOrbit>;

const views: { name: OxpalView; label: string }[] = [
  { name: "isometric", label: "Isometric" },
  { name: "front", label: "Front" },
  { name: "top", label: "Top" },
];

const arrowSteps: Record<string, [number, number]> = {
  ArrowLeft: [-0.16, 0],
  ArrowRight: [0.16, 0],
  ArrowUp: [0, -0.16],
  ArrowDown: [0, 0.16],
};

function OxpalModel({ figure, prototype }: { figure: Figure; prototype: Figure }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const orbit = useRef<Orbit | null>(null);
  const instructions = useId();
  const [status, setStatus] = useState<"loading" | "ready" | "unavailable">("loading");
  const [configuration, setConfiguration] = useState<OxpalConfiguration>("shell");
  const shellOn = configuration === "shell";
  const exploded = configuration === "exploded";
  const subject = shellOn ? "the red shell and finger sensor opening" : "the three-plate frame and Arduino Uno";

  useEffect(() => {
    const target = canvas.current;
    if (!target) return;
    let disposed = false;
    const unavailable = () => { if (!disposed) setStatus("unavailable"); };
    target.addEventListener("webglcontextlost", unavailable);
    import("../lib/oxpal-orbit").then(({ startOxpalOrbit }) => {
      if (disposed) return;
      orbit.current = startOxpalOrbit(target);
      setStatus("ready");
    }).catch(unavailable);
    return () => {
      disposed = true;
      target.removeEventListener("webglcontextlost", unavailable);
      orbit.current?.dispose();
      orbit.current = null;
    };
  }, []);

  function onKeyDown(event: KeyboardEvent<HTMLCanvasElement>) {
    const step = arrowSteps[event.key];
    if (!step || !orbit.current) return;
    event.preventDefault();
    orbit.current.rotate(...step);
  }

  function showConfiguration(next: OxpalConfiguration) {
    orbit.current?.setConfiguration(next);
    setConfiguration(next);
  }

  function reset() {
    showConfiguration(shellOn ? "shell" : "hardware");
    orbit.current?.view("isometric");
  }

  const poster = status === "loading" ? prototype : figure;

  return (
    <>
      <p id={instructions} className={styles.instructions}>Drag to rotate. Focus the model to use arrow keys.</p>
      <div className={styles.viewport}>
        <canvas ref={canvas} className={styles.canvas} tabIndex={status === "ready" ? 0 : -1} role="img"
          aria-label={`Rotatable reconstruction of OxPal showing ${subject}`}
          aria-describedby={instructions} aria-hidden={status !== "ready"} onKeyDown={onKeyDown} />
        {status !== "ready" && (
          <div className={styles.poster}>
            <Image src={poster.src} alt={poster.alt} fill sizes="(max-width: 760px) 90vw, 760px" />
            <p role="status">{status === "loading" ? "Loading 3D model…" : "3D is unavailable. Showing the published figure."}</p>
          </div>
        )}
      </div>
      {status === "ready" && (
        <div className={styles.controls} role="group" aria-label="Model controls">
          <button type="button" className={styles.shellToggle} onClick={() => showConfiguration(shellOn ? "hardware" : "shell")}>
            {shellOn ? "Remove shell" : "Replace shell"}
          </button>
          {views.map(({ name, label }) => (
            <button type="button" key={name} onClick={() => orbit.current?.view(name)}>{label}</button>
          ))}
          <button type="button" aria-pressed={exploded} onClick={() => showConfiguration(exploded ? "hardware" : "exploded")}>Exploded view</button>
          <button type="button" className={styles.reset} onClick={reset}><RotateCcw size={15} aria-hidden="true" /> Reset</button>
        </div>
      )}
    </>
  );
}

export default function OxpalViewer({ figure, prototype, overlay = false }: { figure: Figure; prototype: Figure; overlay?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const close = useRef<HTMLButtonElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const title = useId();
  const [open, setOpen] = useState(false);

  function show() {
    dialog.current?.showModal();
    close.current?.focus();
    setOpen(true);
  }

  return (
    <>
      <button type="button" ref={trigger} className={overlay ? `${styles.launch} ${styles.overlay}` : styles.launch}
        aria-haspopup="dialog" onClick={show}><Box size={16} aria-hidden="true" /> Explore in 3D</button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={title} onClose={() => {
        setOpen(false);
        trigger.current?.focus();
      }}>
        <header className={styles.header}>
          <div>
            <h2 id={title}>Inside OxPal</h2>
            <p>Approximate model based on the published prototype and drawings.</p>
          </div>
          <button type="button" ref={close} className={styles.close} aria-label="Close 3D viewer"
            onClick={() => dialog.current?.close()}><X size={21} aria-hidden="true" /></button>
        </header>
        {open && <OxpalModel figure={figure} prototype={prototype} />}
        <div className={styles.footer}>
          <a href={prototype.src} target="_blank" rel="noopener">Prototype photo · Fig. 2 ↗</a>
          <a href={figure.src} target="_blank" rel="noopener">View published Figure 3 ↗</a>
        </div>
      </dialog>
    </>
  );
}
