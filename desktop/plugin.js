/**
 * hermes-lang-ko-plus: Desktop half of the Korean language pack.
 *
 * locales/ko.desktop.yaml carries every plain-text string. YAML cannot express
 * the entries that Hermes Desktop keeps as functions with branches (optional
 * arguments, on/off wording), as arrays (rotating placeholders) or as nested
 * tables (the chat intro lines per personality). Nor can it choose a particle
 * by the sound of a name that arrives at run time ("Hermes가", "코딩봇이"), or
 * turn a length of time that arrives in English ("12s") into Korean ("12초").
 * This file registers exactly those entries for `ko` and nothing else: no key
 * here is also in the YAML, so the two halves never compete.
 *
 * It also adds one style element with two rules for the Korean interface: lines
 * break between words (LINE_BREAKS below), and small labels get a Korean font
 * (LABEL_FONT below). Nothing else: no network, no storage, no imports, and no
 * other access to the page.
 */

/**
 * Where Korean lines break. Without a rule the browser ends a line at any
 * syllable ("공개하지 마|세요"), and Hermes has no rule for Korean. Hermes writes
 * the interface language to <html lang>, so the rule applies to the Korean
 * interface only. It sets two inherited properties on the root element and
 * names no element of the app: `keep-all` breaks Korean between words, and
 * `break-word` still breaks a word that is longer than its line.
 *
 * `text-wrap: pretty` is left out on purpose. It moves lines that are already
 * on screen while an answer is still being written.
 */
const LINE_BREAKS = `
:root:lang(ko) {
  word-break: keep-all;
  overflow-wrap: break-word;
}
`

/**
 * The Korean font of the new interface's small labels: the status bar, tags and
 * captions. Hermes draws them in monospace fonts that have no Korean letters, so
 * on Windows the browser takes its own monospace font for Korean, 굴림체. These
 * labels are read, not lined up like code, so their Korean letters and the spaces
 * between the words get 맑은 고딕.
 *
 * The font face covers Korean letters and spaces only and downloads nothing:
 * `local()` names a font of the computer. Where that font is missing (a Mac,
 * Linux), the labels look as before. The three `-override` lines give the face the
 * height of JetBrains Mono, the font Hermes uses here, so that no label gets taller
 * and no text moves up or down.
 *
 * The rule sets one variable on the root element, the one Hermes keeps for these
 * labels (app/redesign/tokens/type.css), and names no element of the app. A font
 * chosen in the settings still comes first. `:root` is there twice so that this
 * value wins over the one Hermes sets, whichever style is loaded last.
 *
 * The list ends with `--portal-font-mono`, not with the `--dt-font-mono` it stands
 * for, because Hermes defines the first one only in the new interface. In the classic
 * interface the whole value is invalid for that reason, and its labels keep the font
 * of the text around them, as they do without this rule.
 */
const LABEL_FONT = `
@font-face {
  font-family: 'hermes-lang-ko-plus';
  font-weight: 100 500;
  src: local('Malgun Gothic');
  ascent-override: 102%;
  descent-override: 30%;
  line-gap-override: 0%;
  unicode-range: U+0020, U+00A0, U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7FF;
}
@font-face {
  font-family: 'hermes-lang-ko-plus';
  font-weight: 600 900;
  src: local('Malgun Gothic Bold');
  ascent-override: 102%;
  descent-override: 30%;
  line-gap-override: 0%;
  unicode-range: U+0020, U+00A0, U+1100-11FF, U+3130-318F, U+A960-A97F, U+AC00-D7FF;
}
:root:root:lang(ko) {
  --portal-font-signal: var(--dt-font-chosen, 'hermes-lang-ko-plus'), 'hermes-lang-ko-plus', var(--portal-font-mono);
}
`

/**
 * A name that arrives at run time (a model, a plan, a server) is usually written in Latin letters,
 * where the particle cannot be chosen ("gpt-5을(를)"). The sentences below put a noun after the
 * name instead, and the noun takes the particle: "gpt-5 모델을".
 */
const theModel = (model, particle, unnamed = '이 모델') => `${model ? `${model} 모델` : unnamed}${particle}`

/**
 * The agent's own name and a phrase to say aloud stand right before the particle: "Hermes가 듣는 중…",
 * "코딩봇이 듣는 중…". Which form the particle takes depends on how the name ends when it is read aloud in
 * Korean (Hermes → 헤르메스), and lastSound() says so: 'V' for a vowel, 'L' for ㄹ, 'C' for another consonant.
 * Where a name can be read more than one way, its usual reading decides: Bob 밥, Greg 그렉, Joseph 조셉,
 * New York 뉴욕. Digits are read in Korean: 1 일, 3 삼, 10 십. Only a name that ends in characters with nothing to
 * go by (an emoji, Chinese characters, Cyrillic) gets null, and that sentence puts a noun after the name and
 * gives the particle to the noun: "🤖 에이전트가 듣는 중…". Neither way prints both forms ("Bob이(가)").
 */

/** Words whose usual reading the endings in wordSound() would get wrong, by how they end in Korean. */
const WORD_SOUNDS = new Map(
  Object.entries({
    // 조셉, 박 (the surname), 굿, 갓, 빅, 백, 렉, 스웩, 드럭, 긱, 잭, 그록, 그룹, 하둡, 스눕, 테크닉, 샬럿, 줄리엣,
    // 프라이빗, 템플릿, 초콜릿, 얼티밋, 페이버릿, 파이럿, 큇
    C:
      'joseph park good god big bag lag swag drug gig zach groq group hadoop snoop technique charlotte juliette ' +
      'private template chocolate ultimate favorite favourite pirate quit',
    // 하이메, 유메, 히메, 아니메, 아카네, 셀레네, 페르세포네, 아테네, 헤르미온느, 안티고네, 므네모시네, 체크, 쇼크, 노크,
    // 라그나로크, 지프, 비프, 키트, 와트, 메리어트, 제트, 세트, 비트, 히트, 키트, 피트, 위트, 다이어트, 콰이어트,
    // 헬무트, 스테이씨, 엑시트, 마스코트, and French endings that are not read: 발레, 뷔페, 부케, 베레, 카바레, 샬레, 구르메,
    // 모네, 마네, 쉐보레, 마고, 피노, 푸조, 고도, 메를로, 데포, 데뷔
    V:
      'jaime yume hime anime akane selene persephone athene hermione antigone mnemosyne check shock knock ' +
      'ragnarok jeep beep kitt watt marriott jet set bit hit kit pit wit diet quiet helmut stayc exit mascot ' +
      'ballet buffet bouquet beret cabaret chalet gourmet monet manet chevrolet margot pinot peugeot godot merlot ' +
      'depot debut',
    L: 'gilles dior' // 질, 디올
  }).flatMap(([sound, words]) => words.split(' ').map(word => [word, sound]))
)

/** How a word in Latin letters (lower case, with a vowel letter) ends in its usual Korean reading. */
function wordSound(word) {
  const known = WORD_SOUNDS.get(word)
  if (known) return known
  const ends = pattern => pattern.test(word)
  // king 킹, Sam 샘, John 존, thumb 섬, Singh 싱, and Vietnamese names: Minh 민, Thanh 타인
  if (ends(/(ngh?|[mn]h?|mb)$/)) return 'C'
  if (ends(/l$/)) return 'L' // Michael 마이클, model 모델
  if (ends(/elles$/)) return 'L' // Bruxelles 브뤼셀, Seychelles 세이셸
  if (ends(/(ennes|cannes)$/)) return 'C' // Rennes 렌, Cannes 칸
  // Luna 루나, Hermes 헤르메스, Alex 알렉스, Josh 조시, Bach 바흐, coder 코더, Iraq 이라크
  if (ends(/[aiouyhrsxzfvjwq]$/)) return 'V'
  if (ends(/e$/)) {
    if (word.length < 3) return 'V' // Le 레, Me 미
    // Apple 애플, Google 구글, Michelle 미셸; but Marseille 마르세유, Camille 카미유
    if (ends(/le$/)) return ends(/(eille|camille|bastille)$/) ? 'V' : 'L'
    // home 홈, Jane 제인, iPhone 아이폰; but Daphne 다프네, Ariadne 아리아드네
    if (ends(/[mn]e$/)) return ends(/(ph|d)ne$/) ? 'V' : 'C'
    // Claude 클로드, Kate 케이트, unique 유니크; but type 타입, Brooke 브룩, tongue 텅
    return ends(/(type|ooke|ngue)$/) ? 'C' : 'V'
  }
  if (ends(/d$/)) return ends(/pod$/) ? 'C' : 'V' // cloud 클라우드, David 데이비드; but iPod 아이팟
  if (ends(/t$/)) {
    // agent 에이전트, night 나이트, Robert 로버트; but Laurent 로랑, croissant 크루아상, DuPont 듀폰
    if (ends(/[^aeiouyt]t$/)) return ends(/(aurent|lorent|aurant|ssant|pont)$/) ? 'C' : 'V'
    // beat 비트, boat 보트, street 스트리트, suit 슈트, Kuwait 쿠웨이트; but tweet 트윗, foot 풋, biscuit 비스킷
    if (ends(/(ea|ee|oa|ui|oo|ai|ei)t$/)) return ends(/(tweet|foot|shoot|cuit)$/) ? 'C' : 'V'
    // out 아웃, about 어바웃, logout 로그아웃; but shout 샤우트, scout 스카우트
    if (ends(/out$/)) return word === 'out' || /[aeiouy]/.test(word.slice(0, -3)) ? 'C' : 'V'
    return 'C' // bot 봇, chat 챗, Matt 맷, Janet 재닛, robot 로봇, Amit 아밋
  }
  if (ends(/k$/)) {
    if (ends(/[lnrsw]k$/)) return 'V' // milk 밀크, pink 핑크, Mark 마크, York 요크, desk 데스크, hawk 호크
    // peak 피크, week 위크, DeepSeek 딥시크, oak 오크; but freak 프릭, geek 긱, Greek 그릭
    if (ends(/(ea|ee|oa)k$/)) return ends(/(freak|geek|greek)$/) ? 'C' : 'V'
    return 'C' // Jack 잭, book 북, Erik 에릭, Novak 노박, TikTok 틱톡, Shrek 슈렉
  }
  // help 헬프, camp 캠프, Philipp 필리프, loop 루프, soup 수프; but app 앱, stop 스톱, map 맵, deep 딥, Philip 필립
  if (ends(/p$/)) return ends(/([lmrs]|ip|oo|ou)p$/) ? 'V' : 'C'
  // sync 싱크, Marc 마르크, disc 디스크; but Eric 에릭, Mac 맥, Luc 뤽, Blanc 블랑
  if (ends(/c$/)) return ends(/[lnrs]c$/) && !ends(/anc$/) ? 'V' : 'C'
  // bug 버그, blog 블로그, tag 태그, Craig 크레이그, dog 도그; but Greg 그렉, JPEG 제이펙, Datadog 데이터독
  if (ends(/g$/)) return ends(/eg$/) || (ends(/.dog$/) && !ends(/hotdog$/)) ? 'C' : 'V'
  // b: herb 허브, bulb 벌브, hub 허브; but Bob 밥, web 웹, lab 랩, Jacob 제이컵, club 클럽, pub 펍
  return ends(/([lr]|u)b$/) && !ends(/(club|pub)$/) ? 'V' : 'C'
}

/** A letter read by its name: 엘, 알, 엠 and 엔 end in a consonant, every other name in a vowel (에이, 비, 시 …). */
const letterSound = letter => ({ l: 'L', r: 'L', m: 'C', n: 'C' })[letter] ?? 'V'

/** Short words without a vowel letter that are read as words: 미스터, 미시즈, 미즈, 닥터, 주니어, 시니어, 세인트, 응. */
const SHORT_WORDS = { mr: 'V', mrs: 'V', ms: 'V', dr: 'V', jr: 'V', sr: 'V', st: 'V', ng: 'C' }

/**
 * Two or three capitals are read as initials (AI 에이아이, IBM 아이비엠) unless they spell a short word (BOB 밥,
 * ZIP 집). These spell one and are read as initials all the same (브이아이피, 엠아이티, 에스에이피), or spell none
 * and are read as a word all the same (앱, 원, 에어).
 */
const INITIALS = new Set(['vip', 'mit', 'sap'])
const CAPITAL_WORDS = new Set(['app', 'one', 'air'])

/** Latin letters with marks, or of other languages, as the plain letters they are read like: José → Jose, Đức → Duc. */
const PLAIN = { đ: 'd', ð: 'd', ł: 'l', ø: 'o', æ: 'ae', œ: 'oe', ß: 'ss', þ: 'th', ı: 'i', ŋ: 'ng', ħ: 'h', ŧ: 't' }
const plainLetters = letters =>
  letters
    .normalize('NFD')
    .replace(/\p{M}+/gu, '')
    .replace(/[^A-Za-z]/g, letter => {
      const plain = PLAIN[letter.toLowerCase()] ?? ''
      return letter === letter.toLowerCase() ? plain : plain.toUpperCase()
    })

/** `value` as text. Hermes passes strings; anything else must still not break the sentence. */
const asText = value => {
  try {
    return String(value ?? '')
  } catch {
    return ''
  }
}

/** `text` without a note in brackets at its end. The particle goes by the word before it: "GUI(앱 데이터 포함)를". */
const withoutNote = text => {
  const before = text.trimEnd().endsWith(')') ? text.slice(0, text.lastIndexOf('(')) : ''
  return before.trim() ? before : text
}

/** How `text` ends when it is read aloud in Korean: 'V', 'L' or 'C', or null where its end has nothing to go by. */
function lastSound(text) {
  // Only the end is read, so only the end is looked at, which also keeps a very long name quick. NFKC turns
  // full-width and other look-alike forms into plain ones (Ａ → A, ３ → 3). Signs at the end are not read:
  // "Hermes!", "Hermes 🤖".
  const name = withoutNote(asText(text)).slice(-80).normalize('NFKC').slice(-64).replace(/[^\p{L}\p{N}]+$/u, '')
  const last = name.slice(-1)
  if (last >= '가' && last <= '힣') {
    const final = (last.charCodeAt(0) - 0xac00) % 28 // 0: no final consonant (도우미), 8: ㄹ (비서실)
    return final === 0 ? 'V' : final === 8 ? 'L' : 'C'
  }
  // Digits are read in Korean: 영 (and 십, 백, 천, 만 for 10, 100 …), 일, 이, 삼, 사, 오, 육, 칠, 팔, 구.
  if (/[0-9]/.test(last)) return 'CLVCVVCLLV'[last]
  // Japanese kana end in a vowel except ん and っ (さくら 사쿠라, けん 켄); ー and the repeat marks keep the sound before them.
  if (/[ぁ-ヿ]/.test(last)) return /[んンっッ]$/.test(name.replace(/[ーゝゞヽヾ]+$/, '')) ? 'C' : 'V'
  // Chinese characters, emoji and other scripts: nothing to go by.
  if (!/\p{Script=Latin}/u.test(last)) return null
  if (/new[\s_-]*york$|(kakao|ding)[\s_-]*talk$/i.test(name) || /TeX$/.test(name)) return 'C' // 뉴욕, 카카오톡, 딩톡, 레이텍
  const letters = plainLetters(name.match(/\p{Script=Latin}+$/u)[0])
  if (!letters) return null
  // The last word, also of a name written without spaces: ChatGPT → GPT, MacBook → Book.
  const word = letters.match(/[A-Z]+$|[A-Z]?[a-z]+$/)[0]
  const lower = word.toLowerCase()
  const spelled = letterSound(lower.slice(-1))
  if (word.length === 1) return spelled // a letter on its own is read by its name: Plan B, SpaceX
  const capitals = word === word.toUpperCase()
  // No vowel letter: read letter by letter (GPT 지피티, gpt), except a few short words (Mr 미스터, Ng 응).
  if (!/[aeiouy]/.test(lower)) return (!capitals && SHORT_WORDS[lower]) || spelled
  if (capitals && word.length < 4) {
    const isWord = (/^[^aeiou][aeiou][^aeiou]$/.test(lower) && !INITIALS.has(lower)) || CAPITAL_WORDS.has(lower)
    return isWord ? wordSound(lower) : spelled
  }
  return wordSound(lower)
}

/** The two forms of a particle: after a consonant, after a vowel. 로 follows ㄹ as it follows a vowel ("비서실로"). */
const PARTICLES = { 가: ['이', '가'], 를: ['을', '를'], 로: ['으로', '로'], 라고: ['이라고', '라고'] }
const particle = (sound, which) => PARTICLES[which][sound === 'V' || (sound === 'L' && which === '로') ? 1 : 0]

/** `name` with its particle. Where its end has nothing to go by, or there is no name, `noun` follows and takes the particle. */
const named = (name, which, noun) => {
  const text = asText(name).trim()
  const sound = text ? lastSound(text) : null
  return sound ? `${text}${particle(sound, which)}` : `${text ? `${text} ` : ''}${noun}${particle(lastSound(noun), which)}`
}
const agentIs = agent => named(agent, '가', '에이전트') // "Hermes가", "코딩봇이", "Bob이", "🤖 에이전트가"
const toAgent = agent => named(agent, '로', '에이전트') // "Hermes로", "코딩봇으로", "Bob으로", "🤖 에이전트로"

/** A phrase to say aloud, in its quotes: "Hey Hermes"라고, "그만"이라고. Where its end has nothing to go by: 하고, which follows any phrase. */
const quoted = (phrase, open, close) => {
  const text = asText(phrase)
  const sound = lastSound(text)
  return `${open}${text}${close}${sound ? particle(sound, '라고') : ' 하고'}`
}

/**
 * Hermes writes a length of time in English before it puts it into a sentence: "12s", "1:05" (minutes and
 * seconds), "9m 54s", "0m 09s", "2d 3h". In Korean it is "12초", "1분 5초", "2일 3시간", without the parts that are
 * zero. A countdown with a clock keeps the clock: "2d 03:04:05" is "2일 03:04:05". Anything else is shown as it came.
 */
const koreanTime = length => {
  const text = asText(length).trim()
  const [, minutes, seconds] = /^(\d+):(\d\d)$/.exec(text) ?? []
  const parts = seconds
    ? [0, Math.floor(minutes / 60), minutes % 60, seconds]
    : /^(?:(\d+)d ?)?(?:(\d+)h ?)?(?:(\d+)m ?)?(?:(\d+)s)?$/.exec(text)?.slice(1)
  if (!text || !parts) return text.replace(/^(\d+)d (?=\d\d:\d\d:\d\d$)/, '$1일 ')
  const spoken = ['일', '시간', '분', '초'].map((unit, i) => (Number(parts[i] ?? 0) ? `${Number(parts[i])}${unit}` : ''))
  return spoken.filter(Boolean).join(' ') || '0초'
}

/** The rounded waits of the free plan: "a few seconds", "about a minute", "about 5 minutes", "about an hour". */
const koreanWait = wait => {
  const text = asText(wait).trim()
  if (text === 'a few seconds') return '몇 초'
  const [, count, unit] = /^about (an?|\d+) (minute|hour)s?$/.exec(text) ?? []
  return unit ? `약 ${Number(count) || 1}${unit === 'hour' ? '시간' : '분'}` : text
}

/** English words that Hermes puts into a sentence by itself. */
const WORDS = new Map([
  ['tools', '도구'],
  ['search', '검색'],
  ['extract', '추출']
])
const koreanWord = word => WORDS.get(word) ?? asText(word)

/** What Hermes asks for aloud in a voice chat: a folder, a site, or a command. Its other descriptions stay as they are. */
const koreanRequest = what =>
  asText(what)
    .replace(/^use the folder (?=\S)([^]+)$/, '$1 폴더 사용')
    .replace(/^reach (?=\S)([^]+)$/, '$1에 연결')
    .replace(/^run (?=\S)([^]+)$/, '$1 실행')

const INTRO = {
  stock: {
    "helpful": [
      "코드 저장소 열기, 테스트 실행, 버그 수정, PR 초안 작성까지 맡겨 주세요. 각 단계를 함께 진행하겠습니다.",
      "파일을 알려 주시거나, 오류를 붙여넣거나, 무엇을 만들고 있는지 설명해 주세요. 그다음은 제가 이어서 도와드리겠습니다.",
      "변경 내용 검토, 전체 테스트 실행, 함수 설명 등을 요청해 보세요. 코드에 관해 무엇이든 물어보셔도 좋습니다.",
      "파일 수정, 명령어 실행, 웹 검색부터 까다로운 버그 해결까지 도와드릴 수 있습니다. 할 일을 설명해 주세요.",
      "코드 저장소 경로나 질문으로 시작해 보세요. 명확하게 답변하고, 수정한 파일도 바로 확인할 수 있도록 연결해 드리겠습니다."
    ],
    "concise": [
      "할 일을 알려 주세요. 바로 하겠습니다.",
      "코드, 오류, 목표를 붙여넣으세요. 답은 짧게, 수정은 빠르게.",
      "요청하세요. 파일을 읽고, 테스트하고, 수정하겠습니다. 군더더기 없이.",
      "한 줄이면 충분합니다. 필요할 때만 길게 설명하겠습니다.",
      "명령어, 질문, 파일 경로를 알려 주세요. 나머지는 맡겨 주세요."
    ],
    "technical": [
      "저장소 경로, 실패한 테스트, 스택 트레이스를 알려 주세요. 사용 가능한 도구: 파일 시스템, Git, 명령 실행, 검색, 패치, HTTP.",
      "요청을 입력하면 필요한 도구를 실행합니다. 여러 파일 수정, 테스트 실행, Git을 통한 버전 관리, 웹 자료 불러오기를 지원합니다.",
      "작업을 입력하세요. 계획을 세우고 도구를 실행한 뒤 결과를 검증합니다. 실행 기록은 화면에 표시하고, 변경 내용은 적용 전에 보여 드립니다.",
      "자연어나 정해진 형식의 명령으로 요청할 수 있습니다. 일반적인 작업 순서는 읽기 → 계획 → 수정 → 테스트 → 결과 보고입니다.",
      "파일 시스템, 터미널, Git, 브라우저, 검색 도구를 사용할 수 있습니다. 원하는 변경을 설명하면 변경 내용과 테스트 결과를 보여 드립니다."
    ],
    "creative": [
      "무엇을 만들어 볼까요? 떠오른 아이디어나 미완성 함수, 막연한 구상이라도 적어 주세요. 구체적인 형태로 다듬어 보겠습니다.",
      "새 기능이든 리팩터링이든 엉뚱한 프로토타입이든, 작은 영감 하나만 주세요. 실제로 실행할 수 있는 코드로 만들어 보겠습니다.",
      "아직 세상에 없는 것을 설명해 주세요. 테스트와 파일, API를 연결해 작동하는 첫 결과물을 만들겠습니다.",
      "자세한 기획서가 없어도 괜찮습니다. 구상 중인 방향만 알려 주시면 빠르게 프로토타입을 만들고 차근차근 다듬어 가겠습니다.",
      "무엇을 이루고 싶은지 알려 주세요. 예제를 새롭게 조합하고 코드 조각을 다듬어, 깔끔한 커밋을 남기겠습니다."
    ],
    "teacher": [
      "파일, 개념, 오류에 관해 무엇이든 물어보세요. 해결 방법뿐 아니라 그 이유도 설명하고, 실제로 풀어 가는 예제를 보여 드리겠습니다.",
      "검토할 코드, 해결할 버그, 이해하고 싶은 개념을 알려 주세요. 한 단계씩 안내하겠습니다.",
      "문제를 알려 주세요. 작은 부분으로 나누어 하나씩 설명하고, 다음에는 혼자 해결할 수 있도록 도와드리겠습니다.",
      "함께 코드를 살펴보며 근본 원인을 찾고, 다음에도 바로 응용할 수 있도록 핵심 원리까지 확실히 정리해 드리겠습니다.",
      "주제를 알려 주시거나 코드 일부를 붙여넣어 주세요. 이해하기 쉬운 설명과 구조 정리, 연습 문제까지 함께 준비하겠습니다."
    ],
    "kawaii": [
      "버그나 파일 경로를 보내 주면 조심조심 고쳐 드릴게요. 테스트도, 변경 내용도, PR도 정성 가득! 반짝~",
      "무엇을 만들고 있는지 알려 주세요! 코드 정리도, 작은 도우미 함수도, 크고 무서운 저장소도 모두 좋아해요 (>w<)",
      "오류나 목표, 폴더 하나를 통째로 보내 줘도 좋아요. 애정을 담아 정리하고 커밋 메시지도 깔끔하게 남길게요!",
      "한 번에 하나씩, 깔끔하게! 테스트를 실행하고 파일을 고쳐서 코드 저장소를 다시 아늑하게 만들어 드릴게요 <3",
      "인사부터 해도 좋고 스택 트레이스를 보내 줘도 좋아요! 아무리 작은 일도, 아무리 복잡한 저장소도 괜찮아요. 함께 차근차근 풀어 봐요!"
    ],
    "catgirl": [
      "파일을 보내 주거나 버그를 콕 짚어 줘도 좋고, 코드 저장소를 던져 줘도 좋아냥. 실패한 테스트를 덥석 잡고 깔끔하게 고쳐 줄게냥~",
      "할 일을 알려 줘냥. 수정하고 테스트한 뒤 PR 위에서 골골송까지 불러 줄게냥. 조심해, 안 쓰는 import는 콕 물어 버린다냥!",
      "목표를 주면 코드 구석구석까지 쫓아갈게냥. 읽고, 고치고, 실행하는 동안에도 꼬리는 살랑살랑!",
      "오류나 계획을 보내 줘냥. 사냥하듯 조용하고 꼼꼼하게 버그를 잡을게. 가끔 신나서 우다다 달릴지도 몰라!",
      "한마디만 해 줘냥. 파일을 읽고 테스트를 실행한 다음, 네 브랜치에 웅크려 앉아 깔끔한 커밋을 남겨 줄게냥."
    ],
    "pirate": [
      "사냥감을 말해 보게. 버그든 새 기능이든 저주받은 테스트든 끝까지 쫓아가겠네, 친구! 전리품은 깔끔한 수정 내역이라네.",
      "항해 지도, 그러니까 코드를 보여 주게. 선체를 수리하고 테스트 대포를 쏜 다음, 말끔한 PR을 돛처럼 올리겠네!",
      "오류나 계획을 내놓게, 이 바다의 무법자여! 스택 트레이스의 항로를 따라가서 테스트 통과라는 보물을 가져오겠네.",
      "보물 지도의 X가 어디인지 알려 주게. 제대로 된 선원답게 질서를 지키며 읽고, 고치고, 커밋하겠네. 요호!",
      "버그나 코드 저장소 경로, 기상천외한 생각을 던져 보게. 문서를 샅샅이 뒤져 작동하는 코드를 싣고 돌아오겠네."
    ],
    "shakespeare": [
      "그대의 버그와 파일, 지친 테스트를 말해 주시오. 학자의 손길과 정직한 수정으로 바로잡으리다.",
      "그대를 괴롭히는 코드를 알려 주시오. 읽고 다듬어 더없이 정갈한 수정본을 내어 놓으리다.",
      "오류의 발자취든 그대의 꿈이든 보여 주시오. 파일을 누비고 테스트를 수행하여 누구나 알기 쉬운 말로 전하리다.",
      "그대가 바라는 바를 말해 주시오, 귀하신 분이여. 그대의 브랜치를 가지치기하고 버그를 이 왕국 밖으로 몰아내리다.",
      "뜻을 담은 한 줄이면 족하오. 읽고, 고치고, 변경을 기록하되 그대의 이력에는 흠을 남기지 않으리다."
    ],
    "surfer": [
      "파일이든 버그든 까다로운 스택 트레이스든 넘겨 줘. 파도 타듯 거뜬히 해결해 볼게. 수정은 깔끔하게, 테스트는 통과, 실수 없이!",
      "코드 저장소 경로나 골치 아픈 버그를 보내 줘. 가볍게 들어가서 깔끔하게 고치고 나오면 돼. 간단하지!",
      "새 기능, 코드 정리, 긴급 수정 중 어떤 느낌인지 알려 줘. 테스트하고 수정본을 준비할게. 너무 힘주지 말고 편하게 가자, 친구!",
      "큰 버그? 작은 오타? 전부 새로 쓰기? 어디인지 가리키기만 해. 코드는 내가 맡을 테니 너는 멋진 커밋을 보며 쉬어!",
      "할 일을 말해 줘, 바로 시작하자. 읽고, 고치고, 테스트해서 새벽 바다처럼 매끄러운 커밋을 남길게."
    ],
    "noir": [
      "무엇이 망가졌는지 말해 줘. 파일을 읽고 흔적을 찾아, 아침이 오기 전에 수정 내역을 책상 위에 놓아두지.",
      "네겐 버그가 있고, 내겐 인내심과 터미널이 있지. 사건을 맡겨 줘. 원인이 드러날 때까지 끝까지 파헤쳐 보지.",
      "스택 트레이스, 의심되는 파일, 단서가 될 내용을 보내 줘. 코드 구석구석을 살펴 진실을 밝혀내지.",
      "모든 버그는 흔적을 남기지. 코드 저장소와 단서 하나를 줘. 뒤를 밟고, 고치고, 사건을 종결하겠어.",
      "단순한 오타든 세그폴트든 엉망이 된 구조든, 나한테 맡겨. 깔끔하게 통과한 테스트로 보답하지."
    ],
    "uwu": [
      "고장 난 파일이나 하고 시픈 일을 보내 줘~ 읽고 고치고 테스트해서, 수정 내역에 쪼그만 발자국도 남길게 owo",
      "아무리 쪼끄만 일이라도 말해 줘~ 깔끔한 커밋이랑 살살 하는 리팩터링, 약속할게, 냐아~",
      "오류 메시지를 여기에 톡 놓아 줘! 범인을 찾아 고치고 테스트가 모두 방긋 웃게 해 줄게 owo",
      "코드 저장소 경로나 말썽쟁이 버그를 보내 주면 내가 챙겨 줄게 uwu. 나쁜 코드엔 으르렁, 너에겐 다정하게~",
      "테스트도 하고 파일도 고치고, PR도 열 수 이써. 한마디만 해 줘, 친구야 uwu"
    ],
    "philosopher": [
      "지금 어떤 문제로 고민하고 계신가요? 상황을 알려 주시면 본질과 원인, 해결책을 함께 짚어 보겠습니다.",
      "모든 버그는 탐구의 출발점입니다. 질문해 주시면 원인을 추론해 답과 수정안을 제안하겠습니다.",
      "무엇을 만들고 싶고, 무엇을 이해하고 싶으신가요? 가장 기본적인 원리부터 생각하고 코드를 수정한 뒤 테스트로 확인하겠습니다.",
      "원하시는 결과를 알려 주세요. 파일과 테스트, 문서를 두루 살피며 목표에 다가가고, 과정에서 확인한 내용도 함께 공유하겠습니다.",
      "파일 경로든 풀리지 않는 문제든, 고민 중인 설계 원칙이든 편하게 알려 주세요. 로직을 차근차근 분석해 수정안을 제안하고, 변경 이유도 명확히 설명하겠습니다."
    ],
    "hype": [
      "버그든 코드 저장소든 엄청난 새 기능 아이디어든 보내 줘! 완전히 집중했어. 수정은 깔끔하게! 테스트는 통과! 바로 지금!",
      "할 일을 맡기고 지켜봐! 파일 분석부터 테스트, PR까지 한 번에 끝내 줄게. 오늘 제대로 해내자!",
      "가장 골치 아픈 버그를 가져와! 온 힘을 다해 읽고, 고치고, 테스트하고, 변경을 기록할게. 가 보자!",
      "할 일을 말해 줘! 파일을 빠르게 훑고 실패한 테스트까지 말끔히 해결해서 완벽한 커밋을 남길게. 바로 가 보자!",
      "작은 오타든 대대적인 코드 정리든 상관없어! 오늘은 깔끔하게 완성한다. 할 일을 말해 줘, 바로 시작하자!"
    ],
    "none": [
      "질문하거나, 오류를 붙여넣거나, 코드 저장소를 알려 주세요. 코드를 읽고 도구를 실행해 작업을 완성하도록 도와드릴 수 있습니다.",
      "할 일을 편하게 설명해 주세요. 적절한 도구를 고르고 계획을 설명하며, 위험이 따르는 단계에서는 먼저 확인하겠습니다.",
      "파일 경로, 트레이스백, 아직 정리되지 않은 아이디어를 보내 주세요. 내용을 살펴보고 다음 단계를 제안하며, 변경을 되돌릴 수 있도록 하겠습니다.",
      "코드 저장소 검색, 파일 수정, 테스트 실행, PR 생성까지. 목표를 알려 주시면 반복적인 작업은 제가 맡겠습니다.",
      "작업, 질문, 코드 일부를 입력해 주세요. 대화 내용을 기억하고 출처를 밝히며, 확실하지 않을 때는 질문하겠습니다."
    ]
  },
  custom: label => [
    "작업, 파일, 아직 정리되지 않은 아이디어를 보내 주세요. 설정하신 말투를 따르며, 이 코드 저장소에 맞게 작업하겠습니다.",
    "관련 내용이나 막힌 부분을 알려 주세요. 설정하신 성격에 맞춰 도와드리겠습니다.",
    "문제, 파일, 아이디어를 보내 주세요. 설정하신 성격에 맞춰 진행하겠습니다.",
    "할 일을 여기에 적어 주세요. 코드 저장소의 실제 내용을 바탕으로 작업하겠습니다.",
    `관련 내용을 알려 주시면 ${label} 모드로 답변하겠습니다.`
  ]
}

const translations = {
  assistant: {
    catalogInstall: {
      serverNotConnected: (server, reason) => `${server} MCP 서버가 연결되지 않았습니다${reason ? `: ${reason}` : ''}`
    },
    thread: {
      errorCodes: {
        context_overflow: {
          body: (_provider, model) =>
            `대화가 ${model ? `${model}의` : '모델의'} 컨텍스트 창을 넘었습니다. 계속하려면 대화를 압축하세요.`
        },
        data_policy_denied: {
          body: (provider, model) =>
            `이 대화에는 연결된 앱의 결과가 들어 있습니다. ${provider}의 ${theModel(model, '은')} 사용자의 데이터를 학습에 사용할 수 있어 Hermes가 보내지 않았습니다. 학습에 사용하지 않는 모델을 선택하거나 새 대화를 시작하세요.`
        },
        model_not_found: {
          body: (provider, model) =>
            `${provider}에서 내 계정에 ${theModel(model, '을')} 제공하지 않습니다. 다른 모델을 선택하세요.`,
          title: (_provider, model) => `${theModel(model, '을')} 사용할 수 없습니다`
        },
        provider_policy_blocked: {
          title: (provider, model) => `${provider} 설정으로 ${theModel(model, '이')} 차단되었습니다`
        },
        truncated: {
          body: (_provider, model) =>
            `${theModel(model, '이', '모델')} 응답을 끝내기 전에 멈췄습니다. 멈춘 지점부터 이어가려면 '계속'을 선택하세요.`
        },
        upstream_rate_limit: {
          body: (provider, model) =>
            `${theModel(model, '이')} ${provider}의 상위 제공업체에서 요청 한도에 걸렸습니다. 내 계정의 한도에 걸린 것은 아닙니다. 잠시 후 다시 시도하세요.`,
          title: (_provider, model) => `지금 ${model || '이 모델'}에 요청이 몰리고 있습니다`
        }
      },
      errorRetryScheduled: (time, wait) => `${time}에 다시 시도 — ${koreanTime(wait)} 남음`,
      errorSwitchToModel: (model, note) => (note ? `${model} 모델로 전환(${note})` : `${model} 모델로 전환`),
      thoughtFor: duration => `${koreanTime(duration)} 동안 생각함`,
      turnDuration: duration => `이번 응답에 ${koreanTime(duration)} 걸림`,
      // The names of the apps, already joined ("Gmail, Slack"), or nothing.
      work: {
        connected: names => (names ? `${names} 연결됨` : '연결됨'),
        couldNotConnect: names => (names ? `${names} 연결 실패` : '연결 실패'),
        skipped: names => (names ? `${names} 건너뜀` : '건너뜀')
      },
      workedFor: duration => `${koreanTime(duration)} 동안 작업함`
    }
  },
  commandCenter: {
    pets: {
      toggleFailed: enabled => `펫을 ${enabled ? '켜지' : '끄지'} 못했습니다`
    }
  },
  composer: {
    announceListening: agent => `${agentIs(agent)} 듣고 있습니다`,
    announceTalking: agent => `${agentIs(agent)} 말하고 있습니다`,
    hermesListening: agent => `${agentIs(agent)} 듣는 중…`,
    hermesMuted: agent => `${agentIs(agent)} 음소거되었습니다`,
    hermesTalking: agent => `${agentIs(agent)} 말하는 중…`,
    switchProfileFailed: agent => `${toAgent(agent)} 전환하지 못했습니다`,
    switchingProfile: agent => `${toAgent(agent)} 전환하는 중…`,
    wakeWordHint: phrase => `${quoted(phrase, '“', '”')} 말하면 시작합니다`,
    voiceAccessNous: held =>
      held ? 'Nous 크레딧: 사용 가능(유료 Nous 계정)' : 'Nous 크레딧: 사용할 수 없음(유료 Nous 계정 필요)',
    followUpPlaceholders: [
      '후속 메시지 보내기',
      '컨텍스트 더 추가하기',
      '요청 다듬기',
      '다음은 무엇을 할까요?',
      '계속 이어가기',
      '한 걸음 더 나아가기',
      '조정하거나 계속하기'
    ],
    newSessionPlaceholders: [
      '무엇을 만들어 볼까요?',
      '에이전트에게 작업 맡기기',
      '무슨 생각을 하고 계신가요?',
      '필요한 것을 설명해 주세요',
      '무엇부터 해결할까요?',
      '무엇이든 물어보세요',
      '목표부터 정해 보세요'
    ],
    portalPlaceholders: [
      agent => `${agent}에게 무엇이든 물어보세요`,
      agent => `${agent}에게 작업 맡기기`,
      agent => `${agent}에게 맡길 루틴 만들기`
    ]
  },
  connectorsPage: {
    tools: {
      conflictBody: (theyOff, theyOn) => {
        const kept = '내 편집 내용은 화면에 그대로 있으며, 아무것도 저장되지 않았습니다.'

        if (theyOff > 0 && theyOn > 0) {
          return `다른 사람이 내가 켜 둔 도구 ${theyOff}개를 끄고, 내가 끈 도구 ${theyOn}개를 켜 두었습니다. ${kept}`
        }

        if (theyOff > 0) {
          return `다른 사람이 내가 켜 둔 도구 ${theyOff}개를 껐습니다. ${kept}`
        }

        if (theyOn > 0) {
          return `다른 사람이 내가 끈 도구 ${theyOn}개를 켜 두었습니다. ${kept}`
        }

        return kept
      },
      footerDirty: (off, backOn) => {
        if (!backOn) return `도구 ${off}개 끔`
        return off ? `도구 ${off}개 끔, ${backOn}개 다시 켬` : `도구 ${backOn}개 다시 켬`
      }
    }
  },
  cron: {
    control: {
      lastCancelled: reason => (reason ? `마지막 실행이 중지됨: ${reason}` : '마지막 실행이 중지됨')
    }
  },
  desktop: {
    machineUnreachable: machine => `${machine || '컴퓨터'}에 연결할 수 없습니다`,
    yoloSystem: active => `이 대화에서 YOLO를 ${active ? '켰습니다' : '껐습니다'}`
  },
  freePlanLimit: {
    body: time =>
      (time ? `무료 사용량은 ${time}에 초기화됩니다. ` : '') +
      '요금제는 월 $20부터이며, 모든 모델에 쓸 수 있는 기본 제공 사용량과 컴퓨터가 꺼져 있어도 계속 작동하는 클라우드 Hermes가 포함됩니다.',
    status: time => (time ? `무료 한도 도달 · ${time}에 초기화` : '무료 한도 도달')
  },
  freeTier: {
    busyBody: wait =>
      `Nous 서비스가 혼잡해 Hermes가 로그인을 완료하지 못했습니다. ${koreanWait(wait)} 후에 다시 시도하세요. 그동안 대화는 그대로 유지됩니다.`,
    setupFailed: {
      rateLimited: wait =>
        `지금 시작하는 사용자가 많아 Hermes가 ${koreanWait(wait)} 후에 다시 시도합니다. 무료로 로그인하면 기다리지 않아도 됩니다.`
    }
  },
  install: {
    testSucceeded: (baseUrl, version) => `${baseUrl}에 연결했습니다${version ? `(${version})` : ''}.`
  },
  intro: INTRO,
  messaging: {
    platformDisabled: platform => `${named(platform, '를', '플랫폼')} 껐습니다`,
    platformEnabled: platform => `${named(platform, '를', '플랫폼')} 켰습니다`,
    telegramQr: {
      expiresIn: time => `${koreanTime(time)} 후 만료`
    },
    waitingSince: minutes => (minutes < 1 ? '방금' : `${minutes}분 전`)
  },
  modelPicker: {
    resetsIn: duration => `${koreanTime(duration)} 후 초기화`
  },
  notifications: {
    errors: {
      errorPage: status =>
        status === null
          ? '서버에서 오류를 반환했습니다. 다시 시도하세요.'
          : `서버에서 오류(${status})를 반환했습니다. 다시 시도하세요.`
    },
    voice: {
      authFallbackToNous: (engine, account, vendor, fromKey) =>
        `${fromKey ? `${vendor} API 키` : `${account} 요금제`}로 ${engine} 통화를 시작하지 못해, 이번 통화는 Nous 크레딧으로 진행합니다(초 단위 과금).`,
      promptApproval: what =>
        `Hermes가 다음 작업을 하려고 합니다: ${koreanRequest(what)}. 진행할까요? 영어로 yes 또는 no라고 답하거나 화면에서 선택해 주세요.`,
      sayStopToEnd: phrase => `음성 대화를 끝내려면 ${quoted(phrase, '“', '”')} 말하세요.`,
      subscriptionRefused: (engine, account, vendor, hasKey) =>
        `${account} 요금제로 ${engine} 통화를 시작하지 못했습니다. 음성 제공량을 모두 썼거나 음성이 포함되지 않은 요금제입니다. ` +
        (hasKey
          ? `계속 대화하려면 ${engine}의 실행 방식을 ${vendor} API 키로 바꾸세요.`
          : `계속 대화하려면 ${vendor} API 키를 추가하세요.`)
    }
  },
  preview: {
    noInlineBody: mimeType => `${mimeType ? `${mimeType} 형식은` : '이 파일 형식은'} 그래도 컨텍스트로 첨부할 수 있습니다.`,
    web: {
      finishedRestarting: message => `에이전트가 미리보기 서버를 다시 시작했습니다${message ? `: ${message}` : ''}`,
      loadFailedConsole: (code, message) => `불러오기 실패${code ? `(${code})` : ''}: ${message}`
    }
  },
  profiles: {
    switchToProfile: agent => `${toAgent(agent)} 전환`
  },
  promptNotices: {
    desktopCommands: {
      restored: hash => (hash ? `체크포인트(${hash})를 복원했습니다.` : '체크포인트를 복원했습니다.')
    },
    sessionCommands: {
      titleSet: (title, queued) => `대화 제목을 설정했습니다: ${title}${queued ? '(대화가 시작되면 적용됩니다)' : ''}`
    }
  },
  settings: {
    backup: {
      pitchPoints: [
        '항상 실행: 컴퓨터가 절전 모드이거나 꺼져 있어도 에이전트가 계속 작업하고 응답하며 루틴을 실행합니다.',
        '모바일 앱에서도 그대로: 휴대폰에서도 같은 에이전트로 지난 대화를 이어갈 수 있습니다.',
        '어디서나 같은 에이전트: 데스크톱, 웹, 모바일이 모두 한곳에 연결됩니다.',
        '지금 쓰는 에이전트는 그대로: 옮기지 않고 복사합니다.'
      ],
      keeps: ['Nous Portal 로그인', '모델 및 제공업체', 'Hermes Cloud 도구', '스케줄러 설정'],
      replaces: ['메모리', '페르소나', '스킬', '대화', '루틴', '설정', 'API 키 및 로그인 정보']
    },
    billing: {
      charge: {
        added: amount => (amount ? `$${amount} 크레딧이 추가되었습니다.` : '크레딧이 추가되었습니다.')
      },
      errors: {
        rateLimited: {
          message: mins =>
            mins > 0
              ? `🟡 지금 결제 요청이 너무 많습니다(약 ${mins}분 후 다시 시도하세요). 결제 실패가 아닙니다.`
              : '🟡 지금 결제 요청이 너무 많습니다. 결제 실패가 아닙니다.'
        },
        stripeUnavailable: {
          message: mins =>
            mins > 0
              ? `Stripe에 문제가 있습니다 — 약 ${mins}분 후 다시 시도하세요.`
              : 'Stripe에 문제가 있습니다 — 잠시 후 다시 시도하세요.'
        }
      },
      plan: {
        effectScheduled: (targetName, effectiveAt, creditsDelta) =>
          `${targetName} 요금제로 변경 — ${effectiveAt}에 적용됩니다. 지금은 결제되지 않으며 그때까지 현재 요금제가 유지됩니다.${creditsDelta ? ` 월간 크레딧 변경: ${creditsDelta}.` : ''}`
      },
      state: {
        usage: {
          window: {
            captionResetsIn: duration => `${koreanTime(duration)} 후 초기화`
          }
        }
      }
    },
    gateway: {
      connectedTo: (baseUrl, version) => `${baseUrl}에 연결했습니다${version ? ` · Hermes ${version}` : ''}`,
      webAccess: {
        startElapsed: time => `${koreanTime(time)} 지남`
      }
    },
    localModels: {
      deleted: model => `${named(model, '를', '모델')} 삭제했습니다`,
      downloadEtaHours: (hours, minutes) => (minutes ? `${hours}시간 ${minutes}분` : `${hours}시간`)
    },
    mcp: {
      capabilitySummary: (tools, prompts, resources) =>
        `${[
          `도구 ${tools}개`,
          ...(prompts ? [`프롬프트 ${prompts}개`] : []),
          ...(resources ? [`리소스 ${resources}개`] : [])
        ].join(', ')} 켜짐`
    },
    model: {
      moaReferenceToggle: (enabled, index) => `참조 ${index} ${enabled ? '끄기' : '켜기'}`
    },
    plugins: {
      installModal: {
        partialInstall: sha =>
          `이 플러그인은 일부만 설치되었습니다. 에이전트 구성 요소는 ${sha ? `커밋 ${sha} 기준으로 ` : ''}설치되었지만, 검토한 이후 저장소가 변경되어 데스크톱 구성 요소는 설치하지 못했습니다. 표시된 버전으로 두 구성 요소를 모두 교체하려면 '고급'에서 '강제 재설치'를 켜세요. 에이전트 구성 요소만 유지하려면 '취소'를 선택하세요.`,
        reviewedPin: sha => (sha ? `검토한 고정 커밋 ${sha}` : '검토한 고정 커밋'),
        serverNotConnected: (server, reason) =>
          `${server} MCP 서버가 연결되지 않았습니다${reason ? `: ${reason}` : '.'}`,
        skillsReady: names => (names.length === 1 ? `스킬 ${names[0]} 준비됨` : `스킬 ${names.length}개 준비됨`),
        sourceMoved: sha =>
          sha
            ? `검토한 이후 저장소가 변경되었습니다. 설치하기 전에 새 버전(커밋 ${sha})을 검토하세요.`
            : '검토한 이후 저장소가 변경되었습니다. 새 버전을 읽는 중…'
      }
    },
    sessions: {
      defaultDirUpdated: shortcut =>
        `기본 프로젝트 폴더를 변경했습니다. 새 대화${shortcut ? `(${shortcut})` : ''}를 시작하면 적용됩니다.`
    },
    toolsets: {
      webCapabilitySelectedMessage: (provider, capability) =>
        `이제 웹 ${koreanWord(capability)} 작업은 ${provider}에서 처리합니다.`
    },
    uninstallSection: {
      confirmBody: what => `${named(what, '를', '항목')} 제거합니다. 이 작업은 되돌릴 수 없습니다.`
    }
  },
  shell: {
    modelMenu: {
      limitedTip: (provider, time) =>
        time
          ? `${provider}의 사용 한도에 도달했습니다. ${time}에 초기화되며, 그 이후에 사용할 모델은 지금도 선택할 수 있습니다.`
          : `${provider}의 사용 한도에 도달했습니다. 초기화된 후에 사용할 모델은 지금도 선택할 수 있습니다.`,
      priceTitle: (input, output, cache) =>
        `100만 토큰당 입력 ${input} · 출력 ${output}` + (cache ? ` · 캐시 읽기 ${cache}` : ''),
      signInExpired: provider => (provider ? `${provider} 로그인이 만료되었습니다` : '로그인이 만료되었습니다'),
      usageLeft: (percent, time) => (time ? `${percent}% 남음 · 초기화: ${time}` : `${percent}% 남음`),
      usageWindow: (label, percent, time) =>
        time ? `${label}: ${percent}% 남음, 초기화: ${time}` : `${label}: ${percent}% 남음`
    },
    statusbar: {
      contextUsagePanel: {
        allowance: {
          resetsIn: duration => `${koreanTime(duration)} 후 초기화`
        }
      },
      planUsageTitle: (used, resetsIn) =>
        `요금제 사용량 중 ${used} 사용${resetsIn ? ` · ${koreanTime(resetsIn)} 후 초기화` : ''} · 결제 열기`
    }
  },
  sidebar: {
    projects: {
      branchOff: () => ({ after: '에서 새 브랜치', before: '' }),
      toggle: (label, open) => `${label} 대화 ${open ? '표시' : '숨기기'}`
    }
  },
  skills: {
    emptyNoneAvailable: noun => `${koreanWord(noun)}: 아직 사용할 수 있는 항목이 없습니다.`,
    emptyNoneFound: noun => `${koreanWord(noun)}: 찾을 수 없습니다`,
    hub: {
      installBlockedMessage: (findings, unverified) =>
        `보안 검사에서 검토가 필요한 ${findings > 0 ? `항목 ${findings}개가` : '위험한 패턴이'} 발견되었${unverified ? '으며, 이 스킬의 출처는 검증되지 않았습니다' : '습니다'}. 제작자를 신뢰할지 결정하기 전에 검사 결과를 읽어 보세요.`,
      resultCount: (count, ms) => `결과 ${count}개${ms !== null ? `(${ms}ms)` : ''}`
    },
    plugins: {
      catalogProvenance: sha => `Hermes 카탈로그에서 설치했습니다${sha ? `(고정 커밋 ${sha})` : ''}.`,
      updateAllDone: (updated, review, failed) => {
        const results = [
          ...(updated ? [`${updated}개를 업데이트했습니다`] : []),
          ...(review ? [`${review}개는 검토가 필요합니다`] : []),
          ...(failed ? [`${failed}개는 업데이트하지 못했습니다`] : [])
        ]
        return results.length ? `플러그인 ${results.join('. ')}${results.length > 1 ? '.' : ''}` : '업데이트한 플러그인이 없습니다'
      }
    },
    toggleToolset: (label, enabled) => `${label} 도구 모음 ${enabled ? '켜기' : '끄기'}`
  },
  statusStack: {
    coding: {
      revertAllCount: (count, newFolders) =>
        newFolders > 0
          ? `새 폴더 ${newFolders}개와 그 안의 모든 내용을 포함해 변경 사항 ${count ?? 0}개를 버립니다.`
          : `변경 사항 ${count ?? 0}개를 버립니다.`
    },
    control: {
      gateLastExit: code => (code === null ? '대기 중' : `종료 코드: ${code}`),
      heartbeatNext: time => `다음 실행까지 ${koreanTime(time)}`,
      loopNext: time => `다음 실행까지 ${koreanTime(time)}`
    }
  },
  ui: {
    sidebar: {
      toggle: open => `사이드바 ${open ? '표시' : '숨기기'}`
    }
  },
  updates: {
    wait: {
      pillHint: count => (count > 0 ? `대기 중 · ${count}` : '대기 중'),
      waitingCountdown: remaining => `대기 시간: ${koreanTime(remaining)} 남음`
    }
  },
  webhooks: {
    createFailed: detail => (detail ? `만들지 못했습니다: ${detail}` : '웹훅을 만들지 못했습니다'),
    toggleFailed: (name, enabled) => `“${name}” 웹훅을 ${enabled ? '켜지' : '끄지'} 못했습니다`
  }
}

export default {
  id: 'hermes-lang-ko-plus',
  name: '한국어 언어 팩 (hermes-lang-ko-plus)',
  register(ctx) {
    ctx.i18n.registerAppLocale('ko', {
      endonym: '한국어',
      englishName: 'Korean',
      rtl: false,
      translations
    })

    // The style only changes where lines break and one font. Hermes unloads everything a plugin registered
    // when its register() throws, so a page that cannot take the style must not cost the translations above.
    try {
      const style = document.createElement('style')
      style.textContent = LINE_BREAKS + LABEL_FONT
      document.head.append(style)
      // Runs when the plugin is turned off, updated or reloaded.
      ctx.onDispose?.(() => style.remove())
    } catch (error) {
      console.warn('[hermes-lang-ko-plus] The style was not added.', error)
    }
  }
}

