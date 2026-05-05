"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

export default function DownloadPage() {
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

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-x-hidden">
      
      {/* 1. 배경 영상 설정 (Background_Video1.mp4) */}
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

      {/* 2. 배경 어둡게 처리 */}
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      {/* 3. 상단 내비게이션 바 */}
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

      {/* 4. 다운로드 콘텐츠 영역 */}
      <section className="relative z-10 w-full max-w-4xl px-6 py-12 flex-grow flex flex-col items-center justify-center">
        <div className="w-full text-center mb-10">
          <h1 className="text-[#d4af37] text-4xl font-bold mb-3">다운로드</h1>
          <p className="text-[#f4d9b6] text-lg opacity-80 font-medium">킬라이드 온라인의 모험을 시작하기 위한 필수 파일을 다운로드하세요.</p>
          <div className="w-24 h-1 bg-[#d4af37] mx-auto mt-6 opacity-60"></div>
        </div>

        {/* 다운로드 박스 */}
        <div className="w-full bg-black/60 border border-[#4a3a2a] rounded-xl p-10 flex flex-col items-center shadow-2xl backdrop-blur-sm">
          <div className="relative w-24 h-24 mb-6">
             <Image src="/UI_2.png" alt="Download Icon" fill className="object-contain opacity-90" />
          </div>
          
          <h2 className="text-2xl font-bold text-[#f4d9b6] mb-4">게임 클라이언트</h2>
          <p className="text-[#f4d9b6] opacity-60 text-center mb-8 leading-relaxed">
            현재 안정적인 서비스 제공을 위해 <br />
            클라이언트 다운로드 준비 중입니다. 잠시만 기다려 주세요.
          </p>

          <button 
            disabled
            className="px-12 py-4 bg-[#24150c] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded-lg opacity-50 cursor-not-allowed transition"
          >
            클라이언트 다운로드 (준비 중)
          </button>
        </div>

        {/* 하단 버튼 */}
        <div className="mt-12">
          <button 
            onClick={() => router.push("/")}
            className="px-10 py-3 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded-lg hover:bg-[#24150c] transition shadow-lg"
          >
            메인으로
          </button>
        </div>
      </section>

      {/* 푸터 영역 (선택사항) */}
      <footer className="relative z-10 w-full text-center py-6 text-[#f4d9b6] text-xs opacity-40">
        © 2026 KILLRIDE ONLINE. ALL RIGHTS RESERVED.
      </footer>

    </main>
  );
}