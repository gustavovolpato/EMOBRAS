# EMOBRAS – Casas de tijolo ecológico

Site da EMOBRAS, empreiteira de Curitiba especializada em casas de tijolo ecológico.

Esse site foi feito por mim num freelance pro meu pai usando como base a versão acadêmica, com o intuíto de ser leve enxuto e responsívo sendo a primeira etapa do projeto de digitalização da emobras.

No ar em **https://emobras.eco.br** (GitHub Pages com domínio próprio).

## Páginas

- **`index.html`** – apresentação: o tijolo e suas vantagens, como trabalhamos (com as etapas da obra em fotos reais, do chão ao telhado), comparativo de custo com a alvenaria convencional, perfis de obra e avaliações.
- **`obras.html`** – portfólio: galeria de fotos por obra (modal com carrossel), lista de obras com mapa de distâncias a partir da sede e a obra em andamento (vídeo e etapas).
- **`privacidade.html`** – aviso de privacidade (LGPD).
- **`404.html`** – página para endereços que não existem.

Todos os botões de orçamento abrem o WhatsApp da empresa com a mensagem pronta.

## Tecnologias

- HTML5 semântico, CSS3 (Grid, Flexbox, variáveis) e JavaScript puro
- Bootstrap 5.3 (menu lateral, modal, carrossel e barras de progresso), arquivos locais
- Fonte Inter em `fonts/` (woff2) e fotos em WebP
- Funciona abrindo o `index.html` direto no navegador, sem servidor

## Estrutura

```
css/        bootstrap.min.css + estilo.css
js/         bootstrap.bundle.min.js, dados.js (contato, obras, Analytics), main.js (comportamento)
img/        logo, ícones, imagem de compartilhamento e img/obras/ com as fotos de cada obra
video/      vídeo da obra em andamento
fonts/      Inter
CNAME       domínio do GitHub Pages (emobras.eco.br)
robots.txt  e sitemap.xml para o Google
```

## Como atualizar

- **Nova obra:** adicione um item em `OBRAS`, no `js/dados.js`, e coloque as fotos em `img/obras/` (WebP, até 2000 px no lado maior). A primeira foto da lista é a capa e termina em `-01`; ela precisa de uma cópia menor (1000 px de largura) em `img/obras/mini/`, que é a usada nos cartões.
- **Obra em andamento:** as porcentagens das etapas e a data ficam na seção `#andamento` do `obras.html`.
- **Google Analytics:** cole o ID de medição (`G-...`) em `ANALYTICS_ID`, no `js/dados.js`. Com o ID preenchido, o site mostra o aviso de cookies e só carrega o Analytics depois que o visitante aceita. Cada clique nos botões de WhatsApp vira o evento `clique_whatsapp`.
- **Nova página:** inclua o endereço no `sitemap.xml`.

## Versão acadêmica

A versão de 12 páginas entregue na disciplina de Desenvolvimento Front-End para Web (Universidade Positivo, 2026), feita por Gustavo Volpato e Gustavo Salazar, continua no histórico do repositório, no commit [`6f25e1d`](../../tree/6f25e1d). 


Desenvolvido por Gustavo Volpato.
