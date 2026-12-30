import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { maakMaterialen } from "./gereedschap";
import { bouwHuis } from "./huis";
import { bouwVerdieping } from "./verdieping";
import type { Versie } from "./plan";

const VERSIES: Versie[] = ["2020", "2026"];
const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

export type Model = {
    /** 0 = het huis, 1 t/m 3 = begane grond, eerste en tweede verdieping */
    weergave: (n: number) => void;
    /** plek van de schuif, 0 t/m 1: links daarvan 2020, rechts 2026 */
    schuif: (p: number) => void;
    draai: (kant: 1 | -1) => void;
    opruimen: () => void;
};

// Twee keer hetzelfde huis, vóór en na, door één camera bekeken en met de schuif gesplitst.
export function maakModel(vak: HTMLElement, vertaal: (s: string) => string, begin: { weergave: number; schuif: number }): Model {
    const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const r = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    r.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    r.shadowMap.enabled = true;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.autoClear = false;
    const doek = r.domElement;
    vak.appendChild(doek);

    // Scrollen met het wiel blijft de pagina scrollen; zoomen kan met knijpen (ctrl + wiel).
    const wiel = (e: WheelEvent) => { if (!e.ctrlKey) e.stopImmediatePropagation(); };
    doek.addEventListener("wheel", wiel, { capture: true });

    const cam = new THREE.PerspectiveCamera(38, 1, 0.5, 200);
    const oc = new OrbitControls(cam, doek);
    doek.style.touchAction = "pan-y"; // omhoog en omlaag vegen scrolt de pagina
    oc.enableDamping = !rustig;
    oc.enablePan = false;
    oc.minDistance = 10;
    oc.maxDistance = 70;
    oc.minPolarAngle = 0.25;
    oc.maxPolarAngle = 1.45;
    oc.autoRotate = !rustig;
    oc.autoRotateSpeed = 0.6;

    const kanten = VERSIES.map((versie) => {
        const scene = new THREE.Scene();
        const m = maakMaterialen(versie === "2026");
        const lucht = new THREE.HemisphereLight("#dfe6ff", "#6b5236", 1);
        const zon = new THREE.DirectionalLight("#ffe6bf", 1);
        zon.position.set(20, 30, 22);
        zon.castShadow = true;
        zon.shadow.mapSize.set(2048, 2048);
        Object.assign(zon.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, far: 80 });
        zon.shadow.bias = -0.0005;
        zon.shadow.normalBias = 0.04;
        zon.shadow.autoUpdate = false;
        const lagen = [bouwHuis(versie, m), ...[0, 1, 2].map((i) => bouwVerdieping(versie, i, m, vertaal))];
        scene.add(lucht, zon, ...lagen);
        return { scene, lucht, zon, lagen };
    });

    let nu = begin.weergave, plek = begin.schuif, vuil = 3, raf = 0, zichtbaar = true;
    let vlucht: { t: number; van: THREE.Vector3; naar: THREE.Vector3; vanDoel: THREE.Vector3; naarDoel: THREE.Vector3 } | null = null;

    const vlieg = (naar: THREE.Vector3, naarDoel: THREE.Vector3, direct = rustig) => {
        if (direct) {
            cam.position.copy(naar);
            oc.target.copy(naarDoel);
            vlucht = null;
        } else vlucht = { t: 0, van: cam.position.clone(), naar, vanDoel: oc.target.clone(), naarDoel };
        vuil = 3;
    };
    const kijk = (direct?: boolean) => {
        const doel = nu === 0 ? V(0.3, 3.6, 0) : V(0, 0, nu === 1 ? -0.6 : 0.2);
        const smal = Math.max(1, Math.pow(1.35 / cam.aspect, 0.8));
        const van = nu === 0 ? V(15, 8.5, 24) : V(3.4, 18.5, 10.5);
        vlieg(doel.clone().addScaledVector(van, smal), doel, direct);
    };
    const toon = () => {
        kanten.forEach(({ lagen, lucht, zon }) => {
            lagen.forEach((l, i) => (l.visible = i === nu));
            lucht.intensity = nu === 0 ? 1.25 : 2.1;
            zon.intensity = nu === 0 ? 1.7 : 2;
            zon.shadow.needsUpdate = true;
        });
        vuil = 3;
    };

    const maat = () => {
        const [w, h] = [vak.clientWidth, vak.clientHeight];
        if (!w || !h) return;
        r.setSize(w, h);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        vuil = 3;
    };
    const ro = new ResizeObserver(maat);
    ro.observe(vak);
    maat();
    toon();
    kijk(true);

    oc.addEventListener("change", () => (vuil = 2));
    oc.addEventListener("start", () => { oc.autoRotate = false; vlucht = null; });

    const teken = () => {
        const [w, h] = [vak.clientWidth, vak.clientHeight];
        const x = Math.round(w * plek);
        r.setScissorTest(false);
        r.clear();
        r.setScissorTest(true);
        if (x > 0) { r.setScissor(0, 0, x, h); r.render(kanten[0].scene, cam); }
        if (x < w) { r.setScissor(x, 0, w - x, h); r.render(kanten[1].scene, cam); }
    };
    const lus = () => {
        raf = requestAnimationFrame(lus);
        if (!zichtbaar) return;
        if (vlucht) {
            vlucht.t = Math.min(1, vlucht.t + 0.025);
            const k = 1 - Math.pow(1 - vlucht.t, 3);
            cam.position.lerpVectors(vlucht.van, vlucht.naar, k);
            oc.target.lerpVectors(vlucht.vanDoel, vlucht.naarDoel, k);
            vuil = 3;
            if (vlucht.t === 1) vlucht = null;
        }
        oc.update();
        if (vuil > 0) { vuil--; teken(); }
    };
    // buiten beeld niet tekenen
    const io = new IntersectionObserver(([e]) => { zichtbaar = e.isIntersecting; vuil = 3; });
    io.observe(vak);
    lus();

    return {
        weergave: (n) => {
            if (n === nu) return;
            nu = n;
            if (n > 0) oc.autoRotate = false;
            toon();
            kijk();
        },
        schuif: (p) => { plek = p; vuil = 2; },
        draai: (kant) => {
            oc.autoRotate = false;
            const naar = cam.position.clone().sub(oc.target).applyAxisAngle(V(0, 1, 0), (kant * Math.PI) / 4).add(oc.target);
            vlieg(naar, oc.target.clone());
        },
        opruimen: () => {
            cancelAnimationFrame(raf);
            ro.disconnect();
            io.disconnect();
            oc.dispose();
            doek.removeEventListener("wheel", wiel, { capture: true });
            kanten.forEach(({ scene, zon }) => {
                zon.dispose();
                scene.traverse((o) => {
                    if (!(o instanceof THREE.Mesh)) return;
                    o.geometry.dispose();
                    const mat = o.material as THREE.MeshStandardMaterial;
                    mat.map?.dispose();
                    mat.dispose();
                });
            });
            r.dispose();
            doek.remove();
        },
    };
}
