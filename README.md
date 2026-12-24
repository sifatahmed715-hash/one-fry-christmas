# One Fry Christmas

> A very small, very crispy gift.

An interactive single-page digital Christmas card pretending to be a bucket of twelve golden fries. Pick a dip, tap (or press Enter on) each fry to eat it with a synthesized crunch, and empty the bucket to unwrap a voucher for one real bucket of fries in person.

**Live card:** https://sifatahmed715-hash.github.io/one-fry-christmas/

## What's Inside
- Hand-drawn storybook / flat cartoon sticker styling with a warm cream dot-grid backdrop and drifting CSS snowflakes.
- Pure HTML/CSS red paper bucket and twelve individually tappable fries in three shades with live sauce dabs.
- Five dips (*No sauce*, *Ketchup*, *Garlic mayo*, *Cheese sauce*, *Chilli sauce*) and a rolling tasting-notes log of the last four fries eaten.
- Zero external audio files — crunch sound effects are synthesized with the Web Audio API (with a mute toggle and visible fallback when audio is blocked).
- A locked, blurred ticket voucher that unwraps automatically after all twelve fries are eaten, plus a refill button to go again.
- Two custom cartoon illustrations (`public/images/hero-bucket.jpg` and `public/images/voucher-bucket.jpg`) and a link-copying share card.

## Local Development

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```

Made with love, salt and a slightly unreasonable amount of enthusiasm. Happy Christmas.
