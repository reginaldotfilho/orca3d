# Orça3D — pacote para GitHub Pages

Calculadora estática de custos e formação de preço para impressão 3D. Não usa backend nem banco de dados; os cálculos acontecem no navegador.

## Publicar manualmente

1. Descompacte o pacote no seu computador.
2. Crie um repositório no GitHub e envie para a **raiz** do repositório o conteúdo desta pasta (incluindo `index.html`, `app.js`, `styles.css` e `assets/`). Não envie o arquivo ZIP como se fosse o site.
3. No repositório, abra **Settings → Pages**. Em **Build and deployment**, escolha publicação a partir de uma branch; selecione `main` e a pasta raiz (`/(root)`) e salve.
4. Aguarde o status de publicação e abra a URL informada na mesma tela. Se disponível para essa URL, ative **Enforce HTTPS**.

Os caminhos dos arquivos são relativos, portanto funcionam tanto num domínio `github.io` quanto numa página de projeto em `usuario.github.io/nome-do-repositorio/`. Uma alteração enviada à branch e pasta configuradas inicia uma nova publicação.

## Conteúdo

- `index.html`, `styles.css`, `app.js`: interface, estilos e lógica da calculadora.
- `assets/orca3d-logo.webp`: logo usado pela página.
- `SECURITY_NOTES.md`: escopo e limitações das verificações gratuitas.
- `.gitignore`: exclui arquivos locais e temporários comuns.

O código client-side pode ser inspecionado no navegador e ficará disponível no repositório público. A hospedagem GitHub Pages não recebe um backend com estes arquivos. O armazenamento local é isolado por origem, navegador e dispositivo; os dados existentes em outros endereços não migram automaticamente.

## Referências oficiais

- Configurar a origem de publicação: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- HTTPS para GitHub Pages: https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https
