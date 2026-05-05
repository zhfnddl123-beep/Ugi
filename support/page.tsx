"use client";

import { useEffect, useState, FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface InquiryPost {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  type: string;
  status: "답변 대기중" | "답변 완료";
}

export default function SupportPage() {
  const router = useRouter();
  
  const [nickname, setNickname] = useState("");
  const [loginId, setLoginId] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [inquiries, setInquiries] = useState<InquiryPost[]>([]);
  const [isWriting, setIsWriting] = useState(false);
  
  const [inquiryType, setInquiryType] = useState("게임 설치 및 실행");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 5;

  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" },
    { name: "다운로드", icon: "/UI_2.png" },
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "자유시장", icon: "/UI_0.png" },
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  const menuPaths = ["/notice", "/download", "/community", "/market", "/ranking", "/support"];

  const loadInquiries = () => {
    const storedInquiries = localStorage.getItem("inquiries");
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      try {
        const user = JSON.parse(loggedInUser);
        setNickname(user.nickname || "모험가");
        setLoginId(user.id || "Test");
        setIsLoggedIn(true);

        if (storedInquiries) {
          const parsed = JSON.parse(storedInquiries);
          // 로그인한 사용자의 문의만 필터링
          setInquiries(parsed.filter((item: any) => item.loginId === user.id || item.author === user.nickname));
        }
      } catch (e) {
        console.error("데이터 로딩 오류", e);
        setIsLoggedIn(false);
        router.push("/");
      }
    } else {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/");
    }
  };

  useEffect(() => {
    loadInquiries();
    window.addEventListener("storage", loadInquiries);
    return () => window.removeEventListener("storage", loadInquiries);
  }, [router]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !content.trim()) {
      alert("제목과 내용을 모두 입력해 주세요.");
      return;
    }

    const newInquiry: InquiryPost = {
      id: Date.now(),
      title,
      content,
      author: nickname,
      date: new Date().toLocaleDateString(),
      type: inquiryType,
      status: "답변 대기중"
    };

    const existing = JSON.parse(localStorage.getItem("inquiries") || "[]");
    existing.push(newInquiry);
    localStorage.setItem("inquiries", JSON.stringify(existing));

    setInquiries(existing.filter((item: any) => item.loginId === loginId || item.author === nickname));
    alert("문의가 접수되었습니다.");

    // 상태 초기화
    setTitle("");
    setContent("");
    setIsWriting(false);
  };

  // 페이지네이션 계산
  const indexOfLastPost = currentPage * postsPerPage;
  const indexOfFirstPost = indexOfLastPost - postsPerPage;
  const currentInquiries = inquiries.slice(indexOfFirstPost, indexOfLastPost);
  const totalPages = Math.ceil(inquiries.length / postsPerPage);

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  const emptyItems = Array.from({ length: postsPerPage - currentInquiries.length });

  if (!isLoggedIn) return null;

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

      {/* 콘텐츠 영역 */}
      <section className="relative z-10 w-full max-w-5xl px-6 py-12">
        <div className="flex justify-between items-end mb-6 border-b border-[#4a3a2a] pb-4">
          <div>
            <h1 className="text-[#d4af37] text-3xl font-bold mb-2">고객지원</h1>
            <p className="text-[#f4d9b6] text-sm opacity-80">1:1 문의를 통해 소중한 의견을 남겨주세요.</p>
          </div>
          
          {!isWriting && (
            <button 
              onClick={() => setIsWriting(true)}
              className="px-6 py-2 bg-[#d4af37] text-[#110703] font-bold rounded hover:bg-[#f4d9b6] transition"
            >
              문의하기
            </button>
          )}
        </div>

        {/* 게시물 및 작성 폼 상자 */}
        <div className="w-full bg-black/40 border border-[#4a3a2a] rounded-lg min-h-[480px] p-6 flex flex-col justify-between">
          {isWriting ? (
            /* 문의 작성 폼 */
            <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-3xl mx-auto py-4">
              <div className="grid grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-[#d4af37] font-bold text-xs">문의 유형</label>
                  <select 
                    value={inquiryType} 
                    onChange={(e) => setInquiryType(e.target.value)} 
                    className="w-full p-3 bg-black/60 border border-[#4a3a2a] text-[#f4d9b6] text-sm rounded focus:outline-none"
                  >
                    <option value="게임 설치 및 실행">게임 설치 및 실행</option>
                    <option value="계정 및 보안 문의">계정 및 보안 문의</option>
                    <option value="버그 및 기술 신고">버그 및 기술 신고</option>
                    <option value="기타 일반 문의">기타 일반 문의</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-[#d4af37] font-bold text-xs">작성자</label>
                  <input 
                    type="text" 
                    value={nickname} 
                    readOnly 
                    className="w-full p-3 bg-black/60 border border-[#4a3a2a] text-[#f4d9b6] text-sm rounded opacity-60 cursor-default" 
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#d4af37] font-bold text-xs">제목</label>
                <input 
                  type="text" 
                  value={title} 
                  onChange={(e) => setTitle(e.target.value)} 
                  placeholder="문의 제목을 입력하세요." 
                  className="w-full p-3 bg-black/60 border border-[#4a3a2a] text-[#f4d9b6] text-sm rounded focus:outline-none" 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#d4af37] font-bold text-xs">내용</label>
                <textarea 
                  value={content} 
                  onChange={(e) => setContent(e.target.value)} 
                  placeholder="상세 내용을 입력하세요." 
                  rows={5} 
                  className="w-full p-3 bg-black/60 border border-[#4a3a2a] text-[#f4d9b6] text-sm rounded focus:outline-none resize-none" 
                />
              </div>

              <div className="flex justify-center gap-4 mt-4">
                <button 
                  type="button" 
                  onClick={() => setIsWriting(false)} 
                  className="px-10 py-3 bg-[#24150c] border border-[#4a3a2a] text-[#f4d9b6] text-sm font-bold rounded hover:bg-[#3d2215] transition active:scale-95"
                >
                  취소
                </button>
                <button 
                  type="submit" 
                  className="px-10 py-3 bg-[#d4af37] text-[#110703] text-sm font-bold rounded hover:bg-[#f4d9b6] transition active:scale-95 shadow-md"
                >
                  접수하기
                </button>
              </div>
            </form>
          ) : (
            /* 게시물 목록 */
            <div>
              {currentInquiries.length === 0 ? (
                <div className="flex items-center justify-center min-h-[380px]">
                  <p className="text-[#f4d9b6] opacity-60">문의하신 내역이 아직 존재하지 않습니다.</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3 min-h-[380px]">
                  {currentInquiries.map((inquiry) => (
                    <div 
                      key={inquiry.id} 
                      onClick={() => router.push(`/support/${inquiry.id}`)}
                      className="p-4 border border-[#3a2517] bg-black/50 rounded-lg flex justify-between items-center text-[#f4d9b6] cursor-pointer hover:bg-[#24150c]/50 transition h-[76px]"
                    >
                      <div>
                        <span className="text-[#d4af37] text-xs font-bold bg-black/60 px-2 py-1 rounded border border-[#4a3a2a] mr-3">
                          {inquiry.type}
                        </span>
                        <h3 className="text-[#d4af37] text-lg font-bold inline">{inquiry.title}</h3>
                        <p className="text-sm opacity-60 mt-1 truncate w-[600px]">{inquiry.content}</p>
                      </div>
                      <div className="text-right text-xs opacity-70 flex flex-col items-end gap-1">
                        <span className={`font-bold ${inquiry.status === "답변 완료" ? "text-green-500" : "text-red-500"}`}>
                          {inquiry.status}
                        </span>
                        <p>작성자: {inquiry.author}</p>
                        <p>{inquiry.date}</p>
                      </div>
                    </div>
                  ))}
                  
                  {emptyItems.map((_, idx) => (
                    <div 
                      key={`empty-row-${idx}`} 
                      className="p-4 border border-transparent bg-transparent rounded-lg h-[76px]"
                    ></div>
                  ))}
                </div>
              )}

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