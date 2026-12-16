# Leonardo Gabriel | Portfólio

Use Node.js 22.13 ou superior. Execute `npm ci` e `npm run dev` para desenvolver com Vinext.

## Conteúdo

- Edite contatos, projetos, histórico, formação e competências em `app/data/profile.json`. Atualize também os textos de apresentação em `app/components/Portfolio.tsx` e os metadados em `index.html` e `app/layout.tsx` se necessário.
- Para recriar o PDF com Python 3, execute `python -m pip install reportlab` e `python build/cv.py` na raiz. Revise as duas páginas antes da compilação.
- O retrato está em `public/leonardo.webp`. As imagens de demonstração em `public/projects` vêm dos respectivos repositórios de leo9694. O fluxo da API é uma reprodução do trecho do README. A primeira imagem de cada projeto define a capa.
- Manrope é distribuída com licença OFL em public. Os símbolos de marcas em `app/data/icons.json` vêm do Simple Icons. Os ícones de interface usam Lucide.

## Verificação e entrega

Execute `npx tsc --noEmit --incremental false`, `npm test` e `npm run build:static`. O último comando substitui public_html, renderiza o HTML com React e inclui os recursos locais. Para conferir, use `npx vite preview --config vite.static.config.ts`.

Somente o conteúdo de public_html deve ser servido pelo Nginx na raiz do domínio. Não inclua a pasta work, o repositório ou arquivos de ambiente. Antes de substituir uma versão, mantenha uma cópia do diretório anterior para reversão.
