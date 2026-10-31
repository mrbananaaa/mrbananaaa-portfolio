# Made with 💖 by mrbananaaa

### Configuration Note.

#### Tailwind related

Configuration inside .nvim.lua are used to override tailwind css config finding for v4 so the lsp know where to find the correct style.css or  the one that do the @import "tailwindcss", without this the tailwindcss lsp (configured via native nvim lsp) failed to find the correct root marker and all of tooling that related to tailwind like autocomplete, sorting, etc. are unuseable. Nothing about build, compiling, or linking are configured or modyfied here, it's just for the IntelleSense to work properly.

You need to enable `exrc` on your neovim config so you can use `.nvim.lua`, here's how to enable it:
`vim.o.exrc = true` - put it somewhere on your neovim config. For the first time load this you'll be warn to view and trust this file using :trust

TODO: configure this for vscode too

### Catalog
`pnpm add -w <package>@<version> --save-catalog`

- Deps
    - react: cms:19.2.6, web:^19.2.0
    - react-dom: cms:19.2.6, web:^19.2.0
    - zod: cms:-, web:^4.3.6
    - tailwindcss: cms:^4.3.3, web:^4.1.18

- Dev-deps
    - typescript: cms:5.7.3, web:^6.0.2
    - @types/node: cms:22.19.9, web: ^22.10.2
    - @types/react: cms:19.2.14, web: ^19.2.0
    - @types/react-dom: cms:19.2.13, web: ^19.2.0
    - biome: 2.6.3
    - vite: ^8.0.0
    - shadcn: ^4.23.0

