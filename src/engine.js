// ============================================================
//  ENGINE — memutar STORY seperti video.
//
//  Koordinat naskah = "piksel dunia". Tinggi dunia 108, tanah di y = 90.
//  Adegan biasa lebarnya 192. Adegan `split` lebarnya 384:
//    sisi KIRI  = x 0..192   (kamera A)
//    sisi KANAN = x 192..384 (kamera B)
//
//  Format:
//    'h' = 16:9 (960x540)  -> split kiri | kanan
//    'v' = 9:16 (540x960)  -> split atas / bawah
//  Zoom di naskah relatif: zoom 1 = tinggi dunia pas memenuhi layar.
//
//  Kamera:
//    A, B : kamera dunia (zoom, geser, selalu "bernapas" pelan)
//    UI   : diam — narasi, hook, kartu, label sisi
// ============================================================

const W = 192, H = 108, S = 5, GROUND = 90;
const FONT = '"Press Start 2P", monospace';
const INK = 0x1a1c2c;

const SKIES = {
  day:    { bands: ['#5fcde4', '#74d4e8', '#8fdcec', '#a8e4f0', '#c4eef5'], hillFar: '#73c48f', hillNear: '#38b764', grass: '#38b764', dirt: '#8b5a2b', body: 'sun', bodyY: 18, clouds: true },
  sunset: { bands: ['#3b2a5c', '#5d3270', '#9a3f6e', '#d9576b', '#f39a5c', '#f8c86a'], hillFar: '#7a3b6e', hillNear: '#3b2a5c', grass: '#257179', dirt: '#5d3a1a', body: 'sun', bodyY: 58, clouds: true },
  night:  { bands: ['#0b0f2a', '#11163a', '#161d48', '#1d2552', '#29366f'], hillFar: '#1d2552', hillNear: '#141a3d', grass: '#1f4d4f', dirt: '#3a2614', body: 'moon', bodyY: 16, stars: true },
  dawn:   { bands: ['#29366f', '#3b5dc9', '#7a8fd9', '#d9a3c4', '#f8d3a0'], hillFar: '#5a7fa8', hillNear: '#2f6b5c', grass: '#38b764', dirt: '#8b5a2b', body: 'sun', bodyY: 66, clouds: true },
  space:  { bands: ['#05060f', '#070917', '#0a0d20', '#0d1129'], stars: true, noGround: true, camBg: '#05060f' },
  indoor: { bands: ['#2b2f45'], noGround: true, camBg: '#2b2f45', tiles: true },
  rumah:  { bands: ['#b59c72'], noGround: true, camBg: '#2a2030', room: true },   // ruang makan malam: dinding hangat, lis kayu, lantai tegel
  ocean:  { bands: ['#2f6fbf', '#2c69b8', '#2a64b0', '#285fa8'], noGround: true, waves: true, camBg: '#2a64b0' },
  map:    { bands: ['#3fae5f'], noGround: true, camBg: '#2f9150' },
  image:  { bands: ['#1a1c2c'], noGround: true, camBg: '#1a1c2c' },   // latar dari bgImage
  beach:  { bands: ['#5fcde4', '#74d4e8', '#8fdcec', '#a8e4f0', '#c4eef5'], sea: true, grass: '#e4d3a8', dirt: '#d9c08c', body: 'sun', bodyY: 18, clouds: true },
  deep:   { bands: ['#14365e', '#102d50', '#0c2442', '#091c35'], grass: '#c2a36b', dirt: '#9c7f4e', noHills: true, bubbles: true, camBg: '#091c35' },
};

const MOVIE_OPTS = { format: 'h', chapter: null };
const SFX_NAMES = ['pop', 'tick', 'notif', 'kaching', 'stamp', 'coin', 'buzz', 'scratch', 'success', 'gunting', 'tetes', 'jangkrik', 'ombak'];
const MUSIC_VOL = 0.22, SFX_VOL = 0.55;
const ceritaBaru = () => !!(STORY.pikiran || STORY.sekolah || STORY.paylater2 || STORY.judol);   // aturan tata layar cerita bersuara asli (baca-pikiran, sekolah-libur); cerita lama tidak berubah

class Movie extends Phaser.Scene {
  constructor() { super('movie'); }

  create() {
    buildTextures(this);
    buildCityTextures(this);
    if (typeof buildWarTextures === 'function') buildWarTextures(this);
    if (typeof buildMoneyTextures === 'function') buildMoneyTextures(this);
    if (typeof buildPolitikTextures === 'function') buildPolitikTextures(this);
    if (typeof buildMapTextures === 'function') buildMapTextures(this);
    if (typeof buildRumahTextures === 'function') buildRumahTextures(this);
    if (typeof buildSpbuTextures === 'function') buildSpbuTextures(this);
    if (typeof buildRupiahExtraTextures === 'function') buildRupiahExtraTextures(this);
    if (typeof buildAturanTextures === 'function') buildAturanTextures(this);
    if (typeof buildTA2Textures === 'function') buildTA2Textures(this);
    if (typeof buildFaceTextures === 'function') buildFaceTextures(this);
    if (typeof build2045Textures === 'function') build2045Textures(this);
    if (typeof buildNyamukTextures === 'function') buildNyamukTextures(this);   // tanpa-nyamuk: cast ny_* (sudah detail, tidak di-HD otomatis) + properti nyp_*
    if (STORY.pikiran && typeof buildPikiranTextures === 'function') buildPikiranTextures(this);   // baca-pikiran: hanya cerita ber-`pikiran: true`
    if (STORY.sekolah && typeof buildSekolahTextures === 'function') buildSekolahTextures(this);   // sekolah-libur: hanya cerita ber-`sekolah: true`
    if (STORY.paylater2 && typeof buildPaylaterTextures === 'function') buildPaylaterTextures(this);   // paylater-2: hanya cerita ber-`paylater2: true`
    if (STORY.judol && typeof buildJudolTextures === 'function') buildJudolTextures(this);   // balik-layar-judol: hanya cerita ber-`judol: true`
    if (STORY.hd || /[?&]hd=1/.test(location.search)) this.applyHD();     // ?hd=1: pratinjau HD untuk cerita lama
    this.run = (this.run || 0) + 1;
    this.V = MOVIE_OPTS.format === 'v';
    this.GW = this.scale.width;
    this.GH = this.scale.height;
    this.world = [];
    this.actors = {}; this.critters = [];
    this.bikes = [];
    this.smokers = [];
    this.labels = [];
    this.cards = [];
    this.badges = [[], []];
    this.tags = [];
    this.routes = {};
    this.extras = [];
    this.sceneW = W;
    this.split = false;

    // --- kamera ---
    const camA = this.cameras.main;
    camA.setBackgroundColor('#000000');
    ['B', 'ui'].forEach(n => { const c = this.cameras.getCamera(n); if (c) this.cameras.remove(c); });
    const camB = this.cameras.add(0, 0, this.GW, this.GH, false, 'B');
    camB.setBackgroundColor('#000000');
    this.uiCam = this.cameras.add(0, 0, this.GW, this.GH, false, 'ui');
    this.ctl = [
      { cam: camA, x: W / 2, y: H / 2, z: 1, region: [0, W], vp: { x: 0, y: 0, w: this.GW, h: this.GH }, phase: 0 },
      { cam: camB, x: W * 1.5, y: H / 2, z: 1, region: [W, 2 * W], vp: { x: this.GW, y: 0, w: 0, h: this.GH }, phase: 2 },
    ];

    // garis pemisah layar terbelah + tirai hitam transisi (UI)
    this.divider = this.uobj(this.add.rectangle(0, 0, 1, 1, 0xf4f4f4).setOrigin(0.5).setDepth(105), true);
    this.curtain = this.uobj(this.add.rectangle(0, 0, this.GW, this.GH, 0x000000, 1).setOrigin(0).setDepth(1000), true);

    this.sound.stopAll();
    this.loadImages().then(() => this.loadVoiceOver()).then(() => this.playStory(this.run));
  }

  // ---------- sprite HD (STORY.hd = true) ----------
  // Tokoh & bangunan versi detail (src/sprites-hd*.js) menggantikan sprite lama DENGAN KUNCI YANG SAMA.
  // Bingkai teksturnya dilaporkan berukuran lama (HD × 0,4), jadi skala, posisi, label & animasi tidak berubah;
  // hanya pikselnya yang 2,5× lebih rapat. Video lama (tanpa STORY.hd) tetap memakai sprite lama.
  applyHD() {
    if (this.renderer.type !== Phaser.WEBGL) return;                       // trik bingkai hanya untuk WebGL
    if (typeof buildTokohHDTextures === 'function') buildTokohHDTextures(this);
    if (typeof buildPetaHDTextures === 'function') buildPetaHDTextures(this);
    if (typeof buildDekatHDTextures === 'function') buildDekatHDTextures(this);
    if (typeof buildUmumHDTextures === 'function') buildUmumHDTextures(this);
    const done = this.game.hdSwapped = this.game.hdSwapped || new Set();
    this.hdMap = this.hdMap || {};
    const pairs = [];
    Object.keys(CHARACTERS).forEach(n => [0, 1, 2].forEach(i => pairs.push([`${n}_${i}`, `${n}_hd_${i}`])));
    this.textures.getTextureKeys().filter(k => k.endsWith('_hd')).forEach(k => pairs.push([k.slice(0, -3), k]));
    const walkers = new Set();
    for (const [lo, hd] of pairs) {
      if (!this.textures.exists(lo) || !this.textures.exists(hd)) continue;
      this.hdMap[lo] = hd;
      if (done.has(lo)) continue;
      if (!this.textures.exists(`${lo}__lo`)) {                            // salinan sprite lama (untuk frame cangkul dll.)
        const old = this.textures.get(lo).getSourceImage(), cp = document.createElement('canvas');
        cp.width = old.width; cp.height = old.height; cp.getContext('2d').drawImage(old, 0, 0);
        this.textures.addCanvas(`${lo}__lo`, cp);
      }
      const cv = this.textures.get(hd).getSourceImage();
      this.textures.remove(lo);
      const f = this.textures.addCanvas(lo, cv).get();
      f.setSize(cv.width * HD_SCALE, cv.height * HD_SCALE, 0, 0);
      f.u0 = 0; f.v0 = 0; f.u1 = 1; f.v1 = 1;                             // seluruh gambar HD digambar ke bingkai berukuran lama
      done.add(lo);
      const m = lo.match(/^(.*)_[0-2]$/); if (m && CHARACTERS[m[1]]) walkers.add(m[1]);
    }
    walkers.forEach(n => {
      if (this.anims.exists(`${n}_walk`)) this.anims.remove(`${n}_walk`);
      this.anims.create({ key: `${n}_walk`, frames: [1, 0, 2, 0].map(i => ({ key: `${n}_${i}` })), frameRate: 8, repeat: -1 });
    });
    // sisanya (belum ada versi buatan tangan): HD otomatis 5x (src/sprites-hd-auto.js) — kecuali wajah/potret besar
    if (typeof autoHDCanvas !== 'function') return;
    const skip = k => /^__|^(bg|fg)$|__lo$|_hd(_\d)?$|^face_|^bust_|^nyt?_|^bpb?_|^sl_|^pl_/.test(k) || done.has(k) || this.hdMap[k];
    const swapped = new Set();
    for (const k of this.textures.getTextureKeys()) {
      if (skip(k)) continue;
      const src = this.textures.get(k).getSourceImage();
      if (!src || !src.width || src.width > 200 || src.height > 200 || this.textures.get(k).frameTotal > 2) continue;
      const cv = autoHDCanvas(src), w = src.width, h = src.height;
      this.textures.remove(k);
      const f = this.textures.addCanvas(k, cv).get();
      f.setSize(w, h, 0, 0); f.u0 = 0; f.v0 = 0; f.u1 = 1; f.v1 = 1;
      done.add(k); swapped.add(k);
    }
    this.anims.anims.getArray().forEach(a => {                                 // animasi yang memakai tekstur tertukar: buat ulang
      if (!a.frames.some(fr => swapped.has(fr.textureKey))) return;
      const cfg = { key: a.key, frames: a.frames.map(fr => ({ key: fr.textureKey })), frameRate: a.frameRate, repeat: a.repeat };
      this.anims.remove(a.key); this.anims.create(cfg);
    });
  }

  // ---------- gambar PNG luar (mis. hasil Nano Banana) ----------
  // STORY.images = { kunci: 'path.png' }. Tokoh: kunci <nama>_0/_1/_2 -> animasi <nama>_walk otomatis.
  // Gambar besar: kecilkan lewat `scale` aktor/prop (mis. 0.16). Latar: adegan `bgImage` / `bgImageB` (sisi kanan).
  loadImages() {
    const imgs = STORY.images || {};
    this.imgLoaded = this.imgLoaded || new Set();
    const keys = Object.keys(imgs).filter(k => !this.imgLoaded.has(k));
    if (!keys.length) return Promise.resolve();
    keys.forEach(k => {   // gambar luar menggantikan sprite bawaan dengan nama sama (mis. raka_0)
      if (this.textures.exists(k)) this.textures.remove(k);
      const n = k.replace(/_\d$/, '');
      if (n !== k && this.anims.exists(`${n}_walk`)) this.anims.remove(`${n}_walk`);
      this.load.image(k, imgs[k]); this.imgLoaded.add(k);
    });
    return new Promise(res => {
      this.load.once('complete', () => {
        if (STORY.imageSmooth) keys.forEach(k => this.textures.exists(k) && this.textures.get(k).setFilter(Phaser.Textures.FilterMode.LINEAR));   // default: piksel tajam
        new Set(keys.filter(k => /_0$/.test(k)).map(k => k.slice(0, -2))).forEach(n => {
          const fr = [1, 0, 2, 0].filter(i => this.textures.exists(`${n}_${i}`));
          if (!this.anims.exists(`${n}_walk`) && fr.length > 1) this.anims.create({ key: `${n}_walk`, frames: fr.map(i => ({ key: `${n}_${i}` })), frameRate: 8, repeat: -1 });
        });
        res();
      });
      this.load.start();
    });
  }

  // ---------- voice over ----------
  // STORY.audioDir berisi <id>.mp3 + manifest.json (durasi). Langkah dengan `vo: '<id>'`
  // memutar audionya, dan lamanya langkah mengikuti durasi suara.
  loadVoiceOver() {
    this.voDur = this.voDur || {};
    const dir = STORY.audioDir;
    const keys = [];
    const walk = st => { if (st.together) st.together.forEach(walk); else if (st.vo) keys.push(st.vo); };
    this.sequence().forEach(sc => (sc.steps || []).forEach(walk));
    if (!dir || !keys.length) return Promise.resolve();
    return fetch(`${dir}/manifest.json`).then(r => r.json()).catch(() => ({})).then(man => {
      Object.assign(this.voDur, man);
      const need = keys.filter(k => man[k] !== undefined && !this.cache.audio.exists(`vo-${k}`));
      need.forEach(k => this.load.audio(`vo-${k}`, `${dir}/${k}.mp3`));
      // musik & efek suara (opsional): STORY.sfx = true -> audio/<cerita>/sfx/*.mp3
      if (STORY.sfx) SFX_NAMES.concat(STORY.sfxTambah || [], 'music').forEach(n => { if (!this.cache.audio.exists(`sfx-${n}`)) this.load.audio(`sfx-${n}`, `${STORY.sfxDir || 'audio/_shared/sfx'}/${n}.mp3`); });
      if (!this.load.list.size) return;
      return new Promise(res => { this.load.once('complete', res); this.load.start(); });
    });
  }

  // putar suara; kembalikan durasinya (ms) atau 0 kalau tidak ada
  playVO(st) {
    if (!st.vo || this.voDur[st.vo] === undefined) return 0;
    if (this.cache.audio.exists(`vo-${st.vo}`)) this.sound.play(`vo-${st.vo}`);
    const ms = this.voDur[st.vo] * 1000; this.voHabis = this.time.now + ms;
    if (this.music && !this.musicOff) {   // musik mengecil saat narasi
      this.tweens.killTweensOf(this.music);
      this.tweens.add({ targets: this.music, volume: MUSIC_VOL * 0.45 * (this.tipis ?? 1), duration: 150 });
      this.time.delayedCall(ms, () => this.music && !this.musicOff && this.tweens.add({ targets: this.music, volume: MUSIC_VOL * (this.tipis ?? 1), duration: 500 }));
    }
    return ms;
  }

  sfx(name, vol = 1) {
    if (STORY.sfx && this.cache.audio.exists(`sfx-${name}`)) this.sound.play(`sfx-${name}`, { volume: SFX_VOL * vol });
  }

  // ---------- registrasi objek ke kamera ----------
  wobj(obj) { this.world.push(obj); this.uiCam.ignore(obj); return obj; }
  uobj(obj, persist) {
    if (!persist) this.world.push(obj);
    this.ctl[0].cam.ignore(obj); this.ctl[1].cam.ignore(obj);
    return obj;
  }

  // ---------- helper ----------
  alive(run) { return run === this.run; }
  wait(ms) { return new Promise(res => this.time.delayedCall(ms, res)); }
  tween(cfg) { return new Promise(res => this.tweens.add({ ...cfg, onComplete: () => res() })); }
  fade(out, ms = 600) { return this.tween({ targets: this.curtain, alpha: out ? 1 : 0, duration: ms }); }
  sideIdx(side) { return side === 'right' ? 1 : 0; }
  ctlForX(wx) { return (this.split && wx >= W) ? this.ctl[1] : this.ctl[0]; }

  toScreen(c, wx, wy) {
    const cam = c.cam, v = cam.worldView;
    return { x: cam.x + (wx - v.x) * cam.zoom, y: cam.y + (wy - v.y) * cam.zoom };
  }

  // Tata letak teks per format
  layout() {
    const { GW, GH, V, split } = this;
    return {
      capSize: V ? 24 : 20,
      capW: GW - (V ? 48 : 120),
      capY: V ? (split && this.mode === 'both' && !this.vSwap() ? GH / 2 : GH * 0.76) : (this.captionTop ? 70 : GH - 70),
      hookSize: V ? 30 : 28,
      hookY: V ? GH * 0.18 : GH * 0.2,
      tagSize: STORY.bigTags ? (V ? 24 : 18) : (V ? 14 : 13),
      cardTitle: V ? 20 : 18,
      cardItem: V ? 17 : 16,
    };
  }

  // ---------- urutan adegan ----------
  // potongan: 'short' bila satu bab diputar sendiri (#cerita--v--bab-3), kecuali #...--bab-3--long (tinjau versi long satu bab)
  cut() { return MOVIE_OPTS.chapter && !MOVIE_OPTS.longCut ? 'short' : 'long'; }
  sequence() {
    if (!STORY.chapters) return STORY.scenes;
    const keep = sc => !sc.only || sc.only === this.cut();          // adegan utuh khusus long/short: { only: 'long', ... }
    const ch = MOVIE_OPTS.chapter && STORY.chapters.find(c => c.id === MOVIE_OPTS.chapter);
    if (ch) return ch.scenes.filter(keep);
    // long form: adegan pertama tiap bab diberi kartu bab (STORY.chapterCards: false -> tanpa kartu judul bab)
    const n = STORY.chapters.length;
    const body = STORY.chapters.flatMap((c, i) => c.scenes.filter(keep).map((sc, k) => (k || STORY.chapterCards === false ? sc : { ...sc, _chapter: `BAB ${i + 1}/${n} · ${c.title}` })));
    return [...(STORY.intro || []), ...body, ...(STORY.outro || [])];
  }

  async playStory(run) {
    const scenes = this.sequence();
    this.music = null; this.musicOff = false;
    if (STORY.sfx && this.cache.audio.exists('sfx-music')) {
      this.music = this.sound.add('sfx-music', { loop: true, volume: 0 });
      this.music.play();
      this.tweens.add({ targets: this.music, volume: MUSIC_VOL, duration: 1200 });
    }
    for (let i = 0; i < scenes.length; i++) {
      if (!this.alive(run)) return;
      const sc = scenes[i];
      this.game.events.emit('movie-scene', i + 1, scenes.length);
      // awan berdekatan terasa berulang: jika < STORY.cloudGap (10 dtk) dari awan terakhir -> transisi 'zoom' (menyelam)
      let tr = sc.transition;
      if (tr === 'clouds' && i > 0 && this.lastCloudAt !== undefined && this.time.now - this.lastCloudAt < (STORY.cloudGap ?? 10000)) tr = 'zoom';
      // 'hard' (opsional, video baru): potong keras tanpa redup/hitam + sentakan kamera kecil
      const quick = tr === 'cut' || tr === 'swipe' || tr === 'hard' || tr === 'sambung';   // 'sambung' (opsional): gambar awal sama dengan akhir adegan lama, ganti tanpa tanda apa pun
      if (i > 0) {
        if (tr === 'zoom' || tr === 'clouds') this.ctl.forEach(c => this.tweens.add({ targets: c, z: c.z * 2.5, duration: tr === 'clouds' && STORY.awanCepat ? 400 : 600, ease: 'Quad.easeIn' }));
        if (tr === 'clouds') await this.cloudCover(true);
        else if (tr === 'swipe') await this.swipe(true);
        else if (tr === 'hard' || tr === 'sambung') { /* tanpa redup */ }
        else await this.fade(true, quick ? 250 : (tr === 'zoom' ? 450 : 600));
      }
      this.buildScene(sc);
      if (tr === 'zoom') {
        this.ctl.forEach(c => { const z = c.z; c.z = z * 2.5; this.tweens.add({ targets: c, z, duration: 1000, ease: 'Quad.easeOut' }); });
      }
      if (tr === 'clouds' && i > 0) { this.cloudCover(false); this.lastCloudAt = this.time.now; }
      else if (tr === 'swipe' && i > 0) {   // sapuan: panel menyapu keluar + kamera sedikit mundur (tanpa layar hitam)
        this.swipe(false, sc.sapu);
        if (!sc.sapu) this.ctl.forEach(c => { const z = c.z; c.z = z * 1.18; this.tweens.add({ targets: c, z, duration: 700, ease: 'Quad.easeOut' }); });
      }
      else if (tr === 'hard' && i > 0) {
        this.ctl.forEach(c => { const z = c.z; c.z = z * 1.1; this.tweens.add({ targets: c, z, duration: 450, ease: 'Quad.easeOut' }); });
      }
      else if (tr === 'sambung' && i > 0) { /* gambar menyambung */ }
      else if ((STORY.sekolah || STORY.paylater2) && (tr === 'hard' || tr === 'sambung' || (STORY.paylater2 && tr === 'swipe'))) this.curtain.setAlpha(0);   // adegan pembuka langsung terang (tanpa redup dari hitam)
      else this.fade(false, i === 0 ? 250 : (quick ? 250 : 600));
      if (sc._chapter && STORY.chapters.length > 1) this.chapterCard(sc._chapter);
      if (ceritaBaru() && i === 0) for (let f = 0; f < (document.body.classList.contains('recording') ? 40 : 6); f++) await this.wait(30);   // tunggu gambar tampil (dan perekam siap) dulu, baru suara; awalnya dipangkas tools/render.sh
      else if (tr === 'clouds' && STORY.awanCepat) { /* suara jembatan mulai saat awan membuka */ }
      else if (!ceritaBaru() || !quick) await this.wait(i === 0 || quick ? 100 : 300);
      for (const step of sc.steps || []) {
        if (!this.alive(run)) return;
        await this.runStep(step, run);
      }
      // jeda "napas" sebelum pindah adegan, supaya kata terakhir tidak terpotong
      await this.wait(sc.endPause ?? STORY.endPause ?? 500);
    }
    if (!this.alive(run)) return;
    if (this.music) this.tweens.add({ targets: this.music, volume: 0, duration: 700 });
    await this.fade(true, 700);
    if (this.music) this.music.stop();
    this.game.events.emit('movie-end');
  }

  async runStep(st, run) {
    if (!this.alive(run)) return;
    // 9:16 vSwap + fokus 'both': layar mengikuti sisi yang sedang dibicarakan (tokoh/label/benda yang disentuh langkah ini)
    if (this.split && this.vSwap() && this.mode === 'both' && !(st.only && st.only !== this.cut())) {
      const id = ['glow', 'emote', 'tag', 'pop', 'show', 'jump', 'say', 'dialog', 'move', 'swap', 'encok', 'exit', 'enter'].map(k => st[k]).find(v => typeof v === 'string');
      const a = id && this.actors[id];
      const side = a ? (a.spr.x >= W * S ? 1 : 0) : ('label' in st && typeof st.x === 'number' ? (st.x >= W ? 1 : 0) : (st.side ? this.sideIdx(st.side) : null));
      if (side !== null && side !== (this.vSide || 0)) {
        this.vSide = side;
        const vps = this.viewports('both');
        this.ctl.forEach((c, i) => this.tweens.add({ targets: c.vp, ...vps[i], duration: 420, ease: 'Cubic.easeInOut' }));
      }
    }
    // only: 'long' (kompilasi) | 'short' (satu bab saja, mis. #cerita--v--bab-3)
    if (st.only && st.only !== this.cut()) return;
    if ('quote' in st) return this.quoteCard(st);
    // --- aksi hook (opsional, video baru) ---
    // { poof: ['id', 'awalan*'], stagger } -> benda meletus serentak jadi kepulan (sfx pop berantai)
    if ('poof' in st) return this.poof(st);
    // { strike: true } -> coret label terakhir (garis merah)
    if ('strike' in st) return this.strike(st);
    // { counter: 'JUDUL', value: 160, unit: ' RIBU+', src: '2025 · SUMBER' } -> kartu angka besar; { count: 0, dur, unit, final, src, srcColor } -> hitung
    if ('counter' in st) return this.counter(st);
    if ('count' in st) return this.count(st);
    // { link: ['idA', 'idB'], color } -> garis (jaring makanan) antar benda, ikut bergerak; { unlink: true } -> semua garis putus
    if ('link' in st) return this.link(st);
    if ('unlink' in st) return this.unlink(st);
    // { music: false } -> musik berhenti; { music: true } -> musik kembali
    if ('music' in st) {
      this.musicOff = !st.music; if (st.tipis !== undefined) this.tipis = st.tipis;   // { music: true, tipis: 0.4 } (opsional): musik lebih tipis sampai diubah lagi
      if (this.music) { this.tweens.killTweensOf(this.music); const sisa = STORY.musikIkut && st.music ? (this.voHabis || 0) - this.time.now : 0;   // STORY.musikIkut (opsional): musik yang dinyalakan di tengah narasi tetap kecil, baru penuh setelah kalimat selesai
        this.tweens.add({ targets: this.music, volume: st.music ? MUSIC_VOL * (this.tipis ?? 1) * (sisa > 0 ? 0.45 : 1) : 0, duration: st.dur ?? (st.music ? 700 : 120) });
        if (sisa > 0) this.time.delayedCall(sisa, () => this.music && !this.musicOff && (this.voHabis || 0) <= this.time.now + 1 && this.tweens.add({ targets: this.music, volume: MUSIC_VOL * (this.tipis ?? 1), duration: 500 })); }
      return this.wait(0);
    }
    // { spin: id, dur } -> benda berputar terus (kincir); { spin: id, stop: true }
    if ('spin' in st) { const a = this.actor(st.spin); this.tweens.killTweensOf(a.spr); if (!a._spinOrigin) { a._spinOrigin = true; a.spr.y -= a.spr.displayHeight * (a.spr.originY - 0.5); a.spr.setOrigin(0.5, 0.5); } if (!st.stop) this.tweens.add({ targets: a.spr, angle: 360, duration: st.dur || 1400, repeat: -1 }); return this.wait(0); }
    // { rain: true|false, side? } -> hujan (garis biru jatuh di layar)
    if ('rain' in st) {
      // hujan ringan: satu Graphics digambar ulang tiap frame (tanpa objek/masker per tetes -> tidak tersendat)
      this.stopRain();
      if (st.rain) {
        const rnd = Phaser.Math.FloatBetween;
        this.rain = { side: st.side, g: this.uobj(this.add.graphics().setDepth(160)),
          drops: Array.from({ length: st.drops || 90 }, () => ({ x: rnd(0, 1.15), y: rnd(-0.1, 1), v: rnd(0.0011, 0.0017) })) };
      }
      return this.wait(st.dur ?? 0);
    }
    // { encok: id } -> tokoh memegangi pinggang (membungkuk sebentar, gemetar)
    if ('encok' in st) {
      const a = this.actor(st.encok); this.calm(a); a.busy = true;
      const ang = a.spr.flipX ? -14 : 14;
      this.tweens.add({ targets: a.spr, angle: ang, duration: 260, yoyo: true, hold: st.dur ?? 1100, onComplete: () => { a.busy = false; } });
      this.tweens.add({ targets: a.spr, x: a.spr.x + S, duration: 60, yoyo: true, repeat: 6, delay: 260 });
      return this.wait(0);
    }
    // --- video "baca pikiran" (opsional): lihat README bagian "Balon pikiran" ---
    if ('pikir' in st) return this.pikir(st);
    if ('ucap' in st) return this.ucap(st);
    if ('stiker' in st) return this.stiker(st);
    if ('dongak' in st) return this.dongak(st);
    if ('hadap' in st) { [].concat(st.hadap).forEach(id => { const a = this.actor(id), x = typeof st.ke === 'number' ? st.ke * S : this.actor(st.ke).spr.x; this.calm(a); if (Math.abs(x - a.spr.x) > 1) a.spr.setFlipX(x < a.spr.x); }); return this.wait(st.dur ?? 0); }
    if ('siluet' in st) { [].concat(st.siluet).forEach(id => { const s = this.actor(id).spr; if (st.on === false) s.clearTint(); else { s.setTint(0x2b1d48); if (s.setTintMode) s.setTintMode(1); else s.tintFill = true; } }); return this.wait(0); }
    if ('kilat' in st) { const k = this.uobj(this.add.rectangle(0, 0, this.GW, this.GH, 0xffffff).setOrigin(0).setDepth(195).setAlpha(st.terang ?? 1)); this.tweens.add({ targets: k, alpha: 0, duration: st.kilat || 260, onComplete: () => k.destroy() }); return this.wait(0); }
    if ('sisi' in st) return this.labelSisi(st.sisi);
    if ('latar' in st) { if (this.latarObj && this.latarObj.active) this.latarObj.setTexture(st.latar); return; }   // ganti gambar latar (mis. tulisan muncul di papan)
    if ('skorMini' in st) return this.skorMini(st);
    if ('hujanKertas' in st) return this.hujanKertas(st);
    if ('sorak' in st) return this.sorak(st);
    if ('konfeti' in st) return this.konfeti(st);
    if ('isak' in st) return this.isak(st);
    if ('gerak' in st) return this.gerak(st);
    if ('gambar' in st) return this.gambar(st);
    if ('papanTurun' in st) return this.papanTurun(st);
    if ('lempar' in st) return this.lempar(st);
    if ('airMata' in st) return this.airMata(st);
    // { nyala: [[x, y, w, h], ...], dur } -> jendela menyala kuning di atas tint malam (satuan dunia)
    // { senter: [x, y, w, h], gelap: 0.82, dur } -> ruangan gelap kecuali lingkaran senter; panggilan berikutnya menggesernya; { senter: false } = terang lagi
    if ('senter' in st) {
      const q = this.senterObj && this.senterObj.active ? this.senterObj : null;
      if (!st.senter) { if (q) q.destroy(); this.senterObj = null; return this.wait(0); }
      const [x, y, w, h] = st.senter;
      if (q) { this.tweens.add({ targets: q, x: x * S, y: y * S, duration: st.dur ?? 600, ease: st.ease || 'Sine.easeInOut' }); return this.wait(0); }
      const N = 700, k = `senter-${w}-${h}`;   // 1 sel = 0,6 satuan dunia
      if (!this.textures.exists(k)) {
        const t = this.textures.createCanvas(k, N, N), c = t.getContext(), D = c.createImageData(N, N), g = st.gelap ?? 0.82;
        for (let i = 0; i < N * N; i++) { const d = Math.hypot(((i % N) - N / 2) * 0.6 / (w / 2), (((i / N) | 0) - N / 2) * 0.6 / (h / 2)), a = d < 0.8 ? 0 : d < 0.92 ? g * 0.3 : d < 1.05 ? g * 0.62 : g; D.data.set(d < 0.8 ? [255, 233, 168, 26] : [5, 6, 15, a * 255], i * 4); }
        c.putImageData(D, 0, 0); t.refresh();
      }
      this.senterObj = this.wobj(this.add.image(x * S, y * S, k).setScale(0.6 * S).setDepth(41)); return this.wait(0);
    }
    if ('nyala' in st) {
      const wr = st.warna ? Phaser.Display.Color.HexStringToColor(st.warna).color : 0, b = st.nyala.flatMap(([x, y, w, h]) => [...[[7, 0.1], [4.6, 0.14], [2.8, 0.2]].map(([k, al]) => [this.add.ellipse(x * S, y * S, w * k * S, h * k * S, wr || 0xffcd75), al]), [this.add.rectangle(x * S, y * S, w * S, h * S, wr || 0xffe08a), 1]]);
      b.forEach(([o, al]) => { this.wobj(o.setDepth(41).setAlpha(0)); if (al < 1) o.setBlendMode(Phaser.BlendModes.ADD); this.tweens.add({ targets: o, alpha: al, duration: st.dur ?? 600 }); });
      return this.wait(0);
    }
    if ('batang' in st) return this.batang(st);
    if ('lanjut' in st) return this.lanjut(st, run);
    if ('together' in st) return Promise.all(st.together.map(s => this.runStep(s, run)));
    if ('wait' in st) return this.wait(st.wait);
    if ('bigHook' in st) return this.hookCard(st);
    if ('hook' in st) return this.hook(st);
    if ('caption' in st) return this.caption(st, run);
    if ('say' in st) return this.say(st, run);
    if ('title' in st) return this.title(st);
    if ('camera' in st) return this.moveCamera(st);
    if ('focus' in st) return this.focus(st.focus, st.dur ?? 800);
    if ('card' in st) return this.card(st);
    if ('route' in st) return this.showRoute(st);
    if ('clock' in st) return this.clock(st);
    if ('stamp' in st) return this.stamp(st);
    if ('receipt' in st) return this.receipt(st);
    if ('smoke' in st) { const sm = this.smokers.find(x => x.obj === this.actor(st.smoke).spr); if (sm) sm.on = st.on !== false; return this.wait(0); }
    if ('tag' in st) return this.setTag(st);
    if ('sticker' in st) return this.sticker(st);
    if ('mug' in st) return this.mug(st);
    if ('sfx' in st) { this.sfx(st.sfx, st.vol ?? 1); return this.wait(st.dur ?? 0); }
    if ('mono' in st && st.mono) this.sfx('scratch', 0.8);
    if ('swap' in st && /^jar_/.test(st.to || '')) this.sfx('coin', 0.7);
    if ('label' in st && /!/.test(st.label)) this.sfx('notif', 0.7);
    if ('mono' in st) { this.ctl.forEach(c => { if (!c.cam.postFX) return; c.cam.postFX.clear(); if (st.mono) c.cam.postFX.addColorMatrix().grayscale(); }); return this.wait(st.dur ?? 50); }
    if ('pop' in st) return this.popProp(st);
    if ('kw' in st) { this.showKw(st.kw, st); return this.wait(st.dur ?? 0); }
    if ('block' in st) return this.blockRoute(st);
    if ('ping' in st) return this.ping(st);
    if ('chart' in st) return this.chart(st);
    if ('restoreColor' in st) return this.restoreColor();
    if ('blackout' in st) return this.blackout(st);
    if ('raise' in st) { const a = this.actor(st.raise); return this.tween({ targets: a.spr, y: st.to * S, duration: st.dur ?? 2500, ease: 'Sine.easeInOut' }); }
    if ('untag' in st) {  // sembunyikan label nama tokoh: { untag: 'id' } atau { untag: ['a', 'b'] }
      const ts = [].concat(st.untag).map(id => this.actor(id)).filter(a => a.tagText && a.tagText.active).map(a => { const t = a.tagText; a.tagText = null; return t; });
      if (ts.length) { await this.tween({ targets: ts, alpha: 0, duration: 200 }); ts.forEach(t => t.destroy()); }
      return;
    }
    if ('swap' in st) {   // tokoh: ganti kostum (mis. darman_pikul -> darman), animasi jalan ikut berganti
      const a = this.actor(st.swap);
      if (ceritaBaru() && !a.busy) this.calm(a);   // langkah kecil yang masih berjalan akan mengembalikan kostum lama
      if (!a.prop && this.textures.exists(`${st.to}_0`)) { a.sprite = st.to; a.spr.setTexture(`${st.to}_0`); } else a.spr.setTexture(st.to);
      return this.wait(st.dur ?? 100);
    }
    if ('badge' in st) return this.badge(st);
    if ('clear' in st || 'clearLabels' in st) return this.clearAll();
    if ('label' in st) return this.label(st);
    if ('haze' in st) return this.tween({ targets: this.hazeRects[this.sideIdx(st.side)], alpha: st.haze, duration: st.dur ?? 2000 });
    if ('alpha' in st) { const a = this.actor(st.alpha); a.spr.setVisible(true); return this.tween({ targets: a.spr, alpha: st.to, duration: st.dur ?? 1500 }); }
    if ('convert' in st) return this.convert(st);
    if ('traffic' in st) { this.trafficOn = st.traffic !== 'stop'; return this.wait(50); }
    if ('glow' in st) return this.glow(st);
    if ('move' in st) return this.move(st);
    if ('work' in st) return this.work(st);
    if ('score' in st) return st.corner ? this.scoreCorner(st) : this.scoreboard(st);
    if ('dialog' in st) return this.dialog(st, run);
    if ('crowd' in st) return this.crowd(st);
    if ('swapAll' in st) return this.swapAll(st);
    if ('tint' in st) { const rs = st.side ? [this.hazeRects[this.sideIdx(st.side)]] : this.hazeRects; if (!(STORY.paylater2 && st.tint === 0 && !st.color)) rs.forEach(r => r && r.setFillStyle(Phaser.Display.Color.HexStringToColor(st.color || '#8a7f6a').color, 1)); if (st.dur === 0) { rs.forEach(r => r && r.setAlpha(st.tint)); return; }   /* langsung, tanpa kilat satu bingkai */ return this.tween({ targets: rs, alpha: st.tint, duration: st.dur ?? 1200 }); }
    if ('jump' in st) return this.jump(st);
    if ('emote' in st) return this.emote(st);
    if ('face' in st) { const a = this.actor(st.face); this.calm(a); a.spr.setFlipX(st.dir === 'left'); return this.wait(150); }
    if ('show' in st) { const a = this.actor(st.show); a.spr.setVisible(true).setAlpha(0); return this.tween({ targets: a.spr, alpha: 1, duration: st.dur || 400 }); }
    if ('hide' in st) { const a = this.actor(st.hide); await this.tween({ targets: a.spr, alpha: 0, duration: st.dur || 400 }); a.spr.setVisible(false).setAlpha(1); return; }
    if ('enter' in st) return this.enter(st);
    if ('exit' in st) return this.exit(st);
    if ('shake' in st) { this.ctl.forEach(c => c.cam.shake(st.shake, st.kuat ?? 0.01)); return this.wait(st.shake); }
    if ('birds' in st) { this.spawnBirds(st.birds); return this.wait(st.dur || 0); }
    console.warn('Langkah tidak dikenal:', st);
  }

  // ---------- membangun adegan ----------
  clearWorld() {
    this.tweens.killAll();
    this.world.forEach(o => o.destroy());
    this.world = [];
    this.actors = {}; this.critters = [];
    this.bikes = [];
    this.smokers = [];
    this.labels = [];
    this.cards = [];
    this.badges = [[], []];
    this.tags = [];
    this.routes = {};
    this.extras = [];
    this.stopRain();
    this.buzzers = []; this.links = []; this.counterObj = null;
    this.gelembung = []; this.sisiTag = null; this.skorObj = null; this.gambarUI = {};
    this.props = [];
    this.trafficOn = true;
    this.ctl.forEach(c => c.cam.postFX && c.cam.postFX.clear());
    ['bg', 'fg', 'bgext'].forEach(k => this.textures.exists(k) && this.textures.remove(k));
  }

  // 9:16 + STORY.vSwap: tidak ditumpuk atas–bawah; satu sisi layar penuh, pindah sisi dengan sapuan horizontal
  vSwap() { return this.V && !!STORY.vSwap; }
  viewports(mode) {
    const { GW, GH, V } = this;
    if (this.split && this.vSwap()) {
      const side = mode === 'right' ? 1 : mode === 'left' ? 0 : (this.vSide || 0);
      return side ? [{ x: 0, y: 0, w: 0, h: GH }, { x: 0, y: 0, w: GW, h: GH }] : [{ x: 0, y: 0, w: GW, h: GH }, { x: GW, y: 0, w: 0, h: GH }];
    }
    if (!this.split || mode === 'left') return [{ x: 0, y: 0, w: GW, h: GH }, V ? { x: 0, y: GH, w: GW, h: 0 } : { x: GW, y: 0, w: 0, h: GH }];
    if (mode === 'right') return [V ? { x: 0, y: 0, w: GW, h: 0 } : { x: 0, y: 0, w: 0, h: GH }, { x: 0, y: 0, w: GW, h: GH }];
    return V
      ? [{ x: 0, y: 0, w: GW, h: GH / 2 }, { x: 0, y: GH / 2, w: GW, h: GH / 2 }]
      : [{ x: 0, y: 0, w: GW / 2, h: GH }, { x: GW / 2, y: 0, w: GW / 2, h: GH }];
  }

  buildScene(sc) {
    this.life = STORY.alive !== false && sc.alive !== false;   // gerak "hidup" otomatis
    this.lifeBirds = this.life && !!SKIES[sc.sky || 'day'].clouds && !sc.noClouds && !sc.indoor && !sc.map;
    this.nextBird = this.time.now + Phaser.Math.Between(2500, 6000);
    this.clearWorld();
    const sky = SKIES[sc.sky || 'day'];
    this.split = !!sc.split;
    const SW = this.sceneW = sc.width || (this.split ? 2 * W : W);
    this.captionTop = !!sc.captionTop;
    this.mode = this.split ? (sc.focus || 'both') : 'left';
    this.vSide = sc.focus === 'right' ? 1 : 0;
    this.fitWidth = sc.fit === 'width';
    this.vGeser = sc.vGeser ?? STORY.vGeser;                              // 9:16 (vLow): seberapa jauh pandangan diturunkan (per adegan)
    this.ctl.forEach(c => c.cam.setBackgroundColor(sky.camBg || '#000000'));

    // kamera & wilayah
    const regions = this.split ? [[0, W], [W, 2 * W]] : [[0, SW], [0, SW]];
    const vps = this.viewports(this.mode);
    // 9:16 (STORY.vLow): kamera boleh turun di bawah dunia; tanah/lantai diulang ke bawah -> tokoh tidak tertutup teks bawah
    this.extY = ((this.V ? STORY.vLow && !this.fitWidth : STORY.hLow) && !sc.map && !sc.noExt) ? 40 : 0;   // STORY.hLow: 16:9 juga boleh turun (kaki tokoh di y > 108)
    this.extTop = (this.extY && sc.bgImage && sc.langit) || 0;   // { langit: 24 } (opsional, 9:16): langit/dinding diperpanjang ke atas -> adegan lebar tanpa lantai kosong yang luas
    this.ctl.forEach((c, i) => {
      c.region = regions[i];
      Object.assign(c.vp, vps[i]);
      const init = (i === 0 ? sc.camera : sc.cameraB) || {};
      c.x = init.x ?? (c.region[0] + c.region[1]) / 2;
      c.y = init.y ?? H / 2;
      c.z = init.zoom ?? 1;
      // peta/bumi (fit width): tanpa batas agar gambar tetap di tengah layar tinggi
      if (this.fitWidth) c.cam.removeBounds();
      else c.cam.setBounds(c.region[0] * S, -this.extTop * S, (c.region[1] - c.region[0]) * S, (H + this.extY + this.extTop + (sc.bawah || 0)) * S);   // { bawah: 110 } (opsional): kamera boleh turun jauh ke ruang di bawah lantai
    });

    // langit
    const hdBg = !!(this.hdMap && (sc.map || sky.room));                     // mode HD: latar peta/ruang digambar 5x + tekstur halus
    const tex = this.textures.createCanvas('bg', SW * (hdBg ? S : 1), H * (hdBg ? S : 1));
    const ctx = tex.getContext();
    if (hdBg) { ctx.imageSmoothingEnabled = false; ctx.setTransform(S, 0, 0, S, 0, 0); }
    const skyH = sky.noGround ? H : GROUND;
    const bandH = Math.ceil(skyH / sky.bands.length);
    sky.bands.forEach((c, i) => { ctx.fillStyle = c; ctx.fillRect(0, i * bandH, SW, bandH); });
    this.mapMode = !!sc.map;
    this.mapSpec = sc.map || null; this.mapB = sc.mapB || null;
    if (sc.map) (this.split ? [0, 1] : [0]).forEach(si => this.drawMap(ctx, (si && sc.mapB) || sc.map, si * W, this.split ? W : SW));
    if (sky.room) {   // dinding bergaris halus, lis kayu bawah, lantai tegel kotak-kotak
      for (let x = 0; x < SW; x += 6) { ctx.fillStyle = '#a98f66'; ctx.fillRect(x, 0, 1, 70); }
      ctx.fillStyle = '#c9b085'; ctx.fillRect(0, 0, SW, 3);
      ctx.fillStyle = '#6b4a32'; ctx.fillRect(0, 70, SW, GROUND - 70);
      ctx.fillStyle = '#7d5a3c'; for (let x = 2; x < SW; x += 16) ctx.fillRect(x, 73, 12, GROUND - 76);
      ctx.fillStyle = '#4a3222'; ctx.fillRect(0, 70, SW, 1); ctx.fillRect(0, GROUND - 1, SW, 1);
      for (let y = GROUND; y < H; y += 6) for (let x = 0; x < SW; x += 6) {
        ctx.fillStyle = ((x + y) / 6) % 2 ? '#8c7b6a' : '#9a8a78'; ctx.fillRect(x, y, 6, 6);
        ctx.fillStyle = '#6f6152'; ctx.fillRect(x, y, 6, 1); ctx.fillRect(x, y, 1, 6);
      }
    }
    if (sky.tiles) {
      ctx.fillStyle = '#33384f';
      for (let y = 0; y < H; y += 8) for (let x = (y / 8) % 2 ? 0 : 8; x < SW; x += 16) ctx.fillRect(x, y, 8, 8);
    }
    if (sky.waves) {
      for (let i = 0; i < SW * 1.2; i++) {
        const x = (i * 37) % SW, y = (i * 53) % H;
        ctx.fillStyle = i % 3 ? '#3b7fd0' : '#4a8fe0';
        ctx.fillRect(x, y, 3, 1);
      }
    }
    if (hdBg) { ctx.setTransform(1, 0, 0, 1, 0, 0); if (sc.map) this.hdTexture(ctx, SW * S, H * S); else this.hdRoom(ctx, SW * S); }
    tex.refresh();
    if (hdBg) { const f = tex.get(); f.setSize(SW, H, 0, 0); f.u0 = 0; f.v0 = 0; f.u1 = 1; f.v1 = 1; }
    this.wobj(this.add.image(0, 0, 'bg').setOrigin(0).setScale(S).setDepth(0));
    [sc.bgImage, this.split && sc.bgImageB].forEach((k, i) => {   // latar gambar penuh (PNG luar)
      if (!k || !this.textures.exists(k)) return;
      const im = this.wobj(this.add.image((i ? W : 0) * S, 0, k).setOrigin(0).setDisplaySize((this.split ? W : SW) * S, H * S).setDepth(0.5));
      if (!i) this.latarObj = im;
      if (!i && this.extTop) {   // langit tambahan: baris piksel teratas gambar latar diteruskan ke atas
        const k0 = `${k}_atas`, im0 = this.textures.get(k).getSourceImage();
        if (!this.textures.exists(k0)) { const t0 = this.textures.createCanvas(k0, im0.width, 1); t0.getContext().drawImage(im0, 0, 0, im0.width, 1, 0, 0, im0.width, 1); t0.refresh(); }
        this.wobj(this.add.image(0, 0.4 * S, k0).setOrigin(0, 1).setDisplaySize(SW * S, (this.extTop + 0.4) * S).setDepth(0.4));
      }
    });
    if (sky.bubbles) {
      for (let i = 0; i < 18; i++) {
        const b = this.wobj(this.add.rectangle(Phaser.Math.Between(0, SW) * S, H * S, S, S, 0x9fd4ff, 0.7).setDepth(1));
        this.tweens.add({ targets: b, y: 0, x: b.x + 6 * S, duration: Phaser.Math.Between(5000, 9000), repeat: -1, delay: Phaser.Math.Between(0, 6000) });
      }
    }

    if (sky.stars) {
      const n = Math.round(40 * SW / W * (sky.noGround ? 1.6 : 1));
      for (let i = 0; i < n; i++) {
        const st = this.wobj(this.add.rectangle(Phaser.Math.Between(0, SW) * S, Phaser.Math.Between(0, sky.noGround ? H : 60) * S, S, S, 0xffffff).setDepth(1));
        this.tweens.add({ targets: st, alpha: 0.2, yoyo: true, repeat: -1, duration: Phaser.Math.Between(600, 1800), delay: Phaser.Math.Between(0, 1500) });
      }
    }

    if (sky.body && !sc.noSun) {
      const xs = [].concat(sc.sunX ?? (this.split ? [150, W + 150] : SW - 42));
      xs.forEach(x => {
        const body = this.wobj(this.add.image(x * S, sky.bodyY * S, sky.body).setScale(S).setDepth(1));
        if (sky.body === 'sun') this.tweens.add({ targets: body, scale: S * 1.06, yoyo: true, repeat: -1, duration: 1500 });
      });
    }

    if (!sky.noGround) {
      const ftex = this.textures.createCanvas('fg', SW, H);
      const f = ftex.getContext();
      const hills = (color, base, amp, f1, f2, seed) => {
        f.fillStyle = color;
        for (let x = 0; x < SW; x++) {
          const xx = x % W; // sisi kiri & kanan identik
          const h = Math.round(base + Math.sin(xx * f1 + seed) * amp + Math.sin(xx * f2 + seed * 2) * amp * 0.5);
          f.fillRect(x, GROUND - h, 1, h);
        }
      };
      if (sky.sea) {   // laut di cakrawala + ombak kecil (adegan pantai/pulau)
        f.fillStyle = '#2f6fbf'; f.fillRect(0, GROUND - 18, SW, 18);
        f.fillStyle = '#41a6f6'; f.fillRect(0, GROUND - 18, SW, 2);
        f.fillStyle = '#9fd4ff'; for (let x = 0; x < SW; x += 9) f.fillRect(x + ((x / 9) % 4), GROUND - 14 + ((x * 7) % 10), 3, 1);
        f.fillStyle = '#5a8f5f'; for (let x = 0; x < SW; x++) { const xx = x % W; const h = Math.max(0, Math.round(5 - Math.abs(xx - 60) / 8)); if (h) f.fillRect(x, GROUND - 18 - h, 1, h); }  // pulau jauh
      } else if (!sky.noHills && !sc.noHills) {
        hills(sky.hillFar, 24, 6, 0.033, 0.08, 1);
        hills(sky.hillNear, 11, 4, 0.06, 0.15, 4);
      }
      f.fillStyle = sky.grass; f.fillRect(0, GROUND, SW, 3);
      f.fillStyle = sky.dirt; f.fillRect(0, GROUND + 3, SW, H - GROUND - 3);
      f.fillStyle = 'rgba(0,0,0,0.25)';
      for (let x = 0; x < SW; x += 7) f.fillRect(x + ((x / 7) % 3), GROUND + 6 + ((x * 13) % 11), 2, 1);
      f.fillStyle = sky.grass;
      for (let x = 0; x < SW; x += 5) f.fillRect(x, GROUND - 1, 1, 1);
      if (sc.road) {
        f.fillStyle = '#94b0c2'; f.fillRect(0, GROUND, SW, 3);
        f.fillStyle = '#566c86'; f.fillRect(0, GROUND + 3, SW, 1);
        f.fillStyle = '#333c57'; f.fillRect(0, GROUND + 4, SW, H - GROUND - 4);
        f.fillStyle = '#f4f4f4';
        for (let x = 0; x < SW; x += 12) f.fillRect(x, GROUND + 11, 6, 1);
      }
      if (sc.water) {
        const wy = typeof sc.water === 'number' ? sc.water : GROUND - 6;
        f.fillStyle = '#2f6fbf'; f.fillRect(0, wy, SW, H - wy);
        f.fillStyle = '#4a8fe0';
        for (let i = 0; i < SW * 0.6; i++) f.fillRect((i * 29) % SW, wy + 2 + (i * 7) % (H - wy - 2), 3, 1);
        f.fillStyle = '#c4eef5'; f.fillRect(0, wy, SW, 1);
      }
      ftex.refresh();
      this.wobj(this.add.image(0, 0, 'fg').setOrigin(0).setScale(S).setDepth(2));
    }

    if (this.extY) {   // salin pita tanah/lantai paling bawah, ulang ke bawah sepanjang extY
      const fromFg = this.textures.exists('fg') && !sky.noGround;
      const src = this.textures.get(fromFg ? 'fg' : 'bg').getSourceImage(), k = src.width / SW;
      const r0 = fromFg ? GROUND + 4 : GROUND, band = H - r0;
      const et = this.textures.createCanvas('bgext', Math.round(SW * k), Math.round(this.extY * k)), ex = et.getContext();
      ex.imageSmoothingEnabled = false;
      for (let y = 0; y < this.extY; y += band) ex.drawImage(src, 0, Math.round(r0 * k), src.width, Math.round(band * k), 0, Math.round(y * k), src.width, Math.round(band * k));
      ex.fillStyle = 'rgba(0,0,0,0.12)'; ex.fillRect(0, 0, et.width, et.height);
      et.refresh();
      this.wobj(this.add.image(0, H * S, 'bgext').setOrigin(0).setScale(S / k).setDepth(fromFg ? 2 : 0));
      [sc.bgImage, this.split && sc.bgImageB].forEach((b, i) => {   // latar gambar yang punya sambungan lantai sendiri (<kunci>_ext)
        if (b && this.textures.exists(`${b}_ext`)) this.wobj(this.add.image((i ? W : 0) * S, H * S, `${b}_ext`).setOrigin(0).setDisplaySize((this.split ? W : SW) * S, this.extY * S).setDepth(0.5));
        if (b && STORY.paylater2 && this.textures.exists(`${b}_ext`)) this.wobj(this.add.image((i ? W : 0) * S, (H + this.extY) * S, `${b}_ext`).setOrigin(0).setFlipY(true).setDisplaySize((this.split ? W : SW) * S, this.extY * S).setDepth(0.5));   // cadangan di bawahnya: layar berguncang tidak memperlihatkan tepi
      });
    }

    if (sky.clouds && !sc.noClouds) {
      const n = Math.ceil(SW / 50);
      for (let i = 0; i < n; i++) {
        const c = this.wobj(this.add.image((i * 50 + 12) * S, (8 + (i % 2) * 14) * S, 'cloud').setScale(S).setDepth(1.5).setAlpha(0.9));
        this.tweens.add({ targets: c, x: c.x + 20 * S, duration: 20000 + i * 3000, yoyo: true, repeat: -1 });
      }
    }

    (sc.props || []).forEach((p, i) => this.spawnProp(p, i));
    if (sc.wires) [].concat(sc.wires[0] && Array.isArray(sc.wires[0][0]) ? sc.wires : [sc.wires]).forEach(w => this.drawWires(w, sc.wireColor));
    (sc.actors || []).forEach(a => this.spawnActor(a));
    this.walkers = [];
    this.stayers = [];
    if (sc.walkers) this.spawnWalkers(sc.walkers);
    if (sc.map && !sc.noClouds) for (let i = 0; i < Math.ceil(SW / 90); i++) {
      const c = this.wobj(this.add.image((i * 90 + 30) * S, (14 + (i % 2) * 50) * S, 'cloud').setScale(S * 1.3).setDepth(30).setAlpha(0.85));
      this.tweens.add({ targets: c, x: c.x + 60 * S, duration: 40000 + i * 5000, yoyo: true, repeat: -1 });
    }
    (sc.routes || []).forEach(r => this.spawnRoute(r));
    if (sc.sepia) this.ctl.forEach(c => { if (c.cam.postFX) c.cam.postFX.addColorMatrix().sepia(); });
    if (sc.birds) this.spawnBirds(sc.birds);
    [].concat(sc.traffic || []).forEach(t => this.spawnTraffic(t));

    if (sc.sky === 'night') this.wobj(this.add.rectangle(0, 0, SW * S, (H + this.extY) * S, 0x0b0f2a, 0.25).setOrigin(0).setDepth(50));

    // kabut polusi per sisi
    const hz = [].concat(sc.haze ?? 0);
    this.hazeRects = this.split
      ? [0, 1].map(i => this.wobj(this.add.rectangle(i * W * S, 0, W * S, (H + this.extY) * S, 0x8a7f6a, 1).setOrigin(0).setDepth(40).setAlpha(hz[i] ?? hz[0])))
      : [this.wobj(this.add.rectangle(0, 0, SW * S, (H + this.extY) * S, 0x8a7f6a, 1).setOrigin(0).setDepth(40).setAlpha(hz[0]))];

    this.clockText = null; this.kwObj = null;
    if (sc.clock) this.clock({ clock: sc.clock, instant: true });
    if (sc.note) this.uobj(this.add.text(12, ceritaBaru() ? (this.V ? this.GH * (sc.noteY ?? (STORY.paylater2 ? 0.885 : 0.8)) : 50) : this.V ? 118 : this.GH - 22, sc.note, ceritaBaru() ? { fontFamily: FONT, fontSize: this.V ? '16px' : '12px', color: '#ffffff', backgroundColor: '#1a1c2c', padding: { x: 6, y: 5 } } : { fontFamily: FONT, fontSize: '9px', color: '#c2c3c7' }).setDepth(STORY.noteDepth ?? 150).setAlpha(STORY.noteDepth ? 1 : 0.85));

    (sc.awal || []).forEach(st => this.runStep(st, this.run));            // keadaan awal (kostum, siluet) sudah benar sejak bingkai pertama
    if (sc.sisi) this.labelSisi(sc.sisi, true);
    if (sc.skorMini) this.skorMini({ skorMini: sc.skorMini, diam: true });

    // label sisi (BENSIN / LISTRIK)
    if (this.split && sc.tags) {
      const colors = sc.tagColors || ['#b13e53', '#38b764'];
      this.lastTags = { names: sc.tags, colors };
      this.tags = sc.tags.map((t, i) => this.uobj(this.add.text(0, 0, t, {
        fontFamily: FONT, fontSize: `${this.layout().tagSize}px`, color: '#ffffff',
        backgroundColor: colors[i], padding: STORY.bigTags ? { x: 16, y: 10 } : { x: 10, y: 8 },
      }).setDepth(140)));
    }
  }

  spawnProp(p, i) {
    const x = p.x * S, y = (p.y ?? GROUND) * S, sc = S * (p.scale || 1);
    if (p.sprite === 'turbine') {
      const pole = this.wobj(this.add.image(x, y, 'turbine').setOrigin(0.5, 1).setScale(sc).setDepth(5 + i * 0.01));
      const bl = this.wobj(this.add.image(x, y - (pole.displayHeight - 2 * sc), 'blades').setScale(sc).setDepth(5.5 + i * 0.01));
      this.tweens.add({ targets: bl, angle: 360, duration: p.speed || 2500, repeat: -1 });
      if (p.id) this.actors[p.id] = { spr: pole, sprite: 'turbine', name: p.id, prop: true };
      return pole;
    }
    const dep = p.depth ?? (this.mapMode ? 4 + (p.y ?? GROUND) / 200 : 5);
    const img = this.wobj((p.anim ? this.add.sprite(x, y, `${p.anim}_0`) : this.add.image(x, y, p.sprite)).setOrigin(0.5, p.center ? 0.5 : 1).setScale(sc).setDepth(dep + i * 0.0001));
    if (p.flip) img.setFlipX(true);
    if (p.angle) img.setAngle(p.angle);            // mis. tokoh cast berbaring (tidur)
    if (p.alpha !== undefined) img.setAlpha(p.alpha);
    if (p.sway) this.tweens.add({ targets: img, angle: 4, yoyo: true, repeat: -1, duration: 900, ease: 'Sine.inOut' });
    else if (this.life && p.still !== true && !p.bob && !p.spin && /^(tree|palm|bush|padi|sprout|kopi|flag|spanduk|grass|bamboo)/.test(p.sprite || ''))
      this.tweens.add({ targets: img, angle: { from: -1.6, to: 1.6 }, yoyo: true, repeat: -1, duration: Phaser.Math.Between(1700, 2600), delay: Phaser.Math.Between(0, 1500), ease: 'Sine.inOut' });
    if (p.float) this.tweens.add({ targets: img, y: img.y - 3 * S, yoyo: true, repeat: -1, duration: 1600, ease: 'Sine.inOut' });
    if (p.spin) this.tweens.add({ targets: img, angle: 360, duration: p.spin, repeat: -1 });
    if (p.anim) img.play(p.anim);
    img.baseScale = sc;
    if (p.hidden) img.setVisible(false);
    if (p.bob) this.tweens.add({ targets: img, angle: { from: -1.5, to: 1.5 }, y: img.y + S, yoyo: true, repeat: -1, duration: 1300 + (i % 3) * 200, ease: 'Sine.inOut' });
    if (p.blink) this.tweens.add({ targets: img, alpha: 0.35, yoyo: true, repeat: -1, duration: p.blink });
    if (p.smoke) this.smokers.push({ obj: img, dx: p.smoke.dx || 0, dy: p.smoke.dy || 0, big: !!p.smoke.big, dark: !!p.smoke.dark, every: p.smoke.every || 220, t: 0, on: p.smoke.on !== false });
    if (p.buzz) {   // { buzz: [rx, ry] } -> terbang berputar zig-zag di sekitar titiknya (kawanan serangga)
      const [rx, ry] = [].concat(p.buzz), R = Phaser.Math.FloatBetween;
      (this.buzzers = this.buzzers || []).push({ img, hx: img.x, hy: img.y, rx: rx * S, ry: (ry ?? rx) * S, f1: R(1.6, 3.2), f2: R(2.4, 4.4), f3: R(9, 15), p: R(0, 6.28), lx: img.x });
    }
    if (p.id) this.actors[p.id] = { spr: img, sprite: p.sprite, name: p.id, prop: true };
    if (this.life && /^(ayam|cat|chicken|kucing|bird)/.test(p.sprite || '')) {
      const c = p.id ? this.actors[p.id] : { spr: img, sprite: p.sprite, prop: true };
      c.critter = true; c.homeX = img.x; c.nextFidget = this.time.now + Phaser.Math.Between(800, 3000);
      (this.critters = this.critters || []).push(c);
    }
    if (p.id && p.tag) this.makeTag(this.actors[p.id], p.tag, p.tagColor);
    (this.props = this.props || []).push(img);
    return img;
  }

  drawWires(ws, color) {
    const g = this.wobj(this.add.graphics().setDepth(4.5));
    g.lineStyle(S * (color ? 1 : 0.6), color ? Phaser.Display.Color.HexStringToColor(color).color : 0x1a1c2c, 0.95);
    for (let i = 0; i < ws.length - 1; i++) {
      const [x1, y1] = ws[i], [x2, y2] = ws[i + 1];
      new Phaser.Curves.QuadraticBezier(
        new Phaser.Math.Vector2(x1 * S, y1 * S),
        new Phaser.Math.Vector2((x1 + x2) / 2 * S, (Math.max(y1, y2) + 6) * S),
        new Phaser.Math.Vector2(x2 * S, y2 * S)).draw(g, 24);
    }
  }

  spawnTraffic(tr) {
    const kind = tr.kind || 'gas';
    const x0 = tr.x0 ?? 0, x1 = tr.x1 ?? this.sceneW;
    const per = Math.ceil((tr.count || 8) / 2);
    const lanes = [{ y: GROUND + 10, dir: 1 }, { y: GROUND + 17, dir: -1 }];
    lanes.forEach((ln, li) => {
      for (let k = 0; k < per; k++) {
        const v = (k + li) % 3;
        const x = x0 + ((k + 0.5) / per) * (x1 - x0) + Phaser.Math.Between(-6, 6);
        const b = this.wobj(this.add.image(x * S, ln.y * S, `motor_${kind}_${v}`).setOrigin(0.5, 1).setScale(S).setDepth(12 + li));
        b.setFlipX(ln.dir < 0);
        Object.assign(b, { kind, variant: v, dir: ln.dir, baseY: ln.y * S, x0: x0 - 12, x1: x1 + 12, vx: (tr.speed || 40) * (0.8 + Math.random() * 0.4) * ln.dir, puffT: Math.random() * 200 });
        this.bikes.push(b);
      }
    });
  }

  puff(x, y, { big = false, dark = false, dir = 1, depth = 11 } = {}) {
    const p = this.wobj(this.add.image(x, y, dark ? 'puffdark' : 'puff').setScale(S * (big ? 1.5 : 0.8)).setDepth(depth).setAlpha(0.85));
    this.tweens.add({
      targets: p,
      x: x - dir * Phaser.Math.Between(4, 9) * S,
      y: y - (big ? Phaser.Math.Between(18, 28) : Phaser.Math.Between(3, 7)) * S,
      scale: p.scale * (big ? 3 : 2.2),
      alpha: 0,
      duration: big ? 2600 : 1100,
      onComplete: () => p.destroy(),
    });
  }

  // ---------- PETA tampak atas ----------
  // tekstur halus di latar peta HD (satuan 2 px layar = 1 piksel HD): rumput, bunga, kerikil jalan, kilau air, pasir
  hdTexture(ctx, cw, ch) {
    const img = ctx.getImageData(0, 0, cw, ch).data, rnd = mapRand(99), U = 2;
    const at = (x, y) => { const i = (Math.min(ch - 1, Math.max(0, y)) * cw + Math.min(cw - 1, Math.max(0, x))) * 4; return [img[i], img[i + 1], img[i + 2]]; };
    const kind = ([r, g, b]) => g > r + 25 && g > b + 10 ? 'grass' : b > r + 40 && b > g ? 'water' : r > 170 && g > 140 && r > b + 35 ? 'sand' : r > g && g > b && r < 175 && r > 70 ? 'dirt' : null;
    const dot = (x, y, c, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x * U, y * U, w * U, h * U); };
    const shade = ([r, g, b], k) => `rgb(${Math.round(r * k)},${Math.round(g * k)},${Math.round(b * k)})`;
    for (let y = 0; y < ch / U; y++) for (let x = 0; x < cw / U; x++) {
      const p = at(x * U, y * U), k = kind(p), r = rnd();
      if (k === 'grass') {
        if (r < 0.05) { dot(x, y, shade(p, 0.82)); dot(x - 1, y - 1, shade(p, 0.88)); dot(x + 1, y - 1, shade(p, 0.88)); }      // rumpun rumput
        else if (r < 0.085) dot(x, y, shade(p, 1.14));
        else if (r < 0.0885) { dot(x, y, ['#f4f4f4', '#ffcd75', '#ff9ac1'][Math.floor(rnd() * 3)]); dot(x, y + 1, shade(p, 0.75)); }   // bunga kecil
      } else if (k === 'water') {
        if (r < 0.02) { dot(x, y, 'rgba(255,255,255,0.55)', 3, 1); dot(x + 1, y - 1, 'rgba(255,255,255,0.3)'); }
        else if (r < 0.05) dot(x, y, shade(p, 0.85), 2, 1);
      } else if (k === 'sand') {
        if (r < 0.05) dot(x, y, shade(p, 0.86)); else if (r < 0.08) dot(x, y, shade(p, 1.08)); else if (r < 0.085) { dot(x, y, '#9a9488'); dot(x, y - 1, '#c8c2b4'); }   // kerikil
      } else if (k === 'dirt') {
        if (r < 0.06) dot(x, y, shade(p, 0.82)); else if (r < 0.09) dot(x, y, shade(p, 1.12));
      }
      if (k && k !== 'water') {                                                // tepi lembut antar-permukaan: bayang tipis di bawah tepi atas
        const up = kind(at(x * U, (y - 1) * U));
        if (up && up !== k && k !== 'grass' && rnd() < 0.7) dot(x, y, shade(p, 0.9));
      }
    }
  }

  // ruang dalam HD: motif kertas dinding, serat kayu lis bawah, tegel bertepi terang/gelap (koordinat layar 5x)
  hdRoom(ctx, cw) {
    const r = mapRand(5), f = (c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };
    for (let y = 8; y < 70 * S; y += 40) for (let x = (y / 40 % 2) * 15 + 6; x < cw; x += 30) { f('rgba(90,60,30,0.16)', x, y, 2, 2); f('rgba(90,60,30,0.1)', x - 2, y + 2, 6, 1); f('rgba(255,240,200,0.12)', x, y - 2, 2, 1); }   // motif dinding
    for (let y = 70 * S + 2; y < GROUND * S - 2; y += 2) { let x = 0; while (x < cw) { const len = 6 + Math.floor(r() * 30); if (r() < 0.35) f('rgba(40,20,10,0.22)', x, y, len, 1); x += len + 4; } }   // serat kayu
    f('rgba(255,230,190,0.25)', 0, 70 * S + 1, cw, 1);
    for (let y = GROUND * S; y < H * S; y += 6 * S) for (let x = 0; x < cw; x += 6 * S) {                         // tegel
      f('rgba(255,255,255,0.12)', x + 1, y + 1, 6 * S - 2, 1); f('rgba(255,255,255,0.08)', x + 1, y + 1, 1, 6 * S - 2);
      f('rgba(0,0,0,0.14)', x + 1, y + 6 * S - 2, 6 * S - 2, 1); f('rgba(0,0,0,0.1)', x + 6 * S - 2, y + 1, 1, 6 * S - 2);
      for (let k = 0; k < 4; k++) f('rgba(0,0,0,0.08)', x + 3 + Math.floor(r() * (6 * S - 6)), y + 3 + Math.floor(r() * (6 * S - 6)), 1, 1);
    }
  }

  drawMap(ctx, m, ox, w) {
    const rnd = mapRand(17 + ox);
    // pulau: { island: [cx, cy, rx, ry], bumps: [[x, y, rx, ry], ...] } -> laut di sekeliling, pantai pasir, daratan rumput
    const isl = m.island ? [m.island, ...(m.bumps || [])] : null;
    const inside = (x, y) => !isl || isl.some(([cx, cy, rx, ry]) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 < 1);
    if (isl) {
      ctx.fillStyle = m.sea || '#2f6fbf'; ctx.fillRect(ox, 0, w, H);
      for (let i = 0; i < w * 2; i++) { ctx.fillStyle = i % 3 ? '#3b7fd0' : '#9fd4ff'; ctx.fillRect(ox + Math.floor(rnd() * w), Math.floor(rnd() * H), 2 + (i % 3), 1); }
      const ell = (cx, cy, rx, ry, c) => { ctx.fillStyle = c; for (let y = -ry; y <= ry; y++) { const half = Math.floor(rx * Math.sqrt(Math.max(0, 1 - (y * y) / (ry * ry)))); ctx.fillRect(ox + cx - half, cy + y, half * 2 + 1, 1); } };
      isl.forEach(([cx, cy, rx, ry]) => ell(cx, cy, rx + 7, ry + 7, '#9fd4ff'));
      isl.forEach(([cx, cy, rx, ry]) => ell(cx, cy, rx + 5, ry + 5, '#e4d3a8'));
      isl.forEach(([cx, cy, rx, ry]) => ell(cx, cy, rx, ry, m.grass || '#3fae5f'));
    } else { ctx.fillStyle = m.grass || '#3fae5f'; ctx.fillRect(ox, 0, w, H); }
    for (let i = 0; i < w * 3; i++) { const x = Math.floor(rnd() * w), y = Math.floor(rnd() * H); if (!inside(x, y)) continue; ctx.fillStyle = ['#38a35a', '#4cbd6c', '#349a52'][i % 3]; ctx.fillRect(ox + x, y, 1 + (i % 2), 1); }
    (m.dirt || []).forEach(([x, y, ww, hh, c]) => { ctx.fillStyle = c || '#b89a62'; ctx.fillRect(ox + x, y, ww, hh); });
    const stamp = (pts, r, c) => {
      ctx.fillStyle = c;
      for (let k = 0; k < pts.length - 1; k++) {
        const [x1, y1] = pts[k], [x2, y2] = pts[k + 1], n = Math.ceil(Math.hypot(x2 - x1, y2 - y1));
        for (let t = 0; t <= n; t++) ctx.fillRect(Math.round(ox + x1 + (x2 - x1) * t / n - r), Math.round(y1 + (y2 - y1) * t / n - r), r * 2 + 1, r * 2 + 1);
      }
    };
    if (m.river) { stamp(m.river, 4, '#d9c08c'); stamp(m.river, 3, '#2f6fbf'); stamp(m.river, 1, '#41a6f6'); }
    if (m.plaza) { const [x, y, ww, hh] = m.plaza; ctx.fillStyle = '#c9b98a'; ctx.fillRect(ox + x - 2, y - 2, ww + 4, hh + 4); ctx.fillStyle = '#5ccf7a'; ctx.fillRect(ox + x, y, ww, hh); }
    (m.roads || []).forEach(([x1, y1, x2, y2]) => {
      const x = ox + Math.min(x1, x2), y = Math.min(y1, y2), ww = Math.abs(x2 - x1), hh = Math.abs(y2 - y1);
      ctx.fillStyle = '#a8986a'; ctx.fillRect(x - 2, y - 2, ww + 5, hh + 5);
      ctx.fillStyle = '#d6c79a'; ctx.fillRect(x - 1, y - 1, ww + 3, hh + 3);
    });
  }

  spawnWalkers(cfg) {
    const pools = [cfg.sprites || ['warga', 'warga2', 'boy', 'girl', 'grandpa', 'kid'], cfg.spritesB || cfg.sprites || ['warga', 'warga2', 'boy', 'girl', 'grandpa', 'kid']].map(l => l.filter(k => this.textures.exists(`${k}_0`)));
    (this.split ? [0, 1] : [0]).forEach(si => {
      const m = (si && this.mapB) || this.mapSpec || {}, off = si * W;
      const segs = [...(m.roads || []), ...(m.paths || [])].map(r => [r[0] + off, r[1], r[2] + off, r[3]]);  // paths = jalur jalan kaki tak tergambar
      if (!segs.length) return;
      const n = Array.isArray(cfg.n) ? cfg.n[si] : (cfg.n ?? 12);
      for (let k = 0; k < n; k++) {
        const seg = Math.floor(Math.random() * segs.length), t = Math.random(), [x1, y1, x2, y2] = segs[seg];
        const pool = pools[si]; const sp = pool[(k + si * 3) % pool.length];
        const x = x1 + (x2 - x1) * t, y = y1 + (y2 - y1) * t + 1;
        const spr = this.wobj(this.add.sprite(x * S, y * S, `${sp}_0`).setOrigin(0.5, 1).setScale(S * (cfg.scale || 0.5)).setDepth(4 + y / 200));
        this.walkers.push({ spr, sprite: sp, segs, seg, t, dir: Math.random() < 0.5 ? 1 : -1, speed: Phaser.Math.FloatBetween(5, 9), pause: Math.random() * 2, side: si, mode: 'road', walking: false });
      }
    });
    // pekerja: { jobs: [[{ n, from: [x,y], to: [x,y], carry: 'kayu' }], [...]], stay: [[{ n, x, y, spread }], [...]] } (per sisi)
    (this.split ? [0, 1] : [0]).forEach(si => {
      const off = si * W, pool = pools[si], sc = S * (cfg.scale || 0.5);
      ((cfg.jobs || [])[si] || []).forEach((j, ji) => {
        for (let k = 0; k < j.n; k++) {
          const sp = pool[(k + ji + si) % pool.length], t = Math.random();
          const g = [j.from[0] + off, j.from[1], j.to[0] + off, j.to[1]];
          const spr = this.wobj(this.add.sprite((g[0] + (g[2] - g[0]) * t) * S, (g[1] + (g[3] - g[1]) * t) * S, `${sp}_0`).setOrigin(0.5, 1).setScale(sc));
          const carry = j.carry && this.textures.exists(j.carry) ? this.wobj(this.add.image(spr.x, spr.y, j.carry).setOrigin(0.5, 1).setScale(sc * (j.carryScale || 0.8))) : null;
          this.walkers.push({ spr, sprite: sp, segs: [g], seg: 0, t, dir: Math.random() < 0.5 ? 1 : -1, speed: Phaser.Math.FloatBetween(4, 7), pause: Math.random(), side: si, mode: 'road', walking: false, job: true, carry });
        }
      });
      ((cfg.stay || [])[si] || []).forEach((st, ji) => {
        for (let k = 0; k < st.n; k++) {
          const sp = pool[(k + ji * 2 + si) % pool.length]; makeToolFrames(this, sp, 'cangkul');
          const x = st.x + off + Phaser.Math.FloatBetween(-1, 1) * (st.spread ?? 6), y = st.y + Phaser.Math.FloatBetween(-1, 1) * (st.spread ?? 6) * 0.5;
          const idle = st.act === 'idle';   // idle = berkumpul/istirahat (menoleh sesekali), selain itu bekerja (mencangkul)
          const spr = this.wobj(this.add.sprite(x * S, y * S, idle ? `${sp}_0` : `${sp}_cangkul_0`).setOrigin(0.5, 1).setScale(sc).setDepth(4 + y / 200).setFlipX(idle ? x > (st.x + off) : Math.random() < 0.5));
          this.stayers.push({ spr, sprite: sp, f: 0, idle, t: Math.random() * 2, every: idle ? Phaser.Math.FloatBetween(2, 4.5) : Phaser.Math.FloatBetween(0.35, 0.55) });
        }
      });
    });
  }

  tickWalkers(dt) {
    for (const p of this.stayers || []) {
      if (!p.spr.active) continue;
      p.t += dt; if (p.t < p.every) continue;
      p.t = 0; p.f = 1 - p.f;
      if (p.idle) p.spr.setFlipX(!p.spr.flipX); else p.spr.setTexture(`${p.sprite}_cangkul_${p.f}`);
    }
    for (const w of this.walkers || []) {
      const s = w.spr;
      if (!s.active || w.mode === 'gone' || w.mode === 'stay') continue;
      const setWalk = on => { if (!s.active) return; if (on && !w.walking) s.play(`${w.sprite}_walk`); if (!on && w.walking) { s.stop(); s.setTexture(`${w.sprite}_0`); } w.walking = on; };
      if (w.pause > 0) { w.pause -= dt; setWalk(false); continue; }
      let nx, ny;
      if (w.mode !== 'road') {
        const dx = w.tx - s.x / S, dy = w.ty - s.y / S, d = Math.hypot(dx, dy);
        if (d < 0.8) {
          setWalk(false);
          if (w.mode === 'leave') { s.setVisible(false); w.mode = 'gone'; }
          else if (w.mode === 'goto') w.mode = 'stay';
          else w.mode = 'road';
          continue;
        }
        const st = Math.min(d, w.speed * (w.rush || 1) * dt);
        nx = s.x / S + dx / d * st; ny = s.y / S + dy / d * st;
      } else {
        const [x1, y1, x2, y2] = w.segs[w.seg], len = Math.max(1, Math.hypot(x2 - x1, y2 - y1));
        w.t += w.dir * w.speed * dt / len;
        if (w.t > 1 || w.t < 0) {
          w.t = Phaser.Math.Clamp(w.t, 0, 1);
          const px = w.t ? x2 : x1, py = w.t ? y2 : y1;
          const near = (ax, ay) => Math.abs(ax - px) < 2 && Math.abs(ay - py) < 2;
          const opts = [];
          w.segs.forEach((g, i) => { if (i === w.seg) return; if (near(g[0], g[1])) opts.push([i, 0, 1]); else if (near(g[2], g[3])) opts.push([i, 1, -1]); });
          if (opts.length && Math.random() < 0.85) { const o = opts[Math.floor(Math.random() * opts.length)]; w.seg = o[0]; w.t = o[1]; w.dir = o[2]; }
          else w.dir = -w.dir;
          if (w.job) w.pause = Phaser.Math.FloatBetween(0.6, 1.6);   // mengambil / menaruh barang
          else if (Math.random() < 0.25) w.pause = Phaser.Math.FloatBetween(0.5, 2);
        }
        const g = w.segs[w.seg];
        nx = g[0] + (g[2] - g[0]) * w.t; ny = g[1] + (g[3] - g[1]) * w.t + 1;
      }
      if (Math.abs(nx * S - s.x) > 0.01) s.setFlipX(nx * S < s.x);
      s.setPosition(nx * S, ny * S).setDepth(4 + ny / 200);
      if (w.carry) w.carry.setPosition(s.x, s.y - s.displayHeight + S * 0.5).setDepth(s.depth + 0.001).setVisible(w.dir === 1 && s.visible);
      setWalk(true);
    }
  }

  // { crowd: 'goto'|'leave'|'roam', side, x, y, frac, spread, rush }
  crowd(st) {
    const sides = st.side === 'right' ? [1] : st.side === 'left' ? [0] : [0, 1];
    let ws = (this.walkers || []).filter(w => sides.includes(w.side));
    if (st.crowd !== 'roam') ws = ws.filter(w => w.mode !== 'gone');
    ws = Phaser.Utils.Array.Shuffle(ws.slice()).slice(0, Math.ceil(ws.length * (st.frac ?? 1)));
    ws.forEach(w => {
      w.pause = Math.random() * 0.4; w.rush = st.rush || 1;
      if (st.crowd === 'goto') { w.mode = 'goto'; w.tx = st.x + Phaser.Math.FloatBetween(-1, 1) * (st.spread ?? 10); w.ty = st.y + Phaser.Math.FloatBetween(-1, 1) * (st.spread ?? 10) * 0.6; }
      else if (st.crowd === 'leave') { const mid = w.side * W + W / 2; w.mode = 'leave'; w.tx = w.spr.x / S < mid ? w.side * W - 8 : w.side * W + W + 8; w.ty = w.spr.y / S; }
      else {
        if (w.mode === 'gone') { w.spr.setVisible(true); w.spr.x = (w.side * W + (Math.random() < 0.5 ? -6 : W + 6)) * S; }
        const g = w.segs[w.seg]; w.mode = 'return'; w.rush = 1;
        w.tx = g[0] + (g[2] - g[0]) * w.t; w.ty = g[1] + (g[3] - g[1]) * w.t + 1;
      }
    });
    return this.wait(st.dur ?? 0);
  }

  // ganti tekstur banyak prop (id berawalan sama) satu per satu — mis. sawah mengering
  swapAll(st) {
    const list = Phaser.Utils.Array.Shuffle(Object.entries(this.actors).filter(([id]) => id.startsWith(st.swapAll)).map(([, a]) => a));
    const gap = st.stagger ?? 90;
    list.forEach((a, i) => this.time.delayedCall(i * gap, () => {
      if (!a.spr.active) return;
      a.spr.setTexture(st.to);
      const b = a.spr.scaleX;
      this.tweens.add({ targets: a.spr, scaleX: b * 1.15, scaleY: b * 1.15, duration: 110, yoyo: true });
    }));
    return this.wait(st.dur ?? 0);
  }

  // ---------- tokoh bekerja (mencangkul) ----------
  work(st) {
    const a = this.actor(st.work);
    if (st.stop) { a.work = null; a.busy = false; a.spr.setTexture(`${a.sprite}_0`); return this.wait(st.dur ?? 50); }
    makeToolFrames(this, a.sprite);
    this.calm(a);
    a.busy = true; a.spr.stop(); a.spr.angle = 0;
    a.work = { f: 0, t: 0, every: st.speed || 420, ground: st.ground || 'wet' };
    a.spr.setTexture(`${a.sprite}_hoe_0`);
    return this.wait(st.dur ?? 0);
  }

  tickWork(delta) {
    Object.values(this.actors).forEach(a => {
      const w = a.work;
      if (!w || !a.spr.active) return;
      w.t += delta;
      if (w.t < (w.f ? w.every * 0.8 : w.every)) return;
      w.t = 0; w.f = 1 - w.f;
      a.spr.setTexture(`${a.sprite}_hoe_${w.f}`);
      if (!w.f || !a.spr.visible) return;
      const dir = a.spr.flipX ? -1 : 1, gx = a.spr.x + dir * 8 * S, gy = a.spr.y;
      const cols = w.ground === 'dry' ? [0xc9a85a, 0xa0703c] : [0x5d3a1a, 0x3b7fd0];
      for (let k = 0; k < 4; k++) {
        const d = this.wobj(this.add.rectangle(gx, gy - S, S, S, cols[k % 2]).setDepth(a.spr.depth + 0.1));
        this.tweens.add({ targets: d, x: gx + Phaser.Math.Between(-4, 4) * S, y: gy - Phaser.Math.Between(3, 6) * S, duration: 180, yoyo: true, ease: 'Quad.out', onComplete: () => d.destroy() });
      }
      if (w.ground === 'dry') this.puff(gx, gy - S, { dir: -dir, depth: a.spr.depth + 0.2 });
    });
  }

  // ---------- PAPAN SKOR gaya pertandingan ----------
  // { score: [['Kategori','A'], ...], sides?, names?, colors?, dur }  -> baris terakhir = poin baru
  // tim kiri = sisi kiri layar, tim kanan = sisi kanan; { head: 'SKOR AKHIR' } -> papan akhir besar
  teamInfo(st) {
    const sd = st.sides || ['A', 'B'];
    const lr = st.lr || (sd.includes('A') && sd.includes('B') ? ['A', 'B'] : sd);
    let lt = this.lastTags;
    if (!lt) { for (const ch of STORY.chapters || []) { const sc = (ch.scenes || []).find(x => x.tags); if (sc) { lt = { names: sc.tags, colors: sc.tagColors || ['#b13e53', '#38b764'] }; break; } } }
    const names = st.names || (lt && lt.names) || lr.map(l => `TIM ${l}`);
    const colors = st.colors || (lt && lt.colors) || ['#b13e53', '#38b764'];
    return { lr, names, colors };
  }
  scoreTotal() {
    if (this._scoreTotal) return this._scoreTotal;
    let m = 0;
    const walk = o => { if (!o || typeof o !== 'object') return; if (Array.isArray(o.score)) m = Math.max(m, o.score.length); Object.values(o).forEach(walk); };
    walk(STORY.chapters);
    return (this._scoreTotal = m || 5);
  }
  async scoreboard(st) {
    if (st.head) return this.scoreFinal(st);
    const GW = this.GW, GH = this.GH, V = this.V, rows = st.score;
    const { lr, names, colors } = this.teamInfo(st);
    const col = c => Phaser.Display.Color.HexStringToColor(c).color;
    const cnt = rs => lr.map(l => rs.filter(r => r[1] === l).length);
    const before = cnt(rows.slice(0, -1)), after = cnt(rows);
    const [cat, winL] = rows[rows.length - 1], wi = Math.max(0, lr.indexOf(winL));
    const w = V ? GW - 60 : 540, bw = (w - 64) / 2, bh = V ? 96 : 86;
    const x0 = (GW - w) / 2, y0 = V ? GH * 0.1 : 40;
    const parts = [], add = o => { parts.push(this.uobj(o)); return o; };
    add(this.add.rectangle(x0 - 6, y0 - 6, w + 12, bh + 12, INK, 0.95).setOrigin(0).setDepth(175).setStrokeStyle(4, 0xf4f4f4));
    const digits = [];
    [0, 1].forEach(i => {
      const bx = i ? x0 + w - bw : x0;
      add(this.add.rectangle(bx, y0, bw, bh, col(colors[i]), 1).setOrigin(0).setDepth(176));
      add(this.add.text(bx + bw / 2, y0 + 16, names[i], { fontFamily: FONT, fontSize: `${V ? 14 : 14}px`, color: '#ffffff' }).setOrigin(0.5).setDepth(177));
      digits.push(add(this.add.text(bx + bw / 2, y0 + bh / 2 + 12, String(before[i]), { fontFamily: FONT, fontSize: `${V ? 44 : 40}px`, color: '#ffffff', stroke: '#1a1c2c', strokeThickness: 6 }).setOrigin(0.5).setDepth(178)));
    });
    const vx = x0 + w / 2, vy = y0 + bh / 2;
    add(this.add.rectangle(vx, vy, 40, 40, 0xef7d57).setAngle(45).setDepth(179).setStrokeStyle(3, 0x1a1c2c));
    add(this.add.text(vx, vy, 'VS', { fontFamily: FONT, fontSize: '13px', color: '#ffffff' }).setOrigin(0.5).setDepth(180));
    const total = Math.max(this.scoreTotal(), rows.length), dr = 7, gap = 22;
    const dy = y0 + bh + 20, dx0 = vx - (total - 1) * gap / 2;
    const dots = [];
    for (let k = 0; k < total; k++) {
      const r = rows[k], c = r ? col(colors[Math.max(0, lr.indexOf(r[1]))]) : 0x333c57;
      dots.push(add(this.add.circle(dx0 + k * gap, dy, dr, c).setDepth(177).setStrokeStyle(2, 0xf4f4f4)));
    }
    const ribbon = add(this.add.text(vx, dy + 34, `+1 ${names[wi]}  ·  ${cat.toUpperCase()}`, { fontFamily: FONT, fontSize: `${V ? 16 : 16}px`, color: '#1a1c2c', backgroundColor: '#ffcd75', padding: { x: 12, y: 8 } }).setOrigin(0.5).setDepth(178));
    this.extras.push(...parts);
    const off = -(y0 + bh + 120);
    parts.forEach(o => { o._y = o.y; o.y += off; });
    ribbon.setAlpha(0); dots[rows.length - 1].setScale(0);
    await this.tween({ targets: parts, y: { getEnd: t => t._y }, duration: 380, ease: 'Back.out' });
    const d = digits[wi];
    this.sfx('success', 0.7);
    await this.tween({ targets: d, scaleY: 0, duration: 90 });
    d.setText(String(after[wi]));
    this.tween({ targets: d, scaleY: 1, scaleX: { from: 1.6, to: 1 }, duration: 260, ease: 'Back.out' });
    const fl = add(this.add.rectangle(wi ? x0 + w - bw : x0, y0, bw, bh, 0xffffff, 0.85).setOrigin(0).setDepth(177.5));
    this.extras.push(fl);
    this.tweens.add({ targets: fl, alpha: 0, duration: 380 });
    for (let k = 0; k < 14; k++) {
      const c = [0xffcd75, 0xf4f4f4, col(colors[wi]), 0x41a6f6][k % 4];
      const px = add(this.add.rectangle(d.x, d.y, 6, 6, c).setDepth(181));
      this.extras.push(px);
      const ang = (k / 14) * Math.PI * 2, dist = Phaser.Math.Between(40, 90);
      this.tweens.add({ targets: px, x: d.x + Math.cos(ang) * dist, y: d.y + Math.sin(ang) * dist + 30, alpha: 0, angle: 180, duration: 650, ease: 'Quad.out' });
    }
    this.tweens.add({ targets: dots[rows.length - 1], scale: 1, duration: 300, ease: 'Back.out' });
    this.tweens.add({ targets: ribbon, alpha: 1, scale: { from: 0.6, to: 1 }, duration: 260, ease: 'Back.out' });
    await this.wait(st.dur ?? 1600);
    const live = parts.filter(o => o.active);
    await this.tween({ targets: live, y: `-=${y0 + bh + 140}`, duration: 300, ease: 'Quad.in' });
    live.forEach(o => o.active && o.destroy());
  }
  // versi tidak menahan narasi (corner: true)
  scoreCorner(st) { this.scoreboard(st); return this.wait(0); }

  // papan SKOR AKHIR: dua kolom tim + daftar kemenangan per tim + pita MENANG
  async scoreFinal(st) {
    const GW = this.GW, GH = this.GH, V = this.V, rows = st.score;
    const { lr, names, colors } = this.teamInfo(st);
    const col = c => Phaser.Display.Color.HexStringToColor(c).color;
    const sc = lr.map(l => rows.filter(r => r[1] === l).length);
    const lh = V ? 34 : 28;
    const w = V ? GW - 40 : 640, bw = (w - 70) / 2, x0 = (GW - w) / 2, y0 = V ? GH * 0.16 : 64;
    const bh = (V ? 130 : 116) + Math.max(...sc) * lh;
    const parts = [], add = o => { parts.push(this.uobj(o)); return o; };
    add(this.add.rectangle(0, 0, GW, GH, INK, 0.55).setOrigin(0).setDepth(174));
    const blocks = [];
    [0, 1].forEach(i => {
      const bx = i ? x0 + w - bw : x0;
      blocks.push(add(this.add.rectangle(bx, y0, bw, bh, col(colors[i]), 1).setOrigin(0).setDepth(176).setStrokeStyle(4, 0xf4f4f4)));
      add(this.add.text(bx + bw / 2, y0 + 22, names[i], { fontFamily: FONT, fontSize: '14px', color: '#ffffff' }).setOrigin(0.5).setDepth(177));
      add(this.add.text(bx + bw / 2, y0 + 72, String(sc[i]), { fontFamily: FONT, fontSize: `${V ? 54 : 50}px`, color: '#ffffff', stroke: '#1a1c2c', strokeThickness: 7 }).setOrigin(0.5).setDepth(178));
      rows.filter(r => r[1] === lr[i]).forEach((r, k) => add(this.add.text(bx + bw / 2, y0 + (V ? 130 : 118) + k * lh, `+ ${r[0].toUpperCase()}`, { fontFamily: FONT, fontSize: `${V ? 11 : 10}px`, color: '#1a1c2c', backgroundColor: '#f4f4f4', padding: { x: 8, y: 6 } }).setOrigin(0.5).setDepth(178)));
    });
    add(this.add.text(GW / 2, y0 - 8, st.head, { fontFamily: FONT, fontSize: `${V ? 20 : 18}px`, color: '#1a1c2c', backgroundColor: '#ffcd75', padding: { x: 14, y: 8 } }).setOrigin(0.5).setDepth(183));
    const vx = x0 + w / 2, vy = y0 + 72;
    add(this.add.rectangle(vx, vy, 48, 48, 0xef7d57).setAngle(45).setDepth(179).setStrokeStyle(3, 0x1a1c2c));
    add(this.add.text(vx, vy, 'VS', { fontFamily: FONT, fontSize: '15px', color: '#ffffff' }).setOrigin(0.5).setDepth(180));
    this.extras.push(...parts);
    parts.forEach(o => o.setAlpha(0));
    await this.tween({ targets: parts, alpha: 1, duration: 260 });
    const wi = sc[0] === sc[1] ? -1 : (sc[0] > sc[1] ? 0 : 1);
    await this.wait(250);
    const bx = wi < 0 ? GW / 2 : (wi ? x0 + w - bw : x0) + bw / 2;
    const win = add(this.add.text(bx, y0 + bh + 6, wi < 0 ? 'SERI!' : 'MENANG!', { fontFamily: FONT, fontSize: `${V ? 18 : 16}px`, color: '#ffffff', backgroundColor: '#e43b44', padding: { x: 10, y: 7 } }).setOrigin(0.5).setDepth(182).setAngle(-5));
    this.extras.push(win);
    this.sfx('stamp'); this.time.delayedCall(160, () => this.sfx('success', 0.7));
    this.tween({ targets: win, scale: { from: 2.4, to: 1 }, duration: 260, ease: 'Back.out' });
    if (wi >= 0) this.tweens.add({ targets: blocks[1 - wi], alpha: 0.55, duration: 300 });
    await this.wait(st.dur ?? 1600);
    if (st.keep) return;
    await this.tween({ targets: parts, alpha: 0, duration: 220 });
    parts.forEach(o => o.destroy());
  }

  // ---------- kartu kutipan: 1 frame bersih (punchline + status skor) untuk di-screenshot ----------
  // { quote: 'Teks punchline', sub: 'Infrastruktur: B ✓', dur, ukuran }   ukuran = besar huruf (opsional, bawaan 22)
  async quoteCard(st) {
    const GW = this.GW, GH = this.GH, V = this.V;
    const bg = this.uobj(this.add.rectangle(0, 0, GW, GH, 0x29366f, 1).setOrigin(0).setDepth(185));
    const fs = st.ukuran || 22;
    const q = this.uobj(this.add.text(GW / 2, GH * (V ? 0.42 : 0.4), `"${st.quote}"`, { fontFamily: FONT, fontSize: `${fs}px`, color: '#ffffff', align: 'center', lineSpacing: 10, wordWrap: { width: GW * (V ? 0.84 : 0.72) } }).setOrigin(0.5).setDepth(186));
    const parts = [bg, q];
    if (st.sub) parts.push(this.uobj(this.add.text(GW / 2, q.y + q.height / 2 + 48, st.sub, { fontFamily: FONT, fontSize: `${V ? 18 : 16}px`, color: '#1a1c2c', backgroundColor: '#ffcd75', padding: { x: 12, y: 8 } }).setOrigin(0.5).setDepth(186)));
    parts.push(this.uobj(this.add.text(GW / 2, GH - (V ? 120 : 40), STORY.title || '', { fontFamily: FONT, fontSize: '11px', color: '#94b0c2' }).setOrigin(0.5).setDepth(186)));
    this.extras.push(...parts);
    parts.forEach(o => o.setAlpha(0));
    await this.tween({ targets: parts, alpha: 1, duration: 220 });
    await this.wait(st.dur ?? 1600);
    await this.tween({ targets: parts, alpha: 0, duration: 220 });
    parts.forEach(o => o.destroy());
  }

  // ---------- kotak dialog berfoto (tokoh "berbicara", teks saja) ----------
  // batas atas aman untuk kotak info: di bawah jam & label sisi yang ada di area [x0, x1]
  safeTop(x0, x1, min = 0) {
    let y = min;
    const objs = [...(this.tags || []), ...(this.badges || []).flat(), this.clockText];
    objs.forEach(o => { if (o && o.active && o.visible && o.alpha > 0 && o.x < x1 && o.x + o.width > x0) y = Math.max(y, o.y + o.height + 8); });
    return y;
  }
  async dialog(st, run) {
    const a = this.actor(st.dialog);
    const GW = this.GW, V = this.V;
    const bw = Math.min(V ? GW - 40 : 820, GW - 40), ps = V ? 104 : 92, bh = ps + 24;
    const bx = (GW - bw) / 2, by = st.top ?? this.safeTop(bx, bx + bw, V ? this.GH * 0.14 : 58);
    const parts = [];
    parts.push(this.uobj(this.add.rectangle(bx, by, bw, bh, 0xf4e4c1, 0.97).setOrigin(0).setDepth(170).setStrokeStyle(5, 0x8b5a2b)));
    const fx = bx + bw - ps - 12, fy = by + 12;
    parts.push(this.uobj(this.add.rectangle(fx, fy, ps, ps, 0x5fcde4).setOrigin(0).setDepth(171).setStrokeStyle(4, INK)));
    let key = st.face || `${a.sprite}_0`;
    if (this.hdMap && this.hdMap[key]) key = this.hdMap[key];                // potret dialog: pakai tekstur HD aslinya
    const src = this.textures.get(key).getSourceImage();
    const face = this.uobj(this.add.image(fx + ps / 2, fy + 6, key).setOrigin(0.5, 0).setDepth(172));
    face.setScale((ps - 16) / src.width).setCrop(0, 0, src.width, Math.min(src.height, src.width * 0.95));
    parts.push(face);
    const nm = st.name || (a.tagText && a.tagText.text) || a.name;
    parts.push(this.uobj(this.add.text(fx + ps / 2, fy + ps + 2, nm, { fontFamily: FONT, fontSize: '10px', color: '#ffffff', backgroundColor: '#1a1c2c', padding: { x: 4, y: 3 } }).setOrigin(0.5, 0.5).setDepth(173)));
    const txt = this.uobj(this.add.text(bx + 18, by + 18, '', { fontFamily: FONT, fontSize: V ? '17px' : '16px', color: '#1a1c2c', lineSpacing: 10, wordWrap: { width: bw - ps - 54 } }).setDepth(172));
    parts.push(txt);
    const wrapped = txt.getWrappedText(st.dialog_text || st.text).join('\n');
    parts.forEach(o => o.setAlpha(0));
    this.extras.push(...parts);
    await this.tween({ targets: parts, alpha: 1, duration: 160 });
    await this.typewrite(txt, wrapped, run, 28);
    await this.wait(st.dur ?? Math.max(1200, wrapped.length * 35));
    if (st.keep) return;
    await this.tween({ targets: parts, alpha: 0, duration: 200 });
    parts.forEach(o => o.destroy());
  }

  // ---------- transisi awan (masuk dari ketinggian) ----------
  async cloudCover(cover) {
    const GW = this.GW, GH = this.GH, q = !!STORY.awanCepat;   // awanCepat: awan ±0,8 dtk, putih penuh ≤0,4 dtk
    if (cover) {
      this.cloudObjs = [];
      const sc = Math.max(GW, GH) / 64 * 0.62;
      const white = this.uobj(this.add.rectangle(0, 0, GW, GH, 0xf4f4f4).setOrigin(0).setDepth(940).setAlpha(0), true);
      this.cloudObjs.push(white);
      const tw = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        const img = this.uobj(this.add.image(GW * 1.3 + c * GW * 0.35, (r + 0.3) * GH / 3.4 + Phaser.Math.Between(-20, 20), 'awan_besar').setScale(sc).setDepth(950), true);
        this.cloudObjs.push(img);
        tw.push(this.tween({ targets: img, x: c * GW * 0.33 + Phaser.Math.Between(-30, 30), duration: q ? 330 + r * 30 : 650 + r * 60, ease: 'Cubic.easeOut' }));
      }
      tw.push(this.tween({ targets: white, alpha: 1, duration: q ? 220 : 600, delay: q ? 200 : 250 }));
      await Promise.all(tw);
    } else {
      const objs = this.cloudObjs || [];
      this.cloudObjs = null;
      await Promise.all(objs.map(o => this.tween(o.type === 'Rectangle' ? { targets: o, alpha: 0, duration: q ? 220 : 450 } : { targets: o, x: o.x - GW * 1.6, duration: q ? 520 : 900, ease: q ? 'Quad.easeIn' : 'Cubic.easeIn' })));
      objs.forEach(o => o.destroy());
    }
  }

  // ---------- gerak "hidup" (napas, menoleh, melangkah kecil, burung lewat) ----------
  calm(a) {
    if (!a || a.prop) return;
    a.look++;
    if (a.fid) { a.fid.forEach(t => t.remove()); a.fid = null; }
    if (a.ftw) {
      if (a.ftw.some(t => t.isPlaying())) { a.spr.y = a.restY; a.spr.angle = 0; }
      a.ftw.forEach(t => t.stop()); a.ftw = null;
    }
    if (a.spr.anims && a.spr.anims.isPlaying && a.spr.texture.key.startsWith(a.sprite + '_')) { a.spr.stop(); a.spr.setTexture(`${a.sprite}_0`); }
  }

  ftween(a, cfg) {
    a.ftw = (a.ftw || []).filter(t => t.isPlaying());
    const t = this.tweens.add(cfg); a.ftw.push(t); return t;
  }

  canFidget(a) {
    const s = a.spr;
    return s.active && s.visible && s.alpha > 0.95 && !a.busy && !a.tenang && !this.tweens.isTweening(s);   // aktor { tenang: true } hanya bernapas (tidak menoleh/bergeser sendiri)
  }

  fidget(a, now) {
    const s = a.spr, S1 = S;
    a.nextFidget = now + Phaser.Math.Between(1800, 4200);
    if (!this.canFidget(a)) return;
    a.restY = s.y;
    if (a.critter) {   // ayam/kucing: mematuk atau melompat kecil, kadang pindah sedikit
      const r = Math.random();
      if (r < 0.45) this.ftween(a, { targets: s, angle: s.flipX ? -18 : 18, duration: 120, yoyo: true, repeat: 1 });
      else if (r < 0.7) this.ftween(a, { targets: s, y: s.y - 2 * S1, duration: 130, yoyo: true });
      else { const away = s.x - a.homeX; const dx = Math.abs(away) > 2 * S1 ? -away : Phaser.Math.Between(-5, 5) * S1; s.setFlipX(dx < 0); this.ftween(a, { targets: s, x: s.x + dx, duration: 400 }); }
      return;
    }
    const idle = s.texture.key === `${a.sprite}_0`;
    const r = Math.random();
    if (r < 0.32 && idle) {          // melangkah kecil lalu kembali menghadap semula
      const away = s.x - a.homeX;
      const dx = Math.abs(away) > 2 * S1 ? -away : (Math.random() < 0.5 ? -1 : 1) * (ceritaBaru() ? Phaser.Math.Between(1, 2) : Phaser.Math.Between(3, 6)) * S1;   // duduk berjajar rapat: geser kecil saja
      const face = s.flipX, tok = ++a.look;
      s.setFlipX(dx < 0); s.play(`${a.sprite}_walk`);
      this.ftween(a, { targets: s, x: s.x + dx, duration: Math.abs(dx / S1) * 90, onComplete: () => {
        if (a.look !== tok || !s.active) return;
        s.stop(); s.setTexture(`${a.sprite}_0`);
        this.time.delayedCall(500, () => { if (a.look === tok) s.setFlipX(face); });
      } });
    } else if (r < 0.58) {           // menoleh sebentar
      const face = s.flipX, tok = ++a.look;
      s.setFlipX(!face);
      this.time.delayedCall(Phaser.Math.Between(900, 1600), () => { if (a.look === tok && s.active) s.setFlipX(face); });
    } else if (r < 0.82) {           // mengangguk / melompat kecil
      this.ftween(a, { targets: s, y: s.y - 1.5 * S1, duration: 140, yoyo: true, repeat: Math.random() < 0.4 ? 1 : 0, ease: 'Quad.out' });
    } else {                         // condong (seperti berbicara/berpikir)
      this.ftween(a, { targets: s, angle: s.flipX ? -5 : 5, duration: 260, yoyo: true, hold: 500, ease: 'Sine.inOut' });
    }
  }

  // tokoh yang namanya disebut narator melompat kecil
  reactToName(st, ms) {
    if (!this.life) return;
    const spoken = (st.speak || st.caption || '').toLowerCase();
    Object.values(this.actors).forEach(a => {
      if (a.prop || !a.call || !this.canFidget(a)) return;
      const i = spoken.indexOf(a.call);
      if (i < 0) return;
      const t = this.time.delayedCall(Math.min(ms * i / Math.max(1, spoken.length), ms - 400), () => {
        if (!this.canFidget(a)) return;
        a.restY = a.spr.y;
        this.ftween(a, { targets: a.spr, y: a.spr.y - 3 * S, duration: 150, yoyo: true, repeat: 1, ease: 'Quad.out' });
        a.nextFidget = this.time.now + 2500;
      });
      (a.fid = a.fid || []).push(t);
    });
  }

  lifeTick(time) {
    if (!this.life) return;
    Object.values(this.actors).forEach(a => {
      if (a.prop) return;
      const s = a.spr;
      if (s.active && s.visible && !a.busy && !this.tweens.isTweening(s)) {
        s.scaleY = Math.abs(s.scaleX) * (1 + 0.035 * Math.sin(time / 520 + a.phase));   // bernapas
        if (time >= a.nextFidget) this.fidget(a, time);
      }
    });
    (this.critters || []).forEach(c => { if (c.spr.active && time >= c.nextFidget) this.fidget(c, time); });
    if (this.lifeBirds && time >= this.nextBird) {
      this.nextBird = time + Phaser.Math.Between(7000, 12000);
      const n = Phaser.Math.Between(1, 3), y0 = Phaser.Math.Between(10, 34), rtl = Math.random() < 0.5;
      for (let i = 0; i < n; i++) {
        const sx = rtl ? (this.sceneW + 20 + i * 14) * S : (-20 - i * 14) * S;
        const b = this.wobj(this.add.sprite(sx, (y0 + i * 5) * S, 'bird_0').setScale(S * 0.8).setDepth(3).setFlipX(rtl));
        b.play('bird_fly');
        this.tweens.add({ targets: b, x: rtl ? -30 * S : (this.sceneW + 30) * S, duration: 9000 + i * 500, delay: i * 250, onComplete: () => b.destroy() });
        this.tweens.add({ targets: b, y: b.y - 4 * S, yoyo: true, repeat: -1, duration: 700, ease: 'Sine.inOut' });
      }
    }
  }

  stopRain() { if (this.rain) { this.rain.g.destroy(); this.rain = null; } }
  tickRain(delta) {
    const r = this.rain; if (!r || !r.g.active) return;
    const vp = r.side ? this.ctl[this.sideIdx(r.side)].vp : { x: 0, y: 0, w: this.GW, h: this.GH };
    r.g.clear();
    if (vp.w < 4 || vp.h < 4) return;
    r.g.lineStyle(2, 0x9fd4ff, 0.7);
    for (const d of r.drops) {
      d.y += d.v * delta; d.x -= d.v * 0.22 * delta;
      if (d.y > 1.05) { d.y = -0.05; d.x = Phaser.Math.FloatBetween(0, 1.15); }
      const x = vp.x + d.x * vp.w, y = vp.y + d.y * vp.h;
      if (x < vp.x || x > vp.x + vp.w - 3 || y < vp.y || y > vp.y + vp.h - 14) continue;
      r.g.lineBetween(x, y, x - 3, y + 14);
    }
  }

  // ---------- loop per frame ----------
  update(time, delta) {
    this.tickRain(delta);
    this.tickBuzz(time);
    this.tickLinks();
    this.tickSorak(time); this.tickIsak(time);
    this.tickGelembung(time);
    this.lifeTick(time);
    this.tickWalkers(delta / 1000);
    this.tickWork(delta);
    // kamera
    this.ctl.forEach(c => {
      const cam = c.cam, vp = c.vp;
      if (vp.w < 4 || vp.h < 4) { cam.setVisible(false); return; }
      cam.setVisible(true);
      cam.setViewport(Math.round(vp.x), Math.round(vp.y), Math.round(vp.w), Math.round(vp.h));
      const rw = c.region[1] - c.region[0];
      // 'fit width' (peta/bumi): seluruh lebar terlihat, sisa atas-bawah diisi warna latar
      const base = this.fitWidth ? vp.w / (rw * S) : Math.max(vp.h / (H * S), vp.w / (rw * S));
      const breathe = 1 + 0.018 * Math.sin(time / 2200 + c.phase);       // kamera selalu "bernapas"
      let z = this.V ? 1 + (c.z - 1) * 0.55 : c.z;   // 9:16 sudah lebih dekat, zoom naskah diperhalus
      if (this.hdMap && this.split && !this.V) {        // video baru: saat layar terbelah dua, zoom maks 1 agar tepi tidak terpotong (halus saat fokus berpindah)
        const f = Phaser.Math.Clamp((vp.w - this.GW / 2) / (this.GW / 2), 0, 1), zs = Math.min(z, 1);
        z = zs + (z - zs) * f;
      }
      cam.setZoom(base * z * breathe);
      const yOff = this.extY && this.V ? (this.vGeser ?? 0.17) * H / z : 0;     // vLow 9:16: pandangan diturunkan -> kaki tokoh ±55–60% tinggi layar, di atas teks
      cam.centerOn((c.x + Math.sin(time / 3000 + c.phase) * 0.8) * S, (c.y + yOff) * S);
    });

    // pemisah layar
    const both = this.split && this.ctl[1].vp.w > 4 && this.ctl[1].vp.h > 4 && this.ctl[0].vp.w > 4 && this.ctl[0].vp.h > 4;
    this.divider.setVisible(both);
    if (both) {
      const b = this.ctl[1].vp;
      if (this.V) this.divider.setPosition(this.GW / 2, b.y).setScale(this.GW, 6);
      else this.divider.setPosition(b.x, this.GH / 2).setScale(6, this.GH);
    }

    // label sisi + badge mengikuti viewport
    this.tags.forEach((t, i) => {
      const vp = this.ctl[i].vp;
      const vis = vp.w > 120 && vp.h > 80;
      const top = this.V ? 50 : 14;
      const stackH = t.height + this.badges[i].reduce((s, b) => s + b.height + 6, 0);
      // 9:16 terbelah: label panel bawah ditaruh di bawah agar tidak tertutup narasi di tengah
      let y = (this.V && i === 1 && vp.y > 10) ? vp.y + vp.h - 170 - stackH : vp.y + (i === 0 || vp.y < 10 ? top : 14);
      // jam (pojok kiri atas) tidak boleh menutupi label sisi: label turun ke bawah jam
      const ck = this.clockText && this.clockText.active && this.clockText.visible ? this.clockText : null;
      if (ck && (ceritaBaru() ? vp.x + vp.w / 2 - t.width / 2 : vp.x) < ck.x + ck.width && Math.abs(y - ck.y) < ck.height) y = ck.y + ck.height + 6;
      if (STORY.bigTags) t.setVisible(vis).setPosition(vp.x + vp.w / 2 - t.width / 2, y);     // label sisi besar di tengah atas
      else t.setVisible(vis).setPosition(vp.x + 14, y);
      y += t.height + 8;
      this.badges[i].forEach(b => { b.setVisible(vis).setPosition(vp.x + 14, y); y += b.height + 6; });
    });

    // garis penunjuk kartu
    this.cards.forEach(cd => {
      const p = this.toScreen(cd.ctl, cd.wx, cd.wy);
      const vis = cd.ctl.cam.visible;
      cd.line.clear();
      cd.dot.setVisible(vis).setPosition(p.x, p.y);
      if (!vis) return;
      const ex = p.x < cd.box.x ? cd.box.x : cd.box.x + cd.box.width;
      const ey = Phaser.Math.Clamp(p.y, cd.box.y + 10, cd.box.y + cd.box.height - 10);
      cd.line.lineStyle(4, 0xffcd75, 1).lineBetween(ex, ey, p.x, p.y);
    });

    // label di atas kepala (saldo / nama)
    Object.values(this.actors).forEach(a => { if (a.tagText && a.tagText.active) a.tagText.setPosition(a.spr.x, a.tagKaki !== undefined ? a.spr.y - a.tagKaki * S : a.spr.y - a.spr.height * Math.abs(a.spr.scaleX) - 2 * S).setVisible(a.spr.visible); });
    if (this.hdMap) {                                                         // video baru: label nama tidak membesar berlebihan saat kamera zoom tinggi
      const base = S / 2.5;
      Object.values(this.actors).forEach(a => {
        const t = a.tagText; if (!t || !t.active || this.tweens.isTweening(t)) return;
        const cam = this.ctl[this.split && a.spr.x >= W * S ? 1 : 0].cam, cz = cam.zoom;
        t.setScale(base * Math.min(1, 1.9 / Math.max(0.01, cz)));
        const wv = cam.worldView, hw = t.displayWidth / 2 + 2 / cz;               // label nama tetap di dalam layar
        if (wv.width > hw * 2) t.x = Phaser.Math.Clamp(t.x, wv.x + hw, wv.right - hw);
      });
    }
    if (this.hdMap) {                                                         // video baru: label nama yang bertumpuk dinaikkan bergantian
      const tags = Object.values(this.actors).map(a => a.tagText).filter(t => t && t.active && t.visible && t.alpha > 0).sort((p, q) => p.x - q.x);
      for (let i = 1; i < tags.length; i++) for (let j = 0; j < i; j++) {
        const a = tags[j].getBounds(), b = tags[i].getBounds();
        if (a.right > b.left + 1 && b.right > a.left + 1 && a.bottom > b.top + 1 && b.bottom > a.top + 1) tags[i].y = a.top - 1 + (tags[i].y - b.bottom);
      }
    }

    // jalur kapal
    for (const rt of Object.values(this.routes)) {
      rt.g.clear();
      if (rt.reveal <= 0) { rt.ships.forEach(sp => sp.setVisible(false)); continue; }
      const n = rt.pts.length - 1, upto = Math.floor(rt.reveal * n);
      const off = rt.blocked ? 0 : Math.floor(time / 110);
      rt.g.lineStyle(S * 0.7, rt.blocked ? 0xe43b44 : rt.color, 0.95);
      for (let i = 0; i < upto; i++) {
        if (((i + n * 4 - off) % 4) < 2) rt.g.lineBetween(rt.pts[i].x, rt.pts[i].y, rt.pts[i + 1].x, rt.pts[i + 1].y);
      }
      rt.ships.forEach(sp => {
        if (!rt.blocked) sp.u = (sp.u + rt.speed * S * (delta / 1000) / rt.len) % 1;
        const pt = rt.path.getPoint(sp.u), t = rt.path.getTangent(sp.u);
        sp.setPosition(pt.x, pt.y).setFlipX(t.x < 0).setVisible(sp.u <= rt.reveal);
      });
    }

    // motor & asap
    const dt = delta / 1000;
    for (const b of this.bikes) {
      if (!b.active) continue;
      if (this.trafficOn) {
        b.x += b.vx * dt * S;
        if (b.dir > 0 && b.x > b.x1 * S) b.x = b.x0 * S;
        if (b.dir < 0 && b.x < b.x0 * S) b.x = b.x1 * S;
      }
      if (b.kind === 'gas') {
        b.y = b.baseY - ((Math.floor(time / 90 + b.variant) % 2) ? S * 0.5 : 0);
        b.puffT -= delta;
        if (b.puffT <= 0) {
          b.puffT = this.trafficOn ? 140 : 260;
          this.puff(b.x - b.dir * 9 * S, b.y - 5 * S, { dir: b.dir, depth: b.depth - 0.5 });
        }
      } else b.y = b.baseY;
    }
    for (const s of this.smokers) {
      if (!s.on || !s.obj.active) continue;
      s.t -= delta;
      if (s.t <= 0) {
        s.t = s.every;
        this.puff(s.obj.x + s.dx * S, s.obj.y + s.dy * S, { big: s.big, dark: s.dark, dir: -1, depth: s.obj.depth + 0.1 });
      }
    }
  }

  spawnActor(a) {
    const spr = this.wobj(this.add.sprite(a.x * S, (a.y ?? GROUND) * S, `${a.sprite}_0`).setOrigin(0.5, 1).setScale(S * (a.scale || 1)).setDepth(a.depth ?? 10));
    spr.setFlipX(a.face === 'left');
    if (a.hidden) spr.setVisible(false);
    this.actors[a.id] = { spr, sprite: a.sprite, tenang: !!a.tenang, name: a.name || a.id, homeX: spr.x, phase: Math.random() * 6.28,
      nextFidget: this.time.now + Phaser.Math.Between(1200, 3500), look: 0, call: a.call || (a.tag ? a.tag.toLowerCase().split(' ').pop() : null) };
    if (a.tag) this.makeTag(this.actors[a.id], a.tag, a.tagColor);
    return this.actors[a.id];
  }

  actor(id) {
    const a = this.actors[id];
    if (!a) throw new Error(`Aktor/prop "${id}" tidak ada di adegan ini`);
    return a;
  }

  spawnBirds(n) {
    for (let i = 0; i < n; i++) {
      const b = this.wobj(this.add.sprite(-20 * S - i * 18 * S, (14 + i * 6) * S, 'bird_0').setScale(S).setDepth(3));
      b.play('bird_fly');
      this.tweens.add({ targets: b, x: (this.sceneW + 30) * S, duration: 9000 + i * 600, delay: i * 300 });
      this.tweens.add({ targets: b, y: b.y - 4 * S, yoyo: true, repeat: -1, duration: 700, ease: 'Sine.inOut' });
    }
  }

  // ---------- gaya "simulasi" ----------
  // jam simulasi di pojok kiri atas; { clock: 'BULAN', from: 1, to: 6, dur } menghitung maju
  async clock(st) {
    if (!this.clockText || !this.clockText.active) {
      this.clockText = this.uobj(this.add.text(14, this.V ? 52 : 14, '', {
        fontFamily: FONT, fontSize: `${STORY.ukJam ?? (this.V ? 16 : 15)}px`, color: '#ffffff', backgroundColor: '#1a1c2c', padding: { x: 10, y: 8 },
      }).setDepth(165));
    }
    const set = t => this.clockText.setText(`${st.prefix ?? STORY.awalanJam ?? '>> '}${t}`);
    if (st.from === undefined) {
      set(st.clock);
      if (!st.instant) { this.clockText.setScale(1.25); await this.tween({ targets: this.clockText, scale: 1, duration: 200 }); }
      return;
    }
    const d = st.to >= st.from ? 1 : -1, n = Math.abs(st.to - st.from), step = (st.dur ?? 1500) / Math.max(1, n);   // to < from: jam mundur
    this.sfx('tick', 0.6);
    for (let i = st.from; d > 0 ? i <= st.to : i >= st.to; i += d) {
      set(`${st.clock} ${i}`);
      this.clockText.setColor(i === st.to ? '#ffffff' : '#ffcd75');
      if (i !== st.to) await this.wait(step);
    }
    this.clockText.setScale(1.25);
    await this.tween({ targets: this.clockText, scale: 1, duration: 200 });
  }

  // stempel besar: { stamp: 'DITOLAK', color: '#e43b44' }
  async stamp(st) {
    const col = st.color || '#e43b44';
    const [fx, fy] = st.at || [0.5, 0.42];
    const t = this.uobj(this.add.text(this.GW * fx, this.GH * fy, st.stamp, {
      fontFamily: FONT, fontSize: `${st.size || (this.V ? 44 : 52)}px`, align: 'center', color: col, stroke: '#f4f4f4', strokeThickness: 8,
      backgroundColor: '#f4f4f4', padding: { x: 18, y: 14 },
    }).setOrigin(0.5).setDepth(190).setAngle(st.angle ?? -10).setScale(2.6).setAlpha(0));
    const border = this.uobj(this.add.rectangle(t.x, t.y, t.width + 10, t.height + 10).setStrokeStyle(8, Phaser.Display.Color.HexStringToColor(col).color).setDepth(191).setAngle(t.angle).setScale(2.6).setAlpha(0));
    await this.tween({ targets: [t, border], scale: 1, alpha: 1, duration: 140, ease: 'Quad.easeIn' });
    this.sfx('stamp', st.vol ?? 1);
    this.time.delayedCall(180, () => this.sfx(st.color && st.color !== '#e43b44' ? 'success' : 'buzz', 0.7 * (st.vol ?? 1)));
    this.ctl.forEach(c => c.cam.shake(220, 0.012));
    this.time.delayedCall(st.life ?? 1600, () => {
      if (t.active) this.tweens.add({ targets: [t, border], alpha: 0, duration: 200, onComplete: () => { t.destroy(); border.destroy(); } });
    });
    await this.wait(st.dur ?? 200);
  }

  // struk tagihan ala kasir: { receipt: 'STRUK TAGIHAN DIMAS', lines: [['HP', 'Rp4.000.000'], ...], total: [...], note }
  async receipt(st) {
    const w = this.V ? 500 : 560, pad = 20;
    const style = (size, color = '#1a1c2c') => ({ fontFamily: FONT, fontSize: `${size}px`, color });
    const x0 = this.GW / 2 - w / 2, y0 = this.V ? 150 : 30;
    const dim = this.uobj(this.add.rectangle(0, 0, this.GW, this.GH, 0x05060f, 0.6).setOrigin(0).setDepth(184).setAlpha(0));
    this.tweens.add({ targets: dim, alpha: 1, duration: 250 });
    this.extras.push(dim);
    const box = this.uobj(this.add.container(0, 0).setDepth(185));
    const paper = this.add.rectangle(x0, y0, w, 10, 0xf4f4f4).setOrigin(0);
    box.add(paper);
    let y = y0 + pad;
    const addRow = (left, right, size = 17, color) => {
      const l = this.add.text(x0 + pad, y, left, style(size, color));
      const r = right ? this.add.text(x0 + w - pad, y, right, style(size, color)).setOrigin(1, 0) : null;
      box.add(l); if (r) box.add(r);
      y += l.height + 10;
      return [l, r].filter(Boolean);
    };
    const dash = () => { const d = this.add.text(x0 + pad, y, '- '.repeat(Math.floor((w - pad * 2) / 22)), style(12, '#94b0c2')); box.add(d); y += d.height + 8; return [d]; };
    const rows = [];
    rows.push(addRow(st.receipt, null, 20));
    rows.push(dash());
    st.lines.forEach(([a, b]) => rows.push(addRow(a, b)));
    rows.push(dash());
    if (st.total) rows.push(addRow(st.total[0], st.total[1], 20, '#e43b44'));
    if (st.note) rows.push(addRow(st.note, null, 13, '#b13e53'));
    paper.height = y - y0 + pad / 2;
    paper.setSize(w, y - y0 + pad / 2);
    // gerigi bawah
    const g = this.add.graphics();
    g.fillStyle(0xf4f4f4);
    for (let x = x0; x < x0 + w; x += 16) g.fillTriangle(x, y0 + paper.height, x + 16, y0 + paper.height, x + 8, y0 + paper.height + 10);
    box.add(g);
    rows.flat().forEach(o => o.setAlpha(0));
    this.extras.push(box);
    box.y = -20; box.alpha = 0;
    await this.tween({ targets: box, y: 0, alpha: 1, duration: 250, ease: 'Quad.out' });
    for (const r of rows) { r.forEach(o => o.setAlpha(1)); await this.wait(st.stagger ?? 380); }
    this.sfx('kaching');
    await this.wait(st.dur ?? 300);
  }

  // label saldo/nama di atas kepala tokoh (ikut zoom dunia)
  makeTag(a, text, color) {
    a.tagText = this.wobj(this.add.text(a.spr.x, a.spr.y, text, {
      fontFamily: FONT, fontSize: '7px', color: '#ffffff', backgroundColor: color || '#1a1c2c', padding: { x: 3, y: 2 }, resolution: 4,
    }).setOrigin(0.5, 1).setDepth(60).setScale(S / 2.5));
  }
  async setTag(st) {
    const a = this.actor(st.tag);
    if (!a.tagText) this.makeTag(a, st.text, st.color);
    a.tagText.setText(st.text);
    if (st.kaki !== undefined) a.tagKaki = st.kaki;   // { kaki: 4 } (opsional): label menempel di badan, 4 piksel dunia di atas telapak (bukan di atas kepala)
    if (st.color) a.tagText.setBackgroundColor(st.color);
    const base = S / 2.5;
    if (st.dari) a.tagText.setAlign('center').setLineSpacing(2);            // { dari: 0.5 } (opsional): muncul membesar dari kecil, tidak terpotong tepi layar; baris rata tengah
    a.tagText.setScale(base * (st.dari ?? 1.5));
    await this.tween({ targets: a.tagText, scale: base, duration: 250, ease: 'Back.out' });
    await this.wait(st.dur ?? 0);
  }

  // stiker reaksi: { sticker: 'cool', at: [0.75, 0.3] } (posisi relatif layar)
  // { mug: 'ny_raka_face_gatal', at: [fx, fy], life, side } -> bingkai wajah besar (ekspresi) muncul sebentar, tidak menahan langkah
  async mug(st) {
    const V = this.V, [fx, fy] = st.at || (V ? [0.76, 0.3] : [st.side === 'left' ? 0.13 : 0.87, 0.34]);
    const sz = st.size || (V ? 150 : 124), x = this.GW * fx, y = this.GH * fy;
    const fr = this.uobj(this.add.rectangle(x, y, sz, sz, Phaser.Display.Color.HexStringToColor(st.color || '#5fcde4').color).setStrokeStyle(5, INK).setDepth(176));
    const im = this.uobj(this.add.image(x, y, st.mug).setDepth(177));
    im.setScale((sz - 14) / im.width);
    const parts = [fr, im];
    if (st.name) parts.push(this.uobj(this.add.text(x, y + sz / 2 + 2, st.name, { fontFamily: FONT, fontSize: V ? '15px' : '13px', color: '#ffffff', backgroundColor: '#1a1c2c', padding: { x: 5, y: 3 } }).setOrigin(0.5, 0.5).setDepth(178)));
    parts.forEach(o => { o.baseScale = o.scale; o.setScale(0); });
    this.extras.push(...parts);
    parts.forEach(o => this.tweens.add({ targets: o, scale: o.baseScale, duration: 240, ease: 'Back.out' }));
    this.tweens.add({ targets: parts, angle: { from: -3, to: 3 }, yoyo: true, repeat: -1, duration: 420, delay: 240 });
    this.time.delayedCall(st.life ?? 1800, () => parts.forEach(o => o.active && this.tweens.add({ targets: o, scale: 0, duration: 160, onComplete: () => o.destroy() })));
    await this.wait(st.dur ?? 100);
  }

  async sticker(st) {
    const [fx, fy] = st.at || [0.78, 0.32];
    const img = this.uobj(this.add.image(this.GW * fx, this.GH * fy, `stk_${st.sticker}`).setDepth(175).setScale(0)
      .setAngle(Phaser.Math.Between(-12, 12)));
    const sc = (st.size || 1) * (this.V ? 7 : 6);
    this.tweens.add({ targets: img, scale: sc, duration: 260, ease: 'Back.out' });
    this.tweens.add({ targets: img, angle: img.angle + 6, yoyo: true, repeat: -1, duration: 260, delay: 260 });
    this.time.delayedCall(st.life ?? 1700, () => {
      if (img.active) this.tweens.add({ targets: img, scale: 0, duration: 180, onComplete: () => img.destroy() });
    });
    await this.wait(st.dur ?? 150);
  }

  async popProp(st) {
    const a = this.actor(st.pop);
    this.sfx('pop', 0.55);
    const target = a.spr.baseScale || S;
    a.spr.setVisible(true).setAlpha(1).setScale(0);
    const sp = this.wobj(this.add.image(a.spr.x, a.spr.y - a.spr.height * target / 2, 'spark').setScale(0).setDepth(30));
    this.tweens.add({ targets: sp, scale: S * 1.4, alpha: { from: 1, to: 0 }, duration: 380, onComplete: () => sp.destroy() });
    await this.tween({ targets: a.spr, scale: target, duration: 240, ease: 'Back.out' });
    await this.wait(st.dur ?? 0);
  }

  // teks kata kunci besar (gaya referensi). *kata* = sorotan kuning
  showKw(text, o = {}) {   // o.y = tinggi layar 0..1, o.x = posisi mendatar 0..1, o.besar = pengali ukuran, o.warna = warna kata kunci (semuanya opsional)
    if (this.kwObj && this.kwObj.active) this.kwObj.destroy();
    if (!text) { this.kwObj = null; return; }
    const size = this.V ? 36 : 32;
    const parts = text.split('*');
    const box = this.uobj(this.add.container(this.GW * (o.x || 0.5), o.y ? this.GH * o.y : this.V ? this.GH * (STORY.vTeks ?? 0.66) : this.GH * (ceritaBaru() ? (STORY.kataCue && this.draf && this.draf.active ? 0.85 : 0.93) : 0.84)).setDepth(160));
    let x = 0;
    const texts = parts.map((p, i) => [p, i % 2 === 1]).filter(([p]) => p !== '').map(([p, hi]) => {
      const t = this.add.text(x, 0, p, { fontFamily: FONT, fontSize: `${size}px`, color: hi ? o.warna || '#ffcd75' : '#ffffff', stroke: '#1a1c2c', strokeThickness: 10 }).setOrigin(0, 0.5);
      x += t.width;
      return t;
    });
    texts.forEach(t => { t.x -= x / 2; box.add(t); });
    const fit = Math.min(o.besar || 1, (this.GW - 40) / x);
    box.setScale(fit * 0.6);
    this.tweens.add({ targets: box, scale: fit, duration: 170, ease: 'Back.out' });
    this.kwObj = box;
  }

  // jalankan "cue" di kata tertentu dalam kalimat narasi
  // STORY.kataCue (paylater-2): cue dijangkar ke KATA, bukan ms. { at: 'kunci', geser: 120 } -> 120 ms setelah kata itu diucapkan.
  // Waktu kata: STORY.waktuKata['p1-1'].kunci (ms hasil ukur rekaman) bila ada, selain itu perkiraan dari panjang teks (tanda baca = jeda).
  msKata(vo, spoken, at, totalMs) {
    if (typeof at === 'number') return at * totalMs;
    if (!at) return 0;
    const k = at.toLowerCase(), J = (STORY.waktuKata || {})[vo] || {}, ukur = Array.isArray(J) ? undefined : J[k]; if (ukur !== undefined) return ukur;
    const i = spoken.indexOf(k); if (i < 0) { console.warn('kata cue tidak ditemukan:', at, vo); return 0; }
    if (Array.isArray(J) && this.cache.audio.exists(`vo-${vo}`)) {   // [[indeks huruf, ms], ...] hasil ukur tools/waktu-kata.py: awal & akhir tiap penggal ucapan
      const b = J.findIndex(([n]) => n > i); if (b < 0) return J[J.length - 1][1]; if (b === 0) return J[0][1];
      const [i0, t0] = J[b - 1], [i1, t1] = J[b]; return t0 + (t1 - t0) * (i - i0) / Math.max(1, i1 - i0);
    }
    const berat = t => [...t].reduce((n, c) => n + (/[.?!]/.test(c) ? 5 : c === ',' ? 3 : 1), 0);
    return berat(spoken.slice(0, i)) / Math.max(1, berat(spoken.replace(/[.?!"]+$/, ''))) * Math.max(1, totalMs - 320);
  }
  scheduleCues(st, totalMs, run) {
    if (STORY.kataCue) {
      const T = this.voKalimat || {}, adegan = this.actors;   // cue tidak bocor ke adegan berikutnya
      return (st.cues || []).forEach(({ at, at_, geser, sampai, ...rest }) => {
        if (at_) rest.at = at_; const t = this.msKata(T.vo, T.teks, at, totalMs) + (geser || 0);
        if (sampai) rest.dur = Math.max(60, this.msKata(T.vo, T.teks, sampai, totalMs) - t);
        this.time.delayedCall(Math.max(0, t - (st._lewat || 0)), () => { if (this.alive(run) && this.actors === adegan) this.runStep(rest, run); });
      });
    }
    const spoken = (st.speak || st.caption || st.hook || '').toLowerCase();
    (st.cues || []).forEach(cue => {
      const { at, at_, until, ms, ...rest } = cue;       // ms (opsional): waktu pasti dari awal suara (hasil ukur jeda rekaman), mengalahkan at
      if (at_) rest.at = at_;   // posisi stiker (at dipakai untuk waktu)
      const frac = a => { if (typeof a === 'number') return a; if (!a) return 0; const i = spoken.indexOf(a.toLowerCase()); return i < 0 ? 0 : i / Math.max(1, spoken.length); };
      const f = frac(at);
      if (until !== undefined) rest.dur = Math.max(0, frac(until) - f) * totalMs;   // { until: 'kata' } -> selesai tepat saat kata itu diucapkan
      this.time.delayedCall(ms !== undefined ? Math.max(0, ms - (st._lewat || 0)) : f * totalMs, () => { if (this.alive(run)) this.runStep(rest, run); });
    });
  }

  // ---------- balon pikiran, kotak ucapan, dll. (video "baca pikiran"; aset src/sprites-pikiran.js) ----------
  // { pikir: 'dimas', text: 'JANTUNG TOLONG DIAM', gaya: 'getar'|'bocor'|'kosong'|'kresek', ikon: 'hati', ukuran: 2|3|4, dari: 'salsa', life }
  //   -> awan ungu-putih di atas kepala, ikut tokoh, tidak keluar layar; panggil lagi = ganti isi; { pikir: id|[id], hapus: true } = hilang
  // { ucap: 'dimas', text: 'Hai.', life } -> kotak krem berekor; bila keduanya ada, balon pikiran naik ke atas kotak
  bungkus(text, n) {
    const out = [''];
    text.split(' ').forEach(w => { const l = out[out.length - 1]; if (l && (l + ' ' + w).length > n) out.push(w); else out[out.length - 1] = l ? `${l} ${w}` : w; });
    return out.join('\n');
  }
  buangGelembung(e, cepat) {
    if (e.mati) return; e.mati = true;
    this.gelembung = this.gelembung.filter(o => o !== e);
    const ps = e.parts.filter(o => o.active);
    if (cepat) return ps.forEach(o => o.destroy());
    this.tweens.add({ targets: ps, alpha: 0, duration: 140, onComplete: () => ps.forEach(o => o.destroy()) });
  }
  cariGelembung(id, jenis) { return this.gelembung.find(e => e.id === id && e.jenis === jenis); }
  async pikir(st) {
    if (st.hapus) { [].concat(st.pikir).forEach(id => { const e = this.cariGelembung(id, 'pikir'); if (e) this.buangGelembung(e); }); return; }
    const id = st.pikir; this.actor(id);
    const k = st.ukuran || 3, gaya = st.gaya, lama = this.cariGelembung(id, 'pikir');
    const teks = st.text ? this.bungkus(st.text, st.lebar || 12) : '';
    const [w, h] = st.ikon ? [30, 24] : teks ? bpUkuranTeks(teks) : [40, 10];
    const buat = f => { const key = `bpb_${w}x${h}_${gaya || 'biasa'}_${st.ikon || ''}_${f}`; if (!this.textures.exists(key)) bpBalon(w, h, { gaya, f, ekor: 0, isi: st.ikon && BP_IKON[st.ikon] }).toTexture(this, key); return key; };
    const kunci = gaya === 'getar' || gaya === 'bocor' ? [buat(0), buat(1)] : [buat(0)];
    ['#fbf9ff', '#fbf9ff', '#fbf9ff'].forEach((c, i) => { const g = `bpb_gel_${i}`; if (this.textures.exists(g)) return; const [rx, ry] = [[4, 3], [3, 2], [1, 1]][i], P = hdPainter(rx * 2 + 3, ry * 2 + 3); P.ell(rx + 1, ry + 1, rx, ry, c); P.rect(2, ry * 2 + 1, rx * 2 - 1, 1, '#c4b5f5'); P.outline('#5d3fa6'); P.toTexture(this, g); });
    const dep = st.depth ?? (k >= 3 ? 172 : 168);
    const img = this.uobj(this.add.image(0, 0, kunci[0]).setOrigin(0.5, 0).setDepth(dep)), fh = img.height, bodi = h + 18;
    img.setCrop(0, 0, img.width, bodi);
    const gel = [0, 1, 2].map(i => this.uobj(this.add.image(0, 0, `bpb_gel_${i}`).setDepth(dep - 0.5).setScale(k)));
    const txt = teks ? this.uobj(this.add.text(0, 0, teks, { fontFamily: FONT, fontSize: `${8 * k}px`, color: gaya === 'getar' ? '#b13e53' : '#3a2570', align: 'center', lineSpacing: 3 * k }).setOrigin(0.5).setDepth(dep + 0.1)) : null;
    const e = { id, jenis: 'pikir', k, gaya, kunci, img, gel, txt, bw: img.width * k, bh: bodi * k, mid: (9 + h / 2) * k, fh, dx: st.dx || 0, dy: st.dy || 0, arah: st.arah, muncul: 0, lompat: null, parts: [img, ...gel, txt].filter(Boolean) };
    if (st.dari) {                                                            // melompat dari kepala tokoh lain (lengkung)
      const a = this.actor(st.dari), b = this.actor(id), c = this.ctlForX(a.spr.x / S), A = this.toScreen(c, a.spr.x, a.spr.y), B = this.toScreen(c, b.spr.x, b.spr.y);
      e.lompat = { x: A.x - B.x, t: 1 }; this.tweens.add({ targets: e.lompat, t: 0, duration: 330, ease: 'Sine.inOut' });
    }
    if (lama) this.buangGelembung(lama, true);
    this.gelembung.push(e);
    this.tweens.add({ targets: e, muncul: 1, duration: lama && !st.kejut ? 170 : 240, ease: 'Back.out' });
    if (!st.diam) this.sfx('pop', k >= 3 ? 0.7 : 0.45);
    if (st.life) this.time.delayedCall(st.life, () => this.buangGelembung(e));
    this.tickGelembung(this.time.now);
    await this.wait(st.dur ?? 0);
  }
  async ucap(st) {
    if (st.hapus) { [].concat(st.ucap).forEach((id, i) => { const e = this.cariGelembung(id, 'ucap'); if (!e) return; if (!st.jatuh) return this.buangGelembung(e);
      e.mati = true; this.gelembung = this.gelembung.filter(o => o !== e);   // jatuh: kotak ucapan rontok ke lantai
      this.tweens.add({ targets: e.parts, y: `+=${this.GH * 0.9}`, delay: i * 110, duration: 620, ease: 'Quad.easeIn', onComplete: () => e.parts.forEach(o => o.destroy()) }); }); return; }
    const id = st.ucap; this.actor(id);
    const lama = this.cariGelembung(id, 'ucap'); if (lama) this.buangGelembung(lama, true);
    const sz = st.ukuran || 18;
    const g = this.uobj(this.add.graphics().setDepth(170));
    const txt = this.uobj(this.add.text(0, 0, this.bungkus(st.text, st.lebar || 15), { fontFamily: FONT, fontSize: `${sz}px`, color: '#3a2416', align: 'center', lineSpacing: 8 }).setOrigin(0.5).setDepth(170.1));
    const e = { id, jenis: 'ucap', g, txt, bw: txt.width + 30, bh: txt.height + 24, dx: st.dx || 0, dy: st.dy || 0, arah: st.arah, kepala: st.kepala, muncul: 0, parts: [g, txt] };
    this.gelembung.push(e);
    this.tweens.add({ targets: e, muncul: 1, duration: 180, ease: 'Back.out' });
    if (st.life) this.time.delayedCall(st.life, () => this.buangGelembung(e));
    this.tickGelembung(this.time.now);
    await this.wait(st.dur ?? 0);
  }
  tickGelembung(time) {
    if (!this.gelembung || !this.gelembung.length) return;
    const atas = [...(this.tags || []), this.sisiTag, this.clockText, ...(this.skorObj ? [this.skorObj.latar] : [])].filter(o => o && o.active && o.visible).map(o => o.getBounds());
    const batas = (x, w, min) => atas.reduce((m, b) => (b.right > x - 4 && b.left < x + w + 4 ? Math.max(m, b.bottom + 8) : m), min);
    const urut = [...this.gelembung].sort((a, b) => (a.jenis === 'ucap' ? 0 : 1) - (b.jenis === 'ucap' ? 0 : 1));
    for (const e of urut) {
      const a = this.actors[e.id]; if (!a || !a.spr.active) { this.buangGelembung(e, true); continue; }
      const c = this.ctlForX(a.spr.x / S), vp = c.vp, tampil = vp.w > 200 && a.spr.visible;
      e.parts.forEach(o => o.active && o.setVisible(tampil)); if (!tampil) continue;
      const hd = this.toScreen(c, a.spr.x, a.spr.y - a.spr.displayHeight * (e.kepala ?? 0.97));
      if (a.tagText && a.tagText.active && a.tagText.visible) hd.y = Math.min(hd.y, this.toScreen(c, a.spr.x, a.tagText.y - a.tagText.displayHeight).y);
      const L = vp.x + 10, R = vp.x + vp.w - 10, m = Math.max(0.01, e.muncul);
      const taruh = (x, y) => { if (e.ox === undefined || time - (e.akhir || 0) > 400) { e.ox = x - hd.x; e.oy = y - hd.y; } else { e.ox += (x - hd.x - e.ox) * 0.22; e.oy += (y - hd.y - e.oy) * 0.22; } e.akhir = time; return [hd.x + e.ox, hd.y + e.oy]; };
      if (e.jenis === 'ucap') {
        const punyaPikir = this.cariGelembung(e.id, 'pikir'), arah = e.arah || (hd.x > vp.x + vp.w / 2 ? -1 : 1);
        let x = (punyaPikir ? (arah < 0 ? hd.x - e.bw + 30 : hd.x - 30) : hd.x - e.bw / 2) + e.dx;
        x = Phaser.Math.Clamp(x, L, Math.max(L, R - e.bw));
        let y = Math.max(batas(x, e.bw, vp.y + 12), hd.y - e.bh - 20 + e.dy);
        [x, y] = taruh(x, y);
        e.kotak = { x, y, arah };
        const cx = x + e.bw / 2, by = y + e.bh, w = e.bw * m, h = e.bh * m, X = cx - w / 2, Y = by - h, tx = Phaser.Math.Clamp(hd.x, X + 18, X + w - 18);
        const g = e.g; g.clear();
        g.fillStyle(0x8b5a2b).fillRect(X - 4, Y, w + 8, h).fillRect(X, Y - 4, w, h + 8).fillTriangle(tx - 13, by + 2, tx + 13, by + 2, hd.x, by + 20);
        g.fillStyle(0xf4e4c1).fillRect(X, Y, w, h).fillTriangle(tx - 8, by - 2, tx + 8, by - 2, hd.x, by + 13);
        g.fillStyle(0xfff6dc).fillRect(X + 4, Y + 3, Math.max(0, w - 8), 4);
        e.txt.setPosition(cx, by - h / 2).setScale(m);
      } else {
        const u = this.cariGelembung(e.id, 'ucap'), k = e.k, celah = 11 * k;
        let dasar = u && u.kotak ? u.kotak.y - 16 : hd.y - celah;
        let x = Phaser.Math.Clamp(hd.x + e.dx - e.bw / 2, L, Math.max(L, R - e.bw)), y = dasar - e.bh + e.dy;
        const min = batas(x, e.bw, vp.y + 10);
        if (y < min) { y = min; if (!u && y + e.bh > hd.y + 8) { const d = e.arah || (hd.x > vp.x + vp.w / 2 ? -1 : 1); x = Phaser.Math.Clamp(hd.x + d * (a.spr.displayWidth * c.cam.zoom * 0.42 + 14) - (d < 0 ? e.bw : 0), L, Math.max(L, R - e.bw)); } }
        [x, y] = taruh(x, y);
        let ox = 0, oy = 0;
        if (e.lompat) { ox = e.lompat.x * e.lompat.t; oy = -90 * Math.sin(Math.PI * e.lompat.t); }
        const f = Math.floor(time / 110) % 2, cx = x + e.bw / 2 + ox, by = y + e.bh + oy, ap = Math.sin(time / 520 + hd.x) * 2;
        if (e.kunci.length > 1) { const kk = e.kunci[f]; if (e.img.texture.key !== kk) { e.img.setTexture(kk); e.img.setCrop(0, 0, e.img.width, e.bh / k); } }
        const gx = e.gaya === 'getar' ? (f ? 2 : -2) : 0;
        e.img.setScale(k * m).setPosition(cx + gx, by - e.bh * m + ap);
        if (e.txt) e.txt.setScale(m).setPosition(cx + gx, by - e.bh * m + e.mid * m + ap);
        // gelembung kecil: dari dasar balon menuju kepala; bila ada kotak ucapan, lewat sisi luar kotaknya
        const sx = u && u.kotak ? (u.kotak.arah < 0 ? Math.max(u.kotak.x + u.bw + 18, hd.x) : Math.min(u.kotak.x - 18, hd.x)) : Phaser.Math.Clamp(hd.x + (hd.x > cx ? -8 : 8), x + 24 + ox, x + e.bw - 24 + ox);
        const p0 = { x: Phaser.Math.Clamp(sx, L + 8, R - 8), y: by + 3 * k + ap }, p1 = { x: u ? p0.x : hd.x + ox * 0.6, y: Math.max(hd.y - 2, by + 6 * k) };
        e.gel.forEach((s, i) => { const t = [0, 0.55, 1][i]; s.setScale(k * m).setPosition(p0.x + (p1.x - p0.x) * t, p0.y + (p1.y - p0.y) * t); });
      }
    }
  }
  // { stiker: 'ngakak', at: [fx, fy], size, life, cap: true } -> stiker reaksi buatan sendiri; cap = menghantam layar seperti stempel
  async stiker(st) {
    const [fx, fy] = st.at || [0.8, 0.3], sc = (st.size || 1) * (this.V ? 3 : 3), miring = st.angle ?? Phaser.Math.Between(-10, 10), pre = this.textures.exists(`bp_stiker_${st.stiker}`) ? 'bp' : this.textures.exists(`pl_stiker_${st.stiker}`) ? 'pl' : 'sl';   // stiker baca-pikiran, paylater-2, atau sekolah-libur
    const img = this.uobj(this.add.image(this.GW * fx, this.GH * fy, `${pre}_stiker_${st.stiker}`).setDepth(178).setScale(st.cap ? sc * 2.6 : 0).setAlpha(st.cap ? 0 : 1).setAngle(miring));
    const hdKey = `${pre}_stiker_${st.stiker}_hd`; if (this.textures.exists(hdKey)) img.setTexture(hdKey);
    const s1 = sc * 46 / Math.max(1, img.frame.realHeight);
    if (st.cap) { this.sfx('stamp'); this.ctl.forEach(c => c.cam.shake(200, 0.01)); }
    this.tweens.add({ targets: img, scale: s1, alpha: 1, duration: st.cap ? 130 : 240, ease: st.cap ? 'Quad.easeIn' : 'Back.out' });
    this.tweens.add({ targets: img, angle: miring + 6, yoyo: true, repeat: -1, duration: 260, delay: 260 });
    this.time.delayedCall(st.life ?? 1500, () => { if (img.active) this.tweens.add({ targets: img, scale: 0, duration: 160, onComplete: () => img.destroy() }); });
    await this.wait(st.dur ?? 0);
  }
  // { dongak: ['siswa', 'guru'], ke: 'dimas', lama: 1500 } -> menghadap sasaran, melonjak kecil, lalu condong menengadah
  async dongak(st) {
    [].concat(st.dongak).forEach((id, i) => {
      const a = this.actor(id), s = a.spr; this.calm(a); a.busy = true;
      const x = st.ke === undefined ? s.x : this.actor(st.ke).spr.x; if (Math.abs(x - s.x) > 1) s.setFlipX(x < s.x);
      const y0 = s.y;
      this.time.delayedCall(i * (st.jeda ?? 40), () => {
        if (!s.active) return;
        this.tweens.add({ targets: s, y: y0 - 2.5 * S, duration: 110, yoyo: true, ease: 'Quad.out' });
        this.tweens.add({ targets: s, angle: s.flipX ? 9 : -9, duration: 180, ease: 'Back.out' });
        this.time.delayedCall(st.lama ?? 1500, () => { if (s.active) this.tweens.add({ targets: s, angle: 0, duration: 200, onComplete: () => { a.busy = false; } }); });
      });
    });
    await this.wait(st.dur ?? 0);
  }
  // label sisi untuk adegan tidak terbelah: { sisi: 'A'|'B' } (nama & warna dari STORY.sisi)
  labelSisi(k, diam) {
    if (!k) { if (this.sisiTag) { this.sisiTag.destroy(); this.sisiTag = null; } return; }   // { sisi: null }: hapus label sisi
    const [t, w] = STORY.sisi[k === 'B' ? 1 : 0];
    if (this.sisiTag) this.sisiTag.destroy();
    const o = this.sisiTag = this.uobj(this.add.text(this.GW / 2, this.V ? 90 : 14, t, { fontFamily: FONT, fontSize: `${this.layout().tagSize}px`, color: '#ffffff', backgroundColor: w, padding: { x: 16, y: 10 } }).setOrigin(0.5, 0).setDepth(140));
    if (!diam) { o.setScale(1.5); this.tweens.add({ targets: o, scale: 1, duration: 260, ease: 'Back.out' }); this.sfx('pop', 0.6); }
  }
  // { skorMini: [1, 0], naik: 0|1 } -> papan skor kecil menetap di pojok kanan atas
  async skorMini(st) {
    const [A, B] = STORY.sisi.map(s => s[0].split(' ').pop()), sz = STORY.ukSkor ?? (this.V ? 16 : 13), pad = { x: 8, y: 8 }, y = st.y ?? (this.V ? 52 : 14);   // y (opsional): turunkan bila label waktu panjang
    if (this.skorObj) this.skorObj.parts.forEach(o => o.destroy());
    const mk = (t, bg, c = '#ffffff') => this.uobj(this.add.text(0, y, t, { fontFamily: FONT, fontSize: `${sz}px`, color: c, backgroundColor: bg, padding: pad }).setOrigin(0, 0).setDepth(166));
    const awal = st.skorMini.map((n, i) => (st.naik === i ? n - 1 : n));
    const a = mk(A, STORY.sisi[0][1]), na = mk(String(awal[0]), '#1a1c2c', '#ffcd75'), nb = mk(String(awal[1]), '#1a1c2c', '#ffcd75'), b = mk(B, STORY.sisi[1][1]);
    const w = a.width + na.width + nb.width + b.width, x0 = this.GW - w - 14;
    let x = x0; [a, na, nb, b].forEach(o => { o.x = x; x += o.width; });
    const latar = this.uobj(this.add.rectangle(x0 - 3, y - 3, w + 6, a.height + 6, 0xffffff).setOrigin(0).setDepth(165.5));
    const parts = [latar, a, na, nb, b]; this.skorObj = { latar, parts };
    if (st.diam) return;
    parts.forEach(o => { const yy = o.y; o.y = yy - 90; this.tweens.add({ targets: o, y: yy, duration: 260, ease: 'Back.out' }); });
    if (st.naik !== undefined) this.time.delayedCall(380, () => { const o = [na, nb][st.naik]; if (!o.active) return; o.setText(String(st.skorMini[st.naik])).setBackgroundColor('#ffcd75').setColor('#1a1c2c'); if (st.bunyi !== false) this.sfx(st.bunyi || 'success', 0.55); this.tweens.add({ targets: o, scale: { from: 1.9, to: 1 }, duration: 380, ease: 'Back.out' }); });
    await this.wait(st.dur ?? 0);
  }
  // { batang: [['KATAMU', 0.35, '#d9662b', '?'], ['SEBENARNYA', 0.9, '#2a8a8f']], judul, sumber, at, jeda: [ms, ms] } -> dua batang tanpa angka; { clear: true } menghapus
  async batang(st) {
    const { GW, GH, V } = this, [fx, fy] = st.at || [0.5, V ? 0.27 : 0.32], w = V ? 500 : 560, pad = 20, f = (t, z, c, x = {}) => this.add.text(0, 0, t, { fontFamily: FONT, fontSize: `${z}px`, color: c, ...x });
    const ttl = f(st.judul || '', 18, '#ffffff'), src = f(st.sumber || '', 14, '#ffffff', { backgroundColor: '#29366f', padding: { x: 10, y: 7 } }), isi = [ttl], x0 = -w / 2 + pad, lebar = w - pad * 2;
    let y = pad; ttl.setPosition(-ttl.width / 2, y); y += ttl.height + 14; const bar = [];
    st.batang.forEach(([nama, nilai, warna, tanda], i) => {
      const n = f(nama, 16, '#f4f4f4').setPosition(x0, y); y += n.height + 6; const al = this.add.rectangle(x0, y, lebar, 30, 0x3a4466).setOrigin(0), r = this.add.rectangle(x0, y, lebar, 30, Phaser.Display.Color.HexStringToColor(warna).color).setOrigin(0).setScale(0, 1);
      isi.push(n, al, r); if (tanda) isi.push(f(tanda, 20, '#ffcd75').setPosition(x0 + lebar * nilai + 12, y + 5)); y += 44; bar.push([r, nilai, st.jeda ? st.jeda[i] : 200 + i * 500]);
    });
    src.setPosition(-src.width / 2, y); y += src.height + pad; isi.push(src);
    const kotak = this.add.rectangle(0, 0, w, y, INK, 0.92).setOrigin(0.5, 0).setStrokeStyle(4, 0xffcd75), c = this.uobj(this.add.container(GW * fx, GH * fy - y / 2, [kotak, ...isi]).setDepth(168).setScale(0));
    this.extras.push(c); this.sfx('pop', 0.6); this.tweens.add({ targets: c, scale: 1, duration: 240, ease: 'Back.out' });
    bar.forEach(([r, n, ms]) => this.time.delayedCall(ms, () => { if (!r.active) return; this.sfx('tick', 0.5); this.tweens.add({ targets: r, scaleX: n, duration: 700, ease: 'Cubic.out' }); }));
    await this.wait(st.dur ?? 0);
  }
  // { hujanKertas: 9, key } -> lembar ulangan berjatuhan di layar
  async hujanKertas(st) {
    const key = this.textures.exists(`${st.key}_hd`) ? `${st.key}_hd` : st.key;
    for (let i = 0; i < st.hujanKertas; i++) {
      const im = this.uobj(this.add.image(this.GW * ((i * 0.37 + 0.1) % 1), -90, key).setDepth(159).setScale(this.V ? 2.2 : 2).setAngle(Phaser.Math.Between(-25, 25)));
      this.tweens.add({ targets: im, y: this.GH + 100, x: im.x + Phaser.Math.Between(-60, 60), angle: im.angle + Phaser.Math.Between(-60, 60), duration: Phaser.Math.Between(1300, 1900), delay: i * 110, ease: 'Sine.easeIn', onComplete: () => im.destroy() });
    }
    await this.wait(st.dur ?? 0);
  }

  // { sorak: ['id', ...], tinggi: 7, lama: 430 } -> melompat-lompat terus, irama tiap tokoh berbeda, ada bayangan di tanah.
  //   Pose otomatis: di tanah <nama>_senang, di udara <nama>_sorak (atau <nama>_senang); kostum *_demo memakai tiga bingkainya.
  // { sorak: id, sekali: true, tinggi: 20, lama: 1300, gantung: 4 } -> satu lompatan besar (gantung > 2 = lama di puncak), lalu kembali ke irama semula
  // { sorak: ids, henti: true } -> mendarat dan berhenti (pose di tanah dipertahankan)
  async sorak(st) {
    const now = this.time.now;
    [].concat(st.sorak).forEach((id, i) => {
      const a = this.actor(id), s = a.spr;
      if (st.henti) return this.sorakHenti(a);
      if (!a.srk) {
        this.calm(a); a.busy = true;
        const n = a.sprite, ada = k => (this.textures.exists(k) ? k : null), demo = /_demo$/.test(n);
        a.srk = { y0: s.y, s: Math.abs(s.scaleX), ph: st.sekali ? 0 : (i * 0.37 + Math.random() * 0.2) % 1, t0: now, H: 0, T: 430, demo,
          darat: ada(`${n}_senang`) || `${n}_0`, udara: ada(`${n}_sorak_0`) || ada(`${n}_senang`) || `${n}_0`, angkat: ada(`${n}_sorak_0`) ? 4 * 0.4 * Math.abs(s.scaleX) : 0,   // gambar sorak sudah terangkat 4 sel
          bay: this.wobj(this.add.ellipse(s.x, s.y, 15 * Math.abs(s.scaleX), 3.4 * Math.abs(s.scaleX), 0x101430, 0.3).setDepth(s.depth - 0.4)) };
        s.setVisible(true); if (demo) s.setFlipX(false);   // tulisan papan demo tidak boleh tercermin
      }
      const k = a.srk;
      if (st.sekali) k.besar = { t0: now, T: st.lama || 900, H: (st.tinggi || 16) * S, g: st.gantung || 2 };
      else { k.H = (st.tinggi ?? 7) * S * (0.85 + ((i * 7) % 5) * 0.075); k.T = (st.lama || 430) * (0.92 + ((i * 3) % 4) * 0.055); }
    });
    this.tickSorak(now);
    await this.wait(st.dur ?? 0);
  }
  sorakHenti(a) {
    const k = a.srk; if (!k) return;
    a.srk = null; k.bay.destroy(); a.busy = false; a.nextFidget = this.time.now + 1200;
    if (!a.spr.active) return;
    a.spr.y = k.y0; a.spr.setScale(k.s); if (!k.demo) a.spr.setTexture(k.darat);
  }
  tickSorak(time) {
    Object.values(this.actors).forEach(a => {
      const k = a.srk, s = a.spr; if (!k) return; if (!s.active) { a.srk = null; return; }
      const b = k.besar; let u, H, g = 2;
      if (b) { u = (time - b.t0) / b.T; H = b.H; g = b.g; if (u >= 1) { k.besar = null; k.t0 = time; k.ph = 0; u = 0; } }
      if (!k.besar) { u = ((time - k.t0) / k.T + k.ph) % 1; H = k.H; g = 2; }
      const T0 = k.besar ? Math.min(0.2, 130 / k.besar.T) : 0.2, tanah = u < T0, v = tanah ? 0 : (u - T0) / (1 - T0);
      const h = tanah || !H ? 0 : H * (1 - Math.abs(2 * v - 1) ** g), kaku = k.demo || !H, pes = tanah && !kaku ? Math.sin(u / T0 * Math.PI) * 0.13 : 0, reg = tanah || kaku ? 0 : 0.07 * Math.abs(2 * v - 1);   // papan demo tidak ikut melar
      s.setScale(k.s * (1 + pes - reg * 0.6), k.s * (1 - pes + reg));
      const udara = h > H * 0.12 && H > 0;
      if (k.demo) s.setTexture(`${a.sprite}_${[1, 0, 2, 0][Math.floor(time / 150) % 4]}`); else s.setTexture(udara ? k.udara : k.darat);
      s.y = k.y0 - h + (udara ? k.angkat : 0);
      const r = 1 - 0.45 * Math.min(1, h / (20 * S)); k.bay.setPosition(s.x, k.y0).setScale(r).setAlpha(s.visible ? 0.9 * r : 0);
    });
  }
  // { isak: ids, lama: 620, sel: 1 } -> sesenggukan: badan naik turun 1 sel dua kali lalu diam, irama tiap tokoh berbeda; { isak: ids, henti: true }
  async isak(st) {
    [].concat(st.isak).forEach((id, i) => {
      const a = this.actor(id);
      if (st.henti) { if (a.isk) { a.spr.y = a.isk.y0; a.isk = null; } return; }
      this.calm(a); a.busy = true; a.isk = { y0: a.spr.y, t0: this.time.now, ph: (i * 0.41) % 1, T: (st.lama || 620) * (0.86 + ((i * 3) % 5) * 0.09), h: (st.sel || 1) * 0.4 * Math.abs(a.spr.scaleX) };
    });
    await this.wait(st.dur ?? 0);
  }
  tickIsak(time) {
    Object.values(this.actors).forEach(a => { const k = a.isk; if (!k) return; if (!a.spr.active) { a.isk = null; return; } const u = ((time - k.t0) / k.T + k.ph) % 1; a.spr.y = k.y0 - (u < 0.16 || (u > 0.32 && u < 0.48) ? k.h : 0); });
  }
  // { gerak: id, dx, dy, sx, sy, sudut, dur, ease } -> bahasa tubuh kecil, selalu dihitung dari sikap awal tokoh (gerak: id saja = kembali ke sikap awal)
  async gerak(st) {
    const a = this.actor(st.gerak), s = a.spr; if (a.mendarat) a.mendarat(); this.calm(a); a.busy = true;
    const d = a.grk = a.grk || { x: s.x, y: s.y, kx: s.scaleX, ky: s.scaleY }; if (d.tw) d.tw.stop();
    if (st.dur === 0) { s.setPosition(d.x + (st.dx || 0) * S, d.y + (st.dy || 0) * S).setScale(d.kx * (st.sx ?? 1), d.ky * (st.sy ?? 1)).setAngle(st.sudut || 0); return; }   // dur: 0 = langsung (sikap awal sejak bingkai pertama)
    d.tw = this.tweens.add({ targets: s, x: d.x + (st.dx || 0) * S, ...(a.isk ? {} : { y: d.y + (st.dy || 0) * S }), scaleX: d.kx * (st.sx ?? 1), scaleY: d.ky * (st.sy ?? 1), angle: st.sudut || 0, duration: st.dur ?? 160, ease: st.ease || 'Quad.easeOut' });
    await this.wait(0);
  }
  // Gambar/teks besar yang menempel di LAYAR (tidak ikut kamera), selalu bernapas sedikit:
  // { gambar: 'muka', key: 'pl_reza_face_panik', at: [0.5, 0.45], skala: 8, sudut, masuk: 'pop'|'naik'|'turun'|'kiri'|'kanan'|'hantam'|'pudar'|'langsung', depth, dur }
  // { gambar: 'uang', teks: '4,8 JUTA', sub: 'ilustrasi', ukuran, warna, bg, at, ... } -> kartu teks;  { gambar: id, ke: [x, y], skala, sudut, key, dur, ease } -> pindah/ganti gambar;  { gambar: id, hapus: 'turun'|'naik'|'kiri'|'kanan'|'pop'|'pudar', dur }
  async gambar(st) {
    const G = this.gambarUI, { GW, GH } = this, id = st.gambar, luar = { naik: [0, 1], turun: [0, -1], kiri: [-1, 0], kanan: [1, 0] };
    const kunci = k => (this.textures.exists(`${k}_hd`) ? `${k}_hd` : k);
    if (st.hapus) { const g = G[id]; if (!g) return; delete G[id]; g.tw && g.tw.stop(); const d = { naik: [0, -1], turun: [0, 1], kiri: [-1, 0], kanan: [1, 0] }[st.hapus];
      this.tweens.add({ targets: g.c, ...(d ? { x: g.c.x + d[0] * GW, y: g.c.y + d[1] * GH, angle: g.c.angle + (st.sudut ?? 8) } : st.hapus === 'pop' ? { scale: 0 } : { alpha: 0 }), duration: st.dur ?? (d ? 320 : 160), ease: d ? 'Quad.easeIn' : 'Linear', onComplete: () => g.c.destroy() }); return; }
    if (!st.at) { const g = G[id]; if (!g) return; if (st.key && g.ulang) { g.ulang.remove(); g.ulang = null; } if (st.key) g.im.setTexture(kunci(st.key)); if (st.saja) return;   // saja: true = ganti gambar tanpa mengganggu gerak yang sedang jalan
      if (st.teks !== undefined) g.im.setText(st.teks); if (st.warna) g.im.setColor(st.warna);
      if (st.ke) g.p = st.ke; if (st.skala !== undefined) g.s = st.skala; if (st.sudut !== undefined) g.a = st.sudut; g.tw && g.tw.stop();
      g.tw = this.tweens.add({ targets: g.c, x: g.p[0] * GW, y: g.p[1] * GH, scaleX: g.s * (st.sx ?? 1), scaleY: g.s * (st.sy ?? 1), angle: g.a, duration: st.dur ?? 220, ease: st.ease || 'Quad.easeOut' }); return; }
    if (G[id]) G[id].c.destroy();
    let im, isi;
    if (st.key) { im = this.add.image(0, 0, kunci(st.key)); isi = [im]; }
    else {
      im = this.add.text(0, 0, st.teks, { fontFamily: FONT, fontSize: `${st.ukuran || 34}px`, color: st.warna || '#ffffff', align: 'center', lineSpacing: 10, ...(st.bg ? { backgroundColor: st.bg, padding: { x: 14, y: 12 } } : { stroke: '#1a1c2c', strokeThickness: 10 }) }).setOrigin(0.5); isi = [im];
      if (st.sub) isi.push(this.add.text(0, im.height / 2 + 6, st.sub, { fontFamily: FONT, fontSize: `${st.ukSub || 15}px`, color: st.warnaSub || '#1a1c2c', backgroundColor: '#f4f4f4', padding: { x: 7, y: 6 }, align: 'center', lineSpacing: 5 }).setOrigin(0.5, 0));
      const maks = Math.max(...isi.map(o => o.width)); const batas = STORY.tepiTulisan ? GW * (1 - 2 * STORY.tepiTulisan) / (st.skala ?? 1) : GW - 28;   // STORY.tepiTulisan: jarak minimal tulisan ke tepi (pecahan lebar layar, opsional)
      if (maks > batas) isi.forEach(o => { o.setScale(batas / maks); o.y *= batas / maks; });
    }
    const n = this.add.container(0, 0, isi), c = this.uobj(this.add.container(st.at[0] * GW, st.at[1] * GH, [n]).setDepth(st.depth ?? 155)), s = st.skala ?? 1, a = st.sudut || 0, m = st.masuk || 'pop', d = luar[m];
    const g = G[id] = { c, n, im, p: st.at, s, a }; c.setScale(s).setAngle(a);
    if (st.ulang) { let u = 0; const e = g.ulang = this.time.addEvent({ delay: st.tiap ?? 70, loop: true, callback: () => { if (!im.active) return e.remove(); im.setTexture(kunci(st.ulang[++u % st.ulang.length])); } }); }   // ulang: [kunci...], tiap: ms = gambar berganti terus sejak muncul, berhenti saat key diganti
    if (st.diam !== true) this.tweens.add({ targets: n, y: (st.key ? 0.7 : 4), angle: 0.7, duration: 620 + Math.random() * 160, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    if (m === 'langsung') return;
    if (d) { c.x += d[0] * GW; c.y += d[1] * GH; g.tw = this.tweens.add({ targets: c, x: g.p[0] * GW, y: g.p[1] * GH, duration: st.dur ?? 300, ease: 'Back.easeOut', easeParams: [1.1] }); }
    else if (m === 'hantam') { c.setScale(s * 2.4).setAlpha(0.3); g.tw = this.tweens.add({ targets: c, scale: s, alpha: 1, duration: 120, ease: 'Quad.easeIn', onComplete: () => { this.sfx('stamp'); this.ctl.forEach(q => q.cam.shake(220, 0.011)); } }); }
    else if (m === 'pudar') { c.setAlpha(0); this.tweens.add({ targets: c, alpha: 1, duration: st.dur ?? 250 }); }
    else { c.setScale(s * 0.15); g.tw = this.tweens.add({ targets: c, scale: s, duration: st.dur ?? 230, ease: 'Back.easeOut' }); }
  }
  // { lempar: id, to, toY, tinggi: 20, putar: 540, sudut: 0, dur } -> benda melayang melengkung sambil berputar pada titik tengahnya, lalu mendarat (sudut = sikap akhir)
  async lempar(st) {
    const a = this.actor(st.lempar), s = a.spr, o = { u: 0 }; if (a.mendarat) a.mendarat(); this.tweens.killTweensOf(s); if (!a.prop) this.calm(a); a.busy = true; a.grk = null;
    s.setVisible(true).setAlpha(1); const h = s.displayHeight * (s.originY - 0.5), x0 = s.x, y0 = s.y - h, x1 = (st.to ?? x0 / S) * S, y1 = (st.toY ?? s.y / S) * S - h, H = (st.tinggi ?? 20) * S; s.setOrigin(0.5, 0.5);
    const gambar = () => { if (!s.active) return; const u = o.u; s.setPosition(x0 + (x1 - x0) * u, y0 + (y1 - y0) * u - 4 * H * u * (1 - u)).setAngle((st.putar ?? 360) * u); }; gambar();
    const mendarat = a.mendarat = () => { if (a.mendarat !== mendarat) return; a.mendarat = null; tw.stop(); if (s.active) { s.setAngle(st.sudut || 0).setOrigin(0.5, 1).setPosition(x1, y1 + h); a.busy = false; } };   // gerak/lempar berikutnya selalu mulai dari tempat mendarat
    const tw = this.tweens.add({ targets: o, u: 1, duration: st.dur ?? 450, onUpdate: () => { if (a.mendarat === mendarat) gambar(); }, onComplete: mendarat });
    await this.wait(0);
  }
  // { papanTurun: id, dari: 42, dur: 190 } -> papan demo (bagian gambar di atas 'dari' sel dari telapak) turun ke balik badan; { pudar: true } = meredup di tempat
  //   panggil SEBELUM kostum *_demo diganti
  async papanTurun(st) {
    const a = this.actor(st.papanTurun), s = a.spr, k = `${a.sprite}_hd_0`; if (!this.textures.exists(k)) return;
    const o = this.wobj(this.add.image(s.x, a.srk ? a.srk.y0 : s.y, k).setOrigin(s.originX, s.originY).setScale(Math.abs(s.scaleX) * 0.4, s.scaleY * 0.4).setDepth(st.pudar ? s.depth + 0.1 : 9.5));
    o.setCrop(0, 0, o.width, o.height - (st.dari ?? 42)); const lama = st.dur ?? 190;
    if (st.pudar) this.tweens.add({ targets: o, alpha: 0, y: o.y + 2 * S, duration: lama, onComplete: () => o.destroy() });
    else { this.tweens.add({ targets: o, y: o.y + 34 * S, angle: st.sudut ?? 4, duration: lama, ease: 'Quad.easeIn' }); this.tweens.add({ targets: o, alpha: 0, delay: lama * 0.6, duration: lama * 0.4, onComplete: () => o.destroy() }); }
    await this.wait(0);
  }
  // { airMata: id, dx, dy, dur: 460 } -> satu tetes jatuh dari pipi (dx, dy dari telapak, satuan dunia) lalu pecah di tanah
  async airMata(st) {
    const s = this.actor(st.airMata).spr, k = Math.abs(s.scaleX) * 0.4, x = s.x + (st.dx || 0) * S, y = s.y + (st.dy ?? -11) * S, o = this.wobj(this.add.image(x, y, 'sl_tetes_air_hd').setScale(0).setDepth(s.depth + 0.5));
    this.tweens.add({ targets: o, scale: k * 1.25, duration: 170, ease: 'Back.out' });
    this.tweens.add({ targets: o, y: s.y - 0.8 * S, delay: 190, duration: st.dur ?? 430, ease: 'Quad.easeIn', onComplete: () => {
      if (!o.active) return; o.destroy();
      [-1, 1].forEach(q => { const p = this.wobj(this.add.rectangle(x, s.y - 0.8 * S, k * 1.6, k * 1.6, 0x5ccdf5).setDepth(s.depth + 0.5)); this.tweens.add({ targets: p, x: x + q * 2.6 * S, duration: 260 }); this.tweens.add({ targets: p, y: p.y - 1.8 * S, duration: 130, yoyo: true, ease: 'Quad.out', onComplete: () => p.destroy() }); });
    } });
    await this.wait(st.lama ?? 0);
  }
  // { konfeti: 40, warna: ['#ffd23f', ...], lama: 2200, tengah: true } -> potongan kertas warna berjatuhan di layar (tengah: sudah memenuhi layar sejak bingkai pertama)
  async konfeti(st) {
    if (st.konfeti === 0) { (this._konfeti || []).forEach(o => o.active && this.tweens.add({ targets: o, alpha: 0, duration: 200, onComplete: () => o.destroy() })); this._konfeti = []; return; }   // 0 = bersihkan sisa konfeti
    const R = Phaser.Math.Between, W0 = st.warna || ['#ffd23f', '#ff6b57', '#4f7fd0', '#ffffff', '#5fcde4'], z = this.V ? 11 : 9;
    for (let i = 0; i < st.konfeti; i++) {
      const y = st.tengah ? R(-this.GH * 0.3, this.GH * 0.7) : -R(10, this.GH * 0.4), lama = (st.lama || 2400) * (0.75 + Math.random() * 0.5);
      const o = this.uobj(this.add.rectangle(this.GW * Math.random(), y, z, z * (i % 3 ? 1 : 1.7), Phaser.Display.Color.HexStringToColor(W0[i % W0.length]).color).setDepth(120).setAngle(R(0, 90)));
      (this._konfeti = (this._konfeti || []).filter(q => q.active)).push(o);
      this.tweens.add({ targets: o, y: this.GH + 30, x: o.x + R(-90, 90), angle: o.angle + R(-260, 260), duration: lama * (this.GH + 30 - y) / this.GH, onComplete: () => o.destroy() });
      this.tweens.add({ targets: o, scaleX: 0.15, yoyo: true, repeat: -1, duration: R(160, 320) });
    }
    await this.wait(st.dur ?? 0);
  }

  // ---------- aksi hook (opsional) ----------
  // transisi sapuan: bingkai terakhir adegan lama difoto, lalu didorong keluar ke kiri (bertepi kuning) di atas adegan baru
  // -> tidak pernah ada layar kosong/hitam. Cadangan bila foto gagal: tirai hitam singkat.
  // sapu (opsional, adegan { sapu: ms }): sapuan lebih pelan tanpa gerak kamera -> dua waktu di tempat & sudut yang sama langsung terbanding
  async swipe(cover, sapu) {
    const { GW, GH } = this;
    if (cover) {
      this.swipeShot = false;
      const img = await new Promise(res => { try { this.game.renderer.snapshot(im => res(im)); } catch (e) { res(null); } this.time.delayedCall(400, () => res(null)); });
      if (img && img.width) {
        if (this.textures.exists('__swipe')) this.textures.remove('__swipe');
        this.textures.addImage('__swipe', img); this.swipeShot = true;
      } else await this.fade(true, 200);
      return;
    }
    if (!this.swipeShot) return this.fade(false, 200);
    const shot = this.uobj(this.add.image(0, 0, '__swipe').setOrigin(0).setDisplaySize(GW, GH).setDepth(999), true);
    const edge = this.uobj(this.add.rectangle(GW, 0, 14, GH, 0xffcd75).setOrigin(0).setDepth(999), true);
    await this.tween({ targets: [shot, edge], x: `-=${GW + 14}`, duration: sapu || 340, ease: 'Cubic.easeInOut' });
    shot.destroy(); edge.destroy();
  }
  tickBuzz(time) {
    for (const b of this.buzzers || []) {
      if (!b.img.active || b.img._poof) continue;
      const t = time / 1000;
      const x = b.hx + b.rx * Math.sin(t * b.f1 + b.p) + b.rx * 0.18 * Math.sin(t * b.f3 + b.p * 2);
      const y = b.hy + b.ry * Math.sin(t * b.f2 + b.p * 1.7) + b.ry * 0.25 * Math.cos(t * b.f3 * 1.3 + b.p);
      if (Math.abs(x - b.lx) > 0.5) b.img.setFlipX(x < b.lx);
      b.lx = x; b.img.setPosition(x, y);
    }
  }
  async poof(st) {
    const ids = [].concat(st.poof).flatMap(id => id.endsWith('*') ? Object.keys(this.actors).filter(k => k.startsWith(id.slice(0, -1))) : [id]);
    const live = ids.map(id => this.actors[id]).filter(a => a && a.spr.active && a.spr.visible);
    live.forEach((a, k) => this.time.delayedCall(k * (st.stagger ?? 45), () => {
      const spr = a.spr; if (!spr.active) return;
      spr._poof = true; this.tweens.killTweensOf(spr);
      const c = spr.getCenter();
      if (k % 2 === 0 || live.length < 5) this.sfx('pop', Math.max(0.35, 0.8 - k * 0.04));
      const sp = this.wobj(this.add.image(c.x, c.y, 'spark').setScale(0).setDepth(spr.depth + 1));
      this.tweens.add({ targets: sp, scale: S * 1.2, alpha: { from: 1, to: 0 }, duration: 320, onComplete: () => sp.destroy() });
      this.puff(c.x, c.y, { dir: k % 2 ? 1 : -1, depth: spr.depth + 0.5 });
      this.tweens.add({ targets: spr, scale: 0, duration: 120, onComplete: () => { spr.setVisible(false); spr.setScale(spr.baseScale || S); } });
    }));
    await this.wait(st.dur ?? 0);
  }
  async strike(st) {
    const t = [...this.labels].reverse().find(o => o.active && o.type === 'Text');
    if (!t) return;
    const b = t.getBounds();
    const r = this.wobj(this.add.rectangle(b.centerX, b.centerY, b.width * 1.12, Math.max(S * 0.5, b.height * 0.16), 0xe43b44).setStrokeStyle(S * 0.15, INK).setDepth(t.depth + 1).setAngle(-9).setScale(0, 1));
    this.labels.push(r);
    await this.tween({ targets: r, scaleX: 1, duration: st.dur ?? 160, ease: 'Quad.out' });
  }
  async counter(st) {
    const { GW, GH, V } = this;
    if (this.counterObj) this.counterObj.parts.forEach(o => o.active && o.destroy());
    const [fx, fy] = st.at || [0.5, V ? 0.25 : 0.27];
    const cx = GW * fx, pad = 18, B = st.besar || 1, px = n => `${Math.round(n * B)}px`;   // { besar: 1.6 } (opsional): huruf kartu lebih besar (terbaca di lebar 390 px)
    const ttl = this.add.text(0, 0, st.counter, { fontFamily: FONT, fontSize: px(16), color: '#f4f4f4' }).setOrigin(0.5, 0);
    const num = this.add.text(0, 0, `${st.value}${st.unit || ''}`, { fontFamily: FONT, fontSize: st.ukNilai ? `${st.ukNilai}px` : px(V ? 38 : 42), color: '#ffcd75', stroke: '#1a1c2c', strokeThickness: 8, ...(st.ukNilai ? { align: 'center', lineSpacing: 8 } : {}) }).setOrigin(0.5, 0);
    const src = this.add.text(0, 0, st.src || '', { fontFamily: FONT, fontSize: px(V ? 17 : 16), color: '#ffffff', backgroundColor: st.srcColor || '#29366f', padding: { x: 10, y: 7 } }).setOrigin(0.5, 0);
    const w = Math.max(ttl.width, num.width, src.width) + pad * 2;
    let y = pad; ttl.y = y; y += ttl.height + 10; num.y = y; y += num.height + 10; src.y = y; y += src.height + pad;
    const box = this.add.rectangle(0, 0, w, y, INK, 0.9).setOrigin(0.5, 0).setStrokeStyle(4, 0xffcd75);
    const c = this.uobj(this.add.container(cx, GH * fy - y / 2, [box, ttl, num, src]).setDepth(168).setScale(0));
    this.counterObj = { c, box, num, src, value: st.value, unit: st.unit || '', parts: [c] };
    this.extras.push(c);
    this.sfx('pop', 0.6);
    await this.tween({ targets: c, scale: 1, duration: 240, ease: 'Back.out' });
    await this.wait(st.dur ?? 0);
  }
  async count(st) {
    const k = this.counterObj; if (!k || !k.c.active) return;
    const from = k.value, to = st.count, unit = st.unit ?? k.unit, o = { v: from };
    this.sfx('tick', 0.6);
    await this.tween({ targets: o, v: to, duration: Math.max(1, st.dur ?? 1200), ease: st.ease || 'Sine.easeIn', onUpdate: () => k.num.setText(`${Math.round(o.v)}${unit}`) });
    k.value = to; k.num.setText(st.final ?? `${to}${unit}`);
    if (st.color) k.num.setColor(st.color);
    if (st.src !== undefined) k.src.setText(st.src);
    if (st.srcColor) k.src.setBackgroundColor(st.srcColor);
    const w = Math.max(...k.c.list.filter(o => o.type === 'Text').map(o => o.width)) + 36;
    if (w > k.box.width) k.box.setSize(w, k.box.height);
    this.sfx(st.sfx || 'success', 0.6);
    k.c.setScale(1.18);
    await this.tween({ targets: k.c, scale: 1, duration: 260, ease: 'Back.out' });
  }
  async link(st) {
    const [a, b] = st.link.map(id => this.actor(id));
    const L = { a: a.spr, b: b.spr, color: Phaser.Display.Color.HexStringToColor(st.color || '#ffcd75').color, p: 0, cut: 0, g: this.wobj(this.add.graphics().setDepth(st.depth ?? 27)) };
    (this.links = this.links || []).push(L);
    await this.tween({ targets: L, p: 1, duration: st.dur ?? 260, ease: 'Quad.out' });
  }
  async unlink(st) {
    const ls = (this.links || []).filter(L => L.g.active);
    if (!ls.length) return;
    this.sfx(st.sfx || 'scratch', 0.5);
    await this.tween({ targets: ls, cut: 1, duration: st.dur ?? 380, ease: 'Quad.out' });
  }
  tickLinks() {
    for (const L of this.links || []) {
      if (!L.g.active) continue;
      L.g.clear();
      if (!L.a.active || !L.b.active) continue;
      const A = L.a.getCenter(), B = L.b.getCenter(), w = S * 0.8;
      const pt = f => [A.x + (B.x - A.x) * f, A.y + (B.y - A.y) * f];
      const seg = (f0, f1, dy, col, alpha) => {
        const [x0, y0] = pt(f0), [x1, y1] = pt(f1);
        L.g.lineStyle(w + S * 0.6, INK, alpha).lineBetween(x0, y0 + dy, x1, y1 + dy);
        L.g.lineStyle(w, col, alpha).lineBetween(x0, y0 + dy, x1, y1 + dy);
      };
      if (!L.cut) { seg(0, L.p, 0, L.color, 1); continue; }
      const gap = 0.03 + 0.07 * L.cut, grey = 0x94b0c2, drop = L.cut * 3 * S, al = 1 - 0.25 * L.cut;
      seg(0, 0.5 - gap, drop * 0.4, L.cut > 0.3 ? grey : L.color, al);
      seg(0.5 + gap, 1, drop, L.cut > 0.3 ? grey : L.color, al);
    }
  }

  // kartu bab (hanya di long form)
  async chapterCard(text) {
    const t = this.uobj(this.add.text(this.GW / 2, this.V ? 18 : 12, text.toUpperCase(), {
      fontFamily: FONT, fontSize: `${this.V ? 13 : 12}px`, color: '#1a1c2c', backgroundColor: '#ffcd75', padding: { x: 12, y: 8 },
    }).setOrigin(0.5, 0).setDepth(170).setAlpha(0));
    await this.tween({ targets: t, alpha: 1, y: t.y + 6, duration: 250 });
    await this.wait(2600);
    await this.tween({ targets: t, alpha: 0, duration: 300 });
    t.destroy();
  }

  // ---------- jalur kapal di peta ----------
  spawnRoute(r) {
    const v = r.points.map(([x, y]) => new Phaser.Math.Vector2(x * S, y * S));
    const path = new Phaser.Curves.Path(v[0].x, v[0].y);
    if (r.smooth === false) v.slice(1).forEach(p => path.lineTo(p.x, p.y)); else path.splineTo(v.slice(1));
    const rt = {
      id: r.id, path, len: path.getLength(), pts: path.getSpacedPoints(120),
      g: this.wobj(this.add.graphics().setDepth(r.depth ?? 7)),
      reveal: r.hidden ? 0 : 1, blocked: false, ships: [],
      color: Phaser.Display.Color.HexStringToColor(r.color || '#ffffff').color,
      speed: r.speed || 10, nShips: r.ships ?? 3, ship: r.ship || 'ship_s', shipScale: r.shipScale || 1,
    };
    for (let i = 0; i < rt.nShips; i++) {
      const sp = this.wobj(this.add.image(0, 0, rt.ship).setScale(S * rt.shipScale).setDepth((r.depth ?? 7) + 1));
      sp.u = i / rt.nShips; rt.ships.push(sp);
    }
    this.routes[r.id] = rt;
  }

  async showRoute(st) {
    const rt = this.routes[st.route];
    await this.tween({ targets: rt, reveal: 1, duration: st.dur ?? 1200, ease: 'Sine.easeInOut' });
  }

  async blockRoute(st) {
    const rt = this.routes[st.block];
    rt.blocked = true;
    rt.ships.forEach(sp => sp.setTexture('ship_red'));
    const at = st.at ? { x: st.at[0] * S, y: st.at[1] * S } : rt.path.getPoint(0.5);
    const x = this.wobj(this.add.image(at.x, at.y, 'x_mark').setScale(0).setDepth(20));
    await this.tween({ targets: x, scale: S * (st.scale || 1), duration: 300, ease: 'Back.out' });
    this.ctl.forEach(c => c.cam.shake(200, 0.004));
    await this.wait(st.dur ?? 300);
  }

  // ---------- titik penanda berdenyut ----------
  async ping(st) {
    const [px, py] = st.ping;
    const col = Phaser.Display.Color.HexStringToColor(st.color || '#e43b44').color;
    const r = (st.size || 4) * S;
    const dot = this.wobj(this.add.circle(px * S, py * S, r * 0.35, col).setDepth(19));
    const rings = [0, 1].map(k => {
      const ring = this.wobj(this.add.circle(px * S, py * S, r).setStrokeStyle(S * 0.6, col).setDepth(19).setScale(0.2));
      this.tweens.add({ targets: ring, scale: 2.4, alpha: { from: 1, to: 0 }, duration: 1300, repeat: -1, delay: k * 650 });
      return ring;
    });
    const parts = [dot, ...rings];
    if (st.keep !== false) this.extras.push(...parts);
    else this.time.delayedCall(st.life || 2500, () => parts.forEach(p => p.destroy()));
    await this.wait(st.dur ?? 250);
  }

  // ---------- grafik batang (UI) ----------
  async chart(st) {
    const L = this.layout();
    const c = this.ctl[this.sideIdx(st.side)], vp = c.vp;
    const w = Math.min(vp.w - 48, this.V ? 470 : 400);
    const pad = 16, barH = 24, rowGap = 12;
    const title = this.uobj(this.add.text(0, 0, st.chart, { fontFamily: FONT, fontSize: `${L.cardItem}px`, color: '#ffcd75', wordWrap: { width: w - pad * 2 }, lineSpacing: 6 }).setDepth(131));
    const rowsH = st.bars.length * (14 + 6 + barH + rowGap);
    const h = pad * 2 + title.height + 10 + rowsH;
    const bx = this.V ? vp.x + (vp.w - w) / 2 : (st.place === 'left' ? vp.x + 24 : vp.x + vp.w - w - 24);
    const by0 = this.V ? Math.max(vp.y + 100, vp.y + vp.h * (st.y ?? 0.12)) : vp.y + (st.y ?? 0.16) * vp.h;
    const by = this.safeTop(bx, bx + w, by0);
    const box = this.uobj(this.add.rectangle(bx, by, w, h, INK, 0.92).setOrigin(0).setDepth(130).setStrokeStyle(4, 0xffcd75));
    title.setPosition(bx + pad, by + pad);
    const parts = [box, title];
    let y = by + pad + title.height + 10;
    const max = st.max || Math.max(...st.bars.map(b => b[1])) * 1.1;
    const full = w - pad * 2 - 90;
    const anims = [];
    // angka desimal tetap tampil (0,1 / 7,1), bilangan bulat tanpa koma
    const fmt = v => st.bars.some(b => !Number.isInteger(b[1])) && Math.abs(v) < 100 ? v.toFixed(1).replace('.', ',') : String(Math.round(v));
    st.bars.forEach(([label, value, color]) => {
      const lt = this.uobj(this.add.text(bx + pad, y, label, { fontFamily: FONT, fontSize: '13px', color: '#ffffff' }).setDepth(131));
      y += 20;
      const bar = this.uobj(this.add.rectangle(bx + pad, y, 1, barH, Phaser.Display.Color.HexStringToColor(color || '#41a6f6').color).setOrigin(0).setDepth(131));
      const vt = this.uobj(this.add.text(bx + pad + 8, y + barH / 2, '0', { fontFamily: FONT, fontSize: '14px', color: '#ffffff' }).setOrigin(0, 0.5).setDepth(132));
      parts.push(lt, bar, vt);
      const target = Math.max(4, (value / max) * full);
      const o = { v: 0 };
      anims.push(this.tween({
        targets: o, v: 1, duration: 900, ease: 'Cubic.easeOut',
        onUpdate: () => { bar.width = target * o.v; vt.setX(bx + pad + target * o.v + 8).setText(`${st.prefix || ''}${fmt(value * o.v)}${st.suffix || ''}`); },
      }));
      y += barH + rowGap;
    });
    this.extras.push(...parts);
    box.setScale(1, 0);
    await this.tween({ targets: box, scaleY: 1, duration: 160 });
    await Promise.all(anims);
    await this.wait(st.dur ?? 300);
  }

  async restoreColor() {
    const flash = this.uobj(this.add.rectangle(0, 0, this.GW, this.GH, 0xffffff, 1).setOrigin(0).setDepth(900).setAlpha(0));
    await this.tween({ targets: flash, alpha: 0.9, duration: 180 });
    this.ctl.forEach(c => c.cam.postFX && c.cam.postFX.clear());
    await this.tween({ targets: flash, alpha: 0, duration: 450 });
    flash.destroy();
  }

  async blackout(st) {
    const i = this.sideIdx(st.blackout);
    const [x0, x1] = this.split ? (i ? [W, 2 * W] : [0, W]) : [0, this.sceneW];
    const list = this.props.filter(p => p.active && p.x >= x0 * S && p.x < x1 * S && this.textures.exists(`${p.texture.key}_off`));
    for (let k = 0; k < 3; k++) {
      list.forEach(p => p.setTexture(`${p.texture.key.replace(/_off$/, '')}_off`));
      await this.wait(90);
      list.forEach(p => p.setTexture(p.texture.key.replace(/_off$/, '')));
      await this.wait(120);
    }
    list.forEach(p => p.setTexture(`${p.texture.key}_off`));
    const dark = this.wobj(this.add.rectangle(x0 * S, 0, (x1 - x0) * S, H * S, 0x05060f, 1).setOrigin(0).setDepth(45).setAlpha(0));
    await this.tween({ targets: dark, alpha: st.alpha ?? 0.4, duration: 300 });
  }

  // ---------- kamera ----------
  async moveCamera(st) {
    const c = this.ctl[this.sideIdx(st.side)];
    const t = st.camera === 'reset'
      ? { x: (c.region[0] + c.region[1]) / 2, y: H / 2, zoom: 1 }
      : st.camera;
    const target = { x: t.x ?? c.x, y: t.y ?? c.y, z: t.zoom ?? c.z };
    const dur = st.dur ?? 1200;
    if (dur <= 0) { Object.assign(c, target); return; }
    await this.tween({ targets: c, ...target, duration: dur, ease: st.ease || 'Sine.easeInOut' });
  }

  async focus(mode, dur) {
    if (!this.split) return;
    if (this.vSwap() && mode !== 'both') this.vSide = mode === 'right' ? 1 : 0;
    this.mode = mode;
    const vps = this.viewports(mode);
    await Promise.all(this.ctl.map((c, i) => this.tween({ targets: c.vp, ...vps[i], duration: dur, ease: 'Cubic.easeInOut' })));
  }

  // ---------- kartu keterangan (satu topik = satu kartu) ----------
  async card(st) {
    const L = this.layout();
    const c = this.ctl[this.sideIdx(st.side ?? (this.split && st.x >= W ? 'right' : 'left'))];
    const accent = st.color || '#ffcd75';
    const title = this.uobj(this.add.text(0, 0, st.card, { fontFamily: FONT, fontSize: `${L.cardTitle}px`, color: accent }).setDepth(131));
    const items = (st.items || []).map(t => this.uobj(this.add.text(0, 0, t, {
      fontFamily: FONT, fontSize: `${L.cardItem}px`, color: '#ffffff', lineSpacing: 8, wordWrap: { width: this.GW * (this.V ? 0.8 : 0.58) },
    }).setDepth(131).setAlpha(0)));
    const pad = 16, gap = 10;
    const w = Math.max(title.width, ...items.map(t => t.width)) + pad * 2;
    const h = pad * 2 + title.height + items.reduce((s, t) => s + gap + t.height, 0);

    // posisi kartu: di sisi berlawanan dari titik yang ditunjuk
    const p = this.toScreen(c, st.x * S, st.y * S);
    const vp = c.vp;
    let bx = st.place === 'left' || (st.place !== 'right' && p.x > vp.x + vp.w / 2) ? p.x - w - 60 : p.x + 60;
    bx = Phaser.Math.Clamp(bx, vp.x + 12, vp.x + vp.w - w - 12);
    let by = Phaser.Math.Clamp(p.y - h / 2, this.safeTop(bx, bx + w, vp.y + 70), vp.y + vp.h - h - 12);
    if (this.V) {
      bx = Phaser.Math.Clamp(p.x - w / 2, vp.x + 12, vp.x + vp.w - w - 12);
      by = p.y - h - 70 >= vp.y + 110 ? p.y - h - 70 : p.y + 70;
    }

    const box = this.uobj(this.add.rectangle(bx, by, w, h, INK, 0.92).setOrigin(0).setDepth(130).setStrokeStyle(4, Phaser.Display.Color.HexStringToColor(accent).color));
    const line = this.uobj(this.add.graphics().setDepth(129));
    const dot = this.uobj(this.add.circle(p.x, p.y, 9, 0xffcd75).setStrokeStyle(4, INK).setDepth(132));
    this.tweens.add({ targets: dot, scale: 1.35, yoyo: true, repeat: -1, duration: 400 });
    title.setPosition(bx + pad, by + pad);
    let y = by + pad + title.height;
    items.forEach(t => { y += gap; t.setPosition(bx + pad, y); y += t.height; });

    const cd = { ctl: c, wx: st.x * S, wy: st.y * S, box, line, dot, parts: [box, title, ...items, line, dot] };
    this.cards.push(cd);
    box.setScale(1, 0); title.setAlpha(0);
    await this.tween({ targets: box, scaleY: 1, duration: 160, ease: 'Back.out' });
    title.setAlpha(1);
    for (const t of items) {
      t.x -= 12;
      await this.tween({ targets: t, alpha: 1, x: t.x + 12, duration: 140 });
      await this.wait(st.stagger ?? 220);
    }
    await this.wait(st.dur ?? 300);
  }

  async badge(st) {
    const i = this.sideIdx(st.side);
    const b = this.uobj(this.add.text(0, 0, st.badge, {
      fontFamily: FONT, fontSize: `${this.layout().tagSize + 2}px`, color: '#1a1c2c',
      backgroundColor: st.color || (i ? '#a7f070' : '#ffcd75'), padding: { x: 10, y: 8 },
    }).setDepth(140).setScale(0));
    this.badges[i].push(b);
    await this.tween({ targets: b, scale: 1, duration: 200, ease: 'Back.out' });
    await this.wait(st.dur ?? 200);
  }

  async clearAll() {
    const parts = [...this.labels, ...this.cards.flatMap(c => c.parts), ...this.badges.flat(), ...this.extras];
    this.labels = []; this.cards = []; this.badges = [[], []]; this.extras = [];
    if (!parts.length) return;
    await this.tween({ targets: parts, alpha: 0, duration: 180 });
    parts.forEach(p => p.destroy());
  }

  // label kecil yang menempel di dunia (ikut zoom)
  async label(st) {
    const z = this.ctl[this.split && st.x >= W ? 1 : 0].cam.zoom;
    const t = this.wobj(this.add.text(st.x * S, st.y * S, st.label, {
      fontFamily: FONT, fontSize: `${st.size || 14}px`, color: st.color || '#ffffff',
      backgroundColor: st.bg || '#b13e53', padding: { x: 7, y: 6 }, resolution: Math.max(1, z),
    }).setOrigin(0.5).setDepth(95).setScale(0));
    if (this.hdMap) {                                                         // video baru: label digeser masuk ke area yang terlihat kamera
      const wv = this.ctl[this.split && st.x >= W ? 1 : 0].cam.worldView, hw = t.width / z / 2 + 2 * S / z, hh = t.height / z / 2 + 2 * S / z;
      if (wv.width > hw * 2) t.x = Phaser.Math.Clamp(t.x, wv.x + hw, wv.right - hw);
      if (wv.height > hh * 2) t.y = Phaser.Math.Clamp(t.y, wv.y + hh, wv.bottom - hh);
    }
    this.labels.push(t);
    await this.tween({ targets: t, scale: 1 / z, duration: 300, ease: 'Back.out' });
    await this.wait(st.dur ?? 300);
  }

  async convert(st) {
    const kind = st.convert;
    const i = st.side ? this.sideIdx(st.side) : null;
    const list = this.bikes.filter(b => b.active && (i === null || (i === 1) === (b.x >= W * S))).sort((a, b) => a.x - b.x);
    for (const b of list) {
      b.setTintFill(0xffffff);
      const sp = this.wobj(this.add.image(b.x, b.y - 8 * S, 'spark').setScale(0).setDepth(30));
      this.tweens.add({ targets: sp, scale: S, alpha: { from: 1, to: 0 }, duration: 450, onComplete: () => sp.destroy() });
      this.time.delayedCall(140, () => { if (b.active) { b.clearTint(); b.kind = kind; b.setTexture(`motor_${kind}_${b.variant}`); } });
      await this.wait(st.stagger ?? 90);
    }
    await this.wait(200);
  }

  async glow(st) {
    const a = this.actor(st.glow);
    for (let i = 0; i < (st.times || 2); i++) {
      a.spr.setTintFill(0xffffff); await this.wait(90);
      a.spr.clearTint(); await this.wait(120);
    }
  }

  // ---------- aksi tokoh ----------
  async move(st) {
    const a = this.actor(st.move);
    const tx = st.to !== undefined ? st.to * S : a.spr.x;            // { toY } -> geser vertikal (mis. air naik)
    const ty = st.toY !== undefined ? st.toY * S : a.spr.y;
    const dx = Math.abs(tx - a.spr.x);
    if (dx < 1 && Math.abs(ty - a.spr.y) < 1) return;
    this.calm(a); if (STORY.paylater2) { if (a.grk) { const { tw, kx, ky } = a.grk; if (tw) tw.stop(); a.spr.setScale(kx, ky).setAngle(0); } a.grk = null; }   // sikap awal gerak dihitung ulang dari tempat baru
    a.work = null;
    a.busy = true;
    a.spr.setVisible(true);
    if (dx >= 1 && !st.keepFacing) a.spr.setFlipX(tx < a.spr.x);
    const dur = st.dur ?? (Math.max(dx, Math.abs(ty - a.spr.y)) / S / (st.speed || 30)) * 1000;
    const walk = !a.prop && dx >= 1 && !st.kostum;
    const goyang = st.kostum ? this.tweens.add({ targets: a.spr, angle: { from: -3, to: 3 }, duration: 150, yoyo: true, repeat: -1 }) : null;   // { kostum: true } -> tetap memakai gambar kostum (mis. helm foil), badan bergoyang
    // { run: true } -> animasi lari <sprite>_lari bila ada; { follow: true | angka } -> kamera sisi tokoh ikut bergeser (opsional)
    if (walk) a.spr.play(st.run && this.anims.exists(`${a.sprite}_lari`) ? `${a.sprite}_lari` : `${a.sprite}_walk`);
    let fol = null;
    if (st.follow) {
      const c = this.ctl[this.split && a.spr.x >= W * S ? 1 : 0], lead = (typeof st.follow === 'number' ? st.follow : 0) * Math.sign(tx - a.spr.x);
      fol = this.time.addEvent({ delay: 16, loop: true, callback: () => { c.x += (a.spr.x / S + lead - c.x) * 0.12; } });
    }
    await this.tween({ targets: a.spr, x: tx, y: ty, duration: dur, ease: st.ease || 'Linear' });
    if (fol) fol.remove();
    if (!a.spr.active) return;                     // adegan sudah berganti / diputar ulang
    if (goyang) { goyang.remove(); a.spr.setAngle(0); }
    if (walk) { a.spr.stop(); a.spr.setTexture(`${a.sprite}_0`); }
    a.busy = false; a.homeX = a.spr.x; a.nextFidget = this.time.now + 1500;
  }

  async enter(st) {
    const a = this.actor(st.enter);
    a.spr.x = (st.from !== 'right' ? -15 : this.sceneW + 15) * S;
    a.spr.setVisible(true);
    await this.move({ move: st.enter, to: st.to, speed: st.speed, dur: st.dur });
  }

  async exit(st) {
    const a = this.actor(st.exit);
    await this.move({ move: st.exit, to: st.to === 'left' ? -20 : this.sceneW + 20, speed: st.speed });
    a.spr.setVisible(false);
  }

  async jump(st) {
    const a = this.actor(st.jump);
    this.calm(a);
    for (let i = 0; i < (st.times || 1); i++) {
      await this.tween({ targets: a.spr, y: a.spr.y - (st.height || 10) * S, duration: 180, yoyo: true, ease: 'Quad.out' });
    }
  }

  async emote(st) {
    const a = this.actor(st.emote);
    // { size } (opsional, video baru): ikon lebih besar & diletakkan tepat di atas batas gambar (juga untuk prop center)
    // { dx, dy } (opsional): geser ikon (satuan piksel dunia), mis. ke samping simpul di tepi atas layar
    const top = (st.size ? a.spr.getBounds().top - 1.5 * S : a.spr.y - a.spr.displayHeight - 3 * S) + (st.dy || 0) * S;
    const icon = this.wobj(this.add.image(a.spr.x + (st.dx || 0) * S, top, `emo_${st.icon || 'exclaim'}`).setOrigin(0.5, 1).setScale(0).setDepth(st.size ? 95 : 90));
    await this.tween({ targets: icon, scale: S * (st.size || 1), duration: 250, ease: 'Back.out' });
    this.tweens.add({ targets: icon, y: top - 2 * S, yoyo: true, repeat: -1, duration: 300 });
    await this.wait(st.dur || 1100);
    await this.tween({ targets: icon, alpha: 0, duration: 200 });
    icon.destroy();
  }

  // ---------- teks (kamera UI) ----------
  // Lama tampil ≈ kecepatan voice over (±16 huruf/detik)
  // tanpa VO: perkiraan tempo Fikri (1,2x) ±60 ms per huruf teks ucapan (+320 ms seperti jeda VO)
  holdTime(text, st) { if (STORY.kataCue) return (st.speak || text).length * (STORY.tempo || 59) + 320; return st.dur ?? Math.max(1300, (st.speak || text).length * 60 + 320); }

  async hook(st) {
    const L = this.layout();
    const t = this.uobj(this.add.text(this.GW / 2, L.hookY, st.hook, {
      fontFamily: FONT, fontSize: `${L.hookSize}px`, color: '#ffcd75', align: 'center',
      stroke: '#1a1c2c', strokeThickness: 10, lineSpacing: 14, wordWrap: { width: this.GW - 60 },
    }).setOrigin(0.5).setDepth(160).setScale(0.6).setAlpha(0));
    const vo = this.playVO(st);
    await this.tween({ targets: t, scale: 1, alpha: 1, duration: 260, ease: 'Back.out' });
    await this.wait(vo ? Math.max(0, vo - 260) + 350 : (st.dur ?? Math.max(1800, st.hook.length * 60)));
    await this.tween({ targets: t, alpha: 0, y: t.y - 20, duration: 200 });
    t.destroy();
  }

  async caption(st, run) {
    if (STORY.captionStyle === 'keyword' || st.style === 'keyword') {
      const vo = this.playVO(st);
      const hold = vo ? vo + 320 : this.holdTime(st.caption, st);
      // kalimat yang belum punya suara: tampilkan teks draf di bawah (untuk review sebelum membuat VO)
      if (!vo && st.vo && STORY.audioDir && STORY.draftSubs !== false) {
        const L = this.layout();
        const t = this.uobj(this.add.text(this.GW / 2, STORY.kataCue ? this.GH - (this.V ? 22 : 6) : this.GH - (this.V ? 150 : 34), `[draf] ${st.caption}`, { fontFamily: FONT, fontSize: `${this.V ? 13 : 11}px`, color: '#ffcd75', backgroundColor: '#1a1c2ccc', padding: { x: 8, y: 6 }, align: 'center', wordWrap: { width: L.capW } }).setOrigin(0.5, 1).setDepth(190));
        this.time.delayedCall(hold, () => t.destroy()); this.draf = t;
      }
      this.voKalimat = { vo: st.vo, teks: (st.speak || st.caption).toLowerCase() };
      const potong = Array.isArray(st.potong) ? this.msKata(st.vo, this.voKalimat.teks, st.potong[0], hold) + (st.potong[1] || 0) : st.potong;   // potong: ['ayo', -150] -> dekat sebuah kata
      this.scheduleCues(st, vo || hold, run ?? this.run);
      this.reactToName(st, vo || hold);
      this.voMulai = this.time.now; this.voLama = hold;
      if (st.punch) this.ctl.forEach(c => !this.tweens.isTweening(c) && this.tweens.add({ targets: c, z: c.z * 1.1, duration: hold + 300, ease: 'Sine.easeInOut' }));
      await this.wait(potong !== undefined ? Math.min(hold, potong) : hold);   // potong (opsional): pindah adegan di tengah kalimat, suara jalan terus -> sambung dengan { lanjut }
      if (!st.keepKw) this.showKw(null);
      return;
    }
    const L = this.layout();
    const size = st.punch ? L.capSize + 4 : L.capSize;
    const txt = this.uobj(this.add.text(this.GW / 2, 0, st.caption, {
      fontFamily: FONT, fontSize: `${size}px`, color: st.punch ? '#ffcd75' : '#ffffff', align: 'center',
      lineSpacing: 12, wordWrap: { width: L.capW - 40 },
    }).setOrigin(0.5).setDepth(111));
    const bw = Math.min(L.capW, txt.width + 40), bh = txt.height + 30;
    const cy = st.top ? (this.V ? this.GH * 0.14 : 70) : L.capY;
    txt.setY(cy);
    const box = this.uobj(this.add.rectangle(this.GW / 2, cy, bw, bh, INK, 0.88).setOrigin(0.5).setDepth(110)
      .setStrokeStyle(4, st.punch ? 0xffcd75 : 0xf4f4f4));
    const parts = [box, txt];
    parts.forEach(p => p.setAlpha(0));
    box.setScale(0.92);
    const vo = this.playVO(st);
    const hold = vo ? Math.max(0, vo - 140) + 250 : this.holdTime(st.caption, st);
    await this.tween({ targets: parts, alpha: 1, scale: 1, duration: 140, ease: 'Quad.out' });
    // kalimat penutup: kamera maju pelan untuk penekanan
    if (st.punch) this.ctl.forEach(c => !this.tweens.isTweening(c) && this.tweens.add({ targets: c, z: c.z * 1.12, duration: hold + 300, ease: 'Sine.easeInOut' }));
    await this.wait(hold);
    await this.tween({ targets: parts, alpha: 0, duration: 140 });
    parts.forEach(p => p.destroy());
  }

  // { lanjut: true, cues: [{ ms, ... }], potong? } -> menyambung kalimat yang dipotong adegan; ms tetap dihitung dari awal suara
  async lanjut(st, run) {
    const lewat = this.time.now - (this.voMulai || 0);
    this.scheduleCues({ ...st, _lewat: lewat }, this.voLama || 0, run ?? this.run);
    const T = this.voKalimat || {}, ptg = Array.isArray(st.potong) ? this.msKata(T.vo, T.teks, st.potong[0], this.voLama || 0) + (st.potong[1] || 0) : st.potong;   // potongan kedua juga boleh dijangkar ke kata
    await this.wait(Math.max(0, (ptg ?? this.voLama ?? 0) - lewat));
    if (!st.keepKw) this.showKw(null);
  }

  async typewrite(txt, full, run, speed = 32) {
    for (let i = 1; i <= full.length; i++) {
      if (!this.alive(run)) return;
      txt.setText(full.slice(0, i));
      if (full[i - 1] !== ' ') await this.wait(speed);
    }
  }

  // balon kata (untuk cerita bertokoh)
  async say(st, run) {
    const a = this.actor(st.say);
    const c = this.ctlForX(a.spr.x / S);
    const style = { fontFamily: FONT, fontSize: '16px', color: '#1a1c2c', lineSpacing: 10, wordWrap: { width: Math.min(420, this.GW - 80) } };
    const txt = this.uobj(this.add.text(0, 0, '', style).setDepth(102));
    const wrapped = txt.getWrappedText(st.text).join('\n');
    txt.setWordWrapWidth(null).setText(wrapped);
    const pad = 12;
    const bw = txt.width + pad * 2, bh = txt.height + pad * 2;
    const head = this.toScreen(c, a.spr.x, a.spr.y - a.spr.displayHeight);
    const bx = Phaser.Math.Clamp(head.x - bw / 2, 8, this.GW - bw - 8);
    const by = Math.max(30, head.y - bh - 22);
    txt.setPosition(bx + pad, by + pad).setText('');
    const g = this.uobj(this.add.graphics().setDepth(101));
    g.fillStyle(0xffffff).fillRect(bx, by, bw, bh);
    g.lineStyle(S, INK).strokeRect(bx, by, bw, bh);
    const tipX = Phaser.Math.Clamp(head.x, bx + 14, bx + bw - 14);
    g.fillStyle(0xffffff).fillTriangle(tipX - 8, by + bh - 2, tipX + 8, by + bh - 2, tipX, by + bh + 14);
    g.lineStyle(S, INK).lineBetween(tipX - 8, by + bh, tipX, by + bh + 14).lineBetween(tipX + 8, by + bh, tipX, by + bh + 14);
    const tag = this.uobj(this.add.text(bx + 6, by - 10, ` ${a.name} `, { fontFamily: FONT, fontSize: '10px', color: '#ffffff', backgroundColor: '#1a1c2c', padding: { y: 3 } }).setDepth(103));
    if (st.shout) this.ctl.forEach(k => k.cam.shake(200, 0.006));
    await this.typewrite(txt, wrapped, run);
    await this.wait(st.dur ?? Math.max(1400, st.text.length * 45 + 900));
    [g, txt, tag].forEach(p => p.destroy());
    await this.wait(150);
  }

  // { bigHook: 'ANDAIKAN 2045', chips: [['EMAS', '#2a8a8f'], ['atau'], ['CEMAS?', '#b13e53']], dur, keep } -> judul pembuka besar di atas gambar
  async hookCard(st) {
    const { GW, GH, V } = this;
    const big = st.size || (V ? 46 : 54), chipSize = st.chipSize || (V ? 25 : 36);
    const overlay = this.uobj(this.add.rectangle(0, 0, GW, GH, 0x000000, st.dim ?? 0.45).setOrigin(0).setDepth(200).setAlpha(0));
    const cy = st.y ?? GH * (V ? 0.36 : 0.4);
    const t = this.uobj(this.add.text(GW / 2, cy, st.bigHook, { fontFamily: FONT, fontSize: `${big}px`, color: '#ffcd75', align: 'center', stroke: '#1a1c2c', strokeThickness: 10, wordWrap: { width: GW - 40 } }).setOrigin(0.5).setDepth(201).setAlpha(0));
    const chips = (st.chips || []).map(([txt, bg]) => this.uobj(this.add.text(0, 0, txt, { fontFamily: FONT, fontSize: `${chipSize}px`, color: '#ffffff', stroke: bg ? undefined : '#1a1c2c', strokeThickness: bg ? 0 : 8, backgroundColor: bg || null, padding: bg ? { x: 14, y: 10 } : { x: 4, y: 10 } }).setOrigin(0, 0.5).setDepth(201).setAlpha(0)));
    const gap = 14, rowW = chips.reduce((w, c) => w + c.width, 0) + gap * Math.max(0, chips.length - 1);
    let x = GW / 2 - rowW / 2; const ry = cy + t.height / 2 + (V ? 46 : 44);
    chips.forEach(c => { c.setPosition(x, ry); x += c.width + gap; });
    const items = [overlay, t, ...chips];
    t.setScale(1.4); chips.forEach(c => c.setScale(0.6));
    this.tweens.add({ targets: t, scale: 1, duration: 380, ease: 'Back.out' });
    if (st.chipsAt) {   // opsional: tiap chip muncul pada ms tertentu (sinkron ucapan)
      chips.forEach((c, i) => this.time.delayedCall(st.chipsAt[i] ?? 0, () => { if (!c.active) return; this.sfx('pop', 0.6); this.tweens.add({ targets: c, scale: 1, alpha: 1, duration: 260, ease: 'Back.out' }); }));
    } else this.tweens.add({ targets: chips, scale: 1, duration: 380, delay: 220, ease: 'Back.out' });
    await this.tween({ targets: st.chipsAt ? [overlay, t] : items, alpha: { from: 0, to: 1 }, duration: 260 });
    this.sfx('pop', 0.8);
    await this.wait(st.dur || 2000);
    if (st.keep) return;
    await this.tween({ targets: items, alpha: 0, duration: 350 });
    items.forEach(o => o.destroy());
  }

  async title(st) {
    const { GW, GH } = this;
    const overlay = this.uobj(this.add.rectangle(0, 0, GW, GH, 0x000000, st.dim ?? (st.dark === false ? 0.5 : 1)).setOrigin(0).setDepth(200).setAlpha(0));   // { dim: 0.25 } -> overlay judul tipis
    const t = this.uobj(this.add.text(GW / 2, GH / 2 - (st.sub ? 24 : 0), st.title, { fontFamily: FONT, fontSize: `${st.size || 32}px`, color: '#ffcd75', align: 'center', stroke: '#1a1c2c', strokeThickness: 8, lineSpacing: 14, wordWrap: { width: GW - 80 } }).setOrigin(0.5).setDepth(201).setAlpha(0));
    const s = st.sub ? this.uobj(this.add.text(GW / 2, t.y + t.height / 2 + 30, st.sub, { fontFamily: FONT, fontSize: '16px', color: '#f4f4f4', align: 'center', lineSpacing: 8, wordWrap: { width: GW - 100 } }).setOrigin(0.5).setDepth(201).setAlpha(0)) : null;
    const items = [overlay, t, s].filter(Boolean);
    await this.tween({ targets: items, alpha: { from: 0, to: 1 }, duration: 400 });
    await this.wait(st.dur || 2200);
    if (st.keep) return;
    await this.tween({ targets: items, alpha: 0, duration: 400 });
    items.forEach(o => o.destroy());
  }
}

// ---------- konfigurasi Phaser ----------
function startMovie(opts = {}) {
  Object.assign(MOVIE_OPTS, opts);
  const v = MOVIE_OPTS.format === 'v';
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'stage',
    width: v ? 540 : 960,
    height: v ? 960 : 540,
    pixelArt: true,
    backgroundColor: '#000000',
    scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
    scene: [Movie],
    render: { preserveDrawingBuffer: true },
  });
  window.game = game;
  return game;
}
