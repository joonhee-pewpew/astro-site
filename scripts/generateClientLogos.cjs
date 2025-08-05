const fs = require('fs');
const path = require('path');

// 로고 폴더 경로 (현재 스크립트 기준 상대경로)
const logoDir = path.join(__dirname, '../public/images/clients');

// 출력용 HTML 저장 경로 (필요 시 조정)
const outputFile = path.join(__dirname, '../src/components/GeneratedClientLogos.astro');

// 파일 필터링 (PNG만)
const logoFiles = fs.readdirSync(logoDir)
  .filter(file => file.endsWith('.png'))
  .sort(); // logo001.png ~ 순서 정렬

// 이미지 태그 HTML 생성
const imageTags = logoFiles.map(file => {
return `<img src="/images/clients/${file}" alt="Client Logo" width="120" height="auto" loading="lazy" />`;
}).join('\n');

// Astro 컴포넌트 형태로 wrapping
const astroComponent = `---
---

<style>
  .client-logo-grid {
    background-color: white;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 1rem;
    align-items: center;
    justify-items: center;
    padding: 2rem;
    border-radius: 12px;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
  }

  .logo-wrapper {
    width: 120px;
    aspect-ratio: 3 / 2;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .logo-wrapper img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
</style>

<div class="client-logo-grid">
${logoFiles.map(file => `
  <div class="logo-wrapper">
    <img src="/images/clients/${file}" alt="Client Logo" loading="lazy" />
  </div>
`).join('\n')}
</div>
`;

// 파일로 저장
fs.writeFileSync(outputFile, astroComponent);
console.log(`✅ Generated ${logoFiles.length} logos to ${outputFile}`);