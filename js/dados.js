/*
  EMOBRAS – dados do site
  Contato, obras (lista, mapa e galeria) e medição de visitas.
  Para incluir uma obra, adicione um item em OBRAS e coloque as fotos em img/obras/.
  lat/lon: coordenadas aproximadas do bairro/cidade, só para o mapa.
  fotos: nomes dos arquivos em img/obras/ (sem extensão). A primeira é a capa e termina em -01;
  ela também tem uma versão leve em img/obras/mini/, usada nos cartões. Vazio = obra sem galeria.
*/

const EMOBRAS = {
  whatsapp: "5541995332443",
  whatsappTexto: "(41) 99533-2443",
  email: "emobras_te@hotmail.com",
  site: "https://emobras.eco.br/"
};

/*
  Google Analytics 4: cole aqui o ID de medição (formato G-XXXXXXXXXX).
  Vazio = nada é medido e o aviso de cookies não aparece.
  Com o ID preenchido, o site pede consentimento antes de carregar o Analytics (LGPD)
  e registra o evento "clique_whatsapp" em cada botão de orçamento.
*/
const ANALYTICS_ID = "";

const SEDE = { nome: "Emobras, CIC", lat: -25.49, lon: -49.34 };

const OBRAS = [
  { id: "abranches", ano: 2026, nome: "Obra no Abranches", local: "Abranches, Curitiba", tipo: "Em andamento", grupo: "residencial", lat: -25.38, lon: -49.27,
    texto: "Sobrado com tijolo aparente no andar de cima e grandes vãos de vidro, de outubro de 2025 até a colocação das esquadrias.",
    fotos: ["abranches-01", "abranches-02", "abranches-03", "abranches-04", "abranches-05", "abranches-06",
            "abranches-07", "abranches-08", "abranches-09", "abranches-10", "abranches-11", "abranches-12"] },
  { id: "abranches-sobrado", ano: 2022, nome: "Sobrado no Abranches", local: "Abranches, Curitiba", tipo: "Sobrado", grupo: "residencial", lat: -25.38, lon: -49.27,
    texto: "Sobrado ao lado da obra atual, construído entre 2021 e 2022: paredes, laje, oitão e telhado.",
    fotos: ["abranches-sobrado-01", "abranches-sobrado-02", "abranches-sobrado-03", "abranches-sobrado-04", "abranches-sobrado-05", "abranches-sobrado-06"] },
  { id: "quatro-barras", ano: 2013, nome: "Casa em Quatro Barras", local: "Quatro Barras", tipo: "Alto padrão", grupo: "campo", lat: -25.367, lon: -49.077,
    texto: "Térrea com pergolado, deck, lareira e churrasqueira em tijolo ecológico.",
    fotos: ["quatro-barras-01", "quatro-barras-02", "quatro-barras-03", "quatro-barras-04", "quatro-barras-05", "quatro-barras-06", "quatro-barras-07", "quatro-barras-08", "quatro-barras-09", "quatro-barras-10"] },
  { id: "matinhos", ano: 2013, nome: "Sobrados em Matinhos", local: "Matinhos", tipo: "Litoral", grupo: "litoral", lat: -25.817, lon: -48.543,
    texto: "Sobrados com telhado verde, pergolado e churrasqueira em tijolo aparente.",
    fotos: ["matinhos-01", "matinhos-02", "matinhos-03", "matinhos-04", "matinhos-05", "matinhos-06", "matinhos-07", "matinhos-08", "matinhos-09"] },
  { id: "edelweiss", ano: 2012, nome: "Residencial Edelweiss", local: "Pinheirinho, Curitiba", tipo: "Condomínio", grupo: "residencial", lat: -25.52, lon: -49.3,
    texto: "Sobrado em condomínio fechado, com acabamento de alto padrão.",
    fotos: ["edelweiss-01", "edelweiss-02", "edelweiss-03", "edelweiss-04", "edelweiss-05", "edelweiss-06", "edelweiss-07", "edelweiss-08", "edelweiss-09"] },
  { id: "campo-magro", ano: 2014, nome: "Casa em Campo Magro", local: "Campo Magro", tipo: "Casa de descanso", grupo: "campo", lat: -25.368, lon: -49.451,
    texto: "Casa de descanso registrada da primeira fiada ao forro de madeira.",
    fotos: ["campo-magro-01", "campo-magro-02", "campo-magro-03", "campo-magro-04", "campo-magro-05", "campo-magro-06", "campo-magro-07", "campo-magro-08", "campo-magro-09"] },
  { id: "campo-largo-2015", ano: 2015, nome: "Fundação em Campo Largo", local: "Campo Largo", tipo: "Fundação", grupo: "campo", lat: -25.44, lon: -49.51,
    texto: "A fundação passo a passo: terreno, formas do baldrame, contrapiso e primeiras fiadas.",
    fotos: ["campo-largo-2015-01", "campo-largo-2015-02", "campo-largo-2015-03", "campo-largo-2015-04", "campo-largo-2015-05", "campo-largo-2015-06",
            "campo-largo-2015-07", "campo-largo-2015-08", "campo-largo-2015-09", "campo-largo-2015-10", "campo-largo-2015-11", "campo-largo-2015-12"] },
  { id: "piraquara", ano: 2023, nome: "Casa em Piraquara", local: "Piraquara", tipo: "Residencial", grupo: "residencial", lat: -25.442, lon: -49.063,
    texto: "Radier com a elétrica embutida e as primeiras fiadas de tijolo, registrados em 2023.",
    fotos: ["piraquara-01", "piraquara-02", "piraquara-03"] },
  { id: "colombo", ano: 2012, nome: "Prédio comercial em Colombo", local: "Colombo", tipo: "Comercial", grupo: "comercial", lat: -25.292, lon: -49.224,
    texto: "Loja no térreo com pilares e paredes em tijolo ecológico aparente.",
    fotos: [] },
  { id: "shangrila", ano: 2012, nome: "Casa em Shangrilá", local: "Pontal do Paraná", tipo: "Baixo custo", grupo: "litoral", lat: -25.62, lon: -48.42,
    texto: "Casa de baixo custo com paredes em tijolo ecológico aparente.", fotos: [] },
  { id: "campo-largo", ano: 2013, nome: "Casa em Campo Largo", local: "Campo Largo", tipo: "Primeira casa", grupo: "residencial", lat: -25.459, lon: -49.528,
    texto: "Da fundação à chave, com a mesma equipe.", fotos: [] },
  { id: "santa-felicidade", ano: 2012, nome: "Casa em Santa Felicidade", local: "Santa Felicidade, Curitiba", tipo: "Residencial", grupo: "residencial", lat: -25.4, lon: -49.33,
    texto: "Residência em Curitiba.", fotos: [] },
  { id: "barreirinha", ano: 2011, nome: "Casa na Barreirinha", local: "Barreirinha, Curitiba", tipo: "Residencial", grupo: "residencial", lat: -25.37, lon: -49.26,
    texto: "Residência em Curitiba.", fotos: [] },
  { id: "sao-francisco", ano: 2013, nome: "Assessoria em São Francisco do Sul", local: "São Francisco do Sul, SC", tipo: "Assessoria técnica", grupo: "comercial", lat: -26.243, lon: -48.638,
    texto: "Acompanhamento técnico de obra com tijolo ecológico.", fotos: [] }
];

/* Cartões que ocupam duas colunas na galeria. Com 8 obras com fotos e 4 destaques, a grade fecha certinho em 4 linhas;
   a ordem dos cartões segue a ordem de OBRAS.
   Colombo está sem fotos na galeria: as que temos são de 320 px e ficam borradas. */
const GALERIA_DESTAQUES = ["abranches-sobrado", "quatro-barras", "campo-magro", "piraquara"];

const GRUPOS_OBRA = [
  { id: "todas", nome: "Todas" },
  { id: "residencial", nome: "Residencial" },
  { id: "campo", nome: "Campo e descanso" },
  { id: "litoral", nome: "Litoral" },
  { id: "comercial", nome: "Comercial e outros" }
];
