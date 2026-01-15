function Projects() {
  return (
    <section style={{ padding: '40px', background: '#f5f5f5' }}>
      <h2>Projects</h2>

      <div>
        <h3>개인 포트폴리오 웹 서비스</h3>
        <p>
          AWS EC2 리눅스 서버에 React 정적 웹 사이트를 배포하고,
          Nginx로 서비스 운영
        </p>
        <ul>
          <li>EC2 (Amazon Linux)</li>
          <li>Nginx 웹 서버 설정</li>
          <li>GitHub 기반 소스 관리</li>
        </ul>
      </div>
    </section>
  );
}

export default Projects;
