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
js/theme-init.js
js/main.js
images/profile.svg
images/favicon.svg
images/screenshot-desktop.png
images/screenshot-mobile.png
images/screenshot-dark.png
README.md
```

파일 이름은 영어 소문자와 하이픈만 사용합니다. `js/theme-init.js`는 첫 페인트 전에 테마만 맞추고, 이후 동작은 `js/main.js`가 담당합니다.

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

- 햄버거 메뉴: 클릭 시 `classList.toggle('active')`. 링크를 누르면 메뉴가 닫히고 해당 섹션으로 이동합니다.
- 부드러운 스크롤: 메뉴 앵커 클릭 시 `scrollIntoView({ behavior: 'smooth' })`.
- 맨 위로 버튼: 스크롤 300px부터 `.is-visible`.
- 헤더: 스크롤 60px부터 `.scrolled`로 배경, 그림자, 아래 테두리가 바뀝니다.
- 다크 모드: `js/theme-init.js`가 첫 페인트 전에 `data-theme`을 맞추고, 토글은 `js/main.js`가 `localStorage` 키 `portfolio-theme`에 저장합니다.
- 스크롤 등장: `.reveal` 요소를 `IntersectionObserver`로 관찰합니다.
- 문의 폼: 빈 칸, 이메일 형식, 칸 아래 에러, `preventDefault`, 성공 문구.
- GitHub 프로젝트: 로딩, 성공 카드, 빈 목록, 403 rate-limit 안내, 네트워크 오류 + 다시 시도.

## 모바일 우선 (Mobile-First)

레이아웃은 세 가지 기준으로 잡았습니다.

1. **모바일 기준 기본 레이아웃**: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`와 함께 가장 작은 화면(모바일)을 기본 스타일로 설계했습니다. 햄버거 메뉴, 한 열 카드, 세로로 쌓인 소개가 기본입니다.
2. **점진적 확장(Progressive Enhancement)**: `@media (min-width: 768px)`, `@media (min-width: 1024px)`로 화면이 넓어질 때만 다단 그리드·가로 메뉴를 추가합니다. 768px에서 햄버거를 숨기고 메뉴를 가로로 펼치며, 1024px에서 히어로와 기술 카드를 여러 열로 넓힙니다.
3. **성능(퍼포먼스) 관점 근거**: 모바일 환경(상대적으로 낮은 CPU 성능·느린 네트워크)에서 데스크톱용 복잡한 스타일을 먼저 불러온 뒤 덮어쓰기(override)하는 낭비를 없애고, 초기 CSS 파싱·스타일 계산·렌더링 비용을 최소화해 빠른 첫 화면 표시(FCP)와 가벼운 초기 로딩을 확보합니다.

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

초기 로딩은 `js/theme-init.js`가 담당합니다. 순서는 아래와 같습니다.

1. `localStorage` 키 `portfolio-theme`을 읽습니다. 접근이 막히면 `try/catch`로 잡고 라이트 모드로 둡니다.
2. 저장값이 `light` 또는 `dark`이면 그 값을 씁니다.
3. 저장값이 없으면 `prefers-color-scheme` 시스템 테마를 따릅니다.
4. 첫 페인트 전에 `html`의 `data-theme`과 `theme-color` 메타를 맞춥니다.

이후 `js/main.js`의 `bindTheme`이 같은 값을 `state.theme`에 넣고 버튼 문구를 맞춥니다. 기기 설정이 바뀌면 `change` 이벤트로 화면을 다시 맞춥니다. 테마 버튼을 누르면 `state.theme.mode`를 바꾸고, `source`를 `user`로 고정한 뒤 `data-theme`을 갱신하고 `localStorage`에 저장합니다. 그때부터는 저장값을 유지하며 기기 설정을 따라가지 않습니다.

## 자리표시자 메일

연락처는 실제 주소가 아니라 `contact@example.com`입니다. 본인 주소로 바꿀 때는 `index.html`에서 `contact@example.com`을 모두 찾아 바꿉니다. 푸터의 `mailto:` 링크와 연락 섹션의 안내 문장이 함께 있습니다.

## GitHub API

엔드포인트는 `https://api.github.com/users/FlowMaker97/repos`입니다.

인증 없이 호출하면 시간당 60회 제한이 있습니다. 짧은 시간에 새로고침을 반복하지 마세요.

`loadProjects`는 `async/await`로 `fetch`를 기다리고, `try/catch`로 실패를 받습니다. 화면은 상태마다 다릅니다.

| 단계 | 상태 | 화면 |
| --- | --- | --- |
| 요청 직후 | `status = 'loading'` | 스피너와 "로딩 중..." |
| 배열이 1개 이상 | `status = 'success'` | 저장소 카드와 언어 필터 |
| 배열 길이가 0 | `status = 'empty'` | "표시할 프로젝트가 없습니다" |
| HTTP 403 | `status = 'error'`, `errorKind = 'rate-limit'` | "프로젝트를 불러올 수 없습니다"와 한도 안내, **다시 시도** 버튼 |
| 네트워크·그 밖의 실패 (`catch`) | `status = 'error'`, `errorKind = 'network'` | "프로젝트를 불러올 수 없습니다"와 네트워크 안내, **다시 시도** 버튼 |

에러 화면의 **다시 시도**는 같은 `loadProjects`를 다시 호출합니다.

## 공부 / 동료 평가 가이드

평가할 때 아래 순서로 코드를 보면 됩니다. 화면을 만든 이유보다, 왜 그 태그와 그 함수를 골랐는지를 말로 설명할 수 있으면 됩니다.

### 시맨틱 HTML

`index.html`은 구역의 역할이 태그 이름에 드러납니다.

- `header`: 페이지 맨 위 막대. 로고, 메뉴, 테마 버튼, 햄버거가 여기에 있습니다.
- `nav`: 페이지 안의 길잡이. 소개·기술·프로젝트·연락하기 앵커를 묶습니다.
- `main`: Hero부터 Contact까지, 이 페이지의 본문은 한 번만 있습니다.
- `section`: 주제가 하나인 구역. `h2`가 소개, 기술, 프로젝트, 연락하기입니다. `h1`은 히어로에만 있습니다.
- `article`: 소개 글, 기술 카드, GitHub 프로젝트 카드. 카드 하나만 떼어도 내용이 성립합니다.
- `footer`: 저작권과 GitHub, Email. 본문이 끝난 뒤의 마무리 정보입니다.

이미지 `images/profile.svg`에는 무엇이 보이는지 `alt`로 적었습니다. 폼은 `label for`와 `input id`가 같습니다. 이름 글을 누르면 칸이 선택됩니다. 버튼의 클릭은 HTML `onclick`이 아니라 `addEventListener`입니다. 첫 테마는 `js/theme-init.js`를 `head`에서 바로 읽고, 나머지 스크립트는 `js/main.js`를 `defer`로 연결해 HTML을 다 읽은 뒤에 실행합니다.

### CSS 변수

`:root` 변수는 역할별로 나눠 두었습니다. 다크 모드는 `[data-theme="dark"]`에서 색 토큰만 덮어씁니다.

- **색상 토큰**: `--color-bg`, `--color-surface`, `--color-text`, `--color-muted`, `--color-primary`, `--color-accent`, `--color-line`, `--color-danger`, `--color-success`, `--color-header`. 배경, 글자, 강조, 선, 상태 색을 한곳에서 바꿉니다.
- **타이포그래피 토큰**: `--font-sans`(본문), `--font-serif`(제목), `--font-mono`(번호·코드성 글자).
- **간격·라운드 토큰**: `--space-xs`부터 `--space-2xl`까지 간격, `--radius-s` / `--radius-m` / `--radius-l` 모서리. 카드와 폼이 같은 리듬을 쓰게 합니다.

그림자(`--shadow-card` 등)와 `--header-height`, `--content-width`, `--transition`은 레이아웃·움직임용 보조 값입니다.

### 모바일 우선

기본 CSS는 모바일 한 열입니다. 넓은 화면용 규칙은 `@media (min-width: 768px)`와 `@media (min-width: 1024px)`에만 있습니다. 자세한 세 가지 기준은 위 **모바일 우선 (Mobile-First)** 절에 있습니다.

### Flex와 Grid

한 줄에서 나란히 맞추면 Flex, 칸이 여러 줄로 나뉘면 Grid를 골랐습니다.

- 헤더 네비게이션(`.nav`, `.nav-end`, `.nav-tools`): Flex. 로고는 왼쪽, 메뉴와 버튼은 오른쪽에 한 줄로 둡니다.
- 태그·버튼 줄(`.hero-points`, `.hero-actions`, `.skill-list`, `.project-filters`): Flex + `flex-wrap`. 항목 너비가 제각각이라 줄바꿈만 되면 됩니다.
- Skills 카드 목록(`.skill-board`): Grid. 모바일 1열, 768px 2열, 1024px 3열로 칸 수를 바꿉니다.
- Projects 카드 목록(`.project-list`): Grid `repeat(auto-fit, minmax(min(100%, 420px), 1fr))`. 카드 수가 바뀌어도 너비에 맞춰 줄바꿈됩니다.
- About 2단(`.about-content`): 768px부터 Flex `row`. 사진과 글 두 덩어리만 좌우로 나누면 되어 Grid 칸을 따로 두지 않았습니다.

### DOM과 이벤트

요소는 `querySelector`, `querySelectorAll`로 찾고 `dom` 객체에 모아 둡니다. 이벤트는 `click`, `submit`, `scroll`, `input`입니다.

- 햄버거 `click` → `setMenuOpen` → 메뉴와 버튼에 `classList.toggle('active')`
- 메뉴 앵커 `click` → `preventDefault` 후 `scrollIntoView({ behavior: 'smooth' })`, 그리고 메뉴를 닫음
- `scroll` → `onScroll`이 헤더 배경 60px, 맨 위로 버튼 300px을 비교
- 폼 `input` → `validateField` → `renderForm`
- 폼 `submit` → `event.preventDefault()`

클래스 조작은 `classList.add`, `classList.remove`, `classList.toggle`을 모두 씁니다. 글자 변경은 `textContent`, 프로젝트 카드 HTML은 `innerHTML`입니다. `var`와 `style="..."`는 쓰지 않습니다. 보이고 숨기는 것도 CSS 클래스입니다.

### 문의 폼 검증

제출 전에 이름·이메일·메시지를 모두 검사합니다. 입력 중에도 같은 `validateField`를 씁니다.

| 필드 | 검증 규칙 | 실패 문구 |
| --- | --- | --- |
| 이름 | 앞뒤 공백을 지운 뒤 비어 있으면 실패. 최대 80자 | 이름을 입력해 주세요. |
| 이메일 | 비어 있으면 실패. 값이 있으면 `^[^\s@]+@[^\s@]+\.[^\s@]+$` 형식 | 이메일을 입력해 주세요. / 이메일 형식을 확인해 주세요. 예: name@example.com |
| 메시지 | 앞뒤 공백을 지운 뒤 비어 있으면 실패. 최대 2000자 | 메시지를 입력해 주세요. |

실패한 칸은 `.is-invalid`와 칸 아래 에러를 보여 주고, 첫 실패 칸으로 포커스를 옮깁니다. 제출에 성공하면 `clearFormValues`가 입력값과 에러를 모두 비우고, 성공 문구만 남깁니다. 성공 뒤 다시 입력하면 성공 문구는 지우고 상태는 `idle`로 돌아갑니다.

### ES6+와 배열 메서드

- 화살표 함수: 렌더와 이벤트 핸들러. `loadProjects`, `onFormSubmit`은 `async` 화살표 함수입니다.
- 구조 분해: `renderProjectCard`에서 `name`, `html_url`, `stargazers_count` 등을 꺼냅니다. 폼 입력은 `{ name, value }`입니다.
- 템플릿 리터럴: 카드 HTML 문자열.
- `map`: 저장소 배열을 카드 문자열로 바꿉니다.
- `filter`: 언어가 있는 저장소만 모아 버튼을 만들고, 선택된 언어의 카드만 남깁니다.
- `forEach`: 필터 버튼을 만들고, 입력 칸에 이벤트를 연결합니다.

프로젝트 목록의 배열 변환은 아래 순서입니다.

1. `repos` 원본: GitHub에서 받은 저장소 배열을 `state.projects.repos`에 둡니다.
2. 언어 추출(`filter`): `collectLanguages`가 `map`으로 `repo.language`를 꺼낸 뒤, `filter`로 빈 언어를 빼고 중복을 없앱니다.
3. 선택 언어 필터링(`filter`): `languageFilter`가 `all`이 아니면 `repos.filter((repo) => repo.language === languageFilter)`로 카드를 좁힙니다.
4. 카드 HTML 생성(`map`): 남은 배열을 `visibleRepos.map((repo) => renderProjectCard(repo))`로 바꿔 `innerHTML`에 넣습니다.

### async/await

`loadProjects`가 `fetch`를 `await`합니다. `try/catch`로 실패를 받습니다. 성공·실패 분기와 화면 차이는 위 **GitHub API** 절의 표와 같습니다.

폼도 같습니다. `FORMSPREE_ENDPOINT`가 있으면 `fetch` POST를 `await`하고, 기다리는 동안 버튼을 막습니다.

### 이벤트 → 상태 → 렌더

상태는 `state` 한 객체입니다. 재렌더를 일으키는 핵심 필드와 흐름은 아래와 같습니다.

| 핵심 상태 | 이벤트 | 상태 변경 | 렌더 |
| --- | --- | --- | --- |
| `theme.mode`, `theme.source` | 테마 버튼 클릭 | `mode`를 뒤집고 `source = 'user'`, `localStorage` 저장 | `renderTheme`이 `data-theme`과 버튼 문구를 바꿈 |
| `nav.menuOpen` | 햄버거 클릭 | `menuOpen`을 토글 | `setMenuOpen`이 `classList.toggle('active')`, `renderMenu` |
| `nav.headerScrolled`, `scrollTop.visible` | 스크롤 | 60px·300px 기준으로 참/거짓 | `renderHeader`, `renderScrollTop` |
| `projects.status`, `projects.repos`, `projects.errorKind` | GitHub 응답 | loading → success / empty / error | `renderProjects`가 로딩·성공·빈 목록·에러 화면을 바꿈 |
| `projects.languageFilter` | 필터 클릭 | 선택 언어만 저장 | `renderProjects`가 `filter` 후 `map`으로 카드를 다시 그림 |
| `form.errors`, `form.status`, `form.values` | 폼 입력·제출 | 칸별 에러, invalid / success / error | `renderForm`이 칸 아래 문구와 성공/실패 문구를 바꿈 |

순서는 항상 **이벤트 → 상태 변경 → 렌더 함수 호출**입니다. 같은 패턴이라 React를 배울 때 "상태가 바뀌면 화면이 다시 그려진다"는 말로 이어집니다. 여기서는 그 다시 그리기를 렌더 함수가 직접 합니다.
