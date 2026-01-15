import { useState } from 'react';
import {
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  Moon,
  Sun,
  ThumbsUp,
  Users,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

/* ===== 데이터 ===== */
const experienceData = [
  {
    year: 2022,
    certifications: 1,
    activities: 2,
    certDetail: "AWS 학생 교육 프로그램 수료",
    actDetail: "자료구조 / 알고리즘 학습"
  },
  {
    year: 2023,
    certifications: 2,
    activities: 3,
    certDetail: "AWS CLF\nAWS SAA",
    actDetail: "EC2, S3 기반 웹 서비스 구축"
  },
  {
    year: 2024,
    certifications: 3,
    activities: 4,
    certDetail: "AWS AI Practitioner",
    actDetail: "DevOps 동아리 활동\n웹 서버 프로젝트"
  },
  {
    year: 2025,
    certifications: 5,
    activities: 5,
    certDetail: "AWS Professional 목표",
    actDetail: "클라우드 프로젝트 리드"
  },
];

const projectExperience = [
  { name: '인프라 / DevOps', value: 40 },
  { name: '백엔드', value: 30 },
  { name: '클라우드', value: 20 },
  { name: '모니터링', value: 10 },
];

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

/* ===== 컴포넌트 ===== */
export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [likeCount, setLikeCount] = useState(0);
  const [expandedSections, setExpandedSections] = useState(new Set());

  const toggleSection = (key) => {
    setExpandedSections(prev => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const baseBg = darkMode ? 'bg-gray-900' : 'bg-gray-100';
  const cardBg = darkMode ? 'bg-gray-800' : 'bg-white';
  const textColor = darkMode ? 'text-white' : 'text-gray-800';

  return (
    <div className={`min-h-screen ${baseBg} ${textColor}`}>
      <div className="max-w-6xl mx-auto p-6">

        {/* 상단 상태 바 */}
        <div className={`${cardBg} p-4 rounded-lg mb-8 flex justify-between items-center`}>
          <div className="flex gap-6">
            <div className="flex items-center">
              <Users className="mr-2" size={18} />
              방문자 수: 데모
            </div>
            <div className="flex items-center">
              <ThumbsUp className="mr-2" size={18} />
              좋아요: {likeCount}
            </div>
          </div>

          <button
            onClick={() => setLikeCount(prev => prev + 1)}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            좋아요
          </button>
        </div>

        {/* 헤더 */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h1 className="text-4xl font-bold">전세은</h1>
            <p className="text-blue-500 text-xl">클라우드 엔지니어링에 대한 열정을 가진 대학생 지망</p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full bg-gray-700 text-white"
          >
            {darkMode ? <Sun /> : <Moon />}
          </button>
        </header>

        {/* 성장 차트 */}
        <div className={`${cardBg} p-6 rounded-lg mb-8`}>
          <h2 className="text-2xl font-bold mb-4">성장 추이</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={experienceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="year" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line dataKey="certifications" stroke="#8884d8" />
              <Line dataKey="activities" stroke="#82ca9d" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* 연도별 상세 이력 (접고 펼치기) */}
        <div className={`${cardBg} p-6 rounded-lg mb-8`}>
          <h2 className="text-2xl font-bold mb-4">연도별 상세 이력</h2>

          {experienceData.map(item => {
            const isOpen = expandedSections.has(item.year);

            return (
              <div key={item.year} className="border-b py-3">
                <button
                  onClick={() => toggleSection(item.year)}
                  className="w-full flex justify-between items-center font-semibold"
                >
                  <span>{item.year}년</span>
                  {isOpen ? <ChevronUp /> : <ChevronDown />}
                </button>

                {isOpen && (
                  <div className="mt-3 text-sm text-gray-500 whitespace-pre-line">
                    <p><strong>📜 자격증</strong></p>
                    <p>{item.certDetail}</p>

                    <p className="mt-2"><strong>🛠 활동</strong></p>
                    <p>{item.actDetail}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* 기술 비중 */}
        <div className={`${cardBg} p-6 rounded-lg mb-8`}>
          <h2 className="text-2xl font-bold mb-4">기술 경험 비중</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={projectExperience}
                dataKey="value"
                outerRadius={100}
                label
              >
                {projectExperience.map((_, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* 연락처 */}
        <footer className={`${cardBg} p-6 rounded-lg flex gap-6 justify-center`}>
          <Mail />
          <Phone />
          <Github />
          <Linkedin />
        </footer>

      </div>
    </div>
  );
}
