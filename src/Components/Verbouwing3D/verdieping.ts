import * as THREE from "three";
import { Bouwer, X, Z, tekening, type Mat, type Materialen } from "./gereedschap";
import { PLAN, erkP, type Punt, type Versie } from "./plan";

// Eén verdieping als maquette: lage muren, vloeren in kleur, meubels als blokken en kamernamen op de vloer.
export function bouwVerdieping(versie: Versie, nr: number, m: Materialen, vertaal: (s: string) => string) {
    const P = PLAN[versie][nr];
    const b = new Bouwer();
    const kleuren = new Map<string, Mat>();
    const mat = (k: string): Mat => {
        if (k === "glas") return m.ruit;
        if (k in m) return m[k as keyof Materialen];
        if (!kleuren.has(k)) kleuren.set(k, new THREE.MeshStandardMaterial({ color: k, roughness: 0.95 }));
        return kleuren.get(k)!;
    };

    b.zuil(P.o, -0.3, 0, m.hout);
    P.o.forEach((a, i) => b.muur(a, P.o[(i + 1) % P.o.length], 0.8, 0.24, m.brick, P.d));
    P.w.forEach(([u1, v1, u2, v2]) => b.muur([u1, v1], [u2, v2], 0.65, 0.12, m.muur, P.d));

    // balkons en platte daken
    if (nr === 1) {
        b.zuil([[2.45, 10.75], [4.9, 10.75], [4.9, 14.2], [2.45, 14.2]], -0.3, -0.05, m.stoep);
        b.zuil([[4.95, 10.75], [8.9, 10.75], [8.9, 12.2], [8.3, 12.8], [5.5, 12.8], [4.95, 12.2]], -0.3, -0.05, m.grijs);
        b.zuil(erkP.map(([u, v]): Punt => [u, Math.min(v, -0.12)]), -0.3, -0.05, m.grijs);
    }
    if (nr === 2) b.zuil([[-2, 8.45], [-0.12, 8.45], [-0.12, 10.77], [2.4, 10.77], [2.4, 11.9], [-1.9, 11.9]], -0.3, -0.05, m.grijs);

    P.k.forEach(([, , kleur, , ...vlakken]) => vlakken.forEach((q) => b.blok(q[0], q[1], q[2], q[3], 0, 0.03, mat(kleur))));
    P.x.forEach(([u1, u2, v1, v2, h, k]) => {
        const [a, c, d, e] = [u1, u2, v1, v2] as number[];
        if (h === "t") {
            const s = (e - d) / 8;
            for (let i = 0; i < 8; i++) b.blok(a, c, d + i * s, d + (i + 1) * s - 0.02, 0.03, 0.12 + i * 0.09, m.muur);
        } else b.blok(a, c, d, e, 0.03, h as number, mat(k as string));
    });

    const groep = b.klaar();
    P.k.forEach(([naam, onder, , [u, v]]) => {
        if (!naam) return;
        const hoog = onder ? 150 : 96;
        const kaart = tekening(512, hoog, (g) => {
            g.textAlign = "center";
            g.fillStyle = "#1a130b";
            const regel = (tekst: string, y: number, gewicht: number, maat: number) => {
                do g.font = `${gewicht} ${maat}px Poppins, Arial, sans-serif`;
                while (g.measureText(tekst).width > 500 && (maat -= 2) > 20);
                g.fillText(tekst, 256, y);
            };
            regel(vertaal(naam), 66, 600, 62);
            if (onder) regel(vertaal(onder), 122, 400, 42);
        });
        const o = new THREE.Mesh(
            new THREE.PlaneGeometry(2.6, (2.6 * hoog) / 512),
            new THREE.MeshBasicMaterial({ map: kaart, transparent: true, depthWrite: false })
        );
        o.rotation.x = -Math.PI / 2;
        o.position.set(X(u), 0.05, Z(v));
        groep.add(o);
    });
    return groep;
}
