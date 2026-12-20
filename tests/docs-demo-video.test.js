const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { runInNewContext } = require('node:vm');

const docs = join(__dirname, '..', 'docs');
const script = readFileSync(join(docs, 'assets/js/demo-video.js'), 'utf8');
const watchUrl = 'https://www.youtube.com/watch?v=s4CxPT-Qi_g';
const failureMessage = '動画を表示できませんでした。下の直接リンクをご利用ください。';
const narrowMessage = '動画を表示する幅が足りません。下の直接リンクをご利用ください。';
const playerLanguages = [
  ['ja', 'ja', 'がぞうみまもりのアプリ紹介動画'],
  ['en', 'en', 'Gazou Mimamori app introduction video'],
  ['es', 'es', 'Vídeo de presentación de Gazou Mimamori'],
  ['hi', 'hi', 'Gazou Mimamori ऐप का परिचय वीडियो'],
  ['ko', 'ko', 'Gazou Mimamori 앱 소개 영상'],
  ['zh-Hans', 'zh-CN', 'Gazou Mimamori 应用介绍视频'],
  ['zh-Hant', 'zh-TW', 'Gazou Mimamori 應用程式介紹影片'],
  ['tr', 'tr', 'Gazou Mimamori uygulama tanıtım videosu'],
  ['ar', 'ar', 'فيديو تعريفي بتطبيق Gazou Mimamori'],
  ['vi', 'vi', 'Video giới thiệu ứng dụng Gazou Mimamori'],
];

function prepare(lang = 'ja', initialWidth = 640) {
  const path = lang === 'ja' ? docs : join(docs, lang);
  const html = readFileSync(join(path, 'manual.html'), 'utf8');
  const manual = new DOMParser().parseFromString(html, 'text/html');
  const section = manual.getElementById('demo-video');
  const contents = manual.getElementById('toc-title');
  document.documentElement.lang = lang;
  document.body.replaceChildren(section, contents);

  const player = section.querySelector('[data-demo-video-player]');
  const show = section.querySelector('[data-demo-video-show]');
  const hide = section.querySelector('[data-demo-video-hide]');
  const status = section.querySelector('[role="status"]');
  const direct = section.querySelector('[data-demo-video-direct]');
  const lifecycle = new EventTarget();
  let resize;
  let width = initialWidth;
  jest.spyOn(player, 'getBoundingClientRect').mockImplementation(() => ({ width }));
  const observe = jest.fn();
  const context = {
    document,
    window: lifecycle,
    URLSearchParams,
    ResizeObserver: class {
      constructor(callback) {
        resize = callback;
        this.observe = observe;
      }
    },
  };

  return {
    section, show, hide, status, player, observe, direct, contents, context,
    start: () => runInNewContext(script, context),
    frame: () => player.querySelector('iframe'),
    setWidth(nextWidth) {
      width = nextWidth;
      if (resize) {
        resize();
      } else {
        lifecycle.dispatchEvent(new Event('resize'));
      }
    },
    checkLink() {
      expect(direct.href).toBe(watchUrl);
      expect(direct.closest('[hidden]')).toBeNull();
    },
  };
}

afterEach(() => {
  jest.restoreAllMocks();
  document.body.replaceChildren();
  document.documentElement.removeAttribute('lang');
});

test('initializes with no iframe and ignores scrolling, hover, focus and resizing', () => {
  const ui = prepare();
  ui.start();
  expect(ui.observe).toHaveBeenCalledWith(ui.player);
  expect(ui.show.hidden).toBe(false);
  expect(ui.hide.hidden).toBe(true);
  expect(ui.frame()).toBeNull();

  ui.context.window.dispatchEvent(new Event('scroll'));
  document.dispatchEvent(new Event('scroll'));
  ui.show.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
  ui.show.dispatchEvent(new MouseEvent('mouseenter'));
  ui.show.focus();
  ui.setWidth(320);
  expect(ui.frame()).toBeNull();
  ui.checkLink();
});

test('requires fresh consent for each player, with no duplicate and correct button focus', () => {
  const ui = prepare();
  ui.start();
  ui.show.click();
  const frame = ui.frame();
  expect(frame).not.toBeNull();
  ui.show.click();
  expect(ui.player.children).toHaveLength(1);
  expect(ui.frame()).toBe(frame);
  expect(ui.show.hidden).toBe(true);
  expect(ui.hide.hidden).toBe(false);
  expect(document.activeElement).toBe(ui.hide);
  ui.checkLink();

  ui.hide.click();
  expect(ui.frame()).toBeNull();
  expect(ui.show.hidden).toBe(false);
  expect(ui.hide.hidden).toBe(true);
  expect(document.activeElement).toBe(ui.show);
  ui.checkLink();

  ui.show.click();
  expect(ui.frame()).not.toBeNull();
  expect(ui.frame()).not.toBe(frame);
  ui.checkLink();
});

test.each(playerLanguages)('configures the %s iframe for privacy, playback and accessibility', (lang, hl, title) => {
  const ui = prepare(lang);
  ui.start();
  ui.show.click();
  const frame = ui.frame();
  const url = new URL(frame.src);
  expect(url.origin).toBe('https://www.youtube-nocookie.com');
  expect(url.pathname).toBe(`/embed/${new URL(ui.direct.href).searchParams.get('v')}`);
  expect(Object.fromEntries(url.searchParams)).toEqual({ autoplay: '0', controls: '1', playsinline: '1', hl });
  expect(frame.title).toBe(title);
  expect(frame.getAttribute('referrerpolicy')).toBe('strict-origin-when-cross-origin');
  expect(frame.hasAttribute('allowfullscreen')).toBe(true);
  expect(frame.getAttribute('allow').split('; ')).toEqual(expect.arrayContaining(['fullscreen', 'picture-in-picture']));
});

test('does not open below 200 px and removes a running player if the region shrinks', () => {
  const ui = prepare('ja', 199);
  ui.start();
  ui.show.click();
  expect(ui.frame()).toBeNull();
  expect(ui.status.textContent).toBe(narrowMessage);
  ui.checkLink();

  ui.setWidth(200);
  expect(ui.status.textContent).toBe('');
  expect(ui.frame()).toBeNull();
  ui.show.click();
  expect(ui.frame()).not.toBeNull();
  ui.setWidth(199.9);
  expect(ui.frame()).toBeNull();
  expect(ui.show.hidden).toBe(false);
  expect(ui.hide.hidden).toBe(true);
  expect(document.activeElement).toBe(ui.show);
  expect(ui.status.textContent).toBe(narrowMessage);
  ui.checkLink();

  ui.setWidth(200);
  expect(ui.frame()).toBeNull();
  expect(ui.status.textContent).toBe('');
});

test('responds to window resize when ResizeObserver is unavailable', () => {
  const ui = prepare();
  delete ui.context.ResizeObserver;
  ui.start();
  ui.show.click();
  expect(ui.frame()).not.toBeNull();
  ui.setWidth(199);
  expect(ui.frame()).toBeNull();
  expect(ui.status.textContent).toBe(narrowMessage);
});

test('recovers from a failure inserting the iframe and allows another attempt', () => {
  const ui = prepare();
  jest.spyOn(ui.player, 'append').mockImplementationOnce(() => {
    throw new Error('Cannot insert iframe');
  });
  ui.start();
  ui.show.click();
  expect(ui.frame()).toBeNull();
  expect(ui.status.textContent).toBe(failureMessage);
  expect(document.activeElement).toBe(ui.show);
  ui.checkLink();

  ui.show.click();
  expect(ui.frame()).not.toBeNull();
  expect(ui.status.textContent).toBe('');
});

test('reports a detectable iframe error, ignoring errors from removed iframes', () => {
  const ui = prepare();
  ui.start();
  ui.show.click();
  const stale = ui.frame();
  ui.hide.click();
  ui.show.click();
  const current = ui.frame();
  stale.dispatchEvent(new Event('error'));
  expect(ui.frame()).toBe(current);
  current.dispatchEvent(new Event('error'));
  expect(ui.frame()).toBeNull();
  expect(ui.status.textContent).toBe(failureMessage);
  expect(document.activeElement).toBe(ui.show);
  ui.checkLink();
});

test('keeps the controls hidden and content usable when initialization fails', () => {
  const ui = prepare();
  ui.observe.mockImplementation(() => {
    throw new Error('Cannot observe player');
  });
  ui.start();
  expect(ui.show.hidden).toBe(true);
  expect(ui.hide.hidden).toBe(true);
  expect(ui.frame()).toBeNull();
  expect(ui.status.textContent).toBe(failureMessage);
  expect(ui.contents.closest('[hidden]')).toBeNull();
  ui.checkLink();
});

test('removes the player on pagehide and resets on a persisted pageshow without restoring consent', () => {
  const ui = prepare();
  ui.start();
  ui.show.click();
  ui.context.window.dispatchEvent(new PageTransitionEvent('pagehide', { persisted: true }));
  expect(ui.frame()).toBeNull();
  expect(ui.show.hidden).toBe(false);
  expect(ui.hide.hidden).toBe(true);

  ui.context.window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  expect(ui.frame()).toBeNull();
  ui.checkLink();

  ui.show.click();
  ui.context.window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: false }));
  expect(ui.frame()).not.toBeNull();
  ui.context.window.dispatchEvent(new PageTransitionEvent('pageshow', { persisted: true }));
  expect(ui.frame()).toBeNull();
  expect(ui.show.hidden).toBe(false);
  expect(ui.status.textContent).toBe('');

  const nextPage = prepare('en');
  nextPage.start();
  expect(nextPage.frame()).toBeNull();
  nextPage.checkLink();
});

test('uses neither browser persistence nor independent requests, before or after consent', () => {
  const ui = prepare();
  const setItem = jest.spyOn(Storage.prototype, 'setItem');
  const fetch = jest.fn();
  const XMLHttpRequest = jest.fn();
  const indexedDB = { open: jest.fn() };
  const navigator = { sendBeacon: jest.fn() };
  const Image = jest.fn();
  const spies = { fetch, XMLHttpRequest, indexedDB, navigator, Image, localStorage, sessionStorage };
  Object.assign(ui.context, spies);
  Object.assign(ui.context.window, spies);
  const cookie = jest.spyOn(Document.prototype, 'cookie', 'set');
  const create = jest.spyOn(document, 'createElement');

  ui.start();
  expect(create).not.toHaveBeenCalled();
  ui.show.click();
  expect(ui.frame()).not.toBeNull();
  ui.hide.click();
  expect(create.mock.calls).toEqual([['iframe']]);
  for (const spy of [setItem, fetch, XMLHttpRequest, indexedDB.open, navigator.sendBeacon, Image, cookie]) {
    expect(spy).not.toHaveBeenCalled();
  }
  ui.checkLink();
});
