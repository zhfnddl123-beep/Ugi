"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function NoticeWritePage() {
  const [nickname, setNickname] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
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

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/"); 
    } else {
      try {
        const user = JSON.parse(loggedInUser);
        setNickname(user.nickname || "");
        setIsLoggedIn(true);
      } catch (error) {
        setIsLoggedIn(false);
        router.push("/");
      }
    }
  }, [router]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 모두 입력해 주세요.");
      return;
    }

    const existingNotices = localStorage.getItem("noticeList");
    let noticeList = [];
    if (existingNotices) {
      noticeList = JSON.parse(existingNotices);
    }

    const newNotice = {
      id: Date.now(),
      title,
      content,
      author: nickname,
      date: new Date().toLocaleDateString("ko-KR"),
    };

    noticeList.unshift(newNotice);
    localStorage.setItem("noticeList", JSON.stringify(noticeList));

    window.dispatchEvent(new Event("storage"));

    alert("공지사항이 등록되었습니다.");
    router.push("/notice");
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen w-full flex items-center justify-center bg-[#1a0f0a] text-[#f4d9b6]">
        <p>권한을 확인하는 중입니다...</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-x-hidden pb-12">
      
      {/* 배경 영상 설정 (Background_Video1.mp4) */}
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

      <div className="relative z-10 w-full max-w-2xl bg-black/60 p-8 border border-[#4a3a2a] rounded-lg mt-12">
        <h2 className="text-[#d4af37] text-2xl font-bold mb-6">공지사항 작성</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="text-[#d4af37] font-bold">작성자</label>
            <input 
              type="text" 
              value={nickname} 
              readOnly 
              className="w-full p-3 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none" 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[#d4af37] font-bold">제목</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="공지사항 제목을 입력하세요" 
              className="w-full p-3 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none" 
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[#d4af37] font-bold">내용</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="공지사항 내용을 입력하세요" 
              rows={8}
              className="w-full p-3 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none resize-none" 
            />
          </div>

          <div className="flex justify-between mt-4">
            <button 
              type="button" 
              onClick={() => router.back()} 
              className="px-8 py-3 bg-[#110703] border border-[#3a2517] text-[#f4d9b6] font-bold rounded hover:bg-[#3a2517] transition"
            >
              취소
            </button>
            <button 
              type="submit" 
              className="px-8 py-3 bg-[#d4af37] text-[#110703] font-bold rounded hover:bg-[#f4d9b6] transition"
            >
              등록하기
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}