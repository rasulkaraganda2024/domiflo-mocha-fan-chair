/**
 * ЕДИНЫЕ НАСТРОЙКИ САЙТА DOMIFLO «Мокко Веер»
 * Чтобы вписать цену, точные размеры в см или прямую ссылку на карточку Kaspi.kz,
 * достаточно поменять значения здесь — они автоматически обновятся по всей странице.
 */
const SITE_CONFIG = {
  brand: 'DOMIFLO',
  modelName: 'Обеденный стул «Мокко Веер»',
  whatsappPhone: '77010271177',
  whatsappDisplay: '+7 701 027-11-77',
  kaspiUrl: 'https://kaspi.kz/shop/search/?text=DOMIFLO',
  priceLabel: 'По запросу',
  dimensionsLabel: 'По запросу — отправим точные замеры в см и живое видео со склада'
};

const ERGO_POINTS = [
  {
    tag: 'Узел 01 из 05',
    title: 'Веерная спинка и поддержка поясницы',
    text: 'Высокая плавно изогнутая спинка с 5 веерными прострочками повторяет анатомию спины и мягко разгружает поясницу во время долгих ужинов.'
  },
  {
    tag: 'Узел 02 из 05',
    title: 'Аккуратный кант по всему контуру',
    text: 'Плотный тканевый кант очерчивает чистый итальянский силуэт, укрепляет кромки обивки и помогает спинке годами держать форму.'
  },
  {
    tag: 'Узел 03 из 05',
    title: 'Скруглённый мягкий край сиденья',
    text: 'Передняя кромка выполнена с мягким анатомическим скруглением — она не пережимает ноги под коленями при долгой посадке.'
  },
  {
    tag: 'Узел 04 из 05',
    title: 'Конусные стальные опоры какао',
    text: 'Четыре металлические ножки с матовым покрытием оттенка какао идеально попадают в тон меланжа мокко и дают устойчивость без визуальной тяжести.'
  },
  {
    tag: 'Узел 05 из 05',
    title: 'Защитные подпятники на ножках',
    text: 'Аккуратные чёрные накладки берегут паркет, ламинат, винил и керамогранит от царапин и снижают шум при передвижении стула.'
  }
];

const VIEW_360 = {
  front: {
    src: './assets/images/orig_front_studio.jpg',
    alt: 'Студийный фронтальный ракурс стула DOMIFLO Мокко Веер',
    desc: 'Реальное фото 3/4 спереди: чёткая веерная стёжка в 5 лучей, меланж мокко-тауп и конусные опоры какао.'
  },
  rear: {
    src: './assets/images/orig_rear_360.jpg',
    alt: 'Вид в профиль 90° на эргономичный силуэт стула DOMIFLO Мокко Веер',
    desc: 'Реальное фото в профиль 90°: анатомический наклон спинки, мягкая подушка сиденья и выверенная геометрия опор.'
  }
};

const GALLERY_ITEMS = [
  {
    src: './assets/images/flow_06_dining_group.jpg',
    caption: 'Обеденная группа на 6 персон — стулья без подлокотников свободно задвигаются под стол'
  },
  {
    src: './assets/images/flow_08_flatlay_top.jpg',
    caption: 'Вид сверху (комплект 6 шт.) — чистая геометрия и тёплый тон мокко-тауп'
  },
  {
    src: './assets/images/flow_09_niche_lifestyle.jpg',
    caption: 'Силуэт в тёплой архитектурной нише — палитра Quiet Luxury и мягкий свет'
  },
  {
    src: './assets/images/flow_01_cover.jpg',
    caption: 'Студийный соло-ракурс — фактурный шенилл-меланж мокко и веерная стёжка'
  },
  {
    src: './assets/images/flow_07_cushion_comfort.jpg',
    caption: 'Комфорт посадки крупным планом — объёмная стёжка и аккуратный кант'
  }
];

function buildWhatsAppUrl(message) {
  return `https://wa.me/${SITE_CONFIG.whatsappPhone}?text=${encodeURIComponent(message)}`;
}

function showToast(text) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = text;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2400);
}

document.addEventListener('DOMContentLoaded', () => {
  // 1. Apply SITE_CONFIG to all placeholders & links
  document.querySelectorAll('[data-config-price]').forEach((el) => {
    el.textContent = SITE_CONFIG.priceLabel;
  });
  document.querySelectorAll('[data-config-dims]').forEach((el) => {
    el.textContent = SITE_CONFIG.dimensionsLabel;
  });
  document.querySelectorAll('[data-config-wa-display]').forEach((el) => {
    el.textContent = SITE_CONFIG.whatsappDisplay;
  });
  document.querySelectorAll('[data-kaspi-link]').forEach((el) => {
    el.setAttribute('href', SITE_CONFIG.kaspiUrl);
  });
  document.querySelectorAll('[data-wa-link]').forEach((el) => {
    const ctx = el.getAttribute('data-wa-context') || 'Запрос по стулу';
    const msg = `Здравствуйте! Интересует ${SITE_CONFIG.modelName} (${SITE_CONFIG.brand}). ${ctx}.`;
    el.setAttribute('href', buildWhatsAppUrl(msg));
  });

  const yearEl = document.getElementById('yearNow');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // 2. Mobile drawer menu
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const toggleDrawer = (forceOpen) => {
    if (!burgerBtn || !mobileDrawer) return;
    const next = typeof forceOpen === 'boolean' ? forceOpen : !mobileDrawer.classList.contains('is-open');
    mobileDrawer.classList.toggle('is-open', next);
    mobileDrawer.setAttribute('aria-hidden', String(!next));
    burgerBtn.setAttribute('aria-expanded', String(next));
  };
  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => toggleDrawer());
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => toggleDrawer(false));
    });
  }

  // 3. Real Studio Angle Switcher
  const view360Img = document.getElementById('view360Img');
  const view360Desc = document.getElementById('view360Desc');
  document.querySelectorAll('[data-view360]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-view360');
      const data = VIEW_360[key];
      if (!data || !view360Img || !view360Desc) return;
      document.querySelectorAll('[data-view360]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      view360Img.src = data.src;
      view360Img.alt = data.alt;
      view360Desc.textContent = data.desc;
    });
  });

  // 4. Interactive Ergonomics Hotspots
  const ergoTag = document.getElementById('ergoTag');
  const ergoTitle = document.getElementById('ergoTitle');
  const ergoText = document.getElementById('ergoText');
  const selectErgo = (idx) => {
    const item = ERGO_POINTS[idx];
    if (!item || !ergoTag || !ergoTitle || !ergoText) return;
    document.querySelectorAll('[data-ergo]').forEach((el) => {
      el.classList.toggle('is-active', Number(el.getAttribute('data-ergo')) === idx);
    });
    ergoTag.textContent = item.tag;
    ergoTitle.textContent = item.title;
    ergoText.textContent = item.text;
  };
  document.querySelectorAll('[data-ergo]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = Number(el.getAttribute('data-ergo'));
      if (!Number.isNaN(idx)) selectErgo(idx);
    });
  });

  // 5. Kit Configurator
  const kitState = {
    qty: '4 шт.',
    city: 'Астана',
    pay: 'Рассрочка Kaspi 0-0-12 / Kaspi Red'
  };
  const kitSummaryTitle = document.getElementById('kitSummaryTitle');
  const kitSummaryPay = document.getElementById('kitSummaryPay');
  const kitPreviewMsg = document.getElementById('kitPreviewMsg');
  const kitWaBtn = document.getElementById('kitWaBtn');
  const copyKitBtn = document.getElementById('copyKitBtn');

  const getKitMessage = () =>
    `Здравствуйте! Хочу заказать ${SITE_CONFIG.modelName} (${SITE_CONFIG.brand}).\n` +
    `• Количество: ${kitState.qty}\n` +
    `• Город: ${kitState.city}\n` +
    `• Оплата: ${kitState.pay}\n` +
    `Подскажите актуальную цену, точные габариты в см и пришлите живое фото со склада.`;

  const renderKit = () => {
    const msg = getKitMessage();
    if (kitSummaryTitle) kitSummaryTitle.textContent = `Комплект ${kitState.qty} · ${kitState.city}`;
    if (kitSummaryPay) kitSummaryPay.textContent = kitState.pay;
    if (kitPreviewMsg) kitPreviewMsg.textContent = msg;
    if (kitWaBtn) kitWaBtn.setAttribute('href', buildWhatsAppUrl(msg));
  };

  const bindPillGroup = (containerId, attr, stateKey) => {
    const box = document.getElementById(containerId);
    if (!box) return;
    box.querySelectorAll('.pill-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        const val = btn.getAttribute(attr);
        if (!val) return;
        box.querySelectorAll('.pill-choice').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        kitState[stateKey] = val;
        renderKit();
      });
    });
  };
  bindPillGroup('qtyGroup', 'data-qty', 'qty');
  bindPillGroup('cityGroup', 'data-city', 'city');
  bindPillGroup('payGroup', 'data-pay', 'pay');
  renderKit();

  if (copyKitBtn) {
    copyKitBtn.addEventListener('click', async () => {
      const msg = getKitMessage();
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(msg);
          showToast('Текст заявки скопирован');
        } else {
          showToast('Нажмите «Запросить в WhatsApp» для отправки');
        }
      } catch {
        showToast('Нажмите «Запросить в WhatsApp» для отправки');
      }
    });
  }

  // 6. Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbCaption = document.getElementById('lbCaption');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');
  let currentLbIndex = 0;

  const openLightbox = (index) => {
    if (!lightbox || !lbImg || !lbCaption) return;
    currentLbIndex = (index + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentLbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.caption;
    lbCaption.textContent = item.caption;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  document.querySelectorAll('[data-lightbox-index]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-lightbox-index'));
      if (!Number.isNaN(idx)) openLightbox(idx);
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => openLightbox(currentLbIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => openLightbox(currentLbIndex + 1));
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') openLightbox(currentLbIndex - 1);
    if (e.key === 'ArrowRight') openLightbox(currentLbIndex + 1);
  });

  // 7. FAQ Accordion
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // 8. Soft scroll reveal (always reveals on entry or scroll pass)
  if ('IntersectionObserver' in window) {
    const revealEls = Array.from(document.querySelectorAll('.js-reveal'));
    const reveal = (el) => {
      el.classList.remove('is-pending');
      el.classList.add('is-visible');
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: '120px 0px 120px 0px' }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight * 0.95) {
        el.classList.add('is-pending');
        obs.observe(el);
      } else {
        reveal(el);
      }
    });
    const sweepReveal = () => {
      revealEls.forEach((el) => {
        if (!el.classList.contains('is-pending')) return;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
          reveal(el);
          obs.unobserve(el);
        }
      });
    };
    window.addEventListener('scroll', sweepReveal, { passive: true });
    window.addEventListener('hashchange', () => setTimeout(sweepReveal, 80));
  }
});
