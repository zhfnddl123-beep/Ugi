"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function RankingPage() {
  const router = useRouter();

  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" }, 
    { name: "다운로드", icon: "/UI_2.png" }, 
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "자유시장", icon: "/UI_0.png" }, 
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  const menuPaths = ["/notice", "/download", "/community", "/market", "/ranking", "/support"];

  // 1위부터 10위까지의 순위 배열 생성
  const ranks = Array.from({ length: 10 }, (_, i) => i + 1);

  // 모든 칸을 빈 칸으로 표시하는 테이블 컴포넌트
  const RankTable = ({ title }: { title: string }) => (
    <div className="w-full bg-black/70 border border-[#4a3a2a] rounded-xl overflow-hidden shadow-2xl backdrop-blur-md flex flex-col">
      <div className="bg-[#24150c] text-[#d4af37] text-center py-3.5 border-b border-[#4a3a2a] font-bold text-lg tracking-widest">
        {title}
      </div>
      <table className="w-full border-collapse text-xs sm:text-sm table-fixed">
        <thead>
          <tr className="bg-black/40 text-[#f4d9b6] border-b border-[#4a3a2a]/40 h-[42px]">
            <th className="px-2 py-1 font-bold text-center w-[20%] align-middle">순위</th>
            <th className="px-2 py-1 font-bold text-center w-[40%] align-middle">닉네임</th>
            <th className="px-2 py-1 font-bold text-center w-[20%] align-middle">성별</th>
            <th className="px-2 py-1 font-bold text-center w-[20%] align-middle">레벨</th>
          </tr>
        </thead>
        <tbody>
          {ranks.map((rank) => (
            <tr 
              key={rank} 
              className={`border-b border-[#4a3a2a]/10 text-[#f4d9b6] hover:bg-white/5 transition-colors h-[34px] ${
                rank === 1 ? "bg-[#d4af37]/5" : ""
              }`}
            >
              <td className="px-2 font-bold text-center align-middle">
                {rank === 1 ? (
                  <span className="text-[#ffd700] whitespace-nowrap">🥇 {rank}위</span>
                ) : rank === 2 ? (
                  <span className="text-[#c0c0c0] whitespace-nowrap">🥈 {rank}위</span>
                ) : rank === 3 ? (
                  <span className="text-[#cd7f32] whitespace-nowrap">🥉 {rank}위</span>
                ) : (
                  <span className="whitespace-nowrap">{rank}위</span>
                )}
              </td>
              {/* 모든 데이터 칸을 빈 칸('-')으로 표시하고 투명도 적용 */}
              <td className="px-2 opacity-40 text-center align-middle">-</td>
              <td className="px-2 opacity-40 text-center align-middle">-</td>
              <td className="px-2 font-mono opacity-40 text-center align-middle whitespace-nowrap">-</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-x-hidden">
      
      {/* 배경 영상 설정 */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        style={{ pointerEvents: 'none' }}
      >
        <source src="/Background_Video1.mp4" type="video/mp4" />
        지원되지 않는 브라우저입니다.
      </video>

      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* 상단 내비게이션 바 (상단 크기 및 여백 완벽 유지) */}
      <header className="relative z-20 w-full bg-black/60 border-b border-[#4a3a2a] pt-5 pb-4">
        <nav className="max-w-6xl mx-auto flex justify-center gap-14 sm:gap-20 px-4">
          {menuItems.map((item, index) => (
            <a 
              key={item.name} 
              href={menuPaths[index]} 
              className="flex flex-col items-center gap-2 group scale-95 sm:scale-100 transition-transform"
            >
              <div className="relative w-10 h-10 sm:w-14 sm:h-14">
                <Image 
                  src={item.icon} 
                  alt={item.name} 
                  fill 
                  sizes="(max-width: 640px) 40px, 56px"
                  className="object-contain opacity-80 group-hover:opacity-100 transition-opacity" 
                />
              </div>
              <span className="text-[#d4af37] text-sm sm:text-base font-bold group-hover:text-[#f4d9b6] transition-colors drop-shadow-md">
                {item.name}
              </span>
            </a>
          ))}
        </nav>
      </header>

      {/* 랭킹 콘텐츠 영역 - 중앙 배치 및 여백 압축 */}
      <section className="relative z-10 w-full max-w-6xl px-6 py-6 flex-grow flex flex-col justify-center items-center">
        <div className="text-center mb-6 mt-2">
          <h1 className="text-[#d4af37] text-3xl font-bold mb-1">명예의 전당</h1>
          <p className="text-[#f4d9b6] text-sm opacity-80 font-medium">전설의 전장에 등록된 용사들의 랭킹을 한눈에 확인하세요.</p>
        </div>

        {/* 3단 병렬 랭킹 그리드 */}
        <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <RankTable title="전사" />
          <RankTable title="사제" />
          <RankTable title="에스퍼" />
        </div>

        {/* 하단 메인으로 버튼 */}
        <div className="mb-4">
          <button 
            onClick={() => router.push("/")}
            className="px-12 py-3 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded-lg hover:bg-[#24150c] transition shadow-xl active:scale-95"
          >
            메인으로
          </button>
        </div>
      </section>

      {/* 푸터 영역 */}
      <footer className="relative z-10 w-full text-center py-4 text-[#f4d9b6] text-[10px] opacity-30">
        © 2026 KILLRIDE ONLINE. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}