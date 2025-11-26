1. Fetch API
- 자바스크립트 내장 함수로, 네트워크 요청을 보내고 응답받는 최신 표준 방법
- Promise 기반으로 비동기 처리 가능
- 문법은 fetch(url, options) 형태
- GET, POST 등 HTTP 메서드를 직접 설정 가능
- JSON 파싱 등 직접 처리 필요
- 브라우저 호환성과 사용법이 간단함

2. Fetch 기본 사용법
fetch(‘https://api.example.com/data’).then(response => response.json()).then(data => console.log(data)).catch(error => console.error(error));
- 비동기 작업 완료 후 then/catch로 결과 처리
- async/await와 함께 쓰면 더 직관적

3. Axios
- Promise 기반 HTTP 클라이언트 라이브러리 (브라우저 + Node.js 지원)
- fetch보다 간결한 문법과 다양한 추가 기능 제공
- 자동으로 JSON 요청/응답 처리
- 요청 취소, 인터셉터, 타임아웃 설정, 오류 구분 등 고급 기능 내장
- 다양한 브라우저와 환경 호환 지원

4. Axios 주요 기능 및 사용법
- 설치: `npm install axios`
- GET 요청 예
axios.get(’/api/users’).then(res => console.log(res.data)).catch(err => console.error(err));
- POST 요청 예
axios.post(’/api/login’, {email: ‘test@example.com’,password: ‘1234’}).then(res => console.log(res.data)).catch(err => console.error(err));