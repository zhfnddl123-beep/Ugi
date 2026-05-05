"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function MarketWritePage() {
  const [nickname, setNickname] = useState("");
  const [category, setCategory] = useState("[판매]"); // 말머리 상태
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

    const existingPosts = localStorage.getItem("marketList");
    let postList = [];
    if (existingPosts) {
      postList = JSON.parse(existingPosts);
    }

    // 선택한 말머리를 제목 앞에 결합하여 저장
    const newPost = {
      id: Date.now(),
      title: `${category} ${title}`,
      content,
      author: nickname,
      date: new Date().toLocaleDateString("ko-KR"),
      status: "거래중", // 글 등록 시 기본값
    };

    postList.unshift(newPost);
    localStorage.setItem("marketList", JSON.stringify(postList));

    window.dispatchEvent(new Event("storage"));

    alert("게시글이 등록되었습니다.");
    router.push("/market");
  };

  if (!isLoggedIn) {
    return (
      <main className="min-h-screen w-full flex items-center justify-center bg-[#1a0f0a] text-[#f4d9b6]">
        <p>권한을 확인하는 중입니다...</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-x-hidden pb-4 select-none">
      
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

      {/* 상단 내비게이션 바: 상단 여백 및 메뉴 규격 절대 수정 안 함 */}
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

      {/* 가운데 양식 박스: margin-top을 추가하여 아래로 위치 조정 (스크롤 없음) */}
      <div className="relative z-10 w-full max-w-2xl bg-black/60 p-6 border border-[#4a3a2a] rounded-lg mt-20">
        <h2 className="text-[#d4af37] text-2xl font-bold mb-4">자유시장 글쓰기</h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <label className="text-[#d4af37] font-bold text-sm">작성자</label>
            <input 
              type="text" 
              value={nickname} 
              readOnly 
              className="w-full p-2.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none opacity-60 cursor-default text-sm" 
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[#d4af37] font-bold text-sm">말머리</label>
            <select 
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-2.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none focus:border-[#d4af37] transition cursor-pointer text-sm"
            >
              <option value="[판매]" className="bg-[#1a0f0a]">판매</option>
              <option value="[구매]" className="bg-[#1a0f0a]">구매</option>
              <option value="[교환]" className="bg-[#1a0f0a]">교환</option>
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[#d4af37] font-bold text-sm">제목</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="게시글 제목을 입력하세요" 
              className="w-full p-2.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none focus:border-[#d4af37] transition text-sm" 
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-[#d4af37] font-bold text-sm">거래내용</label>
            <textarea 
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="게시글 내용을 입력하세요" 
              rows={6}
              className="w-full p-2.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] rounded focus:outline-none focus:border-[#d4af37] transition resize-none text-sm" 
            />
          </div>

          <div className="flex justify-between mt-2">
            <button 
              type="button" 
              onClick={() => router.back()} 
              className="px-8 py-2.5 bg-[#110703] border border-[#3a2517] text-[#f4d9b6] font-bold rounded hover:bg-[#3a2517] transition text-sm"
            >
              취소
            </button>
            <button 
              type="submit" 
              className="px-8 py-2.5 bg-[#d4af37] text-[#110703] font-bold rounded hover:bg-[#f4d9b6] transition text-sm"
            >
              등록하기
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}