# Prompt thumbnail (Google Nano Banana / Gemini)

Cara pakai: tempel **GAYA DASAR** + **prompt video**. Rasio 16:9. Bila teks salah eja, minta: *"fix the text exactly as: ..."*.
Opsional: unggah tangkapan layar peta dari video kita sebagai referensi latar ("use this image as the background map style").

## GAYA DASAR (selalu disertakan)
```
YouTube thumbnail, 16:9, 1280x720. Bold colorful pixel-art illustration with clean thick dark outlines, chunky 16-bit style but high detail, vibrant saturated colors.
Layout: split screen with a slanted white diagonal divider in the middle. Left half tinted teal (#0f5c5a), right half tinted purple (#3b1f5c), both showing a top-down pixel-art map of a small Indonesian town/island (green land, dirt roads, small houses, trees, blue sea) slightly blurred behind the characters.
Two large half-body characters, one per side, facing each other, very expressive exaggerated faces and strong hand gestures, colorful patterned clothes.
Center: an orange diamond badge (#ef7d57) with a thick dark outline and white "VS" text inside.
Top of each half: a big 1–2 word title in thick chunky rounded pixel font, white outline + dark drop shadow, one title in bright yellow, the other in bright lime green or pink.
Original characters only, no logos, no brand names, no real people, no existing cartoon or anime characters.
```

## 1) Gen Z vs Milenial terdampar
```
Left title: "GEN Z" (hot pink). Right title: "MILENIAL" (lime green).
Left character: Indonesian young man, 20s, messy black hair, purple hoodie, holding a dead smartphone showing a red empty battery icon, panicked shocked face with sweat drops, other hand on his head.
Right character: Indonesian man, 20s, neat short hair, teal plaid shirt with rolled sleeves, confident calm smile, holding a bamboo stick and a coconut, thumbs up.
Background: a tropical island village map with a small wooden water wheel, rice field, campfire and a shipwreck on the beach.
Small yellow label at the bottom center: "10 TAHUN".
```

## 2) Ojol libur sebulan
```
Left title: "OJOL JALAN" (lime green). Right title: "OJOL LIBUR" (hot pink).
Left character: Indonesian motorbike delivery driver in a plain green jacket and helmet (no logo), big happy grin, pointing at a stack of food delivery packages.
Right character: the same driver, crying comically with big tears, holding a phone showing a grey "OFF" screen, empty wallet in the other hand.
Background: top-down pixel town map with a driver shelter, small food stall with striped awning, campus building and roads with parked motorbikes.
Small badge near the right character: "Rp0".
```
Varian twist (kanan diganti):
```
Right character: older Indonesian traditional motorbike-taxi driver in an orange shirt, laughing and counting cash, many passengers lining up behind him. Right title: "PANGKALAN UNTUNG?!" (yellow).
```

## 3) Internet mati seminggu
```
Left title: "INTERNET NYALA" (lime green). Right title: "INTERNET MATI" (hot pink).
Left character: young Indonesian woman in a dark-red hijab and pink shirt, online seller, excited face, holding a phone in a ring light, cardboard parcels around her.
Right character: the same woman, shocked and crying, phone showing "NO SIGNAL" with a red X, parcels piling up.
Background: top-down pixel town map with a tall cell tower in the center, small shop with a QR code sign, school and houses.
```
Varian twist (kanan diganti):
```
Right character: smiling Indonesian grandmother in a grey hijab and purple clothes, hugging two grandchildren, an old radio beside them, warm happy expression. Right title: "KELUARGA NGOBROL" (yellow).
```

## 4) Sekolah libur setahun
Pilih satu prompt. Unggah juga `renders/cast_sekolah-libur.png` (tokoh) dan `renders/andi_ref_*.png` (Andi) sebagai referensi. Simpan hasilnya sebagai `renders/thumbnail_sekolah-libur_nanobanana.png` (1280×720).

**A · Sorak vs demo (utama):**
```
Left title: "LIBUR" (bright yellow). Right title: "SETAHUN" (white).
Color override for this video: left half tinted purple (#3b1f5c), right half tinted teal (#0f5c5a).
Left character: Raka, Indonesian teenage boy, 16, messy black bed-hair sticking up to one side, loose yellow t-shirt, red plaid sarong slung across his chest, cheering with both fists raised, eyes closed, huge open-mouth laugh.
Right character: Bu Lastri, his mother, Indonesian woman, dark hair in a bun with a yellow hairpin, green floral house dress, yellow apron, crying comically with big blue tears, holding a big yellow protest sign with both hands. The sign says exactly: "AMBIL ANAK KAMI".
Background: top-down pixel-art map of a small Indonesian town with a white-and-blue school, a padlocked gate, and a small food stall with a yellow-and-coral striped awning.
Small yellow label near the bottom left: "HARI 1". Small red label at the bottom, just right of the divider: "BULAN 3".
Keep the bottom right corner free of text. Closed fists only, no pointing fingers.
```

**B · Raka lawan dirinya sendiri (twist):** ganti tokoh kanan menjadi
```
Right character: the SAME boy Raka (same hair, same yellow t-shirt, same red plaid sarong slung across his chest), sitting hugging his school uniform on a hanger tightly against his cheek: white shirt, navy vest, light blue tie. Big sparkling teary eyes, wobbly embarrassed smile.
```

**C · Dengan Andi (tokoh tetap channel):** tambahkan ke prompt A atau B
```
Between and slightly behind the two characters, smaller: Andi, Indonesian young man, early 20s, messy spiky black hair, round cyan aviator goggles pushed up on his forehead, long orange-and-red striped scarf, purple hoodie, exhausted face with sweat drops, both hands on his cheeks. The VS badge stays in front of him.
```
Tambahan bila perlu: `No real school names, emblems or badges. The school is fictional.`

## Konsep maskot tetap channel (lembar karakter, untuk dipilih)
Lembar konsep pixel: `renders/maskot_konsep.png` (sumber `tools/maskot-konsep.html`). Prompt lembar karakter Nano Banana (rasio 16:9):
```
Character turnaround sheet, bold colorful pixel-art, clean thick dark outlines, 16-bit style, plain light background.
Show the same original character: front view, side view, and 4 big expressive face close-ups (happy, smug grin, shocked, crying).
Original character only, no logos, no brand names, no real people.
```
- **A · Andi (penjelajah):** `Indonesian young man, early 20s, messy spiky black hair, round cyan aviator goggles pushed up on his forehead, long orange-and-red striped scarf, purple hoodie, holding a folded green paper map with a red X mark, curious adventurous energy.`
- **B · Pak Kalau (filsuf warung kopi):** `Indonesian man in his 50s, black flat-top peci cap, thick black mustache, teal batik shirt with yellow diamond pattern, big confident grin, thumbs up, warm uncle vibe, small glass of coffee nearby.`
- **C · Nara (pencatat):** `Indonesian young woman, early 20s, mustard-yellow hijab, big round black glasses, teal zip jacket, holding a small notebook with blue lines and a pencil, smart cheerful expression.`
