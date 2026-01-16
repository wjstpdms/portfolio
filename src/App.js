import { Server, Cloud, Terminal } from "lucide-react";

export default function App() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        {/* Header */}
        <header style={styles.header}>
          <h1 style={styles.name}>전세은</h1>
          <p style={styles.role}>클라우드 엔지니어링에 대한 열정을 가진 대학생</p>
        </header>

        {/* About */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <Terminal size={18} /> About Me
          </h2>
          <p style={styles.text}>
            리눅스 및 윈도우 서버 운영 경험을 기반으로,
            클라우드 환경에서 안정적인 인프라 구축과 운영을 목표로 하는 엔지니어입니다.
            <br />
            개인 프로젝트를 통해 배포, 모니터링, 장애 대응 경험을 쌓고 있습니다.
          </p>
        </section>

        {/* Skills */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <Server size={18} /> Skills
          </h2>
          <ul style={styles.list}>
            <li>Linux / Windows Server 운영</li>
            <li>AWS EC2, S3, IAM, VPC</li>
            <li>Nginx, Apache</li>
            <li>Docker 기초</li>
            <li>Git / GitHub</li>
          </ul>
        </section>

        {/* Experience & Education */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>
            <Cloud size={18} /> Education & Experience
          </h2>



            <div style={styles.card}>
              <h3 style={styles.cardTitle}>네이버 클라우드 아카데미</h3>
              <p style={styles.cardDesc}>
                클라우드 인프라 기초 교육 과정
              </p>
              <ul style={styles.cardList}>
                <li>클라우드 인프라 기초 및 주요 서비스 이해</li>
              </ul>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>AWS AI 캠프</h3>
              <p style={styles.cardDesc}>
                단기 집중 AI·클라우드 캠프
              </p>
              <ul style={styles.cardList}>
                <li>3-Tier 아키텍처 설계 및 구축 경험</li>
              </ul>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>serverless 프로젝트</h3>
              <p style={styles.cardDesc}>
                서버리스 기반 챗봇 인프라 구현
              </p>
              <ul style={styles.cardList}>
                <li>s3 프론트엔드 배포 및 람다 함수를 활용한 백엔드 배포</li>
                <li>Lambda에서 Amazon Bedrock을 호출하여 AI 모델 기반 챗봇 응답 생성</li>
                <li>프론트엔드(S3) ↔ Lambda ↔ AI(Bedrock) ↔ DB(RDS)로 이어지는 엔드투엔드 요청 흐름 설계</li>

              </ul>
            </div>

            <div style={styles.card}>
              <h3 style={styles.cardTitle}>AWS 자격증반 수강</h3>
              <p style={styles.cardDesc}>
                AWS CLF, AIF 자격증반 수강 및 대비
              </p>
              <ul style={styles.cardList}>
                <li>AWS의 핵심 서비스 이해와 클라우드 설계 원칙 학습</li>
                <li>실전 문제 풀이를 통한 시험 대비 역량 강화</li>
                <li>문제 풀이 사이트 및 학습 자료로 부족한 부분 보완</li>

              </ul>
            </div>

          

            <div style={styles.cardGrid}>
            <div style={styles.card}>
              <h3 style={styles.cardTitle}>
                AWS EC2 기반 개인 포트폴리오 서버 운영
              </h3>
              <p style={styles.cardDesc}>
                개인 웹 서비스 인프라 구축 및 운영
              </p>
              <ul style={styles.cardList}>
                <li>Linux 서버 배포 및 Nginx 웹 서버 구성</li>
                <li>보안 그룹, 포트 관리, 장애 대응 경험</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Architecture */}
        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Architecture</h2>
          <div style={styles.archBox}>
            <img
              src="/architecture/restaurant-chatbot-arch.png"
              alt="Restaurant Recommendation Chatbot Architecture"
              style={styles.archImage}
            />
          </div>
        </section>

        {/* Footer */}
        <footer style={styles.footer}>
          © 2026 Cloud Engineer Portfolio
        </footer>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #0f172a, #020617)",
    display: "flex",
    justifyContent: "center",
    color: "#e5e7eb",
    fontFamily: "Pretendard, system-ui, sans-serif",
  },
  container: {
    width: "100%",
    maxWidth: "820px",
    padding: "60px 24px",
  },
  header: {
    textAlign: "center",
    marginBottom: "64px",
  },
  name: {
    fontSize: "36px",
    fontWeight: "700",
    marginBottom: "8px",
  },
  role: {
    color: "#60a5fa",
    fontSize: "16px",
    letterSpacing: "0.5px",
  },
  section: {
    marginBottom: "56px",
  },
  sectionTitle: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    fontSize: "20px",
    marginBottom: "16px",
    color: "#93c5fd",
  },
  text: {
    lineHeight: "1.7",
    color: "#d1d5db",
  },
  list: {
    listStyle: "none",
    padding: 0,
    lineHeight: "1.8",
    color: "#d1d5db",
  },

  /* Cards */
  cardGrid: {
    display: "grid",
    gridTemplateColumns: "1fr",
    gap: "20px",
  },
  card: {
    background: "#020617",
    border: "1px solid #1e293b",
    borderRadius: "12px",
    padding: "20px",
  },
  cardTitle: {
    fontSize: "18px",
    fontWeight: "600",
    marginBottom: "6px",
  },
  cardDesc: {
    fontSize: "14px",
    color: "#94a3b8",
    marginBottom: "12px",
  },
  cardList: {
    paddingLeft: "18px",
    color: "#d1d5db",
    lineHeight: "1.7",
  },

  archBox: {
    background: "#020617",
    border: "1px solid #1e293b",
    borderRadius: "12px",
    padding: "20px",
    textAlign: "center",
  },
  archImage: {
    maxWidth: "100%",
    borderRadius: "8px",
  },
  footer: {
    textAlign: "center",
    fontSize: "13px",
    color: "#64748b",
    marginTop: "80px",
  },
};
