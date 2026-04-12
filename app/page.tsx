'use client';

import { useEffect, useMemo, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Calendar,
  Compass,
  Diamond,
  FileText,
  Fingerprint,
  Flame,
  Heart,
  Info,
  Mountain,
  RefreshCw,
  ShieldAlert,
  Sparkles,
  Sun,
  Target,
  TrendingUp,
  User,
  Zap,
} from 'lucide-react';

type NumberDetail = {
  essence: string;
  light: string;
  shadow: string;
  year?: string;
};

type Pinnacles = {
  p1: number;
  p2: number;
  p3: number;
  p4: number;
};

type Challenges = {
  c1: number;
  c2: number;
  c3: number;
  c4: number;
};

type AnalysisData = {
  motivacao: number;
  impressao: number;
  expressao: number;
  firstLetter: string;
  firstLetterValue: number;
  firstVowel: string | null;
  firstVowelValue: number | null;
  passionNumbers: number[];
  karmicLessons: number[];
  subconsciousResponse: number;
  crossAnalysis: {
    title: string;
    description: string;
  };
  letterBreakdown: { char: string; value: number; isVowel: boolean }[];
  lifePath: number | null;
  personalYear: number | null;
  pinnacles: Pinnacles | null;
  challenges: Challenges | null;
  psychicNumber: number | null;
  hiddenTalent: number | null;
  rawSums: {
    vowels: number;
    consonants: number;
    total: number;
  };
};

const pythagoreanTable: Record<string, number> = {
  A: 1,
  J: 1,
  S: 1,
  B: 2,
  K: 2,
  T: 2,
  C: 3,
  L: 3,
  U: 3,
  D: 4,
  M: 4,
  V: 4,
  E: 5,
  N: 5,
  W: 5,
  F: 6,
  O: 6,
  X: 6,
  G: 7,
  P: 7,
  Y: 7,
  H: 8,
  Q: 8,
  Z: 8,
  I: 9,
  R: 9,
};

const vowelsList = ['A', 'E', 'I', 'O', 'U'];

const numbersDeepData: Record<number, NumberDetail> = {
  0: {
    essence: 'O Livre-Arbítrio e o Potencial Infinito.',
    light:
      'Capacidade de escolha total. Um período sem desafios cármicos pesados, onde é o criador da sua própria jornada.',
    shadow:
      'Pode trazer confusão por falta de direcionamento claro se não houver disciplina pessoal.',
  },
  1: {
    essence: 'O Pioneiro, a Liderança e a Individualidade.',
    light:
      'Independência, originalidade, coragem para iniciar, autoconfiança, inovação e capacidade de decisão.',
    shadow:
      'Autoritarismo, egoísmo, impaciência, agressividade, teimosia e dificuldade em ouvir os outros.',
    year: 'Ano de inícios, plantar sementes, agir com coragem e focar em si mesmo.',
  },
  2: {
    essence: 'O Diplomata, a Parceria e a Sensibilidade.',
    light:
      'Cooperação, diplomacia, empatia, paciência, intuição, atenção aos detalhes e capacidade de mediação.',
    shadow:
      'Submissão, hipersensibilidade, dependência emocional, passividade, medo da solidão e vitimismo.',
    year:
      'Ano de parcerias, paciência, gestação de projetos, focar em relacionamentos e diplomacia.',
  },
  3: {
    essence: 'O Comunicador, a Expressão e a Criatividade.',
    light:
      'Alegria, otimismo, talento artístico, sociabilidade, imaginação fértil e charme magnético.',
    shadow:
      'Dispersão, fofoca, superficialidade, exagero, dificuldade de foco e desperdício de energia.',
    year:
      'Ano de expansão social, criatividade, comunicação, colher pequenos frutos e cuidar da autoexpressão.',
  },
  4: {
    essence: 'O Construtor, a Estrutura e a Disciplina.',
    light:
      'Organização, praticidade, lealdade, trabalho duro, bases sólidas, honestidade e resiliência.',
    shadow:
      'Rigidez, teimosia, excesso de criticismo, limitação, apego à rotina e dificuldade com mudanças.',
    year:
      'Ano de trabalho duro, organização, poupar recursos, cuidar da saúde e construir bases sólidas.',
  },
  5: {
    essence: 'O Aventureiro, a Liberdade e a Mudança.',
    light:
      'Versatilidade, adaptabilidade, magnetismo, curiosidade, visão progressista e coragem para o novo.',
    shadow:
      'Irresponsabilidade, impulsividade, instabilidade, vícios, inquietação crônica e falta de compromisso.',
    year:
      'Ano de mudanças, viagens, quebra de rotina, imprevistos e necessidade de adaptação rápida.',
  },
  6: {
    essence: 'O Cuidador, o Amor e a Responsabilidade.',
    light:
      'Compaixão, harmonia familiar, senso de justiça, idealismo, proteção e talento diplomático profundo.',
    shadow:
      'Controle excessivo, ciúme, intromissão na vida alheia, perfeccionismo afetivo e tendência a se anular.',
    year:
      'Ano da família, amor, assumir responsabilidades afetivas, focar no lar e curar relacionamentos.',
  },
  7: {
    essence: 'O Sábio, a Espiritualidade e a Introspecção.',
    light:
      'Intelecto afiado, busca pela verdade, profundidade analítica, sabedoria, misticismo e especialização.',
    shadow:
      'Isolamento, cinismo, melancolia, frieza emocional, ceticismo excessivo e arrogância intelectual.',
    year:
      'Ano de introspecção, estudos profundos, busca espiritual, autoanálise e descanso mental. Não é o melhor para focar no material.',
  },
  8: {
    essence: 'O Executivo, o Poder e o Equilíbrio Material.',
    light:
      'Ambição justa, capacidade executiva, liderança financeira, eficiência, visão de negócios e autoridade.',
    shadow:
      'Ganância, tirania, materialismo excessivo, intolerância, abuso de poder e frieza implacável.',
    year:
      'Ano de colheita cármica e material, grande fluxo de dinheiro (para ganho ou perda), sucesso profissional, poder e ambição.',
  },
  9: {
    essence: 'O Humanitário, a Conclusão e a Sabedoria Universal.',
    light:
      'Generosidade absoluta, compaixão universal, altruísmo, intuição, perdão e capacidade de inspirar massas.',
    shadow:
      'Sacrifício inútil, desilusão, dramatização, possessividade, amargura e dificuldade em deixar o passado.',
    year:
      'Ano de finalizações, limpezas, deixar ir o que não serve mais. Ano de doar e de sabedoria. Não inicie nada longo.',
  },
  11: {
    essence: 'O Mensageiro, a Intuição e o Idealismo (Mestre).',
    light:
      'Inspiração divina, vidência, canalização de ideias vanguardistas, iluminação e grande magnetismo espiritual.',
    shadow:
      'Tensão nervosa extrema, fanatismo, distanciamento da realidade, complexo de superioridade e excesso de sensibilidade.',
    year:
      'Ano de grande intuição, revelações espirituais e testes de fé. Potencializa a intuição e as parcerias de alto nível.',
  },
  22: {
    essence: 'O Mestre Construtor, o Impacto Global (Mestre).',
    light:
      'Capacidade de manifestar grandes sonhos, construção em larga escala, genialidade prática e filantropia estrutural.',
    shadow:
      'Ambição desmedida, uso do poder para destruição, corrupção, frustração profunda se não realizar seus grandes projetos.',
    year:
      'Ano de construir algo duradouro e grandioso que beneficie a coletividade. Alta exigência de responsabilidade prática e ética.',
  },
  33: {
    essence: 'O Mestre dos Mestres, o Amor Incondicional (Mestre).',
    light:
      'Cura em todos os níveis, compaixão extrema, sacrifício pelo bem maior, elevação da consciência humana.',
    shadow:
      'Martírio, anulação total de si mesmo, sobrecarga emocional devastadora.',
    year:
      'Ano de sacrifícios amorosos, compaixão profunda e ensino universal.',
  },
};

const normalizeString = (str: string) =>
  str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toUpperCase()
    .replace(/[^A-Z]/g, '');

const reduceNumber = (num: number, allowMaster = true): number => {
  if (num === 0) return 0;
  if (allowMaster && (num === 11 || num === 22 || num === 33)) return num;
  if (num <= 9) return num;
  const sum = String(num)
    .split('')
    .reduce((acc, digit) => acc + parseInt(digit, 10), 0);
  return reduceNumber(sum, allowMaster);
};

const getCrossAnalysis = (alma: number, destino: number) => {
  const getGroup = (n: number) => {
    if ([1, 5, 7].includes(n)) return 'Mental/Ação';
    if ([2, 4, 8, 22].includes(n)) return 'Material/Estrutura';
    if ([3, 6, 9, 11, 33].includes(n)) return 'Emocional/Criativo';
    return 'Misto';
  };

  const groupAlma = getGroup(alma);
  const groupDestino = getGroup(destino);

  if (alma === destino) {
    return {
      title: 'Alinhamento Perfeito (Foco Intenso)',
      description: `A sua Alma e o seu Destino vibram no mesmo número (${alma}). O que deseja intimamente é exatamente o que o mundo exige de si. Isto gera uma força de manifestação incrível, mas exige cuidado para não cair nos excessos da "Sombra" deste número, pois não há contrapesos.`,
    };
  }

  if (groupAlma === groupDestino) {
    return {
      title: 'Fluxo Harmonioso',
      description: `A sua Alma (${alma}) e o seu Destino (${destino}) pertencem ao mesmo grupo de energia (${groupAlma}). As suas vontades interiores colaboram fluidamente com o seu propósito de vida. Há um conforto natural na sua jornada.`,
    };
  }

  return {
    title: 'Tensão Dinâmica e Complementaridade',
    description: `A sua Alma (${alma}) e o seu Destino (${destino}) puxam para lados diferentes. O que deseja no íntimo difere do que a vida exige na prática. Isto cria uma tensão inicial que, quando dominada, torna-a uma pessoa incrivelmente versátil.`,
  };
};

const generateSynthesis = (data: AnalysisData | null) => {
  if (!data) return '';
  const {
    motivacao: M,
    impressao: I,
    expressao: E,
    karmicLessons,
    lifePath,
    personalYear,
    hiddenTalent,
    psychicNumber,
  } = data;

  const mInfo = numbersDeepData[M] ?? numbersDeepData[reduceNumber(M, false)];
  const iInfo = numbersDeepData[I] ?? numbersDeepData[reduceNumber(I, false)];
  const eInfo = numbersDeepData[E] ?? numbersDeepData[reduceNumber(E, false)];

  const essenceM = mInfo?.essence.split(',')[0]?.toLowerCase() ?? 'uma força interna';
  const essenceE = eInfo?.essence.split(',')[0]?.toLowerCase() ?? 'um caminho de expressão';
  const shadowI = iInfo?.shadow.split(',')[0]?.toLowerCase() ?? 'um desequilíbrio interno';

  const p1 = `Através da análise profunda do seu nome, revela-se um perfil complexo. No seu núcleo íntimo, a sua Alma pulsa com a energia do número ${M}, operando como ${essenceM}. É isso que secretamente a alimenta. No entanto, a sua "máscara" social (${I}) filtra essa essência, fazendo com que as pessoas a leiam de forma diferente. É preciso cuidado para não cair na armadilha da ${shadowI} ao tentar defender-se do mundo.`;

  const p2 = `O seu Destino revelado pelo nome (número ${E}), exige que incorpore as qualidades de ${essenceE}. Porém, cruzando essa informação com o seu nascimento, vemos que o seu Caminho de Vida (A Missão Central) é regido pelo número ${lifePath ?? '[Insira a data de nascimento]'}. A verdadeira alquimia da sua vida consiste em usar as ferramentas do seu Destino (${E}) para caminhar na grande estrada da sua Missão (${lifePath ?? '?'}).`;

  const p3 =
    karmicLessons.length > 0
      ? `Áreas de vigilância: a ausência das vibrações ${karmicLessons.join(', ')} no seu nome indica lições cármicas. O universo vai constantemente colocá-la em situações onde será obrigada a desenvolver essas qualidades, muitas vezes refletidas nos seus 'Desafios' de nascimento. Superar isso é a chave do seu alívio.`
      : `Especialmente, o seu nome não apresenta lições cármicas pendentes (faltas de 1 a 9). O seu grande desafio nesta vida não é aprender uma energia nova do zero, mas sim dominar aquilo que a sua data de nascimento impõe como grandes Apogeus e Desafios cíclicos.`;

  const p4 = hiddenTalent
    ? `Descobrimos também um Talento Oculto (número ${hiddenTalent}). Esta é uma habilidade que não está aparente no seu Destino principal, mas que flui naturalmente de si, aguardando ser ativada com consciência.`
    : '';

  const p5 = psychicNumber
    ? `O seu Número Psíquico (${psychicNumber}), derivado do seu dia de nascimento, molda a forma como reage instintivamente ao mundo nos seus anos formativos.`
    : '';

  const p6 = personalYear
    ? `Por fim, o momento atual: Encontra-se agora sob a regência do Ano Pessoal ${personalYear}. Este é um momento crucial. Lembre-se: ${numbersDeepData[personalYear]?.year ?? ''}`
    : 'Adicione a sua data de nascimento para descobrir as energias exatas do seu ano atual.';

  return `${p1}\n\n${p2}\n\n${p3}\n\n${p4}\n\n${p5}\n\n${p6}`;
};

type NumberCardProps = {
  title: string;
  number: number | null | undefined;
  rawSum?: number;
  icon: LucideIcon;
  color: 'indigo' | 'emerald' | 'amber' | 'fuchsia' | 'cyan' | 'rose' | 'purple';
  isSmall?: boolean;
};

function NumberCard({
  title,
  number,
  rawSum,
  icon: Icon,
  color,
  isSmall = false,
}: NumberCardProps) {
  if (number === null || number === undefined) return null;
  const info = numbersDeepData[number] || numbersDeepData[reduceNumber(number, false)];
  if (!info) return null;

  const themeColors = {
    indigo: 'bg-indigo-50 border-indigo-200 text-indigo-700',
    emerald: 'bg-emerald-50 border-emerald-200 text-emerald-700',
    amber: 'bg-amber-50 border-amber-200 text-amber-700',
    fuchsia: 'bg-fuchsia-50 border-fuchsia-200 text-fuchsia-700',
    cyan: 'bg-cyan-50 border-cyan-200 text-cyan-700',
    rose: 'bg-rose-50 border-rose-200 text-rose-700',
    purple: 'bg-purple-50 border-purple-200 text-purple-700',
  } as const;

  const textColors = {
    indigo: 'text-indigo-600',
    emerald: 'text-emerald-600',
    amber: 'text-amber-600',
    fuchsia: 'text-fuchsia-600',
    cyan: 'text-cyan-600',
    rose: 'text-rose-600',
    purple: 'text-purple-600',
  } as const;

  return (
    <div className={`flex h-full flex-col rounded-2xl border p-6 shadow-sm ${themeColors[color]}`}>
      <div className="mb-4 flex items-center gap-3">
        <Icon size={isSmall ? 20 : 28} />
        <div>
          <h2 className={`${isSmall ? 'text-lg' : 'text-xl'} font-bold tracking-tight`}>{title}</h2>
          <p className="text-sm font-medium opacity-80">{info.essence}</p>
        </div>
      </div>

      <div className="mb-6 flex items-baseline gap-2 border-b border-black/10 pb-4">
        <span
          className={`${isSmall ? 'text-4xl' : 'text-6xl'} ${textColors[color]} drop-shadow-sm font-black`}
        >
          {number}
        </span>
        {rawSum ? <span className="font-mono text-sm opacity-60">(Soma: {rawSum})</span> : null}
      </div>

      {!isSmall ? (
        <div className="flex-grow space-y-4">
          <div>
            <h4 className="mb-1 flex items-center gap-2 text-sm font-bold uppercase tracking-wider">
              <Sparkles size={14} /> Luz (Potencial)
            </h4>
            <p className="text-sm font-medium leading-relaxed text-black/70">{info.light}</p>
          </div>
          <div>
            <h4 className="mb-1 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-red-900/60">
              <ShieldAlert size={14} /> Sombra (Desafios)
            </h4>
            <p className="text-sm font-medium leading-relaxed text-black/70">{info.shadow}</p>
          </div>
          {info.year && title === 'Ano Pessoal' ? (
            <div className="pt-2">
              <h4 className="mb-1 flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-blue-900/60">
                <Calendar size={14} /> Foco do Ano
              </h4>
              <p className="text-sm font-medium leading-relaxed text-black/70">{info.year}</p>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

export default function Page() {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [synthesisText, setSynthesisText] = useState('');

  const data = useMemo<AnalysisData | null>(() => {
    if (!fullName.trim()) return null;

    const normalizedName = normalizeString(fullName);
    if (normalizedName.length === 0) return null;

    let vowelsSum = 0;
    let consonantsSum = 0;
    let totalSum = 0;
    const letterFrequencies: Record<number, number> = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
      6: 0,
      7: 0,
      8: 0,
      9: 0,
    };
    const letterBreakdown: { char: string; value: number; isVowel: boolean }[] = [];

    let firstVowel: string | null = null;
    const firstLetter = normalizedName[0];
    const firstLetterValue = pythagoreanTable[firstLetter];

    for (const char of normalizedName) {
      const value = pythagoreanTable[char];
      if (value) {
        const isVowel = vowelsList.includes(char);
        letterBreakdown.push({ char, value, isVowel });
        letterFrequencies[value] += 1;
        totalSum += value;

        if (isVowel) {
          vowelsSum += value;
          if (!firstVowel) firstVowel = char;
        } else {
          consonantsSum += value;
        }
      }
    }

    const motivacao = reduceNumber(vowelsSum);
    const impressao = reduceNumber(consonantsSum);
    const expressao = reduceNumber(totalSum);
    const firstVowelValue = firstVowel ? pythagoreanTable[firstVowel] : null;

    let maxFreq = 0;
    let passionNumbers: number[] = [];
    Object.entries(letterFrequencies).forEach(([num, count]) => {
      if (count > maxFreq) {
        maxFreq = count;
        passionNumbers = [parseInt(num, 10)];
      } else if (count === maxFreq && count > 0) {
        passionNumbers.push(parseInt(num, 10));
      }
    });

    const karmicLessons = Object.entries(letterFrequencies)
      .filter(([, count]) => count === 0)
      .map(([num]) => parseInt(num, 10));

    const subconsciousResponse = 9 - karmicLessons.length;
    const crossAnalysis = getCrossAnalysis(motivacao, expressao);

    let lifePath: number | null = null;
    let personalYear: number | null = null;
    let pinnacles: Pinnacles | null = null;
    let challenges: Challenges | null = null;
    let psychicNumber: number | null = null;
    let hiddenTalent: number | null = null;

    if (dob) {
      const [yStr, mStr, dStr] = dob.split('-');
      if (yStr && mStr && dStr && yStr.length === 4) {
        const d = parseInt(dStr, 10);
        const m = parseInt(mStr, 10);
        const y = parseInt(yStr, 10);

        const redD = reduceNumber(d);
        const redM = reduceNumber(m);
        const redY = reduceNumber(y);

        psychicNumber = reduceNumber(d, false);
        lifePath = reduceNumber(redD + redM + redY);

        const currentYear = new Date().getFullYear();
        personalYear = reduceNumber(redD + redM + reduceNumber(currentYear));

        const p1 = reduceNumber(redM + redD);
        const p2 = reduceNumber(redD + redY);
        pinnacles = {
          p1,
          p2,
          p3: reduceNumber(p1 + p2),
          p4: reduceNumber(redM + redY),
        };

        const c1 = Math.abs(redM - redD);
        const c2 = Math.abs(redD - redY);
        challenges = {
          c1,
          c2,
          c3: Math.abs(c1 - c2),
          c4: Math.abs(redM - redY),
        };

        if (expressao !== lifePath) {
          hiddenTalent = reduceNumber(expressao + lifePath);
        }
      }
    }

    return {
      motivacao,
      impressao,
      expressao,
      firstLetter,
      firstLetterValue,
      firstVowel,
      firstVowelValue,
      passionNumbers,
      karmicLessons,
      subconsciousResponse,
      crossAnalysis,
      letterBreakdown,
      lifePath,
      personalYear,
      pinnacles,
      challenges,
      psychicNumber,
      hiddenTalent,
      rawSums: { vowels: vowelsSum, consonants: consonantsSum, total: totalSum },
    };
  }, [fullName, dob]);

  useEffect(() => {
    if (data) {
      setIsGenerating(true);
      const timer = setTimeout(() => {
        setSynthesisText(generateSynthesis(data));
        setIsGenerating(false);
      }, 1500);
      return () => clearTimeout(timer);
    }
    setSynthesisText('');
  }, [data]);

  return (
    <div className="min-h-screen bg-neutral-100 p-4 font-sans text-slate-800 selection:bg-indigo-200 md:p-8">
      <div className="mx-auto max-w-5xl space-y-10">
        <div className="space-y-4 pb-4 pt-8 text-center">
          <div className="mb-2 inline-flex items-center justify-center rounded-full bg-indigo-600 p-4 text-white shadow-xl shadow-indigo-200">
            <Compass size={40} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-black tracking-tight text-slate-900 md:text-5xl">
            Numerologia Completa (Mapa Natal)
          </h1>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Integração profunda entre o seu Nome (Destino e Ferramentas) e Data de Nascimento
            (Missão e Ciclos).
          </p>
        </div>

        <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-xl shadow-slate-200/50">
          <div className="absolute left-0 top-0 h-full w-2 bg-indigo-600" />

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label
                htmlFor="nameInput"
                className="mb-3 block text-sm font-bold uppercase tracking-wider text-slate-700"
              >
                Nome de Batismo Completo
              </label>
              <input
                id="nameInput"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Ex: Maria da Silva"
                className="w-full rounded-xl border-2 border-slate-200 px-6 py-4 text-xl font-medium text-slate-900 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
              />
            </div>
            <div>
              <label
                htmlFor="dobInput"
                className="mb-3 block text-sm font-bold uppercase tracking-wider text-slate-700"
              >
                Data de Nascimento (Opcional, mas recomendado)
              </label>
              <input
                id="dobInput"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border-2 border-slate-200 px-6 py-4 text-xl font-medium text-slate-900 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/20"
              />
            </div>
          </div>
        </div>

        {data ? (
          <div className="animate-in slide-in-from-bottom-8 fade-in space-y-10 duration-700">
            <div>
              <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-slate-800">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm text-white">
                  1
                </span>
                Análise do Nome (As Ferramentas)
              </h3>
              <div className="mb-6 grid items-stretch gap-6 md:grid-cols-3">
                <NumberCard
                  title="Alma (Motivação)"
                  number={data.motivacao}
                  rawSum={data.rawSums.vowels}
                  icon={Heart}
                  color="indigo"
                />
                <NumberCard
                  title="Personalidade (Impressão)"
                  number={data.impressao}
                  rawSum={data.rawSums.consonants}
                  icon={User}
                  color="emerald"
                />
                <NumberCard
                  title="Destino (Expressão)"
                  number={data.expressao}
                  rawSum={data.rawSums.total}
                  icon={Sparkles}
                  color="amber"
                />
              </div>

              <div className="relative overflow-hidden rounded-3xl bg-slate-900 p-8 text-white shadow-xl">
                <div className="absolute -right-10 -top-10 opacity-10">
                  <RefreshCw size={200} />
                </div>
                <h3 className="mb-2 flex items-center gap-3 text-xl font-bold text-indigo-300">
                  <Zap size={24} /> Conflito ou Fluxo? (Alma x Destino)
                </h3>
                <h4 className="mb-4 text-2xl font-black text-white">{data.crossAnalysis.title}</h4>
                <p className="relative z-10 max-w-4xl text-lg leading-relaxed text-slate-300">
                  {data.crossAnalysis.description}
                </p>
              </div>
            </div>

            {data.lifePath ? (
              <div>
                <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-slate-800">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm text-white">
                    2
                  </span>
                  Análise do Tempo (Caminho e Previsões)
                </h3>

                <div className="mb-6 grid items-stretch gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-fuchsia-200 bg-fuchsia-50 p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-3 text-fuchsia-700">
                      <Target size={28} />
                      <div>
                        <h2 className="text-xl font-bold tracking-tight">
                          Caminho de Vida (A Missão)
                        </h2>
                        <p className="text-sm font-medium opacity-80">
                          A grande estrada que deve percorrer
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-6xl font-black text-fuchsia-600 drop-shadow-sm">
                        {data.lifePath}
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-black/70">
                      {numbersDeepData[data.lifePath]?.light} Diferente do &apos;Destino&apos; (que
                      mostra os seus talentos do nome), o &apos;Caminho de Vida&apos; revela o que a
                      vida espera de si. É o seu propósito principal neste plano.
                    </p>
                  </div>

                  <div className="rounded-2xl border border-cyan-200 bg-cyan-50 p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-3 text-cyan-700">
                      <Calendar size={28} />
                      <div>
                        <h2 className="text-xl font-bold tracking-tight">
                          Ano Pessoal ({new Date().getFullYear()})
                        </h2>
                        <p className="text-sm font-medium opacity-80">
                          A sua energia regente neste exato ano
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-6xl font-black text-cyan-600 drop-shadow-sm">
                        {data.personalYear}
                      </span>
                    </div>
                    <div className="rounded-xl bg-white/60 p-4">
                      <p className="mb-1 text-sm font-bold text-cyan-800">Foco e Tendência:</p>
                      <p className="text-sm font-medium text-cyan-900">
                        {data.personalYear
                          ? numbersDeepData[data.personalYear]?.year
                          : 'Data de nascimento necessária'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mb-6 grid items-stretch gap-6 md:grid-cols-2">
                  <div className="rounded-2xl border border-purple-200 bg-purple-50 p-6 shadow-sm">
                    <div className="mb-4 flex items-center gap-3 text-purple-700">
                      <Sun size={28} />
                      <div>
                        <h2 className="text-xl font-bold tracking-tight">Número Psíquico</h2>
                        <p className="text-sm font-medium opacity-80">
                          Como reage instintivamente (Dia do Nascimento)
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 flex items-baseline gap-2">
                      <span className="text-6xl font-black text-purple-600 drop-shadow-sm">
                        {data.psychicNumber}
                      </span>
                    </div>
                    <p className="text-sm font-medium leading-relaxed text-black/70">
                      {data.psychicNumber ? numbersDeepData[data.psychicNumber]?.light : ''} Este
                      número governa a sua forma de pensar e agir na juventude, e continua a
                      influenciar as suas reações mais básicas.
                    </p>
                  </div>

                  {data.hiddenTalent ? (
                    <div className="rounded-2xl border border-rose-200 bg-rose-50 p-6 shadow-sm">
                      <div className="mb-4 flex items-center gap-3 text-rose-700">
                        <Diamond size={28} />
                        <div>
                          <h2 className="text-xl font-bold tracking-tight">Talento Oculto</h2>
                          <p className="text-sm font-medium opacity-80">
                            Habilidade adormecida (Destino + Missão)
                          </p>
                        </div>
                      </div>
                      <div className="mb-4 flex items-baseline gap-2">
                        <span className="text-6xl font-black text-rose-600 drop-shadow-sm">
                          {data.hiddenTalent}
                        </span>
                      </div>
                      <p className="text-sm font-medium leading-relaxed text-black/70">
                        {numbersDeepData[data.hiddenTalent]?.light} Uma competência especial que
                        surge quando alinha a sua Missão com as suas ferramentas de Destino.
                      </p>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 p-6 text-center shadow-sm">
                      <Info size={32} className="mb-2 text-slate-400" />
                      <p className="font-medium text-slate-600">
                        O seu Destino e Missão partilham a mesma vibração. O seu foco é direcionado
                        e não existem talentos &quot;ocultos&quot; resultantes desta combinação
                        específica.
                      </p>
                    </div>
                  )}
                </div>

                <div className="grid gap-6 md:grid-cols-2">
                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-amber-600">
                      <Mountain size={20} /> Os 4 Apogeus (Realizações)
                    </h4>
                    <p className="mb-6 text-sm text-slate-500">
                      As 4 fases de pico de produtividade e conquista da sua vida. As energias que
                      a empurram para o alto.
                    </p>
                    <div className="space-y-3">
                      {data.pinnacles
                        ? Object.entries(data.pinnacles).map(([key, num], idx) => (
                            <div
                              key={key}
                              className="flex items-center justify-between rounded-xl border border-amber-100 bg-amber-50 p-3"
                            >
                              <span className="text-sm font-bold text-amber-800">
                                Apogeu {idx + 1}
                              </span>
                              <span className="text-2xl font-black text-amber-600">{num}</span>
                              <span className="w-1/2 text-right text-xs text-amber-700/70">
                                Foco: {numbersDeepData[num]?.essence.split(',')[0]}
                              </span>
                            </div>
                          ))
                        : null}
                    </div>
                  </div>

                  <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                    <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-700">
                      <TrendingUp size={20} className="rotate-180 transform" /> Os 4 Desafios
                      Cíclicos
                    </h4>
                    <p className="mb-6 text-sm text-slate-500">
                      Os obstáculos internos ou externos que deve enfrentar e transmutar durante os
                      seus ciclos de vida.
                    </p>
                    <div className="space-y-3">
                      {data.challenges
                        ? Object.entries(data.challenges).map(([key, num], idx) => (
                            <div
                              key={key}
                              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-3"
                            >
                              <span className="text-sm font-bold text-slate-600">
                                Desafio {idx + 1}
                              </span>
                              <span className="text-2xl font-black text-slate-800">{num}</span>
                              <span className="w-1/2 text-right text-xs text-slate-500">
                                {num === 0
                                  ? 'Livre Arbítrio / Proteção'
                                  : `Lidar com a Sombra do ${num}`}
                              </span>
                            </div>
                          ))
                        : null}
                    </div>
                  </div>
                </div>
              </div>
            ) : null}

            <div>
              <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-slate-800">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-800 text-sm text-white">
                  3
                </span>
                Mecânicas Ocultas do Nome
              </h3>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                  <div>
                    <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-rose-600">
                      <Flame size={20} /> Paixão Oculta
                    </h4>
                    <p className="mb-4 text-sm text-slate-500">
                      Números mais repetidos nas letras. Os seus talentos instintivos mais fortes.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {data.passionNumbers.map((num) => (
                        <div
                          key={num}
                          className="flex w-full items-center gap-4 rounded-xl border border-rose-100 bg-rose-50 p-3"
                        >
                          <span className="w-8 text-center text-2xl font-black text-rose-600">
                            {num}
                          </span>
                          <span className="text-sm font-medium text-slate-700">
                            {numbersDeepData[num].essence}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <p className="mb-1 text-xs font-bold uppercase text-slate-400">
                        Pedra Fundamental
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-slate-800">{data.firstLetter}</span>
                        <span className="text-sm font-medium text-slate-600">
                          (Valor {data.firstLetterValue})
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        Como inicia projetos e reage a inícios.
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-100 bg-slate-50 p-4">
                      <p className="mb-1 text-xs font-bold uppercase text-slate-400">
                        Primeira Vogal
                      </p>
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-black text-indigo-600">
                          {data.firstVowel || '-'}
                        </span>
                        <span className="text-sm font-medium text-slate-600">
                          ({data.firstVowelValue ? `Valor ${data.firstVowelValue}` : 'Ausente'})
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-500">
                        O seu reflexo emocional mais rápido e íntimo.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-8 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
                  <div>
                    <h4 className="mb-4 flex items-center gap-2 text-lg font-bold text-violet-600">
                      <BookOpen size={20} /> Lições Cármicas
                    </h4>
                    <p className="mb-4 text-sm text-slate-500">
                      Energias faltantes nas letras. As habilidades que a vida a vai forçar a
                      aprender.
                    </p>

                    {data.karmicLessons.length > 0 ? (
                      <div className="space-y-2">
                        {data.karmicLessons.map((num) => (
                          <div
                            key={`karmic-${num}`}
                            className="flex items-center gap-3 rounded-lg bg-violet-50 p-2"
                          >
                            <span className="flex h-8 w-8 items-center justify-center rounded bg-white font-bold text-violet-600 shadow-sm">
                              {num}
                            </span>
                            <span className="text-sm font-medium text-violet-900">
                              Aprender: {numbersDeepData[num].essence.split(',')[0]}
                            </span>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="rounded-xl border border-emerald-100 bg-emerald-50 p-4 text-center text-sm font-medium text-emerald-700">
                        Nenhuma lição cármica pendente no nome!
                      </div>
                    )}
                  </div>

                  <div>
                    <h4 className="mb-2 flex items-center gap-2 text-lg font-bold text-sky-600">
                      <Fingerprint size={20} /> Resposta Subconsciente
                    </h4>
                    <div className="mt-4 flex items-center gap-4">
                      <span className="text-4xl font-black text-sky-600">
                        {data.subconsciousResponse}
                      </span>
                      <p className="text-sm font-medium leading-relaxed text-slate-600">
                        Quando sob forte stresse ou em emergências, ativa instintivamente as
                        características de Luz do número {data.subconsciousResponse}.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-6 flex items-center gap-3 text-2xl font-bold text-slate-800">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm text-white shadow-md shadow-indigo-200">
                  <FileText size={16} />
                </span>
                Laudo Final e Síntese Geral
              </h3>

              <div className="relative rounded-3xl border border-slate-100 bg-white p-8 shadow-xl md:p-10">
                {isGenerating ? (
                  <div className="flex flex-col items-center justify-center space-y-4 py-12">
                    <RefreshCw className="animate-spin text-indigo-600" size={40} />
                    <p className="animate-pulse font-medium text-slate-500">
                      A Inteligência Artificial está a unir os dados do seu Destino e Missão...
                    </p>
                  </div>
                ) : (
                  <div className="prose prose-lg max-w-none text-slate-700 prose-slate">
                    <p className="whitespace-pre-line leading-loose">{synthesisText}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}
