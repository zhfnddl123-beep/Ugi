"use client";

import Image from "next/image";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

export default function SignUp() {
  const [formData, setFormData] = useState({
    name: "",
    birthdate: "",
    carrier: "SKT",
    phone: "",
    authCode: "",
    id: "",
    password: "",
    confirmPassword: "",
    nickname: "",
  });

  const [isVerified, setIsVerified] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSendCode = () => {
    if (!formData.name || !formData.phone) {
      alert("성함과 휴대폰 번호를 입력해주세요.");
      return;
    }
    alert(`${formData.phone}으로 인증번호가 전송되었습니다. (테스트 번호: 1234)`);
  };

  const handleVerifyCode = () => {
    if (formData.authCode === "1234") {
      alert("본인인증이 완료되었습니다.");
      setIsVerified(true);
    } else {
      alert("인증번호가 일치하지 않습니다.");
    }
  };

  const handleSignupSubmit = (e: FormEvent) => {
    e.preventDefault();

    if (!isVerified) {
      alert("회원가입 전 본인인증을 먼저 진행해 주세요.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    if (!agreed) {
      alert("이용약관 및 개인정보 처리방침에 동의해 주세요.");
      return;
    }

    alert(`환영합니다, ${formData.nickname}님! 회원가입이 완료되었습니다.`);
    router.push("/");
  };

  return (
    <main 
      className="relative min-h-screen w-full flex flex-col items-center bg-[#1a0f0a] bg-cover bg-top bg-no-repeat font-sans py-12"
      style={{ backgroundImage: "url('/background.png')" }}
    >
      <div className="absolute inset-0 bg-black/50 z-0"></div>

      <div className="relative z-10 w-full max-w-xl bg-black/80 border border-[#d4af37]/30 rounded-2xl p-10 backdrop-blur-md shadow-2xl">
        <div className="text-center mb-8">
          <h1 className="text-[#d4af37] text-4xl font-bold tracking-[0.2em] mb-2">계정 생성</h1>
          <p className="text-[#f4d9b6]/60 text-sm">킬라이드 온라인의 전설이 될 준비를 해주세요.</p>
        </div>

        <form onSubmit={handleSignupSubmit} className="flex flex-col gap-6">
          {/* 1. 본인 확인 섹션 */}
          <div className="flex flex-col gap-4 border-b border-[#d4af37]/20 pb-6">
            <h2 className="text-[#f4d9b6] text-base font-bold border-l-4 border-[#d4af37] pl-3">1. 본인 확인</h2>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">성명</label>
                <input 
                  name="name" 
                  type="text" 
                  placeholder="실명을 입력하세요" 
                  onChange={handleChange}
                  required
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-4 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                />
              </div>
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">생년월일</label>
                <input 
                  name="birthdate" 
                  type="date" 
                  onChange={handleChange}
                  required
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-3 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">통신사</label>
                <select 
                  name="carrier" 
                  onChange={handleChange}
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-2 text-[#f4d9b6] outline-none"
                >
                  <option>SKT</option>
                  <option>KT</option>
                  <option>LG U+</option>
                  <option>알뜰폰</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">휴대폰 번호</label>
                <div className="flex gap-2">
                  <input 
                    name="phone" 
                    type="text" 
                    placeholder="'-' 제외 입력" 
                    onChange={handleChange}
                    required
                    className="flex-1 bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-3 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                  />
                  <button 
                    type="button" 
                    onClick={handleSendCode} 
                    className="px-3 bg-[#d4af37]/20 border border-[#d4af37]/50 text-[#d4af37] rounded-lg text-xs hover:bg-[#d4af37]/40 transition font-bold"
                  >
                    인증요청
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-3 items-center">
              <input 
                name="authCode" 
                type="text" 
                placeholder="인증번호 4자리" 
                onChange={handleChange}
                required
                className="flex-1 bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-4 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
              />
              <button 
                type="button" 
                onClick={handleVerifyCode} 
                className="px-4 h-11 bg-[#d4af37] text-black font-bold rounded-lg text-sm hover:bg-[#f4d9b6] transition"
              >
                인증 확인
              </button>
            </div>
          </div>

          {/* 2. 계정 정보 섹션 */}
          <div className="flex flex-col gap-4">
            <h2 className="text-[#f4d9b6] text-base font-bold border-l-4 border-[#d4af37] pl-3">2. 계정 정보</h2>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">아이디</label>
                <input 
                  name="id" 
                  type="text" 
                  placeholder="아이디" 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-4 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                />
              </div>
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">닉네임</label>
                <input 
                  name="nickname" 
                  type="text" 
                  placeholder="닉네임" 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-4 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">비밀번호</label>
                <input 
                  name="password" 
                  type="password" 
                  placeholder="비밀번호" 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-4 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                />
              </div>
              <div>
                <label className="text-[#f4d9b6]/70 text-xs font-bold mb-1 block">비밀번호 확인</label>
                <input 
                  name="confirmPassword" 
                  type="password" 
                  placeholder="비밀번호 확인" 
                  onChange={handleChange} 
                  required 
                  className="w-full bg-[#2a170f] border border-[#d4af37]/20 rounded-lg h-11 px-4 text-[#f4d9b6] outline-none focus:border-[#d4af37]" 
                />
              </div>
            </div>
          </div>

          {/* 3. 약관 동의 및 버튼 */}
          <div className="flex flex-col gap-4 mt-2">
            <div className="flex items-center gap-3">
              <input 
                type="checkbox" 
                id="agree" 
                checked={agreed} 
                onChange={() => setAgreed(!agreed)}
                className="w-4 h-4 accent-[#d4af37] cursor-pointer" 
              />
              <label htmlFor="agree" className="text-[#f4d9b6]/80 text-xs cursor-pointer select-none">
                이용약관 및 개인정보 처리방침에 동의합니다.
              </label>
            </div>

            <div className="flex gap-3 mt-2">
              <button 
                type="button" 
                onClick={() => router.push("/")}
                className="flex-1 h-12 bg-transparent border border-[#4a3a2a] text-[#f4d9b6] rounded-xl font-bold hover:bg-white/5 transition"
              >
                취소
              </button>
              
              <button 
                type="submit" 
                className="flex-[2] h-12 bg-[#d4af37] text-black font-bold rounded-xl hover:bg-[#f4d9b6] transition shadow-xl"
              >
                가입하기
              </button>
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}