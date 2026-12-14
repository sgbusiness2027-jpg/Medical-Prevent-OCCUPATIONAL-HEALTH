// Медикъл Превент — клиентска логика, интерактивност, бисквитки и аналитика
'use strict';

/**
 * 0. Централизирана конфигурация за контакт и аналитика
 */
var CONFIG = {
  brandName: 'Медикъл Превент',
  legalEntity: '„Медикъл Превент“ ЕООД',
  phoneDisplay: '0884 299 480',
  phoneTel: '+359884299480',
  // ВРЕМЕННО ЗА ТЕСТ — върнете на 'stm.medprevent@gmail.com' преди предаване на сайта
  email: 'stefanovstefan562@gmail.com',
  city: 'гр. Русе',
  address: 'гр. Русе, ул. „Капитан лейтенант Евстатий Винаров“ № 10, Бизнес център „Дунав 10“, ет. 3, офиси № 113 и 114',
  addressShort: 'гр. Русе, ул. „Кап. лейт. Евстатий Винаров“ № 10, ет. 3',
  workingHours: 'Понеделник – Петък: 08:00 – 17:00 ч.',
  thankYouUrl: 'blagodarnost.html',
  // Ключ от web3forms.com — формите изпращат писмата на имейла, за който е издаден ключът.
  // Ключът не е тайна (по замисъл стои в кода на сайта). Виж za-klienta/ИНСТРУКЦИИ.md.
  // ВРЕМЕННО ЗА ТЕСТ — ключ за stefanovstefan562@gmail.com; при предаване сменете с ключа за stm.medprevent@gmail.com
  web3formsKey: '7a176936-3d80-4008-8a20-e06f6b1c19b0',
  // Адрес на Google Apps Script, който записва отзивите в Google Таблица (виж za-klienta/ИНСТРУКЦИИ.md).
  // Докато е празно, отзивите се изпращат само по имейл.
  feedbackSheetUrl: '',
  // Google Analytics 4 Measurement ID — заменете с реалния GA4 код при пускане (напр. G-ABC123XYZ)
  gaMeasurementId: 'G-XXXXXXXXXX'
};

var CONTACT_EMAIL = CONFIG.email;

document.addEventListener('DOMContentLoaded', function () {
  initNavigation();
  initActiveLinks();
  initContactForm();
  initFeedbackForm();
  initCollapsibleLists();
  initScrollEffects();
  initHeroVideo();
  initStickyMobileCTA();
  initCookieConsent();
  initAnalyticsTracking();
});

/**
 * 1. Мобилна навигация и меню
 */
function initNavigation() {
  const toggle = document.querySelector('.nav-toggle');
  const mainNav = document.querySelector('.main-nav');
  const body = document.body;
  const dropdownParent = document.querySelector('.has-dropdown');
  const dropdownToggleLink = dropdownParent ? dropdownParent.querySelector('.nav-link') : null;

  if (!toggle) return;

  function openMenu() {
    body.classList.add('nav-open');
    toggle.classList.add('is-active');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Затвори меню');
  }

  function closeMenu() {
    body.classList.remove('nav-open');
    toggle.classList.remove('is-active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Отвори меню');
    if (dropdownParent) {
      dropdownParent.classList.remove('dropdown-expanded');
      if (dropdownToggleLink) {
        dropdownToggleLink.setAttribute('aria-expanded', 'false');
      }
    }
  }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    if (body.classList.contains('nav-open')) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  if (dropdownToggleLink && dropdownParent) {
    dropdownToggleLink.addEventListener('click', function (e) {
      if (window.innerWidth <= 900) {
        e.preventDefault();
        e.stopPropagation();
        dropdownParent.classList.toggle('dropdown-expanded');
        const isExpanded = dropdownParent.classList.contains('dropdown-expanded');
        dropdownToggleLink.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
      } else {
        setTimeout(function () {
          dropdownToggleLink.blur();
        }, 100);
      }
    });

    dropdownParent.addEventListener('mouseleave', function () {
      dropdownToggleLink.blur();
      const activeEl = document.activeElement;
      if (activeEl && dropdownParent.contains(activeEl)) {
        activeEl.blur();
      }
    });
  }

  document.querySelectorAll('.main-nav a').forEach(function (link) {
    link.addEventListener('click', function () {
      if (window.innerWidth <= 900 && link === dropdownToggleLink) {
        return;
      }
      closeMenu();
    });
  });

  document.addEventListener('click', function (e) {
    if (body.classList.contains('nav-open')) {
      if (!mainNav.contains(e.target) && !toggle.contains(e.target)) {
        closeMenu();
      }
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      closeMenu();
      toggle.focus();
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && body.classList.contains('nav-open')) {
      closeMenu();
    }
  });
}

/**
 * 2. Интелигентно маркиране на активната страница в навигацията
 */
function initActiveLinks() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.main-nav a.nav-link');
  const dropdownLinks = document.querySelectorAll('.dropdown a');

  navLinks.forEach(function (link) {
    link.classList.remove('active');
    link.removeAttribute('aria-current');
  });
  dropdownLinks.forEach(function (link) {
    link.classList.remove('active');
  });

  const isServicePage = currentPath.startsWith('usluga-');
  const isBlogPage = currentPath.startsWith('blog');
  const isPrivacyPage = currentPath.indexOf('politika') !== -1 || currentPath.indexOf('obshti-usloviya') !== -1;

  navLinks.forEach(function (link) {
    const href = link.getAttribute('href') || '';
    const cleanHref = href.split('#')[0].split('/').pop();

    if (isServicePage && (href.includes('uslugi') || href === '#')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else if (isBlogPage && cleanHref.startsWith('blog')) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    } else if (!isPrivacyPage && cleanHref === currentPath) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  dropdownLinks.forEach(function (link) {
    const href = link.getAttribute('href') || '';
    if (href === currentPath) {
      link.classList.add('active');
    }
  });
}

/**
 * 3. Контактна форма — валидация с Inline Error States и Loading State
 */
function initContactForm() {
  const form = document.querySelector('#contact-form');
  if (!form) return;

  form.setAttribute('novalidate', '');

  const nameInput = form.querySelector('#name');
  const phoneInput = form.querySelector('#phone');
  const emailInput = form.querySelector('#email');
  const companyInput = form.querySelector('#company');
  const serviceInput = form.querySelector('#service');
  const messageInput = form.querySelector('#message');
  const consentInput = form.querySelector('#consent');
  const submitBtn = form.querySelector('button[type="submit"]');

  // Динамично изчистване на грешки при въвеждане (Live Feedback)
  [nameInput, phoneInput, emailInput, companyInput, messageInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      clearFieldError(input);
    });
    input.addEventListener('blur', function () {
      validateSingleField(input);
    });
  });

  if (consentInput) {
    consentInput.addEventListener('change', function () {
      clearFieldError(consentInput);
    });
  }

  function validateSingleField(input) {
    if (!input) return true;
    if (input === nameInput && input.value.trim().length > 0 && input.value.trim().length < 2) {
      setFieldError(nameInput, 'Моля, въведете поне 2 символа за Вашето име.');
      return false;
    }
    if (input === phoneInput && input.value.trim().length > 0 && !isValidPhone(input.value)) {
      setFieldError(phoneInput, 'Моля, въведете валиден телефонен номер (напр. 0888 123 456).');
      return false;
    }
    if (input === emailInput && input.value.trim().length > 0 && !isValidEmail(input.value)) {
      setFieldError(emailInput, 'Моля, въведете валиден имейл адрес (напр. ime@domain.bg).');
      return false;
    }
    return true;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Изчистване на съществуващите съобщения за грешки
    clearAllFieldErrors(form);

    let hasErrors = false;
    let firstInvalidInput = null;

    // 1. Валидация на име
    if (!nameInput || nameInput.value.trim().length < 2) {
      setFieldError(nameInput, 'Моля, въведете Вашето име (минимум 2 символа).');
      hasErrors = true;
      if (!firstInvalidInput) firstInvalidInput = nameInput;
    }

    // 2. Валидация на телефон
    if (!phoneInput || !isValidPhone(phoneInput.value)) {
      setFieldError(phoneInput, 'Моля, въведете коректен телефонен номер (напр. 0888 123 456).');
      hasErrors = true;
      if (!firstInvalidInput) firstInvalidInput = phoneInput;
    }

    // 3. Валидация на имейл
    if (!emailInput || !isValidEmail(emailInput.value)) {
      setFieldError(emailInput, 'Моля, въведете валиден имейл адрес (напр. info@firma.bg).');
      hasErrors = true;
      if (!firstInvalidInput) firstInvalidInput = emailInput;
    }

    // 4. Валидация на съгласие
    if (consentInput && !consentInput.checked) {
      setFieldError(consentInput, 'Необходимо е да потвърдите съгласието за обработка на лични данни.');
      hasErrors = true;
      if (!firstInvalidInput) firstInvalidInput = consentInput;
    }

    if (hasErrors) {
      showFormAlert(form, 'Моля, коригирайте маркираните полета по-горе, за да изпратите запитването.', 'error');
      if (firstInvalidInput) {
        firstInvalidInput.focus();
        firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const payload = {
      name: nameInput.value.trim(),
      phone: phoneInput.value.trim(),
      email: emailInput.value.trim(),
      company: companyInput ? companyInput.value.trim() : '',
      service: serviceInput ? serviceInput.value : '',
      message: messageInput ? messageInput.value.trim() : '',
      _subject: 'Ново запитване от сайта ' + CONFIG.brandName + ' (' + nameInput.value.trim() + ')'
    };

    // ==========================================
    // LOADING STATE: спинър, деактивиране на форма
    // ==========================================
    setFormLoadingState(form, submitBtn, true);

    sendInquiry(payload)
      .then(function (result) {
        setFormLoadingState(form, submitBtn, false);

        // Track conversion in Analytics
        trackAnalyticsEvent('generate_lead', 'contact_form', payload.service || 'Общо запитване');

        if (result === 'sent') {
          // Пренасочване към Thank-You страницата
          window.location.href = CONFIG.thankYouUrl;
          return;
        }

        openMailtoFallback(payload);
        showFormAlert(
          form,
          'Отворихме вашия имейл клиент към ' + CONTACT_EMAIL + '. Ако това не се случи, обадете се на ' + CONFIG.phoneDisplay + ' или пишете директно на този адрес.',
          'success'
        );
      })
      .catch(function () {
        setFormLoadingState(form, submitBtn, false);
        openMailtoFallback(payload);
        showFormAlert(
          form,
          'Не успяхме да изпратим през сървъра. Отворихме Вашия имейл клиент към ' + CONTACT_EMAIL + '. Може да ни се обадите директно на ' + CONFIG.phoneDisplay + '.',
          'error'
        );
      });
  });
}

/**
 * Обратна връзка — оценка със звезди, валидация и изпращане към имейла на службата
 */
function initFeedbackForm() {
  const form = document.querySelector('#feedback-form');
  if (!form) return;

  form.setAttribute('novalidate', '');

  const ratingInputs = form.querySelectorAll('input[name="rating"]');
  const ratingCaption = form.querySelector('.rating-caption');
  const serviceInput = form.querySelector('#fb-service');
  const likedInput = form.querySelector('#fb-liked');
  const improveInput = form.querySelector('#fb-improve');
  const nameInput = form.querySelector('#fb-name');
  const companyInput = form.querySelector('#fb-company');
  const emailInput = form.querySelector('#fb-email');
  const publishInput = form.querySelector('#fb-publish');
  const consentInput = form.querySelector('#fb-consent');
  const submitBtn = form.querySelector('button[type="submit"]');

  function selectedRating() {
    const checked = form.querySelector('input[name="rating"]:checked');
    return checked ? checked : null;
  }

  ratingInputs.forEach(function (input) {
    input.addEventListener('change', function () {
      clearFieldError(ratingInputs[0]);
      if (ratingCaption) {
        ratingCaption.textContent = input.value + ' от 5 — ' + input.getAttribute('data-label');
        ratingCaption.classList.add('has-value');
      }
    });
  });

  [likedInput, emailInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener('input', function () {
      clearFieldError(input);
    });
  });

  if (consentInput) {
    consentInput.addEventListener('change', function () {
      clearFieldError(consentInput);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearAllFieldErrors(form);

    let firstInvalidInput = null;
    function fail(input, message) {
      setFieldError(input, message);
      if (!firstInvalidInput) firstInvalidInput = input;
    }

    const rating = selectedRating();
    if (!rating) {
      fail(ratingInputs[0], 'Моля, изберете оценка от 1 до 5 звезди.');
    }
    if (!likedInput || likedInput.value.trim().length < 10) {
      fail(likedInput, 'Моля, напишете отзива си (поне няколко думи).');
    }
    if (emailInput && emailInput.value.trim().length > 0 && !isValidEmail(emailInput.value)) {
      fail(emailInput, 'Моля, въведете валиден имейл адрес или оставете полето празно.');
    }
    if (consentInput && !consentInput.checked) {
      fail(consentInput, 'Необходимо е да потвърдите съгласието за обработка на данните.');
    }

    if (firstInvalidInput) {
      showFormAlert(form, 'Моля, коригирайте маркираните полета по-горе, за да изпратите отзива.', 'error');
      firstInvalidInput.focus();
      firstInvalidInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const stars = Number(rating.value);
    const payload = {
      'Оценка': stars + ' от 5 (' + rating.getAttribute('data-label') + ')',
      'Услуга': serviceInput ? serviceInput.value : '',
      'Отзив': likedInput.value.trim(),
      'Какво да подобрим': improveInput && improveInput.value.trim() ? improveInput.value.trim() : '—',
      'Име': nameInput && nameInput.value.trim() ? nameInput.value.trim() : '—',
      'Фирма': companyInput && companyInput.value.trim() ? companyInput.value.trim() : '—',
      'Имейл за отговор': emailInput && emailInput.value.trim() ? emailInput.value.trim() : '—',
      'Съгласие за публикуване на сайта': publishInput && publishInput.checked ? 'ДА' : 'НЕ',
      _subject: 'Нов отзив от сайта — ' + stars + '/5 звезди'
    };
    if (emailInput && emailInput.value.trim()) {
      payload._replyto = emailInput.value.trim();
    }

    setFormLoadingState(form, submitBtn, true);

    saveFeedbackToSheet({
      rating: stars,
      ratingLabel: rating.getAttribute('data-label') || '',
      service: payload['Услуга'],
      liked: payload['Отзив'],
      improve: payload['Какво да подобрим'],
      name: payload['Име'],
      company: payload['Фирма'],
      email: payload['Имейл за отговор'],
      publish: payload['Съгласие за публикуване на сайта']
    });

    sendInquiry(payload)
      .then(function () {
        trackAnalyticsEvent('feedback_submitted', 'feedback_form', String(stars));
        form.innerHTML =
          '<div class="feedback-thanks" role="status">' +
          '<div class="feedback-thanks-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg></div>' +
          '<h2>Благодарим Ви за отзива!</h2>' +
          '<p>Вашето мнение достигна до нас. Ценим времето, което отделихте, и ще го използваме, за да подобряваме работата си.</p>' +
          '</div>';
        form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      })
      .catch(function () {
        setFormLoadingState(form, submitBtn, false);
        const body = Object.keys(payload)
          .filter(function (k) { return k.charAt(0) !== '_'; })
          .map(function (k) { return k + ': ' + payload[k]; })
          .join('\n');
        window.location.href = 'mailto:' + CONTACT_EMAIL +
          '?subject=' + encodeURIComponent(payload._subject) +
          '&body=' + encodeURIComponent(body);
        showFormAlert(
          form,
          'Не успяхме да изпратим отзива през сайта. Отворихме Вашия имейл клиент към ' + CONTACT_EMAIL + ' — можете да го изпратите оттам.',
          'error'
        );
      });
  });
}

/**
 * Дълги списъци в страниците за услугите — на телефон се показват първите 6 точки
 * и бутон „Покажи всички“. На компютър бутонът е скрит и списъкът е цял.
 */
function initCollapsibleLists() {
  const VISIBLE = 6;
  document.querySelectorAll('.service-items-list').forEach(function (list) {
    const total = list.children.length;
    if (total <= VISIBLE + 2) return;

    list.classList.add('is-collapsible', 'is-collapsed');
    if (!list.id) list.id = 'list-' + Math.random().toString(36).slice(2, 8);

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'list-toggle';
    btn.setAttribute('aria-controls', list.id);
    btn.setAttribute('aria-expanded', 'false');
    const closedText = 'Покажи всички ' + total + ' точки';
    btn.textContent = closedText;

    btn.addEventListener('click', function () {
      const collapsed = list.classList.toggle('is-collapsed');
      btn.setAttribute('aria-expanded', String(!collapsed));
      btn.textContent = collapsed ? closedText : 'Скрий';
      if (collapsed) list.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    list.insertAdjacentElement('afterend', btn);
  });
}

function setFieldError(input, message) {
  if (!input) return;
  const field = input.closest('.field');
  if (!field) return;

  field.classList.add('is-invalid');
  input.setAttribute('aria-invalid', 'true');

  let errorEl = field.querySelector('.field-error-msg');
  if (!errorEl) {
    errorEl = document.createElement('div');
    errorEl.className = 'field-error-msg';
    errorEl.id = 'err-' + (input.id || Math.random().toString(36).substr(2, 6));
    errorEl.setAttribute('role', 'alert');
    field.appendChild(errorEl);
  }

  input.setAttribute('aria-describedby', errorEl.id);
  errorEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg><span>' + escapeHtml(message) + '</span>';
}

function clearFieldError(input) {
  if (!input) return;
  const field = input.closest('.field');
  if (!field) return;

  field.classList.remove('is-invalid');
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');

  const errorEl = field.querySelector('.field-error-msg');
  if (errorEl) {
    errorEl.remove();
  }
}

function clearAllFieldErrors(form) {
  if (!form) return;
  form.querySelectorAll('.field').forEach(function (field) {
    field.classList.remove('is-invalid');
    const input = field.querySelector('input, textarea, select');
    if (input) {
      input.removeAttribute('aria-invalid');
      input.removeAttribute('aria-describedby');
    }
    const errorEl = field.querySelector('.field-error-msg');
    if (errorEl) errorEl.remove();
  });
  const alertBox = form.querySelector('.form-alert');
  if (alertBox) alertBox.remove();
}

function setFormLoadingState(form, submitBtn, isLoading) {
  if (!form) return;

  if (isLoading) {
    form.setAttribute('aria-busy', 'true');
    form.querySelectorAll('input, textarea, select').forEach(function (el) {
      el.disabled = true;
    });

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.classList.add('is-loading');
      submitBtn.setAttribute('data-original-text', submitBtn.innerHTML);
      submitBtn.innerHTML = '<span class="btn-spinner" aria-hidden="true"></span> Изпращане на данните...';
    }
  } else {
    form.removeAttribute('aria-busy');
    form.querySelectorAll('input, textarea, select').forEach(function (el) {
      el.disabled = false;
    });

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.classList.remove('is-loading');
      const original = submitBtn.getAttribute('data-original-text');
      if (original) {
        submitBtn.innerHTML = original;
      } else {
        submitBtn.textContent = 'Изпрати запитване';
      }
    }
  }
}

function isValidPhone(value) {
  if (!value) return false;
  const digits = String(value).replace(/[\s\-\/\.()]/g, '');
  return /^(\+359|0)[1-9]\d{7,8}$/.test(digits);
}

function isValidEmail(value) {
  if (!value) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(value).trim());
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Записва отзива като нов ред в Google Таблица (чрез Google Apps Script).
 * Работи паралелно с имейла: ако таблицата не е настроена или не отговори,
 * отзивът пак пристига по имейл и посетителят не вижда грешка.
 */
function saveFeedbackToSheet(data) {
  if (!CONFIG.feedbackSheetUrl) return;
  try {
    fetch(CONFIG.feedbackSheetUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(data)
    }).catch(function () { /* имейлът остава резервен канал */ });
  } catch (e) { /* без грешка за посетителя */ }
}

// Етикети на полетата от формата за контакт, както да се виждат в имейла
var INQUIRY_LABELS = {
  name: 'Име',
  phone: 'Телефон',
  email: 'Имейл',
  company: 'Фирма',
  service: 'Услуга',
  message: 'Съобщение'
};

/**
 * Изпраща формата по имейл чрез Web3Forms (api.web3forms.com).
 * Писмото отива на имейла, за който е издаден ключът CONFIG.web3formsKey.
 * Ако сървърът не отговори до 20 секунди, се показва резервният вариант (mailto).
 */
function sendInquiry(payload) {
  if (!CONFIG.web3formsKey) {
    if (window.console) console.warn('Web3Forms: липсва ключ (CONFIG.web3formsKey).');
    return Promise.reject(new Error('no-key'));
  }

  var body = {
    access_key: CONFIG.web3formsKey,
    subject: payload._subject || ('Съобщение от сайта ' + CONFIG.brandName),
    from_name: 'Сайт ' + CONFIG.brandName,
    botcheck: false
  };
  var replyTo = payload._replyto || payload.email;
  if (replyTo) body.replyto = replyTo;

  Object.keys(payload).forEach(function (key) {
    if (key.charAt(0) === '_') return;
    body[INQUIRY_LABELS[key] || key] = payload[key];
  });

  var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  var timer = controller ? setTimeout(function () { controller.abort(); }, 20000) : null;

  return fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    },
    body: JSON.stringify(body),
    signal: controller ? controller.signal : undefined
  }).then(function (response) {
    return response.json().catch(function () { return {}; });
  }).then(function (data) {
    if (timer) clearTimeout(timer);
    if (data && data.success === true) {
      return 'sent';
    }
    if (window.console && data && data.message) console.warn('Web3Forms:', data.message);
    throw new Error('rejected');
  }, function (err) {
    if (timer) clearTimeout(timer);
    throw err;
  });
}

function openMailtoFallback(payload) {
  const lines = [
    'Име: ' + payload.name,
    'Телефон: ' + payload.phone,
    'Имейл: ' + payload.email,
    payload.company ? 'Фирма: ' + payload.company : '',
    payload.service ? 'Услуга: ' + payload.service : '',
    '',
    payload.message || ''
  ].filter(function (line, i, arr) {
    return line !== '' || (i > 0 && arr[i - 1] !== '');
  });

  const href = 'mailto:' + CONTACT_EMAIL +
    '?subject=' + encodeURIComponent(payload._subject) +
    '&body=' + encodeURIComponent(lines.join('\n'));

  window.location.href = href;
}

function showFormAlert(form, message, type) {
  if (!form) return;
  let alertBox = form.querySelector('.form-alert');
  if (!alertBox) {
    alertBox = document.createElement('div');
    alertBox.className = 'form-alert';
    alertBox.setAttribute('role', 'alert');
    alertBox.setAttribute('aria-live', 'polite');
    const submitBtn = form.querySelector('button[type="submit"]');
    const submitField = submitBtn ? submitBtn.closest('.field') : form.lastElementChild;
    form.insertBefore(alertBox, submitField);
  }

  alertBox.className = 'form-alert form-alert-' + type;
  const icon = type === 'success' ? '✓' : '⚠';
  alertBox.innerHTML = '<span class="alert-icon" aria-hidden="true">' + icon + '</span> <span>' + message + '</span>';
  alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/**
 * 4. Sticky Mobile Call-to-Action Bar
 */
function initStickyMobileCTA() {
  if (document.querySelector('.sticky-mobile-cta')) return;

  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  if (currentPath === 'blagodarnost.html') return; // На thank-you страницата няма нужда от дублиран sticky CTA

  const ctaBar = document.createElement('div');
  ctaBar.className = 'sticky-mobile-cta';
  ctaBar.setAttribute('role', 'region');
  ctaBar.setAttribute('aria-label', 'Бърза мобилна връзка');

  const isInquiryPage = currentPath === 'kontakti.html';
  const inquiryHref = isInquiryPage ? '#contact-form' : 'kontakti.html';

  // Номерът се взима от телефона в хедъра на страницата (ако има), за да съвпада винаги с него
  const headerPhone = document.querySelector('.site-header .phone-link[href^="tel:"]');
  const ctaTel = headerPhone ? headerPhone.getAttribute('href').replace('tel:', '') : CONFIG.phoneTel;
  const ctaLabel = headerPhone && headerPhone.getAttribute('aria-label') ? headerPhone.getAttribute('aria-label') : 'Обадете се на ' + CONFIG.phoneDisplay;

  ctaBar.innerHTML = [
    '<div class="sticky-mobile-cta-inner">',
    '  <a class="sticky-mobile-cta-btn sticky-mobile-cta-phone" href="tel:' + ctaTel + '" aria-label="' + ctaLabel + '">',
    '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
    '    <span>Обади се</span>',
    '  </a>',
    '  <a class="sticky-mobile-cta-btn sticky-mobile-cta-inquiry" href="' + inquiryHref + '">',
    '    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    '    <span>Запитване</span>',
    '  </a>',
    '</div>'
  ].join('\n');

  document.body.appendChild(ctaBar);

  const inquiryBtn = ctaBar.querySelector('.sticky-mobile-cta-inquiry');
  if (inquiryBtn && isInquiryPage) {
    inquiryBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const contactForm = document.querySelector('.contact-form');
      if (contactForm) {
        contactForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
        const nameInput = contactForm.querySelector('#name');
        if (nameInput) setTimeout(function () { nameInput.focus(); }, 350);
      }
    });
  }
}

/**
 * 5. Hero видео: скорост, достъпност и резервен фон
 */
function initHeroVideo() {
  const video = document.querySelector('.hero-photo');
  if (!video || video.tagName !== 'VIDEO') return;

  function hideVideo() {
    video.style.display = 'none';
  }

  video.addEventListener('error', hideVideo);
  const source = video.querySelector('source');
  if (source) {
    source.addEventListener('error', hideVideo);
  }

  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    video.removeAttribute('autoplay');
    video.pause();
    return;
  }

  video.playbackRate = 0.7;
}

/**
 * 6. Скрол ефекти: хедър сянка и бутон „Към началото“
 */
function initScrollEffects() {
  const header = document.querySelector('.site-header');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  let ticking = false;

  function update() {
    ticking = false;
    const scrollPos = window.scrollY || window.pageYOffset;

    if (header) {
      if (scrollPos > 15) {
        header.classList.add('header-scrolled');
      } else {
        header.classList.remove('header-scrolled');
      }
    }

    if (scrollTopBtn) {
      if (scrollPos > 300) {
        scrollTopBtn.classList.add('is-visible');
      } else {
        scrollTopBtn.classList.remove('is-visible');
      }
    }
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });

  update();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }
}

/**
 * 7. GDPR / ePrivacy Банер за бисквитки и Модален прозорец за настройки
 */
function initCookieConsent() {
  const STORAGE_KEY = 'medprevent_cookie_consent';

  function getStoredConsent() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  function saveConsent(consentObj) {
    consentObj.timestamp = new Date().toISOString();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(consentObj));
    } catch (e) {}

    // При активиране на аналитични бисквитки задействаме GA4
    if (consentObj.analytics) {
      enableAnalytics();
    } else {
      disableAnalytics();
    }
  }

  const existingConsent = getStoredConsent();

  // Ако има дадено съгласие, прилагаме го
  if (existingConsent) {
    if (existingConsent.analytics) {
      enableAnalytics();
    }
  } else {
    // Показваме банера за бисквитки
    showCookieBanner();
  }

  // Закачаме тригери за отваряне на настройките от футъра и страницата за поверителност
  document.querySelectorAll('.cookie-settings-trigger, #openCookieSettings, #policyCookieSettings').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      openCookieModal();
    });
  });

  function showCookieBanner() {
    if (document.querySelector('.cookie-banner')) return;

    const banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Настройки за бисквитки');

    banner.innerHTML = [
      '<div class="cookie-banner-title">',
      '  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 0-1.5 19.88"/><circle cx="8.5" cy="8.5" r="1.5"/><circle cx="15.5" cy="9.5" r="1.5"/><circle cx="11.5" cy="15.5" r="1.5"/></svg>',
      '  <span>Управление на „бисквитките“</span>',
      '</div>',
      '<div class="cookie-banner-text">',
      '  Използваме „бисквитки“ за работата на сайта и за анонимна статистика. Повече в <a class="text-link" href="politika-poveritelnost.html">политиката за поверителност</a>.',
      '</div>',
      '<div class="cookie-banner-actions">',
      '  <button type="button" class="cookie-btn cookie-btn-primary" id="cookieAcceptAll">Приемам всички</button>',
      '  <button type="button" class="cookie-btn cookie-btn-secondary" id="cookieAcceptNecessary">Само необходими</button>',
      '  <button type="button" class="cookie-btn-text" id="cookieOpenSettings">Персонализиране</button>',
      '</div>'
    ].join('\n');

    document.body.appendChild(banner);

    banner.querySelector('#cookieAcceptAll').addEventListener('click', function () {
      saveConsent({ necessary: true, analytics: true });
      banner.remove();
    });

    banner.querySelector('#cookieAcceptNecessary').addEventListener('click', function () {
      saveConsent({ necessary: true, analytics: false });
      banner.remove();
    });

    banner.querySelector('#cookieOpenSettings').addEventListener('click', function () {
      openCookieModal();
    });
  }

  function openCookieModal() {
    let modalBackdrop = document.querySelector('.cookie-modal-backdrop');
    if (modalBackdrop) modalBackdrop.remove();

    const currentConsent = getStoredConsent() || { necessary: true, analytics: false };

    modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'cookie-modal-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-labelledby', 'cookieModalTitle');

    modalBackdrop.innerHTML = [
      '<div class="cookie-modal">',
      '  <div class="cookie-modal-header">',
      '    <h3 id="cookieModalTitle" style="font-size:1.25rem;">Настройки на бисквитките</h3>',
      '    <button type="button" class="cookie-modal-close" id="closeCookieModal" aria-label="Затвори прозореца">&times;</button>',
      '  </div>',
      '  <p style="font-size:0.9rem; color:var(--color-ink-soft); margin-bottom:20px;">',
      '    Изберете кои категории бисквитки желаете да разрешите. Можете да промените тези предпочитания по всяко време.',
      '  </p>',
      '  <div class="cookie-pref-group">',
      '    <div class="cookie-pref-header">',
      '      <span class="cookie-pref-title">Необходими бисквитки</span>',
      '      <span class="cookie-pref-status">Винаги активни</span>',
      '    </div>',
      '    <p class="cookie-pref-desc">Осигуряват техническата функционалност, навигацията и сигурността на сайта. Без тях той не може да работи правилно.</p>',
      '  </div>',
      '  <div class="cookie-pref-group">',
      '    <div class="cookie-pref-header">',
      '      <label for="toggleAnalytics" class="cookie-pref-title" style="cursor:pointer;">Аналитични бисквитки</label>',
      '      <label class="cookie-toggle">',
      '        <input type="checkbox" id="toggleAnalytics" ' + (currentConsent.analytics ? 'checked' : '') + '>',
      '        <span class="cookie-toggle-slider"></span>',
      '      </label>',
      '    </div>',
      '    <p class="cookie-pref-desc">Помагат ни да разберем как посетителите използват сайта чрез анонимни статистически данни (брой посещения, четени страници).</p>',
      '  </div>',
      '  <div style="display:flex; justify-content:flex-end; gap:10px; margin-top:24px;">',
      '    <button type="button" class="cookie-btn cookie-btn-secondary" id="saveCookiePreferences">Запази избора</button>',
      '    <button type="button" class="cookie-btn cookie-btn-primary" id="modalAcceptAll">Приемам всички</button>',
      '  </div>',
      '</div>'
    ].join('\n');

    document.body.appendChild(modalBackdrop);

    function closeModal() {
      modalBackdrop.remove();
    }

    modalBackdrop.querySelector('#closeCookieModal').addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', function (e) {
      if (e.target === modalBackdrop) closeModal();
    });

    modalBackdrop.querySelector('#saveCookiePreferences').addEventListener('click', function () {
      const isAnalyticsEnabled = modalBackdrop.querySelector('#toggleAnalytics').checked;
      saveConsent({ necessary: true, analytics: isAnalyticsEnabled });
      closeModal();
      const banner = document.querySelector('.cookie-banner');
      if (banner) banner.remove();
    });

    modalBackdrop.querySelector('#modalAcceptAll').addEventListener('click', function () {
      saveConsent({ necessary: true, analytics: true });
      closeModal();
      const banner = document.querySelector('.cookie-banner');
      if (banner) banner.remove();
    });
  }
}

/**
 * 8. Analytics: Google Analytics 4 интеграция с проследяване на събития
 */
function enableAnalytics() {
  if (window.gaInitialized) return;
  window.gaInitialized = true;

  const gaId = CONFIG.gaMeasurementId;
  if (!gaId || gaId === 'G-XXXXXXXXXX') {
    // В dev/placeholder режим отбелязваме готовността
    console.info('[Analytics] Съгласието за аналитика е активно. Замени ' + gaId + ' с реален GA4 ID в CONFIG.');
    return;
  }

  // Зареждане на Google Analytics gtag.js
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(gaId);
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;

  gtag('js', new Date());
  gtag('config', gaId, {
    anonymize_ip: true,
    send_page_view: true
  });
}

function disableAnalytics() {
  window.gaInitialized = false;
  // Ако съществуват GA бисквитки, могат да бъдат експирирани при поискване
}

function trackAnalyticsEvent(eventName, category, label) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, {
      event_category: category || 'engagement',
      event_label: label || ''
    });
  } else {
    // Безопасен fallback за дебъг
    console.log('[Analytics Event]', eventName, { category: category, label: label });
  }
}

function initAnalyticsTracking() {
  // Автоматично проследяване на кликове върху телефон
  document.querySelectorAll('a[href^="tel:"]').forEach(function (telLink) {
    telLink.addEventListener('click', function () {
      trackAnalyticsEvent('click_phone', 'contact', telLink.getAttribute('href'));
    });
  });

  // Автоматично проследяване на кликове върху имейл
  document.querySelectorAll('a[href^="mailto:"]').forEach(function (mailLink) {
    mailLink.addEventListener('click', function () {
      trackAnalyticsEvent('click_email', 'contact', mailLink.getAttribute('href'));
    });
  });
}
