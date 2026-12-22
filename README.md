# 햄찌의 자취방 · 최저가 모음 🐹

- 고정 주소: **https://babmura-kr.github.io/salim/**
- 깃허브 저장소: `babmura-kr/salim` (main 브랜치 = 배포되는 내용)
- 채널: WildFrame Studio `@wildframe_studio_kr` — 자취·살림 꿀템 쇼츠
- 컨셉: 작고 귀여운 햄스터(햄찌)가 자기 몸만 한 살림템을 끙끙대며 들고 소개하는 채널의 고정 모음페이지

## 파일

| 파일 | 무엇 | 고칠 일 |
|---|---|---|
| `index.html` | 화면·디자인(CSS)·동작(스크립트) | 거의 없음 |
| `data.js` | 영상별 추천템·쿠팡 링크·꿀템 24개·살림 팁 | **내용은 여기만 고치면 됨** |
| `assets/hamzzi-room.webp` | 상단 자취방 배너 일러스트 | | 
| `assets/hamzzi-profile.webp` | 햄찌 프로필 이미지 | |

## 새 영상 + 쿠팡 링크 추가하는 법

1. GitHub에서 이 저장소의 `data.js` 를 열고 오른쪽 위 연필 아이콘(Edit this file)을 누른다.
2. `videos: [` 바로 아래에 아래 블록을 복사해서 채워 넣는다 (맨 위 = 가장 최신 영상).

```js
    {
      title: "욕실 곰팡이 제거 젤",
      desc: "한 줄 소개 문구",
      youtube: "https://www.youtube.com/shorts/영상ID",
      kicker: "",   // 비워두면 "첫 번째 영상 · 추천템 3개 최저가 링크" 처럼 자동
      items: [
        { initial: "곰", name: "상품 이름", price: "9,900원", link: "https://link.coupang.com/a/...." },
        { initial: "트", name: "실리콘 배수구 트랩", price: "4,980원", link: "https://link.coupang.com/a/...." }
      ]
    },
```

3. 오른쪽 위 **Commit changes** → 초록 버튼(Commit changes)을 누르면 1~2분 안에 https://babmura-kr.github.io/salim/ 에 반영된다.

- `initial` 은 카드 왼쪽 동그란 칸에 들어가는 한 글자(상품 이름 첫 글자를 쓰면 됨).
- `price` 는 "확인 가격"으로 표시되는 값. 모르면 빼도 된다.
- `link` 에 쿠팡파트너스 링크를 넣는다. 빼면 "쿠팡 최저가 링크 준비 중"으로 표시된다.

## 꿀템 목록(24개)에 링크 달기

`data.js` 의 `items: [` 안에서 해당 항목을 찾아 `link: "https://link.coupang.com/a/...."` 한 줄을 추가한다.

```js
{ cat: "청소·욕실", name: "욕실 곰팡이 제거 젤", badge: "자취 필수", tip: "...", link: "https://link.coupang.com/a/...." },
```

- `cat` 은 `청소·욕실` / `정리·수납` / `주방·세탁` / `방한·생활가전` / `기타 꿀템` 중 하나만 쓴다.
- 새 항목을 추가할 때도 같은 형식으로 한 줄만 늘리면 카테고리 탭·검색에 자동으로 들어간다.

## 자주 묻는 살림 팁 고치기 / 늘리기

`data.js` 의 `faqs: [` 안의 항목을 고치거나 복사해서 늘린다.
`body` 안에는 `<b>굵게</b>` 같은 간단한 HTML을 쓸 수 있고, `link` 를 비우면 유튜브 채널로 연결된다.

## 고칠 때 주의

- 문장 안에 큰따옴표(`"`)를 쓸 때는 `\"` 처럼 앞에 역슬래시를 붙이거나 `'작은따옴표'` 로 감싼다.
- 항목 사이 쉼표(`,`)를 빠뜨리면 페이지 내용이 비어 보인다. 고친 뒤 페이지를 새로고침해서 확인할 것.
- `index.html` 의 CSS(디자인)는 `data.js` 를 고쳐도 바뀌지 않는다.

## 배포

- `main` 브랜치에 커밋/업로드되면 GitHub Pages가 자동으로 다시 올린다(보통 1~2분).
- GitHub 계정: `babmura-kr` (저장소: `babmura-kr/salim`, Public)
- 배포 설정: Settings → Pages → Source: Deploy from a branch → `main` / `(root)`
- 주소가 `https://babmura-kr.github.io/salim/` 인 이유: 계정의 user site 저장소(`babmura-kr.github.io`) 아래 경로가 아니라, `salim` 이라는 별도 저장소의 Pages(project site)라서 `/salim/` 경로로 열린다.
