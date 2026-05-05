"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter, useParams } from "next/navigation";

interface MarketPost {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  status?: string;
}

interface Comment {
  id: number;
  author: string;
  content: string;
  date: string;
}

export default function MarketDetailPage() {
  const params = useParams();
  const router = useRouter();
  const postId = params?.id ? Number(params.id) : null;

  const [post, setPost] = useState<MarketPost | null>(null);
  const [isAuthor, setIsAuthor] = useState(false);
  const [currentStatus, setCurrentStatus] = useState("거래중");

  // 수정 모드 상태 추가
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editStatus, setEditStatus] = useState("거래중");

  // 댓글 관련 상태
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [loginNickname, setLoginNickname] = useState("익명");

  // 상단 메뉴바 구성 (규격 수정 절대 금지)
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
    if (!postId) return;

    const storedPosts = localStorage.getItem("marketList") || localStorage.getItem("marketPosts");
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      try {
        const user = JSON.parse(loggedInUser);
        setLoginNickname(user.nickname || "익명");
      } catch (e) {
        console.error("유저 정보 로드 실패");
      }
    }

    if (storedPosts) {
      try {
        const posts: MarketPost[] = JSON.parse(storedPosts);
        const foundPost = posts.find((p) => p.id === postId);

        if (foundPost) {
          setPost(foundPost);
          setCurrentStatus(foundPost.status || "거래중");

          // 수정 모드 초기값 세팅
          setEditTitle(foundPost.title);
          setEditContent(foundPost.content);
          setEditStatus(foundPost.status || "거래중");

          if (loggedInUser) {
            try {
              const user = JSON.parse(loggedInUser);
              if (user.nickname === foundPost.author) {
                setIsAuthor(true);
              }
            } catch (e) {
              console.error("유저 정보 로드 실패");
            }
          }
        }
      } catch (e) {
        console.error("게시글 데이터를 불러오는 중 오류가 발생했습니다.", e);
      }
    }

    // 댓글 데이터 불러오기
    if (postId) {
      const storedComments = localStorage.getItem(`market_comments_${postId}`);
      if (storedComments) {
        setComments(JSON.parse(storedComments));
      } else {
        setComments([]);
      }
    }
  }, [postId]);

  // 수정 사항 저장 로직
  const handleSave = () => {
    if (!post) return;

    const storedPosts = localStorage.getItem("marketList") || localStorage.getItem("marketPosts");
    if (storedPosts) {
      try {
        const posts: MarketPost[] = JSON.parse(storedPosts);
        const updatedPosts = posts.map((p) => {
          if (p.id === post.id) {
            return { 
              ...p, 
              title: editTitle, 
              content: editContent,
              status: editStatus,
            };
          }
          return p;
        });

        if (localStorage.getItem("marketList")) {
          localStorage.setItem("marketList", JSON.stringify(updatedPosts));
        } else {
          localStorage.setItem("marketPosts", JSON.stringify(updatedPosts));
        }

        const updatedPost = { ...post, title: editTitle, content: editContent, status: editStatus };
        setPost(updatedPost);
        setCurrentStatus(editStatus);
        setIsEditing(false);
        window.dispatchEvent(new Event("storage"));
        alert("게시글이 수정되었습니다.");
      } catch (e) {
        console.error("수정 실패", e);
      }
    }
  };

  const handleDelete = () => {
    if (!confirm("정말 이 게시글을 삭제하시겠습니까?")) return;

    const storedPosts = localStorage.getItem("marketList") || localStorage.getItem("marketPosts");
    if (storedPosts) {
      try {
        const posts: MarketPost[] = JSON.parse(storedPosts);
        const updatedPosts = posts.filter((p) => p.id !== postId);

        if (localStorage.getItem("marketList")) {
          localStorage.setItem("marketList", JSON.stringify(updatedPosts));
        } else {
          localStorage.setItem("marketPosts", JSON.stringify(updatedPosts));
        }

        localStorage.removeItem(`market_comments_${postId}`); // 관련 댓글도 함께 삭제
        window.dispatchEvent(new Event("storage"));
        alert("게시글이 삭제되었습니다.");
        router.push("/market");
      } catch (e) {
        console.error("게시글 삭제 실패", e);
      }
    }
  };

  // 댓글 추가 로직
  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postId || !newComment.trim()) return;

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
    localStorage.setItem(`market_comments_${postId}`, JSON.stringify(updatedComments));
    setNewComment("");
  };

  // 댓글 삭제 로직
  const handleDeleteComment = (cid: number) => {
    if (!postId) return;
    if (!confirm("댓글을 삭제하시겠습니까?")) return;

    const updatedComments = comments.filter(c => c.id !== cid);
    setComments(updatedComments);
    localStorage.setItem(`market_comments_${postId}`, JSON.stringify(updatedComments));
  };

  if (!post) {
    return (
      <main className="min-h-screen w-full flex items-center justify-center bg-[#1a0f0a] text-[#f4d9b6]">
        <p>게시글을 불러오는 중이거나 존재하지 않는 게시글입니다.</p>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-x-hidden select-none">
      
      {/* 배경 영상 설정: fixed 처리하여 댓글 작성 시 영상이 변형되는 현상 방지 */}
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

      {/* 상단 내비게이션 바 (헤더 규격 원본 그대로 유지) */}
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

      {/* 상세 페이지 메인 영역 */}
      <section className="relative z-10 w-full max-w-4xl px-6 py-6 text-sm leading-relaxed">
        <div className="flex justify-between items-end mb-4 border-b border-[#4a3a2a] pb-3">
          <div>
            <h1 className="text-[#d4af37] text-2xl font-bold mb-1 break-all">
              {isEditing ? (
                <input 
                  type="text" 
                  value={editTitle} 
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full p-2 bg-black/40 border border-[#4a3a2a] text-[#d4af37] rounded focus:outline-none focus:border-[#d4af37]"
                />
              ) : post.title}
            </h1>
            <p className="text-[#f4d9b6] text-xs opacity-60">
              작성자: {post.author} &nbsp;|&nbsp; 작성일: {post.date}
            </p>
          </div>
          <button
            onClick={() => router.push("/market")}
            className="px-6 py-2 bg-[#24150c] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#3a2517] transition text-xs active:scale-95 shadow-md"
          >
            목록으로
          </button>
        </div>

        {/* 게시글 내용 박스 */}
        <div className="w-full bg-black/40 border border-[#4a3a2a] rounded-lg p-6 min-h-[360px] max-h-[360px] flex flex-col justify-between overflow-y-auto">
          {isEditing ? (
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center pb-2 border-b border-[#4a3a2a]/30">
                <select
                  value={editStatus}
                  onChange={(e) => setEditStatus(e.target.value)}
                  className="px-3 py-1 bg-black/60 border border-[#3a2517] text-[#f4d9b6] text-xs rounded focus:outline-none cursor-pointer font-bold"
                >
                  <option value="거래중" className="bg-[#1a0f0a]">거래중</option>
                  <option value="판매완료" className="bg-[#1a0f0a]">판매완료</option>
                </select>
              </div>

              <textarea 
                value={editContent}
                onChange={(e) => setEditContent(e.target.value)}
                rows={5}
                className="w-full p-3 bg-black/40 border border-[#4a3a2a] text-[#f4d9b6] rounded focus:outline-none focus:border-[#d4af37] resize-none text-base leading-relaxed tracking-wide"
              />

              <div className="flex justify-center gap-3 pt-3 border-t border-[#4a3a2a]/40">
                <button 
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-1.5 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#24150c] transition text-xs"
                >
                  취소
                </button>
                <button 
                  onClick={handleSave}
                  className="px-6 py-1.5 bg-[#d4af37] text-[#110703] font-bold rounded hover:bg-[#f4d9b6] transition text-xs"
                >
                  저장
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-[#4a3a2a]/30">
                <span className={`px-4 py-1 text-xs rounded border font-bold ${
                  currentStatus === "판매완료" 
                  ? "bg-red-950/40 border-red-800 text-red-400" 
                  : "bg-green-950/40 border-green-800 text-green-400"
                }`}>
                  {currentStatus}
                </span>

                {isAuthor && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-3 py-1 bg-yellow-950/20 border border-yellow-900/40 text-yellow-500 text-xs font-bold rounded hover:bg-yellow-950/40 transition"
                    >
                      수정
                    </button>
                    <button
                      onClick={handleDelete}
                      className="px-3 py-1 bg-red-950/20 border border-red-900/40 text-red-400 text-xs font-bold rounded hover:bg-red-950/40 transition"
                    >
                      삭제
                    </button>
                  </div>
                )}
              </div>

              <div className="text-[#f4d9b6] whitespace-pre-wrap min-h-[200px] py-2 text-base leading-relaxed tracking-wide">
                {post.content}
              </div>
            </div>
          )}
        </div>

        {/* 댓글 관리 상자 추가 */}
        <div className="w-full bg-black/40 border border-[#4a3a2a] rounded-lg p-6 mt-6 min-h-[220px] max-h-[220px] flex flex-col justify-between overflow-y-auto">
          <div>
            <h3 className="text-[#d4af37] text-xs font-bold border-b border-[#4a3a2a]/30 pb-2 mb-3">
              댓글 ({comments.length})
            </h3>
            
            {/* 댓글 입력 폼 */}
            <form onSubmit={handleAddComment} className="flex gap-2 mb-4">
              <input 
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="댓글 내용을 입력해 주세요."
                className="flex-grow p-2 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-xs rounded focus:outline-none focus:border-[#d4af37] transition"
                autoComplete="off"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-[#d4af37] text-[#110703] font-bold text-xs rounded hover:bg-[#f4d9b6] transition"
              >
                등록
              </button>
            </form>

            {/* 댓글 목록 */}
            <div className="flex flex-col gap-2">
              {comments.length === 0 ? (
                <p className="text-center text-[10px] opacity-50 py-4">등록된 댓글이 없습니다.</p>
              ) : (
                comments.map((comment) => (
                  <div 
                    key={comment.id} 
                    className="p-3 border border-[#3a2517] bg-black/60 rounded flex justify-between items-center text-[11px]"
                  >
                    <div className="flex flex-col gap-0.5 max-w-[80%]">
                      <span className="text-[#d4af37] font-bold">{comment.author}</span>
                      <span className="text-[#f4d9b6]">{comment.content}</span>
                      <span className="text-[9px] opacity-40">{comment.date}</span>
                    </div>
                    <button 
                      onClick={() => handleDeleteComment(comment.id)}
                      className="text-red-400 text-[10px] font-bold border border-red-900/40 bg-red-950/20 px-2 py-0.5 rounded hover:bg-red-950/40"
                    >
                      삭제
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-6">
          <button 
            onClick={() => router.push("/market")}
            className="px-8 py-2.5 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] font-bold rounded hover:bg-[#24150c] transition text-xs"
          >
            목록으로 돌아가기
          </button>
        </div>
      </section>

      <footer className="relative z-10 w-full text-center pb-4 text-[10px] text-[#f4d9b6] opacity-30 mt-auto">
        © 2026 KILLRIDE ONLINE. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}