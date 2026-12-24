// Todos os textos do site ficam aqui.

export const VERSICULO = {
  dia: 'A nuvem do Senhor estava de dia sobre o tabernáculo,',
  noite: 'e o fogo estava de noite sobre ele.',
  fonte: 'Êxodo 40:38',
};

export const PASSOS = [
  ['Primeiro, a tenda', 'No Êxodo, o tabernáculo é a tenda onde Deus encontra o povo. Aqui, ela representa a igreja.'],
  ['Dentro dela, o fogo', 'À noite, quem olhava para a tenda via fogo. Essa chama é o avivamento.'],
  ['Os dois formam o A', 'A letra que abre o nome já conta a história toda: há fogo na tenda.'],
];

export const RESUMO = 'Avivah é o tema de 2027 do Ministério Gilgal. A ideia do fogo na tenda deu origem ao logo e chegou às cores, à camisa, aos cultos e à virada do ano.';

// Cada painel mostra o logo como ele é aplicado naquela cor. Clicar copia o código.
export const CORES = [
  { nome: 'Água', hex: '#8ECDCB', logo: '#F9E6CD', texto: '#4A130D', nota: 'O céu de dia. Vem da Aqua Splash, cor do ano de 2027 da Pantone.' },
  { nome: 'Laranja', hex: '#FE5314', logo: '#F9E6CD', texto: '#2B0905', nota: 'A chama acesa.' },
  { nome: 'Vinho', hex: '#84251B', logo: '#F9E6CD', texto: '#F9E6CD', nota: 'A noite em volta do fogo.' },
  { nome: 'Creme', hex: '#F9E6CD', logo: '#FE5314', texto: '#84251B', nota: 'A nuvem e o tecido da tenda.' },
];

export const FONTES = [
  { id: 'epilogue', nome: 'Epilogue', nota: 'Fonte da identidade, sem serifa.', frase: VERSICULO.dia },
  { id: 'fraunces', nome: 'Fraunces', nota: 'Fonte da identidade, com serifa.', frase: VERSICULO.noite },
];

export const POSTS = [
  { id: 'celebracao', nome: 'Culto de Celebração', fundo: '#F9E6CD', cor: '#84251B', texto: 'Uma noite para celebrar e adorar. A foto mostra a igreja em adoração, e a moldura leva o azul-água do tema.',
    alt: 'Post do Culto de Celebração: jovem de braços erguidos no culto, moldura azul-água e o logo Avivah cortado no topo.' },
  { id: 'casa', nome: 'Ele está na casa', fundo: '#FE5314', cor: '#2B0905', texto: 'A mesma estrutura muda de temperatura. Com a moldura laranja, o post fala da presença, e não da agenda.',
    alt: 'Post Ele está na casa: homem de barba com o braço erguido, moldura laranja e o logo Avivah cortado no topo.' },
];

export const VIRADA = [
  { id: 'virada-feed', nome: 'Feed', l: 1080, a: 1350, m: [1080, 640], alt: 'Post do Culto da Virada para o feed, com relógio dourado e 2026 virando 2027.' },
  { id: 'virada-tela', nome: 'Horizontal', l: 1920, a: 1080, m: [1920, 960], alt: 'Arte do Culto da Virada na horizontal.' },
  { id: 'virada-story', nome: 'Story', l: 1080, a: 1920, m: [1080, 640], alt: 'Arte do Culto da Virada para o story.' },
];

export const INSTAGRAM = 'olucasloboo';
