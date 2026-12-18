/**
 * hermes-lang-ko-plus: Desktop half of the Korean language pack.
 *
 * locales/ko.desktop.yaml carries every plain-text string. YAML cannot express
 * the entries that Hermes Desktop keeps as functions with branches (optional
 * arguments, on/off wording), as arrays (rotating placeholders) or as nested
 * tables (the chat intro lines per personality). This file registers exactly
 * those entries for `ko` and nothing else: no key here is also in the YAML, so
 * the two halves never compete.
 *
 * It also adds one style element with one rule, so that Korean lines break
 * between words (LINE_BREAKS below). Nothing else: no network, no storage, no
 * imports, and no other access to the page.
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

const HANGUL_FIRST = 0xac00
const HANGUL_LAST = 0xd7a3

/** Final consonant index of the last syllable: 0 = none, -1 = not Hangul. */
function finalConsonant(word) {
  const text = String(word)
  const code = text.charCodeAt(text.length - 1)

  return code >= HANGUL_FIRST && code <= HANGUL_LAST ? (code - HANGUL_FIRST) % 28 : -1
}

/** `word` + the particle that fits it; the dual form when the ending is not Hangul. */
function withParticle(word, afterConsonant, afterVowel, dual) {
  const final = finalConsonant(word)

  if (final < 0) {
    return `${word}${dual}`
  }

  return `${word}${final === 0 ? afterVowel : afterConsonant}`
}

const subject = word => withParticle(word, '이', '가', '이(가)')
const object = word => withParticle(word, '을', '를', '을(를)')
const topic = word => withParticle(word, '은', '는', '은(는)')
const together = word => withParticle(word, '과', '와', '와(과)')

/** `(으)로`: a final ㄹ (index 8) takes 로, like a vowel. */
function toward(word) {
  const final = finalConsonant(word)

  if (final < 0) {
    return `${word}(으)로`
  }

  return `${word}${final === 0 || final === 8 ? '로' : '으로'}`
}

const INTRO = {
  stock: {
    "helpful": [
      "코드 저장소 열기, 테스트 실행, 버그 수정, PR 초안 작성까지 맡겨 주세요. 각 단계를 함께 진행하겠습니다.",
      "파일을 알려 주시거나 오류를 붙여넣고, 무엇을 만들고 있는지 설명해 주세요. 그다음은 제가 이어서 도와드리겠습니다.",
      "변경 내용 검토, 전체 테스트 실행, 함수 설명 등을 요청해 보세요. 코드에 관해 무엇이든 물어보셔도 좋습니다.",
      "파일 수정, 명령어 실행, 웹 검색부터 까다로운 오류 해결까지 도와드릴 수 있습니다. 할 일을 설명해 주세요.",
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
      "파일 시스템, 터미널, Git, 브라우저, 검색 도구를 사용할 수 있습니다. 원하는 변경을 설명하면 diff와 테스트 결과를 보여 드립니다."
    ],
    "creative": [
      "무엇을 만들어 볼까요? 아이디어, 반쯤 고장 난 함수, 혹은 꿈을 적어 주세요. 함께 구체적인 모습으로 그려 보겠습니다.",
      "새 기능, 리팩터링, 엉뚱한 프로토타입까지 작은 영감 하나만 주세요. 실제로 실행할 수 있는 코드로 만들어 보겠습니다.",
      "아직 세상에 없는 것을 설명해 주세요. 테스트와 파일, API를 연결해 작동하는 첫 결과물을 만들겠습니다.",
      "자세한 설계서가 없어도 괜찮아요. 만들고 싶은 것을 알려 주세요. 빠르게 시도하고 차근차근 다듬으며 새로운 가능성을 찾아보겠습니다.",
      "무엇을 이루고 싶은지 알려 주세요. 예제를 새롭게 조합하고 코드 조각을 다듬어, 깔끔한 커밋을 남기겠습니다."
    ],
    "teacher": [
      "파일, 개념, 오류에 관해 무엇이든 물어보세요. 해결 방법뿐 아니라 그 이유도 설명하고, 실제로 풀어 가는 예제를 보여 드리겠습니다.",
      "검토할 코드, 해결할 오류, 이해하고 싶은 개념을 알려 주세요. 한 단계씩 안내하겠습니다.",
      "문제를 알려 주세요. 작은 부분으로 나누어 하나씩 설명하고, 다음에는 혼자 해결할 수 있도록 도와드리겠습니다.",
      "함께 코드를 읽고 근본 원인을 찾아보겠습니다. 다음에도 활용할 수 있도록 원리를 이해하는 틀을 세워 드리겠습니다.",
      "주제를 알려 주시거나 코드 일부를 붙여넣으세요. 쉬운 설명과 말로 풀어 쓴 구조도, 연습할 질문을 준비하겠습니다."
    ],
    "kawaii": [
      "오류나 파일 경로를 보내 주면 조심조심 고쳐 드릴게요. 테스트도, 변경 내용도, PR도 정성 가득! 반짝~",
      "무엇을 만들고 있는지 알려 주세요! 코드 정리도, 작은 도우미 함수도, 크고 무서운 저장소도 모두 좋아해요 (>w<)",
      "오류나 목표, 폴더 하나를 통째로 보내 줘도 좋아요. 애정을 담아 정리하고 커밋 메시지도 깔끔하게 남길게요!",
      "한 번에 하나씩, 깔끔하게! 테스트를 실행하고 파일을 고쳐서 코드 저장소를 다시 아늑하게 만들어 드릴게요 <3",
      "인사부터 해도 좋고 스택 트레이스를 보내 줘도 좋아요! 너무 작은 일도, 너무 복잡한 저장소도 없어요. 함께 차근차근 풀어 봐요!"
    ],
    "catgirl": [
      "파일을 보내 주거나 오류를 콕 짚어 줘도 좋고, 코드 저장소를 던져 줘도 좋아냥. 실패한 테스트를 덥석 잡고 깔끔하게 고쳐 줄게냥~",
      "할 일을 알려 줘냥. 수정하고 테스트한 뒤 PR 위에서 골골송까지 불러 줄게냥. 조심해, 안 쓰는 import는 콕 물어 버린다냥!",
      "목표를 주면 코드 구석구석까지 쫓아갈게냥. 읽고, 고치고, 실행하는 동안에도 꼬리는 살랑살랑!",
      "오류나 계획을 보내 줘냥. 사냥하듯 조용하고 꼼꼼하게 오류를 잡을게. 가끔 신나서 우다다 달릴지도 몰라!",
      "한마디만 해 줘냥. 파일을 읽고 테스트를 실행한 다음, 네 브랜치에 웅크려 앉아 깔끔한 커밋을 남겨 줄게냥."
    ],
    "pirate": [
      "사냥감을 말해 보게. 오류든 새 기능이든 저주받은 테스트든 끝까지 쫓아가겠네, 친구! 전리품은 깔끔한 수정 내역이라네.",
      "항해 지도, 그러니까 코드를 보여 주게. 선체를 수리하고 테스트 대포를 쏜 다음, 말끔한 PR을 돛처럼 올리겠네!",
      "오류나 계획을 내놓게, 이 바다의 무법자여! 스택 트레이스의 항로를 따라가서 테스트 통과라는 보물을 가져오겠네.",
      "보물 지도의 X가 어디인지 알려 주게. 제대로 된 선원답게 질서를 지키며 읽고, 고치고, 커밋하겠네. 요호!",
      "오류나 코드 저장소 경로, 기상천외한 생각을 던져 보게. 문서를 샅샅이 뒤져 작동하는 코드를 싣고 돌아오겠네."
    ],
    "shakespeare": [
      "그대의 오류와 파일, 지친 테스트를 말해 주시오. 학자의 손길과 정직한 수정으로 바로잡으리다.",
      "그대를 괴롭히는 코드를 알려 주시오. 읽고 다듬어 더없이 정갈한 수정본을 내어 놓으리다.",
      "오류의 발자취든 그대의 꿈이든 보여 주시오. 파일을 누비고 테스트를 수행하여 누구나 알기 쉬운 말로 전하리다.",
      "그대가 바라는 바를 말해 주시오, 귀하신 분이여. 그대의 브랜치를 가지치기하고 오류를 이 왕국 밖으로 몰아내리다.",
      "뜻을 담은 한 줄이면 족하오. 읽고, 고치고, 변경을 기록하되 그대의 이력에는 흠을 남기지 않으리다."
    ],
    "surfer": [
      "파일이든 오류든 거친 스택 트레이스든 던져 줘. 내가 그 파도를 타 볼게. 수정은 깔끔하게, 테스트는 통과, 넘어지는 일 없이!",
      "코드 저장소 경로나 골치 아픈 오류를 보내 줘. 함께 노를 저어 들어가 고치고 돌아오면 돼. 느긋하게 가자!",
      "새 기능, 코드 정리, 긴급 수정 중 어떤 느낌인지 알려 줘. 테스트하고 수정본을 준비할게. 너무 힘주지 말고 편하게 가자, 친구!",
      "큰 오류? 작은 오타? 전부 새로 쓰기? 어디인지 가리키기만 해. 코드는 내가 맡을 테니 너는 멋진 커밋을 보며 쉬어!",
      "할 일을 말해 줘, 바로 출발하자. 읽고, 고치고, 테스트해서 새벽 파도보다 매끄러운 커밋을 남길게."
    ],
    "noir": [
      "무엇이 망가졌는지 말해 줘. 파일을 읽고 흔적을 찾아, 아침이 오기 전에 수정 내역을 책상 위에 놓아두지.",
      "네겐 버그가 있고, 내겐 인내심과 터미널이 있어. 사건을 맡겨. 입을 열 때까지 파헤쳐 보지.",
      "스택 트레이스, 수상한 파일, 알리바이를 보내 줘. 코드 행간을 읽고 진실을 찾아 돌아오지.",
      "모든 오류는 흔적을 남기지. 코드 저장소와 단서 하나를 줘. 뒤를 밟고, 고치고, 사건을 종결하겠어.",
      "오타든 세그폴트든 속속들이 썩은 구조든, 열쇠를 넘겨. 깔끔하게 통과한 테스트를 들고 돌아오지."
    ],
    "uwu": [
      "고장 난 파일이나 하고 시픈 일을 보내 줘~ 읽고 고치고 테스트해서, 수정 내역에 쪼그만 발자국도 남길게 owo",
      "아무리 쪼끄만 일이라도 말해 줘~ 깔끔한 커밋이랑 살살 하는 리팩터링, 약속할게, 냐아~",
      "오류 메시지를 여기에 톡 놓아 줘! 범인을 찾아 고치고 테스트가 모두 방긋 웃게 해 줄게 owo",
      "코드 저장소 경로나 말썽쟁이 오류를 주면 내가 돌봐 줄게 uwu. 나쁜 코드엔 으르렁, 너에겐 다정하게~",
      "테스트도 하고 파일도 고치고, PR도 열 수 이써. 한마디만 해 줘, 친구야 uwu"
    ],
    "philosopher": [
      "어떤 문제를 마주하고 있나요? 설명해 주시면 그 형태와 원인, 해결책을 함께 살펴보겠습니다.",
      "모든 오류는 모습을 바꾼 질문입니다. 당신의 질문을 나눠 주세요. 읽고 추론하여 답과 수정안을 가져오겠습니다.",
      "무엇을 만들고 싶고, 무엇을 이해하고 싶으신가요? 가장 기본적인 원리부터 생각하고 코드를 수정한 뒤 테스트로 확인하겠습니다.",
      "바라는 결과를 설명해 주세요. 파일과 테스트, 문서를 따라가며 그 목표를 찾고, 도중에 알게 된 것을 전하겠습니다.",
      "경로 하나, 풀리지 않는 문제, 혹은 원칙을 나눠 주세요. 논리를 따라가며 변경을 제안하고, 각각의 수정에 이유를 밝히겠습니다."
    ],
    "hype": [
      "오류든 코드 저장소든 엄청난 새 기능 아이디어든 보내 줘! 완전히 집중했어. 수정은 깔끔하게! 테스트는 통과! 바로 지금!",
      "할 일을 던지고 내가 해내는 걸 봐! 파일 읽고, 테스트하고, PR까지! 오늘은 반드시 해내자, 친구!",
      "가장 골치 아픈 오류를 가져와! 온 힘을 다해 읽고, 고치고, 테스트하고, 변경을 기록할게. 가 보자!",
      "할 일을 말해 줘! 파일을 빠르게 훑고 실패한 테스트를 해결해서 멋진 변경 기록을 남길게. 출발, 출발!",
      "작은 오타든 대대적인 코드 정리든 상관없어! 오늘은 깔끔하게 완성한다. 할 일을 말해 줘, 바로 시작하자!"
    ],
    "none": [
      "질문하거나 오류를 붙여넣고, 코드 저장소를 알려 주세요. 코드를 읽고 도구를 실행해 작업을 완성하도록 도와드릴 수 있습니다.",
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
      serverNotConnected: (server, reason) => `MCP 서버 ${subject(server)} 연결되지 않았습니다${reason ? `: ${reason}` : ''}`
    },
    thread: {
      errorCodes: {
        context_overflow: {
          body: (_provider, model) =>
            `대화가 ${model ? `${model}의` : '모델의'} 컨텍스트 창을 넘었습니다. 계속하려면 대화를 압축하세요.`
        },
        data_policy_denied: {
          body: (provider, model) =>
            `이 대화에는 연결된 앱의 결과가 들어 있습니다. ${provider}의 ${topic(model || '이 모델')} 사용자의 데이터를 학습에 사용할 수 있어 Hermes가 보내지 않았습니다. 학습에 사용하지 않는 모델을 선택하거나 새 대화를 시작하세요.`
        },
        model_not_found: {
          body: (provider, model) =>
            `${provider}에서 내 계정에 ${object(model || '이 모델')} 제공하지 않습니다. 다른 모델을 선택하세요.`,
          title: (_provider, model) => `${object(model || '이 모델')} 사용할 수 없습니다`
        },
        provider_policy_blocked: {
          title: (provider, model) => `${provider} 설정으로 ${subject(model || '이 모델')} 차단되었습니다`
        },
        truncated: {
          body: (_provider, model) =>
            `${subject(model || '모델')} 응답을 끝내기 전에 멈췄습니다. 멈춘 지점부터 이어가려면 '계속'을 선택하세요.`
        },
        upstream_rate_limit: {
          body: (provider, model) =>
            `${topic(model || '이 모델')} 내 계정이 아니라 ${provider}의 상위 제공업체에서 요청이 제한되고 있습니다. 잠시 후 다시 시도하세요.`,
          title: (_provider, model) => `지금 ${model || '이 모델'}에 요청이 몰리고 있습니다`
        }
      },
      errorSwitchToModel: (model, note) => (note ? `${model} 모델로 전환(${note})` : `${model} 모델로 전환`)
    }
  },
  commandCenter: {
    pets: {
      toggleFailed: enabled => `펫을 ${enabled ? '켜지' : '끄지'} 못했습니다.`
    }
  },
  composer: {
    voiceAccessNous: held =>
      held ? 'Nous 크레딧: 사용 가능(유료 Nous 계정)' : 'Nous 크레딧: 사용 불가(유료 Nous 계정 필요)',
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
      agent => `${together(agent)} 루틴 만들기`
    ]
  },
  connectorsPage: {
    tools: {
      conflictBody: (theyOff, theyOn) => {
        const kept = '내 편집 내용은 화면에 그대로 있으며, 아무것도 저장되지 않았습니다.'

        if (theyOff > 0 && theyOn > 0) {
          return `다른 곳에서 내가 켜 둔 도구 ${theyOff}개를 끄고, 내가 끈 도구 ${theyOn}개를 켜 두었습니다. ${kept}`
        }

        if (theyOff > 0) {
          return `다른 곳에서 내가 켜 둔 도구 ${theyOff}개를 껐습니다. ${kept}`
        }

        if (theyOn > 0) {
          return `다른 곳에서 내가 끈 도구 ${theyOn}개를 켜 두었습니다. ${kept}`
        }

        return kept
      }
    }
  },
  cron: {
    control: {
      lastCancelled: reason => (reason ? `마지막 실행이 취소됨: ${reason}` : '마지막 실행이 취소됨')
    }
  },
  desktop: {
    yoloSystem: active => `이 대화의 YOLO ${active ? '켜짐' : '꺼짐'}`
  },
  freePlanLimit: {
    body: time =>
      (time ? `무료 사용량은 ${time}에 초기화됩니다. ` : '') +
      '요금제는 월 $20부터이며, 모든 모델에 쓸 수 있는 기본 제공 사용량과 컴퓨터가 꺼져 있어도 계속 작동하는 클라우드 Hermes가 포함됩니다.',
    status: time => (time ? `무료 한도 도달 · ${time}에 초기화` : '무료 한도 도달')
  },
  install: {
    testSucceeded: (baseUrl, version) => `${baseUrl}에 연결했습니다${version ? `(${version})` : ''}.`
  },
  intro: INTRO,
  messaging: {
    waitingSince: minutes => (minutes < 1 ? '방금' : `${minutes}분 전`)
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
        `${fromKey ? `${vendor} API 키` : `${account} 요금제`}로 ${engine} 통화를 할 수 없어, 이번 통화는 Nous 크레딧으로 진행합니다(초 단위 과금).`,
      subscriptionRefused: (engine, account, vendor, hasKey) =>
        `${account} 요금제로 ${engine} 통화를 시작하지 못했습니다. 음성 제공량을 모두 썼거나 음성이 포함되지 않은 요금제입니다. ` +
        (hasKey
          ? `계속 대화하려면 ${engine}의 실행 방식을 ${vendor} API 키로 바꾸세요.`
          : `계속 대화하려면 ${vendor} API 키를 추가하세요.`)
    }
  },
  preview: {
    noInlineBody: mimeType => `${topic(mimeType || '이 파일 형식')} 그래도 컨텍스트로 첨부할 수 있습니다.`,
    web: {
      finishedRestarting: message => `에이전트가 미리보기 서버를 다시 시작했습니다${message ? `: ${message}` : ''}`,
      loadFailedConsole: (code, message) => `불러오기 실패${code ? `(${code})` : ''}: ${message}`
    }
  },
  promptNotices: {
    desktopCommands: {
      restored: hash => (hash ? `체크포인트(${hash})를 복원했습니다.` : '체크포인트를 복원했습니다.')
    },
    sessionCommands: {
      titleSet: (title, queued) => `대화 제목 설정됨: ${title}${queued ? ' (대화가 시작되면 적용됩니다)' : ''}`
    }
  },
  settings: {
    backup: {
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
              ? `🟡 지금 결제 요청이 너무 많습니다(약 ${mins}분 후 다시 시도하세요). 결제 실패가 아닙니다.`
              : '🟡 지금 결제 요청이 너무 많습니다. 결제 실패가 아닙니다.'
        },
        stripeUnavailable: {
          message: mins =>
            mins > 0
              ? `Stripe에 문제가 있습니다 — 약 ${mins}분 후 다시 시도하세요`
              : 'Stripe에 문제가 있습니다 — 잠시 후 다시 시도하세요'
        }
      },
      plan: {
        effectScheduled: (targetName, effectiveAt, creditsDelta) =>
          `${toward(targetName)} 변경 — ${effectiveAt}에 적용됩니다. 지금은 결제되지 않으며 그때까지 현재 요금제가 유지됩니다.${creditsDelta ? ` 월간 크레딧 변경: ${creditsDelta}.` : ''}`
      }
    },
    gateway: {
      connectedTo: (baseUrl, version) => `${baseUrl}에 연결됨${version ? ` · Hermes ${version}` : ''}`
    },
    localModels: {
      downloadEtaHours: (hours, minutes) => (minutes ? `${hours}시간 ${minutes}분` : `${hours}시간`)
    },
    mcp: {
      capabilitySummary: (tools, prompts, resources) =>
        `${[
          `도구 ${tools}개`,
          ...(prompts ? [`프롬프트 ${prompts}개`] : []),
          ...(resources ? [`리소스 ${resources}개`] : [])
        ].join(', ')} 활성화됨`
    },
    model: {
      moaReferenceToggle: (enabled, index) => `참조 ${index} ${enabled ? '끄기' : '켜기'}`
    },
    plugins: {
      installModal: {
        partialInstall: sha =>
          `이 플러그인은 일부만 설치되었습니다. 에이전트 부분은 ${sha ? `커밋 ${sha} 기준으로 ` : ''}설치되었지만, 검토한 이후 저장소가 변경되어 데스크톱 부분은 설치하지 못했습니다. 표시된 버전으로 두 부분을 모두 교체하려면 '고급'에서 '강제 재설치'를 켜세요. 에이전트 부분만 유지하려면 '취소'를 선택하세요.`,
        reviewedPin: sha => (sha ? `검토한 고정 커밋 ${sha}` : '검토한 고정 커밋'),
        serverNotConnected: (server, reason) =>
          `MCP 서버 ${subject(server)} 연결되지 않았습니다${reason ? `: ${reason}` : '.'}`,
        skillsReady: names => (names.length === 1 ? `스킬 ${names[0]} 준비됨` : `스킬 ${names.length}개 준비됨`),
        sourceMoved: sha =>
          sha
            ? `검토한 이후 저장소가 변경되었습니다. 설치하기 전에 새 버전(커밋 ${sha})을 검토하세요.`
            : '검토한 이후 저장소가 변경되었습니다. 새 버전을 읽는 중…'
      }
    },
    sessions: {
      defaultDirUpdated: shortcut =>
        `기본 프로젝트 디렉터리를 변경했습니다. 새 대화${shortcut ? `(${shortcut})` : ''}를 시작하면 적용됩니다`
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
      planUsageTitle: (used, resetsIn) =>
        `요금제 사용량 중 ${used} 사용${resetsIn ? ` · ${resetsIn} 후 초기화` : ''} · 결제 열기`
    }
  },
  sidebar: {
    projects: {
      branchOff: () => ({ after: '에서 분기', before: '' }),
      toggle: (label, open) => `${label} 대화 ${open ? '표시' : '숨기기'}`
    }
  },
  skills: {
    hub: {
      installBlockedMessage: (findings, unverified) =>
        `보안 검사에서 검토가 필요한 ${findings > 0 ? `항목 ${findings}개가` : '위험한 패턴이'} 발견되었${unverified ? '으며, 이 스킬의 출처는 검증되지 않았습니다' : '습니다'}. 작성자를 신뢰할지 결정하기 전에 검사 결과를 읽어 보세요.`,
      resultCount: (count, ms) => `결과 ${count}개${ms !== null ? `(${ms}ms)` : ''}`
    },
    plugins: {
      catalogProvenance: sha => `Hermes 카탈로그에서 설치했습니다${sha ? `(고정 커밋 ${sha})` : ''}.`,
      updateAllDone: (updated, review, failed) =>
        `${updated}개 업데이트됨` + (review ? `, ${review}개 검토 필요` : '') + (failed ? `, ${failed}개 실패` : '')
    },
    toggleToolset: (label, enabled) => `${label} 도구 모음 ${enabled ? '켜기' : '끄기'}`
  },
  statusStack: {
    control: {
      gateLastExit: code => (code === null ? '대기 중' : `종료 코드: ${code}`)
    }
  },
  ui: {
    sidebar: {
      toggle: open => `사이드바 ${open ? '표시' : '숨기기'}`
    }
  },
  updates: {
    wait: {
      pillHint: count => (count > 0 ? `대기 중 · ${count}` : '대기 중')
    }
  },
  webhooks: {
    toggleFailed: (name, enabled) => `"${name}" 웹훅을 ${enabled ? '켜지' : '끄지'} 못했습니다`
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

    // The style only changes where lines break. Hermes unloads everything a plugin registered when
    // its register() throws, so a page that cannot take the style must not cost the translations above.
    try {
      const style = document.createElement('style')
      style.textContent = LINE_BREAKS
      document.head.append(style)
      // Runs when the plugin is turned off, updated or reloaded.
      ctx.onDispose?.(() => style.remove())
    } catch (error) {
      console.warn('[hermes-lang-ko-plus] The line-break style was not added.', error)
    }
  }
}

