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
  const dir = (c: DrawnCard) => (c.isReversed ? "역방향" : "정방향");
  const msg = (c: DrawnCard) => (c.isReversed ? c.reversed : c.upright);

  const positiveCount = cards.filter((c) => !c.isReversed).length;
  const allKeywords = cards.flatMap((c) => c.keywords);
  const uniqueKeywords = [...new Set(allKeywords)];

  // ── Overall tone ──
  let overallTone: string;
  if (positiveCount === 3) {
    overallTone =
      "세 장의 카드가 모두 정방향으로 나왔습니다. 지금 당신의 에너지 흐름은 매우 긍정적이에요. 자신감을 갖고 앞으로 나아가도 좋을 시기입니다. 우주가 당신의 편에 서 있다는 메시지를 보내고 있어요.";
  } else if (positiveCount === 0) {
    overallTone =
      "세 장의 카드가 모두 역방향으로 펼쳐졌습니다. 이것은 나쁜 징조라기보다, 지금이 깊은 내면 성찰의 시간이라는 의미예요. 외부의 일들에 에너지를 쏟기보다 자신의 내면을 들여다보고, 정리해야 할 감정이나 관계가 없는지 돌아볼 때입니다.";
  } else if (positiveCount >= 2) {
    overallTone =
      "전반적으로 밝은 흐름 속에 한 장의 역방향 카드가 섞여 있습니다. 큰 방향은 좋지만, 균형이 필요한 지점이 하나 있다는 신호예요. 작은 부분을 세심하게 살핀다면, 더 완전한 결과를 만들어낼 수 있습니다.";
  } else {
    overallTone =
      "도전적인 에너지가 강하게 느껴지는 배치입니다. 하지만 한 장의 정방향 카드가 분명한 희망의 빛을 보여주고 있어요. 지금 어려움을 느끼고 있더라도, 이 카드가 가리키는 방향에 집중하면 돌파구를 찾을 수 있을 거예요.";
  }

  // ── Per-card deep readings ──
  const pastReading = past.isReversed
    ? `${positions[0]}의 자리에 ${past.nameKo}가 역방향으로 놓였습니다. 이는 과거에 ${past.keywords[0]}과(와) 관련된 경험이 아직 완전히 해소되지 않았음을 시사해요. 당시 충분히 표현하지 못했던 감정이나, 마무리 짓지 못한 상황이 지금의 당신에게도 미묘한 영향을 미치고 있을 수 있어요. ${msg(past)} 과거의 그 경험에서 어떤 교훈을 얻었는지 한 번 더 돌아보는 것이 중요합니다.`
    : `${positions[0]}의 자리에 ${past.nameKo}가 정방향으로 당당히 서 있습니다. 당신은 과거에 ${past.keywords[0]}의 경험을 통해 단단한 내면의 토대를 쌓아왔어요. 그때의 선택과 노력이 지금의 당신을 여기까지 이끌어 주었습니다. ${msg(past)} 이 과거의 에너지는 지금도 당신의 자산으로 남아 있어요.`;

  const presentReading = present.isReversed
    ? `${positions[1]}의 자리에서 ${present.nameKo}가 역방향으로 나타났습니다. 현재 ${present.keywords[0]}에 관한 부분에서 막힘이나 혼란을 느끼고 있을 수 있어요. ${msg(present)} 지금 중요한 것은 무리하게 상황을 통제하려 하기보다, 잠시 멈추고 자신의 진짜 감정과 욕구가 무엇인지 정직하게 마주하는 것입니다. 때로는 '아무것도 하지 않는 것'이 가장 용기 있는 선택일 수 있어요.`
    : `${positions[1]}의 자리에서 ${present.nameKo}가 정방향으로 빛나고 있습니다. 지금 당신에게는 ${present.keywords[0]}의 에너지가 충만하게 흐르고 있어요. ${msg(present)} 이 에너지를 온전히 받아들이고, 현재 하고 있는 일에 더 깊이 몰입해 보세요. 지금의 흐름을 믿는다면, 예상보다 더 좋은 결과로 이어질 수 있습니다.`;

  const futureReading = future.isReversed
    ? `${positions[2]}의 자리에 ${future.nameKo}가 역방향으로 놓였습니다. 앞으로 ${future.keywords[0]}과(와) 관련된 시험이나 과제가 다가올 수 있어요. ${msg(future)} 하지만 이것은 경고가 아니라 '미리 알아차리라'는 친절한 안내입니다. 지금부터 이 부분을 의식하고 준비한다면, 어려운 상황도 성장의 디딤돌로 바꿀 수 있어요. 두려워하지 마세요.`
    : `${positions[2]}의 자리에 ${future.nameKo}가 정방향으로 밝게 펼쳐졌습니다. 앞으로 ${future.keywords[0]}의 에너지가 당신의 삶에 흘러들어올 거예요. ${msg(future)} 지금 하고 있는 노력의 결실이 곧 눈에 보이는 형태로 나타날 수 있습니다. 기대를 놓지 마세요. 좋은 변화는 이미 시작되고 있어요.`;

  // ── Flow connection ──
  let flowAnalysis: string;
  if (!past.isReversed && !present.isReversed && !future.isReversed) {
    flowAnalysis = `세 카드의 흐름을 이어 읽어보면, ${past.nameKo}에서 시작된 ${past.keywords[0]}의 에너지가 ${present.nameKo}의 ${present.keywords[0]}으로 자연스럽게 이어지고, 궁극적으로 ${future.nameKo}의 ${future.keywords[0]}(으)로 꽃피우는 아름다운 흐름이 보입니다. 당신의 과거, 현재, 미래가 하나의 일관된 이야기로 연결되어 있어요. 지금 걷고 있는 길을 신뢰하세요.`;
  } else if (past.isReversed && !present.isReversed && !future.isReversed) {
    flowAnalysis = `과거의 ${past.nameKo}(역방향)에서 비롯된 미해결의 에너지가 있지만, 현재의 ${present.nameKo}가 그것을 극복하는 힘을 보여주고 있어요. 과거에 어떤 어려움이 있었더라도, 지금의 ${present.keywords[0]} 에너지가 이를 치유하고 있으며, 미래의 ${future.nameKo}는 그 치유가 완성될 것임을 약속하고 있습니다.`;
  } else if (!past.isReversed && present.isReversed && !future.isReversed) {
    flowAnalysis = `과거의 ${past.nameKo}가 준 단단한 기반 위에 있지만, 현재 ${present.nameKo}(역방향)의 에너지로 인해 일시적인 혼란이 있을 수 있어요. 하지만 걱정하지 마세요. 미래의 ${future.nameKo}가 이 혼란을 넘어선 후에 찾아올 맑은 하늘을 보여주고 있어요. 지금의 정체는 더 높이 도약하기 위한 웅크림입니다.`;
  } else if (!past.isReversed && !present.isReversed && future.isReversed) {
    flowAnalysis = `과거부터 현재까지의 흐름은 매우 안정적이에요. 다만 미래의 ${future.nameKo}(역방향)가 주의를 당부하고 있습니다. 지금의 좋은 에너지에 안주하지 말고, ${future.keywords[0]}의 측면에서 미리 준비하고 대비한다면 더 나은 결과를 만들 수 있을 거예요. 현재의 긍정적 에너지를 지혜롭게 활용하세요.`;
  } else {
    flowAnalysis = `세 카드의 흐름에서 정방향과 역방향이 교차하고 있어요. 이는 당신의 삶이 단선적인 흐름이 아니라, 복합적인 에너지 속에서 균형을 찾아가는 과정에 있음을 보여줍니다. ${past.nameKo}의 ${past.keywords[0]}, ${present.nameKo}의 ${present.keywords[0]}, ${future.nameKo}의 ${future.keywords[0]} — 이 세 가지 에너지가 서로 대화하며 당신에게 더 넓은 시야를 선물하고 있어요. 어느 하나에만 집중하기보다, 전체 그림을 바라보는 여유를 가져보세요.`;
  }

  // ── Practical advice ──
  const practicalAdvice = getPracticalAdvice(cards, positions);

  // ── Assemble ──
  return `🔮 세 장의 카드가 당신에게 들려주는 이야기


━━━ 전체 에너지 흐름 ━━━

${overallTone}


━━━ ${positions[0]} — ${past.symbol} ${past.nameKo} (${dir(past)}) ━━━

${pastReading}


━━━ ${positions[1]} — ${present.symbol} ${present.nameKo} (${dir(present)}) ━━━

${presentReading}


━━━ ${positions[2]} — ${future.symbol} ${future.nameKo} (${dir(future)}) ━━━

${futureReading}


━━━ 카드 간의 흐름 ━━━

${flowAnalysis}


━━━ 오늘을 위한 조언 ━━━

${practicalAdvice}


━━━ 핵심 키워드 ━━━

「${uniqueKeywords.join(" · ")}」

이 키워드들이 오늘 하루 당신의 나침반이 되어줄 거예요.
마음이 흔들릴 때마다 이 단어들을 떠올려 보세요.


✨ "${cards[Math.floor(Math.random() * 3)].affirmation}"`;
}

function getPracticalAdvice(cards: DrawnCard[], positions: string[]): string {
  const [past, present, future] = cards;
  const positiveCount = cards.filter((c) => !c.isReversed).length;

  const adviceParts: string[] = [];

  // Advice based on past card
  if (past.isReversed) {
    adviceParts.push(
      `먼저, ${past.nameKo}(역방향)가 과거에서 보낸 메시지를 놓치지 마세요. 혹시 아직 해결하지 못한 감정이나 관계가 있다면, 오늘 잠시 시간을 내어 그 부분을 정리해 보세요. 일기를 쓰거나, 신뢰하는 사람과 이야기를 나누는 것도 좋은 방법이에요.`
    );
  } else {
    adviceParts.push(
      `과거의 ${past.nameKo}가 보여준 ${past.keywords[0]}의 경험을 자양분으로 삼으세요. 비슷한 상황이 다시 찾아온다면, 그때의 지혜를 떠올려 보면 답이 보일 거예요.`
    );
  }

  // Advice based on present card
  if (present.isReversed) {
    adviceParts.push(
      `현재 ${present.nameKo}(역방향)의 에너지를 의식하되, 지나치게 걱정하지 마세요. 오늘 하루는 중요한 결정을 미루고, 대신 자기 돌봄에 집중해 보는 것을 권해드려요. 따뜻한 차 한 잔의 여유, 짧은 산책, 혹은 좋아하는 음악을 듣는 것만으로도 에너지가 전환될 수 있어요.`
    );
  } else {
    adviceParts.push(
      `지금 ${present.nameKo}의 ${present.keywords[0]} 에너지가 함께하고 있으니, 오늘은 평소보다 조금 더 적극적으로 움직여 보세요. 미뤄두었던 일을 시작하거나, 만나고 싶었던 사람에게 먼저 연락하는 것도 좋겠어요.`
    );
  }

  // Advice based on future card
  if (future.isReversed) {
    adviceParts.push(
      `미래의 ${future.nameKo}(역방향)를 대비해서, ${future.keywords[0]}과(와) 관련된 부분을 미리 점검해 두세요. 작은 준비가 큰 차이를 만들 수 있어요. 불안해하기보다 '알아차렸다'는 것 자체에 감사하며, 차분하게 대비해 나가면 됩니다.`
    );
  } else {
    adviceParts.push(
      `앞으로 ${future.nameKo}의 ${future.keywords[0]} 에너지가 다가오고 있어요. 이 좋은 흐름을 맞이하기 위해, 지금부터 마음의 공간을 열어두세요. 기대와 설렘을 품되, 조급해하지 않는 자세가 중요합니다.`
    );
  }

  // Overall wrap-up
  if (positiveCount >= 2) {
    adviceParts.push(
      `전체적으로 좋은 에너지 안에 있는 당신에게, 가장 중요한 것은 '감사'입니다. 지금의 좋은 흐름을 당연하게 여기지 않고 소중히 여긴다면, 이 에너지는 더 오래 당신 곁에 머물 거예요.`
    );
  } else {
    adviceParts.push(
      `지금 쉽지 않은 시간을 지나고 있을 수도 있어요. 하지만 기억하세요 — 타로 카드는 '정해진 운명'이 아니라 '지금 이 순간의 에너지'를 보여주는 것이에요. 당신의 선택과 의지에 따라 얼마든지 흐름을 바꿀 수 있습니다. 오늘의 리딩이 더 나은 내일을 위한 작은 등불이 되기를 바랍니다.`
    );
  }

  return adviceParts.join("\n\n");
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
