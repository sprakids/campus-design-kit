# Campus 디자인 키트

산업공학의 이해 학습 사이트에서 사용한 네이비 메뉴, 이중 유리 효과, 스쿼클 모서리, 골드 다크모드를 다른 웹사이트에 적용하는 HTML/CSS/JavaScript 키트입니다. 프레임워크나 빌드 도구 없이 사용할 수 있습니다.

[라이브 데모 열기 ↗](https://campus-design-kit.vercel.app/)

![라이트 모드로 본 디자인 자료실](example/light.png)
![다크 모드로 본 디자인 자료실](example/dark.png)

## 다른 사이트에 적용하기

1. 저장소의 [ZIP 파일](https://github.com/sprakids/campus-design-kit/archive/refs/heads/main.zip)을 내려받거나 `git clone https://github.com/sprakids/campus-design-kit.git`을 실행하세요.
2. [campus-ui](campus-ui) 폴더 전체를 사이트의 정적 파일 경로에 복사하세요. 글꼴 파일은 CSS를 기준으로 불러오므로 폴더 안의 구조를 유지하세요.
3. 아래 HTML을 `campus-ui`와 같은 위치에 놓으세요. 기존 사이트에 추가할 때는 `head`의 두 파일 경로를 맞추고, 디자인을 적용할 컨테이너에 `campus-ui` 클래스를 붙이세요. 페이지 전체에 적용할 때는 아래처럼 `body`에 붙이면 됩니다.

```html
<!doctype html>
<html lang="ko">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>내 자료실</title>
  <script src="./campus-ui/campus.js"></script>
  <link rel="stylesheet" href="./campus-ui/campus.css">
  <style>body { margin: 0; }</style>
</head>
<body class="campus-ui">
  <header class="cu-bar">
    <div class="cu-bar-inner">
      <a class="cu-brand" href="./">내 자료실</a>
      <nav class="cu-group" aria-label="주 메뉴">
        <a class="cu-button" href="#reading" aria-current="location">읽기 목록</a>
        <a class="cu-button" href="./saved.html">보관함</a>
      </nav>
      <button type="button" class="cu-switch" role="switch" aria-checked="false">다크모드</button>
    </div>
  </header>
  <main class="cu-container" id="reading">
    <article class="cu-card">
      <h1 class="cu-title">읽기 목록</h1>
      <p class="cu-muted">이번 주에 읽을 자료입니다.</p>
      <a class="cu-button cu-button-primary" href="./article.html">첫 자료 열기</a>
    </article>
  </main>
</body>
</html>
```

예시의 `article.html`과 `saved.html`을 실제 자료 주소로 바꾸세요. 검색, 보관함, 테마 전환을 직접 조작할 수 있는 [전체 예제](example/index.html)도 들어 있습니다. 저장소 루트에서 `python -m http.server 8000`을 실행하고 브라우저에서 `http://localhost:8000/example/`을 여세요.

## 구성 요소

| 요소 | 적용 방법 |
| --- | --- |
| 상단 메뉴와 홈 링크 | `.cu-bar` 안에 `.cu-bar-inner`와 `.cu-brand`를 둡니다. |
| 이중 유리 메뉴 | `.cu-group`의 바로 아래에 `.cu-button`을 둡니다. 현재 페이지 링크에는 `aria-current="page"`, 켜진 필터 버튼에는 `aria-pressed="true"`를 붙이면 선택된 항목에 두 번째 유리 효과가 생깁니다. |
| 버튼과 선택지 | 링크나 버튼에는 `.cu-button`, 강조 버튼에는 `.cu-button-primary`를 추가합니다. 행 전체를 누르는 선택지는 `<button class="cu-option" aria-pressed="false">`를 사용합니다. 선택 상태를 바꾸는 코드는 [예제](example/example.js)에 있습니다. |
| 콘텐츠 카드 | `.cu-grid` 안에 `.cu-card`를 배치하면 화면 너비에 맞춰 열 수가 바뀝니다. `.cu-title`, `.cu-card-title`, `.cu-muted`, `.cu-number`로 글자의 역할을 지정합니다. |
| 입력창과 진행률 | 레이블이 있는 입력창에 `.cu-input`, `<progress>`에 `.cu-progress`를 붙입니다. |
| 다크모드 | `role="switch"`가 있는 `.cu-switch` 버튼을 씁니다. 처음에는 기기의 색상 설정을 따르고, 사용자가 전환하면 같은 출처의 브라우저 저장소에 선택을 기억합니다. |
| 테마별 로고 | `.cu-brand` 링크 안에 해당 사이트의 이미지 두 장을 넣고 각각 `.cu-logo-light`, `.cu-logo-dark`를 붙입니다. 두 이미지의 대체 텍스트는 같은 홈 링크 이름을 사용합니다. |

스쿼클 모서리는 카드 44px, 메뉴 그룹 32px, 버튼 24px가 기본입니다. 브라우저가 CSS 스쿼클을 지원하면 기본 기능을 쓰고, 그 외에는 지원되는 요소에 크기에 맞춘 베지어 곡선을 그립니다.

## 리퀴드 글래스 적용하기

- **메뉴와 필터**는 같은 `.cu-group` 안에 `.cu-button`을 두 개 이상 넣으세요. 포인터나 키보드 포커스가 이동하면 유리가 다음 항목 전체로 미끄러집니다. 유리 아래 한글은 원래 글꼴의 벡터 글자로 다시 그려지며, 링크 이름과 줄바꿈은 유지됩니다.
- **터치 화면**에서는 메뉴를 누르는 순간 같은 유리 표면이 나타납니다. 같은 가로 메뉴 안에서 손가락을 옮기면 유리도 따라가며, 손을 떼면 잠시 뒤 사라집니다. 페이지를 스크롤하거나 두 손가락으로 확대하면 손동작을 브라우저에 맡깁니다. 가로 스크롤 메뉴에는 `data-cu-menu="scroll-x"`를 지정해 좌우 스크롤도 사용할 수 있습니다.
- **세로 목차**에는 컨테이너에 `data-cu-menu="list"`, 각 항목에 `.cu-button`을 붙이세요. 가로 300px을 넘는 목차도 행 전체에 유리가 적용됩니다. 현재 페이지는 `aria-current="page"`로 표시합니다.
- **단독 버튼과 큰 선지**에는 포인터가 들어온 지점에서 물결이 퍼집니다. 일반 그룹에서는 가로 300px 또는 세로 84px 이상이면 물결을 씁니다. 목록도 높이가 84px 이상이면 물결을 씁니다.
- **클릭 가능한 카드**는 `<a class="cu-card" href="…">` 또는 `<button class="cu-card">`를 사용하세요. 마우스를 올리면 1.8% 커지고 누른 지점에서 물결이 다시 퍼집니다. 본문을 담은 `<article class="cu-card">`는 정지 상태로 읽을 수 있습니다.
- **동작 줄이기와 강제 색상**에서는 굴절, 확대, 물결을 끕니다. 별도의 SVG나 이미지 다운로드 없이 작동합니다.

기존 테마 설정을 관리하는 사이트는 `<script src="./campus-ui/campus.js" data-campus-external-theme></script>`로 불러오고, 기존 테마 코드에서 `document.documentElement.dataset.campusTheme`을 `light` 또는 `dark`로 지정하세요. 테마 버튼과 저장 키는 기존 코드가 관리합니다.

## 색상과 글꼴 바꾸기

색상과 치수는 `.campus-ui` 아래의 CSS 사용자 지정 속성으로 관리합니다. 아래 값을 키트 CSS **뒤에** 추가하면 지정한 사이트 영역에만 적용됩니다.

```css
.campus-ui.my-site {
  --cu-menu: #24445e;
  --cu-accent: #21536a;
  --cu-card-radius: 36px;
}
[data-campus-theme="dark"] .campus-ui.my-site {
  --cu-menu: #151b20;
  --cu-accent: #edc56d;
  --cu-primary-bg: var(--cu-accent);
}
```

| 기본 색상 | 라이트 | 다크 |
| --- | --- | --- |
| 상단 메뉴 `--cu-menu` | `#19398A` | `#141515` |
| 강조 `--cu-accent` | `#0F0F70` | `#E9C34E` |
| 페이지 `--cu-bg` | `#FFFFFF` | `#202224` |
| 카드 `--cu-surface` | `#FFFFFF` | `#292C2F` |
| 본문 `--cu-ink` | `#27313F` | `#F2DDA3` |

제목은 Gmarket Sans Bold, 본문은 Noto Sans KR, 숫자는 Montserrat를 사용합니다. 본문과 메뉴에서 자주 쓰는 굵기는 동봉된 Noto Sans KR에서 추출한 Regular(400), SemiBold(600), Bold(700)를 사용합니다. CSS 본문과 굴절된 SVG 글자에 같은 획을 그리기 위해서입니다. 자체 글꼴은 `--cu-heading-font`, `--cu-body-font`, `--cu-number-font`로 지정할 수 있습니다.

## 출처와 재사용

이 키트의 CSS, JavaScript, 예제 HTML을 다른 웹사이트에 복사하거나 수정해 사용할 수 있습니다. 학교 로고 자리에는 적용할 사이트의 자체 이름이나 로고를 넣으세요. 원본 디자인은 [산업공학의 이해 학습 사이트](https://snu-ie-406-434-note.vercel.app/)와 [원본 코드](https://github.com/sprakids/snu-ie-406-434-note/tree/49ddb5020e028a6b970ee5f5e311731da78f4040)에서 확인할 수 있습니다.

동봉된 글꼴을 재배포할 때는 각 글꼴의 원본 라이선스 파일을 함께 포함하세요. [Gmarket Sans 라이선스](campus-ui/fonts/GmarketSans-LICENSE.txt), [Noto Sans KR 라이선스](campus-ui/fonts/NotoSansKR-OFL.txt), [Montserrat 라이선스](campus-ui/fonts/Montserrat-OFL.txt)
