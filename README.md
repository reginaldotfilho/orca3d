# Orça3D — pacote para GitHub Pages

Este pacote contém a página inicial (`index.html`), a calculadora (`calculadora.html`) e a página Sobre (`sobre.html`). O menu aparece nas três páginas; o Instagram da RT LAB 3D é o único contato externo. Os cálculos continuam no navegador, sem backend ou banco de dados.

## Publicar ou atualizar manualmente

1. Descompacte o pacote no seu computador.
2. Envie para a **raiz** do repositório no GitHub o conteúdo desta pasta: `index.html`, `landing.css`, `calculadora.html`, `styles.css`, `app.js`, `sobre.html`, `assets/`, `sitemap.xml` e `robots.txt`, além dos arquivos de apoio. Não envie o ZIP como se fosse o site.
3. No repositório, abra **Settings → Pages**. Em **Build and deployment**, escolha publicação a partir de uma branch; selecione `main` e a pasta raiz (`/(root)`) e salve.
4. Aguarde a publicação e abra a URL informada. Se disponível, ative **Enforce HTTPS**.

O menu **Início · Calculadora · Sobre** navega entre as três páginas. A página Sobre inclui o Instagram `@rt.lab3d`. Uma alteração enviada à branch e pasta configuradas inicia outra publicação.

## SEO e desempenho incluídos

As três páginas têm títulos, descrições, URLs canônicas e metadados de compartilhamento próprios. A home inclui respostas úteis sobre custos e privacidade; `sitemap.xml` lista as três páginas e `robots.txt` aponta para o sitemap. Os caminhos do sitemap e das URLs canônicas usam `https://reginaldotfilho.github.io/orca3d/`.

A página usa CSS local, não carrega fontes, bibliotecas ou scripts de terceiros e mantém o JavaScript da calculadora com `defer`. A logo já está em WebP e tem dimensões declaradas para evitar deslocamento de layout. Essas otimizações ajudam a experiência e a descoberta, mas não garantem posições ou tráfego de busca.

Depois de publicar, você pode cadastrar a propriedade no [Google Search Console](https://search.google.com/search-console/) e enviar `https://reginaldotfilho.github.io/orca3d/sitemap.xml`. Essa etapa é manual e depende de verificar que você controla o site.

## Arquivos

- `index.html` e `landing.css`: apresentação inicial e FAQ responsivas.
- `calculadora.html`, `styles.css` e `app.js`: calculadora, estilos e fórmulas preservadas.
- `sobre.html`: apresentação do projeto e link para Instagram.
- `assets/orca3d-logo.webp`: logo RT LAB 3D.
- `sitemap.xml` e `robots.txt`: arquivos de descoberta para mecanismos de busca.
- `SECURITY_NOTES.md`: escopo e limitações das verificações gratuitas.
- `.gitignore`: exclui arquivos locais e temporários comuns.

O código client-side pode ser inspecionado no navegador e estará no repositório público. GitHub Pages é hospedagem estática, sem backend com estes arquivos. Custos e dados salvos no navegador são isolados por origem, navegador e dispositivo; ao usar outra origem eles não migram automaticamente.

## Referências oficiais

- [Configurar a origem de publicação no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
- [HTTPS no GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https)
- [Google Search Console](https://search.google.com/search-console/)
