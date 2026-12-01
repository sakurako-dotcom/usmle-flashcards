# USMLE 플래시카드

USMLE Step 1 high-yield 내용을 복습하는 간단한 웹 플래시카드입니다. 설치 없이 브라우저만 있으면 동작합니다.

## 사용법

1. `index.html` 파일을 더블클릭해서 브라우저로 엽니다.
2. 카드를 클릭하거나 Space 키를 누르면 정답이 보입니다.
3. "알고 있음" 또는 "모름"을 누르면 기록되고 다음 카드로 넘어갑니다.
4. "모름만 복습"을 누르면 틀린 카드만 다시 볼 수 있습니다.

기록은 브라우저(localStorage)에 저장되므로 새로고침해도 남아 있습니다.

## 카드 추가하기

`cards.js` 파일의 배열에 아래 형식으로 한 줄을 추가하면 됩니다.

```js
{ subject: "Pathology", front: "질문", back: "정답" },
```

## 파일 구성

- `index.html`: 화면 구조
- `style.css`: 디자인과 카드 뒤집기 애니메이션
- `app.js`: 카드 넘기기, 알고/모름 기록 로직
- `cards.js`: 카드 데이터

## 자동 검사 (GitHub Actions)

PR이 올라오면 `scripts/validate-cards.js`가 자동으로 실행되어 카드 형식을 검사합니다.

- `subject`, `front`, `back` 세 항목이 모두 있고 비어 있지 않은지
- 오타 등으로 알 수 없는 항목이 섞이지 않았는지
- 과목명이 허용 목록(`ALLOWED_SUBJECTS`)에 있는지
- 같은 질문이 중복되지 않았는지

통과하면 PR에 초록 체크, 실패하면 빨간 X가 표시됩니다. 내 컴퓨터에서 미리 확인하려면 `node scripts/validate-cards.js`를 실행하면 됩니다.
