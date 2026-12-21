# 최승민 포트폴리오

한남대학교 경제학과(디자인공학 다전공) 최승민의 반응형 포트폴리오입니다. 대전 코디세이 AI올인원 1기 본과정 미션 1-1로, 라이브러리 없이 HTML, CSS, JavaScript만 사용해 처음부터 만들었습니다.

화면은 "이벤트 → 상태 → 렌더"로 움직입니다. 클릭, 스크롤, 입력은 `js/main.js`의 `state`만 바꾸고, 렌더 함수가 그 값을 보고 DOM을 고칩니다.

## 기술 스택

- HTML: 시맨틱 태그, 앵커 내비게이션, 폼 레이블
- CSS: 변수, Flexbox, Grid, 모바일 퍼스트, 다크 모드
- JavaScript: DOM 이벤트, `IntersectionObserver`, `fetch` + `async/await`
- 글꼴: [Google Fonts](https://fonts.google.com/)의 IBM Plex Sans KR, Noto Serif KR, IBM Plex Mono
- 배포: GitHub Pages

React, Vue, jQuery, Bootstrap, Tailwind 같은 라이브러리는 쓰지 않았습니다.

## 폴더 구조

```
index.html
css/style.css
js/main.js
images/profile.svg
images/favicon.svg
images/screenshot-desktop.png
images/screenshot-mobile.png
images/screenshot-dark.png
README.md
```

파일 이름은 영어 소문자와 하이픈만 사용합니다.

## 로컬에서 보기

저장소를 연 뒤 정적 서버로 엽니다. 파일을 더블클릭하면 `fetch`가 막힐 수 있습니다.

```bash
python3 -m http.server 8080
```

브라우저에서 `http://127.0.0.1:8080` 을 엽니다. VS Code Live Server로 `index.html`을 열어도 됩니다.

## 배포 주소

https://flowmaker97.github.io/codyssey-1-1-portfolio/

GitHub 저장소 **Settings → Pages → Build and deployment → Deploy from a branch**에서 Branch를 `main`, Folder를 `/ (root)`로 저장하면 위 주소로 배포됩니다. 저장한 뒤 배포가 끝나면 위 주소로 접속할 수 있습니다.

## 스크린샷

뷰포트 기준입니다. 데스크톱과 다크 모드는 1280×800, 모바일은 390×844입니다.

### 데스크톱

![데스크톱 라이트 모드 히어로](images/screenshot-desktop.png)

### 모바일

![모바일 히어로와 햄버거 버튼](images/screenshot-mobile.png)

### 다크 모드

![데스크톱 다크 모드 히어로](images/screenshot-dark.png)

## 기준값

코드의 기준값은 `js/main.js` 상단에 있습니다. 숫자를 바꾸면 이 표도 같이 고칩니다.

| 기능 | 기준 | 상수 |
| --- | --- | --- |
| 맨 위로 버튼이 나타남 | 스크롤 300px 이상 | `SCROLL_TOP_THRESHOLD` |
| 헤더 배경이 바뀜 | 스크롤 60px 이상 | `HEADER_SCROLL_THRESHOLD` |
| 섹션이 나타나기 시작 | 화면의 20%가 보일 때 | `REVEAL_THRESHOLD` (`threshold: 0.2`) |

## 기능

- 햄버거 메뉴: `classList.toggle('active')`. 링크를 누르면 메뉴가 닫히고 해당 섹션으로 이동합니다.
- 부드러운 스크롤: 메뉴 앵커 클릭 시 `scrollIntoView({ behavior: 'smooth' })`.
- 맨 위로 버튼: 300px부터 `.is-visible`.
- 헤더: 60px부터 `.scrolled`로 배경, 그림자, 아래 테두리가 바뀝니다.
- 다크 모드: `data-theme`과 `localStorage` 키 `portfolio-theme`.
- 스크롤 등장: `.reveal` 요소를 `IntersectionObserver`로 관찰합니다.
- 문의 폼: 빈 칸, 이메일 형식, 칸 아래 에러, `preventDefault`, 성공 문구.
- GitHub 프로젝트: 로딩, 성공 카드, 에러(다시 시도), 빈 목록.

## 보너스

### 1. 언어 필터

저장소를 받은 뒤 `map`과 `filter`로 언어 이름을 모읍니다. 버튼은 `전체`와 감지된 언어만 만듭니다. 버튼을 누르면 `state.projects.languageFilter`만 바뀌고, 같은 배열을 `array.filter()`로 다시 그립니다. API를 다시 부르지 않습니다.

### 2. 타이핑 효과

히어로의 문장을 한 글자씩 찍고 지웁니다. 커서 깜빡임은 CSS 애니메이션입니다. 모든 문장을 같은 칸에 겹쳐 두고(`typing-sizer`) 실제 글자만 그 위에 올려, 문장 길이가 바뀌어도 아래 버튼이 밀리지 않습니다. `prefers-reduced-motion: reduce`이면 첫 문장을 한 번에 보여 줍니다.

### 3. Formspree로 실제 메일 보내기

`js/main.js` 맨 위의 상수를 바꿉니다.

```javascript
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xxxxxxxx';
```

1. [Formspree](https://formspree.io/)에서 폼을 만듭니다.
2. 엔드포인트 주소 `https://formspree.io/f/xxxxxxxx`를 복사합니다.
3. 위 상수에 붙여 넣습니다. 따옴표 안에만 넣고, 다른 코드는 건드리지 않습니다.
4. 저장한 뒤 폼을 보내 보면 버튼이 `보내는 중...`으로 바뀌고, 성공 또는 실패 문구가 나옵니다.

상수가 빈 문자열이면 서버로 보내지 않습니다. GitHub Pages에서도 바로 동작하고, 화면에는 이렇게 나옵니다.

> 로컬 데모로 전송되었습니다. 입력한 내용은 서버로 보내지 않았습니다.

Formspree 주소는 브라우저에 공개되는 값입니다. 비밀 키를 이 파일에 넣지 마세요.

### 4. 시스템 다크 모드

`localStorage`에 저장값이 없으면 `prefers-color-scheme`을 따릅니다. 기기 설정이 바뀌면 `change` 이벤트로 화면을 다시 맞춥니다. 테마 버튼을 한 번이라도 누르면 `source`가 `user`가 되고, 그때부터는 저장값을 유지하며 기기 설정을 따라가지 않습니다.

## 자리표시자 메일

연락처는 실제 주소가 아니라 `contact@example.com`입니다. 본인 주소로 바꿀 때는 `index.html`에서 `contact@example.com`을 모두 찾아 바꿉니다. 푸터의 `mailto:` 링크와 연락 섹션의 안내 문장이 함께 있습니다.

## GitHub API

엔드포인트는 `https://api.github.com/users/FlowMaker97/repos`입니다.

인증 없이 호출하면 시간당 60회 제한이 있습니다. 짧은 시간에 새로고침을 반복하지 마세요. 응답이 403이면 "프로젝트를 불러올 수 없습니다"와 함께 한도 안내, 그리고 **다시 시도** 버튼이 나옵니다. 저장소가 0개면 "표시할 프로젝트가 없습니다"가 나옵니다.

## 공부 / 동료 평가 가이드

평가할 때 아래 순서로 코드를 보면 됩니다. 화면을 만든 이유보다, 왜 그 태그와 그 함수를 골랐는지를 말로 설명할 수 있으면 됩니다.

### 시맨틱 HTML

`index.html`은 구역의 역할이 태그 이름에 드러납니다.

- `header` + `nav`: 로고와 메뉴. 메뉴는 페이지 안의 길잡이라 `nav`입니다.
- `main`: Hero부터 Contact까지, 이 페이지의 본문은 한 번만 있습니다.
- `section`: 주제가 하나인 구역. `h2`가 소개, 기술, 프로젝트, 연락하기입니다. `h1`은 히어로에만 있습니다.
- `article`: 소개 글, 기술 카드, GitHub 카드. 카드 하나만 떼어도 내용이 성립합니다.
- `footer`: 저작권과 GitHub, Email.

이미지 `images/profile.svg`에는 무엇이 보이는지 `alt`로 적었습니다. 폼은 `label for`와 `input id`가 같습니다. 이름 글을 누르면 칸이 선택됩니다. 버튼의 클릭은 HTML `onclick`이 아니라 `addEventListener`입니다. 스크립트는 `defer`로 연결해 HTML을 다 읽은 뒤에 실행합니다.

### Flex와 Grid

한 줄에서 양쪽 끝으로 나누면 Flex, 칸 수가 내용에 따라 바뀌면 Grid를 골랐습니다.

- `.nav`는 `display: flex`와 `justify-content: space-between`입니다. 로고가 왼쪽, 메뉴와 버튼이 오른쪽입니다.
- `.project-list`는 `repeat(auto-fit, minmax(min(100%, 420px), 1fr))`입니다. 카드가 몇 개든 너비에 맞춰 줄바꿈됩니다. `min(100%, 420px)`는 휴대폰에서 최소 칸 너비가 화면보다 커져 가로 스크롤이 생기지 않게 합니다.
- 소개 구역의 사진과 글은 위아래 또는 좌우 두 덩이라 `.about-content`에 Flex를 썼습니다.

기준 화면은 모바일입니다. `@media (min-width: 768px)`에서 햄버거를 숨기고 메뉴를 가로로 펼치고, `@media (min-width: 1024px)`에서 히어로를 두 열로, 기술 카드를 세 열로 넓힙니다.

### DOM과 이벤트

요소는 `querySelector`, `querySelectorAll`로 찾고 `dom` 객체에 모아 둡니다. 이벤트는 `click`, `submit`, `scroll`, `input`입니다.

- 햄버거 `click` → `setMenuOpen` → `classList.toggle('active')`
- 메뉴 `click` → `preventDefault` 후 `scrollIntoView`, 그리고 메뉴를 닫음
- `scroll` → `onScroll`이 60px, 300px을 비교
- 폼 `input` → `validateField` → `renderForm`
- 폼 `submit` → `event.preventDefault()`

클래스 조작은 `classList.add`, `classList.remove`, `classList.toggle`을 모두 씁니다. 글자 변경은 `textContent`, 프로젝트 카드 HTML은 `innerHTML`입니다. `var`와 `style="..."`는 쓰지 않습니다. 보이고 숨기는 것도 CSS 클래스입니다.

### ES6+와 배열 메서드

- 화살표 함수: 렌더와 이벤트 핸들러. `loadProjects`, `onFormSubmit`은 `async` 화살표 함수입니다.
- 구조 분해: `renderProjectCard`에서 `name`, `html_url`, `stargazers_count` 등을 꺼냅니다. 폼 입력은 `{ name, value }`입니다.
- 템플릿 리터럴: 카드 HTML 문자열.
- `map`: 저장소 배열을 카드 문자열로 바꿉니다.
- `filter`: 언어가 있는 저장소만 모아 버튼을 만들고, 선택된 언어의 카드만 남깁니다.
- `forEach`: 필터 버튼을 만들고, 입력 칸에 이벤트를 연결합니다.

### async/await

`loadProjects`가 `fetch`를 `await`합니다. `try/catch`로 실패를 받습니다.

- 요청 직후 `status = 'loading'` → 스피너와 "로딩 중..."
- 배열이 오면 `success`, 길이가 0이면 `empty`
- HTTP 403이면 `errorKind = 'rate-limit'`
- 그 밖의 실패는 `errorKind = 'network'`
- 에러 화면의 **다시 시도**는 같은 `loadProjects`를 다시 호출합니다

폼도 같습니다. `FORMSPREE_ENDPOINT`가 있으면 `fetch` POST를 `await`하고, 기다리는 동안 버튼을 막습니다.

### 이벤트 → 상태 → 렌더

상태는 `state` 한 객체입니다. 대표 흐름은 네 개입니다.

| 이벤트 | 상태 | 렌더 |
| --- | --- | --- |
| 테마 버튼 클릭 | `state.theme.mode`, `source = 'user'`, `localStorage` | `renderTheme`이 `data-theme`과 버튼 문구를 바꿈 |
| 스크롤 | `nav.headerScrolled`, `scrollTop.visible` | `renderHeader`, `renderScrollTop` |
| GitHub 응답 | `projects.status`, `projects.repos` | `renderProjects`가 로딩/성공/에러/빈 화면을 바꿈 |
| 필터 클릭 | `projects.languageFilter` | `renderProjects`가 `filter`로 카드를 다시 그림 |
| 폼 입력·제출 | `form.errors`, `form.status` | `renderForm`이 칸 아래 문구와 성공/실패 문구를 바꿈 |

같은 패턴이라 React를 배울 때 "상태가 바뀌면 화면이 다시 그려진다"는 말로 이어집니다. 여기서는 그 다시 그리기를 렌더 함수가 직접 합니다.
