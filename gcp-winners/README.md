# PLAN KIDS — Endpoint Rekod Pemenang

Endpoint ini menggunakan Firebase Functions (GCP) dan Cloud Firestore. Ia menyimpan **nama panggilan sahaja**, keputusan terbaik bagi seorang pemain untuk setiap misi, dan jumlah percubaan. Pautan pemain ditandatangani serta mempunyai tempoh sah supaya keputusan tidak boleh dihantar daripada pautan biasa.

## Sediakan projek

1. Cipta atau pilih projek Firebase/GCP anda, kemudian aktifkan **Cloud Firestore** dalam mod Production.
2. Dalam folder ini, jalankan `npm --prefix functions install`.
3. Salin `functions/.env.example` kepada `functions/.env`, lalu tukar URL jika game anda menggunakan domain sendiri. Tetapkan secrets berikut:

   ```bash
   firebase functions:secrets:set ADMIN_API_KEY
   firebase functions:secrets:set LINK_SIGNING_SECRET
   ```

   Fail `.env` membekalkan `GAME_URL` dan `ALLOWED_ORIGINS` kepada Cloud Functions Gen 2. `ALLOWED_ORIGINS` perlu mengandungi domain game anda.

4. Deploy dengan `firebase deploy --only functions:winnersApi,firestore:rules`.

## Jana pautan permainan

Panggil endpoint ini dari alat admin anda. Jangan letakkan `ADMIN_API_KEY` dalam game atau pada pautan awam.

```bash
curl -X POST "https://asia-southeast1-PROJECT_ID.cloudfunctions.net/winnersApi/v1/game-links" \
  -H "Content-Type: application/json" \
  -H "X-Admin-Key: YOUR_ADMIN_API_KEY" \
  -d '{"eventId":"hari-kanak-kanak-2026","validForHours":24}'
```

Respons memulangkan `link`. Kongsi pautan itu dengan pemain; game menghantar keputusan ke endpoint secara automatik selepas kuiz tamat. Lihat papan kedudukan melalui `GET /v1/leaderboard?eventId=hari-kanak-kanak-2026`.
