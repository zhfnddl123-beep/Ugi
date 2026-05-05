"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface Notice {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
}

export default function NoticePage() {
  const router = useRouter();
  const [notices, setNotices] = useState<Notice[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const noticesPerPage = 5; // 한 페이지에 보여줄 글의 개수

  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" }, 
    { name: "다운로드", icon: "/UI_2.png" }, 
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "자유시장", icon: "/UI_0.png" }, 
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  const menuPaths = ["/notice", "/download", "/community", "/market", "/ranking", "/support"];

  const loadNotices = () => {
    const storedNotices = localStorage.getItem("noticeList");
    if (storedNotices) {
      try {
        setNotices(JSON.parse(storedNotices));
      } catch (e) {
        console.error("데이터를 불러오는 중 오류가 발생했습니다.", e);
      }
    }
  };

  useEffect(() => {
    loadNotices();
    window.addEventListener("storage", loadNotices);
    return () => window.removeEventListener("storage", loadNotices);
  }, []);

  const handleNoticeClick = (id: number) => {
    router.push(`/notice/${id}`);
  };

  // 페이지네이션 계산
  const indexOfLastNotice = currentPage * noticesPerPage;
  const indexOfFirstNotice = indexOfLastNotice - noticesPerPage;
  const currentNotices = notices.slice(indexOfFirstNotice, indexOfLastNotice);
  const totalPages = Math.ceil(notices.length / noticesPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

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

      {/* 상단 내비게이션 바 */}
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

      {/* 공지사항 게시판 영역 */}
      <section className="relative z-10 w-full max-w-5xl px-6 py-12">
        <div className="flex justify-between items-end mb-6 border-b border-[#4a3a2a] pb-4">
          <div>
            <h1 className="text-[#d4af37] text-3xl font-bold mb-2">공지사항</h1>
            <p className="text-[#f4d9b6] text-sm opacity-80">킬라이드 온라인의 새로운 소식과 업데이트를 확인하세요.</p>
          </div>
          <button 
            onClick={() => router.push("/notice/write")}
            className="px-6 py-2 bg-[#d4af37] text-[#110703] font-bold rounded hover:bg-[#f4d9b6] transition"
          >
            글쓰기
          </button>
        </div>

        {/* 게시물 목록 */}
        <div className="w-full bg-black/40 border border-[#4a3a2a] rounded-lg min-h-[480px] p-6 flex flex-col justify-between">
          <div>
            {currentNotices.length === 0 ? (
              <div className="flex items-center justify-center min-h-[380px]">
                <p className="text-[#f4d9b6] opacity-60">등록된 공지사항이 없습니다.</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 min-h-[380px]">
                {/* 1. 실제 존재하는 게시물 렌더링 (최대 5개) */}
                {currentNotices.map((notice) => (
                  <div 
                    key={notice.id} 
                    onClick={() => handleNoticeClick(notice.id)}
                    className="p-4 border border-[#3a2517] bg-black/50 rounded-lg flex justify-between items-center text-[#f4d9b6] cursor-pointer hover:bg-[#24150c]/50 transition h-[76px]"
                  >
                    <div>
                      <h3 className="text-[#d4af37] text-lg font-bold">{notice.title}</h3>
                      <p className="text-sm opacity-60 mt-1 truncate w-[600px]">{notice.content}</p>
                    </div>
                    <div className="text-right text-xs opacity-70">
                      <p>작성자: {notice.author}</p>
                      <p>{notice.date}</p>
                    </div>
                  </div>
                ))}

                {/* 2. 게시물이 5개 미만일 때 부족한 만큼 빈 행(Row)을 채워 높이 고정 */}
                {Array.from({ length: noticesPerPage - currentNotices.length }).map((_, idx) => (
                  <div 
                    key={`empty-row-${idx}`} 
                    className="p-4 border border-transparent bg-transparent rounded-lg h-[76px]"
                  >
                    {/* 빈 공간 유지용 행 */}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* 페이지네이션 버튼 영역 */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4 mt-8">
              <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-4 py-2 bg-[#24150c] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded disabled:opacity-30 transition"
              >
                이전
              </button>
              
              <span className="text-[#d4af37] font-bold">
                {currentPage} / {totalPages}
              </span>

              <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-4 py-2 bg-[#24150c] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded disabled:opacity-30 transition"
              >
                다음
              </button>
            </div>
          )}
        </div>

        {/* 하단 버튼 */}
        <div className="flex justify-center mt-10">
          <button 
            onClick={() => router.push("/")}
            className="px-10 py-3 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#24150c] transition"
          >
            메인으로
          </button>
        </div>
      </section>
    </main>
  );
}