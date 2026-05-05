"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();
  
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userNickname, setUserNickname] = useState("");

  // 홈페이지 접속 시 로그인 정보 확인
  useEffect(() => {
    const user = localStorage.getItem("loggedInUser");
    if (user) {
      try {
        const parsed = JSON.parse(user);
        if (parsed && parsed.id && parsed.nickname) {
          setIsLoggedIn(true);
          setUserNickname(parsed.nickname);
        } else {
          setIsLoggedIn(false);
          setUserNickname("");
        }
      } catch (e) {
        setIsLoggedIn(false);
        setUserNickname("");
      }
    } else {
      setIsLoggedIn(false);
      setUserNickname("");
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("loggedInUser");
    setIsLoggedIn(false);
    setUserNickname("");
    window.location.reload(); // 로그아웃 시 화면 즉시 갱신
  };

  // 메뉴 항목 배열 (6개)
  const menuItems = [
    { name: "공지사항", icon: "/UI_1.png" }, 
    { name: "다운로드", icon: "/UI_2.png" }, 
    { name: "커뮤니티", icon: "/UI_3.png" },
    { name: "자유시장", icon: "/UI_0.png" }, 
    { name: "게임랭킹", icon: "/UI_4.png" },
    { name: "고객지원", icon: "/UI_5.png" },
  ];

  // 메뉴 순서와 1:1로 정확하게 일치하는 경로 배열 
  const menuPaths = [
    "/notice", 
    "/download", 
    "/community", 
    "/market", 
    "/ranking", 
    "/support"
  ];

  // 상단 메뉴 클릭 시 로그인 여부 확인
  const handleMenuClick = (path: string) => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    
    if (!loggedInUser) {
      alert("로그인이 필요한 서비스입니다.");
      router.push("/");
      return;
    }

    router.push(path);
  };

  const handleSignup = () => { router.push("/signup"); };
  const handleMypage = () => { router.push("/mypage"); };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const savedPassword = localStorage.getItem("registeredPassword") || "1234";
    const idInput = (document.getElementById("login-id") as HTMLInputElement)?.value;
    const pwInput = (document.getElementById("login-pw") as HTMLInputElement)?.value;

    if (idInput === "Test" && pwInput === savedPassword) {
      const userData = { id: "Test", nickname: "우기" };
      
      // 1. 로컬스토리지에 로그인 정보 저장
      localStorage.setItem("loggedInUser", JSON.stringify(userData));
      
      // 2. 상태 즉시 업데이트
      setIsLoggedIn(true);
      setUserNickname("우기");
      
      alert("우기님 환영합니다!");
      window.location.reload(); // 3. 페이지 새로고침을 통해 상태 적용
    } else {
      alert("아이디 또는 비밀번호가 일치하지 않습니다.");
    }
  };

  return (
    <main 
      className="relative min-h-screen w-full flex flex-col items-center justify-between font-sans pb-12 bg-[#1a0f0a] bg-cover bg-top bg-no-repeat select-none"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      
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

      {/* 배경 어둡게 처리 */}
      <div className="absolute inset-0 bg-black/40 z-0"></div>

      {/* 상단 내비게이션 바 (가운데 정렬 규격 100% 유지) */}
      <header className="relative z-20 w-full bg-black/60 border-b border-[#4a3a2a] pt-5 pb-4">
        <div className="max-w-6xl mx-auto flex justify-center px-4">
          <nav className="flex justify-center gap-14 sm:gap-20">
            {menuItems.map((item, index) => (
              <div 
                key={item.name} 
                onClick={() => handleMenuClick(menuPaths[index])}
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

      {/* 유저 상태 로그인/로그아웃 박스 */}
      <div className="relative z-10 -mt-2">
        <div className="relative w-[500px] h-[320px]">
          {isLoggedIn ? (
            <Image src="/login_box2.png" alt="Logged In Box" fill className="object-contain" sizes="500px" />
          ) : (
            <Image src="/login_Box.png" alt="Login Box" fill className="object-contain" sizes="500px" />
          )}

          {isLoggedIn ? (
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
                <span className="text-[#d4af37]">{userNickname}</span> 님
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
                id="login-id"
                type="text"
                placeholder="아이디 (Test)" 
                className="absolute bg-transparent border-none outline-none text-[#f4d9b6] w-[265px] h-[34px] placeholder-gray-500 text-left"
                style={{ top: '81px', left: '108px' }}
                autoComplete="off"
              />
              <input 
                id="login-pw"
                type="password"
                placeholder="비밀번호"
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