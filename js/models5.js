// Models for heroes 65–66.
import * as THREE from 'three';
import { M, G, add, grp, GLOW, rig, eyes, cape, robe, hair, face } from './models.js';

export const FIFTH_WEAPONS = {
  // a wooden gauntlet grown from a root, three curved thorn claws
  thornclaw(c) {
    const g = new THREE.Group();
    const wood = M('#4a3220', { r: 0.9 });
    add(g, G.cyl(0.055, 0.06, 0.16, 7), wood, [0, -0.02, 0]);
    for (let i = 0; i < 3; i++) add(g, G.tor(0.058, 0.01, 4, 10), M('#6ab04a', { r: 0.8 }), [0, -0.07 + i * 0.05, 0], [Math.PI / 2, 0, i * 0.7]);
    for (let i = 0; i < 3; i++) {
      const cl = grp(g, [(i - 1) * 0.035, 0.07, 0.03], [0.35, 0, (i - 1) * 0.12]);
      add(cl, G.cone(0.02, 0.17, 4), M('#e8dcc0', { r: 0.4 }), [0, 0.08, 0]);
      add(cl, G.cone(0.012, 0.09, 4), M('#2e5a22', { r: 0.6 }), [0, 0.2, 0.02], [0.6, 0, 0]);
    }
    add(g, G.oct(0.022), GLOW('#9aff7a', 2.4), [0, 0.01, 0.06]);
    return g;
  },
  // a long haft with a bronze bell hung at the head, rope-wrapped grip
  bellhammer(c) {
    const g = new THREE.Group();
    const wood = M('#5a4026', { r: 0.85 }), bronze = M('#c08a3a', { m: 0.9, r: 0.32 });
    add(g, G.cyl(0.03, 0.034, 1.25, 8), wood, [0, 0.35, 0]);
    for (let i = 0; i < 6; i++) add(g, G.tor(0.036, 0.008, 4, 10), M('#d8c8a0', { r: 0.95 }), [0, -0.05 + i * 0.04, 0], [Math.PI / 2, 0, 0]);
    // yoke and bell
    add(g, G.box(0.3, 0.06, 0.08), bronze, [0, 0.98, 0]);
    const bell = grp(g, [0, 0.94, 0]);
    add(bell, G.lathe([[0.02, 0], [0.07, -0.02], [0.1, -0.1], [0.13, -0.22], [0.19, -0.3], [0.2, -0.33]], 14), M('#b8803a', { m: 0.9, r: 0.3, ds: true }), [0, 0, 0]);
    add(bell, G.tor(0.19, 0.012, 4, 20), bronze, [0, -0.31, 0], [Math.PI / 2, 0, 0]);
    add(bell, G.ico(0.035, 1), GLOW('#ffe6a8', 2.2), [0, -0.27, 0]);
    for (let i = 0; i < 6; i++) add(bell, G.box(0.02, 0.05, 0.004), GLOW('#ffd27a', 1.6), [Math.cos(i * 1.05) * 0.125, -0.17, Math.sin(i * 1.05) * 0.125], [0, -i * 1.05, 0]);
    add(g, G.cone(0.03, 0.1, 6), bronze, [0, -0.33, 0], [Math.PI, 0, 0]);
    return g;
  },
};

export const FIFTH_BUILDERS = {
  // Raena: a lean huntress under a panther pelt, thorn vines up her arms
  thornpanther() {
    const c = { cloth: '#2a3a22', torso: '#34462a', metal: '#8a7a5a', glow: '#7be06a', skin: '#b88a66', leg: '#22301c', arm: '#b88a66', fore: '#34462a', hand: '#4a3220', pelvis: '#22301c', claw: '#e8dcc0' };
    const P = rig({ c, h: 1.0, bw: 0.82, lw: 0.86, pose: 'claws' });
    const pelt = M('#1e1a1c', { r: 0.95 }), spot = M('#3a3236', { r: 0.95 }), leaf = M('#5a9a3a', { r: 0.8, ds: true });
    // leather wraps and a leaf skirt
    add(P.spine, G.box(0.34, 0.22, 0.2), M('#3a2a1c', { r: 0.9 }), [0, 0.36, 0.02]);
    add(P.spine, G.box(0.36, 0.035, 0.22), M('#6a4a2a', { r: 0.8 }), [0, 0.24, 0.02]);
    for (let i = 0; i < 12; i++) { const a = -Math.PI + (i / 12) * Math.PI * 2; add(P.hips, G.box(0.08, 0.24, 0.01), i % 3 ? leaf : M('#3a6a2a', { r: 0.8, ds: true }), [Math.sin(a) * 0.19, -0.14, Math.cos(a) * 0.15], [0.12, a, 0]); }
    // pelt over the back: a long tail and spotted hide
    const back = grp(P.spine, [0, 0.42, -0.12]);
    add(back, G.box(0.36, 0.5, 0.04), pelt, [0, -0.08, 0], [0.12, 0, 0]);
    for (let i = 0; i < 6; i++) add(back, G.ico(0.03, 0), spot, [Math.cos(i * 1.7) * 0.12, -0.05 - (i % 3) * 0.12, -0.025], [0, 0, 0], [1, 1, 0.3]);
    let seg = grp(P.hips, [0, -0.05, -0.15], [1.1, 0, 0]); const tail = [];
    for (let i = 0; i < 6; i++) { add(seg, G.cyl(0.035 - i * 0.004, 0.04 - i * 0.004, 0.14, 6), pelt, [0, 0.07, 0]); const n = grp(seg, [0, 0.13, 0], [0.18, 0, 0]); tail.push(n); seg = n; }
    P.update.push((t) => tail.forEach((g, i) => { g.rotation.z = Math.sin(t * 2.2 - i * 0.55) * 0.22; }));
    // thorn vines wound up both arms
    for (const fore of [P.elR, P.elL, P.shR, P.shL]) {
      if (!fore) continue;
      for (let i = 0; i < 3; i++) { add(fore, G.tor(0.06, 0.009, 4, 10), M('#3a6a2a', { r: 0.8 }), [0, -0.05 - i * 0.07, 0], [Math.PI / 2 + 0.3, 0, i * 0.9]); add(fore, G.cone(0.008, 0.04, 3), M('#e8dcc0'), [0.06, -0.06 - i * 0.07, 0], [0, 0, -1.3]); }
    }
    // head: the panther's skull and ears worn as a hood, green eyes in the shadow
    const h = P.head;
    face(h, c.skin, '#9aff7a', { brow: true });
    hair(h, '#1a1410', 'long');
    const hood = grp(h, [0, 0.06, -0.01]);
    add(hood, G.ico(0.165, 1), pelt, [0, 0.02, -0.02], [0, 0, 0], [1.05, 0.9, 1.12]);
    add(hood, G.box(0.17, 0.06, 0.14), pelt, [0, 0.07, 0.12], [0.25, 0, 0]);       // brow of the panther head
    for (const s of [-1, 1]) {
      add(hood, G.cone(0.04, 0.09, 4), pelt, [s * 0.1, 0.15, 0.02], [0, 0, s * -0.3]);
      add(hood, G.cone(0.01, 0.05, 3), M('#f0e8d8'), [s * 0.04, 0.03, 0.19], [Math.PI, 0, 0]);     // fangs over the brow
      add(hood, G.oct(0.014), GLOW('#9aff7a', 2.2), [s * 0.055, 0.1, 0.18]);                      // the pelt's dead eyes still glint
    }
    for (let i = 0; i < 3; i++) add(h, G.box(0.05, 0.004, 0.01), M('#3a6a2a'), [-0.06 + i * 0.012, -0.01 - i * 0.012, 0.12], [0, 0, 0.6]); // war paint
    const wR = FIFTH_WEAPONS.thornclaw(c), wL = FIFTH_WEAPONS.thornclaw(c);
    P.handR.add(wR); wR.rotation.x = Math.PI; P.handL.add(wL); wL.rotation.x = Math.PI;
    P.weaponR = wR; P.weaponL = wL;
    // fireflies that follow her
    const flies = grp(P.root, [0, 1.2, 0]); const fl = [];
    for (let i = 0; i < 4; i++) fl.push(add(flies, G.oct(0.014), GLOW('#c8ff8a', 3), [0, 0, 0]));
    P.update.push((t) => fl.forEach((f, i) => { const a = t * (0.7 + i * 0.2) + i * 1.6; f.position.set(Math.cos(a) * 0.5, Math.sin(t * 1.3 + i) * 0.35, Math.sin(a) * 0.4); f.visible = Math.sin(t * 3 + i * 2) > -0.6; }));
    return P;
  },

  // Hadel: a broad monk in grey and gold, prayer beads, a bell slung on his hammer
  bellmonk() {
    const c = { cloth: '#6a6460', torso: '#7a726a', metal: '#c08a3a', glow: '#ffd27a', skin: '#d8b08a', leg: '#4a4440', arm: '#7a726a', fore: '#d8b08a', hand: '#d8b08a', pelvis: '#4a4440' };
    const P = rig({ c, h: 1.06, bw: 1.22, lw: 1.12, pose: 'twohand' });
    robe(P, '#6a6460', '#c08a3a', 0.4, 0.98);
    // tabard with a bell sigil, a rope belt and a big string of prayer beads
    add(P.spine, G.box(0.26, 0.5, 0.03), M('#e8dcc0', { r: 0.9 }), [0, 0.22, 0.16]);
    add(P.spine, G.tor(0.05, 0.012, 4, 12), GLOW('#ffd27a', 1.6), [0, 0.32, 0.18]);
    add(P.spine, G.cone(0.04, 0.06, 8), M('#c08a3a', { m: 0.9, r: 0.3 }), [0, 0.3, 0.18], [Math.PI / 2, 0, 0]);
    add(P.hips, G.tor(0.21, 0.022, 5, 16), M('#d8c8a0', { r: 0.95 }), [0, 0.02, 0], [Math.PI / 2, 0, 0], [1, 0.8, 1]);
    for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; add(P.spine, G.ico(0.028, 0), M(i % 6 ? '#5a3a22' : '#c08a3a', { r: 0.5, m: i % 6 ? 0 : 0.8 }), [Math.sin(a) * 0.2, 0.5 - Math.cos(a) * 0.22 + 0.15, Math.cos(a) * 0.17 + 0.02]); }
    // broad shoulders with folded mantle and small hanging bells
    for (const s of [-1, 1]) {
      const sh = grp(s < 0 ? P.shL : P.shR, [s * 0.04, 0.08, 0]);
      add(sh, G.ico(0.12, 1), M('#5a544e', { r: 0.95 }), [0, 0, 0], [0, 0, 0], [1.3, 0.7, 1.15]);
      add(sh, G.cyl(0.004, 0.004, 0.1, 3), M('#d8c8a0'), [s * 0.1, -0.08, 0.05]);
      add(sh, G.lathe([[0.005, 0], [0.025, -0.02], [0.035, -0.05]], 8), M('#c08a3a', { m: 0.9, r: 0.3, ds: true }), [s * 0.1, -0.13, 0.05]);
    }
    cape(P, '#5a544e', 0.9, 0.5, false, 0.52);
    // head: shaved, a kindly heavy brow and beard, a gold mark on the forehead
    const h = P.head;
    face(h, c.skin, '#4a3a2a', { brow: true });
    add(h, G.ico(0.14, 1), M('#d8b08a', { r: 0.7 }), [0, 0.04, -0.01], [0, 0, 0], [1, 0.92, 1.05]);
    add(h, G.box(0.16, 0.1, 0.06), M('#8a8078', { r: 0.95 }), [0, -0.09, 0.1], [0.2, 0, 0]);   // beard
    add(h, G.cone(0.05, 0.1, 6), M('#8a8078', { r: 0.95 }), [0, -0.17, 0.11], [Math.PI, 0, 0]);
    add(h, G.box(0.03, 0.03, 0.01), GLOW('#ffd27a', 2), [0, 0.07, 0.135], [0, 0, Math.PI / 4]);
    const w = FIFTH_WEAPONS.bellhammer(c);
    P.handR.add(w); w.rotation.set(2.45, 0, 0); w.position.set(0, -0.05, 0.02); P.weaponR = w;
    // the bell sways on its yoke
    const bell = w.children.find(o => o.isGroup);
    if (bell) P.update.push((t) => { bell.rotation.z = Math.sin(t * 2.4) * 0.12; bell.rotation.x = Math.sin(t * 1.7) * 0.08; });
    return P;
  },
};
