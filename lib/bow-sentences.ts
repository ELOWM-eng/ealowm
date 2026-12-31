// 108배 문장 — 12회기 × 9문장 = 108배. 한 배에 한 문장씩 화면에 보여주고(읽어주기도 가능) 다음 배로 넘어가요.
// 문장은 아래 목록만 고치면 돼요. 회기마다 정확히 9문장이어야 합니다. (개수가 틀리면 개발 중 콘솔에 경고가 떠요)
// 회기 이름은 practice-config.ts 의 SESSION_NAMES 를 그대로 써요.

export const BOWS_PER_SESSION = 9
export const BOW_SESSIONS = ['s1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9', 's10', 's11', 's12'] as const
export const TOTAL_BOWS = BOW_SESSIONS.length * BOWS_PER_SESSION // 12 × 9 = 108

export const BOW_SENTENCES_KO: Record<string, string[]> = {
  // 1회기 무상관 — 변화와 벗어남
  s1: [
    '어제의 내 몸과 오늘의 내 몸은 다릅니다.',
    '기분은 날씨처럼 아침과 저녁이 다릅니다.',
    '변하는 것을 붙잡으려 하지 않고 지켜봅니다.',
    '영원할 것 같던 습관도 늘 그대로이지는 않습니다.',
    '중독은 타고난 성격이 아니라, 반복해서 만들어진 습관입니다.',
    '"나는 원래 이런 사람이야"라는 말을 내려놓습니다.',
    '만들어진 습관은 바뀔 수 있습니다.',
    '변하지 않는 것이 없으니, 나도 변할 수 있습니다.',
    '오늘 한 걸음, 변화 쪽으로 걸어갑니다.',
  ],
  // 2회기 세속관 — 번뇌와 끊어냄
  s2: [
    '탐내는 마음이 일어나는 것을 알아차립니다.',
    '화내는 마음이 일어나는 것을 알아차립니다.',
    '어리석은 마음이 일어나는 것을 알아차립니다.',
    '집착하는 마음이 일어나는 것을 알아차립니다.',
    '이런 마음은 누구에게나 일어납니다. 일어났다고 나를 탓하지 않습니다.',
    '중독 행동은 이런 마음을 일으킵니다.',
    '그리고 내 삶에 괴로운 결과를 남깁니다.',
    '마음을 따라가지 않고, 한 걸음 물러서서 바라봅니다.',
    '알아차린 만큼 끊어낼 수 있습니다.',
  ],
  // 3회기 자비관 — 인정과 따뜻함
  s3: [
    '중독으로 괴로웠던 나를 이해합니다.',
    '중독으로 괴로웠던 다른 사람도 이해합니다.',
    '내가 한 잘못을 피하지 않고 인정합니다.',
    '잘못은 인정하되, 나를 몰아세우지 않습니다.',
    '지치고 힘든 순간에 나를 따뜻하게 다독입니다.',
    '다른 사람의 어려움도 헤아려 봅니다.',
    '괴로움을 덜어 주고 싶은 마음이 일어납니다.',
    '자비는 거창하지 않습니다. 작은 이해와 따뜻한 관심에서 시작합니다.',
    '나에게 먼저, 곁에 있는 사람에게도 따뜻한 마음을 건넵니다.',
  ],
  // 4회기 보시행 — 나눔과 이타심
  s4: [
    '가진 것을 나눕니다. 물건도, 시간도, 재능도 좋습니다.',
    '힘들어하는 사람 곁에 있어 주고, 안심할 수 있게 합니다.',
    '바르게 사는 데 도움이 되는 가르침을 나눕니다.',
    '아주 작은 도움도 나눔입니다.',
    '나누는 만큼 움켜쥐려는 마음이 줄어듭니다.',
    '억지로가 아니라 스스로 원해서 나눕니다.',
    '나도 이롭고 상대도 이로운 길을 걷습니다.',
    '오늘 누구에게 무엇을 나눌지 떠올립니다.',
    '받는 사람만이 아니라 나누는 나도 힘을 얻습니다.',
  ],
  // 5회기 지계행 — 도덕과 절제함
  s5: [
    '살아 있는 모든 생명을 아끼고, 해치지 않습니다.',
    '나 자신도 해치지 않습니다.',
    '내 것이 아닌 것을 탐내지 않습니다.',
    '다른 사람에게 피해 주는 행동을 하지 않습니다.',
    '바른말을 합니다. 거짓말과 험담과 욕을 하지 않습니다.',
    '정신을 흐리게 하는 것을 멀리합니다.',
    '말하기 전에 숨을 고르고, 상대에게 어떻게 전해질지 생각합니다.',
    '지키지 못한 날에는 자책하지 않고, 돌아보고 다시 마음을 다잡습니다.',
    '어제보다 오늘 조금 더 나은 선택을 합니다.',
  ],
  // 6회기 인욕행 — 인내와 평온함
  s6: [
    '비난을 들어도 곧바로 화로 받지 않습니다.',
    '감정이 나를 끌고 가도록 두지 않고 한 걸음 물러섭니다.',
    '나를 아프게 한 사람도 힘든 것이 있겠구나 하고 생각해 봅니다.',
    '용서는 잘못을 덮는 일이 아니라 내 마음을 풀어 주는 일입니다.',
    '어쩔 수 없는 환경이 있다는 것을 받아들입니다.',
    '불평이 올라와도 탓하지 않고, 지금 할 수 있는 일에 마음을 둡니다.',
    '이 감정도 지나갑니다.',
    '이 상황도 변할 수 있습니다.',
    '어떤 일을 만나도 나를 잃지 않고 살아갑니다.',
  ],
  // 7회기 사상관 — 비움과 덧없음
  s7: [
    '모든 것은 생기고, 머물고, 변하고, 사라집니다.',
    '내 감정도 그렇습니다.',
    '내 몸도 그렇습니다.',
    '내 손에 쥔 물건도 그렇습니다.',
    '내 습관도 생겨난 것이니, 사라질 수 있습니다.',
    '탐내고 집착했던 것들은 대부분 오래가지 않았습니다.',
    '탐내고 집착하는 마음을 내려놓습니다.',
    '모든 것이 사라지기에 지금 이 순간이 소중합니다.',
    '지금 곁에 있는 사람과, 지금 할 수 있는 좋은 행동에 마음을 둡니다.',
  ],
  // 8회기 생멸관 — 살핌과 자각함
  s8: [
    '지금 이 순간을 알아차립니다.',
    '생각이 떠올랐다 사라지는 것을 봅니다.',
    '감정이 올라왔다 가라앉는 것을 봅니다.',
    '몸의 감각이 생겼다 사라지는 것을 봅니다.',
    '불안도, 화도, 욕구도 오래 머물지 않습니다.',
    '영원할 것 같아도 모두 이 흐름 안에 있습니다.',
    '알아차리지 못하면 행동은 저절로 되풀이됩니다.',
    '알아차림이 쌓이면, 반응하기 전에 선택할 힘이 생깁니다.',
    '오늘 하루, 내 마음과 행동을 지켜보며 보냅니다.',
  ],
  // 9회기 무량관 — 믿음과 무한함
  s9: [
    '살아가는 동안 괴로움은 수없이 일어납니다.',
    '그 괴로움에서 벗어날 힘도 헤아릴 수 없이 많습니다.',
    '그 힘은 이미 내 안에 있습니다.',
    '내 안의 강점을 하나 떠올립니다.',
    '도움을 청하는 것은 약함이 아니라 용기입니다.',
    '내가 어려울 때 곁에 있어준 사람을 떠올립니다.',
    '나도 누군가에게 힘이 될 수 있습니다.',
    '괴로움이 큰 만큼, 이겨낼 힘도 큽니다.',
    '문제가 계속 생길 수 있지만, 함께 풀어 갈 사람도 끝없이 있습니다.',
  ],
  // 10회기 정진행 — 노력과 성장함
  s10: [
    '어려움이 와도 두려워하지 않고 한 걸음씩 나아갑니다.',
    '이미 생긴 해로운 마음을 알아차리고 줄여 갑니다.',
    '오늘 한 번, 습관화된 행동을 평소보다 조금 늦춰 봅니다.',
    '아직 생기지 않은 해로운 마음은 미리 막습니다.',
    '충동이 올라오는 장소와 상황을 미리 피합니다.',
    '선한 마음과 바른 행동을 오늘도 이어 갑니다.',
    '어제 한 번 실천한 선한 마음과 행동을 오늘은 두 번 건넵니다.',
    '작은 실천이 쌓여 삶의 방향을 바꿉니다.',
    '내가 얻은 힘과 따뜻함을 다른 사람과 나눕니다.',
  ],
  // 11회기 선정행 — 집중과 고요함
  s11: [
    '숨이 들어오고 나가는 것을 느낍니다.',
    '마음을 절하는 이 순간에 집중해 봅니다.',
    '지금 이 순간에 깨어 있습니다.',
    '불안하거나 외로울 때, 밖에서 원인을 찾지 않고 내 안으로 주의를 돌립니다.',
    '충동이 올라오면 잠깐 멈추고 선택합니다.',
    '마음이 고요하면 흔들리지 않습니다.',
    '하루 5분, 자신에게 집중하기 충분한 시간입니다.',
    '밥을 먹을 때도, 걸을 때도, 소리를 들을 때도 지금에 머뭅니다.',
    '어느 시간, 어느 자리에서도 수행할 수 있습니다.',
  ],
  // 12회기 지혜행 — 통찰과 깨달음
  s12: [
    '지혜의 씨앗은 처음부터 내 안에 있었습니다.',
    '사라진 것이 아니라 가려져 있었을 뿐입니다.',
    '해로운 마음과 행동을 어떻게 멈추는지 알게 되었습니다.',
    '해로운 마음과 행동이 다시 생기지 않도록 어떻게 조심하는지 알게 되었습니다.',
    '내 안에 이미 있는 바른 마음을 찾았습니다.',
    '거창한 깨달음이 아니어도 됩니다.',
    '어제보다 오늘 조금 더 나를 알아차리면 충분합니다.',
    '연꽃이 진흙에서 피듯, 지혜와 자비도 어려움 속에서 자랍니다.',
    '실천은 계속됩니다. 나도 이롭고 남도 이로운 길을 걷습니다.',
  ],
}

// 영어 문장 (한국어 문장을 옮긴 것이에요. 회기마다 9문장, 순서는 한국어와 같아요)
export const BOW_SENTENCES_EN: Record<string, string[]> = {
  // Session 1 · The Formless
  s1: [
    'My body today is not the body I had yesterday.',
    'Moods change like the weather, from morning to evening.',
    "I don't try to hold on to what changes. I observe it.",
    'Even a habit that felt permanent does not stay the same.',
    'Addiction is not my nature. It is a habit that was built by repetition.',
    'I let go of the words "This is just who I am."',
    'A habit that was built in the past can change.',
    'Nothing stays fixed, so I can change too.',
    'Today, I take one step toward change.',
  ],
  // Session 2 · The Secular
  s2: [
    'I notice greed arising in my mind.',
    'I notice anger arising in my mind.',
    'I notice ignorance arising in my mind.',
    'I notice attachment arising in my mind.',
    "These states arise in everyone, so I don't blame myself for them.",
    'Addictive behavior stirs up these states.',
    'It leaves painful consequences in my life.',
    "I don't follow them. I step back and observe.",
    'The more I notice, the more I can break free.',
  ],
  // Session 3 · The Compassion
  s3: [
    'I understand the me who suffered because of addiction.',
    'I understand others who suffered because of addiction, too.',
    'I admit the wrong I have done, without turning away.',
    "I admit my mistakes, but I don't beat myself up about them.",
    'When I am tired and struggling, I comfort myself warmly.',
    "I try to understand other people's hardships.",
    'A wish to ease their suffering arises in me.',
    "Compassion doesn't have to be grand. It starts with a small understanding and warm attention.",
    'I offer warmth to myself first, and then to the people beside me.',
  ],
  // Session 4 · The Generosity
  s4: [
    'I share what I can: things, time, or talent.',
    'I stay beside someone who is struggling and help them feel safe.',
    'I share teachings that help others live well.',
    'Even a very small act of help is giving.',
    'The more I give, the less I grip.',
    'I give because I want to, not because I have to.',
    'I walk a path that is good for me and good for others.',
    'I think about what I will give today, and to whom.',
    'Not only the one who receives, but I, the one who gives, gains strength too.',
  ],
  // Session 5 · The Ethical Conduct
  s5: [
    'I cherish every living being and do not harm them.',
    'I do not harm myself either.',
    'I do not take what is not mine.',
    'I do not act in ways that hurt others.',
    'I speak rightly. No lies, no gossip, no insults.',
    'I stay away from whatever clouds my mind.',
    'Before I speak, I take a breath and think about how my words will reach the other person.',
    "On days I fall short, I don't blame myself. I reflect and recommit.",
    'Today, I make a slightly better choice than I did yesterday.',
  ],
  // Session 6 · The Forbearance
  s6: [
    "When I am criticized, I don't answer with anger right away.",
    "I don't let my emotions drag me along. I step back.",
    'I try to think, "That person must be struggling with something, too."',
    'Forgiveness does not cover up a wrong. It frees my own heart.',
    'I accept that some circumstances cannot be changed.',
    "When negative thoughts arise, I don't blame myself. I focus on what I can do right now.",
    'This feeling will pass.',
    'This situation can change.',
    'Whatever I come across, I keep living without losing myself.',
  ],
  // Session 7 · Four Stages of Form
  s7: [
    'Everything arises, stays, changes, and disappears.',
    'My emotions do, too.',
    'My body does, too.',
    'So do the things I hold in my hand.',
    'My habits arose, so they will disappear.',
    'My feelings of greed and attachment did not last.',
    'I let go of my greed and attachments.',
    'Because everything passes, this moment is precious.',
    'I give my heart to the people beside me now, and to the good I can do now.',
  ],
  // Session 8 · The Arising and Ceasing
  s8: [
    'I notice this present moment.',
    'I observe thoughts arise and fade away.',
    'I observe emotions rise and settle.',
    'I observe sensations in my body arise and pass.',
    'Anxiety, anger, and cravings do not stay for long.',
    'Even if it feels endless, everything is within this flow.',
    "If I don't notice them, my actions repeat on their own.",
    'As awareness builds, I gain the power to choose before I react.',
    'Today, I spend the day observing my mind and my actions.',
  ],
  // Session 9 · The Immeasurability
  s9: [
    'In life, suffering arises countless times.',
    'The strength to be free of it is also beyond measure.',
    'That strength is already within me.',
    'I remind myself of my strengths.',
    'Asking for help is not weakness. It is courage.',
    'I think of someone who stayed by my side when I was struggling.',
    'I can be a source of strength for someone, too.',
    'As great as the suffering is, so great is the strength to overcome it.',
    'Problems may keep arising, but there are endless people to work through them with.',
  ],
  // Session 10 · The Diligence
  s10: [
    "When difficulties arise, I don't fear them. I go forward one step at a time.",
    'I notice the harmful thoughts that have already arisen, and I ease them.',
    'Today, just once, I delay my habitual behavior a little longer than usual.',
    'I prevent harmful states of mind that have not yet arisen.',
    'I stay away in advance from the places and situations that trigger my urges.',
    'I keep up good intentions and right actions today, too.',
    'A good thought and action I practiced once yesterday, I offer twice today.',
    'Small practices add up and change the direction of my life.',
    'I share the strength and warmth I have gained with others.',
  ],
  // Session 11 · The Concentration
  s11: [
    'I feel the breath coming in and going out.',
    'I focus my mind on this moment for each bow.',
    'I am aware in this moment.',
    "When I am anxious or lonely, I don't look outside for the cause. I turn my attention inward.",
    'When an urge arises, I pause for a moment and choose.',
    'When the mind is still, it does not shake.',
    'Five minutes a day is enough time to focus on myself.',
    'When I eat, walk, or listen to sounds, I stay in the present.',
    'I can practice at any time and in any place.',
  ],
  // Session 12 · The Wisdom
  s12: [
    'The seed of wisdom was in me from the beginning.',
    'It never disappeared. It was only covered over.',
    'I have learned how to stop harmful thoughts and actions.',
    'I have learned how to guard myself so that harmful thoughts and actions do not arise again.',
    'I have found the kind heart that was already within me.',
    "It doesn't have to be a grand awakening.",
    'It is enough to observe myself a little more today than yesterday.',
    'As a lotus blooms from the mud, wisdom and compassion grow through difficulty.',
    'The practice goes on. I walk a path that is good for me and good for others.',
  ],
}

/** 1~108번째 배(0부터 세는 index)의 회기·회기 안 순서·문장을 돌려줘요. */
export function bowAt(index: number, en = false): { sessionId: string; session: number; inSession: number; text: string } | null {
  if (index < 0 || index >= TOTAL_BOWS) return null
  const s = Math.floor(index / BOWS_PER_SESSION)
  const sessionId = BOW_SESSIONS[s]
  const inSession = index % BOWS_PER_SESSION
  return { sessionId, session: s + 1, inSession: inSession + 1, text: (en ? BOW_SENTENCES_EN : BOW_SENTENCES_KO)[sessionId]?.[inSession] ?? '' }
}
