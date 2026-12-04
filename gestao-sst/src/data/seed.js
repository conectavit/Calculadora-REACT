import { addDays, toISO, today, uid } from '../utils';

// Gerador pseudoaleatório determinístico para que os dados de exemplo sejam estáveis.
function mulberry32(a) {
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const CENTROS_PADRAO = [
  { codigo: '—', nome: 'Não Informado', lideranca: '' },
  { codigo: '500', nome: 'Produção', lideranca: 'Gerência Industrial' },
  { codigo: '4004', nome: 'Expedição Avançada', lideranca: 'Coordenação de Logística' },
  { codigo: '310', nome: 'Bragança', lideranca: 'Gerência de Unidade Bragança' },
  { codigo: '420', nome: 'Controle de Qualidade', lideranca: 'Coordenação de Qualidade' },
  { codigo: '610', nome: 'Manutenção', lideranca: 'Supervisão de Manutenção' },
  { codigo: '700', nome: 'Almoxarifado', lideranca: 'Coordenação de Suprimentos' },
  { codigo: '120', nome: 'Administrativo', lideranca: 'Gerência Administrativa' },
];

export function centroLabel(c) {
  return c.codigo === '—' ? c.nome : `${c.codigo} – ${c.nome}`;
}

export const CATALOGO = {
  Treinamento: [
    { nome: 'NR 12 – Segurança em Máquinas', validade: 365 },
    { nome: 'NR 35 – Trabalho em Altura', validade: 730 },
    { nome: 'NR 10 – Segurança em Eletricidade', validade: 730 },
    { nome: 'NR 33 – Espaço Confinado', validade: 365 },
    { nome: 'NR 06 – Uso de EPI', validade: 365 },
    { nome: 'NR 23 – Brigada de Incêndio', validade: 365 },
    { nome: 'NR 11 – Operação de Empilhadeira', validade: 365 },
    { nome: 'Boas Práticas de Fabricação (BPF)', validade: 365 },
  ],
  ASO: [
    { nome: 'ASO Periódico', validade: 365 },
    { nome: 'ASO Admissional', validade: 365 },
    { nome: 'ASO de Retorno ao Trabalho', validade: 365 },
    { nome: 'ASO de Mudança de Função', validade: 365 },
  ],
  Certificação: [
    { nome: 'Certificação de Operador de Empilhadeira', validade: 730 },
    { nome: 'Certificação de Auditor Interno ISO 9001', validade: 1095 },
    { nome: 'Certificação de Brigadista', validade: 365 },
    { nome: 'Certificação de Primeiros Socorros', validade: 730 },
  ],
};

const NOMES = ['Ana', 'Beatriz', 'Carlos', 'Daniel', 'Eduarda', 'Felipe', 'Gabriela', 'Henrique', 'Isabela', 'João', 'Karina', 'Lucas', 'Mariana', 'Natália', 'Otávio', 'Paula', 'Rafael', 'Sabrina', 'Thiago', 'Vanessa', 'William', 'Larissa', 'Bruno', 'Camila', 'Diego', 'Fernanda', 'Gustavo', 'Juliana', 'Leonardo', 'Patrícia', 'Rodrigo', 'Tatiane', 'Vinícius', 'Aline', 'Marcos', 'Renata'];
const MEIOS = ['', '', '', 'de', 'dos', 'da'];
const SOBRENOMES = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Lima', 'Pereira', 'Costa', 'Rodrigues', 'Almeida', 'Nascimento', 'Carvalho', 'Gomes', 'Martins', 'Araújo', 'Ribeiro', 'Barbosa', 'Rocha', 'Moreira', 'Teixeira', 'Mendes', 'Cardoso', 'Freitas'];
const CARGOS = ['Operador de Produção', 'Auxiliar de Produção', 'Técnico de Segurança do Trabalho', 'Analista de Qualidade', 'Controlador de Qualidade', 'Mecânico de Manutenção', 'Eletricista', 'Conferente', 'Operador de Empilhadeira', 'Assistente Administrativo', 'Almoxarife', 'Supervisor de Produção', 'Farmacêutico Responsável'];

function makeRecord(rand, colaboradorId, tipo, item, realizacao) {
  return {
    id: uid('r'),
    colaboradorId,
    tipo,
    descricao: item.nome,
    dataRealizacao: toISO(realizacao),
    vencimento: toISO(addDays(realizacao, item.validade)),
    observacao: '',
  };
}

export function createSeed() {
  const rand = mulberry32(20250721);
  const pick = (arr) => arr[Math.floor(rand() * arr.length)];
  const hoje = today();

  const centros = CENTROS_PADRAO.map((c) => ({ ...c }));
  // Pesos para distribuir colaboradores pelos centros (Produção e Não Informado concentram mais)
  const pesos = [0.14, 0.3, 0.08, 0.14, 0.1, 0.09, 0.07, 0.08];
  const pickCentro = () => {
    let r = rand();
    for (let i = 0; i < pesos.length; i++) {
      if ((r -= pesos[i]) <= 0) return centros[i].nome;
    }
    return centros[1].nome;
  };

  const colaboradores = [
    { id: 'c_6225', matricula: '6225', nome: 'Adherbal Adheomar Barreiro Filho', centroCusto: 'Bragança', cargo: 'Controlador de Qualidade', situacao: 'Ativo' },
    { id: 'c_6310', matricula: '6310', nome: 'Ana Beatriz Santos', centroCusto: 'Produção', cargo: 'Operador de Produção', situacao: 'Ativo' },
    { id: 'c_5874', matricula: '5874', nome: 'Carlos Eduardo Silva', centroCusto: 'Controle de Qualidade', cargo: 'Analista de Qualidade', situacao: 'Ativo' },
  ];
  const usados = new Set(colaboradores.map((c) => c.nome));
  let matricula = 3000;
  while (colaboradores.length < 670) {
    const meio = pick(MEIOS);
    const sob1 = pick(SOBRENOMES);
    const sob2 = pick(SOBRENOMES);
    if (sob1 === sob2) continue;
    const nome = [pick(NOMES), sob1, meio, sob2].filter(Boolean).join(' ');
    if (usados.has(nome)) continue;
    usados.add(nome);
    matricula += 1 + Math.floor(rand() * 6);
    colaboradores.push({
      id: `c_${matricula}`,
      matricula: String(matricula),
      nome,
      centroCusto: pickCentro(),
      cargo: pick(CARGOS),
      situacao: rand() < 0.97 ? 'Ativo' : 'Afastado',
    });
  }

  const registros = [];
  // Registros fixos do layout de referência (datas relativas a hoje para manter as situações)
  registros.push(makeRecord(rand, 'c_6225', 'Treinamento', CATALOGO.Treinamento[0], addDays(hoje, -136)));
  registros.push(makeRecord(rand, 'c_6225', 'ASO', CATALOGO.ASO[0], addDays(hoje, -120)));
  registros.push(makeRecord(rand, 'c_6225', 'Certificação', CATALOGO.Certificação[3], addDays(hoje, -200)));
  registros.push(makeRecord(rand, 'c_6310', 'ASO', CATALOGO.ASO[0], addDays(hoje, -121)));
  registros.push(makeRecord(rand, 'c_5874', 'Certificação', CATALOGO.Certificação[2], addDays(hoje, -512)));

  let i = 3;
  while (registros.length < 1016) {
    const colab = colaboradores[i % colaboradores.length];
    i++;
    const r = rand();
    const tipo = r < 0.5 ? 'Treinamento' : r < 0.82 ? 'ASO' : 'Certificação';
    const item = pick(CATALOGO[tipo]);
    // Maior parte dentro da validade; uma fração vencida — centros "Não Informado" vencem mais
    const fatorRisco = colab.centroCusto === 'Não Informado' ? 0.55 : colab.centroCusto === 'Produção' ? 0.2 : 0.1;
    let diasAtras;
    if (rand() < 0.012) diasAtras = item.validade - 1 - Math.floor(rand() * 29); // vence nos próximos 30 dias
    else if (rand() < fatorRisco) diasAtras = item.validade + 1 + Math.floor(rand() * 200);
    else diasAtras = Math.floor(rand() * (item.validade - 35));
    registros.push(makeRecord(rand, colab.id, tipo, item, addDays(hoje, -diasAtras)));
  }

  const historico = [
    {
      id: uid('h'),
      data: Date.now(),
      acao: 'Sistema',
      descricao: 'Base de dados inicial carregada com 1.016 registros.',
      colaboradorId: null,
    },
  ];

  return { colaboradores, registros, centros, historico, version: 1 };
}
