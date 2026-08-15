# Carom

Carom is a neon top-down paddle duel for one or two local players. Shape shots with paddle movement, curve the ball around fixed obstacles, and win by reaching 11 with a two-point lead.

## Run

```sh
npm install
npm run dev
```

Build the self-contained static site with `npm run build`; output is written to `dist/`. Preview it with `npm run preview`.

## Controls

- Menus: `W`/`S` or arrow keys, then `Enter`/`Space`; `Esc` goes back.
- Solo: left paddle uses `W`/`S` or arrows.
- Versus: left paddle uses `W`/`S`; right paddle uses arrows.
- `P`/`Esc`: pause. `M`: mute. Backtick: debug overlay.

Moving a paddle as it strikes adds spin. Hits near a paddle edge also change the rebound angle. First to 11 wins, by two.
