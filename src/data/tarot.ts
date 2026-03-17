export interface TarotCard {
  id: number;
  name: string;
  nameKo: string;
  keywords: string[];
  affirmation: string;
  upright: string;
  reversed: string;
  symbol: string;
}

export const majorArcana: TarotCard[] = [
  {
    id: 0,
    name: "The Fool",
    nameKo: "광대",
    keywords: ["새로운 시작", "모험", "순수"],
    affirmation: "나는 두려움 없이 새로운 여정을 시작합니다.",
    upright: "새로운 시작과 무한한 가능성이 당신 앞에 펼쳐져 있어요. 지금은 직감을 믿고 첫 발을 내딛을 때입니다.",
    reversed: "무모한 결정을 내리기 전에 한 번 더 생각해 보세요. 준비 없는 도약은 후회를 남길 수 있습니다.",
    symbol: "🌟",
  },
  {
    id: 1,
    name: "The Magician",
    nameKo: "마법사",
    keywords: ["창조", "의지력", "집중"],
    affirmation: "나는 원하는 것을 만들어낼 힘을 가지고 있습니다.",
    upright: "당신에게는 필요한 모든 도구가 이미 갖춰져 있어요. 의지와 집중력으로 원하는 현실을 만들어 보세요.",
    reversed: "재능이 분산되고 있지는 않나요? 에너지를 한 곳에 집중해야 할 때입니다.",
    symbol: "✨",
  },
  {
    id: 2,
    name: "The High Priestess",
    nameKo: "여사제",
    keywords: ["직관", "내면의 지혜", "신비"],
    affirmation: "나는 내 안의 목소리에 귀 기울입니다.",
    upright: "지금은 행동보다 관조의 시간이에요. 내면의 목소리에 귀 기울이면 답이 보일 거예요.",
    reversed: "직관을 무시하고 있진 않나요? 머리가 아닌 마음이 이끄는 방향을 살펴보세요.",
    symbol: "🌙",
  },
  {
    id: 3,
    name: "The Empress",
    nameKo: "여황제",
    keywords: ["풍요", "아름다움", "양육"],
    affirmation: "나는 풍요로움을 받아들일 자격이 있습니다.",
    upright: "풍요와 아름다움이 당신에게 흘러오고 있어요. 자신을 돌보고 사랑하는 일에 시간을 투자해 보세요.",
    reversed: "자기 돌봄을 소홀히 하고 있진 않나요? 당신 자신에게도 넉넉한 사랑을 주세요.",
    symbol: "🌺",
  },
  {
    id: 4,
    name: "The Emperor",
    nameKo: "황제",
    keywords: ["안정", "권위", "구조"],
    affirmation: "나는 내 삶의 주인이며 흔들리지 않습니다.",
    upright: "체계적인 접근이 필요한 시기예요. 계획을 세우고 차분하게 실행해 나가면 원하는 결과를 얻을 수 있습니다.",
    reversed: "지나친 통제가 오히려 관계를 경직시키고 있을 수 있어요. 유연함을 가져보세요.",
    symbol: "👑",
  },
  {
    id: 5,
    name: "The Hierophant",
    nameKo: "교황",
    keywords: ["전통", "멘토", "배움"],
    affirmation: "나는 지혜로운 가르침에 마음을 엽니다.",
    upright: "경험 많은 누군가의 조언이 도움이 될 때예요. 전통적인 방법 속에 답이 있을 수 있습니다.",
    reversed: "기존의 틀에서 벗어나 자신만의 길을 걸어볼 용기가 필요해요.",
    symbol: "📿",
  },
  {
    id: 6,
    name: "The Lovers",
    nameKo: "연인",
    keywords: ["사랑", "선택", "조화"],
    affirmation: "나는 진심으로 원하는 것을 선택합니다.",
    upright: "중요한 선택의 순간이 다가오고 있어요. 마음이 이끄는 방향을 따르되, 가치관에 부합하는 결정을 내리세요.",
    reversed: "내면의 갈등이 결정을 어렵게 만들고 있나요? 진정으로 원하는 것이 무엇인지 먼저 알아보세요.",
    symbol: "💕",
  },
  {
    id: 7,
    name: "The Chariot",
    nameKo: "전차",
    keywords: ["승리", "의지", "전진"],
    affirmation: "나는 어떤 장애물도 극복할 수 있습니다.",
    upright: "강한 의지와 결단력으로 앞으로 나아가세요. 지금의 추진력이라면 목표를 달성할 수 있습니다.",
    reversed: "무리하게 밀어붙이고 있진 않나요? 때로는 방향을 점검하는 것도 전진의 일부입니다.",
    symbol: "⚡",
  },
  {
    id: 8,
    name: "Strength",
    nameKo: "힘",
    keywords: ["용기", "인내", "내면의 힘"],
    affirmation: "나는 부드러운 강함으로 모든 것을 이겨냅니다.",
    upright: "진정한 힘은 부드러움 속에 있어요. 인내심과 용기로 상황을 다스려 보세요.",
    reversed: "자신감이 흔들리고 있나요? 당신 안에는 생각보다 큰 힘이 있다는 걸 기억하세요.",
    symbol: "🦁",
  },
  {
    id: 9,
    name: "The Hermit",
    nameKo: "은둔자",
    keywords: ["성찰", "고독", "탐구"],
    affirmation: "고요한 시간 속에서 나는 나를 발견합니다.",
    upright: "혼자만의 시간이 필요한 때예요. 내면을 들여다보면 그동안 보지 못했던 통찰을 얻게 될 거예요.",
    reversed: "지나친 고립은 외로움으로 이어질 수 있어요. 신뢰할 수 있는 누군가에게 마음을 열어보세요.",
    symbol: "🏮",
  },
  {
    id: 10,
    name: "Wheel of Fortune",
    nameKo: "운명의 수레바퀴",
    keywords: ["변화", "행운", "순환"],
    affirmation: "변화는 더 나은 나를 위한 선물입니다.",
    upright: "운명의 바퀴가 돌아가고 있어요. 좋은 변화가 다가오고 있으니 흐름에 몸을 맡겨보세요.",
    reversed: "예상치 못한 변화에 당황하고 있나요? 이 또한 지나갈 거예요. 유연하게 대처해 보세요.",
    symbol: "🎡",
  },
  {
    id: 11,
    name: "Justice",
    nameKo: "정의",
    keywords: ["공정", "균형", "진실"],
    affirmation: "나는 진실되고 공정한 선택을 합니다.",
    upright: "공정한 결과가 찾아올 때예요. 정직하고 균형 잡힌 시선으로 상황을 바라보세요.",
    reversed: "불공정하다고 느끼는 상황이 있나요? 감정을 잠시 내려놓고 객관적으로 살펴보세요.",
    symbol: "⚖️",
  },
  {
    id: 12,
    name: "The Hanged Man",
    nameKo: "매달린 사람",
    keywords: ["관점 전환", "인내", "희생"],
    affirmation: "멈춤 속에서 새로운 시야가 열립니다.",
    upright: "잠시 멈추고 다른 관점에서 바라볼 때예요. 기다림 속에서 새로운 깨달음이 찾아올 거예요.",
    reversed: "불필요한 희생을 하고 있진 않나요? 놓아줄 것은 놓아주세요.",
    symbol: "🔮",
  },
  {
    id: 13,
    name: "Death",
    nameKo: "죽음",
    keywords: ["변환", "끝과 시작", "재탄생"],
    affirmation: "끝은 새로운 시작의 문입니다.",
    upright: "하나의 챕터가 끝나고 새로운 이야기가 시작돼요. 과거를 내려놓으면 더 나은 미래가 열립니다.",
    reversed: "변화를 두려워하며 과거에 매달리고 있나요? 흘러가도록 허락해 주세요.",
    symbol: "🦋",
  },
  {
    id: 14,
    name: "Temperance",
    nameKo: "절제",
    keywords: ["균형", "조화", "인내"],
    affirmation: "나는 균형 속에서 평화를 찾습니다.",
    upright: "균형과 조화가 필요한 시기예요. 극단을 피하고 중용의 길을 걸어보세요.",
    reversed: "어딘가 균형이 무너지고 있진 않나요? 과한 부분을 줄이고 부족한 부분을 채워보세요.",
    symbol: "🌊",
  },
  {
    id: 15,
    name: "The Devil",
    nameKo: "악마",
    keywords: ["유혹", "집착", "속박"],
    affirmation: "나는 나를 가두는 것들로부터 자유로워집니다.",
    upright: "무언가에 지나치게 집착하고 있진 않나요? 당신을 속박하는 것이 무엇인지 직시해 보세요.",
    reversed: "스스로를 가두던 사슬에서 벗어날 준비가 되었어요. 자유를 향해 한 발 내딛어 보세요.",
    symbol: "⛓️",
  },
  {
    id: 16,
    name: "The Tower",
    nameKo: "탑",
    keywords: ["갑작스러운 변화", "해방", "깨달음"],
    affirmation: "무너진 자리에서 더 단단하게 다시 일어섭니다.",
    upright: "예상치 못한 변화가 찾아올 수 있어요. 하지만 이 변화는 더 진실된 삶을 위한 해방이 될 거예요.",
    reversed: "붕괴를 두려워하며 불안정한 구조를 붙잡고 있나요? 자연스러운 변화를 받아들여 보세요.",
    symbol: "🗼",
  },
  {
    id: 17,
    name: "The Star",
    nameKo: "별",
    keywords: ["희망", "영감", "치유"],
    affirmation: "어둠 속에서도 나의 빛은 사라지지 않습니다.",
    upright: "희망의 빛이 비치고 있어요. 지금까지의 노력이 결실을 맺을 때가 다가오고 있습니다.",
    reversed: "희망을 잃었다고 느끼나요? 작은 것에서부터 다시 빛을 찾아보세요.",
    symbol: "⭐",
  },
  {
    id: 18,
    name: "The Moon",
    nameKo: "달",
    keywords: ["무의식", "불안", "환상"],
    affirmation: "불확실함 속에서도 나는 내 길을 찾습니다.",
    upright: "불안과 혼란이 느껴질 수 있지만, 이는 무의식이 보내는 메시지예요. 직감을 따라가 보세요.",
    reversed: "두려움이 실제보다 크게 느껴지고 있어요. 안개가 걷히면 선명한 길이 보일 거예요.",
    symbol: "🌕",
  },
  {
    id: 19,
    name: "The Sun",
    nameKo: "태양",
    keywords: ["기쁨", "성공", "활력"],
    affirmation: "나는 밝은 에너지로 가득 차 있습니다.",
    upright: "밝고 따뜻한 에너지가 당신을 감싸고 있어요. 성공과 기쁨이 당신의 것입니다.",
    reversed: "기쁨을 충분히 누리지 못하고 있나요? 잠시 멈추고 지금의 행복을 만끽해 보세요.",
    symbol: "☀️",
  },
  {
    id: 20,
    name: "Judgement",
    nameKo: "심판",
    keywords: ["각성", "부활", "자기평가"],
    affirmation: "나는 과거의 나를 용서하고 새롭게 시작합니다.",
    upright: "자기 성찰의 시간이에요. 과거를 돌아보고 새로운 결심을 할 때입니다.",
    reversed: "자기 비판에 갇혀 있진 않나요? 자신을 용서하고 앞으로 나아가세요.",
    symbol: "🔔",
  },
  {
    id: 21,
    name: "The World",
    nameKo: "세계",
    keywords: ["완성", "성취", "통합"],
    affirmation: "나는 완전하고, 충분하며, 모든 것이 조화롭습니다.",
    upright: "하나의 큰 순환이 완성되었어요. 성취의 기쁨을 누리고 다음 여정을 준비해 보세요.",
    reversed: "마무리 짓지 못한 일이 있나요? 완성을 향해 마지막 한 걸음을 내딛어 보세요.",
    symbol: "🌍",
  },
];

export function drawCards(count: number): (TarotCard & { isReversed: boolean })[] {
  const shuffled = [...majorArcana].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((card) => ({
    ...card,
    isReversed: Math.random() > 0.6,
  }));
}

export function drawDailyCard(): TarotCard & { isReversed: boolean } {
  // Use date as seed for consistent daily card
  const today = new Date();
  const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
  const index = seed % majorArcana.length;
  return {
    ...majorArcana[index],
    isReversed: seed % 3 === 0,
  };
}

export type DrawnCard = TarotCard & { isReversed: boolean };

export function generateSynthesisReading(
  cards: DrawnCard[],
  positions: string[]
): string {
  const [past, present, future] = cards;
  const pastDir = past.isReversed ? "역방향" : "정방향";
  const presentDir = present.isReversed ? "역방향" : "정방향";
  const futureDir = future.isReversed ? "역방향" : "정방향";

  const pastMsg = past.isReversed ? past.reversed : past.upright;
  const presentMsg = present.isReversed ? present.reversed : present.upright;
  const futureMsg = future.isReversed ? future.reversed : future.upright;

  // Build a rich synthesis reading
  const synthesis = `🔮 세 장의 카드가 당신에게 들려주는 이야기

━━━ ${positions[0]} ━━━
${past.symbol} ${past.nameKo} (${pastDir})
${pastMsg}

━━━ ${positions[1]} ━━━
${present.symbol} ${present.nameKo} (${presentDir})
${presentMsg}

━━━ ${positions[2]} ━━━
${future.symbol} ${future.nameKo} (${futureDir})
${futureMsg}

━━━ 종합 리딩 ━━━
${getSynthesisMessage(cards, positions)}`;

  return synthesis;
}

function getSynthesisMessage(cards: DrawnCard[], positions: string[]): string {
  const [past, present, future] = cards;
  const allKeywords = cards.flatMap((c) => c.keywords);
  const uniqueKeywords = [...new Set(allKeywords)];

  const positiveCount = cards.filter((c) => !c.isReversed).length;

  let tone: string;
  if (positiveCount === 3) {
    tone =
      "세 장의 카드 모두 밝은 에너지를 띠고 있어요. 지금 당신은 좋은 흐름 위에 서 있습니다.";
  } else if (positiveCount === 0) {
    tone =
      "세 장의 카드 모두 내면을 들여다보라는 메시지를 보내고 있어요. 지금은 성찰과 재정비의 시간입니다.";
  } else if (positiveCount >= 2) {
    tone =
      "전반적으로 긍정적인 흐름이지만, 한 곳에서 주의가 필요해요. 균형을 잘 잡아나간다면 좋은 결과가 기다리고 있습니다.";
  } else {
    tone =
      "도전적인 시기를 지나고 있지만, 하나의 카드가 희망의 빛을 비추고 있어요. 그 빛을 놓치지 마세요.";
  }

  const pastToPresent = past.isReversed
    ? `${positions[0]}에서 ${past.nameKo}(역방향)가 나타났다는 것은 과거에 해결되지 못한 ${past.keywords[0]}의 에너지가 남아있음을 의미해요.`
    : `${positions[0]}의 ${past.nameKo}는 당신이 ${past.keywords[0]}의 경험을 바탕으로 성장해 왔음을 보여줍니다.`;

  const presentFlow = present.isReversed
    ? `지금 ${present.nameKo}(역방향)의 에너지 속에서 ${present.keywords[0]}에 대한 재고가 필요한 시점이에요.`
    : `현재 ${present.nameKo}의 에너지가 함께하고 있어, ${present.keywords[0]}의 힘이 당신을 이끌고 있어요.`;

  const futureOutlook = future.isReversed
    ? `앞으로 ${future.nameKo}(역방향)가 가리키는 방향을 의식한다면, ${future.keywords[0]}의 과제를 슬기롭게 넘길 수 있을 거예요.`
    : `미래에는 ${future.nameKo}가 약속하는 ${future.keywords[0]}의 에너지가 펼쳐질 거예요. 기대해도 좋습니다.`;

  const advice = `오늘의 핵심 키워드는 「${uniqueKeywords.slice(0, 3).join(" · ")}」입니다. 이 세 가지를 마음에 품고 하루를 보내보세요.`;

  return `${tone}

${pastToPresent} ${presentFlow} ${futureOutlook}

💫 ${advice}

"${cards[Math.floor(Math.random() * 3)].affirmation}"`;
}

export const spreadTypes = [
  {
    id: "work",
    name: "Work & Life",
    nameKo: "일과 삶",
    description: "이직, 프로젝트 전망, 직장 내 대인관계",
    icon: "💼",
    cardCount: 3,
    positions: ["현재 상황", "도전 과제", "결과와 조언"],
  },
  {
    id: "love",
    name: "Love & Relation",
    nameKo: "사랑과 관계",
    description: "상대방의 속마음, 관계의 흐름, 건강한 거리두기",
    icon: "💜",
    cardCount: 3,
    positions: ["나의 마음", "상대의 마음", "관계의 방향"],
  },
  {
    id: "wealth",
    name: "Wealth",
    nameKo: "재물운",
    description: "월간 금전 흐름 및 투자 운세",
    icon: "💰",
    cardCount: 3,
    positions: ["금전 흐름", "주의할 점", "기회"],
  },
] as const;
