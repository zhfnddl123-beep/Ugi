"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";

interface Notice {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
}

export default function NoticeDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [notice, setNotice] = useState<Notice | null>(null);
  const [isOwner, setIsOwner] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  
  // 수정 모드용 입력 상태
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");

  // 댓글 관련 상태
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loginNickname, setLoginNickname] = useState("익명");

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
    const id = params.id;
    const storedNotices = localStorage.getItem("noticeList");
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      try {
        const user = JSON.parse(loggedInUser);
        setLoginNickname(user.nickname || "익명");
      } catch (e) {
        console.error(e);
      }
    }

    if (storedNotices) {
      const notices: Notice[] = JSON.parse(storedNotices);
      const found = notices.find((n) => n.id.toString() === id);
      if (found) {
        setNotice(found);
        setEditTitle(found.title);
        setEditContent(found.content);

        if (loggedInUser) {
          try {
            const user = JSON.parse(loggedInUser);
            if (user.nickname === found.author) {
              setIsOwner(true);
            }
          } catch (e) {
            console.error(e);
          }
        }
      }
    }

    // 댓글 불러오기
    if (id) {
      const storedComments = localStorage.getItem(`notice_comments_${id}`);
      if (storedComments) {
        setComments(JSON.parse(storedComments));
      } else {
        setComments([]);
      }
    }
  }, [params.id]);

  // 수정 완료 처리
  const handleSave = () => {
    if (!notice) return;

    if (!editTitle.trim() || !editContent.trim()) {
      alert("제목과 내용을 모두 입력해 주세요.");
      return;
    }

    const storedNotices = localStorage.getItem("noticeList");
    if (storedNotices) {
      const notices: Notice[] = JSON.parse(storedNotices);
      const updated = notices.map(n => {
        if (n.id === notice.id) {
          return { ...n, title: editTitle, content: editContent };
        }
        return n;
      });

      localStorage.setItem("noticeList", JSON.stringify(updated));
      setNotice({ ...notice, title: editTitle, content: editContent });
      setIsEditing(false);
      alert("수정되었습니다.");
    }
  };

  // 삭제 처리
  const handleDelete = () => {
    if (!notice) return;
    
    const confirmDelete = confirm("정말로 이 글을 삭제하시겠습니까?");
    if (confirmDelete) {
      const storedNotices = localStorage.getItem("noticeList");
      if (storedNotices) {
        const notices: Notice[] = JSON.parse(storedNotices);
        const filtered = notices.filter(n => n.id !== notice.id);
        
        localStorage.setItem("noticeList", JSON.stringify(filtered));
        localStorage.removeItem(`notice_comments_${notice.id}`);
        window.dispatchEvent(new Event("storage"));
        
        alert("삭제되었습니다.");
        router.push("/notice");
      }
    }
  };

  // 댓글 추가 로직
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notice || !newComment.trim()) return;

    const newObj: Comment = {
      id: Date.now(),
      author: loginNickname,
      content: newComment,
      date: new Date().toLocaleDateString("ko-KR", {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    const updatedComments = [...comments, newObj];
    setComments(updatedComments);
    localStorage.setItem(`notice_comments_${notice.id}`, JSON.stringify(updatedComments));
    setNewComment("");
  };

  // 댓글 삭제 로직
  const handleDeleteComment = (cid: number) => {
    if (!notice) return;
    if (!confirm("댓글을 삭제하시겠습니까?")) return;

    const updatedComments = comments.filter(c => c.id !== cid);
    setComments(updatedComments);
    localStorage.setItem(`notice_comments_${notice.id}`, JSON.stringify(updatedComments));
  };

  if (!notice) {
    return (
      <main className="min-h-screen w-full flex flex-col items-center justify-center bg-[#1a0f0a] text-[#f4d9b6]">
        <p>게시물을 불러오는 중이거나 존재하지 않는 게시물입니다.</p>
        <button 
          onClick={() => router.push("/notice")}
          className="mt-6 px-6 py-2 bg-[#d4af37] text-[#110703] font-bold rounded"
        >
          목록으로
        </button>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans pb-12 overflow-x-hidden select-none">
      
      {/* 배경 영상 설정: fixed로 설정하여 댓글 추가로 인해 높이가 변하더라도 영상 비율이 고정됨 */}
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

      {/* 게시물 상세 영역 */}
      <section className="relative z-10 w-full max-w-2xl bg-black/60 p-8 border border-[#4a3a2a] rounded-lg mt-8 text-[#f4d9b6]">
        {isEditing ? (
          <div className="flex flex-col gap-6">
            <input 
              type="text" 
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              className="w-full p-3 bg-black/40 border border-[#4a3a2a] text-[#f4d9b6] font-bold text-2xl rounded focus:outline-none" 
            />

            <div className="flex justify-between text-sm opacity-70">
              <p>작성자: {notice.author}</p>
              <p>작성일: {notice.date}</p>
            </div>

            <textarea 
              value={editContent}
              onChange={(e) => setEditContent(e.target.value)}
              rows={5}
              className="w-full p-6 bg-black/40 border border-[#4a3a2a] rounded text-base leading-relaxed resize-none focus:outline-none"
            />

            <div className="flex justify-center gap-4 mt-2">
              <button 
                onClick={() => setIsEditing(false)}
                className="px-6 py-2 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded"
              >
                취소
              </button>
              <button 
                onClick={handleSave}
                className="px-6 py-2 bg-[#d4af37] text-[#110703] font-bold rounded"
              >
                저장
              </button>
            </div>
          </div>
        ) : (
          <div>
            <h1 className="text-[#d4af37] text-3xl font-bold mb-4 border-b border-[#4a3a2a] pb-4">
              {notice.title}
            </h1>
            
            <div className="flex justify-between text-sm opacity-70 mb-8">
              <p>작성자: {notice.author}</p>
              <p>작성일: {notice.date}</p>
            </div>

            <div className="min-h-[160px] bg-black/40 p-6 rounded border border-[#3a2517] text-base leading-relaxed">
              {notice.content}
            </div>

            <div className="flex justify-between items-center mt-8">
              <button 
                onClick={() => router.push("/notice")}
                className="px-8 py-3 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#24150c] transition"
              >
                목록으로
              </button>

              {/* 본인 글일 때만 수정 및 삭제 버튼 노출 */}
              {isOwner && (
                <div className="flex gap-3">
                  <button 
                    onClick={() => setIsEditing(true)}
                    className="px-5 py-3 bg-[#d4af37] text-[#110703] font-bold rounded hover:bg-[#f4d9b6] transition"
                  >
                    수정
                  </button>
                  <button 
                    onClick={handleDelete}
                    className="px-5 py-3 bg-[#961a1a] text-[#fff] font-bold rounded hover:bg-[#b82424] transition"
                  >
                    삭제
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* 댓글 관리 영역 */}
      <section className="relative z-10 w-full max-w-2xl bg-black/60 p-8 border border-[#4a3a2a] rounded-lg mt-6 text-[#f4d9b6]">
        <h2 className="text-[#d4af37] text-lg font-bold mb-4 border-b border-[#4a3a2a]/30 pb-2">
          댓글 ({comments.length})
        </h2>

        {/* 댓글 입력 폼 */}
        <form onSubmit={handleAddComment} className="flex flex-col gap-3 mb-6">
          <div className="flex items-center gap-3">
            <span className="text-[#d4af37] font-bold text-xs">작성자: {loginNickname}</span>
          </div>
          <div className="flex gap-3">
            <input 
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="댓글 내용을 입력해 주세요."
              className="flex-grow p-3 bg-black/40 border border-[#4a3a2a] rounded text-sm text-[#f4d9b6] focus:outline-none focus:border-[#d4af37] transition"
              autoComplete="off"
            />
            <button 
              type="submit"
              className="px-5 py-3 bg-[#d4af37] text-[#110703] font-bold text-xs rounded hover:bg-[#f4d9b6] transition"
            >
              등록
            </button>
          </div>
        </form>

        {/* 댓글 목록 */}
        <div className="max-h-[220px] overflow-y-auto flex flex-col gap-3 pr-2">
          {comments.length === 0 ? (
            <p className="text-center text-xs opacity-50 py-6">등록된 댓글이 없습니다.</p>
          ) : (
            comments.map((comment) => (
              <div 
                key={comment.id} 
                className="p-4 border border-[#3a2517] bg-black/40 rounded flex justify-between items-start text-xs leading-relaxed"
              >
                <div className="flex flex-col gap-1 max-w-[80%]">
                  <span className="text-[#d4af37] font-bold">{comment.author}</span>
                  <span className="text-[#f4d9b6]">{comment.content}</span>
                  <span className="text-[10px] opacity-40 mt-1">{comment.date}</span>
                </div>
                <button 
                  onClick={() => handleDeleteComment(comment.id)}
                  className="text-red-400 text-[10px] hover:text-red-500 font-bold px-2 py-1 border border-red-900/40 rounded bg-red-950/20"
                >
                  삭제
                </button>
              </div>
            ))
          )}
        </div>
      </section>

      <footer className="relative z-10 w-full text-center pb-6 text-[10px] text-[#f4d9b6] opacity-30 mt-auto">
        © 2026 KILLRIDE ONLINE. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}