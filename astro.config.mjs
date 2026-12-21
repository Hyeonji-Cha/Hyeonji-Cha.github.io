// @ts-check
import { defineConfig } from 'astro/config';

// GitHub Pages 주소에 맞춰 빌드 시 환경 변수로 지정합니다.
// - 사용자 사이트(Hyeonji-Cha.github.io 저장소): BASE_PATH=/
// - 프로젝트 사이트(예: portfolio 저장소):      BASE_PATH=/portfolio
const site = process.env.SITE_URL ?? 'https://hyeonji-cha.github.io';
const base = process.env.BASE_PATH ?? '/';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  build: { format: 'directory' },
});
