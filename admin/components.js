// 글쓰기 편집기에 추가하는 블록들 (Sveltia CMS editor components)
// - 글에 저장되는 HTML 모양은 사이트(src/styles/global.css)가 그대로 그려 줌
// - 이 파일은 /admin 에서만 쓰이고 사이트에는 영향 없음
/* global CMS */
(() => {
  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const unesc = (s) => String(s ?? '').replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');

  // ── 문단 서식: 글꼴 · 정렬 · 글자 크기 · 줄 간격 ─────────────────────
  const FONT = [
    { label: '기본 (고딕)', value: 'sans' },
    { label: '명조 (붓글씨 느낌의 바탕체)', value: 'serif' },
    { label: '손글씨 (나눔펜)', value: 'hand' },
    { label: '코드체 (고정폭)', value: 'mono' },
  ];
  const ALIGN = [
    { label: '왼쪽', value: 'left' },
    { label: '가운데', value: 'center' },
    { label: '오른쪽', value: 'right' },
    { label: '양쪽 맞춤', value: 'justify' },
  ];
  const SIZE = [
    { label: '작게', value: 'sm' },
    { label: '보통', value: 'md' },
    { label: '크게', value: 'lg' },
    { label: '아주 크게', value: 'xl' },
  ];
  const LH = [
    { label: '좁게', value: 'tight' },
    { label: '보통', value: 'normal' },
    { label: '넓게', value: 'wide' },
    { label: '아주 넓게', value: 'wider' },
  ];
  const attr = (k, v, def) => (v && v !== def ? ` data-${k}="${esc(v)}"` : '');
  CMS.registerEditorComponent({
    id: 'fmt',
    label: '문단 서식 (글꼴·정렬·크기·줄 간격)',
    icon: 'format_paragraph',
    trigger: 'button',
    fields: [
      { name: 'font', label: '글꼴', widget: 'select', options: FONT, default: 'sans', required: false },
      { name: 'align', label: '정렬', widget: 'select', options: ALIGN, default: 'left', required: false },
      { name: 'size', label: '글자 크기', widget: 'select', options: SIZE, default: 'md', required: false },
      { name: 'lh', label: '줄 간격', widget: 'select', options: LH, default: 'normal', required: false },
      { name: 'text', label: '내용', widget: 'markdown', minimal: true, editor_components: [], buttons: ['bold', 'italic', 'strikethrough', 'code', 'link'] },
    ],
    pattern: /^<div class="fmt"((?: data-[a-z]+="[a-z]+")*)>\n\n([\s\S]*?)\n\n<\/div>$/m,
    fromBlock: (m) => {
      const a = Object.fromEntries([...m[1].matchAll(/data-([a-z]+)="([a-z]+)"/g)].map((x) => [x[1], x[2]]));
      return { font: a.font || 'sans', align: a.align || 'left', size: a.size || 'md', lh: a.lh || 'normal', text: m[2] };
    },
    toBlock: (p) =>
      `<div class="fmt"${attr('font', p.font, 'sans')}${attr('align', p.align, 'left')}${attr('size', p.size, 'md')}${attr('lh', p.lh, 'normal')}>\n\n${(p.text || '내용을 입력하세요').trim()}\n\n</div>`,
    toPreview: (p) =>
      `<div class="fmt"${attr('font', p.font, 'sans')}${attr('align', p.align, 'left')}${attr('size', p.size, 'md')}${attr('lh', p.lh, 'normal')}>\n\n${p.text || ''}\n\n</div>`,
  });

  // ── 유튜브 ─────────────────────────────────────────────────────────
  const ytId = (url) => {
    const s = String(url || '').trim();
    const m = s.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
    return m ? m[1] : /^[\w-]{11}$/.test(s) ? s : '';
  };
  CMS.registerEditorComponent({
    id: 'youtube',
    label: '유튜브 영상',
    icon: 'smart_display',
    trigger: 'button',
    mode: 'dialog',
    summary: '유튜브 · {{url}}',
    fields: [
      { name: 'url', label: '유튜브 주소', widget: 'string', hint: '영상 페이지 주소나 공유 링크(youtu.be/...)를 붙여넣으세요. 쇼츠도 돼요.' },
      { name: 'caption', label: '설명 (선택)', widget: 'string', required: false },
    ],
    pattern: /^<div class="video"><iframe src="https:\/\/www\.youtube-nocookie\.com\/embed\/([\w-]{11})"[^>]*><\/iframe><\/div>(?:\n<p class="caption">(.*)<\/p>)?$/m,
    fromBlock: (m) => ({ url: `https://youtu.be/${m[1]}`, caption: unesc(m[2] || '') }),
    toBlock: (p) => {
      const id = ytId(p.url);
      if (!id) return '<!-- 유튜브 주소를 넣어 주세요 -->';
      const cap = p.caption ? `\n<p class="caption">${esc(p.caption)}</p>` : '';
      return `<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${id}" title="${esc(p.caption || 'YouTube 영상')}" loading="lazy" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>${cap}`;
    },
    toPreview: (p) => {
      const id = ytId(p.url);
      return id ? `<p><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="유튜브 영상 미리보기" style="max-width:100%;border-radius:12px"></p><p>▶ 유튜브 영상 ${p.caption ? '· ' + esc(p.caption) : ''}</p>` : '<p>유튜브 주소를 넣어 주세요</p>';
    },
  });

  // ── 영상 파일 올리기 ────────────────────────────────────────────────
  CMS.registerEditorComponent({
    id: 'video',
    label: '영상 파일 올리기',
    icon: 'movie',
    trigger: 'button',
    mode: 'dialog',
    summary: '영상 · {{src}}',
    fields: [
      {
        name: 'src', label: '영상 파일 (mp4 권장, 50MB 이하)', widget: 'file',
        media_folder: '/public/media/video', public_folder: '/media/video',
        accept: 'video/mp4,video/webm,video/quicktime',
        hint: '큰 영상은 유튜브에 올리고 "유튜브 영상" 블록을 쓰는 게 좋아요. GitHub는 파일 하나에 100MB까지만 받아요.',
      },
      { name: 'caption', label: '설명 (선택)', widget: 'string', required: false },
      { name: 'loop', label: '짧은 반복 영상 (소리 없이 자동 반복)', widget: 'boolean', default: false, required: false },
    ],
    pattern: /^<video class="clip"( data-loop)? src="([^"]+)"[^>]*><\/video>(?:\n<p class="caption">(.*)<\/p>)?$/m,
    fromBlock: (m) => ({ loop: Boolean(m[1]), src: unesc(m[2]), caption: unesc(m[3] || '') }),
    toBlock: (p) => {
      if (!p.src) return '<!-- 영상 파일을 골라 주세요 -->';
      const opts = p.loop ? ' data-loop autoplay muted loop playsinline' : ' controls playsinline';
      const cap = p.caption ? `\n<p class="caption">${esc(p.caption)}</p>` : '';
      return `<video class="clip"${p.loop ? ' data-loop' : ''} src="${esc(p.src)}"${opts.replace(' data-loop', '')} preload="metadata"></video>${cap}`;
    },
    toPreview: (p) => (p.src ? `<p>🎬 영상: ${esc(p.src)} ${p.caption ? '· ' + esc(p.caption) : ''}</p>` : '<p>영상 파일을 골라 주세요</p>'),
  });

  // ── 위치(지도) ─────────────────────────────────────────────────────
  const bbox = (lng, lat, d = 0.006) => [lng - d, lat - d * 0.75, lng + d, lat + d * 0.75].map((n) => n.toFixed(5)).join('%2C');
  CMS.registerEditorComponent({
    id: 'map',
    label: '위치 (지도)',
    icon: 'location_on',
    trigger: 'button',
    mode: 'dialog',
    summary: '📍 {{name}}',
    fields: [
      { name: 'name', label: '장소 이름', widget: 'string', hint: '예: 세부 막탄 공항' },
      { name: 'point', label: '지도에서 위치 고르기', widget: 'map', type: 'Point', zoom: 3, center: [127.0, 36.5], hint: '지도를 확대해서 정확한 곳을 클릭하세요.' },
      { name: 'address', label: '주소나 메모 (선택)', widget: 'string', required: false },
    ],
    pattern: /^<div class="map" data-lng="(-?[\d.]+)" data-lat="(-?[\d.]+)"><iframe[^>]*><\/iframe><p><a [^>]*>📍 (.*?)<\/a>(?: · (.*?))?<\/p><\/div>$/m,
    fromBlock: (m) => ({
      point: JSON.stringify({ type: 'Point', coordinates: [Number(m[1]), Number(m[2])] }),
      name: unesc(m[3]),
      address: unesc(m[4] || ''),
    }),
    toBlock: (p) => {
      let c;
      try { c = (typeof p.point === 'string' ? JSON.parse(p.point) : p.point)?.coordinates; } catch { c = null; }
      if (!c) return '<!-- 지도에서 위치를 골라 주세요 -->';
      const [lng, lat] = c.map(Number);
      const name = esc(p.name || '위치');
      const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox(lng, lat)}&amp;layer=mapnik&amp;marker=${lat.toFixed(6)}%2C${lng.toFixed(6)}`;
      const link = `https://www.openstreetmap.org/?mlat=${lat.toFixed(6)}&amp;mlon=${lng.toFixed(6)}#map=17/${lat.toFixed(6)}/${lng.toFixed(6)}`;
      const addr = p.address ? ` · ${esc(p.address)}` : '';
      return `<div class="map" data-lng="${lng.toFixed(6)}" data-lat="${lat.toFixed(6)}"><iframe src="${src}" title="${name} 지도" loading="lazy"></iframe><p><a href="${link}" target="_blank" rel="noopener">📍 ${name}</a>${addr}</p></div>`;
    },
    toPreview: (p) => `<p>📍 지도: ${esc(p.name || '위치')}${p.address ? ' · ' + esc(p.address) : ''}</p>`,
  });

  // ── 미리보기 화면도 사이트와 비슷하게 ─────────────────────────────────
  CMS.registerPreviewStyle('preview.css');
})();
