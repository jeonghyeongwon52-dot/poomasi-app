# 🤝 우리 동네 재능 품앗이 (Poomasi)
> **"가까운 이웃과 함께 나누는 일상의 지혜와 따뜻한 도움"**

![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)
![Socket.io](https://img.shields.io/badge/Socket.io-010101?style=for-the-badge&logo=socketdotio&logoColor=white)

## 📌 프로젝트 개요
**우리 동네 재능 품앗이**는 "가구 옮기기", "전구 갈기", "간단한 코딩 도와주기" 등 전문 업체를 부르기엔 사소하지만 혼자 하기 힘든 일들을 이웃끼리 서로 도와주고 보상을 나누는 **초단기 로컬 서비스 매칭 플랫폼**입니다. 

기존의 대규모 구인/구직 서비스와 달리, **'동네 기반의 신뢰'**를 바탕으로 누구나 도움을 요청하고 자신의 재능을 나눌 수 있는 따뜻한 커뮤니티를 지향합니다.

---

## ✨ 핵심 기능

### 1. 📍 위치 기반 도움 요청/제공 게시판
*   **카테고리 필터링:** 집안일, 반려동물, IT/기기 등 원하는 분야의 도움을 쉽게 찾을 수 있습니다.
*   **지역 기반 조회:** 내 주변의 실시간 요청 건을 우선적으로 확인합니다.
*   **보상 시스템:** '커피 한 잔', '소액의 비용', '다른 도움으로 보답' 등 유연한 보상 설정이 가능합니다.

### 2. 💬 실시간 1:1 채팅 (Socket.io)
*   **즉각적인 소통:** 도움을 주고받기로 한 이웃과 실시간으로 장소와 시간을 조율합니다.
*   **채팅 내역 저장:** 과거 대화 내용을 확인하여 약속을 잊지 않도록 도와줍니다.

### 3. 🔥 신뢰 기반 '품앗이 온도' 시스템
*   **상호 리뷰:** 서비스 완료 후 별점과 후기를 통해 서로의 매너를 평가합니다.
*   **신뢰 지표:** 활동량과 리뷰 점수를 바탕으로 계산된 '품앗이 온도'를 통해 안심하고 거래할 수 있습니다.

---

## 🛠 기술 스택
*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB & Mongoose (NoSQL)
*   **Real-time:** Socket.io
*   **Authentication:** Passport.js (JWT)
*   **File Upload:** Multer

---

## 🚀 API 설계 (RESTful)

| 기능 | Method | Endpoint |
| :--- | :---: | :--- |
| 게시글 목록 | `GET` | `/api/posts` |
| 게시글 작성 | `POST` | `/api/posts` |
| 채팅방 생성 | `POST` | `/api/chats` |
| 채팅 내역 | `GET` | `/api/chats/:chatId/messages` |
| 회원가입 | `POST` | `/api/auth/register` |
| 리뷰 작성 | `POST` | `/api/reviews` |

---

## 📂 프로젝트 구조
```text
project-root/
├── public/              # 정적 파일 (HTML, CSS, JS)
├── routes/              # API 라우터 (post, chat, user 등)
├── models/              # MongoDB 스키마 정의
├── controllers/         # 비즈니스 로직 처리
├── middleware/          # 인증 및 보안 미들웨어
├── uploads/             # 사용자 업로드 이미지 저장
├── app.js               # 서버 엔트리 포인트
└── README.md            # 프로젝트 문서
```

---

## 🏃 시작하기 (Getting Started)

1. **저장소 클론**
   ```bash
   git clone https://github.com/your-username/poomasi.git
   cd poomasi
   ```

2. **패키지 설치**
   ```bash
   npm install
   ```

3. **환경 변수 설정 (.env)**
   `.env` 파일을 생성하고 다음 항목들을 설정하세요 (참조: `.env.example`):
   ```text
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secure_random_string
   NODE_ENV=production
   CLIENT_URL=https://your-frontend-domain.com
   ```

4. **서버 실행**
   ```bash
   npm start
   ```

---

## 🛡 배포 및 보안 (Production)
배포 시 다음 사항을 반드시 확인하세요:
1. **NODE_ENV:** 반드시 `production`으로 설정하여 성능 최적화 및 보안 에러 핸들링을 활성화하세요.
2. **JWT_SECRET:** 무작위로 생성된 강력한 비밀키를 사용하세요.
3. **CORS:** `CLIENT_URL`을 통해 허용된 도메인만 접속 가능하도록 제한하세요.
4. **미들웨어:** `helmet`(보안 헤더), `compression`(응답 압축), `morgan`(로그 기록)이 이미 설정되어 있습니다.


---

## 👥 팀 정보 및 기여
*   **작성자:** [202114098/권정현]

---

**💡 개발 노트:** 이 프로젝트는 Node.js와 Express의 비동기 처리 및 실시간 통신 기능을 학습하기 위해 제작되었습니다. 주니어 개발자로서 클린 코드와 RESTful한 API 설계를 지향합니다.
