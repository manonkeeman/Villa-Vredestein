import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { Punt } from "./plan";

export type Mat = THREE.Material;

// Van plattegrond (u, v) naar de 3D-wereld; het midden van het huis is de oorsprong.
export const X = (u: number) => u - 4.5;
export const Z = (v: number) => 6 - v;

export function tekening(w: number, h: number, teken: (g: CanvasRenderingContext2D) => void) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    teken(c.getContext("2d")!);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    return t;
}

export function maakMaterialen(verlicht: boolean) {
    const kleur = (h: string, o: THREE.MeshStandardMaterialParameters = {}) =>
        new THREE.MeshStandardMaterial({ color: h, roughness: 0.9, ...o });

    const baksteen = tekening(256, 256, (g) => {
        g.fillStyle = "#b58d7a";
        g.fillRect(0, 0, 256, 256);
        for (let r = 0; r < 16; r++)
            for (let c = -1; c < 5; c++) {
                g.fillStyle = `hsl(${11 + ((r * c + 9) % 5)},46%,${40 + ((r * 7 + ((c + 5) % 5) * 13) % 9)}%)`;
                g.fillRect(c * 51.2 + (r % 2) * 25.6 + 1, r * 16 + 1, 49, 14);
            }
    });
    baksteen.wrapS = baksteen.wrapT = THREE.RepeatWrapping;
    baksteen.repeat.set(0.85, 0.85);

    return {
        brick: new THREE.MeshStandardMaterial({ map: baksteen, roughness: 0.95 }),
        wit: kleur("#f4f0e2"),
        groen: kleur("#1c5242"),
        dak: kleur("#6b4438"),
        // na de verbouwing brandt het licht
        glas: verlicht
            ? kleur("#5a3c14", { emissive: "#ffb648", emissiveIntensity: 1.15, roughness: 0.3 })
            : kleur("#3d4f5c", { roughness: 0.15, metalness: 0.3 }),
        ruit: kleur("#8fb3c4", { roughness: 0.2 }),
        zwart: kleur("#22282a"),
        paneel: kleur("#b9b6ae"),
        klinker: kleur("#8f6a52"),
        stoep: kleur("#a8a294"),
        grind: kleur("#b3a588"),
        gras: kleur("#4f7038"),
        aarde: kleur("#2a2016"),
        haag: kleur("#345a2d"),
        blad: kleur("#476b34"),
        stam: kleur("#6a4c36"),
        muur: kleur("#f3ead6"),
        hout: kleur("#9a6a47"),
        grijs: kleur("#9fa4a3"),
    };
}
export type Materialen = ReturnType<typeof maakMaterialen>;

// Verzamelt vormen en voegt ze per materiaal samen, zodat het model ook op een telefoon soepel draait.
export class Bouwer {
    private bak = new Map<Mat, THREE.BufferGeometry[]>();

    voeg(geo: THREE.BufferGeometry, mat: Mat, plek = new THREE.Matrix4()) {
        const g = geo.index ? geo.toNonIndexed() : geo.clone();
        g.clearGroups();
        g.applyMatrix4(plek);
        geo.dispose();
        if (!this.bak.has(mat)) this.bak.set(mat, []);
        this.bak.get(mat)!.push(g);
    }

    /** blok van u1..u2, v1..v2 en hoogte y1..y2 */
    blok(u1: number, u2: number, v1: number, v2: number, y1: number, y2: number, mat: Mat, kantel = 0) {
        const m = new THREE.Matrix4().makeRotationZ(kantel);
        m.setPosition(X((u1 + u2) / 2), (y1 + y2) / 2, Z((v1 + v2) / 2));
        this.voeg(new THREE.BoxGeometry(Math.abs(u2 - u1), y2 - y1, Math.abs(v2 - v1)), mat, m);
    }

    /** plattegrondvorm omhoog getrokken van y1 naar y2 */
    zuil(pts: Punt[], y1: number, y2: number, mat: Mat) {
        const vorm = new THREE.Shape(pts.map(([u, v]) => new THREE.Vector2(X(u), v - 6)));
        const m = new THREE.Matrix4().makeRotationX(-Math.PI / 2);
        m.setPosition(0, y1, 0);
        this.voeg(new THREE.ExtrudeGeometry(vorm, { depth: y2 - y1, bevelEnabled: false }), mat, m);
    }

    /** ronde staaf tussen twee punten [u, y, v] */
    staaf(a: number[], b: number[], r: number, mat: Mat) {
        const A = new THREE.Vector3(X(a[0]), a[1], Z(a[2]));
        const B = new THREE.Vector3(X(b[0]), b[1], Z(b[2]));
        const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize());
        const m = new THREE.Matrix4().compose(A.clone().add(B).multiplyScalar(0.5), q, new THREE.Vector3(1, 1, 1));
        this.voeg(new THREE.CylinderGeometry(r, r, A.distanceTo(B), 6), mat, m);
    }

    hek(P: Punt[], y: number, h: number, perMeter: number, mat: Mat, r = 0.025) {
        for (let i = 0; i < P.length - 1; i++) {
            const [a, b] = [P[i], P[i + 1]];
            [y + h, y + 0.12].forEach((k) => this.staaf([a[0], k, a[1]], [b[0], k, b[1]], 0.035, mat));
            const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) * perMeter));
            for (let j = 0; j <= n; j++) {
                const u = a[0] + ((b[0] - a[0]) * j) / n;
                const v = a[1] + ((b[1] - a[1]) * j) / n;
                this.staaf([u, y, v], [u, y + h, v], r, mat);
            }
        }
    }

    /** muur met openingen op de plek van deuren [u, v, breedte] */
    muur(a: Punt, b: Punt, h: number, dik: number, mat: Mat, deuren: number[][]) {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        const e = [(b[0] - a[0]) / L, (b[1] - a[1]) / L];
        const stuk = (p: number, q: number) => {
            if (q - p < 0.05) return;
            const c = (p + q) / 2;
            const m = new THREE.Matrix4().makeRotationY(Math.atan2(e[1], e[0]));
            m.setPosition(X(a[0] + e[0] * c), h / 2, Z(a[1] + e[1] * c));
            this.voeg(new THREE.BoxGeometry(q - p, h, dik), mat, m);
        };
        let s = -dik / 2;
        deuren
            .map((d) => {
                const [x, y] = [d[0] - a[0], d[1] - a[1]];
                return { op: x * e[0] + y * e[1], naast: Math.abs(x * e[1] - y * e[0]), half: (d[2] || 0.85) / 2 };
            })
            .filter((d) => d.naast < 0.15 && d.op > 0 && d.op < L)
            .sort((p, q) => p.op - q.op)
            .forEach((d) => {
                stuk(s, d.op - d.half);
                s = d.op + d.half;
            });
        stuk(s, L + dik / 2);
    }

    klaar() {
        const groep = new THREE.Group();
        this.bak.forEach((geos, mat) => {
            const mesh = new THREE.Mesh(mergeGeometries(geos), mat);
            mesh.castShadow = mesh.receiveShadow = true;
            groep.add(mesh);
            geos.forEach((g) => g.dispose());
        });
        this.bak.clear();
        return groep;
    }
}
