/* Contoh cerita (±15 detik). Ganti isinya; polanya jangan. */
(() => {
  const { buatTokoh, tulis, lebar } = Mesin;
  const beni = buatTokoh({ baju: '#f4f4f4', kerah: '#3b5dc9', celana: '#566c86' });
  const sari = buatTokoh({ gaya: 'jilbab', rambut: '#e8846b', baju: '#f4f4f4', celana: '#566c86', kulit: '#dba274' });

  const kotak = (c, w, x, y, a, b) => { c.fillStyle = w; c.fillRect(x, y, a, b); };
  function sekolah(c, t) {                                     // latar tampak samping, lebih lebar dari layar
    kotak(c, '#73c2fb', -200, -200, 800, 320);
    for (let i = 0; i < 5; i++) { const x = ((i * 130 + t * 4) % 640) - 160; kotak(c, '#fff', x, -20 + i % 3 * 22, 34, 8); kotak(c, '#fff', x + 7, -26 + i % 3 * 22, 18, 6); }
    kotak(c, '#29366f', 28, 14, 264, 16); kotak(c, '#fff6e0', 34, 30, 252, 92); kotak(c, '#e3d3ae', 34, 114, 252, 8);
    for (const x of [48, 88, 212, 252]) { kotak(c, '#29366f', x, 62, 24, 30); kotak(c, '#a8dcf5', x + 2, 64, 20, 26); kotak(c, '#fff', x + 4, 66, 4, 12); kotak(c, '#29366f', x + 11, 64, 2, 26); }
    kotak(c, '#1a1c2c', 141, 76, 38, 46); kotak(c, '#8b5a3c', 143, 78, 34, 44); kotak(c, '#6f452d', 159, 78, 2, 44);
    kotak(c, '#a7b0b8', -200, 122, 800, 120); kotak(c, '#bcc5cc', -200, 122, 800, 3); for (let x = -200; x < 600; x += 40) kotak(c, '#98a2ab', x, 146, 22, 2);
    kotak(c, '#6b7680', -200, 176, 800, 200); for (let x = -190; x < 600; x += 50) kotak(c, '#ffcd75', x, 200, 26, 4);
  }
  const jam = (c, s) => {                                      // prop = fungsi gambar; nilai "menit" bisa dianimasikan
    c.fillStyle = '#1a1c2c'; c.beginPath(); c.arc(0, 0, 19, 0, 7); c.fill(); c.fillStyle = '#ffcd75'; c.beginPath(); c.arc(0, 0, 17.5, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 14.5, 0, 7); c.fill();
    for (let i = 0; i < 12; i++) { c.save(); c.rotate(i * Math.PI / 6); kotak(c, '#566c86', -.7, -13, 1.4, i % 3 ? 1.5 : 3); c.restore(); }
    const g = s.retak > .5 ? Math.sin(s.t * 40) * .02 : 0;
    c.save(); c.rotate((s.menit / 60 + 6) * Math.PI / 6); kotak(c, '#1a1c2c', -1.2, -8, 2.4, 9); c.restore();
    c.save(); c.rotate(s.menit * Math.PI / 30 + g); kotak(c, '#b13e53', -.8, -12.5, 1.6, 14); c.restore();
  };
  jam.badan = [-19, -19, 38, 38];
  const papan = (c, s) => { kotak(c, '#1a1c2c', -lebar(s.tulisan) / 2 - 5, -9, lebar(s.tulisan) + 10, 18); kotak(c, '#b13e53', -lebar(s.tulisan) / 2 - 4, -8, lebar(s.tulisan) + 8, 16); tulis(c, s.tulisan, -lebar(s.tulisan) / 2, -3.5, 1, '#fff'); };
  papan.badan = s => [-lebar(s.tulisan) / 2 - 5, -9, lebar(s.tulisan) + 10, 18];

  window.CERITA = {
    judul: 'Andaikan Semua Jam Berhenti',
    adegan: [{
      id: 'hook', warna: '#73c2fb', latar: sekolah, jeda: .9,
      cam: { h: [160, 90, 1.4], v: [160, 88, 1.4] },
      isi: {                                                   // urutan = urutan tumpuk (bawah ke atas)
        jam: { gambar: jam, x: 160, y: 52, menit: 50, retak: 0 },
        libur: { gambar: papan, penting: true, x: 160, y: 88, scale: .1, alpha: 0, tulisan: 'TIDAK ADA BEL' },
        sari: { gambar: sari, x: 300, y: 144, face: 'datar', flip: true },
        beni: { gambar: beni, x: { h: 76, v: 116 }, y: 146, face: 'panik' },
      },
      awal: [{ who: 'jam', menit: 59, dur: 2 }, { who: 'beni', x: 142, dur: 1.8 }, { cam: { h: [160, 90, 1.5], v: [160, 88, 1.55] }, dur: 2 }],
      baris: [
        { id: 'a1', text: 'Tepat sebelum bel masuk berbunyi, semua jam di sekolah ini berhenti.', aksi: [
          { at: 'semua', who: 'beni', face: 'datar' }, { at: 'sekolah', who: 'jam', scale: 1.15, dur: .2 },
          { at: 'berhenti', who: 'jam', retak: 1, scale: 1, dur: .08 }, { at: 'berhenti', sfx: 'stamp' }, { at: 'berhenti', shake: 2.5, dur: .35 },
          { at: 'berhenti', text: ['JAM', 'BERHENTI'], ty: { h: .56, v: .13 }, dur: .9 }, { at: 'berhenti', who: 'beni', face: 'kaget' } ] },
        { id: 'a2', text: 'Beni senang sekali, karena belnya tidak akan pernah berbunyi.', aksi: [
          { at: 'senang', who: 'beni', pose: 'sorak', face: 'senang' }, { at: 'senang', sfx: 'success', vol: .3 },
          { at: 'senang', cam: { h: [158, 112, 2.5], v: [160, 98, 1.85] }, dur: .5 },
          { at: 'karena', who: 'beni', y: 138, dur: .15 }, { at: 'belnya', who: 'beni', y: 146, dur: .15 },
          { at: 'tidak', who: 'libur', alpha: 1, scale: 1, dur: .2 }, { at: 'tidak', sfx: 'pop' },
          { at: 'pernah', who: 'beni', y: 139, dur: .15 }, { at: 'berbunyi', who: 'beni', y: 146, dur: .15 } ] },
        { id: 'a3', text: 'Masalahnya, bel pulang juga tidak.', aksi: [
          { at: 0, who: 'sari', x: 186, dur: .9 },
          { at: 'bel', who: 'beni', pose: 'diam', face: 'datar' }, { at: 'juga', who: 'libur', alpha: 0, dur: .15 },
          { at: 'tidak', who: 'beni', pose: 'panik', face: 'panik' }, { at: 'tidak', sfx: 'tick' }, { at: 'tidak', shake: 1.5, dur: .25 },
          { at: 'tidak', who: 'sari', face: 'kesal' }, { at: 'tidak', cam: { h: [163, 116, 2.8], v: [164, 108, 2.1] }, dur: .3 },
          { at: 'tidak', bubble: 'Hah?', who: 'beni', dur: 1.4 } ] },
      ],
    }],
  };
})();
