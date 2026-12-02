# EMOBRAS – Casas de tijolo ecológico

Site da EMOBRAS, empreiteira de Curitiba especializada em casas de tijolo ecológico.

## Páginas

- **`index.html`** – apresentação: o tijolo e suas vantagens, como trabalhamos, comparativo de custo com a alvenaria convencional, perfis de obra e avaliações.
- **`obras.html`** – portfólio: galeria de fotos por obra (modal com carrossel), lista de obras com mapa de distâncias a partir da sede e a obra em andamento (vídeo e etapas).

Todos os botões de orçamento abrem o WhatsApp da empresa com a mensagem pronta.

## Tecnologias

- HTML5 semântico, CSS3 (Grid, Flexbox, variáveis) e JavaScript puro
- Bootstrap 5.3 (menu lateral, modal, carrossel e barras de progresso), arquivos locais
- Fonte Inter em `fonts/` (woff2) e fotos em WebP
- Funciona abrindo o `index.html` direto no navegador, sem servidor

## Estrutura

```
css/      bootstrap.min.css + estilo.css
js/       bootstrap.bundle.min.js, dados.js (obras e contato), main.js (comportamento)
img/      logo, foto de destaque e img/obras/ com as fotos de cada obra
video/    vídeo da obra em andamento
fonts/    Inter
```

Para incluir uma obra, adicione um item em `js/dados.js` e coloque as fotos em `img/obras/`.

## Versão acadêmica

A versão de 12 páginas entregue na disciplina de Desenvolvimento Front-End para Web (Universidade Positivo, 2026), feita por Gustavo Volpato e Gustavo Salazar, está preservada na tag [`entrega-a1`](../../tree/entrega-a1).

Desenvolvido por Gustavo Volpato.
