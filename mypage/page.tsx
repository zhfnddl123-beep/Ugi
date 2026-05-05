"use client";

import { useEffect, useState, FormEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function MyPage() {
  const router = useRouter();
  const [nickname, setNickname] = useState("우기");
  const [loginId, setLoginId] = useState("Test");
  const [name, setName] = useState("—");
  const [birthdate, setBirthdate] = useState("—");
  const [phone, setPhone] = useState("—");
  
  // 비밀번호 변경 입력창 표시 상태 및 입력값 관리
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" },
    { name: "다운로드", icon: "/UI_2.png" },
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  const menuPaths = ["/notice", "/download", "/community", "/ranking", "/support"];

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/");
    } else {
      try {
        const user = JSON.parse(loggedInUser);
        setNickname(user.nickname || "우기");
        setLoginId(user.id || "Test");
      } catch (error) {
        console.error("유저 정보를 불러오지 못했습니다.", error);
      }
    }
  }, [router]);

  // 비밀번호 변경 처리 함수
  const handlePasswordChange = (e: FormEvent) => {
    e.preventDefault();

    if (currentPassword !== "1234") {
      alert("현재 비밀번호가 일치하지 않습니다.");
      return;
    }

    if (newPassword.length < 4) {
      alert("새로운 비밀번호는 4자리 이상 입력해 주세요.");
      return;
    }

    alert("비밀번호가 성공적으로 변경되었습니다.");
    // 입력창 초기화 및 모달 닫기
    setCurrentPassword("");
    setNewPassword("");
    setIsPasswordModalOpen(false);
  };

  return (
    <main className="relative h-screen w-full flex flex-col items-center bg-[#1a0f0a] font-sans overflow-hidden select-none">
      {/* 배경 영상 설정 */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
        style={{ pointerEvents: "none" }}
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

      {/* 마이페이지 콘텐츠 영역 */}
      <section className="relative z-10 w-full max-w-2xl px-6 flex flex-col items-center flex-grow justify-center">
        <div className="text-center mb-5 mt-1">
          <h1 className="text-[#d4af37] text-3xl font-bold mb-1">마이페이지</h1>
          <p className="text-[#f4d9b6] text-sm opacity-80 font-medium">
            고객님의 계정 정보 및 개인 설정을 확인하실 수 있습니다.
          </p>
          <div className="w-16 h-0.5 bg-[#d4af37] mx-auto mt-4 opacity-60"></div>
        </div>

        {/* 정보 표시 박스 - 전체 크기 및 여백 확대 */}
        <div className="w-full bg-black/60 border border-[#4a3a2a] rounded-xl p-8 shadow-2xl backdrop-blur-sm">
          
          {/* 1. 일반 정보 표시 화면 */}
          {!isPasswordModalOpen ? (
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[#d4af37] font-bold text-xs sm:text-sm">아이디</span>
                <div className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm rounded select-text">
                  {loginId}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#d4af37] font-bold text-xs sm:text-sm">이름</span>
                <div className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm opacity-40 select-text">
                  {name}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#d4af37] font-bold text-xs sm:text-sm">닉네임</span>
                <div className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm rounded select-text">
                  {nickname}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#d4af37] font-bold text-xs sm:text-sm">생년월일</span>
                <div className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm opacity-40 rounded">
                  {birthdate}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <span className="text-[#d4af37] font-bold text-xs sm:text-sm">휴대폰 번호</span>
                <div className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm opacity-40 rounded">
                  {phone}
                </div>
              </div>

              <div className="flex justify-between items-center mt-4">
                <button
                  onClick={() => router.push("/")}
                  className="px-10 py-3 bg-[#110703] border border-[#4a3a2a] text-[#f4d9b6] text-sm font-bold rounded-lg hover:bg-[#24150c] transition shadow-lg active:scale-95"
                >
                  메인으로
                </button>

                <button
                  onClick={() => setIsPasswordModalOpen(true)}
                  className="px-8 py-3 bg-[#d4af37] text-[#110703] text-sm font-bold rounded-lg hover:bg-[#f4d9b6] transition shadow-md active:scale-95"
                >
                  비밀번호 변경
                </button>
              </div>
            </div>
          ) : (
            /* 2. 비밀번호 변경 입력 화면 */
            <form onSubmit={handlePasswordChange} className="flex flex-col gap-5">
              <div className="text-center mb-2">
                <h2 className="text-[#d4af37] text-xl font-bold">비밀번호 변경</h2>
                <p className="text-[#f4d9b6] text-xs opacity-60 mt-1">보안을 위해 현재 비밀번호를 입력하고 새로운 비밀번호를 설정하세요.</p>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#d4af37] font-bold text-xs sm:text-sm">현재 비밀번호</label>
                <input
                  type="password"
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="현재 비밀번호 (테스트: 1234)"
                  className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm rounded focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[#d4af37] font-bold text-xs sm:text-sm">변경할 비밀번호</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="새 비밀번호 입력"
                  className="w-full p-3.5 bg-black/40 border border-[#3a2517] text-[#f4d9b6] text-sm rounded focus:outline-none"
                  required
                />
              </div>

              <div className="flex justify-between items-center mt-6">
                <button
                  type="button"
                  onClick={() => setIsPasswordModalOpen(false)}
                  className="px-8 py-3 bg-[#110703] border border-[#3a2517] text-[#f4d9b6] text-sm font-bold rounded hover:bg-[#3a2517] transition active:scale-95"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-10 py-3 bg-[#d4af37] text-[#110703] text-sm font-bold rounded hover:bg-[#f4d9b6] transition active:scale-95 shadow-md"
                >
                  비밀번호 변경
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 푸터 영역 */}
      <footer className="relative z-10 w-full text-center pb-4 text-[#f4d9b6] text-xs opacity-30">
        © 2026 KILLRIDE ONLINE. ALL RIGHTS RESERVED.
      </footer>
    </main>
  );
}