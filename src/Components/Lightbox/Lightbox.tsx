import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./Lightbox.css";

export type LightboxItem = { src: string; alt: string };

type Props = {
    items: LightboxItem[];
    index: number;
    onClose: () => void;
    onIndex: (i: number) => void;
    labels?: { close?: string; prev?: string; next?: string; zoomIn?: string; zoomOut?: string };
};

const MIN = 1;
const MAX = 5;
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/**
 * Foto groot bekijken: klik/dubbeltik om in te zoomen, scrollwiel of knijpen
 * om te zoomen, slepen om te verschuiven, pijltjes om te bladeren, Esc om te sluiten.
 */
const Lightbox = ({ items, index, onClose, onIndex, labels = {} }: Props) => {
    const [scale, setScale] = useState(1);
    const [pos, setPos] = useState({ x: 0, y: 0 });
    const stageRef = useRef<HTMLDivElement>(null);
    const pointers = useRef(new Map<number, { x: number; y: number }>());
    const drag = useRef<{ x: number; y: number; px: number; py: number; moved: boolean } | null>(null);
    const pinch = useRef<{ dist: number; scale: number } | null>(null);

    const item = items[index];
    const reset = useCallback(() => { setScale(1); setPos({ x: 0, y: 0 }); }, []);
    const ga = useCallback((d: number) => { onIndex((index + d + items.length) % items.length); reset(); }, [index, items.length, onIndex, reset]);

    // Zoom rond een punt (clientX/Y) zodat dat punt onder de cursor blijft.
    const zoomTo = useCallback((next: number, cx?: number, cy?: number) => {
        const s = clamp(next, MIN, MAX);
        const stage = stageRef.current;
        if (s === 1 || !stage) { setScale(s); setPos({ x: 0, y: 0 }); return; }
        const r = stage.getBoundingClientRect();
        const ox = (cx ?? r.left + r.width / 2) - (r.left + r.width / 2);
        const oy = (cy ?? r.top + r.height / 2) - (r.top + r.height / 2);
        setPos((p) => ({ x: ox - ((ox - p.x) * s) / scale, y: oy - ((oy - p.y) * s) / scale }));
        setScale(s);
    }, [scale]);

    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowRight" && items.length > 1) ga(1);
            else if (e.key === "ArrowLeft" && items.length > 1) ga(-1);
            else if (e.key === "+" || e.key === "=") zoomTo(scale * 1.5);
            else if (e.key === "-") zoomTo(scale / 1.5);
        };
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", onKey);
        return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = prevOverflow; };
    }, [onClose, ga, zoomTo, scale, items.length]);

    // Wheel als niet-passieve listener, zodat de pagina niet meescrolt.
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const onWheel = (e: WheelEvent) => { e.preventDefault(); zoomTo(scale * (e.deltaY < 0 ? 1.2 : 1 / 1.2), e.clientX, e.clientY); };
        el.addEventListener("wheel", onWheel, { passive: false });
        return () => el.removeEventListener("wheel", onWheel);
    }, [zoomTo, scale]);

    const onPointerDown = (e: React.PointerEvent) => {
        (e.target as Element).setPointerCapture?.(e.pointerId);
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y), scale };
            drag.current = null;
        } else {
            drag.current = { x: e.clientX, y: e.clientY, px: pos.x, py: pos.y, moved: false };
        }
    };
    const onPointerMove = (e: React.PointerEvent) => {
        if (!pointers.current.has(e.pointerId)) return;
        pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (pinch.current && pointers.current.size === 2) {
            const [a, b] = [...pointers.current.values()];
            const d = Math.hypot(a.x - b.x, a.y - b.y);
            zoomTo(pinch.current.scale * (d / pinch.current.dist), (a.x + b.x) / 2, (a.y + b.y) / 2);
            return;
        }
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x, dy = e.clientY - d.y;
        if (Math.abs(dx) + Math.abs(dy) > 6) d.moved = true;
        if (scale > 1) setPos({ x: d.px + dx, y: d.py + dy });
    };
    const onPointerUp = (e: React.PointerEvent) => {
        pointers.current.delete(e.pointerId);
        if (pointers.current.size < 2) pinch.current = null;
        const d = drag.current;
        drag.current = null;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (scale === 1 && d.moved && Math.abs(dx) > 60 && items.length > 1) { ga(dx < 0 ? 1 : -1); return; }
        if (!d.moved) zoomTo(scale > 1 ? 1 : 2.5, e.clientX, e.clientY);
    };

    if (!item) return null;

    return createPortal(
        <div className="lb" role="dialog" aria-modal="true" aria-label={item.alt} onClick={onClose}>
            <div className="lb-bar" onClick={(e) => e.stopPropagation()}>
                {items.length > 1 && <span className="lb-count">{index + 1} / {items.length}</span>}
                <button type="button" onClick={() => zoomTo(scale / 1.5)} disabled={scale <= MIN} aria-label={labels.zoomOut || "Uitzoomen"}>−</button>
                <button type="button" onClick={() => zoomTo(scale * 1.5)} disabled={scale >= MAX} aria-label={labels.zoomIn || "Inzoomen"}>+</button>
                <button type="button" onClick={onClose} aria-label={labels.close || "Sluiten"}>✕</button>
            </div>

            <div
                ref={stageRef}
                className={`lb-stage${scale > 1 ? " lb-zoomed" : ""}`}
                onClick={(e) => e.stopPropagation()}
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={onPointerUp}
                onPointerCancel={onPointerUp}
            >
                <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` }}
                />
            </div>

            {items.length > 1 && (
                <>
                    <button type="button" className="lb-nav lb-prev" onClick={(e) => { e.stopPropagation(); ga(-1); }} aria-label={labels.prev || "Vorige"}>‹</button>
                    <button type="button" className="lb-nav lb-next" onClick={(e) => { e.stopPropagation(); ga(1); }} aria-label={labels.next || "Volgende"}>›</button>
                </>
            )}
            <p className="lb-alt" onClick={(e) => e.stopPropagation()}>{item.alt}</p>
        </div>,
        document.body
    );
};

export default Lightbox;
