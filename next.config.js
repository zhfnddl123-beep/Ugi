/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // 정적 HTML로 내보내기 설정
  trailingSlash: true, // 404 방지를 위한 슬래시 추가
};

module.exports = nextConfig;