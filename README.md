# Playground blocks

Self-hosted build of 29 free interactive blocks from [Bencho](https://bencho.dev), used in the Playground at [rafapalmeira.work](https://www.rafapalmeira.work).

- Source: [github.com/cabralorenzo/bencho](https://github.com/cabralorenzo/bencho) at commit `2702ce8f983519794a9268bb61abd8c282b66fa7`, MIT, © 2026 Lorenzo Cabra.
- Changes: demo photo paths in `card-swap` and `image-compare` point at rafapalmeira.work images; `huddle` uses its gradient avatars instead of photos; colour tokens scoped to `.bnc` with Roboto as the UI font.
- Bundled with esbuild together with React, framer-motion, lucide-react icons, Phosphor icons, @outpacelabs/avatars and three.js. Their licences are in the `LICENSE-*.txt` files.

Each `<name>.js` exports `mount(element)`, and `<name>.css` holds its styles. `tokens.css` holds the shared colour tokens.
