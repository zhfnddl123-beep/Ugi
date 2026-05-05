"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";

interface Inquiry {
  id: string;
  loginId: string;
  nickname: string;
  type: string;
  title: string;
  content: string;
  date: string;
  status: "답변 대기중" | "답변 완료";
  author?: string;
  adminReply?: string;
}

export default function InquiryDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id ? (Array.isArray(params.id) ? params.id[0] : params.id) : "";

  const [inquiry, setInquiry] = useState<Inquiry | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const [isStaff, setIsStaff] = useState(false);
  const [replyText, setReplyText] = useState("");
  const [isEditingReply, setIsEditingReply] = useState(false);

  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" },
    { name: "다운로드", icon: "/UI_2.png" },
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "자유시장", icon: "/UI_0.png" },
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  const menuPaths = [
    "/notice",
    "/download",
    "/community",
    "/market",
    "/ranking",
    "/support",
  ];

  useEffect(() => {
    if (!id) return;

    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/");
      return;
    }
    
    setIsLoggedIn(true);

    let user;
    try {
      user = JSON.parse(loggedInUser);
    } catch (e) {
      console.error(e);
      return;
    }

    if (user.id === "Test" || user.id === "admin" || user.id === "staff" || user.nickname === "운영진") {
      setIsStaff(true);
    }

    const allInquiries = JSON.parse(localStorage.getItem("inquiries") || "[]");
    const found = allInquiries.find((item: Inquiry) => item.id.toString() === id);

    if (found) {
      if (found.loginId !== user.id && found.author !== user.nickname && !isStaff) {
        alert("본인의 문의 내역만 확인할 수 있습니다.");
        router.push("/support");
        return;
      }
      
      setInquiry(found);
      setReplyText(found.adminReply || "");
    } else {
      alert("존재하지 않는 문의 내역입니다.");
      router.push("/support");
    }
  }, [id, router]);

  const handleAddReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiry) return;
    
    if (!replyText.trim()) {
      alert("답변 내용을 입력해 주세요.");
      return;
    }

    const allInquiries = JSON.parse(localStorage.getItem("inquiries") || "[]");
    const updated = allInquiries.map((item: Inquiry) => {
      if (item.id.toString() === inquiry.id.toString()) {
        return {
          ...item,
          status: "답변 완료",
          adminReply: replyText,
        };
      }
      return item;
    });

    localStorage.setItem("inquiries", JSON.stringify(updated));
    setInquiry({ ...inquiry, status: "답변 완료", adminReply: replyText });
    setIsEditingReply(false);
    alert("답변이 등록되었습니다.");
    window.dispatchEvent(new Event("storage"));
  };

  const handleDeleteReply = () => {
    if (!inquiry) return;
    if (!confirm("답변을 삭제하시겠습니까?")) return;

    const allInquiries = JSON.parse(localStorage.getItem("inquiries") || "[]");
    const updated = allInquiries.map((item: Inquiry) => {
      if (item.id.toString() === inquiry.id.toString()) {
        const { adminReply, ...rest } = item;
        return {
          ...rest,
          status: "답변 대기중",
        };
      }
      return item;
    });

    localStorage.setItem("inquiries", JSON.stringify(updated));
    setInquiry({ ...inquiry, status: "답변 대기중", adminReply: undefined });
    setReplyText("");
    setIsEditingReply(false);
    alert("답변이 삭제되었습니다.");
    window.dispatchEvent(new Event("storage"));
  };

  const handleDelete = () => {
    const confirmDelete = confirm("정말로 이 문의를 삭제하시겠습니까?");
    if (confirmDelete && inquiry) {
      const allInquiries = JSON.parse(localStorage.getItem("inquiries") || "[]");
      const updated = allInquiries.filter((item: Inquiry) => item.id.toString() !== inquiry.id.toString());
      localStorage.setItem("inquiries", JSON.stringify(updated));
      alert("삭제되었습니다.");
      router.push("/support");
    }
  };

  if (!isLoggedIn || !inquiry) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#1a0f0a] text-[#f4d9b6]">
        <p>문의 내역을 확인하는 중입니다...</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-x-hidden select-none">
      
      <video 
        autoPlay 
        loop 
        muted 
        playsInline
        preload="auto"
        className="fixed top-0 left-0 w-full h-full object-cover z-0"
        style={{ pointerEvents: 'none' }}
      >
        <source src="/Background_Video1.mp4" type="video/mp4" />
        지원되지 않는 브라우저입니다.
      </video>

      <div className="fixed inset-0 bg-black/50 z-0"></div>

      <header className="relative z-20 w-full bg-black/60 border-b border-[#4a3a2a] pt-5 pb-4">
        <div className="max-w-6xl mx-auto flex justify-center px-4">
          <nav className="flex justify-center gap-14 sm:gap-20">
            {menuItems.map((item, index) => (
              <div 
                key={item.name} 
                onClick={() => router.push(menuPaths[index])}
                className="flex flex-col items-center gap-2 group scale-95 sm:scale-100 transition-transform cursor-pointer"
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
              </div>
            ))}
          </nav>
        </div>
      </header>

      <section className="relative z-10 w-full max-w-4xl px-6 py-6 text-sm leading-relaxed">
        <div className="flex justify-between items-end mb-4 border-b border-[#4a3a2a] pb-3">
          <div>
            <h1 className="text-[#d4af37] text-2xl font-bold mb-1 break-all">
              제목: {inquiry.title}
            </h1>
            <p className="text-[#f4d9b6] text-xs opacity-60">
              작성자: {inquiry.nickname || inquiry.author} &nbsp;|&nbsp; 작성일: {inquiry.date}
            </p>
          </div>
          <button
            onClick={() => router.push("/support")}
            className="px-6 py-2 bg-[#24150c] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#3a2517] transition text-xs active:scale-95 shadow-md"
          >
            목록으로
          </button>
        </div>

        <div className="w-full bg-black/40 border border-[#4a3a2a] rounded-lg p-6 min-h-[360px] max-h-[360px] flex flex-col justify-between overflow-y-auto">
          <div>
            <div className="flex justify-between items-center mb-4 pb-3 border-b border-[#4a3a2a]/30">
              <span className="text-xs bg-black/60 text-[#d4af37] px-3 py-1 rounded border border-[#4a3a2a]">
                유형: {inquiry.type}
              </span>
              <span className={`px-4 py-1 text-xs rounded border font-bold ${
                inquiry.status === "답변 완료" 
                ? "bg-green-950/40 border-green-800 text-green-400" 
                : "bg-red-950/40 border-red-800 text-red-400"
              }`}>
                {inquiry.status}
              </span>
            </div>

            <div className="text-[#f4d9b6] min-h-[200px] py-2 text-base leading-relaxed tracking-wide whitespace-pre-line">
              {inquiry.content}
            </div>
          </div>
        </div>

        <div className="w-full bg-black/40 border border-[#4a3a2a] rounded-lg p-6 mt-6 min-h-[220px] max-h-[220px] flex flex-col justify-between overflow-y-auto">
          <div>
            <h3 className="text-[#d4af37] text-xs font-bold border-b border-[#4a3a2a]/30 pb-2 mb-3">
              운영자 답변
            </h3>

            {inquiry.status === "답변 완료" && !isEditingReply ? (
              <div className="flex flex-col gap-2">
                <p className="text-sm leading-relaxed text-[#f4d9b6] whitespace-pre-line">
                  {inquiry.adminReply}
                </p>
                {isStaff && (
                  <div className="flex gap-2 justify-end mt-3 border-t border-[#4a3a2a]/20 pt-2">
                    <button 
                      onClick={() => setIsEditingReply(true)}
                      className="px-3 py-1 bg-yellow-950/20 border border-yellow-900/40 text-yellow-500 text-xs font-bold rounded hover:bg-yellow-950/40"
                    >
                      수정
                    </button>
                    <button 
                      onClick={handleDeleteReply}
                      className="px-3 py-1 bg-red-950/20 border border-red-900/40 text-red-400 text-xs font-bold rounded hover:bg-red-950/40"
                    >
                      삭제
                    </button>
                  </div>
                )}
              </div>
            ) : (
              isStaff && (
                <div className="flex flex-col gap-2">
                  <textarea 
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    rows={2}
                    placeholder={inquiry.status === "답변 완료" ? "수정할 답변 내용을 입력하세요." : "답변 내용을 작성해 주세요."}
                    className="w-full p-2 bg-black/60 border border-[#3a2517] text-[#f4d9b6] text-xs rounded focus:outline-none focus:border-[#d4af37] transition resize-none"
                  />
                  <div className="flex justify-end gap-2">
                    {isEditingReply && (
                      <button 
                        onClick={() => setIsEditingReply(false)}
                        className="px-3 py-1.5 bg-black border border-[#4a3a2a] text-xs font-bold rounded"
                      >
                        취소
                      </button>
                    )}
                    <button 
                      onClick={handleAddReply}
                      className="px-4 py-1.5 bg-[#d4af37] text-[#110703] font-bold text-xs rounded hover:bg-[#f4d9b6] transition"
                    >
                      {inquiry.status === "답변 완료" ? "수정하기" : "답변 등록"}
                    </button>
                  </div>
                </div>
              )
            )}

            {!isStaff && inquiry.status === "답변 대기중" && (
              <p className="text-center text-[10px] opacity-50 py-4">아직 답변이 등록되지 않았습니다.</p>
            )}
            
            {!isStaff && inquiry.status === "답변 완료" && !isEditingReply && (
              <p className="text-xs leading-relaxed text-[#f4d9b6] p-2 bg-black/60 border border-[#3a2517] rounded">
                {inquiry.adminReply}
              </p>
            )}
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-6">
          <button 
            onClick={() => router.push("/support")}
            className="px-8 py-2.5 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#24150c] transition text-xs"
          >
            목록으로 돌아가기
          </button>
          <button
            onClick={handleDelete}
            className="px-8 py-2.5 bg-[#aa2222] text-xs font-bold rounded-lg hover:bg-[#991111] transition text-white shadow-md"
          >
            삭제
          </button>
        </div>
      </section>

      <footer className="relative z-10 w-full text-center pb-4 text-[10px] text-[#f4d9b6] opacity-30 mt-auto">
        © 2026 KILLRIDE ONLINE. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}