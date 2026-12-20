(() => {
  const videoId = 's4CxPT-Qi_g';
  const minimumWidth = 200;
  const translations = {
    ja: {
      title: 'がぞうみまもりのアプリ紹介動画',
      tooNarrow: '動画を表示する幅が足りません。下の直接リンクをご利用ください。',
      failed: '動画を表示できませんでした。下の直接リンクをご利用ください。',
      playerLanguage: 'ja',
    },
    en: {
      title: 'Gazou Mimamori app introduction video',
      tooNarrow: 'There is not enough space to show the video. Use the direct link below.',
      failed: 'The video could not be displayed. Use the direct link below.',
      playerLanguage: 'en',
    },
    es: {
      title: 'Vídeo de presentación de Gazou Mimamori',
      tooNarrow: 'No hay suficiente espacio para mostrar el vídeo. Utiliza el enlace directo de abajo.',
      failed: 'No se pudo mostrar el vídeo. Utiliza el enlace directo de abajo.',
      playerLanguage: 'es',
    },
    hi: {
      title: 'Gazou Mimamori ऐप का परिचय वीडियो',
      tooNarrow: 'वीडियो दिखाने के लिए पर्याप्त जगह नहीं है। नीचे दिया गया सीधा लिंक इस्तेमाल करें।',
      failed: 'वीडियो नहीं दिखाया जा सका। नीचे दिया गया सीधा लिंक इस्तेमाल करें।',
      playerLanguage: 'hi',
    },
    ko: {
      title: 'Gazou Mimamori 앱 소개 영상',
      tooNarrow: '영상을 표시할 공간이 부족합니다. 아래 직접 링크를 이용해 주세요.',
      failed: '영상을 표시할 수 없습니다. 아래 직접 링크를 이용해 주세요.',
      playerLanguage: 'ko',
    },
    'zh-Hans': {
      title: 'Gazou Mimamori 应用介绍视频',
      tooNarrow: '可用宽度不足，无法显示视频。请使用下方的直接链接。',
      failed: '无法显示视频。请使用下方的直接链接。',
      playerLanguage: 'zh-CN',
    },
    'zh-Hant': {
      title: 'Gazou Mimamori 應用程式介紹影片',
      tooNarrow: '可用寬度不足，無法顯示影片。請使用下方的直接連結。',
      failed: '無法顯示影片。請使用下方的直接連結。',
      playerLanguage: 'zh-TW',
    },
    tr: {
      title: 'Gazou Mimamori uygulama tanıtım videosu',
      tooNarrow: 'Videoyu göstermek için yeterli alan yok. Aşağıdaki doğrudan bağlantıyı kullanın.',
      failed: 'Video gösterilemedi. Aşağıdaki doğrudan bağlantıyı kullanın.',
      playerLanguage: 'tr',
    },
    ar: {
      title: 'فيديو تعريفي بتطبيق Gazou Mimamori',
      tooNarrow: 'المساحة غير كافية لعرض الفيديو. يُرجى استخدام الرابط المباشر أدناه.',
      failed: 'تعذّر عرض الفيديو. يُرجى استخدام الرابط المباشر أدناه.',
      playerLanguage: 'ar',
    },
    vi: {
      title: 'Video giới thiệu ứng dụng Gazou Mimamori',
      tooNarrow: 'Không đủ chiều rộng để hiển thị video. Vui lòng dùng liên kết trực tiếp bên dưới.',
      failed: 'Không thể hiển thị video. Vui lòng dùng liên kết trực tiếp bên dưới.',
      playerLanguage: 'vi',
    },
  };

  const section = document.getElementById('demo-video');
  if (!section) return;

  const show = section.querySelector('[data-demo-video-show]');
  const hide = section.querySelector('[data-demo-video-hide]');
  const player = section.querySelector('[data-demo-video-player]');
  const status = section.querySelector('[role="status"]');
  const copy = translations[document.documentElement.lang];

  // Keep the static explanation and direct link usable if setup cannot finish.
  if (!show || !hide || !player || !status || !copy) return;

  let frame;

  function reset(message = '', restoreFocus = false) {
    frame?.remove();
    frame = undefined;
    hide.hidden = true;
    show.hidden = false;
    status.textContent = message;
    if (restoreFocus) show.focus();
  }

  function isTooNarrow() {
    return player.getBoundingClientRect().width < minimumWidth;
  }

  function checkWidth() {
    if (isTooNarrow()) {
      if (frame) {
        const playerHadFocus = [frame, hide].includes(document.activeElement);
        reset(copy.tooNarrow, playerHadFocus);
      } else {
        status.textContent = copy.tooNarrow;
      }
    } else if (status.textContent === copy.tooNarrow) {
      status.textContent = '';
    }
  }

  try {
    if (typeof ResizeObserver === 'function') {
      const observer = new ResizeObserver(checkWidth);
      observer.observe(player);
    } else {
      window.addEventListener('resize', checkWidth);
    }
    checkWidth();
  } catch {
    status.textContent = copy.failed;
    return;
  }

  show.addEventListener('click', () => {
    if (frame) return;

    if (isTooNarrow()) {
      status.textContent = copy.tooNarrow;
      return;
    }

    try {
      const iframe = document.createElement('iframe');
      const params = new URLSearchParams({
        autoplay: '0',
        controls: '1',
        playsinline: '1',
        hl: copy.playerLanguage,
      });
      iframe.title = copy.title;
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute('allow', 'fullscreen; picture-in-picture');
      iframe.addEventListener('error', () => {
        if (frame === iframe) {
          reset(copy.failed, [iframe, hide].includes(document.activeElement));
        }
      });
      iframe.src = `https://www.youtube-nocookie.com/embed/${videoId}?${params}`;
      frame = iframe;
      player.append(iframe);
      status.textContent = '';
      show.hidden = true;
      hide.hidden = false;
      hide.focus();
    } catch {
      reset(copy.failed, true);
    }
  });

  hide.addEventListener('click', () => reset('', true));
  window.addEventListener('pagehide', () => reset());
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) {
      reset('', hide === document.activeElement || frame === document.activeElement);
      checkWidth();
    }
  });
  show.hidden = false;
})();
