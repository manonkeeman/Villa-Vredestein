import * as THREE from "three";
import { Bouwer, X, Z, tekening, type Mat, type Materialen } from "./gereedschap";
import type { Punt, Versie } from "./plan";

// De buitenkant. De contour komt van de kadasterkaart, hoogtes en details zijn naar foto's gemaakt.
export function bouwHuis(versie: Versie, m: Materialen) {
    const b = new Bouwer();
    const nieuw = versie === "2026";

    // tuin en oprit
    b.blok(-5, 15.5, -6.5, 21, -0.7, -0.25, m.aarde);
    b.blok(-5, 15.5, -6.5, 21, -0.25, 0, m.gras);
    b.blok(9.6, 13.6, -6.5, 21, -0.2, 0.03, m.grind);
    b.blok(11, 12.3, -6.5, 21, 0, 0.05, m.klinker);
    b.blok(-5, 9.2, -6.4, -6, 0, 0.8, m.haag);
    b.blok(14.7, 15.3, -6.4, 21, 0, 1, m.haag);
    const boom = (u: number, v: number, r: number) => {
        b.staaf([u, 0, v], [u, r * 1.6, v], 0.17, m.stam);
        [[0, 0, 0, 1], [0.5, 0.35, 0.3, 0.68], [-0.45, 0.2, -0.35, 0.72], [0.05, 0.7, -0.1, 0.65]].forEach(([x, y, z, k], i) => {
            const p = new THREE.Matrix4().makeTranslation(X(u) + x * r, r * 1.9 + y * r, Z(v) + z * r);
            b.voeg(new THREE.IcosahedronGeometry(r * k, 2), i ? m.blad : m.haag, p);
        });
    };
    boom(-3.4, 17.5, 1.9);
    boom(12, 19.4, 1.5);
    boom(-3.6, -2.4, 1.2);
    [[1.2, -3.2, 0.8], [3, -2.4, 0.6], [4.3, -3.9, 0.5]].forEach(([u, v, r]) =>
        b.voeg(new THREE.IcosahedronGeometry(r, 2), m.blad, new THREE.Matrix4().makeTranslation(X(u), r * 0.5, Z(v)))
    );

    // gevels
    b.blok(-0.08, 9.03, -0.08, 10.65, 0, 0.55, m.klinker);
    b.zuil([[0, 0], [8.95, 0], [8.95, 10.65], [2.4, 10.65], [2.4, 11.9], [-1.9, 11.9], [-2, 8.45], [-0.67, 8.45], [-0.67, 5.6], [0, 5.6]], 0, 6.95, m.brick);
    b.blok(-0.04, 9, -0.04, 8, 5.75, 6.94, m.wit);
    [5.95, 6.25].forEach((y) => b.blok(-0.06, 9.02, -0.06, 8, y, y + 0.08, m.zwart));
    b.blok(-1.1, 0.1, 4.2, 5.75, 2.75, 2.9, m.groen);
    b.blok(-1.1, 0, 4.3, 5.65, 0, 0.15, m.stoep);
    b.blok(-1.85, 0.46, 11.8, 15.2, 0, 2.5, m.brick);
    b.blok(-1.95, 0.56, 11.9, 15.3, 2.5, 2.7, m.groen);
    b.blok(2.15, 5.2, 10.6, 14.26, 0, 2.9, m.brick);
    b.blok(2.05, 5.3, 10.66, 14.4, 2.9, 3.2, m.groen);

    // raam op gevel v(oor), a(chter), r(echts) of l(inks); p = plek langs de gevel, q = gevelvlak
    const raam = (gevel: "v" | "a" | "r" | "l", p: number, q: number, y: number, w: number, h: number, deur = false, kozijn: Mat = m.wit) => {
        const langs = gevel === "v" || gevel === "a";
        const basis = new THREE.Matrix4().makeRotationY({ v: 0, a: Math.PI, r: Math.PI / 2, l: -Math.PI / 2 }[gevel]);
        basis.setPosition(X(langs ? p : q), y, Z(langs ? q : p));
        const deel = (yy: number, ww: number, hh: number, d: number, mat: Mat) =>
            b.voeg(new THREE.BoxGeometry(ww, hh, d), mat, basis.clone().multiply(new THREE.Matrix4().makeTranslation(0, yy, d / 2)));
        const boven = deur ? 0 : h * 0.28;
        deel(h / 2, w, h, 0.1, kozijn);
        deel((h - boven) / 2, w - 0.18, h - boven - 0.18, 0.12, m.glas);
        if (boven) deel(h - boven / 2, w - 0.18, boven - 0.14, 0.12, m.glas);
        if (w > 1.1) deel((h - boven) / 2, 0.09, h - boven, 0.15, m.groen);
        if (!deur) deel(-0.05, w + 0.2, 0.1, 0.22, m.wit);
    };
    raam("v", 2.2, 0, 1, 1.7, 2.1);
    raam("v", 2.2, 0, 4.1, 1.6, 1.75);
    raam("v", 6.85, -0.03, 3.7, 2, 2.45, true);
    raam("r", 2.6, 8.95, 1.1, 1, 2.2);
    raam("r", 9, 8.95, 1.1, 1, 2);
    raam("r", 5.7, 8.95, 3.65, 0.95, 2.1, true, m.groen);
    raam("r", 9.4, 8.95, 4.3, 1, 1.6);
    raam("l", 2, 0, 1.1, 1, 2.1);
    raam("l", 4.95, 0, 0.15, 1, 2.3, true, m.groen);
    raam("l", 2, 0, 4.1, 1, 1.7);
    raam("l", 7.1, -0.67, 1.2, 1.1, 1.7);
    raam("l", 7.7, -0.67, 4.4, 0.7, 1.2);
    raam("l", 6.3, -0.67, 4.4, 0.7, 1.2);
    raam("a", 6.7, 10.65, 3.7, 2.6, 2.2);
    raam("a", 3.6, 10.65, 3.7, 1.1, 2.4, true);
    raam("a", 0.4, 11.9, 4.3, 1.5, 1.7);
    raam("a", 5.9, 10.65, 7.4, 0.85, 1.6);
    raam("a", 3.8, 10.65, 7.4, 0.8, 1.6);
    raam("a", 2, 10.65, 7.15, 0.75, 1.85, true);
    raam("a", 3.7, 14.26, 1.85, 1.5, 0.6, true, m.groen);

    // erker en serre, o = zoveel naar buiten
    const erker = (o = 0): Punt[] => [[5.45 - o, 0], [5.45 - o, -1.4 - o * 0.6], [6.1 - o * 0.5, -1.95 - o], [7.63 + o * 0.5, -1.95 - o], [8.28 + o, -1.4 - o * 0.6], [8.28 + o, 0]];
    const serre = (o = 0): Punt[] => [[5.3 - o, 10.6], [5.3 - o, 12.77 + o], [8.3 + o * 0.5, 12.77 + o], [8.95 + o, 12.15 + o * 0.5], [8.95 + o, 10.6]];
    b.zuil(erker(), 0, 0.95, m.brick);
    b.zuil(erker(0.06), 0.95, 1.05, m.wit);
    b.zuil(erker(-0.06), 1.05, 2.95, m.glas);
    b.zuil(erker(0.03), 2.95, 3.3, m.wit);
    b.zuil(erker(0.25), 3.3, 3.55, m.groen);
    b.zuil(serre(), 0, nieuw ? 0.12 : 0.6, m.groen);
    b.zuil(serre(-0.06), nieuw ? 0.12 : 0.6, 2.9, m.glas);
    b.zuil(serre(0.02), 2.1, 2.2, m.wit);
    b.zuil(serre(0.04), 2.9, 3.3, m.wit);
    b.zuil(serre(0.2), 3.3, 3.5, m.groen);
    const stijl = (P: Punt[], y1: number, y2: number, r: number, mat: Mat) => P.forEach(([u, v]) => b.staaf([u, y1, v], [u, y2, v], r, mat));
    stijl(erker(-0.03).slice(1, 5), 1, 3, 0.1, m.brick);
    stijl([[6.86, -1.93]], 1, 3, 0.05, m.groen);
    stijl(serre(-0.02).slice(1), 0.1, 3, 0.08, m.groen);
    // nieuw: openslaande deuren naar de tuin
    stijl(nieuw ? [[6, 12.75], [6.75, 12.77], [6.85, 12.77], [7.6, 12.75]] : [[6.2, 12.75], [7.2, 12.75]], 0.1, 3, nieuw ? 0.05 : 0.06, nieuw ? m.wit : m.groen);
    if (nieuw) b.blok(5.7, 7.9, 12.8, 13.5, 0, 0.12, m.stoep);

    // balkons: aan de straat eerst dichte platen, nu een open hek
    if (nieuw) b.hek(erker(0.12), 3.55, 0.95, 3, m.groen);
    else {
        const P = erker(0.14);
        for (let i = 0; i < P.length - 1; i++) {
            const m4 = new THREE.Matrix4().makeRotationY(Math.atan2(P[i + 1][1] - P[i][1], P[i + 1][0] - P[i][0]));
            m4.setPosition(X((P[i][0] + P[i + 1][0]) / 2), 4.05, Z((P[i][1] + P[i + 1][1]) / 2));
            b.voeg(new THREE.BoxGeometry(Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]) + 0.04, 1, 0.06), m.paneel, m4);
        }
    }
    b.hek(serre(0.08), 3.5, 0.95, 5, m.hout, 0.06);
    b.hek([[2.35, 10.7], [2.35, 11.85], [-1.85, 11.85], [-1.93, 8.5], [-0.1, 8.5]], 7.2, 0.95, 4, m.zwart);
    b.blok(-2.1, 2.5, 8.35, 12, 6.95, 7.2, m.groen);

    // brandtrap
    b.blok(8.95, 10.2, 4.95, 6.5, 3.5, 3.6, m.zwart);
    b.hek([[8.98, 4.95], [10.2, 4.95], [10.2, 6.5]], 3.6, 1, 3, m.zwart);
    b.blok(8.95, 10.2, 4.95, 6.5, 6.05, 6.13, m.dak, -0.18);
    for (let i = 0; i < 15; i++) b.blok(9.15, 10.1, 6.5 + i * 0.27, 6.76 + i * 0.27, 3.36 - i * 0.235, 3.41 - i * 0.235, m.zwart);
    [9.15, 10.1].forEach((u) => {
        b.staaf([u, 3.5, 6.5], [u, 0.05, 10.6], 0.05, m.zwart);
        b.staaf([u, 4.5, 6.5], [u, 1.05, 10.6], 0.03, m.zwart);
    });

    // daken: profiel (s, y) met een dakschil die voor en achter oversteekt
    const dak = (P: Punt[], diep: number, voor: number, achter: number, gevel: Mat, plek: THREE.Matrix4) => {
        const vorm = (a: Punt[]) => new THREE.Shape(a.map(([s, y]) => new THREE.Vector2(s, y)));
        b.voeg(new THREE.ExtrudeGeometry(vorm(P), { depth: diep, bevelEnabled: false }), gevel, plek);
        const schil = (dik: number, extra: number, mat: Mat) => {
            const boven = P.map(([s, y]): Punt => [s, y + dik]).reverse();
            const g = new THREE.ExtrudeGeometry(vorm([...P, ...boven]), { depth: diep + voor + achter + extra * 2, bevelEnabled: false });
            b.voeg(g.translate(0, 0, -achter - extra), mat, plek);
        };
        schil(0.26, 0, m.dak);
        schil(0.2, 0.04, m.groen);
    };
    dak(([[4, 6.75], [5.35, 9.1], [6.65, 10.1], [7.95, 9.1], [9.4, 6.75]] as Punt[]).map(([u, y]) => [X(u), y]), 6, 0.55, 0, m.wit, new THREE.Matrix4().makeTranslation(0, 0, Z(6)));
    dak([[-4.95, 6.75], [-3.3, 9.1], [-0.6, 10.4], [2.5, 9.2], [4.9, 6.75]], 4.65, 0.4, 0, m.brick, new THREE.Matrix4().makeRotationY(Math.PI).setPosition(0, 0, Z(6)));
    dak([[-6.5, 6.75], [-2, 10], [2.3, 6.75]], 5.5, 0, 0.4, m.brick, new THREE.Matrix4().makeRotationY(Math.PI / 2).setPosition(X(0), 0, 0));

    const dakkapel = (u1: number, u2: number, v1: number, v2: number, y: number) => {
        b.blok(u1, u2, v1, v2, y, y + 1.25, m.groen);
        b.blok(u1 - 0.15, u2 + 0.15, v1 - 0.15, v2 + 0.15, y + 1.25, y + 1.42, m.zwart);
    };
    dakkapel(1.2, 3.3, 0.9, 3.4, 7.7);
    raam("v", 2.25, 0.88, 7.95, 1.8, 0.85, true);
    dakkapel(-0.1, 1.4, 4.3, 7.2, 7.6);
    raam("l", 5.7, -0.1, 7.85, 1.5, 0.85, true);
    dakkapel(7.2, 8.6, 2.6, 9.2, 7.6);
    [3.4, 5.7, 8].forEach((v) => raam("r", v, 8.6, 7.85, 1.2, 0.85, true));
    for (let v = 0.5; v < 10.6; v += 0.95) b.staaf([8.97, 6.2, v], [9.38, 6.75, v], 0.05, m.groen);
    for (let u = 0.3; u < 4; u += 0.75) b.staaf([u, 6.2, -0.02], [u, 6.75, -0.42], 0.05, m.groen);

    const groep = b.klaar();
    groep.add(gevelboog());
    return groep;
}

function gevelboog() {
    const kaart = tekening(512, 270, (g) => {
        g.translate(256, 262);
        const boog = (r: number, c: string) => {
            g.fillStyle = c;
            g.beginPath();
            g.arc(0, 0, r, Math.PI, 0);
            g.fill();
        };
        boog(250, "#96402f");
        g.strokeStyle = "#d8b8a4";
        g.lineWidth = 2;
        for (let i = 0; i <= 40; i++) {
            const a = Math.PI * (1 + i / 40);
            g.beginPath();
            g.moveTo(Math.cos(a) * 192, Math.sin(a) * 192);
            g.lineTo(Math.cos(a) * 250, Math.sin(a) * 250);
            g.stroke();
        }
        boog(192, "#7c3526");
        g.fillStyle = "#fffdf4";
        g.beginPath();
        g.arc(0, 30, 160, Math.PI * 1.17, Math.PI * 1.83);
        g.arc(0, 30, 92, Math.PI * 1.83, Math.PI * 1.17, true);
        g.fill();
        g.fillStyle = "#1c2023";
        g.font = "700 32px Poppins, Arial, sans-serif";
        g.textAlign = "center";
        [..."VREDESTEIN"].forEach((c, i) => {
            g.save();
            g.translate(0, 30);
            g.rotate((i - 4.5) * 0.182);
            g.fillText(c, 0, -112);
            g.restore();
        });
    });
    const o = new THREE.Mesh(new THREE.PlaneGeometry(3, 1.58), new THREE.MeshStandardMaterial({ map: kaart, transparent: true, roughness: 0.9 }));
    o.position.set(X(6.66), 7.95, Z(-0.04));
    return o;
}
