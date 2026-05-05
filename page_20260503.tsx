"use client";

import Image from "next/image";
import { useState, FormEvent, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [id, setId] = useState("");
  const [password, setPassword] = useState("");
  const [nickname, setNickname] = useState<string | null>(null);
  const router = useRouter();

  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" }, 
    { name: "다운로드", icon: "/UI_2.png" }, 
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  const menuPaths = ["/notice", "/download", "/community", "/ranking", "/support"];

  // 페이지 로드 시 로그인 상태 확인
  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (loggedInUser) {
      try {
        const user = JSON.parse(loggedInUser);
        setNickname(user.nickname);
      } catch (e) {
        console.error("로그인 정보 파싱 실패:", e);
      }
    }
  }, []);

  // 로그인 처리
  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (id === "Test" && password === "1234") {
      const userData = { id: "Test", nickname: "우기" };
      localStorage.setItem("loggedInUser", JSON.stringify(userData));
      setNickname("우기");
      alert("우기님 환영합니다!");
    } else {
      alert("아이디 또는 비밀번호가 일치하지 않습니다.");
    }
  };

  // 로그아웃 처리
  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setNickname(null);
    setId("");
    setPassword("");
    alert("로그아웃 되었습니다.");
  };

  const handleSignup = () => { router.push("/signup"); };
  const handleMypage = () => { router.push("/mypage"); };

  return (
    <main 
      className="relative min-h-screen w-full flex flex-col items-center justify-between font-sans pb-12 bg-[#1a0f0a] bg-cover bg-top bg-no-repeat"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      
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

      {/* 배경 어둡게 처리 */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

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

      {/* 로고 영역 */}
      <div className="relative z-10 mt-6 flex flex-col items-center">
        <Image 
          src="/killlogo.png" 
          alt="Killride Online Logo" 
          width={550} 
          height={180} 
          priority 
          className="object-contain" 
        />
      </div>

      {/* 로그인 박스 영역 */}
      <div className="relative z-10 -mt-2">
        <div className="relative w-[500px] h-[320px]">
          {/* 상태에 따른 배경 이미지 변경 */}
          {nickname ? (
            <Image src="/login_box2.png" alt="Logged In Box" fill className="object-contain" sizes="500px" />
          ) : (
            <Image src="/login_Box.png" alt="Login Box" fill className="object-contain" sizes="500px" />
          )}

          {nickname ? (
            <div className="absolute inset-0">
              <span 
                className="absolute text-[#d4af37] font-bold"
                style={{ 
                  top: '90px', 
                  left: '50%', 
                  transform: 'translateX(-50%)', 
                  fontSize: '18px' 
                }}
              >
                접속 계정
              </span>

              <span 
                className="absolute text-xl font-bold text-[#f4d9b6]"
                style={{ 
                  top: '125px', 
                  left: '50%', 
                  transform: 'translateX(-50%)', 
                  fontSize: '22px' 
                }}
              >
                <span className="text-[#d4af37]">{nickname}</span> 님
              </span>

              <div 
                className="absolute flex justify-between w-[280px]" 
                style={{ 
                  top: '205px', 
                  left: '50%', 
                  transform: 'translateX(-50%)'
                }}
              >
                <button 
                  onClick={handleLogout}
                  className="bg-transparent text-sm font-bold text-[#f4d9b6] hover:text-[#d4af37] transition"
                  style={{ fontSize: '16px', width: '65px', height: '38px' }}
                >
                  로그아웃
                </button>

                <button 
                  onClick={handleMypage}
                  className="bg-transparent text-sm font-bold text-[#f4d9b6] hover:text-[#d4af37] transition"
                  style={{ fontSize: '20px', width: '159px', height: '35px' }}
                >
                  마이페이지
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleLogin} className="absolute inset-0">
              <input 
                type="text"
                value={id}
                placeholder="아이디 (Test)" 
                onChange={(e) => setId(e.target.value)}
                className="absolute bg-transparent border-none outline-none text-[#f4d9b6] w-[265px] h-[34px] placeholder-gray-500 text-left"
                style={{ top: '81px', left: '108px' }}
                autoComplete="off"
              />
              <input 
                type="password"
                value={password}
                placeholder="비밀번호 (1234)"
                onChange={(e) => setPassword(e.target.value)}
                className="absolute bg-transparent border-none outline-none text-[#f4d9b6] w-[265px] h-[34px] placeholder-gray-500 text-left"
                style={{ top: '141px', left: '108px' }}
              />

              <div className="absolute flex gap-4" style={{ top: '200px', left: '93px' }}>
                <button 
                  type="button" 
                  onClick={handleSignup} 
                  className="w-[98px] h-[45px] bg-transparent cursor-pointer border-none flex items-center justify-center text-[#f4d9b6] text-lg font-bold hover:text-[#fff]"
                >
                  회원가입
                </button>
                <button 
                  type="submit"
                  className="w-[185px] h-[45px] bg-transparent cursor-pointer border-none flex items-center justify-center text-[#f4d9b6] text-lg font-bold ml-2 hover:text-[#fff]"
                >
                  로그인
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}