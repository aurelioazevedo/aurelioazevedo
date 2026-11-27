# Aurélio Azevedo — site

Site estático (HTML + CSS + JS puro, sem build e sem dependências). Mesma stack do site original.

```
index.html        Página única, com SEO, Open Graph e dados estruturados (JSON-LD)
css/styles.css    Design system: tokens (cores, tipografia, espaço, motion) + componentes
js/main.js        Revelações no scroll, menu, accordion, header, parallax (~11 KB)
images/           Fotos originais otimizadas em WebP (srcset), logos, OG image, ícones
favicon.svg, robots.txt, sitemap.xml
```

## Publicar

1. Envie **todo o conteúdo desta pasta** para a raiz pública do domínio (ex.: `public_html/`) via FTP ou gerenciador de arquivos da hospedagem.
2. Os caminhos são relativos, então o site também funciona dentro de uma subpasta (ex.: `/site/`).
3. **Se ficar em subpasta**, troque `https://aurelioazevedo.com/` pela URL final em: `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, no JSON-LD (`index.html`), em `robots.txt` e em `sitemap.xml`.
4. Após publicar: envie o `sitemap.xml` no Google Search Console e valide o JSON-LD no Rich Results Test.

## Testar localmente

```
python -m http.server 5173 --directory site
```

Abra http://localhost:5173.

## Editar

- Cores, fontes, espaçamentos e curvas de animação: bloco `:root` no início de `css/styles.css`.
- Todos os botões de agendamento apontam para `https://wa.me/5562982358500`.
- Fontes: Newsreader (títulos) + Manrope (texto), via Google Fonts.
