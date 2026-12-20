const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');

const root = join(__dirname, '..');
const site = 'https://na0aaooq.github.io/nsfw-guardian-image-hideorshow/';
const watchUrl = 'https://www.youtube.com/watch?v=s4CxPT-Qi_g';
const dates = {
  ja: '2026年12月21日',
  en: 'December 21, 2026',
  es: '21 de diciembre de 2026',
  hi: '21 दिसंबर 2026',
  ko: '2026년 12월 21일',
  'zh-Hans': '2026年12月21日',
  'zh-Hant': '2026年12月21日',
  tr: '21 Aralık 2026',
  ar: '21 ديسمبر 2026',
  vi: 'ngày 21 tháng 12 năm 2026',
};
const languages = Object.keys(dates);
const types = ['privacy-policy.html', 'manual.html'];
const policyAnchors = [
  'chrome-sync', 'diagnostic-logs', 'limited-use', 'public-documentation-website',
  'github-pages', 'youtube-embedded-video',
];
const chapterAnchors = [
  'introduction', 'information_we_collect', 'information_not_collect', 'how_information_is_processed',
  'information_provision_to_third_parties', 'authority_to_use', 'security', 'childrens_privacy',
  'changes_to_privacy_policy', 'developer_information', 'inquiry',
];

function page(lang, filename) {
  return lang === 'ja' ? filename : `${lang}/${filename}`;
}

function parse(path) {
  return new DOMParser().parseFromString(readFileSync(join(root, 'docs', path), 'utf8'), 'text/html');
}

function absoluteLinks(doc, selector, base) {
  return Array.from(doc.querySelectorAll(selector), (link) => new URL(link.getAttribute('href'), base).href);
}

function contentAfter(heading) {
  const elements = [];
  for (let sibling = heading.nextElementSibling; sibling && !sibling.matches('h2, h3'); sibling = sibling.nextElementSibling) {
    elements.push(sibling);
  }
  return elements;
}

describe.each(languages)('%s public docs', (lang) => {
  describe.each(types)('%s', (filename) => {
    const path = page(lang, filename);
    const doc = parse(path);
    const base = new URL(path, site);
    const isManual = filename === 'manual.html';
    const video = doc.getElementById('demo-video');
    const toc = doc.getElementById('toc-title');
    const asset = lang === 'ja' ? './assets/' : '../assets/';

    test('places the video after the summary and any translation notice, before the contents', () => {
      const summary = doc.querySelector('.summary-box');
      const notice = doc.querySelector('.notice-box');
      const jump = doc.querySelector('a[href="#toc-title"]');
      expect(doc.querySelector('.header').nextElementSibling).toBe(summary);
      expect(summary.children).toHaveLength(4);
      if (!isManual && lang !== 'ja') expect(notice).not.toBeNull();
      expect((notice ?? summary).nextElementSibling).toBe(jump.parentElement);
      expect(jump.parentElement.nextElementSibling).toBe(video);
      expect(video.nextElementSibling).toBe(toc);
      expect(toc.nextElementSibling.querySelector('a').getAttribute('href')).toBe('#demo-video');

      const ids = Array.from(doc.querySelectorAll('[id]'), (element) => element.id);
      expect(new Set(ids).size).toBe(ids.length);
      expect(video.getAttribute('aria-labelledby')).toBe('demo-video-title');
      expect(video.querySelector('#demo-video-title').textContent).not.toBe('');
      expect(toc.getAttribute('tabindex')).toBe('-1');
      expect(Array.from(toc.nextElementSibling.querySelectorAll('a')).every((link) =>
        doc.getElementById(link.getAttribute('href').slice(1)) !== null)).toBe(true);
    });

    test('keeps a direct link visible with scripts disabled and uses the shared assets', () => {
      const buttons = video.querySelectorAll('button');
      expect(buttons).toHaveLength(2);
      const [show, hide] = buttons;
      expect(show.matches('[data-demo-video-show][type="button"][hidden]')).toBe(true);
      expect(hide.matches('[data-demo-video-hide][type="button"][hidden]')).toBe(true);
      expect(video.querySelector(`#${show.getAttribute('aria-describedby')}`)).not.toBeNull();
      expect(video.querySelector('[role="status"]').textContent).toBe('');
      const direct = video.querySelector('[data-demo-video-direct]');
      expect(direct.matches('a[target="_blank"]')).toBe(true);
      expect(direct.relList.contains('noopener')).toBe(true);
      expect(direct.relList.contains('noreferrer')).toBe(true);
      expect(direct.closest('[hidden]')).toBeNull();
      expect(direct.href).toBe(watchUrl);
      expect(absoluteLinks(video, 'a[href*="www.youtube.com"]', base)).toEqual([watchUrl]);
      expect(doc.querySelector(`link[rel="stylesheet"][href="${asset}css/demo-video.css"]`)).not.toBeNull();
      expect(doc.querySelector(`script[defer][src="${asset}js/demo-video.js"]`)).not.toBeNull();
    });

    test('has no initial video embed, resource hints, thumbnails, or third-party player scripts', () => {
      expect(doc.querySelectorAll('iframe')).toHaveLength(0);
      expect(video.querySelectorAll('img, picture, video, source, script, object, embed')).toHaveLength(0);
      const initialResources = doc.querySelectorAll('[src], [srcset], link[href]:not([rel="canonical"], [rel="alternate"])');
      for (const resource of initialResources) {
        const url = resource.getAttribute('src') ?? resource.getAttribute('srcset') ?? resource.getAttribute('href');
        expect(url).not.toMatch(/youtube(?:-nocookie)?\.com|ytimg\.com|googlevideo\.com/i);
      }
    });

    test('preserves language metadata and routes each language to the same page type', () => {
      expect(doc.documentElement.lang).toBe(lang);
      if (lang === 'ar') expect(doc.documentElement.dir).toBe('rtl');
      expect(absoluteLinks(doc, 'link[rel="canonical"]', base)).toEqual([base.href]);

      const alternates = Array.from(doc.querySelectorAll('link[rel="alternate"][hreflang]'));
      expect(alternates).toHaveLength(11);
      expect(Object.fromEntries(alternates.map((link) => [link.hreflang, link.href]))).toEqual({
        ...Object.fromEntries(languages.map((locale) => [locale, site + page(locale, filename)])),
        'x-default': site + filename,
      });

      const options = [...doc.querySelectorAll('.language-switch option')];
      expect(options.map((option) => option.textContent.trim())).toEqual([
        '日本語', 'English', 'Español', 'हिन्दी', '한국어', '简体中文', '繁體中文', 'Türkçe', 'العربية', 'Tiếng Việt',
      ]);
      expect(options.map((option) => new URL(option.value, base).href)).toEqual(
        languages.map((locale) => site + page(locale, filename)),
      );
      expect(options.filter((option) => option.defaultSelected)).toEqual([options[languages.indexOf(lang)]]);
      if (lang === 'en' && !isManual) expect(options[2].value).toBe('../es/privacy-policy.html');
    });

    test('retains local file references and links to the matching policy or manual', () => {
      for (const element of doc.querySelectorAll('[src], a[href], link[rel="stylesheet"]')) {
        const url = new URL(element.getAttribute('src') ?? element.getAttribute('href'), base);
        if (!url.href.startsWith(site)) continue;
        const relative = url.pathname.slice(new URL(site).pathname.length);
        expect(existsSync(join(root, 'docs', decodeURIComponent(relative)))).toBe(true);
        if (url.hash) {
          const destination = relative === path ? doc : parse(relative);
          expect(destination.getElementById(decodeURIComponent(url.hash.slice(1)))).not.toBeNull();
        }
      }
      const policy = isManual ? './privacy-policy.html#youtube-embedded-video' : '#youtube-embedded-video';
      expect(video.querySelector(`a[href="${policy}"]`)).not.toBeNull();
      if (isManual) {
        expect(doc.querySelector('.summary-box a[href="./privacy-policy.html"]')).not.toBeNull();
      } else {
        expect(doc.querySelector('a[href="./manual.html"]')).not.toBeNull();
        for (const id of ['chrome-sync', 'public-documentation-website']) {
          expect(doc.querySelector(`.summary-box a[href="#${id}"]`)).not.toBeNull();
        }
      }
    });

    test('uses the common update date in the local format and retains the manual version', () => {
      const updated = doc.querySelector('.updated').textContent;
      expect(updated).toContain(dates[lang]);
      if (isManual) expect(updated).toMatch(/\bv2\.2\.1\b/);
    });
  });

  test('discloses the extension data flows and third-party services in the policy', () => {
    const doc = parse(page(lang, 'privacy-policy.html'));
    const toc = doc.getElementById('toc-title').nextElementSibling;
    const table = doc.getElementById('information_we_collect').nextElementSibling.nextElementSibling;
    expect(table.rows).toHaveLength(5);
    expect(Array.from(table.rows, (row) => row.cells.length)).toEqual([3, 3, 3, 3, 3]);
    expect(table.rows[4].textContent).toContain('storage.sync');
    expect(contentAfter(doc.getElementById('information_not_collect'))[1].children).toHaveLength(6);

    for (const [index, id] of chapterAnchors.entries()) {
      expect(doc.getElementById(id).textContent).toMatch(new RegExp(`^${index + 1}\\.`));
    }
    for (const id of policyAnchors) {
      expect(toc.querySelector(`a[href="#${id}"]`)).not.toBeNull();
      expect(doc.getElementById(id).textContent.trim()).not.toBe('');
    }
    const classificationHeading = doc.getElementById('how_information_is_processed').nextElementSibling;
    const [, classificationList] = contentAfter(classificationHeading);
    expect(classificationList.textContent).toMatch(/Offscreen Document[\s\S]+NSFWJS \/ TensorFlow\.js/);

    const bodies = Object.fromEntries(policyAnchors.map((id) => [id, contentAfter(doc.getElementById(id))]));
    const captions = (id) => bodies[id].map((element) => element.textContent.trim());
    const locale = { 'zh-Hans': 'zh-CN', 'zh-Hant': 'zh-TW' }[lang] ?? lang;
    const google = `https://policies.google.com/privacy?hl=${locale}`;
    expect(captions('chrome-sync')).toHaveLength(5);
    expect(captions('chrome-sync')[0]).toContain('storage.sync');
    expect(bodies['chrome-sync'][4].querySelector('a').href).toBe('https://developer.chrome.com/docs/extensions/reference/api/storage');
    expect(bodies['chrome-sync'][4].querySelectorAll('a')[1].href).toBe(google);
    expect(captions('diagnostic-logs')).toHaveLength(3);
    expect(captions('diagnostic-logs')[1]).toMatch(/URL|网址|網址/u);
    expect(captions('limited-use')[0]).toContain('Limited Use');
    expect(bodies['limited-use'][1].querySelector('a').href).toBe('https://developer.chrome.com/docs/webstore/program-policies/limited-use');
    expect(captions('github-pages')[0]).toContain('GitHub Pages');
    expect(captions('github-pages')[1]).toMatch(/\bIP\b/u);
    expect(Array.from(bodies['github-pages'][2].querySelectorAll('a'), (link) => link.href)).toEqual([
      'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages#data-collection',
      'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
    ]);

    const youtube = captions('youtube-embedded-video');
    expect(youtube).toHaveLength(9);
    expect(youtube[0]).toMatch(/プライバシー強化モード|Privacy Enhanced Mode|privacidad mejorada|बेहतर निजता मोड|개인정보 보호 강화 모드|增强隐私模式|加強隱私權模式|Gizlilikle Geliştirilmiş Mod|وضع الخصوصية المحسّن|tăng cường quyền riêng tư/u);
    expect(youtube[1]).toMatch(/選択した場合にのみ|only when|Solo se carga.+cuando|तभी|선택할 때만|只有|ancak|فقط عندما|chỉ tải/u);
    expect(youtube[2]).toMatch(/\bIP\b/u);
    expect(Array.from(bodies['youtube-embedded-video'][3].querySelectorAll('a'), (link) => link.href)).toEqual([
      google, `https://www.youtube.com/t/terms?hl=${locale}`,
    ]);
    expect(youtube[4]).toMatch(/自動再生されません|does not autoplay|no se reproduce automáticamente|अपने आप नहीं चलता|자동 재생되지 않습니다|不会自动播放|不會自動播放|otomatik başlamaz|لا يبدأ الفيديو تلقائيًا|không tự động phát/u);
    expect(youtube[5]).toMatch(/削除されるわけではありません|does not erase|No se borran|नहीं मिटतीं|삭제되지 않습니다|不会删除|不會刪除|silinmez|لا يمحو|không xóa/u);
    expect(youtube[6]).toContain('YouTube');
    expect(youtube[7]).toMatch(/独自に収集・保存する機能|does not independently collect|no recoge ni guarda|खुद इकट्ठा या सहेजती नहीं|자체 수집하거나 저장하지 않으며|不会通过嵌入视频自行收集|不會透過嵌入影片自行蒐集|bağımsız olarak toplamaz|لا يجمع|không tự thu thập/u);
    expect(youtube[8]).toMatch(/変更するものではありません|does not change|no modifica|तरीका नहीं बदलता|변경하지 않습니다|不改变|不會改變|değiştirmez|لا يغيّر|không thay đổi/u);
  });
});

test('README documents the website update separately from v2.2.1', () => {
  const readme = readFileSync(join(root, 'README.md'), 'utf8');
  const update = readme.split('## 公開資料Webサイトの改善\n')[1].split('\n## ')[0];
  expect(update).toContain(dates.ja);
  expect(update).toContain('全10言語');
  expect(update).toContain('Limited Use');
  expect(update).toContain('YouTube');
  expect(readme).toContain('## v2.2.1 の変更概要');
});
