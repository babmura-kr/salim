/* ============================================================
   햄찌 볼주머니 🐹 — 내용(데이터) 파일
   ------------------------------------------------------------
   디자인(index.html)은 그대로 두고, 이 파일만 고치면 페이지가
   바뀝니다. 고친 뒤 GitHub에 올리면 1~2분 안에 반영돼요.

   1) 새 영상 + 쿠팡 링크 추가  →  SALIM.videos 맨 위(또는 맨 아래)에
      { ... } 한 덩어리를 복사해서 채워 넣으세요.
      items 안의 상품마다 link(쿠팡파트너스 링크)를 넣으면 됩니다.
   2) 물건 목록에 링크 달기     →  SALIM.items 의 해당 항목에
      link: "https://link.coupang.com/a/...."  한 줄만 추가하세요.
      link가 없으면 자동으로 "링크 준비 중"으로 보여요.
   3) 자주 묻는 살림 팁 수정    →  SALIM.faqs 를 고치세요.

   카테고리(cat)는 아래 다섯 가지 중 하나만 씁니다:
     "청소·욕실" / "정리·수납" / "주방·세탁" / "방한·생활가전" / "자취방 구석구석" / "볼주머니 재료·도구"

   문장 안에 큰따옴표(")를 쓸 때는 \" 처럼 앞에 역슬래시를 붙이거나
   '작은따옴표'로 감싸 주세요. 쉼표(,)를 빼먹으면 페이지가 안 보여요. */

window.SALIM = {
  /* 사이트 공통 */
  site: {
    brand: "햄찌 볼주머니",
    handle: "@hamzzi_living",
    youtube: "https://www.youtube.com/@hamzzi_living",
    updated: "2026-12-24",
    videoNote: "새 영상이 올라오면 영상 속 햄찌네 물건을 여기에 한 칸씩 모아둘게요."
  },

  /* ---------- 영상 속 햄찌네 물건 (맨 위가 가장 최신 영상) ---------- */
  /* 새 영상이 올라오면 아래 형식으로 한 칸 추가하세요.
    {
      title: "영상 제목",
      desc: "한 줄 소개",
      youtube: "https://www.youtube.com/shorts/영상ID",
      kicker: "",
      items: [
        { initial: "곰", name: "상품 이름", price: "9,900원", link: "https://link.coupang.com/a/...." }
      ]
    }
  */
  videos: [
    {
      title: "3번 · 냉장고 옆 15cm 틈새에 쏙! 코멧 4단 트롤리, 햄찌가 밀어 넣었어요",
      desc: "냉장고 옆 좁은 틈새에 쏙 들어가는 코멧 트롤리예요.",
      youtube: "https://youtube.com/shorts/TOWsMs6bhCA",
      kicker: "3번",
      items: [
        { initial: "트", name: "코멧 15cm 틈새 4단 트롤리", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/640x640ex/image/retail/images/13836759707743-a28749bd-0446-499c-8837-66b4e79c48b9.jpg", price: "11,990원", link: "https://link.coupang.com/a/jGWrM9tW32" }
      ]
    },
    {
      title: "2번 · 냉장고에 착 붙는 코멧 자석 선반, 햄찌가 붙여봤어요",
      desc: "냉장고에 착 붙는 코멧 자석 선반이에요.",
      youtube: "https://youtube.com/shorts/qfcH2zXuuUM",
      kicker: "2번",
      items: [
        { initial: "선", name: "코멧 냉장고 자석 선반", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/1491996967601259-3c89a528-ba11-46d0-b4a7-72d782eb6420.jpg", price: "5,990원", link: "https://link.coupang.com/a/jGWo73knw4" }
      ]
    },
    {
      title: "1번 · 화장실 타일 틈새 곰팡이, 햄찌가 쓱쓱 닦았어요",
      desc: "타일 틈새 청소솔로 쓱쓱 닦는 햄찌 1편이에요.",
      youtube: "https://youtube.com/shorts/yJDI2VMx2l4",
      kicker: "1번",
      items: [
        { initial: "솔", name: "모나코올리브 V컷팅 틈새 청소솔 화이트 2개", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/69311732153445-29d99264-66ef-4f10-89c1-a1b1d62a3dfb.png", price: "4,900원", link: "https://link.coupang.com/a/jGPzeeFUho" }
      ]
    }
  ],

  /* ---------- 볼주머니 구경 ---------- */
  items: [
    /* 청소·욕실 */
    { cat: "청소·욕실", name: "욕실 곰팡이 제거 젤", badge: "자취 필수", tip: "실리콘 줄눈에 낀 검은 곰팡이에 젤처럼 발라 두면 문지르지 않아도 깔끔해져요." },
    { cat: "청소·욕실", name: "실리콘 배수구 트랩", badge: "머리카락 싹", tip: "배수구에 끼워 두기만 하면 머리카락과 이물질을 한 번에 걸러요. 뽑아서 버리면 끝." },
    { cat: "청소·욕실", name: "마더스홈 메모리폼 발매트", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/640x640ex/image/retail/images/2023/06/13/13/2/3a268c4a-ed98-450a-8b05-defea7d3d2ba.jpg", link: "https://link.coupang.com/a/jynRpYSy3U", badge: "욕실 인기", tip: "샤워 후 젖은 발을 한 번만 딛으면 물기가 순식간에 빠져요. 욕실 바닥이 덜 질척거려요." },
    { cat: "청소·욕실", name: "욕실 물때 스퀴지", badge: "", tip: "샤워하고 유리와 타일에 남은 물기를 밀어 두면 물때가 덜 끼어요. 마무리 10초면 끝." },
    { cat: "청소·욕실", name: "변기 세정 정제", badge: "", tip: "물탱크에 하나 톡 떨어뜨려 두면 변기 청소 주기가 훨씬 길어져요." },

    /* 정리·수납 */
    { cat: "정리·수납", name: "케이블 정리함", badge: "멀티탭 정리", tip: "멀티탭과 꼬인 충전선을 통째로 넣어 두면 책상과 바닥이 산뜻해져요." },
    { cat: "정리·수납", name: "틈새 수납장", badge: "원룸 공간 활용", tip: "냉장고 옆, 책상 옆 자투리 틈새를 수납 공간으로 바꿔 줘요. 슬림 사이즈로 골라 보세요." },
    { cat: "정리·수납", name: "서랍 정리 칸막이", badge: "", tip: "양말·속옷·소품을 칸별로 나눠 두면 서랍이 두 배로 넓어져요." },
    { cat: "정리·수납", name: "문걸이 멀티 옷걸이", badge: "타공 없이", tip: "방문이나 옷장 문에 걸기만 하면 외투·가방 자리가 생겨요. 벽에 구멍 낼 필요 없어요." },
    { cat: "정리·수납", name: "접이식 빨래바구니", badge: "", tip: "안 쓸 때는 납작하게 접혀서 좁은 자취방에도 부담이 없어요." },

    /* 주방·세탁 */
    { cat: "주방·세탁", name: "보풀 제거기", badge: "인기", tip: "옷에 낀 보풀을 쓱 밀면 순식간에 새 옷처럼. 니트·코트 관리에 하나쯤 있어야 해요." },
    { cat: "주방·세탁", name: "싱크대 배수구 거름망", badge: "냄새 방지", tip: "음식물이 배수관으로 내려가지 않게 막아 줘요. 쌓이면 버리기만 하면 끝." },
    { cat: "주방·세탁", name: "세탁기 세정제", badge: "정기 청소", tip: "한 달에 한 번 빈 통으로 돌려 주면 꿉꿉한 냄새가 확 줄어요." },
    { cat: "주방·세탁", name: "접이식 식기 건조대", badge: "1~2인 가구", tip: "설거지한 그릇 몇 개를 말리기 딱 좋아요. 안 쓸 때는 접어서 싱크대 위에 올려 둬요." },
    { cat: "주방·세탁", name: "전자레인지 물튀김 방지 커버", badge: "", tip: "데우기만 하면 전자레인지 안이 난리가 되는데, 덮고 돌리면 닦는 일이 확 줄어요." },

    /* 방한·생활가전 */
    { cat: "방한·생활가전", name: "HanilMedical 탄소열선 전기방석", img: "https://koreagift.com/ez/upload/mall/48/f/shop_1762517273032168_0.jpg", link: "https://link.coupang.com/a/jr0yoYZsyG", badge: "겨울 필수", tip: "잠들기 전 30분만 틀어 두면 이불 속이 훈훈해요. 소비전력 낮은 제품으로 고르세요." },
    { cat: "방한·생활가전", name: "마레주로 PTC 미니 온풍기", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/vendor_inventory/550c/ffe34ce7eee54e49e3853d7884d1595359c87dd534e1e1a43fc76e9d7379.jpg", link: "https://link.coupang.com/a/jq58BSR9ci", badge: "", tip: "책상·침대 옆에 가까이 두고 쓰는 소형 온풍기. 좁은 방에서도 자리를 덜 차지해요." },
    { cat: "방한·생활가전", name: "히트키퍼 대용량 문풍지 20m", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/640x640ex/image/vendor_inventory/3b31/02687908d2ba34cc1ad62c12ac24b325163441171db0e2dab1aff44542f9.png", link: "https://link.coupang.com/a/jtoYwY51X2", badge: "틈새 바람 차단", tip: "창문·문틈으로 새는 찬바람을 막아 주면 난방비를 아낄 수 있어요." },
    { cat: "방한·생활가전", name: "마이핫 보온대 160g 40개", img: "https://dealpang.mwerp.kr/goods/25/08/35/1000071822/1000071822_detail_010.webp", link: "https://link.coupang.com/a/jwIQPYEvYa", badge: "", tip: "출근길과 야외 활동에 하나씩 챙기면 든든해요. 붙이는형·주머니형 중 골라 담기." },
    { cat: "방한·생활가전", name: "무선 LED 센서등", badge: "현관·옷장용", tip: "사람이 지나가면 자동으로 켜져서 현관·옷장에 은은한 빛이 생겨요. 배선 필요 없어요." },

    /* 자취방 구석구석 */
    { cat: "자취방 구석구석", name: "무타공 접착 후크", badge: "보증금 지키기", tip: "구멍 없이 붙여서 수건·자석·청소도구를 걸어요. 이사 갈 때 깔끔하게 떼면 끝." },
    { cat: "자취방 구석구석", name: "습기제거제 (제습제)", badge: "장마·결로", tip: "옷장·신발장·베란다에 하나씩 두면 꿉꿉한 냄새와 결로를 줄여요." },
    { cat: "자취방 구석구석", name: "문고리 걸이", badge: "", tip: "문고리에 걸기만 하면 가방·우산·수건 자리가 생겨요." },
    { cat: "자취방 구석구석", name: "방향제", badge: "", tip: "화장실·현관에 은은한 향을 두면 집에 들어오는 기분이 달라져요." },

    /* 혼집픽 실제 링크 추가 */
    { cat: "방한·생활가전", name: "홈플래닛 생수병 가습기", img: "https://choicemon.com/wp-content/uploads/2025/11/%ED%99%88%ED%94%8C%EB%9E%98%EB%8B%9B-GO2080C-%EB%AF%B8%EB%8B%88-%EA%B0%80%EC%8A%B5%EA%B8%B0-%EC%83%9D%EC%88%98%EB%B3%91.jpg", badge: "", tip: "생수병 꽂아 쓰는 가습기예요.", link: "https://link.coupang.com/a/jq59s9F2Ci" },
    { cat: "자취방 구석구석", name: "더자리 극세사 담요", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/2458471151008448-f4d6c5e6-810d-410d-8aba-2203248e5443.jpg", badge: "", tip: "밍크 극세사 담요예요.", link: "https://link.coupang.com/a/jr0BcsPag0" },
    { cat: "자취방 구석구석", name: "디에이메디칼 게르마늄 찜질기", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/289113145428106-8798b7c5-7a27-491b-9e56-7a221307b095.jpg", badge: "", tip: "등·배 찜질용이에요.", link: "https://link.coupang.com/a/jto21C43Mq" },
    { cat: "주방·세탁", name: "필립스 무선 전기 주전자", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/490x490ex/image/retail/images/2020/03/31/18/9/410c4558-26bf-4179-9fe0-5d1a262fc4f4.jpg", badge: "", tip: "무선 전기 주전자예요.", link: "https://link.coupang.com/a/ju3Ue8R2bc" },
    { cat: "자취방 구석구석", name: "IAWI 스마일 슬리퍼", badge: "", tip: "실내 슬리퍼예요.", link: "https://link.coupang.com/a/ju3XXprWns" },
    { cat: "자취방 구석구석", name: "마른파이브 기모 발열내의", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/61241397240123-ccf18a2a-f8eb-4abe-8561-17dd436175ab.jpg", badge: "", tip: "기모 발열내의 세트예요.", link: "https://link.coupang.com/a/jwIOlhyPeu" },
    { cat: "방한·생활가전", name: "탐사 단열뽁뽁이 10m", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/640x640ex/image/retail/images/340798285937505-4c663821-8554-4ba9-ae32-54b4f581c502.jpg", badge: "", tip: "창문 단열용이에요.", link: "https://link.coupang.com/a/jynG5paB2W" },
    { cat: "자취방 구석구석", name: "알로코리아 손난로 보조배터리 22,900원", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/rs_quotation_api/ktfhrcs2/150d95de461a4192a0789fc489fcfdd4.jpg", badge: "", tip: "손난로 겸 보조배터리예요.", link: "https://link.coupang.com/a/jzmiE3R0dE" },
    { cat: "방한·생활가전", name: "타이거라이프 방한커튼 22,900원", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/640x640ex/image/vendor_inventory/acaf/4dcb9d6105f3934f3918c246bffb718f2025d030280e8bd19e66dcae475b.jpg", badge: "", tip: "현관 방풍·방한커튼이에요.", link: "https://link.coupang.com/a/jzmjKpGOc0" },
    { cat: "자취방 구석구석", name: "보몽드 극세사 누빔패드 17,900원", img: "https://img3c.coupangcdn.com/image/retail/images/966830808705719-72d153b3-be3a-4dd1-83a4-24ae6a0c17e0.jpg", badge: "", tip: "극세사 누빔패드예요.", link: "https://link.coupang.com/a/jz2ztGWdBk" },
    { cat: "청소·욕실", name: "스카치 결로방지 물흡수 테이프 14,070원", img: "https://thumbnail.coupangcdn.com/thumbnails/remote/492x492ex/image/retail/images/27755324326884-fca84b9e-d079-4d14-b128-47aac14ad317.png", badge: "", tip: "창틀 결로 물기 흡수용이에요.", link: "https://link.coupang.com/a/jz2ApvZYqa" },

    /* 볼주머니 재료·도구 (햄찌 일상 요리 장면, 실제 쿠팡파트너스 링크만) */
    { cat: "볼주머니 재료·도구", name: "해피정 진뚝배기 해장기A 3호 13.5cm", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 4,100원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYom9pag0" },
    { cat: "볼주머니 재료·도구", name: "남선 보글보글 편수 황냄비 20cm", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 7,020원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYpshxqw0" },
    { cat: "볼주머니 재료·도구", name: "지구알미늄 업소용 마블코팅 프라이팬 18cm", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 5,800원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYqsJU2to" },
    { cat: "볼주머니 재료·도구", name: "키친플라워 모노 시트 도마 그린 중", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 4,250원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYYhneun6" },
    { cat: "볼주머니 재료·도구", name: "해피콜 비바 페스타 실리콘 국자 샌드옐로우", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 4,020원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFY2gLj820" },
    { cat: "볼주머니 재료·도구", name: "퓨어미즈키 실리콘 대형 와이드 뒤집개 아이보리", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 4,690원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFY5p6dFxk" },
    { cat: "볼주머니 재료·도구", name: "발룬피니 연마제 없는 스텐 타공 양손 채반 23cm", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 4,990원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFY6GSxgbI" },
    { cat: "볼주머니 재료·도구", name: "국산 절구 플라스틱 마늘다지기 나무 방망이 세트", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 3,420원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFY8olJDlk" },
    { cat: "볼주머니 재료·도구", name: "편백주걱 소", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 4,000원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFY9Fu7z08" },
    { cat: "볼주머니 재료·도구", name: "아뻬티 스텐 악어집게 중 23cm", badge: "요리도구", tip: "햄찌 일상 요리 장면에 쓰는 요리도구예요. 2026-12-22 확인 1,800원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZaSMvPNY" },
    { cat: "볼주머니 재료·도구", name: "브론디 알뜰 천연펄프 키친타올 130매 4개", badge: "주방상비템", tip: "햄찌 일상 요리 장면에 쓰는 주방상비템예요. 2026-12-22 확인 3,690원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZozeVzuC" },
    { cat: "볼주머니 재료·도구", name: "코멧 플러스 위생용 장갑 200개", badge: "주방상비템", tip: "햄찌 일상 요리 장면에 쓰는 주방상비템예요. 2026-12-22 확인 3,700원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZpLKwCfQ" },
    { cat: "볼주머니 재료·도구", name: "지퍼락 그립앤실 지퍼백 냉장용 중 20개입", badge: "주방상비템", tip: "햄찌 일상 요리 장면에 쓰는 주방상비템예요. 2026-12-22 확인 2,400원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZq55KYAC" },
    { cat: "볼주머니 재료·도구", name: "뿌리또 뜯어쓰는 톡톡랩 120p 42m", badge: "주방상비템", tip: "햄찌 일상 요리 장면에 쓰는 주방상비템예요. 2026-12-22 확인 2,790원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZsm5Btca" },
    { cat: "볼주머니 재료·도구", name: "레이놀즈 알루미늄 쿠킹호일 30cm x 8m", badge: "주방상비템", tip: "햄찌 일상 요리 장면에 쓰는 주방상비템예요. 2026-12-22 확인 3,410원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZtw8lmO4" },
    { cat: "볼주머니 재료·도구", name: "코멧 소프트 터치 수세미 그레이 2개입", badge: "주방상비템", tip: "햄찌 일상 요리 장면에 쓰는 주방상비템예요. 2026-12-22 확인 3,420원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZuONe57c" },
    { cat: "볼주머니 재료·도구", name: "굿다이닝 매트 둥근볼 G-0411 블랙", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 1,500원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZd75WNoq" },
    { cat: "볼주머니 재료·도구", name: "발룬피니 스텐 원형 플레이트 접시 실버 2개", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 4,440원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZgzu58Sq" },
    { cat: "볼주머니 재료·도구", name: "코멧 국산 스테인레스 성인 수저세트 2세트", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 4,990원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZhKFlIzs" },
    { cat: "볼주머니 재료·도구", name: "라이프란스 베이직 투톤 무광 머그컵 360ml 네이비", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 3,050원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZi3StsXs" },
    { cat: "볼주머니 재료·도구", name: "생활미소 사출 다회용 밀폐사각용기 300ml 5개", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 3,500원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZkhaO7jg" },
    { cat: "볼주머니 재료·도구", name: "리빙선데이 모던 트레이 핑크", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 2,500원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZlDDevIG" },
    { cat: "볼주머니 재료·도구", name: "리빙메이트 플라스틱 팔각 물컵 270ml 흑색 5개", badge: "식기", tip: "햄찌 일상 요리 장면에 쓰는 식기예요. 2026-12-22 확인 4,790원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFZm4hB7im" },
    { cat: "볼주머니 재료·도구", name: "더담은 국내산 여왕의 만찬 우리미 수라쌀 미소진품 백미 2kg", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 7,980원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYaGh7DuC" },
    { cat: "볼주머니 재료·도구", name: "해들원 페루 적두 1kg", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 5,700원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYbQ4nW6C" },
    { cat: "볼주머니 재료·도구", name: "해표 사조 찹쌀가루 350g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 3,630원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYcZs3age" },
    { cat: "볼주머니 재료·도구", name: "인우에프앤씨 더맛나 썰은 배추김치 1kg", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 4,060원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYea54Pgy" },
    { cat: "볼주머니 재료·도구", name: "햇님마을 국산 고춧가루 보통매운맛 50g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 4,980원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYfhUHwbY" },
    { cat: "볼주머니 재료·도구", name: "동원 참치액 진 500g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 3,690원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYgdL5RxA" },
    { cat: "볼주머니 재료·도구", name: "햇살담은 두번 달여 더 진한 진간장 200ml", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 1,960원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYhkBkRAO" },
    { cat: "볼주머니 재료·도구", name: "백설 하얀설탕 400g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 1,750원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYivY4enk" },
    { cat: "볼주머니 재료·도구", name: "백설 맛소금 250g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 510원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYjMPDNYG" },
    { cat: "볼주머니 재료·도구", name: "해표 카놀라유 500ml", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 2,480원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYkYkpEHI" },
    { cat: "볼주머니 재료·도구", name: "다진 마늘 큐브 냉동 150g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 3,200원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYl10ZjPM" },
    { cat: "볼주머니 재료·도구", name: "손질 대파 80g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 990원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFYnub0f4S" },
    { cat: "볼주머니 재료·도구", name: "순창궁 재래식 된장 170g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-23 확인 1,920원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jHTwwLXNEy" },
    { cat: "볼주머니 재료·도구", name: "맑은물에 촌두부 찌개용 300g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-23 확인 1,090원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jHTy40cp6j" },
    { cat: "볼주머니 재료·도구", name: "인큐 애호박 250g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-23 확인 2,300원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jHTEkkc4OG" },
    { cat: "볼주머니 재료·도구", name: "한입 감자 500g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-23 확인 1,250원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jHTH6yi8bs" },
    { cat: "볼주머니 재료·도구", name: "국내산 양파 300g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-23 확인 990원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jHTKJEjoHs" },
    { cat: "볼주머니 재료·도구", name: "국내산 청양고추 60g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-23 확인 1,280원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jHTOHPHKsS" },
    { cat: "볼주머니 재료·도구", name: "묵은지 천년의반찬 2kg", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 19,900원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFn9v2JADQ" },
    { cat: "볼주머니 재료·도구", name: "대두식품 김치찌개용 돼지고기 500g", badge: "요리재료", tip: "햄찌 일상 요리 장면에 쓰는 요리재료예요. 2026-12-22 확인 9,980원, 가격은 쿠팡 표기 기준이에요.", link: "https://link.coupang.com/a/jFocaP59hs" },
  ],

  /* ---------- 자주 묻는 살림 팁 (아코디언) ---------- */
  faqs: [
    {
      title: "자취방 곰팡이, 젤만 바르면 정말 끝날까?",
      sub: "문지르지 않아도 되는 이유",
      body: "젤 타입은 <b>실리콘 줄눈에 두껍게 발라 두면</b> 곰팡이 뿌리까지 서서히 녹여요. 6~12시간 뒤 헹궈 내면 끝! 단, <b>환기</b>는 꼭 하고 장갑을 끼세요.",
      link: ""
    },
    {
      title: "보증금 지키는 무타공 수납, 뭐부터 사야 할까?",
      sub: "이사 갈 때 구멍 안 내는 순서",
      body: "첫 순서는 <b>문걸이 옷걸이·문고리 걸이</b>처럼 못질 없는 것부터예요. <b>무타공 후크</b>는 붙이기 전에 벽면을 알코올로 닦고 하루 기다렸다 쓰면 잘 떨어지지 않아요.",
      link: ""
    },
    {
      title: "겨울 자취방 난방비, 이렇게 줄였어요",
      sub: "문풍지·전기요·규조토 매트",
      body: "찬바람은 <b>문틈·창틀</b>로 가장 많이 들어와요. 문풍지 한 줄만 붙여도 체감 온도가 올라가요. 침대는 <b>전기요</b>로, 욕실은 <b>규조토 발매트</b>로 바닥 냉기를 막으면 방 전체 난방을 낮춰도 돼요.",
      link: ""
    },
    {
      title: "싱크대 냄새·머리카락, 천 원으로 잡는 법",
      sub: "배수구 거름망·트랩의 힘",
      body: "배수구 <b>거름망</b>과 <b>실리콘 트랩</b>만 끼워 두면 냄새의 원인인 음식물·머리카락을 한 번에 걸러요. 주 1회 뽑아서 버리면 청소 끝이에요.",
      link: ""
    }
  ]
};
/* redeploy-check 2026-12-22 16:18 KST */
