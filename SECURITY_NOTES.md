# Notas de verificação de segurança

Verificação gratuita e proporcional da calculadora estática Orça3D; não constitui auditoria completa, teste de penetração nem garantia de ausência de vulnerabilidades.

## Resultados

- Semgrep Community `p/javascript`: 0 achados em 68 regras; 1 arquivo JavaScript analisado.
- Semgrep Community `p/secrets`: 0 achados em 41 regras; 8 arquivos-alvo analisados. Os detectores executados não encontraram padrões de segredos.
- OWASP ZAP 2.17.1 em prévia local: spider visitou 8 URLs, sem envio de formulários e sem active scan. O relatório registrou cinco tipos de alerta: CSP ausente, proteção contra clickjacking ausente, informação do servidor, `X-Content-Type-Options` ausente e comentário suspeito. A prévia usava Python `http.server`, que não representa os cabeçalhos do GitHub Pages; os alertas de servidor/cabeçalhos não devem ser tratados como resultado da hospedagem publicada.
- A configuração Semgrep `p/html` não estava disponível no Registry usado (retornou 404); portanto, não houve análise Semgrep dedicada para HTML. A verificação de segredos abrangeu os arquivos HTML.

## Limitações e cuidados

A calculadora é client-side, sem backend, banco de dados ou login. Os cálculos e dados salvos ficam no navegador do visitante (`localStorage`); não são enviados ao proprietário pelo site estático. Consentimento para persistir dados da ordem de serviço é opcional e desmarcado por padrão.

GitHub Pages não aplica o arquivo `_headers` que seria usado no Cloudflare Pages; por isso, este pacote não inclui essa configuração. Ainda não foram verificados os cabeçalhos HTTP reais da URL publicada. Após publicar, confira a URL HTTPS e repita uma checagem passiva se desejar. A varredura automatizada paga do Webdev não foi executada.

O JavaScript enviado ao navegador pode ser inspecionado e copiado. Não adicione credenciais, chaves secretas ou dados pessoais ao código ou ao repositório.
