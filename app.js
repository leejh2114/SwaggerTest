// Express 서버 생성 및 Swagger 설정을 위한 라이브러리 불러오기
const express = require('express');              // 웹 서버 프레임워크
const swaggerUi = require('swagger-ui-express'); // Swagger UI (API 문서 화면)
const YAML = require('yamljs');                  // YAML 파일을 JS 객체로 변환

// Express 애플리케이션 생성
const app = express();

// 서버 포트 설정 (localhost:3000)
const PORT = 3000;

// JSON 형식의 요청 body를 파싱하기 위한 미들웨어
app.use(express.json());


// =========================
// 📄 Swagger 설정 영역
// =========================

// openapi.yaml 파일을 읽어서 Swagger 문서로 변환
const swaggerDocument = YAML.load('./openapi.yaml');

// /docs 경로로 접속하면 Swagger UI 화면 표시
app.use('/docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));


// =========================
// 🧪 테스트용 API
// =========================

// 기본 루트 API (서버 정상 동작 확인용)
app.get('/', (req, res) => {
  res.json({
    message: 'API server running'
  });
});


// =========================
// 🚀 서버 실행
// =========================

// 지정한 PORT로 서버 실행
app.listen(PORT, () => {
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`📄 Swagger: http://localhost:${PORT}/docs`);
});


// =========================
// 🎯 실제 API (JWT 인증 예제)
// =========================

// 오늘 목표 조회 API
app.get('/goals/today', (req, res) => {

  // 요청 헤더에서 Authorization 값 추출 (Bearer 토큰)
  const auth = req.headers.authorization;

  // 토큰이 없으면 401 Unauthorized 반환
  if (!auth) {
    return res.status(401).json({
      message: '토큰 없음'
    });
  }

  // 정상 요청 시 더미 데이터 반환
  res.json({
    todayTotalTime: "04:38:23",
    todayTotalCount: 3,
    todayCompleteCount: 2
  });
});