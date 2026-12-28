// Todos os textos do site ficam aqui.

export const VERSICULO = {
  comeco: 'Eu vim para que tenham vida',
  resto: 'e a tenham com abundância.',
  fonte: 'João 10:10',
};

export const PASSOS = [
  ['Primeiro, o arrependimento', 'João Batista vem antes de Jesus e prepara o caminho, chamando o povo ao arrependimento.'],
  ['Depois, o avivamento', 'Jesus vem e traz vida em abundância. A chama que se acende no logo é esse avivamento.'],
  ['O fogo está no nome', 'A letra A, que abre Avivah, já traz a chama acesa por dentro.'],
];

export const RESUMO = 'Avivah é o tema de 2027 do Ministério Gilgal. Em hebraico, o nome significa primavera, a vida que renasce. Em português, lembra avivar. O fogo do logo une os dois sentidos.';

// Cada painel mostra o logo como ele é aplicado naquela cor. Clicar copia o código.
export const CORES = [
  { nome: 'Água', hex: '#8ECDCB', logo: '#F9E6CD', texto: '#4A130D', nota: 'O frescor da primavera. Vem da Aqua Splash, cor do ano de 2027 da Pantone.' },
  { nome: 'Laranja', hex: '#FE5314', logo: '#F9E6CD', texto: '#2B0905', nota: 'A chama acesa.' },
  { nome: 'Vinho', hex: '#84251B', logo: '#F9E6CD', texto: '#F9E6CD', nota: 'A brasa que guarda o calor.' },
  { nome: 'Creme', hex: '#F9E6CD', logo: '#FE5314', texto: '#84251B', nota: 'A luz que o fogo espalha.' },
];

export const FONTES = [
  { id: 'epilogue', nome: 'Epilogue', nota: 'Fonte da identidade, sem serifa.', frase: VERSICULO.comeco },
  { id: 'fraunces', nome: 'Fraunces', nota: 'Fonte da identidade, com serifa.', frase: VERSICULO.resto },
];

export const POSTS = [
  { id: 'celebracao', nome: 'Culto de Celebração', fundo: '#F9E6CD', cor: '#84251B', texto: 'Uma noite para celebrar e adorar. A foto mostra a igreja em adoração, e a moldura leva o azul-água do tema.',
    alt: 'Post do Culto de Celebração: jovem de braços erguidos no culto, moldura azul-água e o logo Avivah cortado no topo.' },
  { id: 'casa', nome: 'Ele está na casa', fundo: '#84251B', cor: '#F9E6CD', texto: 'A mesma estrutura muda de temperatura. Com a moldura laranja, o post fala da presença, e não da agenda.',
    alt: 'Post Ele está na casa: homem de barba com o braço erguido, moldura laranja e o logo Avivah cortado no topo.' },
];

export const VIRADA = [
  { id: 'virada-feed', nome: 'Feed', l: 1080, a: 1350, m: [1080, 640], alt: 'Post do Culto da Virada para o feed, com relógio dourado e 2026 virando 2027.' },
  { id: 'virada-tela', nome: 'Horizontal', l: 1920, a: 1080, m: [1920, 960], alt: 'Arte do Culto da Virada na horizontal.' },
  { id: 'virada-story', nome: 'Story', l: 1080, a: 1920, m: [1080, 640], alt: 'Arte do Culto da Virada para o story.' },
];

// Pasta com todos os arquivos, aberta para quem tem o link.
export const PASTA_DRIVE = 'https://drive.google.com/drive/folders/1LexOy0fTr6mi5CXDGUcNTauyv7_P5_Nx?usp=sharing';
