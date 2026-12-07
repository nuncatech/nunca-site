// Tema, palestrante e capa de cada lab (lidos dos cursos no Núcleo em 27/11/2026).
// O preço e a disponibilidade vêm do n8n (coleção black-friday-2026); aqui é só apresentação.
// Lançamento: a faixa do topo e a página só anunciam quando os labs estiverem liberados no Núcleo
// (selos atribuídos e cursos em Restrito) e os produtos ativos na planilha.
// Campanha de 2026 encerrada em 30/11: BF_NO_AR desliga a faixa e BF_ENCERRADA troca a página
// /black-friday pelo aviso de encerramento (sem catálogo nem cupom). Para reabrir, inverta os dois.
export const BF_NO_AR = false;
export const BF_ENCERRADA = true;

// Dados da faixa do topo (regra em lib/campanha.js).
export const BF = {
  noAr: BF_NO_AR,
  fim: '2026-11-30T23:59:59-03:00',
  rota: '/black-friday',
  faixa: 'Black Friday NUNCA: labs por R$ 15 cada · até 30/11',
};

// Preço de cada lab com o cupom BLACKFRIDAY (aba `cupons`: tipo preco_item, valor 15).
export const PRECO_CUPOM_CENTS = 1500;
// Kits completão e cursos têm preço próprio (aba `cupons`, coluna `precos`).
export const PRECO_CUPOM_KIT_CENTS = 3500;

const CDN = 'https://cdn.cativalab.digital/gruponunca/files/';

// Kits completão (materiais profissionais) — criados na Cativa em 27/11/2026.
export const KITS_BF = {
  'kit-completo-ayurveda': { tema: 'Nutrição Ayurveda', capa: CDN + '5bd920e0-8b07-4252-b472-3c830d69494d.jpg' },
  'kit-completo-celiaca': { tema: 'Doença Celíaca', capa: CDN + '70d4946f-2a4c-413d-9dc5-ae51006f97b1.jpg' },
  'kit-completo-performance': { tema: 'Performance', capa: CDN + '773860e9-be3b-4e42-af4f-e9b7592cd283.jpg' },
  'kit-completo-personal-chef': { tema: 'Personal Chef', capa: CDN + '7ba61f95-3347-4f96-9bcd-c233f57cef91.jpg' },
  'kit-completo-intestino-nutrigenetica': { tema: 'Intestino e Nutrigenética', capa: CDN + 'bf93585b-eb09-4f16-b77c-296fde34e51f.jpg' },
  'kit-completo-fertilidade': { tema: 'Fertilidade', capa: CDN + 'b8fb6ab9-f851-4657-a49b-77eea459276f.jpg' },
  'kit-completo-lipedema': { tema: 'Lipedema', capa: CDN + '14b094f2-b00c-4d9b-b173-b2143d08f0e8.jpg' },
  'kit-completo-bariatrica': { tema: 'Bariátrica', capa: CDN + '950c4bf7-858e-4431-a76b-6c21fa274c37.jpg' },
  'kit-completo-cardiopatias': { tema: 'Cardiopatias', capa: CDN + '868989f0-af1f-4443-a31f-7158a485a003.jpg' },
  'kit-completo-tea-tdah': { tema: 'TEA e TDAH na Infância', capa: CDN + '5db1628b-a3f5-4ef5-90aa-47e3f0bbface.jpg' },
  'kit-completo-alergias': { tema: 'Alergias e Intolerâncias Alimentares', capa: CDN + 'c25e265e-f4eb-43cf-868e-56364cc8a679.jpg' },
  'kit-completo-glp1': { tema: 'Análogos de GLP1', capa: CDN + 'ae1666db-33c8-4e28-8822-dc8334a595ea.jpg' },
};

export const LABS_BF = {
  'lab-presencial-fevereiro': { tema: 'Nutrição Bariátrica', palestrante: 'Ana Paula Mendonça', capa: CDN + 'f95bb38d-6049-4a22-9353-09094d5ffbf9.png' },
  'lab-presencial-marco': { tema: 'Nutrição nas Cardiopatias', palestrante: 'Lorena Meneguetti', capa: CDN + '43ad2f58-79ee-44a5-990b-29771e58ddf9.png' },
  'lab-online-marco': { tema: 'Estudo, Organização e Carreira', palestrante: 'Carol Liviera', capa: CDN + '6a211d40-ad70-4d55-b945-a15a98e31036.png' },
  'lab-presencial-abril': { tema: 'Nutrição na Infância Neurodivergente (TEA e TDAH)', palestrante: 'Bruna Montemor', capa: CDN + '3231480a-cc13-4f18-966f-da1a3751b262.png' },
  'lab-online-abril': { tema: 'Nutrição Ayurveda', palestrante: 'Thaylise Gorla', capa: CDN + 'e5c0af3c-549d-4caa-8e65-522ebc034122.png' },
  'lab-presencial-maio': { tema: 'Alergias e Intolerâncias Alimentares', palestrante: 'Magali Conti', capa: CDN + 'bd3c60f5-37f8-4776-853a-3522d476553e.png' },
  'lab-online-maio': { tema: 'Doença Celíaca e Sensibilidade ao Glúten', palestrante: 'Ana Paula Mendonça e Pri Fratti', capa: CDN + 'ea1d0211-affd-451b-bd97-a2d3f3122829.png' },
  'lab-presencial-junho': { tema: 'Nutrição Esportiva no Futebol', palestrante: '', capa: CDN + 'ac898fde-1816-4fcb-8891-0a6e88bbf422.png' },
  'lab-online-junho': { tema: 'Periodização, Composição Corporal e Performance', palestrante: 'Bruno Pagan', capa: CDN + 'ee19e23e-ee3a-43c5-8c22-ba4ce64188fd.png' },
  'lab-presencial-julho': { tema: 'Análogos de GLP1 na Nutrição', palestrante: 'Dani Capelato', capa: CDN + '00cba9e6-92f7-418a-a635-427ed55c2392.jpg' },
  'lab-online-julho': { tema: 'Personal Chef na Nutrição', palestrante: 'Giovana Gubolin', capa: CDN + '640121b0-8496-48db-855b-8d976186b03b.jpg' },
  'lab-presencial-agosto': { tema: 'Intestino e Saúde da Mulher', palestrante: 'Gabi Davantel', capa: CDN + 'da0ed49d-0dcd-4fa5-80b5-f2e170a68b75.jpg' },
  'lab-online-agosto': { tema: 'Desordens Intestinais e Nutrigenética', palestrante: 'Karina Simas', capa: CDN + '75026788-ad63-4098-9f46-42ef67d0fdde.jpg' },
  'lab-presencial-setembro': { tema: 'Nutrição Clínica na Prática', palestrante: 'Hugo Rao', capa: CDN + 'b6641509-7ae8-4150-bef0-d56eb171957b.jpg' },
  'lab-online-setembro': { tema: 'Nutrição na Fertilidade', palestrante: 'Tassia Tanaka e Carol Schneider', capa: CDN + '124b42fc-fa5f-4b80-b97f-497e4f63200d.jpg' },
  'lab-presencial-outubro': { tema: 'Nutrição na Oncologia', palestrante: 'Ariana Ferrari', capa: CDN + '6874ceff-72ca-4aac-b99a-abe03549c9dd.jpg' },
  'lab-online-outubro': { tema: 'Manejo Nutricional no Lipedema', palestrante: 'Fer Altimari', capa: CDN + 'b316508f-7144-4fbd-9eca-19be8b9780b8.jpg' },
};

// Cursos que entram na campanha (o Mini Curso Bariátrica é o produto `imersao-nutricao-bariatrica`).
export const CURSOS_BF = {
  'imersao-nutricao-bariatrica': { tema: 'Nutrição Bariátrica', palestrante: 'Ana Paula Mendonça', capa: CDN + 'ba4c05ed-736d-4cdc-a669-418aabfa93b2.png' },
  'laminas-atendimento-bariatrico': { tema: 'Lâminas de Atendimento Bariátrico', capa: CDN + 'f90263d4-a2dd-4e21-916e-57503fbb3c40.jpg' },
  'nutricao-precisao': { tema: 'Nutrição de Precisão', capa: CDN + '28d92796-7511-478f-a902-89415304ddf7.jpg' },
};

// Preço com o cupom, por slug (espelha a coluna `precos` do cupom no n8n).
const PRECOS_CUPOM = {
  ...Object.fromEntries(Object.keys(KITS_BF).map((s) => [s, PRECO_CUPOM_KIT_CENTS])),
  'laminas-atendimento-bariatrico': 8350,
  'imersao-nutricao-bariatrica': 26700,
  'nutricao-precisao': 31500,
};
export const precoCupomDe = (slug) => PRECOS_CUPOM[slug] ?? PRECO_CUPOM_CENTS;
