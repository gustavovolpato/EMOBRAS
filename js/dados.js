/*
  EMOBRAS – dados do site
  Contato, obras (lista, mapa e galeria). Para incluir uma obra, adicione um item em OBRAS.
  lat/lon: coordenadas aproximadas do bairro/cidade, só para o mapa (null = sem ponto no mapa).
  fotos: nomes dos arquivos em img/obras/ (sem extensão). Vazio = obra sem galeria.
*/

const EMOBRAS = {
  whatsapp: "5541995332443",
  whatsappTexto: "(41) 99533-2443",
  email: "emobras_te@hotmail.com"
};

const SEDE = { nome: "Emobras, CIC", lat: -25.49, lon: -49.34 };

const OBRAS = [
  { id: "abranches", ano: 2026, nome: "Obra no Abranches", local: "Abranches, Curitiba", tipo: "Em andamento", grupo: "residencial", lat: -25.38, lon: -49.27,
    texto: "A casa que estamos construindo agora.", fotos: ["abranches-01", "abranches-02"] },
  { id: "quatro-barras", ano: 2013, nome: "Casa em Quatro Barras", local: "Quatro Barras", tipo: "Alto padrão", grupo: "campo", lat: -25.367, lon: -49.077,
    texto: "Térrea com pergolado, deck, lareira e churrasqueira em tijolo ecológico.",
    fotos: ["quatro-barras-01", "quatro-barras-02", "quatro-barras-03", "quatro-barras-04", "quatro-barras-05", "quatro-barras-06", "quatro-barras-07", "quatro-barras-08", "quatro-barras-09", "quatro-barras-10"] },
  { id: "matinhos", ano: 2013, nome: "Sobrados em Matinhos", local: "Matinhos", tipo: "Litoral", grupo: "litoral", lat: -25.817, lon: -48.543,
    texto: "Sobrados com telhado verde, pergolado e churrasqueira em tijolo aparente.",
    fotos: ["matinhos-01", "matinhos-02", "matinhos-03", "matinhos-04", "matinhos-05", "matinhos-06", "matinhos-07", "matinhos-08", "matinhos-09"] },
  { id: "shangrila", ano: 2012, nome: "Casa em Shangrilá", local: "Pontal do Paraná", tipo: "Baixo custo", grupo: "litoral", lat: -25.62, lon: -48.42,
    texto: "Casa de baixo custo com paredes em tijolo ecológico aparente.",
    fotos: ["shangrila-01", "shangrila-02", "shangrila-03", "shangrila-04", "shangrila-05"] },
  { id: "edelweiss", ano: 2012, nome: "Residencial Edelweiss", local: "Pinheirinho, Curitiba", tipo: "Condomínio", grupo: "residencial", lat: -25.52, lon: -49.3,
    texto: "Sobrado em condomínio fechado, com acabamento de alto padrão.",
    fotos: ["edelweiss-01", "edelweiss-02", "edelweiss-03", "edelweiss-04"] },
  { id: "campo-magro", ano: 2014, nome: "Casa em Campo Magro", local: "Campo Magro", tipo: "Casa de descanso", grupo: "campo", lat: -25.368, lon: -49.451, texto: "Casa de fim de semana, com varanda e área verde.", fotos: [] },
  { id: "campo-largo", ano: 2013, nome: "Casa em Campo Largo", local: "Campo Largo", tipo: "Primeira casa", grupo: "residencial", lat: -25.459, lon: -49.528, texto: "Da fundação à chave, com a mesma equipe.", fotos: [] },
  { id: "campo-largo-2015", ano: 2015, nome: "Obra em Campo Largo", local: "Campo Largo", tipo: "Casa de descanso", grupo: "campo", lat: -25.44, lon: -49.51, texto: "Casa de descanso em tijolo ecológico.", fotos: [] },
  { id: "colombo", ano: 2012, nome: "Ponto comercial em Colombo", local: "Colombo", tipo: "Comercial", grupo: "comercial", lat: -25.292, lon: -49.224, texto: "Obra rápida e limpa para a loja abrir antes.", fotos: [] },
  { id: "santa-felicidade", ano: 2012, nome: "Casa em Santa Felicidade", local: "Santa Felicidade, Curitiba", tipo: "Residencial", grupo: "residencial", lat: -25.4, lon: -49.33, texto: "Residência em Curitiba.", fotos: [] },
  { id: "barreirinha", ano: 2011, nome: "Casa na Barreirinha", local: "Barreirinha, Curitiba", tipo: "Residencial", grupo: "residencial", lat: -25.37, lon: -49.26, texto: "Residência em Curitiba.", fotos: [] },
  { id: "sao-francisco", ano: 2013, nome: "Assessoria em São Francisco do Sul", local: "São Francisco do Sul, SC", tipo: "Assessoria técnica", grupo: "comercial", lat: -26.243, lon: -48.638, texto: "Acompanhamento técnico de obra com tijolo ecológico.", fotos: [] }
];

const GRUPOS_OBRA = [
  { id: "todas", nome: "Todas" },
  { id: "residencial", nome: "Residencial" },
  { id: "campo", nome: "Campo e descanso" },
  { id: "litoral", nome: "Litoral" },
  { id: "comercial", nome: "Comercial e outros" }
];
