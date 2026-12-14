# MHD-todolist

만학도 세 번째 프로젝트, 투두리스트 만들기입니다.

별도의 프레임워크나 라이브러리를 사용하지 않고 HTML, CSS, Vanilla JavaScript만을 활용해서 투두리스트를 만들어봤습니다.

CRUD 기능을 직접 구현하면서 자바스크립트를 활용한 데이터 관리, DOM 조작, 이벤트 위임 등을 공부하기 위해 진행한 프로젝트입니다.

## 📅 프로젝트 진행 기간

2024.02 ~ 2026.12

## 🛠️ 사용 기술

- HTML5
- CSS3
- Vanilla JavaScript
- Web Storage API (localStorage)

## 📋 주요 기능

- 새로운 할 일 생성 (Create)
- 저장된 할 일 불러오기 (Read)
- 할 일의 완료 상태 및 타이틀 수정 (Update)
- 할 일 삭제 (Delete)
- localStorage를 활용한 데이터 저장 및 유지
- 완료된 할 일에 취소선 표시
- 마우스 및 포커스 상태에 따른 수정·삭제 버튼 표시
- Enter 키를 활용한 수정 내용 저장
- Esc 키를 활용한 수정 취소

## 📂 파일 구성

```
MHD-todolist/
├── index.html
├── style.css
├── index.js
└── README.md
```

## 💻 실행 방법

저장소의 코드를 다운로드한 후 VS Code의 Live Server 등을 활용하여 localhost 환경에서 실행하시면 됩니다.

별도의 패키지 설치나 빌드 과정은 필요하지 않습니다.

할 일 데이터는 브라우저의 localStorage에 저장되며, 별도의 서버나 데이터베이스는 사용하지 않습니다.

## 📚 프로젝트에서 공부한 내용

- HTML template 태그를 활용한 DOM 요소 생성
- CRUD 구현 및 데이터 구조 설계
- JSON과 localStorage를 활용한 데이터 관리
- 이벤트 위임 및 키보드 이벤트 처리
- 함수의 역할 분리 및 코드 리팩터링
- CSS 스타일링과 기본적인 UI/UX 개선

## 🔗 관련 블로그

프로젝트의 전체 구현 과정과 코드에 대한 설명은 아래 블로그에서 확인하실 수 있습니다.

- [BigTop_Log](https://bigtop.tistory.com/)
- [만학도 프로젝트 - JavaScript TodoList](https://bigtop.tistory.com/category/%EB%A7%8C%ED%95%99%EB%8F%84%20%ED%94%84%EB%A1%9C%EC%A0%9D%ED%8A%B8/JavaScript%20TodoList)

질문이나 잘못된 부분, 혹은 좀 더 좋은 방향이 있다면 편하게 의견 남겨주세요.

함께 공부하고 성장하는 데 큰 도움이 될 것 같습니다. :)

감사합니다.