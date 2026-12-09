# Renova Colchões e Móveis — site

## Como está organizado
- `index.html` — estrutura da página (início, catálogo, contato, rodapé, janelas)
- `style.css` — cores e visual (paleta vinho, dourado e grafite; as cores ficam no começo, em `:root`)
- `app.js` — funcionamento: filtros, busca, orçamento, WhatsApp, janela de detalhes
- `data.js` — todos os produtos, preços, medidas e cores (edite aqui para mudar preço ou nome)
- `images/produtos/` — foto principal de cada produto (nome = página do catálogo)
- `images/detalhes/` — fotos extras de cores e interior

## Abrir no VS Code
1. Instale o VS Code e a extensão **Live Server** (Ritwick Dey).
2. Abra a pasta: **Arquivo > Abrir Pasta** e escolha `renova-site`.
3. Clique com o botão direito em `index.html` > **Open with Live Server**.

## O que você mais vai querer mudar
- **Números de WhatsApp:** em `app.js`, variáveis `WA` e `W2` (formato 55 + DDD + número, sem espaços). Em `index.html`, procure por `wa.me/` na seção "Fale com a gente" e no rodapé.
- **Preço, nome ou divisão:** em `data.js`, use Ctrl+F para localizar o produto e edite seu registro. Preço `0` aparece como "Sob consulta".
- **Endereço e redes sociais:** em `index.html`, seção `id="contato"` e rodapé.

## Criar link público de demonstração com HTTPS
1. Abra [Netlify Drop](https://app.netlify.com/drop) e entre ou crie uma conta.
2. Envie a pasta do site que contém `index.html`, `app.js`, `data.js`, `style.css`, `_headers` e `images/`.
3. O Netlify publicará o site e fornecerá um endereço público `https://...netlify.app`. A faixa “DEMONSTRAÇÃO” identifica a página como amostra.

O arquivo `_headers` configura políticas de segurança para o Netlify; o GitHub Pages não aplica essas políticas. O endereço será público; não inclua dados privados no site.

## Publicar no GitHub (GitHub Pages)
1. Crie uma conta em github.com e clique em **New repository**. Nome sugerido: `renova-site`. Deixe **Public**.
2. Pelo site: **uploading an existing file**, arraste **todo o conteúdo** da pasta (incluindo `images`) e clique em **Commit changes**.
   Ou pelo terminal, dentro da pasta:
   ```
   git init
   git add .
   git commit -m "Site Renova"
   git branch -M main
   git remote add origin https://github.com/SEU-USUARIO/renova-site.git
   git push -u origin main
   ```
3. No repositório: **Settings > Pages**. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)` e **Save**.
4. Em 1 a 2 minutos o site abre em `https://SEU-USUARIO.github.io/renova-site/`.

Para atualizar depois: edite, faça commit e push (ou envie os arquivos de novo pelo site). O endereço continua o mesmo.
