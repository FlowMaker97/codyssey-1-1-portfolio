'use strict';

/* =========================================================
   설정
   화면의 기준값과 외부 주소는 여기만 보면 됩니다.
   ========================================================= */

// 실제 메일 전송을 쓰려면 Formspree 주소(https://formspree.io/f/xxxxxxxx)를 넣습니다.
// 빈 문자열이면 서버로 보내지 않고, 로컬 데모 성공 메시지만 보여 줍니다.
const FORMSPREE_ENDPOINT = '';

const GITHUB_REPOS_URL = 'https://api.github.com/users/FlowMaker97/repos';
const THEME_STORAGE_KEY = 'portfolio-theme';

// 스크롤 탑 버튼이 나타나는 기준. 300px.
const SCROLL_TOP_THRESHOLD = 300;
// 헤더 배경이 바뀌는 기준. 60px.
const HEADER_SCROLL_THRESHOLD = 60;
// IntersectionObserver 임계값.
const REVEAL_THRESHOLD = 0.2;

const DESKTOP_QUERY = '(min-width: 768px)';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const DEMO_SUCCESS_MESSAGE = '로컬 데모로 전송되었습니다. 입력한 내용은 서버로 보내지 않았습니다. 실제 이메일을 받으려면 js/main.js 맨 위의 FORMSPREE_ENDPOINT에 Formspree 주소(https://formspree.io/f/xxxxxxxx)를 넣어 주세요.';
const LIVE_SUCCESS_MESSAGE = '메시지가 전송되었습니다. 확인해 주셔서 감사합니다.';
const SEND_ERROR_MESSAGE = '전송에 실패했습니다. 잠시 후 다시 시도해 주세요.';

const FIELD_LABEL = {
  name: '이름을',
  email: '이메일을',
  message: '메시지를',
};

const LANGUAGE_CLASS = {
  Python: 'lang-python',
  JavaScript: 'lang-javascript',
  TypeScript: 'lang-typescript',
  HTML: 'lang-html',
  CSS: 'lang-css',
  Dockerfile: 'lang-docker',
};

const THEME_COLOR = {
  light: '#f3efe7',
  dark: '#121614',
};

/* =========================================================
   상태
   화면은 이 객체를 보고 다시 그립니다.
   이벤트 함수는 상태만 바꾸고, 렌더 함수가 화면을 고칩니다.
   ========================================================= */

const state = {
  // mode: 지금 화면 색. source: system이면 기기 설정을 따라가고, user면 버튼을 누른 뒤라 고정합니다.
  theme: {
    mode: 'light',
    source: 'system',
  },
  nav: {
    menuOpen: false,
    headerScrolled: false,
  },
  scrollTop: {
    visible: false,
  },
  // status: idle | loading | success | error | empty
  projects: {
    status: 'idle',
    errorKind: '',
    repos: [],
    languageFilter: 'all',
  },
  // status: idle | invalid | submitting | success | error
  form: {
    status: 'idle',
    errors: {
      name: '',
      email: '',
      message: '',
    },
    values: {
      name: '',
      email: '',
      message: '',
    },
    feedback: '',
  },
};

const themeMedia = window.matchMedia('(prefers-color-scheme: dark)');

const dom = {
  header: document.querySelector('#header'),
  menu: document.querySelector('#nav-menu'),
  hamburger: document.querySelector('#hamburger'),
  navLinks: document.querySelectorAll('.nav a[href^="#"]'),
  themeToggle: document.querySelector('#theme-toggle'),
  themeLabel: document.querySelector('#theme-toggle-label'),
  themeColor: document.querySelector('meta[name="theme-color"]'),
  scrollTop: document.querySelector('#scroll-top'),
  typingSizer: document.querySelector('#typing-sizer'),
  typingText: document.querySelector('#typing-text'),
  projects: document.querySelector('#projects'),
  filters: document.querySelector('#project-filters'),
  projectList: document.querySelector('#project-list'),
  form: document.querySelector('#contact-form'),
  submitButton: document.querySelector('#contact-submit'),
  successMessage: document.querySelector('#success-message'),
  sendError: document.querySelector('#send-error'),
};

/* =========================================================
   작은 도구
   ========================================================= */

const escapeHtml = (value) => {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
};

const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

const readStoredTheme = () => {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch (error) {
    return null;
  }
  return null;
};

const formatDate = (iso) => {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('ko-KR', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(date);
};

const languageClassName = (language) => {
  if (!language) return 'lang-other';
  return LANGUAGE_CLASS[language] || 'lang-other';
};

// 저장소 목록에서 실제 언어만 모아 "전체 + 언어" 버튼을 만듭니다.
const collectLanguages = (repos) => {
  const names = repos
    .map((repo) => repo.language)
    .filter((language) => Boolean(language));
  const unique = [...new Set(names)].sort((left, right) => left.localeCompare(right, 'en'));
  return ['all', ...unique];
};

/* =========================================================
   렌더
   ========================================================= */

const renderTheme = () => {
  const isDark = state.theme.mode === 'dark';
  document.documentElement.setAttribute('data-theme', state.theme.mode);
  dom.themeToggle.setAttribute('aria-pressed', String(isDark));
  dom.themeToggle.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  dom.themeLabel.textContent = isDark ? '라이트 모드' : '다크 모드';
  if (dom.themeColor) {
    dom.themeColor.setAttribute('content', THEME_COLOR[state.theme.mode]);
  }
};

const renderMenu = () => {
  const desktop = window.matchMedia(DESKTOP_QUERY).matches;
  const open = state.nav.menuOpen;
  dom.hamburger.setAttribute('aria-expanded', String(open));
  dom.hamburger.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  // 데스크톱에서는 메뉴가 항상 보이므로 숨김 처리를 하지 않습니다.
  dom.menu.setAttribute('aria-hidden', String(!desktop && !open));
};

const renderHeader = () => {
  if (state.nav.headerScrolled) {
    dom.header.classList.add('scrolled');
  } else {
    dom.header.classList.remove('scrolled');
  }
};

const renderScrollTop = () => {
  if (state.scrollTop.visible) {
    dom.scrollTop.classList.add('is-visible');
  } else {
    dom.scrollTop.classList.remove('is-visible');
  }
};

const renderProjectCard = (repo) => {
  const {
    name,
    description,
    html_url: url,
    stargazers_count: stars,
    language,
    pushed_at: pushedAt,
    fork,
  } = repo;

  const safeName = escapeHtml(name);
  const safeUrl = escapeHtml(url);
  const summary = description && description.trim()
    ? escapeHtml(description.trim())
    : '저장소 설명이 아직 없습니다.';
  const langLabel = language ? escapeHtml(language) : '언어 미지정';
  const updated = escapeHtml(formatDate(pushedAt));
  const forkBadge = fork ? '<span class="fork-badge">Fork</span>' : '';

  return `
    <article class="project-card">
      <div class="project-card-top">
        <h3 class="project-title">
          <a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeName}</a>
        </h3>
        ${forkBadge}
      </div>
      <p class="project-desc">${summary}</p>
      <p class="project-meta">
        <span class="lang-badge ${languageClassName(language)}"><span class="lang-dot" aria-hidden="true"></span>${langLabel}</span>
        <span>Stars: ${Number(stars) || 0}</span>
        <span>업데이트 ${updated}</span>
      </p>
    </article>
  `;
};

const renderFilters = () => {
  const repos = state.projects.repos;
  const languages = collectLanguages(repos);
  const restoreFocus = Boolean(
    document.activeElement
    && document.activeElement.dataset
    && document.activeElement.dataset.filter
  );

  dom.filters.innerHTML = '';
  languages.forEach((language) => {
    const count = language === 'all'
      ? repos.length
      : repos.filter((repo) => repo.language === language).length;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-btn';
    button.dataset.filter = language;
    button.textContent = language === 'all' ? `전체 ${count}` : `${language} ${count}`;
    const selected = language === state.projects.languageFilter;
    button.setAttribute('aria-pressed', String(selected));
    if (selected) button.classList.add('is-active');
    dom.filters.appendChild(button);
  });

  if (!restoreFocus) return;
  const activeButton = dom.filters.querySelector('.is-active');
  if (activeButton) activeButton.focus({ preventScroll: true });
};

// API 상태(loading/success/error/empty)와 언어 필터를 한 함수에서 화면에 반영합니다.
const renderProjects = () => {
  const { status, errorKind, repos, languageFilter } = state.projects;
  dom.projects.dataset.state = status;

  if (status === 'loading') {
    dom.filters.innerHTML = '';
    dom.projectList.innerHTML = `
      <div class="project-status" role="status">
        <span class="spinner" aria-hidden="true"></span>
        <p>로딩 중...</p>
      </div>
    `;
    return;
  }

  if (status === 'error') {
    const detail = errorKind === 'rate-limit'
      ? 'GitHub API 호출 한도(403)에 도달했습니다. 잠시 후 다시 시도해 주세요.'
      : '네트워크 연결을 확인한 뒤 다시 시도해 주세요.';
    dom.filters.innerHTML = '';
    dom.projectList.innerHTML = `
      <div class="project-status" role="alert">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p class="status-detail">${detail}</p>
        <button type="button" class="btn btn-secondary" data-action="retry-projects">다시 시도</button>
      </div>
    `;
    return;
  }

  if (status === 'empty') {
    dom.filters.innerHTML = '';
    dom.projectList.innerHTML = '<p class="project-status" role="status">표시할 프로젝트가 없습니다.</p>';
    return;
  }

  renderFilters();
  const visibleRepos = repos.filter((repo) => {
    if (languageFilter === 'all') return true;
    return repo.language === languageFilter;
  });

  if (visibleRepos.length === 0) {
    dom.projectList.innerHTML = '<p class="project-status" role="status">표시할 프로젝트가 없습니다.</p>';
    return;
  }

  dom.projectList.innerHTML = visibleRepos.map((repo) => renderProjectCard(repo)).join('');
};

const renderForm = () => {
  ['name', 'email', 'message'].forEach((name) => {
    const message = state.form.errors[name];
    const errorEl = document.getElementById(`${name}-error`);
    const field = document.getElementById(name);
    errorEl.textContent = message;
    if (message) {
      field.classList.add('is-invalid');
      field.setAttribute('aria-invalid', 'true');
    } else {
      field.classList.remove('is-invalid');
      field.setAttribute('aria-invalid', 'false');
    }
  });

  dom.successMessage.textContent = state.form.status === 'success' ? state.form.feedback : '';
  dom.sendError.textContent = state.form.status === 'error' ? state.form.feedback : '';

  const pending = state.form.status === 'submitting';
  dom.submitButton.disabled = pending;
  dom.submitButton.textContent = pending ? '보내는 중...' : '보내기';
  dom.form.setAttribute('aria-busy', String(pending));
};

/* =========================================================
   이벤트 → 상태 → 렌더
   ========================================================= */

// 클릭 → menuOpen 변경 → classList.toggle('active')로 메뉴를 열거나 닫습니다.
const setMenuOpen = (open) => {
  if (state.nav.menuOpen !== open) {
    state.nav.menuOpen = open;
    dom.menu.classList.toggle('active');
    dom.hamburger.classList.toggle('active');
  }
  renderMenu();
};

const bindNavigation = () => {
  dom.hamburger.addEventListener('click', () => {
    setMenuOpen(!state.nav.menuOpen);
  });

  dom.navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      const target = href ? document.querySelector(href) : null;
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
      history.pushState(null, '', href);
      setMenuOpen(false);
    });
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') setMenuOpen(false);
  });

  document.addEventListener('click', (event) => {
    if (!state.nav.menuOpen) return;
    if (event.target.closest('.nav')) return;
    setMenuOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      setMenuOpen(false);
      return;
    }
    renderMenu();
  });

  renderMenu();
};

// 스크롤 → headerScrolled / scrollTop.visible 변경 → 헤더 배경과 맨 위 버튼을 갱신합니다.
const onScroll = () => {
  const y = window.scrollY || document.documentElement.scrollTop;
  const headerScrolled = y >= HEADER_SCROLL_THRESHOLD;
  const scrollTopVisible = y >= SCROLL_TOP_THRESHOLD;

  if (headerScrolled !== state.nav.headerScrolled) {
    state.nav.headerScrolled = headerScrolled;
    renderHeader();
  }
  if (scrollTopVisible !== state.scrollTop.visible) {
    state.scrollTop.visible = scrollTopVisible;
    renderScrollTop();
  }
};

const bindScroll = () => {
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  dom.scrollTop.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  });
};

// 버튼 클릭 → theme.mode를 바꾸고 source를 user로 고정 → data-theme와 localStorage를 갱신합니다.
// source가 system일 때만 기기 설정 변화를 따라갑니다.
const toggleTheme = () => {
  state.theme.mode = state.theme.mode === 'dark' ? 'light' : 'dark';
  state.theme.source = 'user';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, state.theme.mode);
  } catch (error) {
    // 저장이 막혀 있어도 이번 화면의 색 전환은 유지합니다.
  }
  renderTheme();
};

const bindTheme = () => {
  const saved = readStoredTheme();
  if (saved) {
    state.theme.mode = saved;
    state.theme.source = 'user';
  } else {
    state.theme.mode = themeMedia.matches ? 'dark' : 'light';
    state.theme.source = 'system';
  }
  renderTheme();

  const onSystemTheme = (event) => {
    if (state.theme.source !== 'system') return;
    state.theme.mode = event.matches ? 'dark' : 'light';
    renderTheme();
  };

  if (typeof themeMedia.addEventListener === 'function') {
    themeMedia.addEventListener('change', onSystemTheme);
  } else if (typeof themeMedia.addListener === 'function') {
    themeMedia.addListener(onSystemTheme);
  }

  dom.themeToggle.addEventListener('click', toggleTheme);
};

// 히어로 문구를 한 글자씩 찍고 지웁니다. 높이 칸은 HTML의 sizer가 미리 잡아 두어 아래 내용이 밀리지 않습니다.
const startTyping = () => {
  const phrases = [...dom.typingSizer.querySelectorAll('span')].map((span) => span.textContent || '');
  if (phrases.length === 0) return;

  if (prefersReducedMotion()) {
    dom.typingText.textContent = phrases[0];
    return;
  }

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = phrases[phraseIndex];
    if (deleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }
    dom.typingText.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 36 : 78;
    if (!deleting && charIndex === phrase.length) {
      deleting = true;
      delay = 1400;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      delay = 400;
    }
    window.setTimeout(tick, delay);
  };

  tick();
};

const observeReveal = () => {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((target) => target.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: REVEAL_THRESHOLD });

  targets.forEach((target) => observer.observe(target));
};

const validateField = (name, value) => {
  const trimmed = value.trim();
  if (!trimmed) return `${FIELD_LABEL[name]} 입력해 주세요.`;
  if (name === 'email' && !EMAIL_PATTERN.test(trimmed)) {
    return '이메일 형식을 확인해 주세요. 예: name@example.com';
  }
  return '';
};

// 입력 → 해당 칸의 에러 상태 변경 → 칸 아래 문구를 보여 주거나 지웁니다.
const onFieldInput = (event) => {
  const { name, value } = event.target;
  if (!Object.prototype.hasOwnProperty.call(state.form.errors, name)) return;

  state.form.values[name] = value;
  state.form.errors[name] = validateField(name, value);
  if (state.form.status === 'success' || state.form.status === 'error') {
    state.form.status = 'idle';
    state.form.feedback = '';
  }
  renderForm();
};

const clearFormValues = () => {
  ['name', 'email', 'message'].forEach((name) => {
    state.form.values[name] = '';
    state.form.errors[name] = '';
    document.getElementById(name).value = '';
  });
};

// 제출 → 전체 검사 → 통과하면 Formspree POST 또는 로컬 데모 성공 상태로 바꿉니다.
const onFormSubmit = async (event) => {
  event.preventDefault();
  if (state.form.status === 'submitting') return;

  let valid = true;
  ['name', 'email', 'message'].forEach((name) => {
    const value = document.getElementById(name).value;
    state.form.values[name] = value;
    state.form.errors[name] = validateField(name, value);
    if (state.form.errors[name]) valid = false;
  });

  if (!valid) {
    state.form.status = 'invalid';
    state.form.feedback = '';
    renderForm();
    const firstInvalid = ['name', 'email', 'message'].find((name) => state.form.errors[name]);
    if (firstInvalid) document.getElementById(firstInvalid).focus();
    return;
  }

  const endpoint = FORMSPREE_ENDPOINT.trim();
  if (!endpoint) {
    state.form.status = 'success';
    state.form.feedback = DEMO_SUCCESS_MESSAGE;
    clearFormValues();
    renderForm();
    return;
  }

  state.form.status = 'submitting';
  state.form.feedback = '';
  renderForm();

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: state.form.values.name.trim(),
        email: state.form.values.email.trim(),
        message: state.form.values.message.trim(),
      }),
    });

    if (!response.ok) throw new Error('form-send-failed');

    state.form.status = 'success';
    state.form.feedback = LIVE_SUCCESS_MESSAGE;
    clearFormValues();
  } catch (error) {
    state.form.status = 'error';
    state.form.feedback = SEND_ERROR_MESSAGE;
  }

  renderForm();
};

const bindForm = () => {
  ['name', 'email', 'message'].forEach((name) => {
    document.getElementById(name).addEventListener('input', onFieldInput);
  });
  dom.form.addEventListener('submit', onFormSubmit);
};

// 필터 클릭 → languageFilter 변경 → 같은 저장소 목록을 array.filter로 다시 그립니다. 재요청하지 않습니다.
const setProjectFilter = (language) => {
  state.projects.languageFilter = language;
  renderProjects();
};

// 요청 시작 → loading, 응답 → success/empty, 403·실패 → error. 각 상태가 프로젝트 영역을 다시 그립니다.
const loadProjects = async () => {
  if (state.projects.status === 'loading') return;

  state.projects.status = 'loading';
  state.projects.errorKind = '';
  renderProjects();

  try {
    // 단순 GET이라 브라우저가 CORS 사전 요청을 보내지 않습니다. GitHub는 공개 저장소 목록을 이 방식으로 돌려줍니다.
    const response = await fetch(`${GITHUB_REPOS_URL}?per_page=100&sort=updated`);

    if (response.status === 403) {
      state.projects.status = 'error';
      state.projects.errorKind = 'rate-limit';
      state.projects.repos = [];
      renderProjects();
      return;
    }

    const payload = await response.json();
    if (!response.ok || !Array.isArray(payload)) {
      throw new Error('github-response-invalid');
    }

    const repos = [...payload].sort((left, right) => {
      return new Date(right.pushed_at) - new Date(left.pushed_at);
    });

    state.projects.repos = repos;
    state.projects.status = repos.length === 0 ? 'empty' : 'success';
    const languages = collectLanguages(repos);
    if (!languages.includes(state.projects.languageFilter)) {
      state.projects.languageFilter = 'all';
    }
    renderProjects();
  } catch (error) {
    state.projects.status = 'error';
    state.projects.errorKind = 'network';
    state.projects.repos = [];
    renderProjects();
  }
};

const bindProjects = () => {
  dom.projects.addEventListener('click', (event) => {
    const retryButton = event.target.closest('[data-action="retry-projects"]');
    if (retryButton) {
      loadProjects();
      return;
    }

    const filterButton = event.target.closest('[data-filter]');
    if (!filterButton) return;
    setProjectFilter(filterButton.dataset.filter);
  });
};

const init = () => {
  bindTheme();
  bindNavigation();
  bindScroll();
  observeReveal();
  startTyping();
  bindForm();
  bindProjects();
  loadProjects();
};

init();
