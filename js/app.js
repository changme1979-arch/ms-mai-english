(function (global) {
  const SESSION_KEY = 'ms_mai_session_v2';
  const THEME_STORAGE_KEY = 'ms_mai_theme_prefs_v1';
  const USER_SETTINGS_KEY = 'ms_mai_user_settings_v1';
  const COURSE_PROGRESS_CACHE_KEY = 'ms_mai_course_progress_v1';
  const GOOGLE_CLIENT_ID = '1077738374736-g5n01kbo8b7jdkgfbu1mp4fjv41sks9f.apps.googleusercontent.com';
  const ASSET_VERSION = String(global.__MS_MAI_ASSET_V || '20261219b');
  const ASSET_QS = `?v=${encodeURIComponent(ASSET_VERSION)}`;

  if (typeof global.addEventListener === 'function') {
    global.addEventListener('pageshow', (ev) => {
      if (ev && ev.persisted) {
        try {
          global.location.reload();
        } catch {}
      }
    });
  }

  const TEACHER_STUDIO_SCRIPTS = [
    `/js/parser.js${ASSET_QS}`,
    `/js/exam-studio.js${ASSET_QS}`,
    `/js/accounts-studio.js${ASSET_QS}`,
    `/js/public-html-studio.js${ASSET_QS}`,
    `/js/analytics-studio.js${ASSET_QS}`,
    `/js/collections-studio.js${ASSET_QS}`,
  ];
  const DOCX_LIB_SCRIPTS = [
    'https://unpkg.com/jszip@3.10.1/dist/jszip.min.js',
    'https://unpkg.com/docx-preview@0.3.3/dist/docx-preview.min.js',
    'https://unpkg.com/mammoth@1.8.0/mammoth.browser.min.js',
  ];
  const _scriptLoadCache = new Map();
  let _teacherStudiosPromise = null;
  let _docxLibsPromise = null;

  function loadScriptOnce(src) {
    if (_scriptLoadCache.has(src)) return _scriptLoadCache.get(src);
    const p = new Promise((resolve, reject) => {
      const existing = Array.from(document.scripts || []).find(
        (s) => s.getAttribute('src') === src || s.src === src
      );
      if (existing && existing.dataset.loaded === '1') {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.async = false;
      script.onload = () => {
        script.dataset.loaded = '1';
        resolve();
      };
      script.onerror = () => {
        _scriptLoadCache.delete(src);
        script.remove();
        reject(new Error(`Không thể tải tệp hỗ trợ: ${src}`));
      };
      document.head.appendChild(script);
    });
    _scriptLoadCache.set(src, p);
    return p;
  }

  function areTeacherStudiosLoaded() {
    return Boolean(
      global.MS_MAI_PARSER &&
        global.MS_MAI_EXAM_STUDIO &&
        global.MS_MAI_ACCOUNTS_STUDIO &&
        global.MS_MAI_PUBLIC_HTML_STUDIO &&
        global.MS_MAI_ANALYTICS_STUDIO &&
        global.MS_MAI_COLLECTIONS_STUDIO
    );
  }

  function syncTeacherStudioInitialStates() {
    if (!appState.examStudio && global.MS_MAI_EXAM_STUDIO) {
      appState.examStudio = global.MS_MAI_EXAM_STUDIO.createInitialState();
    }
    if (!appState.accountsStudio && global.MS_MAI_ACCOUNTS_STUDIO) {
      appState.accountsStudio = global.MS_MAI_ACCOUNTS_STUDIO.createInitialState();
    }
    if (!appState.publicHtmlStudio && global.MS_MAI_PUBLIC_HTML_STUDIO) {
      appState.publicHtmlStudio = global.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState();
    }
    if (!appState.analyticsStudio && global.MS_MAI_ANALYTICS_STUDIO) {
      appState.analyticsStudio = global.MS_MAI_ANALYTICS_STUDIO.createInitialState();
    }
    if (!appState.collectionsStudio && global.MS_MAI_COLLECTIONS_STUDIO) {
      appState.collectionsStudio = global.MS_MAI_COLLECTIONS_STUDIO.createInitialState();
    }
  }

  async function ensureTeacherStudiosLoaded() {
    if (!appState.sessionToken || appState.currentUser?.role !== 'teacher') {
      return false;
    }
    if (areTeacherStudiosLoaded()) {
      syncTeacherStudioInitialStates();
      return true;
    }
    if (!_teacherStudiosPromise) {
      _teacherStudiosPromise = Promise.all(TEACHER_STUDIO_SCRIPTS.map((src) => loadScriptOnce(src)))
        .then(() => {
          syncTeacherStudioInitialStates();
          return true;
        })
        .catch((err) => {
          _teacherStudiosPromise = null;
          throw err;
        });
    }
    return _teacherStudiosPromise;
  }

  async function ensureDocxLibsLoaded() {
    if (global.JSZip && global.docx && global.mammoth) {
      return true;
    }
    if (!_docxLibsPromise) {
      _docxLibsPromise = Promise.all(DOCX_LIB_SCRIPTS.map((src) => loadScriptOnce(src)))
        .then(() => true)
        .catch((err) => {
          _docxLibsPromise = null;
          throw err;
        });
    }
    return _docxLibsPromise;
  }

  let inMemoryConsentDeclined = false;
  let inMemoryUserSettings = null;
  let inMemoryThemePrefs = null;
  const inMemoryCourseProgressMap = {};
  const inMemoryHtmlAppStorageMap = {};
  const inMemoryReminderReadMap = {};

  function isStorageConsentDeclined() {
    if (inMemoryConsentDeclined) return true;
    try {
      if (/(?:^|;\s*)ms_mai_cookie_consent=declined(?:;|$)/.test(document.cookie || '')) return true;
      if (sessionStorage.getItem('ms_mai_cookie_consent') === 'declined') return true;
      if (localStorage.getItem('ms_mai_cookie_consent') === 'declined') return true;
    } catch (_) {}
    return false;
  }

  function clearPersistentPreferenceStorage() {
    try {
      [
        USER_SETTINGS_KEY,
        THEME_STORAGE_KEY,
        COURSE_PROGRESS_CACHE_KEY,
        SESSION_KEY,
        'ms_mai_cookie_consent',
      ].forEach((k) => localStorage.removeItem(k));
      const prefixed = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && (k.startsWith('ms_mai_exam_reminders_read_v1:') || k.startsWith('ms_mai_html_app_v1:'))) {
          prefixed.push(k);
        }
      }
      prefixed.forEach((k) => localStorage.removeItem(k));
    } catch (_) {}
  }

  const TTS_RATE_CHOICES = [0.6, 0.8, 1.0, 1.3, 1.6];

  function normalizeTtsRate(val) {
    const n = Number(val);
    if (!Number.isFinite(n)) return 1.0;
    if (TTS_RATE_CHOICES.includes(n)) return n;
    let best = TTS_RATE_CHOICES[0];
    let minDiff = Math.abs(n - best);
    for (let i = 1; i < TTS_RATE_CHOICES.length; i += 1) {
      const d = Math.abs(n - TTS_RATE_CHOICES[i]);
      if (d < minDiff) {
        minDiff = d;
        best = TTS_RATE_CHOICES[i];
      }
    }
    return best;
  }

  function formatTtsRateLabel(rate) {
    const n = Number(rate);
    if (!Number.isFinite(n)) return '1.0x';
    return `${n === 1 ? '1.0' : n}x`;
  }

  const DEFAULT_USER_SETTINGS = {
    colorMode: 'light', // 'light' | 'dark'
    fontScale: 'normal', // 'normal' | 'large' | 'xlarge'
    sidebarDefaultExpanded: true,
    reducedMotion: false,
    workspaceBgEnabled: true,
    ttsAccent: 'en-US', // 'en-US' | 'en-GB'
    ttsRate: 1.0, // 0.6 | 0.8 | 1.0 | 1.3 | 1.6
    examAutoAdvance: false,
    examConfirmSubmit: true,
    heroBgMode: 'bus', // 'bus' | 'gate'
  };

  function readUserSettings() {
    if (isStorageConsentDeclined()) {
      return { ...DEFAULT_USER_SETTINGS, ...(inMemoryUserSettings || {}) };
    }
    try {
      const raw = localStorage.getItem(USER_SETTINGS_KEY);
      if (!raw) return { ...DEFAULT_USER_SETTINGS };
      const parsed = JSON.parse(raw) || {};
      const colorMode = parsed.colorMode === 'dark' ? 'dark' : 'light';
      const fontScale = ['normal', 'large', 'xlarge'].includes(parsed.fontScale)
        ? parsed.fontScale
        : DEFAULT_USER_SETTINGS.fontScale;
      const ttsAccent = parsed.ttsAccent === 'en-GB' ? 'en-GB' : 'en-US';
      const ttsRate =
        parsed.ttsRate === undefined || parsed.ttsRate === null
          ? DEFAULT_USER_SETTINGS.ttsRate
          : normalizeTtsRate(parsed.ttsRate);
      const heroBgMode = 'bus';
      return {
        colorMode,
        fontScale,
        sidebarDefaultExpanded:
          parsed.sidebarDefaultExpanded === undefined
            ? DEFAULT_USER_SETTINGS.sidebarDefaultExpanded
            : Boolean(parsed.sidebarDefaultExpanded),
        reducedMotion: Boolean(parsed.reducedMotion),
        workspaceBgEnabled: parsed.workspaceBgEnabled !== false,
        ttsAccent,
        ttsRate,
        examAutoAdvance: Boolean(parsed.examAutoAdvance),
        examConfirmSubmit: parsed.examConfirmSubmit !== false,
        heroBgMode,
      };
    } catch (_) {
      return { ...DEFAULT_USER_SETTINGS };
    }
  }

  function writeUserSettings(patch = {}) {
    const next = { ...readUserSettings(), ...patch };
    inMemoryUserSettings = next;
    if (!isStorageConsentDeclined()) {
      try {
        localStorage.setItem(USER_SETTINGS_KEY, JSON.stringify(next));
      } catch (_) {}
    }
    return applyUserSettingsToDom(next);
  }

  function applyUserSettingsToDom(explicitSettings = null) {
    const settings = explicitSettings || readUserSettings();
    document.documentElement.setAttribute('data-color-mode', settings.colorMode === 'dark' ? 'dark' : 'light');
    document.documentElement.setAttribute(
      'data-workspace-bg',
      settings.workspaceBgEnabled === false ? 'solid' : 'image'
    );
    if (settings.fontScale === 'large' || settings.fontScale === 'xlarge') {
      document.documentElement.setAttribute('data-font-scale', settings.fontScale);
    } else {
      document.documentElement.removeAttribute('data-font-scale');
    }
    if (settings.reducedMotion) {
      document.documentElement.setAttribute('data-reduced-motion', '1');
    } else {
      document.documentElement.removeAttribute('data-reduced-motion');
    }
    return settings;
  }

  const THEME_OPTIONS = [
    {
      id: 'cobalt',
      name: 'Xanh Đại Dương',
      subtitle: 'Sắc xanh học thuật tươi sáng, rõ nét & tập trung.',
      railGrad: 'linear-gradient(180deg, #0E345A 0%, #155E94 100%)',
      primary: '#155E94',
      soft: '#E8F2FC',
      workspace: '#F5F7FB',
    },
    {
      id: 'emerald',
      name: 'Ngọc Lục Bảo',
      subtitle: 'Sắc ngọc lục bảo dịu mắt với nền đồi cỏ mây xanh, dễ đọc & thư thái.',
      railGrad: 'linear-gradient(180deg, #0D351E 0%, #15803D 100%)',
      primary: '#15803D',
      soft: '#D5ECDD',
      workspace: '#CFE7D7',
    },
    {
      id: 'crimson',
      name: 'Hồng Ngọc',
      subtitle: 'Sắc đỏ hồng ngọc học thuật ấm áp, nổi bật & truyền cảm hứng.',
      railGrad: 'linear-gradient(180deg, #5C0E18 0%, #9E1B2A 100%)',
      primary: '#B41625',
      soft: '#FCE8EC',
      workspace: '#FAF4F5',
    },
  ];

  const DAILY_ENGLISH_SPARKS = [
    {
      phrase: 'Hit the books',
      phonetic: '/hɪt ðə bʊks/',
      tag: 'Idiom · Học tập',
      meaning: 'Bắt đầu học bài chăm chỉ, ôn thi nghiêm túc.',
      example: 'Finals are next week, so it is time to hit the books!',
      exampleVi: 'Tuần sau thi cuối kỳ rồi, đến lúc cày sách thôi nào!',
    },
    {
      phrase: 'Break a leg',
      phonetic: '/breɪk ə leɡ/',
      tag: 'Idiom · Cổ vũ',
      meaning: 'Chúc may mắn, thi cử hoặc biểu diễn thật thành công.',
      example: 'You have prepared so well for the speaking test — break a leg!',
      exampleVi: 'Bạn chuẩn bị cho bài thi nói kỹ lắm rồi — chúc thi thật tốt nhé!',
    },
    {
      phrase: 'Over the moon',
      phonetic: '/ˈəʊvə ðə muːn/',
      tag: 'Idiom · Cảm xúc',
      meaning: 'Vui sướng tột độ, hạnh phúc như bay lên tận mây xanh.',
      example: 'Lan was over the moon when she scored 9.6 in English.',
      exampleVi: 'Lan vui như lên mây khi đạt 9,6 điểm môn Tiếng Anh.',
    },
    {
      phrase: 'A piece of cake',
      phonetic: '/ə piːs əv keɪk/',
      tag: 'Idiom · Giao tiếp',
      meaning: 'Dễ như ăn bánh, việc rất nhẹ nhàng không có gì khó.',
      example: 'After practicing with Ms. Mai, conditional sentences feel like a piece of cake.',
      exampleVi: 'Sau khi luyện cùng cô Mai, câu điều kiện thấy dễ như ăn bánh.',
    },
    {
      phrase: 'Burn the midnight oil',
      phonetic: '/bɜːn ðə ˈmɪdnaɪt ɔɪl/',
      tag: 'Idiom · Nỗ lực',
      meaning: 'Thức khuya đèn sách, học bài hoặc làm việc miệt mài.',
      example: 'Many 12th graders burn the midnight oil before the national exam.',
      exampleVi: 'Nhiều bạn lớp 12 thức khuya miệt mài trước kỳ thi THPT Quốc gia.',
    },
    {
      phrase: 'Once in a blue moon',
      phonetic: '/wʌns ɪn ə bluː muːn/',
      tag: 'Idiom · Tần suất',
      meaning: 'Hiếm khi xảy ra, năm thì mười họa mới có một lần.',
      example: 'We get a surprise vocabulary game once in a blue moon.',
      exampleVi: 'Hiếm hoi lắm lớp mình mới có một trò chơi từ vựng bất ngờ.',
    },
  ];

  const DAILY_FUN_QUIZZES = [
    {
      question: 'Trước khi bạn thân bước vào phòng thi Tiếng Anh, bạn nói "Break a leg!" có nghĩa là gì?',
      options: [
        'Cẩn thận kẻo ngã cầu thang',
        'Chúc bạn thi thật tốt & may mắn!',
        'Nhớ mang theo máy tính bỏ túi',
        'Làm bài thật nhanh nhé',
      ],
      answerIndex: 1,
      explain: '"Break a leg" là thành ngữ chúc may mắn nổi tiếng trước kỳ thi hoặc buổi biểu diễn.',
    },
    {
      question: 'Nếu một đề đọc hiểu rất dễ, bạn có thể miêu tả nó là...',
      options: [
        'A cup of tea',
        'A piece of cake',
        'Under the weather',
        'On the fence',
      ],
      answerIndex: 1,
      explain: '"A piece of cake" dùng để chỉ việc gì đó cực kỳ dễ dàng ("dễ như ăn bánh").',
    },
    {
      question: 'Từ nào điền đúng vào câu: "My sister is _______ the moon about her scholarship!"',
      options: [
        'under',
        'beside',
        'over',
        'behind',
      ],
      answerIndex: 2,
      explain: '"Over the moon" = cực kỳ hạnh phúc, vui sướng tột độ.',
    },
    {
      question: 'Phân biệt nhanh: Động từ nào đi với "the midnight oil" để chỉ việc thức khuya học bài?',
      options: [
        'Light',
        'Burn',
        'Boil',
        'Pour',
      ],
      answerIndex: 1,
      explain: 'Cụm chuẩn THPT là "burn the midnight oil" (thắp dầu đốt đèn lúc nửa đêm).',
    },
    {
      question: 'Chọn đáp án đúng: "Look! It’s time to _______ the books for Friday’s quiz."',
      options: [
        'hit',
        'kick',
        'throw',
        'touch',
      ],
      answerIndex: 0,
      explain: '"Hit the books" nghĩa là bắt đầu ngồi vào bàn học chăm chỉ.',
    },
    {
      question: 'Sự kiện xảy ra "once in a blue moon" nghĩa là...',
      options: [
        'Xảy ra vào mỗi tối rằm',
        'Xảy ra hằng ngày',
        'Rất hiếm khi xảy ra',
        'Chưa bao giờ xảy ra',
      ],
      answerIndex: 2,
      explain: '"Once in a blue moon" mô tả điều hiếm hoi, rất ít khi xảy ra.',
    },
  ];

  const appState = {
    data: null,
    theme: 'cobalt', // 'cobalt' | 'emerald' | 'crimson'
    settingsSection: 'appearance', // 'account' | 'appearance' | 'display' | 'audio' | 'exam' | 'classinfo' | 'data' | 'guide'
    settingsMobileView: 'list', // 'list' | 'detail'
    settingsSearch: '',
    screen: 'welcome', // 'welcome' | 'login' | 'student' | 'teacher' | 'exam'
    studentTab: 'home', // 'home' | 'materials' | 'exams' | 'courses' | 'results'
    teacherTab: 'students', // 'students' | 'materials' | 'exams' | 'courses' | 'grades' | 'publicHtml' | 'analytics' | 'collections'
    teacherSelectedClass: '', // '' -> first class in classInfo.classes, or 'ALL'
    studentsSubTab: 'roster', // 'roster' | 'codes'
    teacherRosterFolderOpen: false,
    teacherRosterPage: 1,
    teacherCodesPage: 1,
    teacherGradeExamFilter: 'all', // 'all' | examId
    teacherGradeClassFilter: 'all', // 'all' | className
    teacherGradeSearch: '',
    teacherGradeLimit: 50,
    examLobbyId: null, // examId when viewing pre-exam lobby in Student Exams tab
    examLobbyView: 'info', // 'info' | 'history' | 'leaderboard'
    examShowQMap: false,
    sidebarExpanded: readUserSettings().sidebarDefaultExpanded,
    currentUser: null,
    sessionToken: '',
    previewingAsStudent: false,
    previewStudentCode: '',
    showPassword: false,
    loginCode: '',
    loginError: '',
    loginSubmitting: false,
    socialFlow: null,
    heroBgMode: readUserSettings().heroBgMode || 'bus', // 'bus' (hero-bus-*) | 'gate' (hero-school-gate.jpg)
    loginBgMode: readUserSettings().heroBgMode || 'bus', // 'bus' (hero-bus-*) | 'gate' (hero-school-gate.jpg)
    dailySparkIndex: 0,
    dailyQuizIndex: 0,
    dailyQuizSelected: null,
    dailyQuizBonusXp: 0,
    materialFilter: 'Tất cả',
    materialSearch: '',
    materialUploadStep: 1,
    materialUploadMode: '',
    materialTitle: '',
    materialCategory: 'Tài liệu',
    materialSelectedClasses: [],
    materialWebUrl: '',
    materialWebConfirmed: false,
    materialWebPreview: null,
    materialWebPreviewLoading: false,
    materialWebForceIframe: false,
    materialDriveUrl: '',
    materialDriveConfirmed: false,
    materialShowNotes: false,
    materialNotes: '',
    materialStepError: '',
    teacherMaterialSearch: '',
    courseSubTab: 'list', // 'list' | 'editor'
    courseEditingId: null,
    courseTitleDraft: '',
    courseSubDraft: '',
    courseSelectedClasses: [],
    courseDraftLessons: [],
    courseEditingLessonIdx: -1,
    courseLessonTitleDraft: '',
    courseLessonContentDraft: '',
    courseLessonAttachmentDraft: null,
    courseShowAttachPanel: false,
    courseAttachMode: 'choice',
    courseAttachDriveInput: '',
    courseAttachError: '',
    courseFormError: '',
    courseStudioTab: 'content', // 'content' | 'schedule' | 'info' | 'progress'
    courseStudioView: 'hub', // 'hub' | 'topics' | 'topic_detail' | 'item_editor' | 'students' | 'schedule' | 'info' | 'grading' | 'publish' | 'preview'
    courseStudioReturnView: 'hub',
    courseStudioTopicIdx: 0,
    courseStudioItemTypeFilter: 'all', // 'all' | 'lecture' | 'document' | 'exam' | 'link'
    courseStudioEditorStep: 1, // 1 | 2 | 3 | 4
    courseStudioProgressClassFilter: 'ALL',
    courseStudioProgressNeedsRemindOnly: false,
    courseStudioRenamingTopic: false,
    courseStudioDraft: null,
    courseStudioExpandedUnits: {},
    courseStudioSelectedUnitIdx: 0,
    courseStudioSelectedItemIdx: 0,
    courseStudioItemDraft: null,
    courseStudioItemSnapshot: null,
    courseStudioShowClassPicker: false,
    courseStudioEditingUnitIdx: -1,
    courseJourneyCourseId: null,
    courseJourneyTab: 'journey', // 'journey' | 'schedule' | 'handbook'
    courseJourneyExpandedUnits: {},
    courseJourneySelectedDay: null,
    courseJourneyPreviewMode: false,
    courseJourneyReturnTarget: 'list', // 'list' | 'editor'
    courseExamReturnContext: null,
    examFilter: 'all', // 'all' | 'standard' | 'pdf_sheet' | 'listening'
    activeExam: null, // { examId, answers: {}, flagged: {}, currentQ: 0, remainingSec: 900, timerId: null, result: null, submitting?: boolean }
    countdownTimerId: null,
    teacherExamSubTab: 'word', // 'word' | 'pdf'
    parsedPreview: null, // { questions: [], rawTitle: '', rawText: '' }
    examStudio: global.MS_MAI_EXAM_STUDIO ? global.MS_MAI_EXAM_STUDIO.createInitialState() : null,
    accountsStudio: global.MS_MAI_ACCOUNTS_STUDIO ? global.MS_MAI_ACCOUNTS_STUDIO.createInitialState() : null,
    publicHtmlStudio: global.MS_MAI_PUBLIC_HTML_STUDIO ? global.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState() : null,
    analyticsStudio: global.MS_MAI_ANALYTICS_STUDIO ? global.MS_MAI_ANALYTICS_STUDIO.createInitialState() : null,
    collectionsStudio: global.MS_MAI_COLLECTIONS_STUDIO ? global.MS_MAI_COLLECTIONS_STUDIO.createInitialState() : null,
    pendingExamDeepLink: '',
    speechState: { playing: false, lastText: '' },
  };

  let speechDelayTimer = null;
  let activeSpeechUtterance = null;

  let activeModalCleanup = null;
  let activeModalEscapeHandler = null;
  let labAutoLogoutTimerId = null;
  let activeExamProctorCleanup = null;
  let pendingRegularFile = null;
  let pendingHtmlBundle = null;
  let pendingHtmlUnpackPromise = null;
  let isUploadingMaterial = false;
  let materialUploadProgress = null;
  let webPreviewReqSeq = 0;
  let isSavingCourse = false;
  let isUploadingCourseAttachment = false;
  let courseDragFromIdx = null;
  let courseStudioDragItem = null;
  let courseStudioDragUnitIdx = null;
  let isUploadingCourseCover = false;
  let isSendingCourseReminder = false;

  // --- SVG Icon Library ---
  const ICONS = {
    logoBook: `<img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="w-full h-full object-contain" />`,
    login: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"/></svg>`,
    home: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.47 3.84a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.06l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 0 0 1.061 1.06l8.69-8.69Z"/><path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"/></svg>`,
    doc: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z"/></svg>`,
    exam: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`,
    gradCap: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.7 2.805a.75.75 0 0 1 .6 0A60.65 60.65 0 0 1 22.83 8.72a.75.75 0 0 1-.231 1.337 49.948 49.948 0 0 0-9.902 3.912l-.003.002c-.114.06-.227.119-.34.18a.75.75 0 0 1-.707 0A50.88 50.88 0 0 0 7.5 12.173v-.224c0-.131.067-.248.172-.311a54.615 54.615 0 0 1 4.653-2.52.75.75 0 0 0-.65-1.352 56.123 56.123 0 0 0-4.78 2.589 1.858 1.858 0 0 0-.859 1.228 49.803 49.803 0 0 0-4.634-1.527.75.75 0 0 1-.231-1.337A60.653 60.653 0 0 1 11.7 2.805Z"/><path d="M13.06 15.473a48.45 48.45 0 0 1 7.666-3.282c.134 1.414.22 2.843.255 4.284a.75.75 0 0 1-.46.711 47.87 47.87 0 0 0-8.105 4.342.75.75 0 0 1-.832 0 47.87 47.87 0 0 0-8.104-4.342.75.75 0 0 1-.461-.71c.035-1.442.121-2.87.255-4.286.921.304 1.83.634 2.726.99v1.27a1.5 1.5 0 0 0-.14 2.508c-.09.38-.222.753-.397 1.11.452.213.901.434 1.346.66a6.727 6.727 0 0 0 .551-1.608 1.5 1.5 0 0 0 .14-2.67v-.645a48.549 48.549 0 0 1 3.44 1.667 2.25 2.25 0 0 0 2.12 0Z"/></svg>`,
    chart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>`,
    users: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z"/></svg>`,
    folder: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z"/></svg>`,
    clipboard: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25ZM6.75 12h.008v.008H6.75V12Zm0 3h.008v.008H6.75V15Zm0 3h.008v.008H6.75V18Z"/></svg>`,
    panelToggle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h12A2.25 2.25 0 0 1 20.25 6v12A2.25 2.25 0 0 1 18 20.25H6A2.25 2.25 0 0 1 3.75 18V6ZM9.75 3.75v16.5"/></svg>`,
    logout: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"/></svg>`,
    backArrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5"/></svg>`,
    helpCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Zm-9 5.25h.008v.008H12v-.008Z"/></svg>`,
    flag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 3v1.5M3 21v-6m0 0 2.77-.693a9 9 0 0 1 6.208.682l.108.054a9 9 0 0 0 6.086.71l3.114-.732a48.524 48.524 0 0 1-.005-10.499l-3.11.732a9 9 0 0 1-6.085-.711l-.108-.054a9 9 0 0 0-6.208-.682L3 4.5M3 15V4.5"/></svg>`,
    send: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"/></svg>`,
    crown: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="M11.645 3.091a.75.75 0 0 1 1.41 0l2.14 5.568 5.276-2.99a.75.75 0 0 1 1.1.82l-2.14 9.011H4.57l-2.14-9.01a.75.75 0 0 1 1.1-.821l5.276 2.99 2.839-5.568ZM4.5 18.75a.75.75 0 0 1 .75-.75h13.5a.75.75 0 0 1 0 1.5H5.25a.75.75 0 0 1-.75-.75Z"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd"/></svg>`,
    lock: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>`,
    trophy: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M5.166 2.621v.858c-1.035.148-2.059.33-3.071.543a.75.75 0 0 0-.584.859 6.753 6.753 0 0 0 6.138 5.6 6.73 6.73 0 0 0 2.743 1.346A6.707 6.707 0 0 1 9.279 15H8.54c-1.036 0-1.875.84-1.875 1.875V19.5h-.75a2.25 2.25 0 0 0-2.25 2.25c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-2.25-2.25h-.75v-2.625c0-1.036-.84-1.875-1.875-1.875h-.739a6.706 6.706 0 0 1-1.112-3.173 6.73 6.73 0 0 0 2.743-1.347 6.753 6.753 0 0 0 6.139-5.6.75.75 0 0 0-.585-.858 47.077 47.077 0 0 0-3.07-.543V2.62a.75.75 0 0 0-.658-.744 49.22 49.22 0 0 0-6.093-.377c-2.063 0-4.096.128-6.093.377a.75.75 0 0 0-.657.744Z" clip-rule="evenodd"/></svg>`,
    play: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M4.5 5.653c0-1.427 1.529-2.33 2.779-1.643l11.54 6.347c1.295.712 1.295 2.573 0 3.286L7.28 19.99c-1.25.687-2.779-.217-2.779-1.643V5.653Z" clip-rule="evenodd"/></svg>`,
    upload: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0 4.5 4.5M12 3v13.5"/></svg>`,
    download: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5M16.5 12 12 16.5m0 0L7.5 12m4.5 4.5V3"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M11.645 2.09a.75.75 0 0 1 .71 0l1.946 1.072a1.75 1.75 0 0 0 .93.21l2.222-.096a.75.75 0 0 1 .762.596l.478 2.173c.067.305.236.578.477.772l1.737 1.396a.75.75 0 0 1 .183.95l-1.08 1.94a1.75 1.75 0 0 0-.21.93l.096 2.222a.75.75 0 0 1-.596.762l-2.173.478a1.75 1.75 0 0 0-.772.477l-1.396 1.737a.75.75 0 0 1-.95.183l-1.94-1.08a1.75 1.75 0 0 0-.93-.21l-2.222.096a.75.75 0 0 1-.762-.596l-.478-2.173a1.75 1.75 0 0 0-.477-.772L3.13 15.17a.75.75 0 0 1-.183-.95l1.08-1.94a1.75 1.75 0 0 0 .21-.93l-.096-2.222a.75.75 0 0 1 .596-.762l2.173-.478a1.75 1.75 0 0 0 .772-.477l1.396-1.737a.75.75 0 0 1 .95-.183l1.94 1.08a1.75 1.75 0 0 0 .93.21l2.222-.096Z"/></svg>`,
    image: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"/></svg>`,
    bolt: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.75a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .913-.143Z" clip-rule="evenodd"/></svg>`,
    settings: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.241-.438.613-.43.992a7.723 7.723 0 0 1 0 .255c-.008.378.137.75.43.991l1.004.827c.424.35.534.955.26 1.43l-1.298 2.247a1.125 1.125 0 0 1-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.47 6.47 0 0 1-.22.128c-.331.183-.581.495-.644.869l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.019-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 0 1-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 0 1-1.369-.49l-1.297-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.43-.991a6.932 6.932 0 0 1 0-.255c.007-.38-.138-.751-.43-.992l-1.004-.827a1.125 1.125 0 0 1-.26-1.43l1.297-2.247a1.125 1.125 0 0 1 1.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.086.22-.128.332-.183.582-.495.644-.869l.214-1.28Z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/></svg>`,
    userOutline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5"/></svg>`,
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"/></svg>`,
    palette: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.098 19.902a3.75 3.75 0 0 0 5.304 0l6.401-6.402M6.75 21A3.75 3.75 0 0 1 3 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 0 0 3.75-3.75V8.197M6.75 21h13.125c.621 0 1.125-.504 1.125-1.125v-5.25c0-.621-.504-1.125-1.125-1.125h-4.072M10.5 8.197l2.88-2.88c.438-.439 1.15-.439 1.59 0l3.712 3.713c.44.44.44 1.152 0 1.59l-2.879 2.88M6.75 17.25h.008v.008H6.75v-.008Z"/></svg>`,
    sliders: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/></svg>`,
    volume: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9.009 9.009 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"/></svg>`,
    database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M20.25 6.375c0 2.278-3.694 4.125-8.25 4.125S3.75 8.653 3.75 6.375m16.5 0c0-2.278-3.694-4.125-8.25-4.125S3.75 4.097 3.75 6.375m16.5 0v11.25c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125V6.375m16.5 0v3.75m-16.5-3.75v3.75m16.5 0v3.75C20.25 16.153 16.556 18 12 18s-8.25-1.847-8.25-4.125v-3.75m16.5 0c0 2.278-3.694 4.125-8.25 4.125s-8.25-1.847-8.25-4.125"/></svg>`,
    sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z"/></svg>`,
    moon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 0 0 9.002-5.998Z"/></svg>`,
    sun: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-4.773-4.227-1.591 1.591M5.25 12H3m4.227-4.773L5.636 5.636M15.75 12a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"/></svg>`,
    googleDrive: `<svg viewBox="0 0 87.3 78" class="w-5 h-5 shrink-0" aria-hidden="true"><path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da"/><path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0-1.2 4.5h27.5z" fill="#00ac47"/><path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.502l5.852 11.5z" fill="#ea4335"/><path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d"/><path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc"/><path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00"/></svg>`,
    codeTag: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5"/></svg>`,
    linkChain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" class="w-3.5 h-3.5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5"/></svg>`,
    googleLogo: `<svg viewBox="0 0 24 24" class="w-5 h-5 shrink-0" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.55-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3.01h3.87c2.26-2.08 3.56-5.15 3.56-8.66Z"/><path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.91l-3.87-3.01c-1.07.72-2.45 1.14-4.08 1.14-3.14 0-5.8-2.12-6.75-4.97H1.25v3.1A12 12 0 0 0 12 24Z"/><path fill="#FBBC05" d="M5.25 14.25A7.2 7.2 0 0 1 4.87 12c0-.78.14-1.54.38-2.25v-3.1H1.25a12 12 0 0 0 0 10.7l4-3.1Z"/><path fill="#EA4335" d="M12 4.78c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.23 0 12 0A12 12 0 0 0 1.25 6.65l4 3.1C6.2 6.9 8.86 4.78 12 4.78Z"/></svg>`,
    mail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"/></svg>`,
    hourglass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3.75h10.5M6.75 20.25h10.5M8.25 3.75v3.364c0 1.242.593 2.41 1.596 3.144L12 12l2.154-1.742a3.9 3.9 0 0 0 1.596-3.144V3.75M8.25 20.25v-3.364c0-1.242.593-2.41 1.596-3.144L12 12l2.154 1.742a3.9 3.9 0 0 1 1.596 3.144v3.364"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15"/></svg>`,
    editPen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0"/></svg>`,
    gripDots: `<svg viewBox="0 0 16 16" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><circle cx="5.5" cy="3.2" r="1.15"/><circle cx="10.5" cy="3.2" r="1.15"/><circle cx="5.5" cy="8" r="1.15"/><circle cx="10.5" cy="8" r="1.15"/><circle cx="5.5" cy="12.8" r="1.15"/><circle cx="10.5" cy="12.8" r="1.15"/></svg>`,
    paperclip: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m18.375 12.739-7.693 7.693a4.5 4.5 0 0 1-6.364-6.364l10.94-10.94A3 3 0 1 1 19.5 7.372L8.552 18.32m.009-.01-.01.01m5.699-9.941-7.81 7.81a1.5 1.5 0 0 0 2.112 2.13"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5"/></svg>`,
    chevronUp: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="m4.5 15.75 7.5-7.5 7.5 7.5"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5"/></svg>`,
    starOutline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z"/></svg>`,
    gradCapOutline: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-7 h-7 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/></svg>`,
    bookmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0 1 11.186 0Z"/></svg>`,
    bookmarkFilled: `<svg viewBox="0 0 24 24" fill="currentColor" class="w-4 h-4 shrink-0" aria-hidden="true"><path fill-rule="evenodd" d="M6.32 2.577a49.255 49.255 0 0 1 11.36 0c1.497.174 2.57 1.46 2.57 2.93V21a.75.75 0 0 1-1.085.67L12 18.089l-7.165 3.583A.75.75 0 0 1 3.75 21V5.507c0-1.47 1.073-2.756 2.57-2.93Z" clip-rule="evenodd"/></svg>`,
    bookOpen: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"/></svg>`,
    bus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-4 h-4 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v9.25A2.25 2.25 0 0 1 17.75 18H6.25A2.25 2.25 0 0 1 4 15.75V6.5ZM4 11h16M7.5 18v1.5M16.5 18v1.5M7.5 14.5h.01M16.5 14.5h.01"/></svg>`,
    globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 0 1 3 12c0-1.605.42-3.113 1.157-4.418"/></svg>`,
    chartBar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" class="w-5 h-5 shrink-0" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z"/></svg>`,
    moreDots: `<svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20" class="w-5 h-5 shrink-0" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>`,
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatExamQuestionHtml(raw) {
    let out = escapeHtml(String(raw ?? '').replace(/\r\n?/g, '\n'));
    // Allow only strictly safe, attribute-free inline formatting tags (up to 2 nesting levels)
    for (let pass = 0; pass < 2; pass++) {
      out = out.replace(/&lt;(u|b|i|em|strong)&gt;([\s\S]*?)&lt;\/\1&gt;/gi, (_, tag, inner) => {
        const t = String(tag).toLowerCase();
        return `<${t}>${inner}</${t}>`;
      });
    }
    out = out.replace(/&lt;br\s*\/?&gt;/gi, '<br>');

    if (!out.includes('\n')) return out;

    const lines = out.split('\n');
    const tokens = lines.map((line) => {
      const trimmed = line.trim();
      const orderMatch = trimmed.match(/^([a-f])[.)]\s+(.+)$/);
      if (orderMatch) {
        return {
          isBlock: true,
          html: `<div class="exam-order-line"><span class="exam-order-badge">${orderMatch[1]}.</span><span class="exam-order-text">${orderMatch[2]}</span></div>`,
        };
      }
      const citeMatch = trimmed.match(
        /^(?:<(?:i|em)>)?(\[(?:Adapted|Source|Nguồn)[^\]]*\])_?(?:<\/(?:i|em)>)?$/i
      );
      if (citeMatch) {
        return {
          isBlock: true,
          html: `<div class="exam-source-cite">${citeMatch[1]}</div>`,
        };
      }
      return {
        isBlock: false,
        isEmpty: trimmed === '',
        html: line,
      };
    });

    // Drop leading/trailing empty lines and empty lines adjacent to block elements so no stray <br> hugs divs
    const filtered = [];
    for (let i = 0; i < tokens.length; i++) {
      const tok = tokens[i];
      if (tok.isBlock || !tok.isEmpty) {
        filtered.push(tok);
        continue;
      }
      let left = i - 1;
      while (left >= 0 && !tokens[left].isBlock && tokens[left].isEmpty) left--;
      let right = i + 1;
      while (right < tokens.length && !tokens[right].isBlock && tokens[right].isEmpty) right++;
      if (left >= 0 && right < tokens.length && !tokens[left].isBlock && !tokens[right].isBlock) {
        filtered.push(tok);
      }
    }

    let result = '';
    for (let i = 0; i < filtered.length; i++) {
      const cur = filtered[i];
      if (i > 0) {
        const prev = filtered[i - 1];
        if (!prev.isBlock && !cur.isBlock) {
          result += '<br>';
        }
      }
      result += cur.html;
    }
    return result;
  }

  function formatExamPassageHtml(raw) {
    return formatExamQuestionHtml(raw).replace(
      /\((\d{1,2})\)[ \t]*(_{2,}|\.{4,}|…{2,})/g,
      '<span class="exam-cloze-blank">($1) ______</span>'
    );
  }

  function sanitizeHtmlFragment(rawHtml) {
    const src = String(rawHtml || '');
    if (!src) return '';
    if (typeof DOMParser !== 'function') {
      return escapeHtml(src);
    }
    try {
      const doc = new DOMParser().parseFromString(src, 'text/html');
      const blockedTags = new Set([
        'SCRIPT',
        'IFRAME',
        'OBJECT',
        'EMBED',
        'STYLE',
        'LINK',
        'META',
        'BASE',
        'FORM',
        'INPUT',
        'BUTTON',
        'TEXTAREA',
        'SELECT',
        'SVG',
        'MATH',
        'TEMPLATE',
        'NOSCRIPT',
      ]);
      const walk = (node) => {
        const children = Array.from(node.childNodes || []);
        for (const child of children) {
          if (child.nodeType === 1) {
            const tag = String(child.tagName || '').toUpperCase();
            if (blockedTags.has(tag)) {
              child.remove();
              continue;
            }
            const attrs = Array.from(child.attributes || []);
            for (const attr of attrs) {
              const name = String(attr.name || '').toLowerCase();
              const val = String(attr.value || '').trim();
              if (name.startsWith('on') || name === 'srcdoc' || name === 'formaction' || name === 'style') {
                child.removeAttribute(attr.name);
                continue;
              }
              if (name === 'href' || name === 'src' || name === 'xlink:href' || name === 'action') {
                const normalized = val.replace(/[\u0000-\u0020]+/g, '').toLowerCase();
                if (
                  normalized.startsWith('javascript:') ||
                  normalized.startsWith('vbscript:') ||
                  normalized.startsWith('data:text/html') ||
                  normalized.startsWith('data:application/xhtml') ||
                  normalized.startsWith('data:image/svg')
                ) {
                  child.removeAttribute(attr.name);
                } else if (name === 'href') {
                  if (/^(https?:|mailto:|#)/i.test(val)) {
                    child.setAttribute('rel', 'noopener noreferrer');
                    child.setAttribute('target', '_blank');
                  } else {
                    child.removeAttribute(attr.name);
                  }
                } else if (name === 'src') {
                  if (!/^(https?:|\/|data:image\/(png|jpe?g|gif|webp);base64,)/i.test(val)) {
                    child.removeAttribute(attr.name);
                  }
                } else {
                  child.removeAttribute(attr.name);
                }
              }
            }
            walk(child);
          }
        }
      };
      walk(doc.body);
      return doc.body.innerHTML;
    } catch (_) {
      return escapeHtml(src);
    }
  }

  const GRADE_PAGE_SIZE = 50;

  function getScoreToneClass(score) {
    const num = Number(score);
    if (!Number.isFinite(num)) return 'score-low';
    if (num >= 8) return 'score-good';
    if (num >= 5) return 'score-pass';
    return 'score-low';
  }

  function formatScoreVi(val) {
    const num = Number(val);
    return (Number.isFinite(num) ? num : 0).toFixed(1).replace('.', ',');
  }

  function formatScore(val) {
    return formatScoreVi(val);
  }

  function getToastDedupeKey(message, type) {
    const msg = String(message || '').trim();
    if (msg.startsWith('Đã chuyển sang gam màu')) return 'theme';
    if (msg.startsWith('Đã đổi sang ảnh nền')) return 'hero-bg';
    if (msg.startsWith('Đã bật nền ảnh') || msg.startsWith('Đã tắt nền ảnh')) return 'workspace-bg';
    if (msg.includes('giao diện Nền tối') || msg.includes('giao diện Nền sáng')) return 'color-mode';
    if (msg.includes('thanh điều hướng')) return 'sidebar-mode';
    if (msg.includes('giảm chuyển động') || msg.includes('hiệu ứng chuyển động')) return 'reduced-motion';
    if (msg.startsWith('Đã chọn giọng đọc')) return 'tts-accent';
    if (msg.startsWith('Đã chỉnh tốc độ đọc')) return 'tts-rate';
    if (msg.startsWith('Đang phát giọng đọc')) return 'tts-play';
    if (msg.startsWith('Đã mở đáp án') || msg.startsWith('Đã khóa đáp án')) return 'exam-reveal';
    return `${type}:${msg}`;
  }

  function showToast(message, type = 'info') {
    const root = document.getElementById('toast-root');
    if (!root) return;
    root.classList.add('pointer-events-none');
    const colors = {
      success: 'bg-emerald-700 text-white border border-emerald-600',
      error: 'bg-rose-700 text-white border border-rose-600',
      warning: 'bg-amber-600 text-white border border-amber-500',
      info: 'bg-slate-900 text-white border border-slate-700',
    };
    const key = getToastDedupeKey(message, type);
    Array.from(root.querySelectorAll('.toast-item')).forEach((existing) => {
      if (existing.getAttribute('data-toast-key') === key) {
        if (existing._dismissTimer) clearTimeout(existing._dismissTimer);
        if (existing._removeTimer) clearTimeout(existing._removeTimer);
        existing.remove();
      }
    });
    while (root.children.length >= 2) {
      const oldest = root.firstElementChild;
      if (!oldest) break;
      if (oldest._dismissTimer) clearTimeout(oldest._dismissTimer);
      if (oldest._removeTimer) clearTimeout(oldest._removeTimer);
      oldest.remove();
    }
    const el = document.createElement('div');
    el.className = `toast-item pointer-events-none ${colors[type] || colors.info}`;
    el.setAttribute('data-toast-key', key);
    el.textContent = message;
    root.appendChild(el);
    const duration = type === 'error' ? 2600 : 2200;
    el._dismissTimer = setTimeout(() => {
      el.style.opacity = '0';
      el._removeTimer = setTimeout(() => el.remove(), 220);
    }, duration);
  }

  function openModal(title, bodyHtml, maxWidth = 'max-w-2xl', options = {}) {
    const root = document.getElementById('modal-root');
    if (!root) return;
    if (activeModalEscapeHandler) {
      document.removeEventListener('keydown', activeModalEscapeHandler);
      activeModalEscapeHandler = null;
    }
    if (typeof activeModalCleanup === 'function') {
      try {
        activeModalCleanup();
      } catch (_) {}
      activeModalCleanup = null;
    }
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    root.className = 'relative z-[70]';
    const bodyClass = options && typeof options.bodyClass === 'string' ? options.bodyClass : 'p-4 sm:p-6 overflow-y-auto';
    const panelClass = options && typeof options.panelClass === 'string' ? options.panelClass : '';
    const headerHidden = Boolean(options && options.headerHidden);
    const dialogLabelAttr = headerHidden
      ? `aria-label="${escapeHtml(title || 'Hộp thoại')}"`
      : 'aria-labelledby="modal-dialog-title"';
    const headerHtml = headerHidden
      ? ''
      : `
          <div class="flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 sm:py-4 border-b border-slate-200 bg-paper-surface shrink-0">
            <h3 id="modal-dialog-title" class="text-base sm:text-lg font-extrabold text-ink-navy font-display min-w-0 break-words">${escapeHtml(title)}</h3>
            <button type="button" id="modal-close-btn" class="w-9 h-9 shrink-0 rounded-full hover:bg-slate-200 flex items-center justify-center text-ink-muted font-bold cursor-pointer" aria-label="Đóng">✕</button>
          </div>
        `;
    root.innerHTML = `
      <div class="fixed inset-0 z-[70] flex items-center justify-center modal-backdrop-veil p-2.5 sm:p-4" id="modal-backdrop">
        <div class="modal-card-panel ${panelClass} w-full ${maxWidth} max-h-[90dvh] flex flex-col overflow-hidden" role="dialog" aria-modal="true" ${dialogLabelAttr}>
          ${headerHtml}
          <div class="${bodyClass}">${bodyHtml}</div>
        </div>
      </div>
    `;
    const onCloseAction = typeof options?.onClose === 'function' ? options.onClose : closeModal;
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.onclick = onCloseAction;
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) {
      backdrop.addEventListener(
        'touchmove',
        (e) => {
          if (e.target === backdrop) e.preventDefault();
        },
        { passive: false }
      );
      backdrop.onclick = (e) => {
        if (e.target.id === 'modal-backdrop') onCloseAction();
      };
    }
    activeModalEscapeHandler = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onCloseAction();
      }
    };
    document.addEventListener('keydown', activeModalEscapeHandler);
  }

  function closeModal() {
    stopSpeech();
    if (activeModalEscapeHandler) {
      document.removeEventListener('keydown', activeModalEscapeHandler);
      activeModalEscapeHandler = null;
    }
    document.documentElement.classList.remove('modal-open');
    document.body.classList.remove('modal-open');
    if (typeof activeModalCleanup === 'function') {
      const fn = activeModalCleanup;
      activeModalCleanup = null;
      try {
        fn();
      } catch (_) {}
    }
    const root = document.getElementById('modal-root');
    if (root) root.innerHTML = '';
  }

  function openConfirmModal({
    title = 'Xác nhận thao tác',
    message = '',
    confirmLabel = 'Xác nhận',
    cancelLabel = 'Hủy',
    danger = false,
    onConfirm,
    onCancel,
  }) {
    const okBtnClass = danger
      ? 'bg-rose-600 hover:bg-rose-700 text-white'
      : 'btn-cobalt';
    const handleCancel = () => {
      closeModal();
      if (typeof onCancel === 'function') onCancel();
    };
    openModal(
      title,
      `
        <div class="space-y-5 min-w-0">
          <p class="text-sm text-ink-navy leading-relaxed break-words">${escapeHtml(message)}</p>
          <div class="flex flex-col-reverse sm:flex-row gap-3 justify-end">
            <button type="button" id="btn-confirm-modal-cancel" class="btn-quiet px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${escapeHtml(cancelLabel)}
            </button>
            <button type="button" id="btn-confirm-modal-ok" class="${okBtnClass} px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold inline-flex items-center justify-center w-full sm:w-auto cursor-pointer">
              ${escapeHtml(confirmLabel)}
            </button>
          </div>
        </div>
      `,
      'max-w-md',
      { onClose: handleCancel }
    );
    const cancelBtn = document.getElementById('btn-confirm-modal-cancel');
    if (cancelBtn) cancelBtn.onclick = handleCancel;
    const closeBtn = document.getElementById('modal-close-btn');
    if (closeBtn) closeBtn.onclick = handleCancel;
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) {
      backdrop.onclick = (e) => {
        if (e.target.id === 'modal-backdrop') handleCancel();
      };
    }
    const okBtn = document.getElementById('btn-confirm-modal-ok');
    let confirmed = false;
    if (okBtn) {
      okBtn.onclick = async () => {
        if (confirmed) return;
        confirmed = true;
        okBtn.disabled = true;
        closeModal();
        if (typeof onConfirm === 'function') {
          await onConfirm();
        }
      };
    }
  }

  function isCoarsePointer() {
    return Boolean(global.matchMedia && global.matchMedia('(pointer: coarse)').matches);
  }

  // --- Dual Theme Engine & Settings Modal ---
  function isValidThemeId(id) {
    return THEME_OPTIONS.some((t) => t.id === id);
  }

  function readThemePrefs() {
    if (isStorageConsentDeclined()) {
      return inMemoryThemePrefs
        ? {
            activeFallback: isValidThemeId(inMemoryThemePrefs.activeFallback)
              ? inMemoryThemePrefs.activeFallback
              : 'cobalt',
            byUser: { ...(inMemoryThemePrefs.byUser || {}) },
            userChosen: Boolean(inMemoryThemePrefs.userChosen),
          }
        : { activeFallback: 'cobalt', byUser: {}, userChosen: false };
    }
    try {
      const raw = localStorage.getItem(THEME_STORAGE_KEY);
      if (!raw) return { activeFallback: 'cobalt', byUser: {}, userChosen: false };
      const parsed = JSON.parse(raw);
      const fallback = isValidThemeId(parsed?.activeFallback) ? parsed.activeFallback : 'cobalt';
      const byUser = {};
      if (parsed?.byUser && typeof parsed.byUser === 'object') {
        Object.keys(parsed.byUser).forEach((k) => {
          if (isValidThemeId(parsed.byUser[k])) {
            byUser[String(k).toUpperCase()] = parsed.byUser[k];
          }
        });
      }
      return { activeFallback: fallback, byUser, userChosen: Boolean(parsed?.userChosen) };
    } catch (_) {
      return { activeFallback: 'cobalt', byUser: {}, userChosen: false };
    }
  }

  function writeThemePrefs(prefs) {
    inMemoryThemePrefs = {
      activeFallback: isValidThemeId(prefs?.activeFallback) ? prefs.activeFallback : 'cobalt',
      byUser: { ...(prefs?.byUser || {}) },
      userChosen: Boolean(prefs?.userChosen),
    };
    if (isStorageConsentDeclined()) return;
    try {
      localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(prefs));
    } catch (_) {}
  }

  function isTeacherOwnerMode() {
    return Boolean(appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent);
  }

  function resolvePreferredTheme() {
    if (isTeacherOwnerMode()) {
      return 'crimson';
    }
    const prefs = readThemePrefs();
    if (prefs.userChosen && isValidThemeId(prefs.activeFallback)) {
      return prefs.activeFallback;
    }
    const userCode = appState.currentUser?.code ? String(appState.currentUser.code).toUpperCase() : '';
    if (userCode && isValidThemeId(prefs.byUser[userCode])) {
      return prefs.byUser[userCode];
    }
    if (userCode && !isTeacherOwnerMode()) {
      const classDefault = appState.data?.classInfo?.defaultTheme;
      if (isValidThemeId(classDefault)) {
        return classDefault;
      }
    }
    return isValidThemeId(prefs.activeFallback) ? prefs.activeFallback : 'cobalt';
  }

  function applyDomTheme(themeId) {
    const next = isValidThemeId(themeId) ? themeId : 'cobalt';
    appState.theme = next;
    document.documentElement.setAttribute('data-theme', next);
    return next;
  }

  function syncAndApplyUserTheme() {
    const resolved = resolvePreferredTheme();
    if (!isTeacherOwnerMode()) {
      const prefs = readThemePrefs();
      const userCode = appState.currentUser?.code ? String(appState.currentUser.code).toUpperCase() : '';
      let changed = false;
      if (prefs.activeFallback !== resolved) {
        prefs.activeFallback = resolved;
        changed = true;
      }
      if (userCode && prefs.byUser[userCode] !== resolved) {
        prefs.byUser[userCode] = resolved;
        changed = true;
      }
      if (changed) {
        writeThemePrefs(prefs);
      }
    }
    return applyDomTheme(resolved);
  }

  function setUserTheme(themeId, opts = {}) {
    const teacherOwner = isTeacherOwnerMode();
    const enforcedTheme = teacherOwner ? 'crimson' : themeId;
    const next = applyDomTheme(enforcedTheme);
    if (!teacherOwner) {
      const prefs = readThemePrefs();
      prefs.activeFallback = next;
      prefs.userChosen = true;
      const userCode = appState.currentUser?.code ? String(appState.currentUser.code).toUpperCase() : '';
      if (userCode) {
        prefs.byUser[userCode] = next;
      }
      writeThemePrefs(prefs);
    }
    if (!opts.skipRender) {
      render();
    }
    if (opts.reopenModal) {
      openSettingsModal(null, { preserveUi: true });
    }
    if (!opts.silent) {
      const themeObj = THEME_OPTIONS.find((t) => t.id === next);
      showToast(`Đã chuyển sang gam màu ${themeObj ? themeObj.name : next}.`, 'success');
    }
  }

  const SETTINGS_SECTION_ALIASES = {
    study: 'audio',
    system: 'data',
  };

  const SETTINGS_SECTION_TITLES = {
    account: 'Thông tin cá nhân',
    appearance: 'Giao diện & Màu sắc',
    display: 'Hiển thị & Bố cục',
    audio: 'Âm thanh & Giọng đọc',
    exam: 'Phòng thi Trắc nghiệm',
    classinfo: 'Lớp học & Lịch giảng',
    data: 'Sao lưu & Đồng bộ',
    legal: 'Chính sách & Điều khoản',
    guide: 'Hướng dẫn & Trợ giúp',
  };

  const VIETNAM_PROVINCES = [
    'TP. Hà Nội',
    'TP. Hồ Chí Minh',
    'TP. Hải Phòng',
    'TP. Đà Nẵng',
    'TP. Cần Thơ',
    'TP. Huế',
    'An Giang',
    'Bắc Ninh',
    'Cà Mau',
    'Cao Bằng',
    'Đắk Lắk',
    'Điện Biên',
    'Đồng Nai',
    'Đồng Tháp',
    'Gia Lai',
    'Hà Tĩnh',
    'Hưng Yên',
    'Khánh Hòa',
    'Lai Châu',
    'Lâm Đồng',
    'Lạng Sơn',
    'Lào Cai',
    'Nghệ An',
    'Ninh Bình',
    'Phú Thọ',
    'Quảng Ngãi',
    'Quảng Ninh',
    'Quảng Trị',
    'Sơn La',
    'Tây Ninh',
    'Thái Nguyên',
    'Thanh Hóa',
    'Tuyên Quang',
    'Vĩnh Long',
  ];

  function getActiveAccountProfile(currentUser) {
    if (!currentUser) return null;
    const isTeacher = currentUser.role === 'teacher' && !appState.previewingAsStudent;
    const codeUpper = String(currentUser.code || '').trim().toUpperCase();
    let rec = null;
    if (isTeacher && appState.data?.teacherAccount && typeof appState.data.teacherAccount === 'object') {
      rec = appState.data.teacherAccount;
    } else if (Array.isArray(appState.data?.students)) {
      rec = appState.data.students.find((s) => String(s.code || '').trim().toUpperCase() === codeUpper) || null;
    }
    const cb = rec?.claimedBy && typeof rec.claimedBy === 'object' ? rec.claimedBy : {};
    const socialId = String(cb.socialId || '').trim();
    const pick = (k, fb = '') => {
      if (rec && Object.prototype.hasOwnProperty.call(rec, k) && rec[k] !== undefined && rec[k] !== null) {
        return String(rec[k]).trim();
      }
      if (Object.prototype.hasOwnProperty.call(currentUser, k) && currentUser[k] !== undefined && currentUser[k] !== null) {
        return String(currentUser[k]).trim();
      }
      return String(fb || '').trim();
    };
    return {
      name: pick('name', currentUser.name || currentUser.code || ''),
      avatarUrl: pick('avatarUrl', cb.avatarUrl || ''),
      email: pick('email', socialId.includes('@') ? socialId : ''),
      dob: pick('dob', ''),
      gender: pick('gender', ''),
      province: pick('province', ''),
      phone: pick('phone', ''),
      facebook: pick('facebook', ''),
      school: pick('school', ''),
      bio: pick('bio', ''),
    };
  }

  function normalizeSettingsSection(section, isTeacherOwner) {
    const mapped = SETTINGS_SECTION_ALIASES[section] || section;
    if (!Object.prototype.hasOwnProperty.call(SETTINGS_SECTION_TITLES, mapped)) return null;
    if (!appState.currentUser && (mapped === 'account' || mapped === 'exam')) return 'appearance';
    if (mapped === 'classinfo' && !(isTeacherOwner && appState.data)) return 'data';
    return mapped;
  }

  function normalizeViSearch(str) {
    return String(str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function getHeroBgClass() {
    return 'hero-bus-bg';
  }

  function buildSettingsContext() {
    const isTeacherOwner = isTeacherOwnerMode();
    const activeTheme = applyDomTheme(appState.theme || resolvePreferredTheme());
    const visibleOptions = THEME_OPTIONS;
    const classDefaultId = isValidThemeId(appState.data?.classInfo?.defaultTheme)
      ? appState.data.classInfo.defaultTheme
      : 'emerald';
    const userSettings = applyUserSettingsToDom();
    const currentUser = appState.currentUser;
    const accountName = currentUser ? currentUser.name || currentUser.code || 'Khách' : 'Khách';
    const accountSub = currentUser
      ? isTeacherOwner
        ? `${currentUser.code || 'COMAI'} · Giáo viên`
        : currentUser.className
        ? `Mã ${currentUser.code || ''} · Lớp ${currentUser.className}`
        : `Mã ${currentUser.code || ''} · Chưa phân lớp`
      : 'Chế độ Khách';
    const heroBgMode = 'bus';
    const isCampus = false;
    const activeThemeObj = THEME_OPTIONS.find((t) => t.id === activeTheme) || THEME_OPTIONS[0];
    const shortThemeMap = { cobalt: 'Xanh Đại Dương', emerald: 'Ngọc Lục Bảo', crimson: 'Hồng Ngọc' };
    const colorModeLabel = userSettings.colorMode === 'dark' ? 'Tối' : 'Sáng';
    const themeShortLabel = shortThemeMap[activeTheme] || activeThemeObj.name;
    const fontScaleLabel =
      userSettings.fontScale === 'xlarge' ? '112%' : userSettings.fontScale === 'large' ? '106%' : '100%';
    const accentLabel = userSettings.ttsAccent === 'en-GB' ? 'Anh' : 'Mỹ';
    const examSummary = userSettings.examAutoAdvance
      ? 'Tự chuyển'
      : userSettings.examConfirmSubmit
      ? 'Nhắc trống'
      : 'Nộp nhanh';

    return {
      isTeacherOwner,
      activeTheme,
      visibleOptions,
      classDefaultId,
      userSettings,
      currentUser,
      accountName,
      accountSub,
      heroBgMode,
      isCampus,
      activeThemeObj,
      themeShortLabel,
      colorModeLabel,
      fontScaleLabel,
      accentLabel,
      examSummary,
    };
  }

  function renderSettingsOptionRow({
    label,
    desc = '',
    controlHtml = '',
    stack = false,
    metaExtra = '',
    rowClass = '',
  }) {
    return `
      <div class="settings-option-row ${stack ? 'settings-option-row--stack' : ''} ${rowClass}">
        <div class="settings-option-text">
          ${metaExtra}
          <span class="settings-option-label">${label}</span>
          ${desc ? `<span class="settings-option-desc">${desc}</span>` : ''}
        </div>
        ${controlHtml}
      </div>
    `;
  }

  function renderColorModeRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Chế độ nền',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          <button type="button" data-set-color-mode="light" class="settings-pill-btn ${
            userSettings.colorMode !== 'dark' ? 'is-active' : ''
          }">
            ${ICONS.sun} <span>Nền sáng</span>
          </button>
          <button type="button" data-set-color-mode="dark" class="settings-pill-btn ${
            userSettings.colorMode === 'dark' ? 'is-active' : ''
          }">
            ${ICONS.moon} <span>Nền tối</span>
          </button>
        </div>
      `,
    });
  }

  function renderThemeRow(ctx, metaExtra = '') {
    const { activeTheme, visibleOptions, isTeacherOwner } = ctx;
    if (isTeacherOwner) {
      const crimsonOpt = THEME_OPTIONS.find((t) => t.id === 'crimson') || { name: 'Hồng Ngọc', primary: '#B41625' };
      return renderSettingsOptionRow({
        label: 'Gam màu chủ đạo (Giáo viên)',
        stack: true,
        metaExtra,
        controlHtml: `
          <div class="settings-swatch-grid">
            <div class="settings-swatch-btn is-active" aria-disabled="true">
              <span class="settings-swatch-dot" style="background:${crimsonOpt.primary};"></span>
              <span class="settings-swatch-name">${escapeHtml(crimsonOpt.name)} (Cố định)</span>
              <span class="settings-swatch-check">${ICONS.check}</span>
            </div>
          </div>
        `,
      });
    }
    return renderSettingsOptionRow({
      label: 'Gam màu chủ đạo',
      stack: true,
      metaExtra,
      controlHtml: `
        <div class="settings-swatch-grid">
          ${visibleOptions
            .map((opt) => {
              const isSelected = opt.id === activeTheme;
              return `
                <button type="button" data-choose-theme="${opt.id}" class="settings-swatch-btn ${
                  isSelected ? 'is-active' : ''
                }" aria-pressed="${isSelected ? 'true' : 'false'}">
                  <span class="settings-swatch-dot" style="background:${opt.primary};"></span>
                  <span class="settings-swatch-name">${escapeHtml(opt.name)}</span>
                  ${isSelected ? `<span class="settings-swatch-check">${ICONS.check}</span>` : ''}
                </button>
              `;
            })
            .join('')}
        </div>
      `,
    });
  }

  function renderFontScaleRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Cỡ chữ hiển thị',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          ${[
            { id: 'normal', label: '100%' },
            { id: 'large', label: '106%' },
            { id: 'xlarge', label: '112%' },
          ]
            .map(
              (f) => `
              <button type="button" data-set-font-scale="${f.id}" class="settings-pill-btn ${
                userSettings.fontScale === f.id ? 'is-active' : ''
              }">${f.label}</button>
            `
            )
            .join('')}
        </div>
      `,
    });
  }

  function renderSidebarDefaultRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Thanh menu trái',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          <button type="button" data-set-sidebar-default="0" class="settings-pill-btn ${
            !userSettings.sidebarDefaultExpanded ? 'is-active' : ''
          }">Thu gọn</button>
          <button type="button" data-set-sidebar-default="1" class="settings-pill-btn ${
            userSettings.sidebarDefaultExpanded ? 'is-active' : ''
          }">Mở rộng</button>
        </div>
      `,
    });
  }

  function renderHeroBgRow() {
    return '';
  }

  function renderWorkspaceBgToggleRow(userSettings = readUserSettings(), metaExtra = '') {
    const enabled = userSettings?.workspaceBgEnabled !== false;
    return renderSettingsOptionRow({
      rowClass: 'settings-item-row',
      label: 'Nền ảnh đồi cỏ trong lớp học',
      desc: 'Hiển thị hình nền đồi cỏ dịu mắt bên trong lớp học (khi tắt sẽ dùng nền màu trơn mặc định)',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          <span class="settings-badge">${enabled ? 'Đang bật' : 'Nền mặc định'}</span>
          <button
            type="button"
            id="toggle-workspace-bg"
            class="settings-switch ${enabled ? 'is-on' : ''}"
            role="switch"
            aria-checked="${enabled ? 'true' : 'false'}"
            aria-label="Nền ảnh đồi cỏ trong lớp học"
          ></button>
        </div>
      `,
    });
  }

  function renderReducedMotionRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Giảm hiệu ứng động',
      metaExtra,
      controlHtml: `
        <button type="button" id="toggle-reduced-motion" class="settings-switch ${
          userSettings.reducedMotion ? 'is-on' : ''
        }" role="switch" aria-checked="${userSettings.reducedMotion ? 'true' : 'false'}" aria-label="Giảm hiệu ứng động"></button>
      `,
    });
  }

  function renderTtsAccentRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Giọng đọc Tiếng Anh',
      desc: 'Áp dụng khi bấm nghe phát âm từ vựng hoặc câu mẫu.',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          <button type="button" data-set-tts-accent="en-US" class="settings-pill-btn ${
            userSettings.ttsAccent === 'en-US' ? 'is-active' : ''
          }">Anh - Mỹ</button>
          <button type="button" data-set-tts-accent="en-GB" class="settings-pill-btn ${
            userSettings.ttsAccent === 'en-GB' ? 'is-active' : ''
          }">Anh - Anh</button>
          <div class="settings-tts-actions">
            <button type="button" id="btn-test-tts" class="settings-pill-btn settings-pill-action" title="Nghe thử mẫu">
              ${ICONS.play} <span>Nghe thử</span>
            </button>
            <button type="button" id="btn-stop-test-tts" class="settings-pill-btn" title="Dừng đọc">Dừng</button>
          </div>
        </div>
      `,
    });
  }

  function renderTtsRateRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    const currentRate = normalizeTtsRate(userSettings.ttsRate);
    return renderSettingsOptionRow({
      label: 'Tốc độ đọc',
      desc: 'Điều chỉnh tốc độ đọc chậm (0.6x), chuẩn (1.0x) hoặc nhanh (1.6x).',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          ${TTS_RATE_CHOICES
            .map(
              (r) => `
              <button type="button" data-set-tts-rate="${r}" class="settings-pill-btn ${
                currentRate === r ? 'is-active' : ''
              }">${formatTtsRateLabel(r)}</button>
            `
            )
            .join('')}
        </div>
      `,
    });
  }

  function renderExamAutoAdvanceRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Tự chuyển câu khi chọn đáp án',
      desc: 'Tự động cuộn sang câu tiếp theo ngay sau khi chọn đáp án trắc nghiệm.',
      metaExtra,
      controlHtml: `
        <button type="button" id="toggle-exam-auto-advance" class="settings-switch ${
          userSettings.examAutoAdvance ? 'is-on' : ''
        }" role="switch" aria-checked="${userSettings.examAutoAdvance ? 'true' : 'false'}" aria-label="Tự chuyển câu khi chọn đáp án"></button>
      `,
    });
  }

  function renderExamConfirmSubmitRow(ctx, metaExtra = '') {
    const { userSettings } = ctx;
    return renderSettingsOptionRow({
      label: 'Xác nhận nếu còn câu bỏ trống',
      desc: 'Nhắc kiểm tra lại trước khi nộp bài nếu vẫn còn câu chưa trả lời.',
      metaExtra,
      controlHtml: `
        <button type="button" id="toggle-exam-confirm-submit" class="settings-switch ${
          userSettings.examConfirmSubmit ? 'is-on' : ''
        }" role="switch" aria-checked="${userSettings.examConfirmSubmit ? 'true' : 'false'}" aria-label="Xác nhận nếu còn câu bỏ trống"></button>
      `,
    });
  }

  function renderBackupJsonRow(metaExtra = '') {
    return renderSettingsOptionRow({
      label: 'Tệp sao lưu toàn hệ thống (.json)',
      metaExtra,
      controlHtml: `
        <div class="settings-pill-group">
          <button type="button" id="btn-settings-export-json" class="settings-pill-btn">
            ${ICONS.doc} <span>Xuất .json</span>
          </button>
          <label class="settings-pill-btn">
            ${ICONS.upload} <span>Khôi phục</span>
            <input type="file" id="input-settings-import-json" accept="application/json,.json" class="hidden" />
          </label>
        </div>
      `,
    });
  }

  function renderSyncNowRow(metaExtra = '') {
    const hasSession = Boolean(appState.sessionToken);
    return renderSettingsOptionRow({
      label: 'Đồng bộ dữ liệu máy chủ',
      desc: hasSession ? '' : 'Cần đăng nhập tài khoản lớp học để đồng bộ đám mây.',
      metaExtra,
      controlHtml: `
        <button type="button" id="btn-settings-sync-now" class="settings-pill-btn" ${
          !hasSession ? 'disabled' : ''
        }>
          Đồng bộ ngay
        </button>
      `,
    });
  }

  function renderResetPrefsRow(metaExtra = '', useId = true) {
    return renderSettingsOptionRow({
      label: 'Khôi phục cài đặt mặc định',
      metaExtra,
      controlHtml: `
        <button type="button" ${useId ? 'id="btn-settings-reset-prefs"' : ''} data-reset-prefs="1" class="settings-pill-btn">
          Đặt lại
        </button>
      `,
    });
  }

  function renderSettingsAppearanceSection(ctx) {
    return `
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${renderColorModeRow(ctx)}
          ${renderThemeRow(ctx)}
          ${renderWorkspaceBgToggleRow(ctx.userSettings)}
        </div>
      </div>
    `;
  }

  function renderSettingsDisplaySection(ctx) {
    return `
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${renderFontScaleRow(ctx)}
          ${ctx.currentUser ? renderSidebarDefaultRow(ctx) : ''}
          ${renderWorkspaceBgToggleRow(ctx.userSettings)}
          ${renderReducedMotionRow(ctx)}
        </div>
      </div>
    `;
  }

  function renderSettingsAudioSection(ctx) {
    return `
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${renderTtsAccentRow(ctx)}
          ${renderTtsRateRow(ctx)}
        </div>
      </div>
    `;
  }

  function renderSettingsExamSection(ctx) {
    return `
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${renderExamAutoAdvanceRow(ctx)}
          ${renderExamConfirmSubmitRow(ctx)}
        </div>
      </div>
    `;
  }

  function renderSettingsAccountSection(ctx) {
    const { currentUser, accountSub } = ctx;
    if (!currentUser) {
      return `
        <div class="settings-detail-stack">
          <div class="settings-group-card settings-form-card text-center space-y-2.5">
            <div class="text-sm font-extrabold text-ink-navy font-display">Bạn đang ở chế độ Khách</div>
            <p class="text-xs text-ink-muted max-w-sm mx-auto leading-relaxed">
              Đăng nhập tài khoản để xem và chỉnh sửa thông tin cá nhân, ảnh đại diện và mật khẩu.
            </p>
            <div class="pt-1">
              <button type="button" data-settings-goto-login="1" class="btn-cobalt px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer">
                ${ICONS.login} <span>Đăng nhập tài khoản</span>
              </button>
            </div>
          </div>
        </div>
      `;
    }

    const profile = getActiveAccountProfile(currentUser) || {
      name: currentUser.name || '',
      avatarUrl: currentUser.avatarUrl || '',
      email: currentUser.email || '',
      dob: currentUser.dob || '',
      gender: currentUser.gender || '',
      province: currentUser.province || '',
      phone: currentUser.phone || '',
      facebook: currentUser.facebook || '',
      school: currentUser.school || '',
      bio: currentUser.bio || '',
    };

    const initials = getStudentInitials(profile.name || currentUser.code || 'HS');
    const avatarInnerHtml = profile.avatarUrl
      ? `<img src="${escapeHtml(profile.avatarUrl)}" alt="Ảnh đại diện của ${escapeHtml(profile.name || accountSub)}" class="profile-avatar-img" />`
      : `<span class="profile-avatar-initials" aria-hidden="true">${escapeHtml(initials)}</span>`;

    const provinceOptionsHtml = VIETNAM_PROVINCES.map((prov) => {
      const selected = profile.province === prov ? ' selected' : '';
      return `<option value="${escapeHtml(prov)}"${selected}>${escapeHtml(prov)}</option>`;
    }).join('');

    const isMale = profile.gender === 'male';
    const isFemale = profile.gender === 'female';
    const subLine = profile.email || accountSub;

    return `
      <form id="settings-account-form" class="profile-form-shell" novalidate>
        <div class="profile-hero-block">
          <div class="profile-avatar-row">
            <div id="acc-avatar-preview" class="profile-avatar-circle">
              ${avatarInnerHtml}
            </div>
            <div class="profile-avatar-actions">
              <input id="acc-avatar-input" type="file" accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp" class="sr-only" />
              <button type="button" id="btn-change-avatar" class="profile-avatar-btn cursor-pointer">
                ${ICONS.image}
                <span>Đổi ảnh đại diện</span>
                ${ICONS.chevronRight}
              </button>
              <p class="profile-avatar-hint">JPG, PNG, WEBP — tối đa 5MB.</p>
            </div>
          </div>

          <div class="profile-identity">
            <div id="acc-profile-hero-name" class="profile-display-name">${escapeHtml(profile.name || accountSub)}</div>
            <div id="acc-profile-hero-sub" class="profile-display-sub">${escapeHtml(subLine)}</div>
          </div>
        </div>

        <div id="acc-form-feedback" class="hidden text-xs font-semibold px-3 py-2.5 rounded-xl border" role="alert"></div>

        <div class="profile-fields-card">
          <div class="profile-field">
            <label for="acc-display-name" class="profile-label">Họ và tên</label>
            <input id="acc-display-name" type="text" required value="${escapeHtml(profile.name)}" placeholder="Nhập họ và tên" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-email" class="profile-label">Email</label>
            <input id="acc-email" type="email" value="${escapeHtml(profile.email)}" placeholder="Nhập địa chỉ email" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-dob" class="profile-label">Ngày sinh</label>
            <div class="profile-date-wrap">
              <input id="acc-dob" type="date" value="${escapeHtml(profile.dob)}" aria-label="Ngày sinh" class="profile-input profile-date-input" />
              <button type="button" id="btn-acc-dob-picker" class="profile-date-icon" aria-label="Chọn ngày sinh" tabindex="-1">
                ${ICONS.calendar}
              </button>
            </div>
          </div>

          <div class="profile-field">
            <span id="acc-gender-label" class="profile-label">Giới tính</span>
            <div class="profile-radio-group" role="radiogroup" aria-labelledby="acc-gender-label">
              <label for="acc-gender-male" class="profile-radio-option">
                <input id="acc-gender-male" type="radio" name="acc-gender" value="male" class="sr-only" ${isMale ? 'checked' : ''} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">Nam</span>
              </label>
              <label for="acc-gender-female" class="profile-radio-option">
                <input id="acc-gender-female" type="radio" name="acc-gender" value="female" class="sr-only" ${isFemale ? 'checked' : ''} />
                <span class="profile-radio-circle" aria-hidden="true"></span>
                <span class="profile-radio-text">Nữ</span>
              </label>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-province" class="profile-label">Tỉnh/ Thành phố</label>
            <div class="profile-select-wrap">
              <select id="acc-province" class="profile-select">
                <option value="">Chọn tỉnh/ thành phố</option>
                ${provinceOptionsHtml}
              </select>
              <span class="profile-select-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
            </div>
          </div>

          <div class="profile-field">
            <label for="acc-phone" class="profile-label">Số điện thoại</label>
            <input id="acc-phone" type="tel" value="${escapeHtml(profile.phone)}" placeholder="Nhập số điện thoại" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-facebook" class="profile-label">Facebook</label>
            <input id="acc-facebook" type="text" value="${escapeHtml(profile.facebook)}" placeholder="facebook.com/..." class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-school" class="profile-label">Trường học</label>
            <input id="acc-school" type="text" value="${escapeHtml(profile.school)}" placeholder="Nhập trường học" class="profile-input" />
          </div>

          <div class="profile-field">
            <label for="acc-bio" class="profile-label">Giới thiệu bản thân</label>
            <textarea id="acc-bio" rows="4" maxlength="500" placeholder="Viết vài dòng giới thiệu bản thân" class="profile-textarea">${escapeHtml(profile.bio)}</textarea>
          </div>
        </div>

        <details class="profile-pw-details">
          <summary class="profile-pw-summary">
            <span>Đổi mật khẩu (không bắt buộc)</span>
            <span class="profile-pw-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
          </summary>
          <div class="profile-pw-body">
            <div class="profile-field">
              <label for="acc-current-password" class="profile-label">Mật khẩu hiện tại</label>
              <input id="acc-current-password" type="password" autocomplete="current-password" placeholder="Nhập mật khẩu hiện tại" class="profile-input" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="profile-field">
                <label for="acc-new-password" class="profile-label">Mật khẩu mới</label>
                <input id="acc-new-password" type="password" autocomplete="new-password" placeholder="Tối thiểu 4 ký tự" class="profile-input" />
              </div>
              <div class="profile-field">
                <label for="acc-confirm-password" class="profile-label">Xác nhận mật khẩu mới</label>
                <input id="acc-confirm-password" type="password" autocomplete="new-password" placeholder="Nhập lại mật khẩu mới" class="profile-input" />
              </div>
            </div>
          </div>
        </details>

        <div class="profile-save-bar">
          <button type="submit" id="btn-save-account" class="btn-cobalt profile-save-btn cursor-pointer">
            Lưu thay đổi
          </button>
        </div>
      </form>
    `;
  }

  function renderSettingsClassInfoSection(ctx) {
    if (!ctx.isTeacherOwner || !appState.data) {
      return renderSettingsDataSection(ctx);
    }
    const classInfo = appState.data.classInfo || {};
    const managedClasses = getManagedClasses();
    return `
      <div class="settings-detail-stack">
        <div class="settings-group-card">
          ${renderSettingsOptionRow({
            label: 'Danh sách lớp đang dạy',
            controlHtml: `<span class="settings-badge">${escapeHtml(managedClasses.join(', ') || 'Chưa có lớp')}</span>`,
          })}
        </div>

        <div class="settings-group-label">Thông tin khóa học &amp; Lịch giảng</div>
        <form id="settings-class-info-form" class="settings-group-card settings-form-card space-y-3">
          <div class="grid grid-cols-1 gap-2.5">
            <div>
              <label for="sys-class-name" class="block text-xs font-bold text-ink-navy mb-1">Tên hệ thống / Khóa học chính</label>
              <input id="sys-class-name" type="text" required value="${escapeHtml(classInfo.className || 'Lớp Tiếng Anh THPT - Cô Mai Huỳnh')}" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
            <div>
              <label for="sys-class-schedule" class="block text-xs font-bold text-ink-navy mb-1">Lịch học &amp; Ghi chú chung</label>
              <input id="sys-class-schedule" type="text" value="${escapeHtml(classInfo.schedule || '')}" placeholder="VD: Thứ 2 - 4 - 6 (18:00 - 19:30)" class="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-sky-500" />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="btn-cobalt px-4 py-2 text-xs font-bold cursor-pointer">Lưu thông tin lớp học</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderSettingsDataSection(ctx) {
    const backupBlock =
      ctx.isTeacherOwner && appState.data
        ? `
        <div class="settings-group-label">Sao lưu dữ liệu</div>
        <div class="settings-group-card">
          ${renderBackupJsonRow()}
        </div>
      `
        : '';

    return `
      <div class="settings-detail-stack">
        ${backupBlock}

        <div class="settings-group-label">Đồng bộ &amp; Mặc định</div>
        <div class="settings-group-card">
          ${renderSyncNowRow()}
          ${renderResetPrefsRow('', true)}
        </div>
      </div>
    `;
  }

  function renderSettingsGuideSection() {
    return `
      <div class="settings-detail-stack">
        <div class="settings-group-label">Mẹo sử dụng nhanh</div>
        <div class="settings-group-card">
          ${renderSettingsOptionRow({
            label: 'Đổi màu &amp; Chế độ nền',
            desc: 'Chuyển Nền sáng / Nền tối và chọn gam màu Xanh Đại Dương, Ngọc Lục Bảo hoặc Hồng Ngọc dịu mắt.',
          })}
          ${renderSettingsOptionRow({
            label: 'Luyện nghe &amp; Phòng thi',
            desc: 'Tùy chỉnh giọng đọc Anh-Mỹ / Anh-Anh, tốc độ phát và bật tự chuyển câu khi làm trắc nghiệm.',
          })}
          ${renderSettingsOptionRow({
            label: 'Hỗ trợ tài khoản lớp học',
            desc: 'Khi cần thêm email vào lớp, xin mã tham gia hoặc đổi thông tin học sinh, hãy nhắn trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> để được hỗ trợ.',
          })}
        </div>

        <div class="settings-group-label">Khôi phục nhanh</div>
        <div class="settings-group-card">
          ${renderResetPrefsRow('', false)}
        </div>
      </div>
    `;
  }

  function renderSettingsLegalSection() {
    return `
      <div class="settings-detail-stack settings-legal-content">
        <div class="settings-group-label">Chính sách bảo mật &amp; Bảo vệ thông tin</div>
        <div class="settings-group-card">
          <div class="p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p class="settings-legal-meta">Cập nhật lần cuối: 22/11/2026 · Áp dụng cho trang web <b>msmaihuynhenglish.com</b>.</p>
            <p><b>1. Thông tin cần thiết cho việc học:</b> Trang web chỉ lưu các thông tin cơ bản để nhận diện học sinh trong lớp Tiếng Anh Cô Mai Huỳnh, gồm: họ tên, lớp học, địa chỉ email Google dùng để vào lớp, ảnh đại diện (nếu em tự chọn), điểm số bài làm và tiến độ học tập.</p>
            <p><b>2. Bảo mật &amp; Quyền riêng tư:</b> Toàn bộ kết quả học tập được lưu trữ an toàn và phân quyền rõ ràng theo vai trò Giáo viên / Học sinh. Chỉ cô Mai và chính em mới xem được thông tin, bài làm của em.</p>
            <p><b>3. Ghi nhớ tùy chọn trên máy:</b> Nếu em chọn <b>Chấp nhận</b> cookie/bộ nhớ trình duyệt, trang web sẽ lưu cài đặt giao diện (Sáng/Tối, gam màu, cỡ chữ) và tốc độ đọc trên máy. Nếu em chọn <b>Từ chối</b>, các tùy chọn này chỉ giữ tạm thời trong phiên hiện tại và không ghi vào <code>localStorage</code>.</p>
            <p><b>4. Quyền của học sinh &amp; phụ huynh:</b> Học sinh và phụ huynh có thể liên hệ trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> bất cứ lúc nào để kiểm tra, chỉnh sửa hoặc xóa thông tin học tập của mình.</p>
          </div>
        </div>

        <div class="settings-group-label">Điều khoản sử dụng</div>
        <div class="settings-group-card">
          <div class="p-4 space-y-2.5 text-xs sm:text-sm leading-relaxed text-ink-navy">
            <p><b>1. Phạm vi phục vụ:</b> Cung cấp tài liệu học tập, bài giảng, khóa học và đề luyện tập trực tuyến dành riêng cho học sinh lớp Tiếng Anh Cô Mai Huỳnh.</p>
            <p><b>2. Quy tắc học tập:</b> Học sinh sử dụng đúng tài khoản Google đã đăng ký với cô Mai để vào lớp; không chia sẻ tài khoản cho người ngoài, không sao chép hoặc phát tán đề thi khi chưa được cô cho phép.</p>
            <p><b>3. Bản quyền nội dung:</b> Tài liệu, bài giảng và bộ đề trên trang web thuộc quyền quản lý của lớp học Cô Mai Huỳnh.</p>
          </div>
        </div>
      </div>
    `;
  }

  function getSettingsSearchIndex(ctx) {
    const items = [
      {
        id: 'colorMode',
        section: 'appearance',
        sectionLabel: SETTINGS_SECTION_TITLES.appearance,
        keywords: 'che do nen sang toi dark light mode giao dien mau sac',
        visible: true,
        render: (c) => renderColorModeRow(c),
      },
      {
        id: 'theme',
        section: 'appearance',
        sectionLabel: SETTINGS_SECTION_TITLES.appearance,
        keywords: 'gam mau chu dao theme cobalt emerald crimson xanh dai duong ngoc luc bao hong ngoc',
        visible: true,
        render: (c) => renderThemeRow(c),
      },
      {
        id: 'fontScale',
        section: 'display',
        sectionLabel: SETTINGS_SECTION_TITLES.display,
        keywords: 'co chu hien thi font scale zoom kich thuoc 100 106 112 lon nho',
        visible: true,
        render: (c) => renderFontScaleRow(c),
      },
      {
        id: 'sidebarDefault',
        section: 'display',
        sectionLabel: SETTINGS_SECTION_TITLES.display,
        keywords: 'thanh menu trai sidebar thu gon mo rong bo cuc',
        visible: Boolean(ctx.currentUser),
        render: (c) => renderSidebarDefaultRow(c),
      },
      {
        id: 'workspaceBg',
        section: 'appearance',
        sectionLabel: SETTINGS_SECTION_TITLES.appearance,
        keywords: 'nen doi co anh mac dinh giao dien workspace trong lop hoc solid image',
        visible: true,
        render: (c) => renderWorkspaceBgToggleRow(c.userSettings),
      },
      {
        id: 'reducedMotion',
        section: 'display',
        sectionLabel: SETTINGS_SECTION_TITLES.display,
        keywords: 'giam hieu ung dong chuyen dong animation reduced motion',
        visible: true,
        render: (c) => renderReducedMotionRow(c),
      },
      {
        id: 'ttsAccent',
        section: 'audio',
        sectionLabel: SETTINGS_SECTION_TITLES.audio,
        keywords: 'giong doc tieng anh anh my anh anh nghe thu dung phat am tts audio en-us en-gb',
        visible: true,
        render: (c) => renderTtsAccentRow(c),
      },
      {
        id: 'ttsRate',
        section: 'audio',
        sectionLabel: SETTINGS_SECTION_TITLES.audio,
        keywords: 'toc do doc am thanh giong noi speed rate 0.6 0.8 1.0 1.3 1.6',
        visible: true,
        render: (c) => renderTtsRateRow(c),
      },
      {
        id: 'examAutoAdvance',
        section: 'exam',
        sectionLabel: SETTINGS_SECTION_TITLES.exam,
        keywords: 'tu chuyen cau khi chon dap an phong thi trac nghiem luyen de auto advance',
        visible: Boolean(ctx.currentUser),
        render: (c) => renderExamAutoAdvanceRow(c),
      },
      {
        id: 'examConfirmSubmit',
        section: 'exam',
        sectionLabel: SETTINGS_SECTION_TITLES.exam,
        keywords: 'xac nhan neu con cau bo trong nop bai phong thi canh bao',
        visible: Boolean(ctx.currentUser),
        render: (c) => renderExamConfirmSubmitRow(c),
      },
      {
        id: 'accountProfile',
        section: 'account',
        sectionLabel: SETTINGS_SECTION_TITLES.account,
        keywords:
          'thong tin ca nhan anh dai dien avatar ho ten email ngay sinh gioi tinh tinh thanh pho so dien thoai facebook truong hoc gioi thieu ban than ho so mat khau password',
        visible: Boolean(ctx.currentUser),
        render: () => `
          <button type="button" data-jump-section="account" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Thông tin cá nhân &amp; Đổi mật khẩu</span>
              <span class="settings-option-desc">Cập nhật ảnh đại diện, thông tin cá nhân, giới thiệu và mật khẩu.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
          </button>
        `,
      },
      {
        id: 'classInfo',
        section: 'classinfo',
        sectionLabel: SETTINGS_SECTION_TITLES.classinfo,
        keywords: 'lop hoc lich giang ten he thong khoa hoc ghi chu giao vien',
        visible: Boolean(ctx.isTeacherOwner && appState.data),
        render: () => `
          <button type="button" data-jump-section="classinfo" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Thông tin lớp học &amp; Lịch giảng</span>
              <span class="settings-option-desc">Chỉnh tên khóa học và ghi chú lịch học hiển thị cho lớp.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
          </button>
        `,
      },
      {
        id: 'backupJson',
        section: 'data',
        sectionLabel: SETTINGS_SECTION_TITLES.data,
        keywords: 'tep sao luu toan he thong xuat khoi phuc json backup restore du lieu',
        visible: Boolean(ctx.isTeacherOwner && appState.data),
        render: () => renderBackupJsonRow(),
      },
      {
        id: 'syncNow',
        section: 'data',
        sectionLabel: SETTINGS_SECTION_TITLES.data,
        keywords: 'dong bo du lieu may chu sync ngay cap nhat server',
        visible: true,
        render: () => renderSyncNowRow(),
      },
      {
        id: 'resetPrefs',
        section: 'data',
        sectionLabel: SETTINGS_SECTION_TITLES.data,
        keywords: 'khoi phuc cai dat mac dinh dat lai reset',
        visible: true,
        render: () => renderResetPrefsRow('', true),
      },
      {
        id: 'guideHelp',
        section: 'guide',
        sectionLabel: SETTINGS_SECTION_TITLES.guide,
        keywords: 'huong dan tro giup bao loi ho tro meo su dung',
        visible: true,
        render: () => `
          <button type="button" data-jump-section="guide" class="settings-search-jump">
            <span class="settings-option-text">
              <span class="settings-option-label">Hướng dẫn &amp; Trợ giúp</span>
              <span class="settings-option-desc">Xem mẹo dùng nhanh và thông tin liên hệ hỗ trợ tài khoản.</span>
            </span>
            <span class="settings-row-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
          </button>
        `,
      },
    ];

    return items.filter((item) => item.visible);
  }

  function renderSettingsSearchResults(ctx, rawQuery) {
    const q = normalizeViSearch(rawQuery);
    const tokens = q.split(/\s+/).filter(Boolean);
    const items = getSettingsSearchIndex(ctx);
    const matches = items.filter((item) => {
      if (tokens.length === 0) return true;
      const haystack = normalizeViSearch(`${item.sectionLabel} ${item.keywords}`);
      return tokens.every((t) => haystack.includes(t));
    });

    if (matches.length === 0) {
      return `
        <div class="settings-detail-stack">
          <div class="settings-group-card">
            <div class="settings-empty-state">
              <div class="text-sm font-bold text-ink-navy mb-1">Không tìm thấy cài đặt phù hợp</div>
              <p class="text-xs text-ink-muted">Thử từ khóa khác như: nền tối, màu sắc, cỡ chữ, giọng đọc, mật khẩu, đồng bộ...</p>
            </div>
          </div>
        </div>
      `;
    }

    const groups = [];
    const bySection = new Map();
    matches.forEach((item) => {
      if (!bySection.has(item.section)) {
        const g = { section: item.section, sectionLabel: item.sectionLabel, items: [] };
        bySection.set(item.section, g);
        groups.push(g);
      }
      bySection.get(item.section).items.push(item);
    });

    return `
      <div class="settings-detail-stack">
        <div class="settings-group-label">Tìm thấy ${matches.length} mục</div>
        ${groups
          .map(
            (g) => `
            <div class="settings-search-meta">${escapeHtml(g.sectionLabel)}</div>
            <div class="settings-group-card">
              ${g.items.map((item) => item.render(ctx)).join('')}
            </div>
          `
          )
          .join('')}
      </div>
    `;
  }

  function getSettingsMenuItems(ctx) {
    const { isTeacherOwner, currentUser, accountName, accountSub, colorModeLabel, themeShortLabel, fontScaleLabel, accentLabel, userSettings, examSummary } = ctx;
    const activeProfile = getActiveAccountProfile(currentUser);
    const avatarIconHtml = activeProfile?.avatarUrl
      ? `<img src="${escapeHtml(activeProfile.avatarUrl)}" alt="" class="settings-menu-avatar" />`
      : ICONS.userOutline;
    const accountRowSub = currentUser
      ? `${activeProfile?.name || accountName} · ${activeProfile?.email || accountSub}`
      : 'Chế độ Khách · Chưa đăng nhập';
    const items = [];
    if (currentUser) {
      items.push({
        id: 'account',
        title: 'Thông tin cá nhân',
        sub: accountRowSub,
        subClass: 'settings-row-sub-email',
        value: '',
        icon: avatarIconHtml,
      });
    }
    items.push(
      {
        id: 'appearance',
        title: 'Giao diện & Màu sắc',
        sub: '',
        value: `${colorModeLabel} · ${themeShortLabel}`,
        icon: ICONS.palette,
      },
      {
        id: 'display',
        title: 'Hiển thị & Bố cục',
        sub: '',
        value: fontScaleLabel,
        icon: ICONS.sliders,
      },
      {
        id: 'audio',
        title: 'Âm thanh & Giọng đọc',
        sub: '',
        value: `${accentLabel} · ${formatTtsRateLabel(normalizeTtsRate(userSettings.ttsRate))}`,
        icon: ICONS.volume,
      }
    );
    if (currentUser) {
      items.push({
        id: 'exam',
        title: 'Phòng thi Trắc nghiệm',
        sub: '',
        value: examSummary,
        icon: ICONS.exam,
      });
    }

    if (isTeacherOwner && appState.data) {
      items.push({
        id: 'classinfo',
        title: 'Lớp học & Lịch giảng',
        sub: '',
        value: `${getManagedClasses().length} lớp`,
        icon: ICONS.users,
      });
    }

    items.push(
      {
        id: 'data',
        title: 'Sao lưu & Đồng bộ',
        sub: '',
        value: appState.sessionToken ? 'Kết nối' : 'Ngoại tuyến',
        icon: ICONS.database,
      },
      {
        id: 'legal',
        title: 'Chính sách & Điều khoản',
        sub: '',
        value: '',
        icon: ICONS.lock,
      },
      {
        id: 'guide',
        title: 'Hướng dẫn & Trợ giúp',
        sub: '',
        value: '',
        icon: ICONS.helpCircle,
        accentLink: true,
      }
    );

    return items;
  }

  function renderSettingsMenuRowsHtml(ctx) {
    const hasSearch = Boolean((appState.settingsSearch || '').trim());
    return getSettingsMenuItems(ctx)
      .map((item) => {
        const isActive = !hasSearch && appState.settingsSection === item.id;
        return `
          <button
            type="button"
            data-settings-section="${item.id}"
            class="settings-menu-row ${isActive ? 'is-active' : ''} ${item.accentLink ? 'is-accent-link' : ''}"
            aria-current="${isActive ? 'page' : 'false'}"
          >
            <span class="settings-row-icon" aria-hidden="true">${item.icon}</span>
            <span class="settings-row-main">
              <span class="settings-row-title">${escapeHtml(item.title)}</span>
              ${item.sub ? `<span class="settings-row-sub ${item.subClass || ''}">${escapeHtml(item.sub)}</span>` : ''}
            </span>
            ${item.value ? `<span class="settings-row-value">${escapeHtml(item.value)}</span>` : ''}
            <span class="settings-row-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
          </button>
        `;
      })
      .join('');
  }

  function renderSettingsNavHtml(ctx) {
    const query = appState.settingsSearch || '';
    const hasQuery = Boolean(query.trim());
    const authCardHtml = ctx.currentUser
      ? `<button type="button" id="btn-settings-logout" class="settings-logout-card">${ICONS.logout}<span>Đăng xuất</span></button>`
      : `<button type="button" id="btn-settings-goto-login" class="settings-logout-card settings-login-card">${ICONS.login}<span>Đăng nhập tài khoản</span></button>`;

    return `
      <aside id="settings-nav-pane" class="settings-nav-pane" aria-label="Danh mục cài đặt">
        <div class="settings-search-wrap">
          <div class="settings-search-pill">
            <span class="settings-search-icon" aria-hidden="true">${ICONS.search}</span>
            <input
              id="settings-search-input"
              class="settings-search-input"
              type="search"
              value="${escapeHtml(query)}"
              placeholder="Tìm trong cài đặt"
              autocomplete="off"
              aria-label="Tìm trong cài đặt"
            />
            <button
              type="button"
              id="btn-settings-search-clear"
              class="settings-search-clear ${hasQuery ? '' : 'hidden'}"
              aria-label="Xóa từ khóa tìm kiếm"
            >✕</button>
          </div>
        </div>
        <div id="settings-menu-card" class="settings-menu-card" role="navigation" aria-label="Nhóm cài đặt">
          ${renderSettingsMenuRowsHtml(ctx)}
        </div>
        ${authCardHtml}
      </aside>
    `;
  }

  function renderSettingsDetailInnerHtml(ctx) {
    const query = (appState.settingsSearch || '').trim();
    const isSearching = query.length > 0;
    const section = normalizeSettingsSection(appState.settingsSection, ctx.isTeacherOwner) || 'appearance';
    const subpageTitle = isSearching ? 'Kết quả tìm kiếm' : SETTINGS_SECTION_TITLES[section] || 'Cài đặt';

    let bodyHtml = '';
    if (isSearching) {
      bodyHtml = renderSettingsSearchResults(ctx, query);
    } else if (section === 'account') {
      bodyHtml = renderSettingsAccountSection(ctx);
    } else if (section === 'display') {
      bodyHtml = renderSettingsDisplaySection(ctx);
    } else if (section === 'audio') {
      bodyHtml = renderSettingsAudioSection(ctx);
    } else if (section === 'exam') {
      bodyHtml = renderSettingsExamSection(ctx);
    } else if (section === 'classinfo') {
      bodyHtml = renderSettingsClassInfoSection(ctx);
    } else if (section === 'data') {
      bodyHtml = renderSettingsDataSection(ctx);
    } else if (section === 'legal') {
      bodyHtml = renderSettingsLegalSection();
    } else if (section === 'guide') {
      bodyHtml = renderSettingsGuideSection();
    } else {
      bodyHtml = renderSettingsAppearanceSection(ctx);
    }

    return `
      <div class="settings-subpage-bar">
        <button type="button" id="btn-settings-back" class="settings-back-btn" aria-label="Quay lại danh sách cài đặt">
          ${ICONS.backArrow}
        </button>
        <h4 class="settings-subpage-title">${escapeHtml(subpageTitle)}</h4>
      </div>
      ${bodyHtml}
    `;
  }

  function updateSettingsSearchUi() {
    const shell = document.getElementById('settings-shell');
    const detailPane = document.getElementById('settings-detail-pane');
    if (!shell || !detailPane) return;
    const ctx = buildSettingsContext();
    const hasQuery = Boolean((appState.settingsSearch || '').trim());
    shell.classList.toggle('is-searching', hasQuery);

    const clearBtn = document.getElementById('btn-settings-search-clear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !hasQuery);

    const menuCard = document.getElementById('settings-menu-card');
    if (menuCard) {
      menuCard.innerHTML = renderSettingsMenuRowsHtml(ctx);
      bindSettingsNavEvents();
    }

    detailPane.innerHTML = renderSettingsDetailInnerHtml(ctx);
    bindSettingsDetailEvents(ctx);
  }

  function refreshSettingsModalDom() {
    const shell = document.getElementById('settings-shell');
    const detailPane = document.getElementById('settings-detail-pane');
    if (!shell || !detailPane) {
      openSettingsModal(null, { preserveUi: true });
      return;
    }

    const ctx = buildSettingsContext();
    const section = normalizeSettingsSection(appState.settingsSection, ctx.isTeacherOwner) || 'appearance';
    appState.settingsSection = section;

    const hasQuery = Boolean((appState.settingsSearch || '').trim());
    const isDetail = appState.settingsMobileView === 'detail';
    shell.classList.toggle('is-mobile-list', !isDetail);
    shell.classList.toggle('is-mobile-detail', isDetail);
    shell.classList.toggle('is-searching', hasQuery);

    const clearBtn = document.getElementById('btn-settings-search-clear');
    if (clearBtn) clearBtn.classList.toggle('hidden', !hasQuery);

    const menuCard = document.getElementById('settings-menu-card');
    if (menuCard) {
      menuCard.innerHTML = renderSettingsMenuRowsHtml(ctx);
      bindSettingsNavEvents();
    }

    detailPane.innerHTML = renderSettingsDetailInnerHtml(ctx);
    detailPane.scrollTop = 0;
    bindSettingsDetailEvents(ctx);
  }

  function bindSettingsStaticEvents() {
    const searchInput = document.getElementById('settings-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', () => {
        appState.settingsSearch = searchInput.value || '';
        updateSettingsSearchUi();
      });
      searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && appState.settingsSearch) {
          e.stopPropagation();
          appState.settingsSearch = '';
          searchInput.value = '';
          updateSettingsSearchUi();
        }
      });
    }

    const clearBtn = document.getElementById('btn-settings-search-clear');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        appState.settingsSearch = '';
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus();
        }
        updateSettingsSearchUi();
      });
    }

    const gotoLoginBtn = document.getElementById('btn-settings-goto-login');
    if (gotoLoginBtn) {
      gotoLoginBtn.addEventListener('click', () => {
        closeModal();
        goToLoginScreen();
      });
    }

    const settingsLogoutBtn = document.getElementById('btn-settings-logout');
    if (settingsLogoutBtn) {
      settingsLogoutBtn.addEventListener('click', () => {
        openConfirmModal({
          title: 'Đăng xuất khỏi tài khoản?',
          message: 'Em có chắc muốn đăng xuất khỏi phiên học hiện tại không?',
          confirmLabel: 'Đăng xuất',
          danger: true,
          onConfirm: async () => {
            closeModal();
            await logoutUser();
          },
          onCancel: () => openSettingsModal(appState.settingsSection || 'account'),
        });
      });
    }
  }

  function bindSettingsNavEvents() {
    document.querySelectorAll('#settings-menu-card [data-settings-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const sec = btn.getAttribute('data-settings-section');
        const resolved = normalizeSettingsSection(sec, isTeacherOwnerMode());
        if (!resolved) return;
        if (appState.settingsSearch) {
          appState.settingsSearch = '';
          const searchInput = document.getElementById('settings-search-input');
          if (searchInput) searchInput.value = '';
        }
        appState.settingsSection = resolved;
        appState.settingsMobileView = 'detail';
        refreshSettingsModalDom();
      });
    });
  }

  function openAvatarCropModal(file, { onConfirm, onError } = {}) {
    const reader = new FileReader();
    reader.onerror = () => {
      if (typeof onError === 'function') onError('Không thể đọc tệp ảnh từ thiết bị.');
    };
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      if (!dataUrl.startsWith('data:image/')) {
        if (typeof onError === 'function') onError('Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WEBP.');
        return;
      }

      const existingOverlay = document.getElementById('avatar-crop-overlay');
      if (existingOverlay) existingOverlay.remove();

      const overlay = document.createElement('div');
      overlay.id = 'avatar-crop-overlay';
      overlay.className = 'avatar-crop-overlay';
      overlay.setAttribute('role', 'dialog');
      overlay.setAttribute('aria-modal', 'true');
      overlay.setAttribute('aria-label', 'Cập nhật ảnh đại diện');
      overlay.innerHTML = `
        <header class="avatar-crop-header">
          <button type="button" id="btn-avatar-crop-cancel" class="avatar-crop-top-btn cursor-pointer" aria-label="Quay lại">
            ${ICONS.backArrow}
          </button>
          <h3 class="avatar-crop-title">Cập nhật ảnh đại diện</h3>
          <button type="button" id="btn-avatar-crop-top-ok" class="avatar-crop-top-btn cursor-pointer" aria-label="Xác nhận ảnh đại diện" title="Xác nhận">
            ${ICONS.check}
          </button>
        </header>
        <div class="avatar-crop-subbar">Bạn có thể di chuyển hoặc zoom ảnh</div>
        <div class="avatar-crop-body">
          <div id="avatar-crop-stage" class="avatar-crop-stage">
            <img id="avatar-crop-img" src="${dataUrl}" alt="Xem trước ảnh đại diện" class="avatar-crop-img" draggable="false" />
            <div class="avatar-crop-mask" aria-hidden="true"></div>
          </div>
        </div>
        <footer class="avatar-crop-footer">
          <div class="avatar-crop-zoom-row">
            <button type="button" id="btn-avatar-zoom-out" class="avatar-crop-zoom-btn cursor-pointer" aria-label="Thu nhỏ">−</button>
            <input id="avatar-crop-zoom" type="range" min="1" max="3" step="0.02" value="1" class="avatar-crop-slider" aria-label="Phóng to hoặc thu nhỏ ảnh" />
            <button type="button" id="btn-avatar-zoom-in" class="avatar-crop-zoom-btn cursor-pointer" aria-label="Phóng to">+</button>
          </div>
          <div class="avatar-crop-actions">
            <button type="button" id="btn-avatar-crop-cancel-bottom" class="avatar-crop-cancel-btn cursor-pointer">Hủy</button>
            <button type="button" id="btn-avatar-crop-confirm" class="btn-cobalt avatar-crop-confirm-btn cursor-pointer">Lưu ảnh đại diện</button>
          </div>
        </footer>
      `;
      document.body.appendChild(overlay);

      const stageEl = document.getElementById('avatar-crop-stage');
      const imgEl = document.getElementById('avatar-crop-img');
      const zoomEl = document.getElementById('avatar-crop-zoom');
      const confirmBtn = document.getElementById('btn-avatar-crop-confirm');
      const topOkBtn = document.getElementById('btn-avatar-crop-top-ok');
      const cancelTopBtn = document.getElementById('btn-avatar-crop-cancel');
      const cancelBotBtn = document.getElementById('btn-avatar-crop-cancel-bottom');
      const zoomOutBtn = document.getElementById('btn-avatar-zoom-out');
      const zoomInBtn = document.getElementById('btn-avatar-zoom-in');

      let zoom = 1;
      let offsetX = 0;
      let offsetY = 0;
      let dragging = false;
      let dragStartX = 0;
      let dragStartY = 0;
      let startOffX = 0;
      let startOffY = 0;

      const getStageMetrics = () => {
        const s = stageEl ? stageEl.clientWidth || 300 : 300;
        const w = imgEl?.naturalWidth || 1;
        const h = imgEl?.naturalHeight || 1;
        const baseScale = Math.max(s / w, s / h);
        const scale = baseScale * zoom;
        const dispW = w * scale;
        const dispH = h * scale;
        const maxOffX = Math.max(0, (dispW - s) / 2);
        const maxOffY = Math.max(0, (dispH - s) / 2);
        return { s, w, h, scale, dispW, dispH, maxOffX, maxOffY };
      };

      const applyTransform = () => {
        if (!imgEl) return;
        const { dispW, dispH, maxOffX, maxOffY } = getStageMetrics();
        offsetX = Math.max(-maxOffX, Math.min(maxOffX, offsetX));
        offsetY = Math.max(-maxOffY, Math.min(maxOffY, offsetY));
        imgEl.style.width = `${dispW}px`;
        imgEl.style.height = `${dispH}px`;
        imgEl.style.transform = `translate(calc(-50% + ${offsetX}px), calc(-50% + ${offsetY}px))`;
      };

      if (imgEl.complete && imgEl.naturalWidth > 0) {
        applyTransform();
      } else {
        imgEl.onload = applyTransform;
      }

      if (zoomEl) {
        zoomEl.addEventListener('input', () => {
          zoom = Math.max(1, Math.min(3, parseFloat(zoomEl.value) || 1));
          applyTransform();
        });
      }
      if (zoomOutBtn && zoomEl) {
        zoomOutBtn.addEventListener('click', () => {
          zoom = Math.max(1, Number((zoom - 0.2).toFixed(2)));
          zoomEl.value = String(zoom);
          applyTransform();
        });
      }
      if (zoomInBtn && zoomEl) {
        zoomInBtn.addEventListener('click', () => {
          zoom = Math.min(3, Number((zoom + 0.2).toFixed(2)));
          zoomEl.value = String(zoom);
          applyTransform();
        });
      }

      if (stageEl) {
        stageEl.addEventListener('pointerdown', (e) => {
          dragging = true;
          dragStartX = e.clientX;
          dragStartY = e.clientY;
          startOffX = offsetX;
          startOffY = offsetY;
          try {
            stageEl.setPointerCapture(e.pointerId);
          } catch (_) {}
        });
        stageEl.addEventListener('pointermove', (e) => {
          if (!dragging) return;
          offsetX = startOffX + (e.clientX - dragStartX);
          offsetY = startOffY + (e.clientY - dragStartY);
          applyTransform();
        });
        const stopDrag = () => {
          dragging = false;
        };
        stageEl.addEventListener('pointerup', stopDrag);
        stageEl.addEventListener('pointercancel', stopDrag);
      }

      const closeCropper = () => overlay.remove();
      if (cancelTopBtn) cancelTopBtn.addEventListener('click', closeCropper);
      if (cancelBotBtn) cancelBotBtn.addEventListener('click', closeCropper);

      const handleConfirm = async () => {
        if (!imgEl || !imgEl.naturalWidth) return;
        const { s, scale, dispW, dispH } = getStageMetrics();
        const visLeft = (dispW - s) / 2 - offsetX;
        const visTop = (dispH - s) / 2 - offsetY;
        const sx = Math.max(0, visLeft / scale);
        const sy = Math.max(0, visTop / scale);
        const sw = Math.min(imgEl.naturalWidth - sx, s / scale);
        const sh = Math.min(imgEl.naturalHeight - sy, s / scale);

        const canvas = document.createElement('canvas');
        canvas.width = 512;
        canvas.height = 512;
        const ctx2d = canvas.getContext('2d');
        ctx2d.drawImage(imgEl, sx, sy, sw, sh, 0, 0, 512, 512);
        const croppedDataUrl = canvas.toDataURL('image/png');

        if (confirmBtn) {
          confirmBtn.disabled = true;
          confirmBtn.textContent = 'Đang tải ảnh...';
        }
        if (topOkBtn) topOkBtn.disabled = true;

        try {
          if (typeof onConfirm === 'function') {
            await onConfirm(croppedDataUrl, 'avatar.png');
          }
          closeCropper();
        } catch (err) {
          if (confirmBtn) {
            confirmBtn.disabled = false;
            confirmBtn.textContent = 'Lưu ảnh đại diện';
          }
          if (topOkBtn) topOkBtn.disabled = false;
          if (typeof onError === 'function') {
            onError(err?.message || 'Không thể tải ảnh đại diện lên.');
          }
        }
      };

      if (confirmBtn) confirmBtn.addEventListener('click', handleConfirm);
      if (topOkBtn) topOkBtn.addEventListener('click', handleConfirm);
    };
    reader.readAsDataURL(file);
  }

  function bindSettingsDetailEvents(ctx) {
    const { isTeacherOwner } = ctx;
    const detailPane = document.getElementById('settings-detail-pane');
    if (!detailPane) return;

    const backBtn = document.getElementById('btn-settings-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        if ((appState.settingsSearch || '').trim()) {
          appState.settingsSearch = '';
          const searchInput = document.getElementById('settings-search-input');
          if (searchInput) searchInput.value = '';
        }
        appState.settingsMobileView = 'list';
        refreshSettingsModalDom();
      });
    }

    detailPane.querySelectorAll('[data-jump-section]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = normalizeSettingsSection(btn.getAttribute('data-jump-section'), isTeacherOwnerMode());
        if (!target) return;
        appState.settingsSearch = '';
        const searchInput = document.getElementById('settings-search-input');
        if (searchInput) searchInput.value = '';
        appState.settingsSection = target;
        appState.settingsMobileView = 'detail';
        refreshSettingsModalDom();
      });
    });

    detailPane.querySelectorAll('[data-settings-goto-login]').forEach((btn) => {
      btn.addEventListener('click', () => {
        closeModal();
        goToLoginScreen();
      });
    });

    detailPane.querySelectorAll('[data-choose-theme]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chosen = btn.getAttribute('data-choose-theme');
        if (chosen) setUserTheme(chosen, { reopenModal: true });
      });
    });

    detailPane.querySelectorAll('[data-save-class-default]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!isTeacherOwner || !appState.data) return;
        const chosenDefault = btn.getAttribute('data-save-class-default');
        if (!isValidThemeId(chosenDefault)) return;
        btn.disabled = true;
        appState.data.classInfo = appState.data.classInfo || {};
        appState.data.classInfo.defaultTheme = chosenDefault;
        const ok = await saveState();
        if (ok) {
          const chosenObj = THEME_OPTIONS.find((t) => t.id === chosenDefault);
          showToast(`Đã đặt "${chosenObj ? chosenObj.name : chosenDefault}" làm gam màu mặc định cho cả lớp.`, 'success');
          refreshSettingsModalDom();
        } else {
          btn.disabled = false;
        }
      });
    });

    detailPane.querySelectorAll('[data-set-color-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const colorMode = btn.getAttribute('data-set-color-mode') === 'dark' ? 'dark' : 'light';
        writeUserSettings({ colorMode });
        render();
        showToast(colorMode === 'dark' ? 'Đã bật giao diện Nền tối dịu mắt.' : 'Đã chuyển về giao diện Nền sáng.', 'success');
        refreshSettingsModalDom();
      });
    });

    detailPane.querySelectorAll('[data-set-font-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const fontScale = btn.getAttribute('data-set-font-scale');
        writeUserSettings({ fontScale });
        showToast('Đã cập nhật cỡ chữ hiển thị.', 'success');
        refreshSettingsModalDom();
      });
    });

    detailPane.querySelectorAll('[data-set-sidebar-default]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const expanded = btn.getAttribute('data-set-sidebar-default') === '1';
        writeUserSettings({ sidebarDefaultExpanded: expanded });
        appState.sidebarExpanded = expanded;
        render();
        showToast(expanded ? 'Đã chuyển thanh điều hướng sang chế độ Mở rộng.' : 'Đã thu gọn thanh điều hướng.', 'info');
        refreshSettingsModalDom();
      });
    });

    const workspaceBgSwitch = document.getElementById('toggle-workspace-bg');
    if (workspaceBgSwitch) {
      workspaceBgSwitch.addEventListener('click', () => {
        const next = readUserSettings().workspaceBgEnabled === false;
        writeUserSettings({ workspaceBgEnabled: next });
        showToast(
          next ? 'Đã bật nền ảnh trong lớp học' : 'Đã tắt nền ảnh — dùng nền màu trơn mặc định',
          'info'
        );
        refreshSettingsModalDom();
      });
    }

    const reducedMotionSwitch = document.getElementById('toggle-reduced-motion');
    if (reducedMotionSwitch) {
      reducedMotionSwitch.addEventListener('click', () => {
        const nextVal = !readUserSettings().reducedMotion;
        writeUserSettings({ reducedMotion: nextVal });
        showToast(nextVal ? 'Đã bật chế độ giảm chuyển động.' : 'Đã bật lại đầy đủ hiệu ứng chuyển động.', 'info');
        refreshSettingsModalDom();
      });
    }

    detailPane.querySelectorAll('[data-set-tts-accent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ttsAccent = btn.getAttribute('data-set-tts-accent') === 'en-GB' ? 'en-GB' : 'en-US';
        const wasPlaying = Boolean(global.speechSynthesis?.speaking || appState.speechState.playing);
        writeUserSettings({ ttsAccent });
        showToast(`Đã chọn giọng đọc ${ttsAccent === 'en-GB' ? 'Anh - Anh' : 'Anh - Mỹ'}.`, 'success');
        refreshSettingsModalDom();
        if (wasPlaying) {
          speakEnglish(
            appState.speechState.lastText ||
              'Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.'
          );
        }
      });
    });

    detailPane.querySelectorAll('[data-set-tts-rate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ttsRate = normalizeTtsRate(btn.getAttribute('data-set-tts-rate'));
        const wasPlaying = Boolean(global.speechSynthesis?.speaking || appState.speechState.playing);
        writeUserSettings({ ttsRate });
        applyPlaybackRateToAudios(ttsRate);
        showToast(`Đã chỉnh tốc độ đọc ${formatTtsRateLabel(ttsRate)}.`, 'success');
        refreshSettingsModalDom();
        if (wasPlaying) {
          speakEnglish(
            appState.speechState.lastText ||
              'Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.',
            ttsRate
          );
        }
      });
    });

    const testTtsBtn = document.getElementById('btn-test-tts');
    if (testTtsBtn) {
      testTtsBtn.addEventListener('click', () => {
        speakEnglish('Welcome to Ms. Mai Huynh English class. Listen carefully and choose the best answer.');
      });
    }
    const stopTestTtsBtn = document.getElementById('btn-stop-test-tts');
    if (stopTestTtsBtn) {
      stopTestTtsBtn.addEventListener('click', stopSpeech);
    }

    const autoAdvanceSwitch = document.getElementById('toggle-exam-auto-advance');
    if (autoAdvanceSwitch) {
      autoAdvanceSwitch.addEventListener('click', () => {
        const nextVal = !readUserSettings().examAutoAdvance;
        writeUserSettings({ examAutoAdvance: nextVal });
        showToast(nextVal ? 'Đã bật tự động cuộn câu tiếp theo.' : 'Đã tắt tự động cuộn câu.', 'info');
        refreshSettingsModalDom();
      });
    }

    const confirmSubmitSwitch = document.getElementById('toggle-exam-confirm-submit');
    if (confirmSubmitSwitch) {
      confirmSubmitSwitch.addEventListener('click', () => {
        const nextVal = !readUserSettings().examConfirmSubmit;
        writeUserSettings({ examConfirmSubmit: nextVal });
        showToast(nextVal ? 'Đã bật cảnh báo câu bỏ trống khi nộp bài.' : 'Đã tắt cảnh báo câu bỏ trống.', 'info');
        refreshSettingsModalDom();
      });
    }

    const syncAccountRecordToState = (serverUser) => {
      if (!serverUser || !appState.currentUser) return;
      const fields = ['name', 'avatarUrl', 'email', 'dob', 'gender', 'province', 'phone', 'facebook', 'school', 'bio'];
      fields.forEach((f) => {
        if (Object.prototype.hasOwnProperty.call(serverUser, f)) {
          appState.currentUser[f] = serverUser[f];
        }
      });
      const codeUpper = String(appState.currentUser.code || '').trim().toUpperCase();
      let rec = null;
      if (appState.currentUser.role === 'teacher' && appState.data) {
        if (!appState.data.teacherAccount || typeof appState.data.teacherAccount !== 'object') {
          appState.data.teacherAccount = {};
        }
        rec = appState.data.teacherAccount;
      } else if (Array.isArray(appState.data?.students)) {
        rec = appState.data.students.find((s) => String(s.code || '').trim().toUpperCase() === codeUpper) || null;
      }
      if (rec) {
        fields.forEach((f) => {
          if (Object.prototype.hasOwnProperty.call(serverUser, f)) {
            rec[f] = serverUser[f];
          }
        });
      }
    };

    const setAccountFeedback = (msg, isError) => {
      const feedbackEl = document.getElementById('acc-form-feedback');
      if (!feedbackEl) return;
      feedbackEl.textContent = msg;
      feedbackEl.className = `text-xs font-semibold px-3 py-2.5 rounded-xl border ${
        isError ? 'bg-rose-50 text-rose-700 border-rose-200' : 'bg-emerald-50 text-emerald-700 border-emerald-200'
      }`;
    };

    const dobPickerBtn = document.getElementById('btn-acc-dob-picker');
    const dobInputEl = document.getElementById('acc-dob');
    if (dobPickerBtn && dobInputEl) {
      dobPickerBtn.addEventListener('click', () => {
        if (typeof dobInputEl.showPicker === 'function') {
          try {
            dobInputEl.showPicker();
            return;
          } catch (_) {}
        }
        dobInputEl.focus();
      });
    }

    const changeAvatarBtn = document.getElementById('btn-change-avatar');
    const avatarInputEl = document.getElementById('acc-avatar-input');
    if (changeAvatarBtn && avatarInputEl) {
      changeAvatarBtn.addEventListener('click', () => {
        avatarInputEl.click();
      });
      avatarInputEl.addEventListener('change', () => {
        const file = avatarInputEl.files?.[0];
        if (!file) return;
        const allowedTypes = new Set(['image/jpeg', 'image/png', 'image/webp']);
        const extLower = getFileExtLower(file.name);
        const allowedExts = new Set(['.jpg', '.jpeg', '.png', '.webp']);
        if (!allowedExts.has(extLower) && !allowedTypes.has(file.type)) {
          setAccountFeedback('Chỉ hỗ trợ ảnh định dạng JPG, PNG hoặc WEBP.', true);
          avatarInputEl.value = '';
          return;
        }
        if (file.size > 5 * 1024 * 1024) {
          setAccountFeedback('Ảnh đại diện vượt quá giới hạn tối đa 5MB.', true);
          avatarInputEl.value = '';
          return;
        }

        openAvatarCropModal(file, {
          onError: (msg) => {
            setAccountFeedback(msg, true);
            avatarInputEl.value = '';
          },
          onConfirm: async (croppedDataUrl, outFilename) => {
            const labelSpan = changeAvatarBtn.querySelector('span');
            const origLabel = labelSpan ? labelSpan.textContent : 'Đổi ảnh đại diện';
            changeAvatarBtn.disabled = true;
            if (labelSpan) labelSpan.textContent = 'Đang tải ảnh...';
            try {
              const res = await fetch('/api/account/avatar', {
                method: 'POST',
                headers: authHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({
                  filename: outFilename || 'avatar.png',
                  dataUrl: croppedDataUrl,
                }),
              });
              const json = await res.json();
              if (!res.ok || !json.ok) {
                throw new Error(json.error || 'Không thể tải ảnh đại diện lên.');
              }
              const nextUser = json.user || { avatarUrl: json.url };
              syncAccountRecordToState(nextUser);
              const previewEl = document.getElementById('acc-avatar-preview');
              if (previewEl && (nextUser.avatarUrl || json.url)) {
                previewEl.innerHTML = `<img src="${escapeHtml(nextUser.avatarUrl || json.url)}" alt="Ảnh đại diện" class="profile-avatar-img" />`;
              }
              persistSession();
              render();
              showToast('Đã cập nhật ảnh đại diện!', 'success');
              refreshSettingsModalDom();
            } finally {
              changeAvatarBtn.disabled = false;
              if (labelSpan) labelSpan.textContent = origLabel;
              avatarInputEl.value = '';
            }
          },
        });
      });
    }

    const accountForm = document.getElementById('settings-account-form');
    if (accountForm) {
      accountForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const nameEl = document.getElementById('acc-display-name');
        const emailEl = document.getElementById('acc-email');
        const dobEl = document.getElementById('acc-dob');
        const provinceEl = document.getElementById('acc-province');
        const phoneEl = document.getElementById('acc-phone');
        const facebookEl = document.getElementById('acc-facebook');
        const schoolEl = document.getElementById('acc-school');
        const bioEl = document.getElementById('acc-bio');
        const genderRadio = accountForm.querySelector('input[name="acc-gender"]:checked');
        const curPwEl = document.getElementById('acc-current-password');
        const newPwEl = document.getElementById('acc-new-password');
        const confirmPwEl = document.getElementById('acc-confirm-password');
        const saveBtn = document.getElementById('btn-save-account');

        const name = (nameEl?.value || '').trim();
        const email = (emailEl?.value || '').trim();
        const dob = (dobEl?.value || '').trim();
        const gender = genderRadio ? genderRadio.value : '';
        const province = (provinceEl?.value || '').trim();
        const phone = (phoneEl?.value || '').trim();
        const facebook = (facebookEl?.value || '').trim();
        const school = (schoolEl?.value || '').trim();
        const bio = (bioEl?.value || '').trim();
        const currentPassword = (curPwEl?.value || '').trim();
        const newPassword = (newPwEl?.value || '').trim();
        const confirmPassword = (confirmPwEl?.value || '').trim();

        if (!name) {
          setAccountFeedback('Vui lòng nhập họ và tên hiển thị.', true);
          nameEl?.focus();
          return;
        }
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          setAccountFeedback('Địa chỉ email chưa đúng định dạng.', true);
          emailEl?.focus();
          return;
        }
        if (phone && !/^[0-9+\-.\s()]{6,25}$/.test(phone)) {
          setAccountFeedback('Số điện thoại chưa hợp lệ (6–25 ký tự số).', true);
          phoneEl?.focus();
          return;
        }
        if (newPassword) {
          if (newPassword.length < 4) {
            setAccountFeedback('Mật khẩu mới cần có ít nhất 4 ký tự.', true);
            newPwEl?.focus();
            return;
          }
          if (newPassword !== confirmPassword) {
            setAccountFeedback('Xác nhận mật khẩu mới chưa khớp.', true);
            confirmPwEl?.focus();
            return;
          }
          if (!currentPassword) {
            setAccountFeedback('Vui lòng nhập mật khẩu hiện tại để xác thực đổi mật khẩu.', true);
            curPwEl?.focus();
            return;
          }
        }

        if (saveBtn) {
          saveBtn.disabled = true;
          saveBtn.textContent = 'Đang lưu...';
        }
        try {
          const res = await fetch('/api/account/update', {
            method: 'POST',
            headers: authHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({
              name,
              email,
              dob,
              gender,
              province,
              phone,
              facebook,
              school,
              bio,
              currentPassword,
              newPassword,
            }),
          });
          const json = await res.json();
          if (!res.ok || !json.ok) {
            setAccountFeedback(json.error || 'Không thể cập nhật thông tin cá nhân.', true);
            if (saveBtn) {
              saveBtn.disabled = false;
              saveBtn.textContent = 'Lưu thay đổi';
            }
            return;
          }

          syncAccountRecordToState(json.user || { name, email, dob, gender, province, phone, facebook, school, bio });
          persistSession();
          render();
          showToast('Đã lưu thông tin cá nhân thành công!', 'success');
          refreshSettingsModalDom();
        } catch (_) {
          setAccountFeedback('Mất kết nối máy chủ khi cập nhật thông tin cá nhân.', true);
          if (saveBtn) {
            saveBtn.disabled = false;
            saveBtn.textContent = 'Lưu thay đổi';
          }
        }
      });
    }

    const classInfoForm = document.getElementById('settings-class-info-form');
    if (classInfoForm) {
      classInfoForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!isTeacherOwner || !appState.data) return;
        const className = (document.getElementById('sys-class-name')?.value || '').trim();
        const schedule = (document.getElementById('sys-class-schedule')?.value || '').trim();
        if (!className) {
          showToast('Vui lòng nhập tên lớp học.', 'warning');
          return;
        }
        appState.data.classInfo = appState.data.classInfo || {};
        appState.data.classInfo.className = className;
        appState.data.classInfo.schedule = schedule;
        const ok = await saveState();
        if (ok) {
          render();
          showToast('Đã lưu thông tin lớp học & lịch giảng dạy.', 'success');
          refreshSettingsModalDom();
        }
      });
    }

    const exportJsonBtn = document.getElementById('btn-settings-export-json');
    if (exportJsonBtn) {
      exportJsonBtn.addEventListener('click', () => {
        if (!appState.data) return;
        const dateTag = new Date().toISOString().slice(0, 10);
        const blob = new Blob([JSON.stringify(appState.data, null, 2)], { type: 'application/json;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `ms-mai-backup-${dateTag}.json`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        showToast(`Đã xuất file sao lưu ms-mai-backup-${dateTag}.json`, 'success');
      });
    }

    const importJsonInput = document.getElementById('input-settings-import-json');
    if (importJsonInput) {
      importJsonInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file || !isTeacherOwner) return;
        const reader = new FileReader();
        reader.onload = async () => {
          try {
            const parsed = JSON.parse(String(reader.result || '{}'));
            if (!parsed || typeof parsed !== 'object' || !Array.isArray(parsed.exams) || !Array.isArray(parsed.students)) {
              showToast('File sao lưu không đúng định dạng dữ liệu Ms. Mai Huynh.', 'error');
              return;
            }
            const hadSettingsOpen = Boolean(document.getElementById('settings-shell'));
            openConfirmModal({
              title: 'Xác nhận khôi phục dữ liệu',
              message: 'Khôi phục dữ liệu từ file này sẽ ghi đè danh sách hiện tại trên máy chủ. Tiếp tục?',
              confirmLabel: 'Khôi phục dữ liệu',
              cancelLabel: 'Hủy',
              danger: true,
              onConfirm: async () => {
                appState.data = parsed;
                const ok = await saveState();
                if (ok) {
                  syncAndApplyUserTheme();
                  render();
                  showToast('Đã khôi phục toàn bộ dữ liệu lớp học thành công!', 'success');
                  if (hadSettingsOpen) refreshSettingsModalDom();
                }
              },
              onCancel: () => {
                if (hadSettingsOpen) refreshSettingsModalDom();
              },
            });
            e.target.value = '';
          } catch (_) {
            showToast('Không thể đọc file JSON sao lưu.', 'error');
          }
        };
        reader.readAsText(file, 'utf-8');
      });
    }

    const syncNowBtn = document.getElementById('btn-settings-sync-now');
    if (syncNowBtn) {
      syncNowBtn.addEventListener('click', async () => {
        if (!appState.sessionToken) {
          showToast('Vui lòng đăng nhập để đồng bộ dữ liệu.', 'warning');
          return;
        }
        syncNowBtn.disabled = true;
        syncNowBtn.textContent = 'Đang đồng bộ...';
        const ok = await loadState();
        if (ok) {
          syncAndApplyUserTheme();
          render();
          showToast('Đã đồng bộ dữ liệu mới nhất từ máy chủ!', 'success');
          refreshSettingsModalDom();
        } else {
          if (!appState.sessionToken) {
            render();
            showToast('Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.', 'warning');
            return;
          }
          syncNowBtn.disabled = false;
          syncNowBtn.textContent = 'Đồng bộ ngay';
          showToast('Không thể đồng bộ dữ liệu lúc này.', 'warning');
        }
      });
    }

    detailPane.querySelectorAll('#btn-settings-reset-prefs, [data-reset-prefs]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const returnSec = appState.settingsSection || 'guide';
        openConfirmModal({
          title: 'Đặt lại cài đặt mặc định?',
          message: 'Toàn bộ tùy chỉnh giao diện, cỡ chữ, thanh menu và giọng đọc trên thiết bị này sẽ được khôi phục về mặc định.',
          confirmLabel: 'Đặt lại mặc định',
          danger: true,
          onConfirm: () => {
            writeUserSettings({ ...DEFAULT_USER_SETTINGS });
            appState.sidebarExpanded = DEFAULT_USER_SETTINGS.sidebarDefaultExpanded;
            appState.heroBgMode = 'bus';
            appState.loginBgMode = 'bus';
            const prefs = readThemePrefs();
            const userCode = appState.currentUser?.code ? String(appState.currentUser.code).toUpperCase() : '';
            if (userCode && prefs.byUser[userCode]) delete prefs.byUser[userCode];
            const fallbackDefault =
              !isTeacherOwner && isValidThemeId(appState.data?.classInfo?.defaultTheme)
                ? appState.data.classInfo.defaultTheme
                : 'cobalt';
            if (!isTeacherOwner) {
              prefs.activeFallback = fallbackDefault;
              prefs.userChosen = false;
              writeThemePrefs(prefs);
              applyDomTheme(fallbackDefault);
            } else {
              prefs.userChosen = false;
              writeThemePrefs(prefs);
              applyDomTheme('crimson');
            }
            render();
            openSettingsModal(returnSec);
            showToast('Đã khôi phục toàn bộ cài đặt cá nhân về mặc định.', 'success');
          },
          onCancel: () => openSettingsModal(returnSec),
        });
      });
    });
  }

  function openSettingsModal(initialSection = null, opts = {}) {
    const isTeacherOwner = isTeacherOwnerMode();
    const isInternalReopen = Boolean(opts && opts.preserveUi);
    const wantsMenuOverview = !initialSection || initialSection === 'menu' || initialSection === '1';

    if (!wantsMenuOverview) {
      const mapped = normalizeSettingsSection(initialSection, isTeacherOwner);
      if (mapped) appState.settingsSection = mapped;
    } else if (!normalizeSettingsSection(appState.settingsSection, isTeacherOwner)) {
      appState.settingsSection = 'appearance';
    }

    if (isInternalReopen && document.getElementById('settings-shell')) {
      refreshSettingsModalDom();
      return;
    }

    if (!isInternalReopen) {
      if (opts && (opts.mobileView === 'list' || opts.mobileView === 'detail')) {
        appState.settingsMobileView = opts.mobileView;
      } else {
        appState.settingsMobileView = wantsMenuOverview ? 'list' : 'detail';
      }
      if (!(opts && opts.preserveSearch)) {
        appState.settingsSearch = '';
      }
    }

    const ctx = buildSettingsContext();
    const isSearching = Boolean((appState.settingsSearch || '').trim());
    const mobileClass = appState.settingsMobileView === 'detail' ? 'is-mobile-detail' : 'is-mobile-list';

    openModal(
      'Cài đặt',
      `
        <div id="settings-shell" class="settings-modal-shell ${mobileClass} ${isSearching ? 'is-searching' : ''}">
          ${renderSettingsNavHtml(ctx)}
          <section id="settings-detail-pane" class="settings-detail-pane" aria-label="Chi tiết cài đặt">
            ${renderSettingsDetailInnerHtml(ctx)}
          </section>
        </div>
      `,
      'max-w-4xl',
      {
        panelClass: 'settings-modal-panel',
        bodyClass: 'settings-modal-body',
      }
    );

    bindSettingsStaticEvents();
    bindSettingsNavEvents();
    bindSettingsDetailEvents(ctx);
  }

  function applyPlaybackRateToAudios(rateOverride = null) {
    if (typeof document === 'undefined') return;
    const raw = rateOverride !== null ? Number(rateOverride) : readUserSettings().ttsRate;
    const rate = Number.isFinite(raw) ? Math.min(2.0, Math.max(0.5, raw)) : 1.0;
    document.querySelectorAll('audio').forEach((el) => {
      try {
        el.defaultPlaybackRate = rate;
        el.playbackRate = rate;
      } catch (_) {}
    });
  }

  const NOVELTY_VOICE_RE =
    /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|fred|good news|hysterical|jester|organ|princess|ralph|superstar|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;

  function normVoiceLang(lang) {
    return String(lang || '').replace(/_/g, '-').toLowerCase();
  }

  function pickEnglishVoice(voices, accent) {
    if (!Array.isArray(voices) || voices.length === 0) return null;
    const want = normVoiceLang(accent || 'en-US');
    const clean = voices.filter((v) => v && !NOVELTY_VOICE_RE.test(String(v.name || '')));
    const pool = clean.length > 0 ? clean : voices;
    return (
      pool.find((v) => v.localService && normVoiceLang(v.lang) === want) ||
      pool.find((v) => normVoiceLang(v.lang) === want) ||
      pool.find((v) => v.localService && normVoiceLang(v.lang).startsWith(want)) ||
      pool.find((v) => v.localService && normVoiceLang(v.lang).startsWith('en')) ||
      pool.find((v) => normVoiceLang(v.lang).startsWith(want)) ||
      pool.find((v) => {
        const l = normVoiceLang(v.lang);
        return l.startsWith('en-gb') || l.startsWith('en-us');
      }) ||
      pool.find((v) => normVoiceLang(v.lang).startsWith('en')) ||
      null
    );
  }

  function stopSpeech() {
    if (speechDelayTimer) {
      clearTimeout(speechDelayTimer);
      speechDelayTimer = null;
    }
    activeSpeechUtterance = null;
    const synth = global.speechSynthesis;
    if (synth) {
      try {
        if (synth.speaking || synth.pending) {
          synth.cancel();
        }
      } catch (_) {}
    }
    appState.speechState.playing = false;
  }

  function speakEnglish(text, rateOverride = null) {
    const synth = global.speechSynthesis;
    if (!synth) {
      showToast('Trình duyệt không hỗ trợ đọc giọng nói.', 'warning');
      return;
    }
    const cleanText = String(text || '').trim();
    if (!cleanText) return;
    const prefs = readUserSettings();
    const accent = prefs.ttsAccent === 'en-GB' ? 'en-GB' : 'en-US';
    const rawRate =
      typeof rateOverride === 'number' && Number.isFinite(rateOverride)
        ? rateOverride
        : normalizeTtsRate(prefs.ttsRate);
    const rate = Math.min(2.0, Math.max(0.5, rawRate));
    appState.speechState.lastText = cleanText;

    if (speechDelayTimer) {
      clearTimeout(speechDelayTimer);
      speechDelayTimer = null;
    }
    activeSpeechUtterance = null;

    // Must run synchronously within click handler (especially for iOS Safari / WebKit)
    try {
      if (synth.speaking || synth.pending) {
        synth.cancel();
      }
      if (synth.paused) {
        synth.resume();
      }
    } catch (_) {}

    const UtteranceCtor = global.SpeechSynthesisUtterance || SpeechSynthesisUtterance;
    const utter = new UtteranceCtor(cleanText);
    const voices = synth.getVoices ? synth.getVoices() : [];
    const enVoice = pickEnglishVoice(voices, accent);
    if (enVoice) utter.voice = enVoice;
    utter.lang = accent;
    utter.rate = rate;
    utter.pitch = 1;
    activeSpeechUtterance = utter;

    const clearIfActive = () => {
      if (activeSpeechUtterance === utter) {
        activeSpeechUtterance = null;
        appState.speechState.playing = false;
      }
    };
    utter.onend = clearIfActive;
    utter.onerror = clearIfActive;

    appState.speechState.playing = true;
    synth.speak(utter);
    try {
      if (synth.paused) synth.resume();
    } catch (_) {}
    showToast(
      `Đang phát giọng đọc ${accent === 'en-GB' ? 'Anh - Anh' : 'Anh - Mỹ'} (${formatTtsRateLabel(rate)})...`,
      'info'
    );
  }

  // --- Session Persistence & Auth Helpers ---
  function clearLabAutoLogoutTimer() {
    if (labAutoLogoutTimerId) {
      clearInterval(labAutoLogoutTimerId);
      labAutoLogoutTimerId = null;
    }
  }

  function cleanupExamProctorListeners() {
    if (typeof activeExamProctorCleanup === 'function') {
      try {
        activeExamProctorCleanup();
      } catch (_) {}
      activeExamProctorCleanup = null;
    }
  }

  function serializeActiveExam(ex) {
    if (!ex) return null;
    return {
      examId: ex.examId,
      answers: ex.answers || {},
      flagged: ex.flagged || {},
      currentQ: ex.currentQ || 0,
      remainingSec: ex.remainingSec,
      unlimitedTime: Boolean(ex.unlimitedTime),
      questionOrder: Array.isArray(ex.questionOrder) ? ex.questionOrder : null,
      optionOrders: ex.optionOrders && typeof ex.optionOrders === 'object' ? ex.optionOrders : null,
      examPassword: ex.examPassword || '',
      proctorWarnings: Number(ex.proctorWarnings || 0),
      startedAtMs: Number(ex.startedAtMs || 0) || null,
      result: ex.result || null,
    };
  }

  function persistSession() {
    if (!appState.sessionToken || !appState.currentUser) {
      clearSession();
      return;
    }
    try {
      sessionStorage.setItem(
        SESSION_KEY,
        JSON.stringify({
          sessionToken: appState.sessionToken,
          currentUser: appState.currentUser,
          screen: appState.screen,
          studentTab: appState.studentTab,
          teacherTab: appState.teacherTab,
          courseSubTab: appState.courseSubTab,
          courseEditingId: appState.courseEditingId,
          courseStudioTab: appState.courseStudioTab,
          courseStudioView: appState.courseStudioView,
          courseStudioReturnView: appState.courseStudioReturnView,
          courseStudioTopicIdx: appState.courseStudioTopicIdx,
          courseJourneyCourseId: appState.courseJourneyCourseId,
          courseJourneyTab: appState.courseJourneyTab,
          courseJourneyPreviewMode: appState.courseJourneyPreviewMode,
          previewingAsStudent: appState.previewingAsStudent,
          previewStudentCode: appState.previewStudentCode,
          activeExam: serializeActiveExam(appState.activeExam),
        })
      );
    } catch (_) {}
  }

  function clearSession() {
    try {
      sessionStorage.removeItem(SESSION_KEY);
    } catch (_) {}
  }

  function clearCountdownTimer() {
    if (appState.countdownTimerId) {
      clearInterval(appState.countdownTimerId);
      appState.countdownTimerId = null;
    }
  }

  function resetAuthState() {
    clearCountdownTimer();
    clearLabAutoLogoutTimer();
    cleanupExamProctorListeners();
    if (appState.activeExam?.timerId) {
      clearInterval(appState.activeExam.timerId);
    }
    try {
      if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
        Promise.resolve(document.exitFullscreen()).catch(() => {});
      }
    } catch (_) {}
    closeModal();
    stopSpeech();
    resetMaterialWizardDraft();
    pendingRegularFile = null;
    pendingHtmlBundle = null;
    pendingHtmlUnpackPromise = null;
    materialUploadProgress = null;
    isUploadingMaterial = false;
    isSavingCourse = false;
    isUploadingCourseAttachment = false;
    isUploadingCourseCover = false;
    isSendingCourseReminder = false;
    courseDragFromIdx = null;
    courseStudioDragItem = null;
    courseStudioDragUnitIdx = null;
    appState.sessionToken = '';
    appState.currentUser = null;
    appState.data = null;
    appState.previewingAsStudent = false;
    appState.previewStudentCode = '';
    appState.showPassword = false;
    appState.loginSubmitting = false;
    appState.activeExam = null;
    appState.examLobbyId = null;
    appState.examLobbyView = 'info';
    appState.examShowQMap = false;
    appState.examFilter = 'all';
    appState.materialFilter = 'Tất cả';
    appState.materialSearch = '';
    appState.teacherMaterialSearch = '';
    appState.materialUploadMode = '';
    appState.materialUploadStep = 1;
    appState.materialHtmlCode = '';
    appState.teacherSelectedClass = '';
    appState.studentsSubTab = 'roster';
    appState.teacherRosterFolderOpen = false;
    appState.teacherRosterPage = 1;
    appState.teacherCodesPage = 1;
    appState.teacherGradeExamFilter = 'all';
    appState.teacherGradeClassFilter = 'all';
    appState.teacherGradeSearch = '';
    appState.teacherGradeLimit = GRADE_PAGE_SIZE;
    appState.teacherExamSubTab = 'word';
    appState.parsedPreview = null;
    appState.examStudio = global.MS_MAI_EXAM_STUDIO ? global.MS_MAI_EXAM_STUDIO.createInitialState() : null;
    appState.accountsStudio = global.MS_MAI_ACCOUNTS_STUDIO ? global.MS_MAI_ACCOUNTS_STUDIO.createInitialState() : null;
    appState.publicHtmlStudio = global.MS_MAI_PUBLIC_HTML_STUDIO ? global.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState() : null;
    appState.analyticsStudio = global.MS_MAI_ANALYTICS_STUDIO ? global.MS_MAI_ANALYTICS_STUDIO.createInitialState() : null;
    appState.collectionsStudio = global.MS_MAI_COLLECTIONS_STUDIO ? global.MS_MAI_COLLECTIONS_STUDIO.createInitialState() : null;
    appState.pendingExamDeepLink = '';
    appState.loginCode = '';
    appState.loginError = '';
    appState.socialFlow = null;
    appState.settingsSection = 'appearance';
    appState.settingsMobileView = 'list';
    appState.settingsSearch = '';
    appState.dailyQuizSelected = null;
    appState.dailyQuizBonusXp = 0;
    appState.courseSubTab = 'list';
    appState.courseEditingId = null;
    appState.courseTitleDraft = '';
    appState.courseSubDraft = '';
    appState.courseSelectedClasses = [];
    appState.courseDraftLessons = [];
    appState.courseEditingLessonIdx = -1;
    appState.courseLessonTitleDraft = '';
    appState.courseLessonContentDraft = '';
    appState.courseLessonAttachmentDraft = null;
    appState.courseShowAttachPanel = false;
    appState.courseAttachMode = 'choice';
    appState.courseAttachDriveInput = '';
    appState.courseAttachError = '';
    appState.courseFormError = '';
    appState.courseStudioTab = 'content';
    appState.courseStudioView = 'hub';
    appState.courseStudioReturnView = 'hub';
    appState.courseStudioTopicIdx = 0;
    appState.courseStudioItemTypeFilter = 'all';
    appState.courseStudioEditorStep = 1;
    appState.courseStudioProgressClassFilter = 'ALL';
    appState.courseStudioProgressNeedsRemindOnly = false;
    appState.courseStudioRenamingTopic = false;
    appState.courseStudioIsNewItem = false;
    appState.courseStudioDraft = null;
    appState.courseStudioExpandedUnits = {};
    appState.courseStudioSelectedUnitIdx = 0;
    appState.courseStudioSelectedItemIdx = 0;
    appState.courseStudioItemDraft = null;
    appState.courseStudioItemSnapshot = null;
    appState.courseStudioShowClassPicker = false;
    appState.courseStudioEditingUnitIdx = -1;
    appState.courseJourneyCourseId = null;
    appState.courseJourneyTab = 'journey';
    appState.courseJourneyExpandedUnits = {};
    appState.courseJourneySelectedDay = null;
    appState.courseJourneyPreviewMode = false;
    appState.courseJourneyReturnTarget = 'list';
    appState.courseExamReturnContext = null;
    appState.screen = 'welcome';
    clearSession();
    syncPersistentMobileDock(null);
    syncBeforeUnload();
    syncAndApplyUserTheme();
  }

  function authHeaders(extra = {}) {
    const headers = { ...extra };
    if (appState.sessionToken) {
      headers.Authorization = `Bearer ${appState.sessionToken}`;
    }
    return headers;
  }

  function syncBeforeUnload() {
    if (appState.screen === 'exam' && appState.activeExam && !appState.activeExam.result) {
      global.onbeforeunload = (e) => {
        e.preventDefault();
        e.returnValue = '';
        return '';
      };
    } else {
      global.onbeforeunload = null;
    }
  }

  async function loadState() {
    if (!appState.sessionToken) return false;
    try {
      const res = await fetch('/api/state', {
        headers: authHeaders(),
      });
      if (res.status === 401 || res.status === 403) {
        resetAuthState();
        return false;
      }
      if (!res.ok) return false;
      const json = await res.json();
      if (json.exists && json.state) {
        appState.data = json.state;
        return true;
      }
      if (json.exists === false) {
        appState.data = JSON.parse(JSON.stringify(global.MS_MAI_DEFAULT_STATE));
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  }

  async function completeLoginSession(json, customToastMsg = '') {
    appState.sessionToken = json.token;
    appState.currentUser = json.user;
    appState.previewingAsStudent = false;
    appState.previewStudentCode = '';
    appState.activeExam = null;
    appState.loginCode = '';
    appState.loginError = '';
    appState.loginSubmitting = false;
    appState.socialFlow = null;

    const ok = await loadState();
    if (!ok) {
      resetAuthState();
      appState.screen = 'login';
      appState.loginError = 'Không thể tải dữ liệu lớp học. Vui lòng đăng nhập lại.';
      render();
      return false;
    }

    if (json.user.role === 'teacher') {
      try {
        await ensureTeacherStudiosLoaded();
      } catch (err) {
        showToast(err?.message || 'Không thể tải công cụ quản trị giáo viên.', 'error');
      }
    }

    appState.screen = json.user.role === 'teacher' ? 'teacher' : 'student';
    appState.studentTab = 'home';
    appState.teacherTab = 'students';
    appState.teacherSelectedClass = '';
    appState.studentsSubTab = 'roster';
    appState.teacherRosterFolderOpen = false;
    appState.teacherRosterPage = 1;
    appState.teacherCodesPage = 1;
    appState.accountsStudio = global.MS_MAI_ACCOUNTS_STUDIO ? global.MS_MAI_ACCOUNTS_STUDIO.createInitialState() : null;
    appState.publicHtmlStudio = global.MS_MAI_PUBLIC_HTML_STUDIO ? global.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState() : null;
    appState.analyticsStudio = global.MS_MAI_ANALYTICS_STUDIO ? global.MS_MAI_ANALYTICS_STUDIO.createInitialState() : null;
    appState.collectionsStudio = global.MS_MAI_COLLECTIONS_STUDIO ? global.MS_MAI_COLLECTIONS_STUDIO.createInitialState() : null;
    appState.settingsSection = 'appearance';
    appState.settingsMobileView = 'list';
    appState.settingsSearch = '';
    appState.dailyQuizSelected = null;
    appState.dailyQuizBonusXp = 0;
    syncAndApplyUserTheme();
    persistSession();
    syncPortalHistory(appState.screen, { push: false });
    const handledDeepLink = tryHandlePendingExamDeepLink();
    if (!handledDeepLink) {
      render();
    }
    const defaultMsg =
      json.user.role === 'teacher' ? 'Chào mừng Cô Mai quay trở lại!' : `Chào mừng ${json.user.name}!`;
    showToast(customToastMsg || defaultMsg, 'success');
    return true;
  }

  async function authenticateWithOAuthToken({ provider = 'google', accessToken = '', credential = '' }) {
    appState.loginSubmitting = true;
    appState.loginError = '';
    appState.socialFlow = null;
    render();

    try {
      const res = await fetch('/api/social/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ provider: 'google', accessToken, credential }),
      });
      const json = await res.json().catch(() => ({}));
      appState.loginSubmitting = false;

      if (!res.ok || !json.ok) {
        appState.loginError = json.error || 'Không thể xác thực tài khoản Google. Vui lòng thử lại.';
        render();
        return;
      }

      if (json.status === 'logged_in') {
        await completeLoginSession(json, `Chào mừng ${json.user?.name || ''} quay trở lại!`);
        return;
      }

      appState.screen = 'login';

      if (json.status === 'pending_approval') {
        const req = json.request || {};
        appState.socialFlow = {
          step: 'pending_approval',
          claimToken: json.claimToken || '',
          email: req.email || json.email || json.socialEmail || '',
          displayName: req.name || json.displayName || '',
          avatarUrl: req.avatarUrl || json.avatarUrl || '',
          className: req.className || '',
          joinCode: req.joinCode || '',
          request: req,
          loading: false,
          error: '',
        };
        render();
        return;
      }

      appState.socialFlow = {
        step: 'not_enrolled',
        claimToken: json.claimToken || '',
        email: json.email || json.socialEmail || json.socialId || '',
        displayName: json.displayName || '',
        googleDisplayName: json.displayName || '',
        studentFullName: '',
        avatarUrl: json.avatarUrl || '',
        codeChars: Array(10).fill(''),
        loading: false,
        error: '',
        errorField: '',
      };
      render();
    } catch (_) {
      appState.loginSubmitting = false;
      appState.loginError = 'Không thể kết nối máy chủ để xác thực. Vui lòng thử lại.';
      render();
    }
  }

  function startGoogleOAuth() {
    appState.loginError = '';
    try {
      if (global.google?.accounts?.oauth2) {
        appState.loginSubmitting = true;
        render();
        const client = global.google.accounts.oauth2.initTokenClient({
          client_id: GOOGLE_CLIENT_ID,
          scope: 'email profile openid',
          prompt: 'select_account',
          callback: async (tokenResponse) => {
            if (tokenResponse?.error || !tokenResponse?.access_token) {
              appState.loginSubmitting = false;
              appState.loginError = 'Đăng nhập Google chưa hoàn tất hoặc đã bị hủy.';
              render();
              return;
            }
            await authenticateWithOAuthToken({
              provider: 'google',
              accessToken: tokenResponse.access_token,
            });
          },
          error_callback: () => {
            appState.loginSubmitting = false;
            appState.loginError = 'Cửa sổ đăng nhập Google đã bị đóng.';
            render();
          },
        });
        client.requestAccessToken();
      } else {
        const redirectUri = `${global.location.origin}${global.location.pathname}`;
        global.location.href = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${encodeURIComponent(
          GOOGLE_CLIENT_ID
        )}&redirect_uri=${encodeURIComponent(
          redirectUri
        )}&response_type=token&scope=${encodeURIComponent('email profile openid')}&prompt=select_account&state=google`;
      }
    } catch (_) {
      appState.loginSubmitting = false;
      appState.loginError = 'Không thể mở cửa sổ đăng nhập Google.';
      render();
    }
  }

  async function submitJoinCodeRequest() {
    const sf = appState.socialFlow;
    if (!sf || sf.step !== 'not_enrolled' || sf.loading) return;

    const cells = Array.from(document.querySelectorAll('.glogin-code-cell'));
    if (cells.length === 10) {
      sf.codeChars = cells.map((el) =>
        String(el.value || '')
          .replace(/[^A-Za-z0-9]/g, '')
          .toUpperCase()
          .slice(0, 1)
      );
    }
    const nameInputEl = document.getElementById('glogin-student-name');
    if (nameInputEl) {
      sf.studentFullName = String(nameInputEl.value || '');
    }
    const trimmedName = String(sf.studentFullName || '').trim();

    const rawChars = Array.isArray(sf.codeChars) ? sf.codeChars : [];
    const clean = rawChars
      .join('')
      .replace(/[^A-Za-z0-9]/g, '')
      .toUpperCase();
    if (clean.length < 6) {
      sf.errorField = 'code';
      sf.error = 'Vui lòng nhập đầy đủ mã tham gia lớp mà cô Mai đã gửi (VD: 12A1-K7M2Q9).';
      render();
      const firstEmpty = Array.from(document.querySelectorAll('.glogin-code-cell')).find((c) => !c.value);
      firstEmpty?.focus();
      return;
    }
    if (trimmedName.length < 2) {
      sf.errorField = 'name';
      sf.error = 'Vui lòng nhập họ và tên thật của em để cô Mai nhận ra và duyệt vào lớp.';
      render();
      document.getElementById('glogin-student-name')?.focus();
      return;
    }
    const formattedCode = clean.length > 4 ? `${clean.slice(0, 4)}-${clean.slice(4)}` : clean;

    sf.studentFullName = trimmedName;
    sf.loading = true;
    sf.error = '';
    sf.errorField = '';
    render();

    try {
      const res = await fetch('/api/join/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          claimToken: sf.claimToken || '',
          joinCode: formattedCode,
          name: trimmedName,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!appState.socialFlow) return;
      sf.loading = false;

      if (!res.ok || !json.ok) {
        if (res.status === 401) {
          sf.claimToken = '';
          sf.errorField = '';
          sf.error =
            json.error ||
            'Phiên xác thực Google đã hết hạn. Em hãy bấm "Đổi email" để đăng nhập lại nhé.';
        } else {
          sf.errorField = res.status === 400 && String(json.error || '').toLowerCase().includes('họ và tên') ? 'name' : 'code';
          sf.error = json.error || 'Mã tham gia lớp chưa chính xác hoặc không còn hiệu lực.';
        }
        render();
        return;
      }

      if (json.status === 'logged_in') {
        await completeLoginSession(json, `Chào mừng ${json.user?.name || trimmedName} vào lớp!`);
        return;
      }

      if (json.status === 'pending_approval') {
        const req = json.request || {};
        appState.socialFlow = {
          step: 'pending_approval',
          claimToken: json.claimToken || sf.claimToken || '',
          email: req.email || sf.email || '',
          displayName: req.name || trimmedName,
          avatarUrl: req.avatarUrl || sf.avatarUrl || '',
          className: req.className || '',
          joinCode: req.joinCode || formattedCode,
          request: req,
          loading: false,
          error: '',
        };
        render();
        showToast('Đã gửi yêu cầu vào lớp cho cô Mai!', 'success');
        return;
      }

      sf.error = json.error || 'Không thể gửi yêu cầu vào lớp. Vui lòng thử lại.';
      render();
    } catch (_) {
      if (appState.socialFlow) {
        appState.socialFlow.loading = false;
        appState.socialFlow.error = 'Không thể kết nối máy chủ. Vui lòng thử lại.';
        render();
      }
    }
  }

  async function checkJoinApprovalStatus() {
    const sf = appState.socialFlow;
    if (!sf || sf.step !== 'pending_approval' || sf.loading) return;

    sf.loading = true;
    sf.error = '';
    render();

    try {
      const res = await fetch('/api/join/check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          claimToken: sf.claimToken || '',
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!appState.socialFlow) return;
      sf.loading = false;

      if (res.status === 401) {
        sf.error =
          json.error ||
          'Phiên kiểm tra đã hết hạn. Em hãy bấm "Dùng email khác" để đăng nhập lại Google nhé.';
        render();
        return;
      }

      if (!res.ok || !json.ok) {
        sf.error = json.error || 'Không thể kiểm tra trạng thái duyệt lúc này. Vui lòng thử lại.';
        render();
        return;
      }

      if (json.status === 'logged_in') {
        await completeLoginSession(json, `Cô Mai đã duyệt! Chào mừng ${json.user?.name || ''}!`);
        return;
      }

      if (json.status === 'pending_approval') {
        if (json.request) {
          sf.request = json.request;
          sf.className = json.request.className || sf.className || '';
          sf.joinCode = json.request.joinCode || sf.joinCode || '';
          sf.email = json.request.email || sf.email || '';
          sf.displayName = json.request.name || sf.displayName || '';
        }
        render();
        showToast('Cô Mai đang xem xét yêu cầu của em. Vui lòng thử lại sau nhé!', 'info');
        return;
      }

      const rejectedMsg = json.error || 'Yêu cầu của em chưa được duyệt hoặc đã bị từ chối.';
      appState.socialFlow = {
        step: 'not_enrolled',
        claimToken: sf.claimToken || '',
        email: sf.email || '',
        displayName: sf.displayName || '',
        avatarUrl: sf.avatarUrl || '',
        codeChars: Array(10).fill(''),
        loading: false,
        error: rejectedMsg,
      };
      render();
      showToast(rejectedMsg, 'warning');
    } catch (_) {
      if (appState.socialFlow) {
        appState.socialFlow.loading = false;
        appState.socialFlow.error = 'Không thể kết nối máy chủ. Vui lòng thử lại.';
        render();
      }
    }
  }

  async function saveState(silent = false) {
    if (!appState.data || !appState.sessionToken) return false;
    try {
      const res = await fetch('/api/state', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ state: appState.data }),
      });
      if (res.status === 401 || res.status === 403) {
        if (!silent) showToast('Phiên đăng nhập đã hết hạn hoặc không có quyền thực hiện.', 'error');
        return false;
      }
      if (!res.ok) {
        if (!silent) showToast('Không thể lưu dữ liệu lên server.', 'warning');
        return false;
      }
      return true;
    } catch (_) {
      if (!silent) showToast('Mất kết nối server, không thể lưu thay đổi.', 'warning');
      return false;
    }
  }

  async function uploadFileToServer(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = async () => {
        try {
          const res = await fetch('/api/upload', {
            method: 'POST',
            headers: authHeaders({ 'Content-Type': 'application/json' }),
            body: JSON.stringify({
              filename: file.name,
              dataUrl: reader.result,
            }),
          });
          const data = await res.json();
          if (!res.ok || !data.ok) throw new Error(data.error || 'Upload failed');
          resolve(data);
        } catch (err) {
          reject(err);
        }
      };
      reader.onerror = () => reject(new Error('Không thể đọc file từ máy tính.'));
      reader.readAsDataURL(file);
    });
  }

  async function apiFetch(url, opts = {}) {
    const method = opts.method || 'GET';
    const extraHeaders = { ...(opts.headers || {}) };
    let body = opts.body;
    if (body !== undefined && body !== null && typeof body === 'object' && !(body instanceof FormData)) {
      if (!extraHeaders['Content-Type']) extraHeaders['Content-Type'] = 'application/json';
      body = JSON.stringify(body);
    }
    try {
      const res = await fetch(url, {
        ...opts,
        method,
        headers: authHeaders(extraHeaders),
        body,
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        return {
          ...json,
          ok: false,
          status: res.status,
          error: json.error || `Lỗi máy chủ (HTTP ${res.status}).`,
        };
      }
      return json;
    } catch (err) {
      return {
        ok: false,
        status: 0,
        error: err?.message || 'Mất kết nối máy chủ.',
      };
    }
  }

  function stripExamQueryParamFromUrl() {
    try {
      const url = new URL(global.location.href);
      if (url.searchParams.has('exam')) {
        url.searchParams.delete('exam');
        const nextUrl = `${url.pathname}${url.search}${url.hash}`;
        global.history.replaceState(null, '', nextUrl || '/lop-hoc/');
      }
    } catch (_) {}
  }

  function tryHandlePendingExamDeepLink() {
    const deepId = String(appState.pendingExamDeepLink || '').trim();
    if (!deepId || !appState.data || !appState.currentUser) return false;
    appState.pendingExamDeepLink = '';
    stripExamQueryParamFromUrl();
    const exams = Array.isArray(appState.data.exams) ? appState.data.exams : [];
    const match = exams.find((ex) => String(ex?.id || '').trim() === deepId);
    if (!match) {
      showToast('Không tìm thấy đề thi được chia sẻ hoặc em không có quyền truy cập đề này.', 'warning');
      return false;
    }
    openExamLobby(match.id, 'info');
    return true;
  }

  // --- Sandboxed HTML App Helpers, JSZip Unpacker & Storage Bridge ---
  const HTML_APP_STORAGE_PREFIX = 'ms_mai_html_app_v1:';
  const HTML_APP_MAX_FILES = 250;
  const HTML_APP_MAX_FILE_BYTES = 10 * 1024 * 1024;
  const HTML_APP_MAX_TOTAL_BYTES = 25 * 1024 * 1024;
  const HTML_APP_BATCH_MAX_FILES = 15;
  const HTML_APP_BATCH_MAX_PAYLOAD = 1200000;
  const HTML_APP_STORAGE_CAP_BYTES = 256 * 1024;
  const HTML_APP_BLOCKED_EXTS = new Set([
    '.exe',
    '.dll',
    '.bat',
    '.cmd',
    '.ps1',
    '.sh',
    '.msi',
    '.vbs',
    '.php',
    '.py',
    '.rb',
    '.pl',
    '.jar',
    '.com',
    '.scr',
  ]);
  const HTML_APP_MIME_MAP = {
    '.html': 'text/html; charset=utf-8',
    '.htm': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.mjs': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.map': 'application/json; charset=utf-8',
    '.svg': 'image/svg+xml; charset=utf-8',
    '.txt': 'text/plain; charset=utf-8',
    '.md': 'text/plain; charset=utf-8',
    '.csv': 'text/csv; charset=utf-8',
    '.xml': 'application/xml; charset=utf-8',
    '.vtt': 'text/vtt; charset=utf-8',
    '.srt': 'text/plain; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.gif': 'image/gif',
    '.ico': 'image/x-icon',
    '.bmp': 'image/bmp',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav',
    '.ogg': 'audio/ogg',
    '.m4a': 'audio/mp4',
    '.aac': 'audio/aac',
    '.mp4': 'video/mp4',
    '.webm': 'video/webm',
    '.woff': 'font/woff',
    '.woff2': 'font/woff2',
    '.ttf': 'font/ttf',
    '.otf': 'font/otf',
    '.eot': 'application/vnd.ms-fontobject',
    '.wasm': 'application/wasm',
  };

  function isHtmlAppMaterial(mat) {
    return Boolean(
      mat?.isHtmlApp ||
        ['HTML', 'HTM', 'HTML_ZIP', 'APP'].includes(String(mat?.fileType || '').toUpperCase()) ||
        String(mat?.fileUrl || '').startsWith('/html-apps/') ||
        /\.html?(\?|$)/i.test(String(mat?.fileUrl || ''))
    );
  }

  function formatAppBundleSize(bytes) {
    const n = Number(bytes || 0);
    if (n >= 1024 * 1024) {
      return `${(n / (1024 * 1024)).toFixed(2).replace(/\.?0+$/, '')} MB`;
    }
    return `${Math.max(1, Math.round(n / 1024))} KB`;
  }

  function suggestTitleFromFilename(fileName) {
    return String(fileName || '')
      .replace(/\.[^.]+$/, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  const REGULAR_FILE_MAX_BYTES = 15 * 1024 * 1024;
  const ALLOWED_MATERIAL_EXTENSIONS = new Set([
    '.html', '.htm', '.zip',
    '.pdf', '.doc', '.docx', '.ppt', '.pptx', '.xls', '.xlsx', '.txt', '.md', '.csv',
    '.mp3', '.wav', '.ogg', '.m4a', '.aac',
    '.mp4', '.webm', '.mov',
    '.png', '.jpg', '.jpeg', '.webp', '.gif',
  ]);
  const MATERIAL_CATEGORIES = [
    'Tài liệu',
    'Video',
    'Ứng dụng HTML',
    'Bài nghe',
    'Hình ảnh',
    'Ngữ pháp',
    'Từ vựng',
  ];

  function normalizeMaterialCategory(rawCat) {
    const c = String(rawCat || '').trim();
    if (c === 'Listening Audio') return 'Bài nghe';
    if (c === 'Đề cương') return 'Tài liệu';
    return c || 'Tài liệu';
  }

  function suggestCategoryForMaterial(sourceType, fileName = '') {
    if (sourceType === 'html') return 'Ứng dụng HTML';
    if (sourceType === 'drive') return 'Tài liệu';
    const ext = getFileExtLower(fileName);
    if (['.html', '.htm', '.zip'].includes(ext)) return 'Ứng dụng HTML';
    if (['.mp4', '.webm', '.mov'].includes(ext)) return 'Video';
    if (['.mp3', '.wav', '.ogg', '.m4a', '.aac'].includes(ext)) return 'Bài nghe';
    if (['.png', '.jpg', '.jpeg', '.webp', '.gif'].includes(ext)) return 'Hình ảnh';
    return 'Tài liệu';
  }

  function validateDriveUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) {
      return { valid: false, error: 'Vui lòng dán đường link Google Drive hoặc Google Docs.' };
    }
    const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try {
      const parsed = new URL(candidate);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        return { valid: false, error: 'Đường dẫn phải bắt đầu bằng https://.' };
      }
      const host = parsed.hostname.toLowerCase();
      const allowedHost =
        host === 'drive.google.com' ||
        host.endsWith('.drive.google.com') ||
        host === 'docs.google.com';
      if (!allowedHost) {
        return {
          valid: false,
          error: 'Link không hợp lệ. Vui lòng dán link từ drive.google.com hoặc docs.google.com.',
        };
      }
      if (!parsed.pathname || parsed.pathname === '/') {
        return {
          valid: false,
          error: 'Link Drive chưa trỏ tới tệp hoặc thư mục cụ thể.',
        };
      }
      return { valid: true, url: parsed.toString() };
    } catch (_) {
      return {
        valid: false,
        error: 'Định dạng URL không hợp lệ. Vui lòng kiểm tra lại link Google Drive.',
      };
    }
  }

  function formatShortDriveUrl(url) {
    const res = validateDriveUrl(url);
    const clean = res.valid ? res.url : String(url || '').trim();
    const stripped = clean.replace(/^https?:\/\//i, '');
    if (stripped.length <= 44) return stripped;
    return `${stripped.slice(0, 26)}...${stripped.slice(-14)}`;
  }

  function validateWebUrl(rawUrl) {
    let raw = String(rawUrl || '').trim();
    if (!raw) {
      return { valid: false, error: 'Vui lòng nhập đường link trang web hoặc tài liệu.' };
    }
    if (/^[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)+/.test(raw) && !/^https?:\/\//i.test(raw)) {
      raw = `https://${raw}`;
    }
    try {
      const parsed = new URL(raw);
      if (!['https:', 'http:'].includes(parsed.protocol) || !parsed.hostname || !parsed.hostname.includes('.')) {
        return {
          valid: false,
          error: 'Chỉ chấp nhận đường link web hợp lệ bắt đầu bằng https:// hoặc http://.',
        };
      }
      return {
        valid: true,
        url: parsed.toString(),
        host: parsed.hostname.replace(/^www\./i, ''),
      };
    } catch (_) {
      return {
        valid: false,
        error: 'Định dạng link web không hợp lệ. Ví dụ: https://msmaihuynhenglish.com/',
      };
    }
  }

  function formatShortWebUrl(url) {
    const res = validateWebUrl(url);
    const clean = res.valid ? res.url : String(url || '').trim();
    const stripped = clean.replace(/^https?:\/\//i, '');
    if (stripped.length <= 48) return stripped;
    return `${stripped.slice(0, 30)}...${stripped.slice(-14)}`;
  }

  function isWebLinkMaterial(mat) {
    if (!mat) return false;
    if (mat.sourceType === 'weblink') return true;
    return String(mat.fileType || '').toUpperCase() === 'WEB';
  }

  const KNOWN_NON_EMBEDDABLE_HOSTS = [
    'blooket.com',
    'kahoot.it',
    'kahoot.com',
    'quizizz.com',
    'wayground.com',
    'facebook.com',
    'instagram.com',
    'tiktok.com',
    'twitter.com',
    'x.com',
    'notion.so',
    'notion.site',
    'canva.com',
    'forms.gle',
    'github.com',
    'zalo.me',
  ];

  function isKnownNonEmbeddableHost(url) {
    try {
      const parsed = new URL(String(url || '').trim());
      const h = String(parsed.hostname || '').toLowerCase().replace(/\.$/, '');
      if (!h) return false;
      return KNOWN_NON_EMBEDDABLE_HOSTS.some((d) => h === d || h.endsWith(`.${d}`));
    } catch (_) {
      return false;
    }
  }

  function getSmartWebEmbedUrl(url) {
    try {
      const parsed = new URL(String(url || '').trim());
      const h = String(parsed.hostname || '').toLowerCase();
      let videoId = '';
      if (h === 'youtu.be') {
        videoId = String(parsed.pathname || '').replace(/^\/+/, '').split('/')[0];
      } else if (h === 'youtube.com' || h.endsWith('.youtube.com')) {
        if (parsed.pathname === '/watch') {
          videoId = parsed.searchParams.get('v') || '';
        } else if (parsed.pathname.startsWith('/shorts/') || parsed.pathname.startsWith('/embed/')) {
          videoId = parsed.pathname.split('/')[2] || '';
        }
      }
      if (videoId && /^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) {
        return `https://www.youtube.com/embed/${videoId}`;
      }
    } catch (_) {}
    return '';
  }

  function formatWebSiteName(host, preview) {
    const fromPreview = String(preview?.siteName || '').trim();
    if (fromPreview) return fromPreview;
    const h = String(host || '').trim().toLowerCase();
    if (!h) return 'Website';
    if (h === 'blooket.com' || h.endsWith('.blooket.com')) return 'Blooket';
    if (h === 'kahoot.it' || h === 'kahoot.com' || h.endsWith('.kahoot.com')) return 'Kahoot!';
    if (h === 'quizizz.com' || h.endsWith('.quizizz.com')) return 'Quizizz';
    if (h === 'canva.com' || h.endsWith('.canva.com')) return 'Canva';
    return h;
  }

  function renderWebLinkRichCard({
    url,
    title = '',
    preview = null,
    host = '',
    showTryEmbedBtn = false,
  }) {
    const webCheck = validateWebUrl(url);
    const safeUrl = webCheck.valid ? webCheck.url : String(url || '').trim();
    const resolvedHost = String(preview?.host || host || (webCheck.valid ? webCheck.host : '') || '').trim();
    const siteName = formatWebSiteName(resolvedHost, preview);
    const displayTitle = String(preview?.title || title || siteName || resolvedHost || 'Trang web bên ngoài').trim();
    const displayDesc =
      String(preview?.description || '').trim() ||
      'Trang web này bật bảo mật chống nhúng trong khung xem trước. Bấm nút bên dưới để mở trực tiếp đầy đủ tính năng ở tab mới.';
    const safeImage = /^https:\/\//i.test(String(preview?.image || '').trim())
      ? String(preview.image).trim()
      : '';
    const faviconUrl =
      /^https:\/\//i.test(String(preview?.favicon || '').trim())
        ? String(preview.favicon).trim()
        : resolvedHost
          ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(resolvedHost)}&sz=64`
          : '';

    return `
      <div class="mat-weblink-card">
        ${
          safeImage
            ? `<div class="mat-weblink-card-cover">
                <img src="${escapeHtml(safeImage)}" alt="" class="mat-weblink-card-img" loading="lazy" referrerpolicy="no-referrer" onerror="this.parentElement.remove()" />
              </div>`
            : ''
        }
        <div class="mat-weblink-card-body">
          <div class="mat-weblink-card-meta">
            <span class="mat-weblink-card-site">
              ${
                faviconUrl
                  ? `<img src="${escapeHtml(faviconUrl)}" alt="" class="mat-weblink-card-favicon" loading="lazy" referrerpolicy="no-referrer" onerror="this.style.display='none'" />`
                  : ''
              }
              <span>${escapeHtml(siteName || resolvedHost)}</span>
            </span>
            <span class="mat-weblink-card-badge">✓ Link hợp lệ · Mở tab mới</span>
          </div>
          <div class="mat-weblink-card-title">${escapeHtml(displayTitle)}</div>
          <p class="mat-weblink-card-desc">${escapeHtml(displayDesc)}</p>
          <div class="mat-weblink-card-url font-mono">${escapeHtml(formatShortWebUrl(safeUrl))}</div>
          <div class="mat-weblink-card-actions">
            <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold shrink-0">
              <span>Mở trang web trong tab mới ↗</span>
            </a>
            ${
              showTryEmbedBtn
                ? `<button type="button" id="btn-mat-try-embed-weblink" class="mat-secondary-pill-btn cursor-pointer">Thử nhúng trực tiếp</button>`
                : ''
            }
          </div>
        </div>
      </div>
    `;
  }

  function getGoogleDriveEmbedUrl(url) {
    try {
      const parsed = new URL(String(url || '').trim());
      const fileMatch = parsed.pathname.match(/\/file\/d\/([^/]+)/);
      if (fileMatch) {
        return `https://drive.google.com/file/d/${fileMatch[1]}/preview`;
      }
      const docMatch = parsed.pathname.match(/^\/(document|spreadsheets|presentation)\/d\/([^/]+)/);
      if (docMatch) {
        return `https://docs.google.com/${docMatch[1]}/d/${docMatch[2]}/preview`;
      }
      const idParam = parsed.searchParams.get('id');
      if (parsed.hostname === 'drive.google.com' && idParam) {
        return `https://drive.google.com/file/d/${encodeURIComponent(idParam)}/preview`;
      }
    } catch (_) {}
    return '';
  }

  function countCodeLines(text) {
    const raw = String(text || '');
    if (!raw.trim()) return 0;
    return raw.split(/\r?\n/).length;
  }

  function isDriveMaterial(mat) {
    if (!mat) return false;
    if (mat.sourceType === 'drive') return true;
    const fType = String(mat.fileType || '').toUpperCase();
    if (fType === 'DRIVE') return true;
    return /^https?:\/\/(drive|docs)\.google\.com\//i.test(String(mat.fileUrl || ''));
  }

  function resolveSelectedTargetClassValue() {
    const selected = Array.isArray(appState.materialSelectedClasses)
      ? appState.materialSelectedClasses.filter(Boolean)
      : [];
    if (selected.length === 0) return 'Tất cả lớp';
    return selected.join(', ');
  }

  function resetMaterialWizardDraft() {
    appState.materialUploadStep = 1;
    appState.materialUploadMode = '';
    appState.materialTitle = '';
    appState.materialCategory = 'Tài liệu';
    appState.materialSelectedClasses = [];
    appState.materialWebUrl = '';
    appState.materialWebConfirmed = false;
    appState.materialWebPreview = null;
    appState.materialWebPreviewLoading = false;
    appState.materialWebForceIframe = false;
    webPreviewReqSeq += 1;
    appState.materialDriveUrl = '';
    appState.materialDriveConfirmed = false;
    appState.materialShowNotes = false;
    appState.materialNotes = '';
    appState.materialStepError = '';
    pendingRegularFile = null;
    pendingHtmlBundle = null;
    pendingHtmlUnpackPromise = null;
    materialUploadProgress = null;
  }

  function parseCourseTargetClasses(targetClass) {
    const raw = String(targetClass || '').trim();
    if (!raw || raw.toUpperCase() === 'ALL' || raw.toLowerCase() === 'tất cả lớp') {
      return [];
    }
    const managed = getManagedClasses();
    const parts = raw
      .split(',')
      .map((s) => s.trim().replace(/^lớp\s+/i, ''))
      .filter((s) => s && s.toUpperCase() !== 'ALL' && s.toLowerCase() !== 'tất cả lớp');
    const seen = new Set();
    const list = [];
    parts.forEach((p) => {
      const matched = managed.find((m) => m.toUpperCase() === p.toUpperCase()) || p;
      const key = matched.toUpperCase();
      if (!seen.has(key)) {
        seen.add(key);
        list.push(matched);
      }
    });
    return list;
  }

  function resolveCourseTargetClassValue() {
    const selected = Array.isArray(appState.courseSelectedClasses)
      ? appState.courseSelectedClasses.filter(Boolean)
      : [];
    if (selected.length === 0) return 'Tất cả lớp';
    return selected.join(', ');
  }

  function countStudentsForCourse(targetClass) {
    const students = Array.isArray(appState.data?.students) ? appState.data.students : [];
    const classes = parseCourseTargetClasses(targetClass);
    if (classes.length === 0) return students.length;
    const clsSet = new Set(classes.map((c) => c.toUpperCase()));
    return students.filter((s) => clsSet.has(String(s.className || '').trim().toUpperCase())).length;
  }

  function extractPlainLessonText(lesson) {
    if (!lesson) return '';
    if (typeof lesson.rawContent === 'string' && lesson.rawContent.trim()) {
      return lesson.rawContent;
    }
    const html = String(lesson.content || '');
    if (!html) return '';
    const withNewlines = html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6])>/gi, '\n')
      .replace(/<li[^>]*>/gi, '• ');
    const tmp = document.createElement('div');
    tmp.innerHTML = withNewlines;
    return String(tmp.textContent || tmp.innerText || '')
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function formatLessonContentHtml(rawText) {
    const clean = String(rawText || '').trim();
    if (!clean) return '';
    return `<p>${escapeHtml(clean).replace(/\r?\n/g, '<br/>')}</p>`;
  }

  const COURSE_ITEM_TYPE_LABELS = {
    document: 'Tài liệu',
    lecture: 'Bài giảng',
    link: 'Liên kết',
    exam: 'Đề thi',
  };

  function getCourseItemTypeLabel(type) {
    return COURSE_ITEM_TYPE_LABELS[type] || 'Bài giảng';
  }

  function getCourseItemIcon(type) {
    if (type === 'document') return ICONS.doc;
    if (type === 'link') return ICONS.linkChain;
    if (type === 'exam') return ICONS.clipboard;
    return ICONS.bookOpen;
  }

  function createCourseItemId(prefix = 'item') {
    return `${prefix}-${Date.now()}-${Math.floor(Math.random() * 10000)}`;
  }

  function normalizeCourseItem(rawItem, idx = 0) {
    const it = rawItem && typeof rawItem === 'object' ? rawItem : {};
    let type = String(it.type || '').trim().toLowerCase();
    if (type === 'material') type = 'document';
    if (!['document', 'lecture', 'link', 'exam'].includes(type)) {
      if (it.examId) type = 'exam';
      else if (it.attachment?.type === 'drive') type = 'link';
      else if (it.attachment?.type === 'file' && !extractPlainLessonText(it)) type = 'document';
      else type = 'lecture';
    }
    const rawText = extractPlainLessonText(it);
    const contentHtml = it.content ? String(it.content) : formatLessonContentHtml(rawText);
    const url = String(it.url || it.attachment?.url || '').trim();
    const attachment = it.attachment && it.attachment.url ? { ...it.attachment } : null;
    const linkedExam = it.examId
      ? (appState.data?.exams || []).find((ex) => ex.id === it.examId)
      : null;
    const parsedQ = Number(it.questionCount);
    const defaultQ = linkedExam ? (linkedExam.questions || []).length : 0;
    const questionCount =
      Number.isFinite(parsedQ) && parsedQ > 0 ? parsedQ : defaultQ > 0 ? defaultQ : 0;
    const defaultDuration =
      type === 'exam' && linkedExam && linkedExam.durationMinutes
        ? `${linkedExam.durationMinutes} phút`
        : type === 'exam'
        ? '40 phút'
        : '15 phút';
    const duration = String(it.duration || '').trim() || defaultDuration;
    const parsedAttempts = Number.parseInt(String(it.maxAttempts ?? ''), 10);
    const maxAttempts =
      Number.isFinite(parsedAttempts) && parsedAttempts > 0
        ? parsedAttempts
        : type === 'exam'
        ? 2
        : 0;
    return {
      id: String(it.id || `item-${idx + 1}`),
      type,
      title: String(it.title || `Mục ${idx + 1}`),
      duration,
      questionCount,
      examId: String(it.examId || ''),
      dueDate: String(it.dueDate || ''),
      maxAttempts,
      required: it.required !== false,
      visible: it.visible !== false,
      url,
      rawContent: rawText,
      content: contentHtml,
      attachment,
    };
  }

  function normalizeCourseStructure(course) {
    const c = course && typeof course === 'object' ? course : {};
    const legacyLessons = Array.isArray(c.lessons) ? c.lessons.map((l) => ({ ...l })) : [];
    const units = Array.isArray(c.units)
      ? c.units.map((u, uIdx) => ({
          id: String(u?.id || `unit-${uIdx + 1}`),
          title: String(u?.title || `UNIT ${uIdx + 1}`),
          visible: u?.visible !== false,
          items: Array.isArray(u?.items)
            ? u.items.map((it, iIdx) => normalizeCourseItem(it, iIdx))
            : [],
        }))
      : legacyLessons.length > 0
      ? [
          {
            id: 'unit-1',
            title: 'UNIT 1',
            visible: true,
            items: legacyLessons.map((les, iIdx) => normalizeCourseItem(les, iIdx)),
          },
        ]
      : [];

    const schedule = Array.isArray(c.schedule)
      ? c.schedule.map((s, sIdx) => ({
          id: String(s?.id || `sch-${sIdx + 1}`),
          time: String(s?.time || '19:00'),
          dayLabel: String(s?.dayLabel || 'HÔM NAY'),
          dayNumber: String(s?.dayNumber || '21'),
          title: String(s?.title || ''),
          subtitle: String(s?.subtitle || ''),
          status: ['soon', 'due', 'quiz', 'upcoming'].includes(String(s?.status || ''))
            ? String(s.status)
            : 'upcoming',
        }))
      : [];

    const parsedRatingCount = Number(c.ratingCount);
    const status =
      c.status === 'draft'
        ? 'draft'
        : c.status === 'published'
        ? 'published'
        : 'published';

    const rawGrading = c.gradingPolicy && typeof c.gradingPolicy === 'object' ? c.gradingPolicy : {};
    const parsedScale = Number(rawGrading.scale);
    const parsedPass = Number(rawGrading.passScore);
    const parsedDefAttempts = Number.parseInt(String(rawGrading.defaultMaxAttempts ?? ''), 10);
    const parsedDueDays = Number.parseInt(String(rawGrading.defaultDueDays ?? ''), 10);
    const gradingPolicy = {
      scale: Number.isFinite(parsedScale) && parsedScale > 0 ? parsedScale : 10,
      passScore: Number.isFinite(parsedPass) && parsedPass >= 0 ? parsedPass : 5,
      defaultMaxAttempts: Number.isFinite(parsedDefAttempts) && parsedDefAttempts >= 0 ? parsedDefAttempts : 2,
      defaultDueDays: Number.isFinite(parsedDueDays) && parsedDueDays >= 0 ? parsedDueDays : 7,
      latePolicy: ['allow', 'deduct', 'block'].includes(String(rawGrading.latePolicy || ''))
        ? String(rawGrading.latePolicy)
        : 'allow',
      configured: Boolean(rawGrading.configured),
    };

    const rawPub = c.publishSettings && typeof c.publishSettings === 'object' ? c.publishSettings : {};
    const publishSettings = {
      mode: rawPub.mode === 'scheduled' ? 'scheduled' : 'immediate',
      openAt: String(rawPub.openAt || ''),
      closeAt: String(rawPub.closeAt || ''),
      allowPreviewBeforeOpen: Boolean(rawPub.allowPreviewBeforeOpen),
      showInCatalog: rawPub.showInCatalog !== false,
    };

    return {
      ...c,
      id: String(c.id || ''),
      title: String(c.title || ''),
      subtitle: String(c.subtitle || ''),
      targetClass: c.targetClass != null ? String(c.targetClass) : '',
      lessons: legacyLessons,
      coverImage: String(c.coverImage || ''),
      gradient: c.gradient || 'from-rose-600 to-red-700',
      progress: Number.isFinite(Number(c.progress)) ? Number(c.progress) : 0,
      status,
      weeklySchedule: String(c.weeklySchedule || ''),
      weekLabel: String(c.weekLabel || ''),
      meetUrl: String(c.meetUrl || ''),
      instructorName: c.instructorName != null ? String(c.instructorName) : 'Cô Mai Huỳnh',
      rating: String(c.rating || '4,9'),
      ratingCount: Number.isFinite(parsedRatingCount) ? parsedRatingCount : 32,
      gradingPolicy,
      publishSettings,
      units,
      schedule,
    };
  }

  function syncCourseLegacyLessons(course) {
    if (!course || typeof course !== 'object') return course;
    const units = Array.isArray(course.units) ? course.units : [];
    const flattened = [];
    units.forEach((u) => {
      if (!u || u.visible === false) return;
      (u?.items || []).forEach((item) => {
        if (!item || item.visible === false) return;
        const att = item.attachment
          ? { ...item.attachment }
          : item.url
          ? {
              type: /^https?:\/\/(drive|docs)\.google\.com\//i.test(item.url) ? 'drive' : 'link',
              name: item.title || 'Liên kết học tập',
              url: item.url,
            }
          : null;
        flattened.push({
          id: item.id,
          title: item.title,
          duration: item.duration || '15 phút',
          rawContent: item.rawContent || '',
          content: item.content || formatLessonContentHtml(item.rawContent || ''),
          attachment: att,
          type: item.type,
          examId: item.examId || '',
          url: item.url || '',
        });
      });
    });
    course.lessons = flattened;
    return course;
  }

  function getCourseProgressUserKey() {
    if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
      return String(appState.currentUser.code || 'COMAI').trim().toUpperCase();
    }
    const stu = getActiveStudent();
    return String(stu?.code || appState.currentUser?.code || 'GUEST').trim().toUpperCase();
  }

  function readCourseProgressCacheMap(userKey) {
    if (isStorageConsentDeclined()) {
      return inMemoryCourseProgressMap[userKey] && typeof inMemoryCourseProgressMap[userKey] === 'object'
        ? inMemoryCourseProgressMap[userKey]
        : {};
    }
    try {
      const raw = localStorage.getItem(COURSE_PROGRESS_CACHE_KEY);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed[userKey] === 'object' ? parsed[userKey] : {};
    } catch (_) {
      return {};
    }
  }

  function writeCourseProgressCacheMap(userKey, progressMap) {
    const clean = progressMap && typeof progressMap === 'object' ? progressMap : {};
    inMemoryCourseProgressMap[userKey] = clean;
    if (isStorageConsentDeclined()) return;
    try {
      const raw = localStorage.getItem(COURSE_PROGRESS_CACHE_KEY);
      const all = raw ? JSON.parse(raw) || {} : {};
      all[userKey] = clean;
      localStorage.setItem(COURSE_PROGRESS_CACHE_KEY, JSON.stringify(all));
    } catch (_) {}
  }

  function normalizeProgressEntry(raw) {
    const base = raw && typeof raw === 'object' ? raw : {};
    return {
      items: base.items && typeof base.items === 'object' ? { ...base.items } : {},
      lastItemId: String(base.lastItemId || ''),
      bookmarked: Boolean(base.bookmarked),
    };
  }

  function getCourseProgressForUser(courseId) {
    const cid = String(courseId || '').trim();
    if (!cid) return { items: {}, lastItemId: '', bookmarked: false };
    const userKey = getCourseProgressUserKey();
    const cachedMap = readCourseProgressCacheMap(userKey);
    const cachedCp = cachedMap[cid] || {};

    let serverCp = null;
    if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
      serverCp = appState.data?.teacherAccount?.courseProgress?.[cid] || appState.currentUser?.courseProgress?.[cid];
    } else {
      const stu = getActiveStudent();
      const stuFromData = (appState.data?.students || []).find(
        (s) => String(s.code || '').trim().toUpperCase() === userKey
      );
      serverCp =
        stuFromData?.courseProgress?.[cid] ||
        stu?.courseProgress?.[cid] ||
        (String(appState.currentUser?.code || '').trim().toUpperCase() === userKey
          ? appState.currentUser?.courseProgress?.[cid]
          : null);
    }

    if (serverCp && typeof serverCp === 'object') {
      const normalized = normalizeProgressEntry(serverCp);
      if (!appState.sessionToken && cachedCp.items) {
        normalized.items = { ...cachedCp.items, ...normalized.items };
      }
      return normalized;
    }
    return normalizeProgressEntry(cachedCp);
  }

  function applyLocalCourseProgressPatch(courseId, payload = {}) {
    const userKey = getCourseProgressUserKey();
    let targetRec = null;
    if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
      if (appState.data) {
        appState.data.teacherAccount = appState.data.teacherAccount || { code: 'COMAI', role: 'teacher' };
        targetRec = appState.data.teacherAccount;
      }
    } else if (appState.data?.students) {
      targetRec = appState.data.students.find(
        (s) => String(s.code || '').trim().toUpperCase() === userKey
      );
    }

    const existingAll =
      (targetRec && typeof targetRec.courseProgress === 'object' ? { ...targetRec.courseProgress } : null) ||
      readCourseProgressCacheMap(userKey);
    const cp = normalizeProgressEntry(existingAll[courseId]);
    if (typeof payload.bookmarked === 'boolean') {
      cp.bookmarked = payload.bookmarked;
    }
    const itemId = String(payload.itemId || '').trim();
    if (itemId) {
      const prevItem = cp.items[itemId] || {};
      const pctRaw = payload.pct;
      const pctVal =
        typeof pctRaw === 'number' && Number.isFinite(pctRaw)
          ? Math.max(0, Math.min(100, pctRaw))
          : payload.completed !== false
          ? 100
          : 0;
      cp.items[itemId] = {
        pct: pctVal,
        completed: payload.completed !== undefined ? Boolean(payload.completed) : pctVal >= 100,
        score: payload.score !== undefined ? payload.score : prevItem.score ?? null,
        updatedAt: Date.now(),
      };
      cp.lastItemId = itemId;
    }
    existingAll[courseId] = cp;
    if (targetRec) {
      targetRec.courseProgress = existingAll;
    }
    if (
      appState.currentUser &&
      String(appState.currentUser.code || '').trim().toUpperCase() === userKey
    ) {
      appState.currentUser.courseProgress = existingAll;
    }
    writeCourseProgressCacheMap(userKey, existingAll);
    return existingAll;
  }

  async function updateCourseProgress(courseId, payload = {}) {
    const cid = String(courseId || '').trim();
    if (!cid) return false;
    const userKey = getCourseProgressUserKey();
    applyLocalCourseProgressPatch(cid, payload);
    persistSession();
    render();

    if (!appState.sessionToken) return true;
    try {
      const res = await fetch('/api/course/progress', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ courseId: cid, ...payload }),
      });
      if (!res.ok) return false;
      const json = await res.json();
      if (json && json.ok && json.courseProgress) {
        if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
          if (appState.data) {
            appState.data.teacherAccount = appState.data.teacherAccount || {};
            appState.data.teacherAccount.courseProgress = json.courseProgress;
          }
          if (appState.currentUser) {
            appState.currentUser.courseProgress = json.courseProgress;
          }
        } else {
          const stu = (appState.data?.students || []).find(
            (s) => String(s.code || '').trim().toUpperCase() === userKey
          );
          if (stu) stu.courseProgress = json.courseProgress;
          if (
            appState.currentUser &&
            String(appState.currentUser.code || '').trim().toUpperCase() === userKey
          ) {
            appState.currentUser.courseProgress = json.courseProgress;
          }
        }
        writeCourseProgressCacheMap(userKey, json.courseProgress);
        persistSession();
        render();
        return true;
      }
      return false;
    } catch (_) {
      return false;
    }
  }

  function computeCourseStats(rawCourse, progressObj = null, studentCode = null) {
    const course = normalizeCourseStructure(rawCourse);
    const cp = progressObj || getCourseProgressForUser(course.id);
    const codeUpper = String(studentCode || getCourseProgressUserKey() || '').trim().toUpperCase();
    const subs = Array.isArray(appState.data?.submissions) ? appState.data.submissions : [];

    let totalLectures = 0;
    let doneLectures = 0;
    let totalExams = 0;
    let doneExams = 0;
    let totalItems = 0;
    let doneItems = 0;
    let pctSum = 0;
    let scoreSum = 0;
    let scoreCount = 0;
    let firstVisible = null;
    let firstIncomplete = null;
    let lastItemMatch = null;

    const itemStatusMap = {};

    course.units.forEach((unit, uIdx) => {
      if (!unit || unit.visible === false) return;
      (unit.items || []).forEach((item, iIdx) => {
        if (item.visible === false) return;
        const stored = cp.items?.[item.id] || {};
        let pct = Number.isFinite(Number(stored.pct)) ? Math.max(0, Math.min(100, Number(stored.pct))) : 0;
        let completed = Boolean(stored.completed || pct >= 100);
        let score = stored.score !== undefined && stored.score !== null ? Number(stored.score) : null;

        if (item.type === 'exam' && item.examId && codeUpper) {
          const matchingSubs = subs.filter(
            (s) =>
              s.examId === item.examId &&
              String(s.studentCode || '').trim().toUpperCase() === codeUpper
          );
          if (matchingSubs.length > 0) {
            const latest = matchingSubs[matchingSubs.length - 1];
            const subScore = Number(latest.score);
            if (Number.isFinite(subScore)) {
              score = score !== null ? Math.max(score, subScore) : subScore;
            }
            pct = 100;
            completed = true;
          }
        }
        if (completed) pct = 100;

        itemStatusMap[item.id] = { pct, completed, score };
        totalItems += 1;
        pctSum += pct;
        if (completed) doneItems += 1;

        if (item.type === 'exam') {
          totalExams += 1;
          if (completed) doneExams += 1;
          if (score !== null && Number.isFinite(score)) {
            scoreSum += score;
            scoreCount += 1;
          }
        } else {
          totalLectures += 1;
          if (completed) doneLectures += 1;
        }

        const entry = { unit, uIdx, item, iIdx, status: itemStatusMap[item.id] };
        if (!firstVisible) firstVisible = entry;
        if (!completed && !firstIncomplete) firstIncomplete = entry;
        if (cp.lastItemId && cp.lastItemId === item.id) lastItemMatch = entry;
      });
    });

    const overallPct = totalItems > 0 ? Math.round(pctSum / totalItems) : 0;
    const avgScore = scoreCount > 0 ? scoreSum / scoreCount : null;
    const resumeTarget =
      (lastItemMatch && !lastItemMatch.status.completed ? lastItemMatch : null) ||
      firstIncomplete ||
      firstVisible;

    return {
      course,
      cp,
      totalLectures,
      doneLectures,
      totalExams,
      doneExams,
      totalItems,
      doneItems,
      overallPct,
      avgScore,
      resumeTarget,
      itemStatusMap,
    };
  }

  function getEnrolledStudentsForCourse(course) {
    const targetClasses = parseCourseTargetClasses(course?.targetClass);
    const clsSet = new Set(targetClasses.map((c) => c.toUpperCase()));
    const pool = [];
    const seen = new Set();
    for (const s of [...(appState.data?.students || []), ...(appState.data?.classmates || [])]) {
      const code = String(s?.code || '').trim().toUpperCase();
      if (!code || seen.has(code)) continue;
      seen.add(code);
      pool.push(s);
    }
    if (clsSet.size === 0) return pool;
    return pool.filter((s) => clsSet.has(String(s.className || '').trim().toUpperCase()));
  }

  function getInstructorInitials(name) {
    const clean = String(name || 'Cô Mai Huỳnh').trim();
    if (/mai\s*hu[ỳy]nh/i.test(clean)) return 'HM';
    return getStudentInitials(clean.replace(/^(cô|thầy|ms\.?|mr\.?)\s+/i, ''));
  }

  function resetCourseEditorState() {
    appState.courseEditingId = null;
    appState.courseTitleDraft = '';
    appState.courseSubDraft = '';
    appState.courseSelectedClasses = [];
    appState.courseDraftLessons = [];
    appState.courseEditingLessonIdx = -1;
    appState.courseLessonTitleDraft = '';
    appState.courseLessonContentDraft = '';
    appState.courseLessonAttachmentDraft = null;
    appState.courseShowAttachPanel = false;
    appState.courseAttachMode = 'choice';
    appState.courseAttachDriveInput = '';
    appState.courseAttachError = '';
    appState.courseFormError = '';
    appState.courseStudioTab = 'content';
    appState.courseStudioView = 'hub';
    appState.courseStudioReturnView = 'hub';
    appState.courseStudioTopicIdx = 0;
    appState.courseStudioItemTypeFilter = 'all';
    appState.courseStudioEditorStep = 1;
    appState.courseStudioProgressClassFilter = 'ALL';
    appState.courseStudioProgressNeedsRemindOnly = false;
    appState.courseStudioRenamingTopic = false;
    appState.courseStudioIsNewItem = false;
    appState.courseStudioDraft = null;
    appState.courseStudioExpandedUnits = {};
    appState.courseStudioSelectedUnitIdx = 0;
    appState.courseStudioSelectedItemIdx = 0;
    appState.courseStudioItemDraft = null;
    appState.courseStudioItemSnapshot = null;
    appState.courseStudioShowClassPicker = false;
    appState.courseStudioEditingUnitIdx = -1;
    isSavingCourse = false;
    isUploadingCourseAttachment = false;
    courseDragFromIdx = null;
    courseStudioDragItem = null;
    courseStudioDragUnitIdx = null;
  }

  function loadCourseStudioSelectedItem() {
    const draft = appState.courseStudioDraft;
    if (!draft || !Array.isArray(draft.units) || draft.units.length === 0) {
      appState.courseStudioSelectedUnitIdx = -1;
      appState.courseStudioSelectedItemIdx = -1;
      appState.courseStudioItemDraft = null;
      appState.courseStudioItemSnapshot = null;
      return;
    }
    let uIdx = Number.isInteger(appState.courseStudioSelectedUnitIdx)
      ? appState.courseStudioSelectedUnitIdx
      : 0;
    if (uIdx < 0 || uIdx >= draft.units.length) uIdx = 0;
    let items = draft.units[uIdx]?.items || [];
    let iIdx = Number.isInteger(appState.courseStudioSelectedItemIdx)
      ? appState.courseStudioSelectedItemIdx
      : 0;

    if (items.length === 0 || iIdx < 0 || iIdx >= items.length) {
      const nonEmptyIdx = draft.units.findIndex((u) => (u.items || []).length > 0);
      if (nonEmptyIdx >= 0) {
        uIdx = nonEmptyIdx;
        items = draft.units[uIdx].items;
        iIdx = 0;
      } else {
        appState.courseStudioSelectedUnitIdx = uIdx;
        appState.courseStudioSelectedItemIdx = -1;
        appState.courseStudioItemDraft = null;
        appState.courseStudioItemSnapshot = null;
        return;
      }
    }
    appState.courseStudioSelectedUnitIdx = uIdx;
    appState.courseStudioSelectedItemIdx = iIdx;
    const item = normalizeCourseItem(items[iIdx], iIdx);
    appState.courseStudioItemDraft = { ...item, attachment: item.attachment ? { ...item.attachment } : null };
    appState.courseStudioItemSnapshot = { ...item, attachment: item.attachment ? { ...item.attachment } : null };
  }

  function commitActiveCourseStudioItemDraft() {
    const draft = appState.courseStudioDraft;
    const itemDraft = appState.courseStudioItemDraft;
    const uIdx = appState.courseStudioSelectedUnitIdx;
    const iIdx = appState.courseStudioSelectedItemIdx;
    if (
      !draft ||
      !itemDraft ||
      uIdx < 0 ||
      uIdx >= draft.units.length ||
      iIdx < 0 ||
      iIdx >= (draft.units[uIdx]?.items || []).length
    ) {
      return;
    }
    const cleanText = String(itemDraft.rawContent || '').trim();
    const committed = normalizeCourseItem(
      {
        ...itemDraft,
        rawContent: cleanText,
        content: formatLessonContentHtml(cleanText),
      },
      iIdx
    );
    draft.units[uIdx].items[iIdx] = committed;
    appState.courseStudioItemDraft = {
      ...committed,
      attachment: committed.attachment ? { ...committed.attachment } : null,
    };
  }

  const COURSE_COVER_GRADIENTS = [
    { key: 'from-rose-600 to-red-700', label: 'Hồng Ngọc', css: 'linear-gradient(135deg, #E11D48, #9F1239)' },
    { key: 'from-blue-600 to-indigo-700', label: 'Xanh Đại Dương', css: 'linear-gradient(135deg, #2563EB, #1E40AF)' },
    { key: 'from-emerald-600 to-teal-700', label: 'Xanh Ngọc Lục', css: 'linear-gradient(135deg, #059669, #0F766E)' },
    { key: 'from-amber-500 to-orange-600', label: 'Vàng Hổ Phách', css: 'linear-gradient(135deg, #F59E0B, #EA580C)' },
    { key: 'from-violet-600 to-purple-700', label: 'Tím Học Thuật', css: 'linear-gradient(135deg, #7C3AED, #6D28D9)' },
  ];

  function getCourseAdminItemIcon(type) {
    if (type === 'document') return ICONS.doc;
    if (type === 'link') return ICONS.paperclip;
    if (type === 'exam') return ICONS.clipboard;
    return ICONS.bookOpen;
  }

  function formatCourseItemMetaLine(item) {
    if (!item) return '15 phút';
    const dur = String(item.duration || '').trim();
    if (item.type === 'exam') {
      const q = Number(item.questionCount) || 0;
      const parts = [];
      if (q > 0) parts.push(`${q} câu`);
      if (dur) parts.push(dur);
      return parts.length > 0 ? parts.join(' · ') : '40 phút';
    }
    return dur || '15 phút';
  }

  function formatCourseDueShort(dueStr) {
    const clean = String(dueStr || '').trim();
    if (!clean) return 'Không hạn';
    const vnMatch = clean.match(/(\d{1,2})\/(\d{1,2})/);
    if (vnMatch) {
      return `${vnMatch[1].padStart(2, '0')}/${vnMatch[2].padStart(2, '0')}`;
    }
    const isoMatch = clean.match(/(\d{4})-(\d{2})-(\d{2})/);
    if (isoMatch) {
      return `${isoMatch[3]}/${isoMatch[2]}`;
    }
    return clean.slice(0, 16);
  }

  function formatCourseStep3Summary(item) {
    if (!item) return 'Không hạn · không giới hạn';
    const duePart = formatCourseDueShort(item.dueDate);
    const att = Number(item.maxAttempts) || 0;
    const attPart = att > 0 ? `tối đa ${att} lần` : 'không giới hạn';
    return `${duePart} · ${attPart}`;
  }

  function parseCourseDueDateMs(dueStr) {
    const clean = String(dueStr || '').trim();
    if (!clean) return null;
    const vn = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);
    if (vn) {
      const d = Number(vn[1]);
      const m = Number(vn[2]) - 1;
      const y = Number(vn[3]);
      const hh = vn[4] !== undefined ? Number(vn[4]) : 23;
      const mm = vn[5] !== undefined ? Number(vn[5]) : 59;
      const dt = new Date(y, m, d, hh, mm, 0);
      return Number.isNaN(dt.getTime()) ? null : dt.getTime();
    }
    const iso = Date.parse(clean);
    return Number.isFinite(iso) ? iso : null;
  }

  function computeCourseReadiness(rawCourse) {
    const course = normalizeCourseStructure(rawCourse);
    const selectedClasses = parseCourseTargetClasses(course.targetClass);
    const studentCount = countStudentsForCourse(course.targetClass);
    const units = Array.isArray(course.units) ? course.units : [];
    const totalUnits = units.length;
    const totalItems = units.reduce((sum, u) => sum + (u.items || []).length, 0);
    const visibleUnitsCount = units.filter((u) => u.visible !== false).length;
    const hasEmptyUnit = units.some((u) => (u.items || []).length === 0);

    const infoDone = Boolean(
      course.title.trim() && course.subtitle.trim() && course.instructorName.trim()
    );
    const studentsDone = Boolean(studentCount > 0 || selectedClasses.length > 0);
    let contentStatus;
    if (totalItems === 0) {
      contentStatus = { done: false, cls: 'is-todo', label: 'Cần làm' };
    } else if (hasEmptyUnit || visibleUnitsCount === 0) {
      contentStatus = { done: false, cls: 'is-wip', label: 'Đang soạn' };
    } else {
      contentStatus = { done: true, cls: 'is-done', label: 'Đã xong' };
    }
    const gradingDone = Boolean(course.gradingPolicy && course.gradingPolicy.configured === true);
    const publishDone = course.status === 'published';

    const items = {
      info: {
        done: infoDone,
        cls: infoDone ? 'is-done' : 'is-todo',
        label: infoDone ? 'Đã xong' : 'Cần làm',
      },
      students: {
        done: studentsDone,
        cls: studentsDone ? 'is-done' : 'is-todo',
        label: studentsDone ? 'Đã xong' : 'Cần làm',
      },
      content: contentStatus,
      grading: {
        done: gradingDone,
        cls: gradingDone ? 'is-done' : 'is-todo',
        label: gradingDone ? 'Đã xong' : 'Cần làm',
      },
      publish: {
        done: publishDone,
        cls: publishDone ? 'is-done' : 'is-draft',
        label: publishDone ? 'Đã xuất bản' : 'Chưa xuất bản',
      },
    };

    const doneCount = Object.values(items).filter((x) => x.done).length;
    const remaining = 5 - doneCount;
    const pct = Math.round((doneCount / 5) * 100);
    const readyToPublish = doneCount >= 4;

    return {
      items,
      doneCount,
      remaining,
      pct,
      readyToPublish,
      totalUnits,
      totalItems,
      studentCount,
      selectedClasses,
    };
  }

  function computeCourseStudentProgressRows(rawCourse) {
    const course = normalizeCourseStructure(rawCourse);
    const allEnrolled = getEnrolledStudentsForCourse(course);
    const targetClasses = parseCourseTargetClasses(course.targetClass);
    const classSet = new Set(targetClasses.map((c) => c.trim()).filter(Boolean));
    allEnrolled.forEach((s) => {
      const c = String(s.className || '').trim();
      if (c) classSet.add(c);
    });
    const classOptions = Array.from(classSet);

    let activeClassFilter = String(appState.courseStudioProgressClassFilter || 'ALL');
    if (
      activeClassFilter !== 'ALL' &&
      !classOptions.some((c) => c.toUpperCase() === activeClassFilter.toUpperCase())
    ) {
      activeClassFilter = 'ALL';
    }

    const filteredStudents =
      activeClassFilter === 'ALL'
        ? allEnrolled
        : allEnrolled.filter(
            (s) => String(s.className || '').trim().toUpperCase() === activeClassFilter.toUpperCase()
          );

    // Flatten visible items across visible units for ordered progress / overdue exam lookup
    const flatItems = [];
    (course.units || []).forEach((unit, uIdx) => {
      if (!unit || unit.visible === false) return;
      (unit.items || []).forEach((item, iIdx) => {
        if (!item || item.visible === false) return;
        flatItems.push({ unit, uIdx, item, iIdx, linearIdx: flatItems.length });
      });
    });

    const reminders = Array.isArray(appState.data?.courseReminders)
      ? appState.data.courseReminders
      : [];
    const remindedSet = new Set(
      reminders
        .filter((r) => r && r.courseId === course.id)
        .map((r) => String(r.studentCode || '').trim().toUpperCase())
    );

    const nowMs = Date.now();
    const prelimRows = filteredStudents.map((stu, idx) => {
      const codeUpper = String(stu.code || '').trim().toUpperCase();
      const stuCp = stu.courseProgress?.[course.id] || { items: {} };
      const stats = computeCourseStats(course, stuCp, stu.code);

      let furthestIdx = -1;
      let lastEntry = null;
      flatItems.forEach((entry) => {
        const st = stats.itemStatusMap[entry.item.id];
        if (st && (st.completed || st.pct > 0)) {
          furthestIdx = Math.max(furthestIdx, entry.linearIdx);
        }
        if (stuCp.lastItemId && stuCp.lastItemId === entry.item.id) {
          lastEntry = entry;
          furthestIdx = Math.max(furthestIdx, entry.linearIdx);
        }
      });

      let currentLesson = 'Chưa bắt đầu';
      if (stats.totalItems > 0 && stats.doneItems >= stats.totalItems) {
        currentLesson = 'Đã hoàn thành';
      } else if (stats.overallPct > 0 || stats.doneItems > 0 || lastEntry) {
        const focus = lastEntry || stats.resumeTarget;
        if (focus && focus.unit && focus.item) {
          const cleanUnit = String(focus.unit.title || '').trim();
          let shortTitle = String(focus.item.title || '').trim();
          const unitEsc = cleanUnit.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
          const stripped = shortTitle
            .replace(new RegExp(`^(?:E\\d+\\s+)?${unitEsc}\\s*[:·–-]?\\s*`, 'i'), '')
            .trim();
          if (stripped.length >= 3) shortTitle = stripped;
          currentLesson = cleanUnit ? `${cleanUnit} · ${shortTitle}` : shortTitle;
        }
      }

      let overdueExams = 0;
      flatItems.forEach((entry) => {
        if (entry.item.type !== 'exam' || entry.item.required === false) return;
        const st = stats.itemStatusMap[entry.item.id];
        if (st && st.completed) return;
        const dueMs = parseCourseDueDateMs(entry.item.dueDate);
        const pastDue = dueMs !== null && dueMs < nowMs;
        const skippedEarlier = furthestIdx > entry.linearIdx;
        if (pastDue || skippedEarlier) {
          overdueExams += 1;
        }
      });

      return {
        student: stu,
        codeUpper,
        avatarIdx: idx % 6,
        initials: getStudentInitials(stu.name || stu.code),
        currentLesson,
        overallPct: stats.overallPct,
        avgScore: stats.avgScore,
        doneItems: stats.doneItems,
        totalItems: stats.totalItems,
        overdueExams,
        reminded: remindedSet.has(codeUpper),
      };
    });

    const activePcts = prelimRows.filter((r) => r.overallPct > 0).map((r) => r.overallPct);
    const classAvgPct =
      activePcts.length > 0
        ? activePcts.reduce((a, b) => a + b, 0) / activePcts.length
        : 0;
    const behindThreshold = Math.max(25, Math.round(0.6 * classAvgPct));

    const allRows = prelimRows.map((row) => {
      let statusKey = 'on_track';
      let statusCls = 'is-ontrack';
      let statusLabel = 'Đúng tiến độ';
      let needsRemind = false;

      if (row.overallPct === 0 && row.doneItems === 0) {
        statusKey = 'not_started';
        statusCls = 'is-notstarted';
        statusLabel = 'Chưa bắt đầu';
        needsRemind = true;
      } else if (row.overdueExams > 0) {
        statusKey = 'overdue_exam';
        statusCls = 'is-overdue';
        statusLabel = `Nợ ${row.overdueExams} đề thi`;
        needsRemind = true;
      } else if (row.overallPct < behindThreshold) {
        statusKey = 'behind';
        statusCls = 'is-behind';
        statusLabel = 'Chậm tiến độ';
        needsRemind = true;
      }

      return {
        ...row,
        statusKey,
        statusCls,
        statusLabel,
        needsRemind,
      };
    });

    const needsRemindRows = allRows.filter((r) => r.needsRemind);
    const visibleRows = appState.courseStudioProgressNeedsRemindOnly ? needsRemindRows : allRows;

    const scoreVals = allRows
      .map((r) => r.avgScore)
      .filter((v) => v !== null && Number.isFinite(v));
    const avgScore =
      scoreVals.length > 0
        ? scoreVals.reduce((a, b) => a + b, 0) / scoreVals.length
        : null;

    return {
      allRows,
      visibleRows,
      needsRemindRows,
      classOptions,
      activeClassFilter,
      kpi: {
        total: allRows.length,
        inProgress: allRows.filter((r) => r.overallPct > 0).length,
        notStarted: allRows.filter((r) => r.overallPct === 0).length,
        avgScore,
      },
    };
  }

  function exportCourseProgressCsv(course, rows) {
    if (!rows || rows.length === 0) {
      showToast('Chưa có dữ liệu học sinh để xuất file.', 'warning');
      return;
    }
    const csvRows = [
      ['MaHS', 'HoTen', 'Lop', 'DangHocO', 'TienDo(%)', 'DiemTB', 'TrangThai'],
      ...rows.map((r) => [
        r.student.code || '',
        r.student.name || '',
        r.student.className || '',
        r.currentLesson,
        `${r.overallPct}%`,
        r.avgScore !== null && Number.isFinite(r.avgScore) ? formatScore(r.avgScore) : '–',
        r.statusLabel,
      ]),
    ];
    const csv =
      '\uFEFF' +
      csvRows
        .map((line) => line.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(','))
        .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    const slug = String(course?.title || 'khoa_hoc')
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, '_')
      .replace(/^_+|_+$/g, '')
      .slice(0, 40) || 'khoa_hoc';
    a.download = `tien_do_${slug}.csv`;
    a.click();
    setTimeout(() => {
      try {
        URL.revokeObjectURL(a.href);
      } catch (_) {}
    }, 1000);
    showToast('Đã xuất bảng tiến độ học sinh (.csv)!', 'success');
  }

  async function sendCourseRemindersApi({ courseId, studentCodes, message, reason }) {
    if (isSendingCourseReminder) return null;
    if (!courseId || !Array.isArray(studentCodes) || studentCodes.length === 0) return null;
    isSendingCourseReminder = true;
    try {
      const res = await fetch('/api/course/remind', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          courseId,
          studentCodes,
          message: String(message || '').trim(),
          reason: String(reason || '').trim(),
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        showToast(json.error || 'Không thể gửi nhắc nhở. Vui lòng thử lại.', 'error');
        return null;
      }
      if (appState.data) {
        appState.data.courseReminders = Array.isArray(json.courseReminders)
          ? json.courseReminders
          : appState.data.courseReminders || [];
      }
      showToast(`Đã gửi nhắc nhở tới ${json.sentCount || studentCodes.length} học sinh!`, 'success');
      render();
      return json;
    } catch (_) {
      showToast('Lỗi kết nối khi gửi nhắc nhở.', 'error');
      return null;
    } finally {
      isSendingCourseReminder = false;
    }
  }

  function openCourseRemindModal(course, targetRows) {
    if (!course || !Array.isArray(targetRows) || targetRows.length === 0) {
      showToast('Không có học sinh nào cần nhắc nhở.', 'info');
      return;
    }
    const isBulk = targetRows.length > 1;
    const single = targetRows[0];
    const defaultMsg = isBulk
      ? `Cô Mai nhắc các em tiếp tục hoàn thành bài học và đề thi trong khóa "${course.title}" nhé!`
      : `Cô Mai nhắc ${single.student.name} (${single.statusLabel.toLowerCase()}) tiếp tục hoàn thành bài học trong khóa "${course.title}" nhé!`;
    const namesPreview = targetRows
      .slice(0, 6)
      .map((r) => `<span class="cadmin-chip is-muted">${escapeHtml(r.student.name)} (${escapeHtml(r.student.code)})</span>`)
      .join('');
    const extraCount =
      targetRows.length > 6
        ? `<span class="cadmin-chip is-muted">+${targetRows.length - 6} học sinh khác</span>`
        : '';

    openModal(
      isBulk ? `Gửi nhắc nhở (${targetRows.length} học sinh)` : `Nhắc nhở ${single.student.name}`,
      `
        <div class="cadmin-shell cadmin-modal-scope cadmin-remind-modal">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-ink-muted mb-2">Người nhận (${targetRows.length})</div>
            <div class="flex flex-wrap gap-1.5">${namesPreview}${extraCount}</div>
          </div>
          <div class="cadmin-field">
            <label for="cadmin-remind-message" class="cadmin-field-label">Lời nhắn gửi học sinh</label>
            <textarea id="cadmin-remind-message" class="cadmin-textarea" rows="3">${escapeHtml(defaultMsg)}</textarea>
          </div>
          <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
            <button type="button" id="btn-cadmin-remind-cancel" class="cadmin-btn-outline cadmin-btn-sm">Hủy</button>
            <button type="button" id="btn-cadmin-confirm-remind" class="cadmin-btn-primary cadmin-btn-sm">
              Gửi nhắc nhở (${targetRows.length})
            </button>
          </div>
        </div>
      `,
      'max-w-lg'
    );

    const cancelBtn = document.getElementById('btn-cadmin-remind-cancel');
    if (cancelBtn) cancelBtn.onclick = closeModal;
    const confirmBtn = document.getElementById('btn-cadmin-confirm-remind');
    if (confirmBtn) {
      confirmBtn.onclick = async () => {
        confirmBtn.disabled = true;
        confirmBtn.textContent = 'Đang gửi...';
        const msgEl = document.getElementById('cadmin-remind-message');
        const message = msgEl ? msgEl.value.trim() : defaultMsg;
        const codes = targetRows.map((r) => r.student.code).filter(Boolean);
        const reason = isBulk ? 'Cần nhắc nhở tiến độ' : single.statusLabel;
        closeModal();
        await sendCourseRemindersApi({
          courseId: course.id,
          studentCodes: codes,
          message,
          reason,
        });
      };
    }
  }

  function updateCourseItemEditorLivePreview() {
    const item = appState.courseStudioItemDraft;
    if (!item) return;
    const type = item.type || 'lecture';
    const typeLabel = getCourseItemTypeLabel(type);
    const displayTitle = String(item.title || '').trim() || 'Chưa đặt tên mục';
    const metaLine = formatCourseItemMetaLine(item);

    const prevIcon = document.getElementById('cadmin-preview-icon');
    if (prevIcon) {
      prevIcon.className = `cadmin-item-icon is-${type}`;
      prevIcon.innerHTML = getCourseAdminItemIcon(type);
    }
    const prevTitle = document.getElementById('cadmin-preview-title');
    if (prevTitle) prevTitle.textContent = displayTitle;
    const prevMeta = document.getElementById('cadmin-preview-meta');
    if (prevMeta) prevMeta.textContent = metaLine;
    const prevBadge = document.getElementById('cadmin-preview-badge');
    if (prevBadge) {
      prevBadge.className = `cadmin-chip is-${type}`;
      prevBadge.textContent = typeLabel;
    }
    const crumbItem = document.getElementById('cadmin-crumb-item-title');
    if (crumbItem) crumbItem.textContent = displayTitle;

    const s1 = document.getElementById('cadmin-step1-summary');
    if (s1) s1.textContent = `${typeLabel} · ${displayTitle}`;
    const s2 = document.getElementById('cadmin-step2-summary');
    if (s2) s2.textContent = metaLine;
    const s3 = document.getElementById('cadmin-step3-summary');
    if (s3) s3.textContent = formatCourseStep3Summary(item);
    const s4 = document.getElementById('cadmin-step4-summary');
    if (s4) {
      s4.textContent = `${item.visible !== false ? 'Hiển thị' : 'Đang ẩn'} · ${
        item.required !== false ? 'Bắt buộc' : 'Tự chọn'
      }`;
    }
  }

  function syncCourseStudioDomInputs() {
    const draft = appState.courseStudioDraft;
    if (!draft) return;

    const titleEl =
      document.getElementById('cadmin-info-title') ||
      document.getElementById('cstudio-info-title') ||
      document.getElementById('cstudio-title-input');
    if (titleEl) draft.title = titleEl.value;
    const infoDescEl =
      document.getElementById('cadmin-info-desc') || document.getElementById('cstudio-info-desc');
    if (infoDescEl) draft.subtitle = infoDescEl.value;
    const infoInstrEl =
      document.getElementById('cadmin-info-instructor') ||
      document.getElementById('cstudio-info-instructor');
    if (infoInstrEl) draft.instructorName = infoInstrEl.value.trim() || 'Cô Mai Huỳnh';
    const weekLabelEl =
      document.getElementById('cadmin-week-label') || document.getElementById('cstudio-week-label');
    if (weekLabelEl) draft.weekLabel = weekLabelEl.value;
    const weeklyEl =
      document.getElementById('cadmin-weekly-schedule') ||
      document.getElementById('cstudio-weekly-schedule');
    if (weeklyEl) draft.weeklySchedule = weeklyEl.value;
    const meetEl =
      document.getElementById('cadmin-meet-url') || document.getElementById('cstudio-meet-url');
    if (meetEl) draft.meetUrl = meetEl.value.trim();

    // Grading policy inputs
    const scaleEl = document.getElementById('cadmin-grading-scale');
    const passEl = document.getElementById('cadmin-grading-pass');
    const defAttEl = document.getElementById('cadmin-grading-attempts');
    const dueDaysEl = document.getElementById('cadmin-grading-due-days');
    const lateEl = document.getElementById('cadmin-grading-late');
    if (scaleEl || passEl || defAttEl || dueDaysEl || lateEl) {
      draft.gradingPolicy = draft.gradingPolicy || {
        scale: 10,
        passScore: 5,
        defaultMaxAttempts: 2,
        defaultDueDays: 7,
        latePolicy: 'allow',
        configured: false,
      };
      if (scaleEl) {
        const v = Number(scaleEl.value);
        if (Number.isFinite(v) && v > 0) draft.gradingPolicy.scale = v;
      }
      if (passEl) {
        const v = Number(passEl.value);
        if (Number.isFinite(v) && v >= 0) draft.gradingPolicy.passScore = v;
      }
      if (defAttEl) {
        const v = parseInt(defAttEl.value, 10);
        if (Number.isFinite(v) && v >= 0) draft.gradingPolicy.defaultMaxAttempts = v;
      }
      if (dueDaysEl) {
        const v = parseInt(dueDaysEl.value, 10);
        if (Number.isFinite(v) && v >= 0) draft.gradingPolicy.defaultDueDays = v;
      }
      if (lateEl) draft.gradingPolicy.latePolicy = lateEl.value || 'allow';
    }

    // Publish settings inputs
    const openAtEl = document.getElementById('cadmin-publish-open-at');
    const closeAtEl = document.getElementById('cadmin-publish-close-at');
    if (openAtEl || closeAtEl) {
      draft.publishSettings = draft.publishSettings || {
        mode: 'immediate',
        openAt: '',
        closeAt: '',
        allowPreviewBeforeOpen: false,
        showInCatalog: true,
      };
      if (openAtEl) draft.publishSettings.openAt = openAtEl.value || '';
      if (closeAtEl) draft.publishSettings.closeAt = closeAtEl.value || '';
    }

    if (appState.courseStudioItemDraft) {
      const itemDraft = appState.courseStudioItemDraft;
      const itTitle =
        document.getElementById('cadmin-item-title') || document.getElementById('cstudio-item-title');
      if (itTitle) itemDraft.title = itTitle.value;
      const itQ =
        document.getElementById('cadmin-item-questions') ||
        document.getElementById('cstudio-item-questions');
      if (itQ) {
        const parsed = parseInt(itQ.value, 10);
        itemDraft.questionCount = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
      }
      const itDur =
        document.getElementById('cadmin-item-duration') ||
        document.getElementById('cstudio-item-duration');
      if (itDur) itemDraft.duration = itDur.value;
      const itExam =
        document.getElementById('cadmin-item-exam-select') ||
        document.getElementById('cstudio-item-exam-select');
      if (itExam) itemDraft.examId = itExam.value;
      const itDue =
        document.getElementById('cadmin-item-due') || document.getElementById('cstudio-item-due');
      if (itDue) itemDraft.dueDate = itDue.value;
      const itAtt =
        document.getElementById('cadmin-item-attempts') ||
        document.getElementById('cstudio-item-attempts');
      if (itAtt) {
        const parsed = parseInt(itAtt.value, 10);
        itemDraft.maxAttempts = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
      }
      const itUrl =
        document.getElementById('cadmin-item-url') || document.getElementById('cstudio-item-url');
      if (itUrl) itemDraft.url = itUrl.value.trim();
      const itBody =
        document.getElementById('cadmin-item-content') ||
        document.getElementById('cstudio-item-content');
      if (itBody) {
        itemDraft.rawContent = itBody.value;
        itemDraft.content = formatLessonContentHtml(itBody.value);
      }
    }
  }

  async function persistCourseStudioDraft({
    publish = false,
    unpublish = false,
    silent = false,
    nextView = null,
  } = {}) {
    if (isSavingCourse || !appState.courseStudioDraft) return false;
    syncCourseStudioDomInputs();
    if (appState.courseStudioView === 'item_editor') {
      commitActiveCourseStudioItemDraft();
    }

    const draft = appState.courseStudioDraft;
    const cleanTitle = String(draft.title || '').trim();
    if (!cleanTitle) {
      if (silent) return false;
      appState.courseFormError = 'Vui lòng nhập Tên khóa học trước khi lưu.';
      appState.courseStudioView = 'info';
      render();
      const titleEl =
        document.getElementById('cadmin-info-title') ||
        document.getElementById('cstudio-title-input');
      if (titleEl) titleEl.focus();
      return false;
    }

    draft.title = cleanTitle;
    if (publish) {
      draft.status = 'published';
    } else if (unpublish) {
      draft.status = 'draft';
    }
    syncCourseLegacyLessons(draft);

    appState.data.courses = Array.isArray(appState.data.courses) ? appState.data.courses : [];
    const prevCourses = appState.data.courses.slice();
    const recordToSave = normalizeCourseStructure(JSON.parse(JSON.stringify(draft)));
    syncCourseLegacyLessons(recordToSave);

    const managed = getManagedClasses();
    const targetClsList = parseCourseTargetClasses(recordToSave.targetClass);
    const addedClasses = targetClsList.filter(
      (cls) => !managed.some((m) => m.toUpperCase() === cls.toUpperCase())
    );
    if (addedClasses.length > 0) {
      appState.data.classInfo = appState.data.classInfo || {};
      const nextClasses = [...managed, ...addedClasses];
      appState.data.classInfo.classes = nextClasses;
      appState.data.classes = [...nextClasses];
    }

    const existingIdx = appState.data.courses.findIndex(
      (c) => c.id === (appState.courseEditingId || recordToSave.id)
    );
    if (existingIdx >= 0) {
      appState.data.courses[existingIdx] = recordToSave;
    } else {
      appState.data.courses.push(recordToSave);
    }

    isSavingCourse = true;
    appState.courseFormError = '';
    if (!silent) render();

    const ok = await saveState(true);
    isSavingCourse = false;
    if (!ok) {
      appState.data.courses = prevCourses;
      appState.courseFormError = 'Không thể lưu khóa học lên máy chủ. Vui lòng thử lại.';
      render();
      return false;
    }

    appState.courseEditingId = recordToSave.id;
    appState.courseStudioDraft = normalizeCourseStructure(JSON.parse(JSON.stringify(recordToSave)));
    if (nextView) {
      appState.courseStudioView = nextView;
    }
    if (appState.courseStudioView === 'item_editor') {
      loadCourseStudioSelectedItem();
    }
    persistSession();
    render();
    if (!silent) {
      showToast(
        publish
          ? 'Đã xuất bản khóa học cho học sinh!'
          : unpublish
          ? 'Đã chuyển khóa học về Bản nháp.'
          : 'Đã lưu thay đổi khóa học!',
        'success'
      );
    }
    return true;
  }

  function openCourseEditorForCreate() {
    resetCourseEditorState();
    appState.courseStudioDraft = normalizeCourseStructure({
      id: `course-${Date.now()}`,
      title: '',
      subtitle: '',
      targetClass: '',
      status: 'draft',
      weeklySchedule: '',
      weekLabel: '',
      meetUrl: '',
      instructorName: appState.currentUser?.name || 'Cô Mai Huỳnh',
      rating: '5,0',
      ratingCount: 0,
      coverImage: '',
      gradient: 'from-rose-600 to-red-700',
      progress: 0,
      gradingPolicy: {
        scale: 10,
        passScore: 5,
        defaultMaxAttempts: 2,
        defaultDueDays: 7,
        latePolicy: 'allow',
        configured: false,
      },
      publishSettings: {
        mode: 'immediate',
        openAt: '',
        closeAt: '',
        allowPreviewBeforeOpen: false,
        showInCatalog: true,
      },
      units: [],
      schedule: [],
      lessons: [],
    });
    syncCourseLegacyLessons(appState.courseStudioDraft);
    appState.courseStudioView = 'info';
    appState.courseStudioReturnView = 'hub';
    appState.courseStudioTopicIdx = 0;
    appState.courseStudioExpandedUnits = {};
    appState.courseStudioSelectedUnitIdx = -1;
    appState.courseStudioSelectedItemIdx = -1;
    loadCourseStudioSelectedItem();
    appState.courseSubTab = 'editor';
    appState.courseJourneyCourseId = null;
    persistSession();
    render();
  }

  function openCourseEditorForEdit(courseId, opts = {}) {
    const course = (appState.data?.courses || []).find((c) => c.id === courseId);
    if (!course) return;
    resetCourseEditorState();
    const normalized = normalizeCourseStructure(JSON.parse(JSON.stringify(course)));
    appState.courseEditingId = normalized.id;
    appState.courseStudioDraft = normalized;

    const firstUnitWithItems = normalized.units.findIndex((u) => (u.items || []).length > 0);
    const expandIdx = firstUnitWithItems >= 0 ? firstUnitWithItems : 0;
    const expanded = {};
    if (normalized.units[expandIdx]) {
      expanded[normalized.units[expandIdx].id] = true;
    }
    appState.courseStudioView = opts.view || 'hub';
    appState.courseStudioReturnView = 'hub';
    appState.courseStudioTopicIdx = expandIdx;
    appState.courseStudioExpandedUnits = expanded;
    appState.courseStudioSelectedUnitIdx = expandIdx;
    appState.courseStudioSelectedItemIdx = 0;
    loadCourseStudioSelectedItem();
    appState.courseSubTab = 'editor';
    appState.courseJourneyCourseId = null;
    if (!opts.silent) {
      persistSession();
      render();
    }
  }

  function openCourseStudioItemEditor(uIdx, iIdx, { isNew = false } = {}) {
    const draft = appState.courseStudioDraft;
    if (!draft || !draft.units?.[uIdx]?.items?.[iIdx]) return;
    appState.courseStudioTopicIdx = uIdx;
    appState.courseStudioSelectedUnitIdx = uIdx;
    appState.courseStudioSelectedItemIdx = iIdx;
    appState.courseStudioEditorStep = 1;
    appState.courseStudioIsNewItem = Boolean(isNew);
    loadCourseStudioSelectedItem();
    appState.courseStudioView = 'item_editor';
    persistSession();
    render();
  }

  function moveCourseStudioItem(fromU, fromI, toU, toI) {
    const draft = appState.courseStudioDraft;
    if (!draft || !Array.isArray(draft.units)) return false;
    const srcUnit = draft.units[fromU];
    const dstUnit = draft.units[toU];
    if (!srcUnit || !dstUnit) return false;
    if (fromI < 0 || fromI >= srcUnit.items.length || toI < 0 || toI >= dstUnit.items.length) {
      return false;
    }
    if (fromU === toU && fromI === toI) return false;
    const selectedObj =
      appState.courseStudioSelectedUnitIdx >= 0 && appState.courseStudioSelectedItemIdx >= 0
        ? draft.units[appState.courseStudioSelectedUnitIdx]?.items[
            appState.courseStudioSelectedItemIdx
          ]
        : null;
    const [moved] = srcUnit.items.splice(fromI, 1);
    dstUnit.items.splice(toI, 0, moved);
    if (selectedObj) {
      draft.units.forEach((u, uIdx) => {
        const found = u.items.indexOf(selectedObj);
        if (found >= 0) {
          appState.courseStudioSelectedUnitIdx = uIdx;
          appState.courseStudioSelectedItemIdx = found;
        }
      });
    }
    loadCourseStudioSelectedItem();
    render();
    persistCourseStudioDraft({ publish: false, silent: true });
    return true;
  }

  function moveCourseStudioUnit(fromU, toU) {
    const draft = appState.courseStudioDraft;
    if (!draft || !Array.isArray(draft.units)) return false;
    if (
      fromU < 0 ||
      toU < 0 ||
      fromU >= draft.units.length ||
      toU >= draft.units.length ||
      fromU === toU
    ) {
      return false;
    }
    const activeTopicObj = draft.units[appState.courseStudioTopicIdx] || null;
    const [moved] = draft.units.splice(fromU, 1);
    draft.units.splice(toU, 0, moved);
    if (activeTopicObj) {
      const nextIdx = draft.units.indexOf(activeTopicObj);
      if (nextIdx >= 0) {
        appState.courseStudioTopicIdx = nextIdx;
        appState.courseStudioSelectedUnitIdx = nextIdx;
      }
    }
    loadCourseStudioSelectedItem();
    render();
    persistCourseStudioDraft({ publish: false, silent: true });
    return true;
  }

  function renderCourseHeroIllustrationSvg(overallPct = 0, busSignTitle = 'ENGLISH 12') {
    const pctText = `${Math.max(0, Math.min(100, Math.round(Number(overallPct) || 0)))}%`;
    const sign = String(busSignTitle || 'ENGLISH 12').trim().slice(0, 14).toUpperCase();
    return `
      <svg viewBox="0 0 640 176" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minh họa chuyến xe học tập London">
        <defs>
          <radialGradient id="cjSunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="var(--cj-sun)" stop-opacity="0.95" />
            <stop offset="65%" stop-color="var(--cj-sun)" stop-opacity="0.35" />
            <stop offset="100%" stop-color="var(--cj-sun)" stop-opacity="0" />
          </radialGradient>
        </defs>

        <!-- Glowing Sun & Sky Accents -->
        <circle cx="384" cy="72" r="56" fill="url(#cjSunGlow)" />
        <circle cx="384" cy="72" r="30" fill="var(--cj-sun)" opacity="0.92" />

        <!-- Soft Cloud & Birds -->
        <ellipse cx="556" cy="54" rx="46" ry="12" fill="#ffffff" opacity="0.72" />
        <ellipse cx="536" cy="48" rx="26" ry="11" fill="#ffffff" opacity="0.78" />
        <path d="M402 22c6-5 12-5 16 0 4-5 10-5 16 0" stroke="var(--cj-landmark-2)" stroke-width="2.2" stroke-linecap="round" fill="none" />
        <path d="M448 38c5-4 10-4 13 0 3-4 8-4 13 0" stroke="var(--cj-landmark-2)" stroke-width="2" stroke-linecap="round" fill="none" />

        <!-- Subtle Skyline Silhouette -->
        <path d="M0 156V128h32v-22h24v22h18v-16h26v16h136v-26h26v18h30v8h154v-18h28v18h166v28H0Z" fill="var(--cj-landmark)" opacity="0.36" />

        <!-- Big Ben Clock Tower (Left) -->
        <g opacity="0.88">
          <polygon points="104,34 86,62 122,62" fill="var(--cj-landmark-2)" />
          <line x1="104" y1="22" x2="104" y2="36" stroke="var(--cj-landmark-2)" stroke-width="2.5" stroke-linecap="round" />
          <rect x="85" y="62" width="38" height="38" rx="2" fill="var(--cj-landmark)" />
          <rect x="88" y="100" width="32" height="58" fill="var(--cj-landmark)" />
          <line x1="96" y1="104" x2="96" y2="152" stroke="var(--cj-landmark-2)" stroke-width="2" opacity="0.55" />
          <line x1="104" y1="104" x2="104" y2="152" stroke="var(--cj-landmark-2)" stroke-width="2" opacity="0.55" />
          <line x1="112" y1="104" x2="112" y2="152" stroke="var(--cj-landmark-2)" stroke-width="2" opacity="0.55" />
          <circle cx="104" cy="81" r="12" fill="#ffffff" stroke="var(--cj-landmark-2)" stroke-width="2" />
          <polyline points="99,76 104,81 110,81" stroke="var(--cj-bus-dark)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </g>

        <!-- London Eye Ferris Wheel (Right) -->
        <g opacity="0.86">
          <circle cx="508" cy="96" r="52" stroke="var(--cj-landmark)" stroke-width="3.5" fill="none" />
          <circle cx="508" cy="96" r="44" stroke="var(--cj-landmark-2)" stroke-width="1.5" fill="none" opacity="0.7" />
          <line x1="508" y1="44" x2="508" y2="148" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="456" y1="96" x2="560" y2="96" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="471" y1="59" x2="545" y2="133" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="545" y1="59" x2="471" y2="133" stroke="var(--cj-landmark-2)" stroke-width="1.4" />
          <line x1="464" y1="70" x2="552" y2="122" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <line x1="552" y1="70" x2="464" y2="122" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <line x1="482" y1="52" x2="534" y2="140" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <line x1="534" y1="52" x2="482" y2="140" stroke="var(--cj-landmark-2)" stroke-width="1.2" opacity="0.75" />
          <circle cx="508" cy="96" r="6" fill="var(--cj-landmark-2)" />
          <line x1="508" y1="96" x2="480" y2="158" stroke="var(--cj-landmark-2)" stroke-width="4" stroke-linecap="round" />
          <line x1="508" y1="96" x2="536" y2="158" stroke="var(--cj-landmark-2)" stroke-width="4" stroke-linecap="round" />
        </g>

        <!-- Speed Lines Behind Bus -->
        <line x1="156" y1="128" x2="178" y2="128" stroke="var(--cj-landmark-2)" stroke-width="2.5" stroke-linecap="round" opacity="0.7" />
        <line x1="146" y1="138" x2="176" y2="138" stroke="var(--cj-landmark-2)" stroke-width="2.5" stroke-linecap="round" opacity="0.55" />

        <!-- Floating Progress Pill Above Bus -->
        <g>
          <rect x="210" y="54" width="66" height="28" rx="14" fill="#ffffff" stroke="var(--cj-landmark)" stroke-width="1.5" />
          <polygon points="239,81 247,81 243,87" fill="#ffffff" />
          <text x="243" y="73" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="13.5" font-weight="900" fill="var(--cj-bus-dark)">${escapeHtml(pctText)}</text>
        </g>

        <!-- Double-Decker Bus -->
        <g>
          <rect x="184" y="96" width="120" height="58" rx="11" fill="var(--cj-bus)" />
          <rect x="184" y="138" width="120" height="16" rx="4" fill="var(--cj-bus-dark)" />
          <rect x="188" y="122" width="112" height="4" fill="var(--cj-sun)" opacity="0.9" />
          <!-- Destination Sign -->
          <rect x="206" y="88" width="76" height="12" rx="4" fill="var(--cj-bus-dark)" />
          <text x="244" y="97" text-anchor="middle" font-family="Outfit, Be Vietnam Pro, sans-serif" font-size="7.5" font-weight="800" fill="#ffffff" letter-spacing="0.4">${escapeHtml(sign)}</text>
          <!-- Upper Windows -->
          <rect x="193" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="213" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="233" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="253" y="103" width="16" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <rect x="273" y="103" width="22" height="14" rx="3" fill="#ffffff" opacity="0.92" />
          <!-- Lower Windows -->
          <rect x="193" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="213" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="233" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="253" y="129" width="16" height="12" rx="2.5" fill="#ffffff" opacity="0.88" />
          <rect x="274" y="128" width="21" height="14" rx="3" fill="#fef3c7" opacity="0.92" />
          <!-- Wheels -->
          <circle cx="210" cy="155" r="10.5" fill="#18181b" />
          <circle cx="210" cy="155" r="4.5" fill="#e2e8f0" />
          <circle cx="278" cy="155" r="10.5" fill="#18181b" />
          <circle cx="278" cy="155" r="4.5" fill="#e2e8f0" />
        </g>

        <!-- Road Strip & Dashed Lane -->
        <rect x="0" y="156" width="640" height="20" fill="var(--cj-road)" />
        <line x1="18" y1="166" x2="622" y2="166" stroke="#ffffff" stroke-width="2" stroke-dasharray="14 12" opacity="0.45" />
      </svg>
    `;
  }

  function renderCourseFooterBookSvg() {
    return `
      <svg viewBox="0 0 720 116" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M0 54C120 18 240 28 360 52C480 76 600 44 720 18V116H0V54Z" fill="var(--cj-wave-1)" />
        <path d="M0 78C136 48 282 54 434 78C562 98 648 82 720 56V116H0V78Z" fill="var(--cj-wave-2)" />
        <path d="M0 96C150 74 330 82 496 102C598 112 666 104 720 88V116H0V96Z" fill="var(--cj-wave-3)" />
        <!-- Open Book Illustration -->
        <g transform="translate(24, 16)">
          <polygon points="10,74 152,66 286,86 144,98" fill="var(--cj-bus-dark)" opacity="0.92" />
          <path d="M18 68C64 56 108 58 148 70V16C108 4 64 2 18 14V68Z" fill="#fffdf8" stroke="var(--cj-landmark)" stroke-width="1.5" />
          <path d="M276 80C230 62 188 60 148 70V16C188 6 230 8 276 26V80Z" fill="#f8f4ec" stroke="var(--cj-landmark)" stroke-width="1.5" />
          <line x1="148" y1="16" x2="148" y2="70" stroke="var(--cj-landmark-2)" stroke-width="2" />
          <line x1="36" y1="26" x2="128" y2="26" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.65" />
          <line x1="36" y1="38" x2="124" y2="38" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <line x1="36" y1="50" x2="118" y2="50" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <line x1="168" y1="28" x2="254" y2="36" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.65" />
          <line x1="168" y1="40" x2="250" y2="48" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
          <line x1="168" y1="52" x2="242" y2="60" stroke="var(--cj-landmark)" stroke-width="2" stroke-linecap="round" opacity="0.5" />
        </g>
      </svg>
    `;
  }

  function openStudentCourseJourney(courseId) {
    if (appState.currentUser?.role === 'teacher') {
      openCourseEditorForEdit(courseId);
      return;
    }
    const found = (appState.data?.courses || []).find((c) => c.id === courseId);
    const targetCourse = found ? normalizeCourseStructure(found) : null;
    if (!targetCourse) return;

    appState.courseJourneyCourseId = targetCourse.id;
    appState.courseJourneyTab = 'journey';
    appState.courseJourneySelectedDay = null;

    if (!appState.courseJourneyExpandedUnits[targetCourse.id]) {
      const visibleUnits = targetCourse.units.filter((u) => u && u.visible !== false);
      const firstPop = visibleUnits.find(
        (u) => (u.items || []).some((it) => it.visible !== false)
      );
      const firstUnit = firstPop || visibleUnits[0];
      appState.courseJourneyExpandedUnits[targetCourse.id] = firstUnit ? { [firstUnit.id]: true } : {};
    }

    appState.screen = 'student';
    appState.studentTab = 'courses';
    appState.courseJourneyPreviewMode = false;
    appState.courseJourneyReturnTarget = 'list';
    persistSession();
    render();
    scrollTopInstant();
  }

  function formatCourseHeroTitleParts(rawTitle) {
    const title = String(rawTitle || '').trim();
    const match = title.match(/^(.*?)\s*([·–-])\s*([^·–-]+)$/);
    if (!match) return escapeHtml(title);
    return `${escapeHtml(match[1])} ${escapeHtml(match[2])} <span>${escapeHtml(match[3])}</span>`;
  }

  function getCourseBusSignTitle(course) {
    const title = String(course?.title || 'ENGLISH').trim();
    const firstPart = title.split(/[·–-]/)[0].trim();
    return (firstPart || title).slice(0, 14);
  }

  function getScheduleBadgeInfo(status) {
    if (status === 'soon') return { cls: 'is-soon', label: 'SẮP ĐI' };
    if (status === 'due') return { cls: 'is-due', label: 'HẠN NỘP' };
    if (status === 'quiz') return { cls: 'is-quiz', label: 'KIỂM TRA' };
    return { cls: 'is-upcoming', label: 'SẮP TỚI' };
  }

  function renderStudentCourseJourneyView(rawCourse) {
    const activeStu = getActiveStudent();
    const stuCode =
      appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent
        ? appState.currentUser?.code || 'COMAI'
        : activeStu?.code || appState.currentUser?.code || '';
    const stats = computeCourseStats(rawCourse, null, stuCode);
    const { course, cp, itemStatusMap, resumeTarget } = stats;
    const activeTab = ['journey', 'handbook'].includes(appState.courseJourneyTab)
      ? appState.courseJourneyTab
      : 'journey';

    const teacherAvatar = appState.data?.teacherAccount?.avatarUrl || '';
    const instructorInitials = getInstructorInitials(course.instructorName);
    const instructorAvatarInner = teacherAvatar
      ? `<img src="${escapeHtml(teacherAvatar)}" alt="${escapeHtml(course.instructorName)}" />`
      : escapeHtml(instructorInitials);

    const busSignTitle = getCourseBusSignTitle(course);
    const expandedMap = appState.courseJourneyExpandedUnits[course.id] || {};
    const visibleUnitPairs = course.units
      .map((unit, uIdx) => ({ unit, uIdx }))
      .filter(({ unit }) => unit && unit.visible !== false);
    const firstPopEntry = visibleUnitPairs.find(({ unit }) =>
      (unit.items || []).some((it) => it.visible !== false)
    );
    const firstPopIdx = firstPopEntry ? firstPopEntry.uIdx : visibleUnitPairs[0]?.uIdx ?? -1;

    let tabBodyHtml = '';

    if (activeTab === 'journey') {
      const resumeBannerHtml = resumeTarget
        ? `
          <div class="cjourney-resume-card">
            <div class="cjourney-resume-play" aria-hidden="true">${ICONS.play}</div>
            <div class="cjourney-resume-copy">
              <span class="text-xs font-bold opacity-80">Đang dừng ở</span>
              <span class="text-sm font-extrabold truncate">${escapeHtml(resumeTarget.item.title)}</span>
            </div>
            <button
              type="button"
              id="btn-journey-resume"
              data-resume-item="${resumeTarget.uIdx}:${resumeTarget.iIdx}"
              class="btn-cobalt cjourney-resume-btn cursor-pointer"
            >Đi tiếp</button>
          </div>
        `
        : '';

      const stationsHtml =
        visibleUnitPairs.length === 0
          ? `<div class="cjourney-station-card"><p class="text-sm text-ink-muted m-0">Cô Mai đang chuẩn bị các trạm bài học cho khóa này.</p></div>`
          : visibleUnitPairs
              .map(({ unit, uIdx }, displayIdx) => {
                const visiblePairs = (unit.items || [])
                  .map((item, origIdx) => ({ item, origIdx }))
                  .filter((pair) => pair.item.visible !== false);
                const hasItems = visiblePairs.length > 0;
                const isExpanded =
                  hasItems &&
                  (Object.prototype.hasOwnProperty.call(expandedMap, unit.id)
                    ? Boolean(expandedMap[unit.id])
                    : uIdx === firstPopIdx);

                const nodeCls = !hasItems ? 'is-lock' : isExpanded ? 'is-bus' : 'is-num';
                const nodeInner = !hasItems
                  ? ICONS.lock
                  : isExpanded
                  ? ICONS.bus
                  : String(displayIdx + 1);

                let doneInUnit = 0;
                const typeCounts = { lecture: 0, document: 0, exam: 0, link: 0 };
                visiblePairs.forEach(({ item }) => {
                  if (itemStatusMap[item.id]?.completed) doneInUnit += 1;
                  typeCounts[item.type] = (typeCounts[item.type] || 0) + 1;
                });
                const breakdownParts = [];
                if (typeCounts.lecture > 0) breakdownParts.push(`${typeCounts.lecture} bài giảng`);
                if (typeCounts.document > 0) breakdownParts.push(`${typeCounts.document} tài liệu`);
                if (typeCounts.exam > 0) breakdownParts.push(`${typeCounts.exam} đề thi`);
                if (typeCounts.link > 0) breakdownParts.push(`${typeCounts.link} liên kết`);

                const stationSubText = !hasItems
                  ? 'Sắp mở · cô Mai đang chuẩn bị'
                  : `Đã dùng ${doneInUnit}/${visiblePairs.length} vé${
                      breakdownParts.length ? ` · ${breakdownParts.join(' · ')}` : ''
                    }`;

                let stationInnerHtml = '';
                if (hasItems && isExpanded) {
                  stationInnerHtml = visiblePairs
                    .map(({ item, origIdx }) => {
                      const st = itemStatusMap[item.id] || { pct: 0, completed: false, score: null };
                      const stubCls =
                        item.type === 'document'
                          ? 'is-doc'
                          : item.type === 'lecture'
                          ? 'is-lecture'
                          : item.type === 'link'
                          ? 'is-link'
                          : 'is-exam';
                      const metaParts = [getCourseItemTypeLabel(item.type)];
                      if (item.type === 'exam' && item.questionCount > 0) {
                        metaParts.push(`${item.questionCount} câu`);
                      }
                      if (item.duration) metaParts.push(item.duration);
                      const showBar =
                        !st.completed && st.pct > 0 && st.pct < 100
                          ? st.pct
                          : item.type === 'exam' && st.score !== null
                          ? 100
                          : 0;

                      let stampHtml = `<span class="cjourney-stamp is-new"><span>MỚI</span></span>`;
                      if (item.type === 'exam' && st.score !== null && Number.isFinite(st.score)) {
                        stampHtml = `<span class="cjourney-stamp is-score"><span>${escapeHtml(
                          formatScore(st.score)
                        )}</span><small style="font-size:0.54rem;font-weight:800;">ĐIỂM</small></span>`;
                      } else if (st.completed || st.pct >= 100) {
                        stampHtml = `<span class="cjourney-stamp is-done"><span>XONG</span></span>`;
                      } else if (st.pct > 0) {
                        stampHtml = `<span class="cjourney-stamp is-progress"><span>${Math.round(
                          st.pct
                        )}%</span></span>`;
                      }

                      return `
                        <button
                          type="button"
                          data-open-journey-item="${uIdx}:${origIdx}"
                          class="cjourney-ticket cursor-pointer"
                        >
                          <span class="cjourney-ticket-stub ${stubCls}" aria-hidden="true">
                            ${getCourseItemIcon(item.type)}
                          </span>
                          <span class="cjourney-ticket-body">
                            <span class="cjourney-ticket-title">${escapeHtml(item.title)}</span>
                            <span class="cjourney-ticket-meta">${escapeHtml(metaParts.join(' · '))}</span>
                            ${
                              showBar > 0
                                ? `<span class="cjourney-ticket-bar" aria-hidden="true"><span class="cjourney-ticket-bar-fill" style="width:${showBar}%"></span></span>`
                                : ''
                            }
                          </span>
                          ${stampHtml}
                        </button>
                      `;
                    })
                    .join('');
                } else if (hasItems) {
                  const miniStamps = visiblePairs
                    .slice(0, 12)
                    .map(({ item }) => {
                      const st = itemStatusMap[item.id] || { pct: 0, completed: false, score: null };
                      const miniCls =
                        item.type === 'exam' && st.score !== null
                          ? 'is-score'
                          : st.completed || st.pct >= 100
                          ? 'is-done'
                          : st.pct > 0
                          ? 'is-progress'
                          : '';
                      return `<span class="cjourney-mini-stamp ${miniCls}" title="${escapeHtml(item.title)}"></span>`;
                    })
                    .join('');
                  stationInnerHtml = `<div class="cjourney-mini-stamps">${miniStamps}</div>`;
                }

                return `
                  <article class="cjourney-station">
                    <span class="cjourney-station-node ${nodeCls}" aria-hidden="true">${nodeInner}</span>
                    <div class="cjourney-station-card">
                      <button
                        type="button"
                        ${hasItems ? `data-toggle-journey-station="${uIdx}"` : 'disabled'}
                        class="cjourney-station-head ${hasItems ? 'cursor-pointer' : ''}"
                        aria-expanded="${hasItems ? String(isExpanded) : 'false'}"
                      >
                        <span class="min-w-0 flex-1">
                          <span class="block text-xs font-extrabold uppercase tracking-wider" style="color: var(--color-accent);">TRẠM ${displayIdx + 1}</span>
                          <span class="block text-base font-extrabold font-display mt-0.5" style="color: var(--color-ink);">${escapeHtml(unit.title)}</span>
                          <span class="block text-xs font-semibold mt-0.5" style="color: var(--color-muted);">${escapeHtml(stationSubText)}</span>
                        </span>
                        ${
                          hasItems
                            ? `<span class="shrink-0" style="color: var(--color-muted);">${
                                isExpanded ? ICONS.chevronUp : ICONS.chevronDown
                              }</span>`
                            : ''
                        }
                      </button>
                      ${stationInnerHtml}
                    </div>
                  </article>
                `;
              })
              .join('');

      tabBodyHtml = `
        ${resumeBannerHtml}
        <h2 class="cjourney-section-title">Các trạm trên hành trình</h2>
        <div class="cjourney-timeline">
          ${stationsHtml}
        </div>
      `;
    } else {
      const enrolledStudents = getEnrolledStudentsForCourse(course);
      const chipPalette = ['#e11d48', '#f59e0b', '#10b981', '#2563eb'];
      const previewChips = enrolledStudents
        .slice(0, 4)
        .map((stu, idx) => {
          const color = chipPalette[idx % chipPalette.length];
          return `<span class="cjourney-passenger-chip" style="background-color:${color};" title="${escapeHtml(stu.name)}">${escapeHtml(getStudentInitials(stu.name))}</span>`;
        })
        .join('');
      const overflowChip =
        enrolledStudents.length > 4
          ? `<span class="cjourney-passenger-chip" style="background-color: var(--color-primary-dark, #7f1d1d);">+${enrolledStudents.length - 4}</span>`
          : '';

      tabBodyHtml = `
        <section class="cjourney-passport-card" aria-label="Hộ chiếu học tập">
          <div class="text-xs font-extrabold uppercase tracking-widest opacity-80">HỘ CHIẾU HỌC TẬP</div>
          <h2 class="text-lg sm:text-xl font-black font-display mt-1 mb-0 text-white">${escapeHtml(course.title)}</h2>
          <div class="cjourney-passport-stamps">
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${visibleUnitPairs.length}</span>
              <span class="text-[10px] font-extrabold mt-1">TRẠM</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${stats.totalItems}</span>
              <span class="text-[10px] font-extrabold mt-1">BÀI</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${stats.doneItems}/${stats.totalItems}</span>
              <span class="text-[10px] font-extrabold mt-1">XONG</span>
            </div>
            <div class="cjourney-passport-stamp">
              <span class="text-base font-black leading-none">${stats.avgScore !== null ? escapeHtml(formatScore(stats.avgScore)) : '–'}</span>
              <span class="text-[10px] font-extrabold mt-1">ĐIỂM TB</span>
            </div>
          </div>
        </section>

        <div class="cjourney-notebook-card">
          ${escapeHtml(
            course.subtitle ||
              'Khóa học tiếng Anh bám sát chương trình và cấu trúc đề thi THPT. Mỗi trạm (Unit) gồm bài giảng từ vựng, ngữ pháp, tài liệu, trò chơi luyện tập và đề thi chấm điểm tự động.'
          )}
        </div>

        <div class="cjourney-passengers-card">
          <div class="min-w-0">
            <div class="text-xs font-extrabold uppercase tracking-wider mb-2" style="color: var(--color-accent);">HÀNH KHÁCH CÙNG CHUYẾN</div>
            <div class="cjourney-avatar-stack">
              ${
                enrolledStudents.length > 0
                  ? previewChips + overflowChip
                  : `<span class="text-xs font-semibold" style="color: var(--color-muted);">Đang cập nhật danh sách lớp</span>`
              }
            </div>
          </div>
          <div class="text-xs sm:text-sm font-extrabold tabular-nums" style="color: var(--color-ink);">
            ${escapeHtml(course.title)} · ${enrolledStudents.length} học sinh
          </div>
        </div>
      `;
    }

    return `
      <div class="cjourney-page">
        <div class="cjourney-container">
          <section class="cjourney-hero" aria-label="Tổng quan khóa học">
            <div class="cjourney-topbar">
              <button type="button" id="btn-journey-back" class="cjourney-round-btn cursor-pointer" aria-label="Quay lại danh sách khóa học" title="Quay lại">
                ${ICONS.backArrow}
              </button>
              <button type="button" id="btn-journey-bookmark" class="cjourney-round-btn ${
                cp.bookmarked ? 'is-bookmarked' : ''
              } cursor-pointer" aria-label="Đánh dấu khóa học" aria-pressed="${cp.bookmarked ? 'true' : 'false'}">
                ${cp.bookmarked ? ICONS.bookmarkFilled : ICONS.bookmark}
              </button>
            </div>

            <span class="cjourney-badge-pill">Hành trình học tập</span>
            <h1 class="cjourney-hero-title">${formatCourseHeroTitleParts(course.title)}</h1>
            <div class="cjourney-hero-sub">
              <span class="cjourney-avatar-hm">${instructorAvatarInner}</span>
              <span>${escapeHtml(course.instructorName)} dẫn đường · ${stats.totalItems} bài học</span>
            </div>

            <div class="cjourney-hero-svg-wrap">
              ${renderCourseHeroIllustrationSvg(stats.overallPct, busSignTitle)}
            </div>
          </section>

          <div class="cjourney-stats-pair">
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${ICONS.bookOpen}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${stats.doneLectures}/${stats.totalLectures}</div>
                <div class="cjourney-stat-lbl">bài đã đọc</div>
              </div>
            </div>
            <div class="cjourney-stat-card">
              <span class="cjourney-stat-icon" aria-hidden="true">${ICONS.clipboard}</span>
              <div class="min-w-0">
                <div class="cjourney-stat-val">${stats.doneExams}/${stats.totalExams}</div>
                <div class="cjourney-stat-lbl">đề đã làm</div>
              </div>
            </div>
          </div>

          <nav class="cjourney-tabs" role="tablist" aria-label="Chuyển mục trong khóa học">
            <button type="button" role="tab" aria-selected="${activeTab === 'journey'}" data-journey-tab="journey" class="cjourney-tab ${activeTab === 'journey' ? 'is-active' : ''} cursor-pointer">
              ${ICONS.bus}
              <span>Hành trình</span>
            </button>
            <button type="button" role="tab" aria-selected="${activeTab === 'handbook'}" data-journey-tab="handbook" class="cjourney-tab ${activeTab === 'handbook' ? 'is-active' : ''} cursor-pointer">
              ${ICONS.bookOpen}
              <span>Sổ tay lớp</span>
            </button>
          </nav>

          ${tabBodyHtml}
        </div>
        <div class="cjourney-footer-wave">
          ${renderCourseFooterBookSvg()}
        </div>
      </div>
    `;
  }

  function isInlineCoursePreviewMode() {
    return Boolean(
      appState.currentUser?.role === 'teacher' &&
        appState.teacherTab === 'courses' &&
        appState.courseSubTab === 'editor' &&
        appState.courseStudioView === 'preview'
    );
  }

  function openFilePreviewInNewTab({ url, title = '', fileName = '', isDocx = false, isText = false, viewerIdPrefix = 'journey' }) {
    const label = String(title || fileName || 'Xem trước tài liệu').trim();
    const viewerEl = isDocx
      ? document.getElementById(`${viewerIdPrefix}-docx-viewer`)
      : isText
      ? document.getElementById(`${viewerIdPrefix}-text-viewer`)
      : null;

    let bodyMarkup = '';
    if (isDocx && viewerEl) {
      const cloned = viewerEl.cloneNode(true);
      cloned.querySelectorAll('section.docx').forEach((p) => {
        p.style.zoom = '1';
      });
      bodyMarkup = `<div class="docx-wrap">${cloned.innerHTML}</div>`;
    } else if (isText && viewerEl) {
      bodyMarkup = `<pre class="text-wrap">${escapeHtml(viewerEl.textContent || '')}</pre>`;
    } else if (url) {
      const winDirect = global.open(url, '_blank', 'noopener,noreferrer');
      if (!winDirect) showToast('Trình duyệt đã chặn cửa sổ mới. Vui lòng cho phép mở tab mới.', 'warning');
      return;
    }

    const htmlDoc = `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width,initial-scale=1.0" /><title>${escapeHtml(label)}</title><style>*{box-sizing:border-box}body{margin:0;font-family:"Be Vietnam Pro",system-ui,-apple-system,sans-serif;background:#f1f5f9;color:#0f172a}.bar{position:sticky;top:0;z-index:10;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0}.bar-title{font-weight:800;font-size:14px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.bar-actions{display:flex;gap:8px;flex-shrink:0}.btn{display:inline-flex;align-items:center;justify-content:center;padding:8px 14px;border-radius:9999px;font-size:13px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid #cbd5e1;background:#fff;color:#0f172a;white-space:nowrap}.btn-primary{background:#155e94;border-color:#155e94;color:#fff}.main{max-width:960px;margin:16px auto;padding:0 12px 40px}.docx-wrap{background:#334155;padding:16px;border-radius:16px;overflow-x:auto;touch-action:pan-x pan-y pinch-zoom}.docx-wrap .docx-wrapper{background:transparent!important;padding:0!important;display:flex;flex-direction:column;align-items:center;gap:14px;width:100%}.docx-wrap section.docx{margin:0 auto!important;box-shadow:0 8px 24px rgba(0,0,0,.22)}.text-wrap{background:#fff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;white-space:pre-wrap;word-break:break-word;font-family:inherit;font-size:15px;line-height:1.7}@media (max-width:640px){.main{margin:10px auto;padding:0 8px 32px}.docx-wrap{padding:10px 6px;border-radius:12px}.text-wrap{padding:14px;font-size:14px}}@media print{.bar{display:none}body{background:#fff}.main{margin:0;padding:0;max-width:none}.docx-wrap{background:#fff;padding:0;overflow:visible}.docx-wrap section.docx{zoom:1!important;box-shadow:none!important}}</style></head><body><div class="bar"><div class="bar-title">${escapeHtml(label)}</div><div class="bar-actions"><button type="button" class="btn" onclick="window.print()">In</button>${url ? `<a class="btn btn-primary" href="${escapeHtml(url)}" download>Tải file gốc</a>` : ''}</div></div><div class="main">${bodyMarkup}</div><script>(function(){function fit(){var wrap=document.querySelector('.docx-wrap');if(!wrap)return;var pages=wrap.querySelectorAll('section.docx');if(!pages.length)return;var cs=getComputedStyle(wrap);var pad=(parseFloat(cs.paddingLeft)||0)+(parseFloat(cs.paddingRight)||0)+4;var avail=Math.max(220,wrap.clientWidth-pad);pages.forEach(function(p){p.style.zoom='1';var w=p.offsetWidth||794;if(w>avail){p.style.zoom=String(Math.max(0.25,Math.min(1,avail/w)));}});}if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',fit);}else{fit();}window.addEventListener('resize',fit);setTimeout(fit,80);})();</script></body></html>`;

    const blob = new Blob([htmlDoc], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const tab = global.open(blobUrl, '_blank', 'noopener,noreferrer');
    if (!tab) {
      URL.revokeObjectURL(blobUrl);
      showToast('Trình duyệt đã chặn tab mới. Vui lòng cho phép mở cửa sổ bật lên.', 'warning');
      return;
    }
    setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
  }

  function buildInlineFilePreview({
    url,
    fileName = '',
    fileType = '',
    title = '',
    isDrive = false,
    isWebLink = false,
    linkPreview = null,
    viewerIdPrefix = 'journey',
    showDownloadAlways = false,
  }) {
    const fUrl = String(url || '').trim();
    if (!fUrl) return { html: '', hasPreview: false, isDocx: false, isText: false };

    const fType = String(fileType || '').trim().toUpperCase();
    const fNameLower = String(fileName || '').trim().toLowerCase();
    const fLower = fUrl.toLowerCase();
    const matchExt = (re) => re.test(fLower) || (fNameLower && re.test(fNameLower));

    const isDocx = fType === 'DOCX' || matchExt(/\.docx(\?|$|#)/i);
    const isPdf = fType === 'PDF' || matchExt(/\.pdf(\?|$|#)/i);
    const isImg =
      ['PNG', 'JPG', 'JPEG', 'WEBP', 'GIF'].includes(fType) ||
      matchExt(/\.(png|jpe?g|webp|gif)(\?|$|#)/i);
    const isAudio =
      ['MP3', 'WAV', 'OGG', 'M4A', 'AAC'].includes(fType) ||
      matchExt(/\.(mp3|wav|ogg|m4a|aac)(\?|$|#)/i);
    const isVideo =
      ['MP4', 'WEBM', 'MOV'].includes(fType) ||
      matchExt(/\.(mp4|webm|mov)(\?|$|#)/i);
    const isText =
      ['TXT', 'MD', 'CSV'].includes(fType) ||
      matchExt(/\.(txt|md|csv)(\?|$|#)/i);
    const isOfficeExternal =
      ['DOC', 'XLS', 'XLSX', 'PPT', 'PPTX'].includes(fType) ||
      matchExt(/\.(doc|xlsx?|pptx?)(\?|$|#)/i);

    let html = '';
    let hasPreview = false;

    if (isWebLink) {
      hasPreview = true;
      const smartEmbed = String(linkPreview?.embedUrl || getSmartWebEmbedUrl(fUrl) || '').trim();
      const hasKnownFlag = linkPreview && typeof linkPreview.embeddable === 'boolean';
      const canEmbed = hasKnownFlag
        ? Boolean(linkPreview.embeddable)
        : Boolean(smartEmbed) || !isKnownNonEmbeddableHost(fUrl);

      if (canEmbed) {
        const embedSrc = smartEmbed || fUrl;
        html += `
          <div class="drive-embed-stage">
            <iframe src="${escapeHtml(embedSrc)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen class="drive-embed-iframe bg-white"></iframe>
          </div>
          <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
            <div class="flex items-center gap-2 min-w-0">
              <span class="px-2 py-0.5 rounded-md font-extrabold bg-sky-100 text-sky-900">WEB</span>
              <span class="font-mono truncate">${escapeHtml(formatShortWebUrl(fUrl))}</span>
            </div>
            <a href="${escapeHtml(fUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
              Mở trong tab mới ↗
            </a>
          </div>
          <p class="text-[11px] text-ink-muted">Nếu trang web đích hạn chế hiển thị trong khung nhỏ, em bấm <b>Mở trong tab mới</b> để xem đầy đủ nhé.</p>
        `;
      } else {
        html += renderWebLinkRichCard({
          url: fUrl,
          title,
          preview: linkPreview,
          host: String(linkPreview?.host || validateWebUrl(fUrl).host || ''),
          showTryEmbedBtn: false,
        });
      }
    } else if (isDrive) {
      const embedUrl = getGoogleDriveEmbedUrl(fUrl);
      if (embedUrl) {
        hasPreview = true;
        html += `<div class="drive-embed-stage"><iframe src="${escapeHtml(embedUrl)}" allow="autoplay; fullscreen" allowfullscreen class="drive-embed-iframe"></iframe></div>`;
      }
      html += `
        <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
          <div class="flex items-center gap-2 min-w-0">
            ${ICONS.googleDrive}
            <span class="font-mono truncate">${escapeHtml(formatShortDriveUrl(fUrl))}</span>
          </div>
          <a href="${escapeHtml(fUrl)}" target="_blank" rel="noopener noreferrer" class="btn-cobalt w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold shrink-0">
            Mở trên Google Drive
          </a>
        </div>
      `;
    } else {
      if (isAudio) {
        hasPreview = true;
        html += `<audio controls class="w-full max-w-full"><source src="${escapeHtml(fUrl)}" /></audio>`;
      } else if (isVideo) {
        hasPreview = true;
        html += `<video controls playsinline preload="metadata" class="w-full aspect-video max-h-[46dvh] sm:max-h-[52dvh] rounded-2xl border border-slate-200 bg-black object-contain"><source src="${escapeHtml(fUrl)}" /></video>`;
      } else if (isPdf) {
        hasPreview = true;
        const pdfSrc = fUrl.includes('#') ? fUrl : `${fUrl}#navpanes=0&view=FitH`;
        html += `<iframe src="${escapeHtml(pdfSrc)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`;
      } else if (isImg) {
        hasPreview = true;
        html += `<img src="${escapeHtml(fUrl)}" class="max-w-full max-h-[42dvh] sm:max-h-[48dvh] mx-auto rounded-2xl border border-slate-200 object-contain" alt="${escapeHtml(title || fileName || 'Hình ảnh đính kèm')}" />`;
      } else if (isDocx) {
        hasPreview = true;
        html += `
          <div id="${escapeHtml(viewerIdPrefix)}-docx-viewer" class="docx-pdf-frame w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 overflow-y-auto overflow-x-auto">
            <div class="p-6 text-xs font-semibold text-slate-300 text-center">Đang mở tài liệu Word theo bố cục trang gốc...</div>
          </div>
        `;
      } else if (isText) {
        hasPreview = true;
        html += `
          <pre id="${escapeHtml(viewerIdPrefix)}-text-viewer" class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 max-h-[42dvh] sm:max-h-[48dvh] overflow-y-auto text-ink-navy leading-relaxed">Đang tải nội dung tài liệu...</pre>
        `;
      } else if (isOfficeExternal && /^https:/i.test(global.location.protocol)) {
        hasPreview = true;
        const absUrl = new URL(fUrl, global.location.href).href;
        const gview = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(absUrl)}`;
        html += `<iframe src="${escapeHtml(gview)}" class="w-full h-[42dvh] sm:h-[48dvh] rounded-2xl border border-slate-200 bg-white"></iframe>`;
      }

      if (hasPreview || showDownloadAlways) {
        const useVirtualTab = isDocx || isText;
        const newTabHref =
          isOfficeExternal && /^https:/i.test(global.location.protocol)
            ? `https://docs.google.com/gview?url=${encodeURIComponent(new URL(fUrl, global.location.href).href)}`
            : fUrl;
        const openTabControl = useVirtualTab
          ? `<button type="button" id="${escapeHtml(viewerIdPrefix)}-open-new-tab" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold cursor-pointer">Mở tab mới</button>`
          : `<a href="${escapeHtml(newTabHref)}" target="_blank" rel="noopener noreferrer" class="btn-quiet flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full text-xs font-bold">Mở tab mới</a>`;
        html += `
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            ${
              fileName
                ? `<div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-muted max-w-full">
                    ${ICONS.linkChain}
                    <span class="truncate">${escapeHtml(fileName)}</span>
                  </div>`
                : '<span></span>'
            }
            <div class="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              ${openTabControl}
              <a href="${escapeHtml(fUrl)}" download class="btn-cobalt flex-1 sm:flex-none min-h-[40px] inline-flex items-center justify-center gap-2 px-5 py-2 rounded-full text-xs font-bold">Tải file gốc về máy</a>
            </div>
          </div>
        `;
      } else {
        html += `
          <div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              ${ICONS.linkChain}
              <span class="truncate">${escapeHtml(fileName || fUrl)}</span>
            </div>
            <a href="${escapeHtml(fUrl)}" target="_blank" rel="noopener noreferrer" class="course-modal-attach-link min-h-[44px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0">
              ${fileName ? 'Mở tệp đính kèm ↗' : 'Mở liên kết ↗'}
            </a>
          </div>
        `;
      }
    }

    return { html, hasPreview, isDocx, isText };
  }

  function hydrateInlineFilePreview({
    url,
    title = '',
    fileName = '',
    isDocx = false,
    isText = false,
    viewerIdPrefix = 'journey',
  }) {
    const fUrl = String(url || '').trim();
    if (!fUrl) return;

    const openTabBtn = document.getElementById(`${viewerIdPrefix}-open-new-tab`);
    if (openTabBtn) {
      openTabBtn.onclick = () =>
        openFilePreviewInNewTab({
          url: fUrl,
          title,
          fileName,
          isDocx,
          isText,
          viewerIdPrefix,
        });
    }

    if (isDocx) {
      const viewer = document.getElementById(`${viewerIdPrefix}-docx-viewer`);
      if (!viewer) return;
      (async () => {
        try {
          await ensureDocxLibsLoaded();
          const resp = await fetch(fUrl);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const arrayBuffer = await resp.arrayBuffer();
          if (!document.body.contains(viewer)) return;
          if (global.docx && typeof global.docx.renderAsync === 'function') {
            viewer.innerHTML = '';
            await global.docx.renderAsync(arrayBuffer, viewer, null, {
              className: 'docx',
              inWrapper: true,
              ignoreWidth: false,
              ignoreHeight: false,
              ignoreFonts: false,
              breakPages: true,
              ignoreLastRenderedPageBreak: false,
              experimental: false,
              trimXmlDeclaration: true,
              useBase64URL: true,
            });
            if (!document.body.contains(viewer)) return;
            const pages = viewer.querySelectorAll('section.docx');
            if (pages.length) {
              const availW = Math.max(200, viewer.clientWidth - 24);
              const firstW = pages[0].offsetWidth || 794;
              if (firstW > availW) {
                const scale = Math.max(0.28, Math.min(1, availW / firstW));
                pages.forEach((p) => {
                  p.style.zoom = String(scale);
                });
              }
            } else {
              viewer.innerHTML =
                '<div class="p-6 text-xs text-slate-300 text-center">Tài liệu không có trang hiển thị.</div>';
            }
          } else if (global.mammoth && typeof global.mammoth.convertToHtml === 'function') {
            const converted = await global.mammoth.convertToHtml({ arrayBuffer });
            if (!document.body.contains(viewer)) return;
            const safeDocxHtml = sanitizeHtmlFragment(converted.value || '');
            viewer.innerHTML = `<div class="p-5 bg-white text-slate-900 text-sm leading-relaxed space-y-2">${safeDocxHtml}</div>`;
          } else {
            throw new Error('Trình xem trang Word chưa sẵn sàng.');
          }
        } catch (err) {
          if (!document.body.contains(viewer)) return;
          viewer.innerHTML = `<div class="p-6 text-xs font-semibold text-rose-300 text-center">Không thể dựng trang xem trước (${escapeHtml(
            err.message || 'Lỗi đọc file'
          )}). Em có thể bấm nút tải file gốc bên dưới.</div>`;
        }
      })();
    } else if (isText) {
      const pre = document.getElementById(`${viewerIdPrefix}-text-viewer`);
      if (!pre) return;
      (async () => {
        try {
          const resp = await fetch(fUrl);
          if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
          const text = await resp.text();
          if (document.body.contains(pre)) pre.textContent = text;
        } catch (err) {
          if (document.body.contains(pre)) {
            pre.textContent = `Không thể tải nội dung (${err.message || 'Lỗi'}).`;
          }
        }
      })();
    }
  }

  function openJourneyItemModal(rawCourse, uIdx, iIdx) {
    const course = normalizeCourseStructure(rawCourse);
    const unit = course.units[uIdx];
    const item = unit?.items?.[iIdx];
    if (!item) return;
    const isPreview = isInlineCoursePreviewMode();

    const cp = getCourseProgressForUser(course.id);
    const activeStu = getActiveStudent();
    const stuCode =
      appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent
        ? appState.currentUser?.code || 'COMAI'
        : activeStu?.code || '';
    const stats = computeCourseStats(course, cp, stuCode);
    const itemSt = stats.itemStatusMap[item.id] || { pct: 0, completed: false, score: null };

    if (item.type === 'exam' && item.examId) {
      const linkedExam = (appState.data?.exams || []).find((ex) => ex.id === item.examId);
      if (linkedExam) {
        openModal(
          item.title,
          `<div class="space-y-4">
            <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span class="meta-pill">Đề thi · ${(linkedExam.questions || []).length} câu</span>
              <span class="meta-pill">${linkedExam.durationMinutes || 40} phút</span>
              ${item.dueDate ? `<span class="meta-pill">Hạn nộp: ${escapeHtml(item.dueDate)}</span>` : ''}
              ${
                itemSt.score !== null && Number.isFinite(itemSt.score)
                  ? `<span class="meta-pill" style="color:var(--color-accent);">Điểm gần nhất: ${escapeHtml(formatScore(itemSt.score))}/10</span>`
                  : ''
              }
            </div>
            <p class="text-sm text-ink-muted leading-relaxed">${escapeHtml(
              linkedExam.description || item.rawContent || 'Nhấn Bắt đầu để vào phòng thi và tự động chấm điểm.'
            )}</p>
            <div class="flex flex-wrap items-center justify-end gap-2.5 pt-2">
              <button type="button" id="btn-journey-exam-lobby" class="btn-quiet px-4 py-2.5 min-h-[44px] rounded-full text-xs font-bold cursor-pointer">
                Xem thông tin &amp; Bảng điểm
              </button>
              <button type="button" id="btn-journey-start-exam" class="btn-cobalt px-5 py-2.5 min-h-[44px] rounded-full text-xs font-extrabold cursor-pointer">
                Làm bài ngay
              </button>
            </div>
          </div>`,
          'max-w-lg'
        );
        const startBtn = document.getElementById('btn-journey-start-exam');
        if (startBtn) {
          startBtn.onclick = () => {
            if (isPreview) {
              closeModal();
              showToast('Đang ở chế độ xem trước — không thể nộp bài thi thật.', 'info');
              return;
            }
            appState.courseExamReturnContext = { courseId: course.id, itemId: item.id };
            closeModal();
            startExam(linkedExam.id);
          };
        }
        const lobbyBtn = document.getElementById('btn-journey-exam-lobby');
        if (lobbyBtn) {
          lobbyBtn.onclick = () => {
            if (isPreview) {
              closeModal();
              showToast('Đang ở chế độ xem trước — bảng điểm chỉ hiển thị cho học sinh.', 'info');
              return;
            }
            appState.courseExamReturnContext = { courseId: course.id, itemId: item.id };
            closeModal();
            openExamLobby(linkedExam.id, 'info');
          };
        }
        return;
      }
    }

    const att = item.attachment && item.attachment.url ? item.attachment : null;
    const itemUrl = item.url || att?.url || '';
    const isDrive = Boolean(itemUrl && /^https?:\/\/(drive|docs)\.google\.com\//i.test(itemUrl));
    const isHtmlItem = Boolean(
      itemUrl &&
        !isDrive &&
        isHtmlAppMaterial({
          isHtmlApp: att?.isHtmlApp,
          fileType: att?.fileType,
          fileUrl: itemUrl,
        })
    );
    const previewMeta =
      itemUrl && !isHtmlItem
        ? buildInlineFilePreview({
            url: itemUrl,
            fileName: att?.name || '',
            fileType: att?.fileType || '',
            title: item.title,
            isDrive,
            viewerIdPrefix: 'journey-item',
          })
        : { html: '', hasPreview: false, isDocx: false, isText: false };

    const plainBody = String(item.content || '').replace(/<[^>]+>/g, '').trim();
    const showBodyBox = Boolean(plainBody) || !previewMeta.hasPreview;
    const bodyHtml = plainBody
      ? item.content
      : itemUrl
      ? isHtmlItem
        ? '<p class="text-xs text-ink-muted italic">Nhấn nút "Chạy ứng dụng tương tác" bên dưới để mở và tương tác trực tiếp.</p>'
        : '<p class="text-xs text-ink-muted italic">Nhấn vào đường dẫn bên dưới để mở tài liệu học tập.</p>'
      : '<p class="text-xs text-ink-muted italic">Cô Mai sẽ sớm bổ sung thêm chi tiết cho mục học này.</p>';

    const attachmentSectionHtml = itemUrl
      ? isHtmlItem
        ? `<div class="p-3.5 rounded-2xl border border-slate-200 flex flex-wrap items-center justify-between gap-2">
            <div class="inline-flex items-center gap-2 min-w-0 text-xs font-bold text-ink-navy">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <span class="truncate">${escapeHtml(att?.name || itemUrl)}</span>
            </div>
            <button type="button" id="btn-journey-run-html-app" class="btn-cobalt min-h-[44px] px-4 py-2 rounded-full text-xs font-extrabold inline-flex items-center justify-center shrink-0 cursor-pointer">
              Chạy ứng dụng tương tác ▶
            </button>
          </div>`
        : previewMeta.html
      : '';

    openModal(
      item.title,
      `<div class="space-y-4 min-w-0">
        <div class="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span class="meta-pill">${escapeHtml(getCourseItemTypeLabel(item.type))}</span>
          <span class="meta-pill">${escapeHtml(item.duration || '15 phút')}</span>
          <span class="meta-pill">${
            itemSt.completed ? 'Đã hoàn thành (XONG)' : itemSt.pct > 0 ? `Đang học ${Math.round(itemSt.pct)}%` : 'Mục mới'
          }</span>
        </div>
        ${
          showBodyBox
            ? `<div class="p-4 rounded-2xl border border-slate-200 bg-slate-50 text-sm text-ink-navy leading-relaxed break-words overflow-x-auto">
                ${bodyHtml}
              </div>`
            : ''
        }
        ${attachmentSectionHtml}
        ${
          isHtmlItem && !itemSt.completed && !isPreview
            ? `<div class="flex flex-wrap items-center justify-end gap-2 pt-1">
                <button type="button" id="btn-journey-mark-done" class="btn-quiet min-h-[42px] px-4 py-2 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${ICONS.check}
                  <span>Đánh dấu đã hoàn thành</span>
                </button>
              </div>`
            : ''
        }
      </div>`,
      previewMeta.hasPreview ? 'max-w-3xl' : 'max-w-2xl'
    );

    if (previewMeta.hasPreview) {
      hydrateInlineFilePreview({
        url: itemUrl,
        title: item.title,
        fileName: att?.name || '',
        isDocx: previewMeta.isDocx,
        isText: previewMeta.isText,
        viewerIdPrefix: 'journey-item',
      });
    }

    if (!isPreview && !isHtmlItem && !itemSt.completed) {
      updateCourseProgress(course.id, {
        itemId: item.id,
        pct: 100,
        completed: true,
      });
    }

    const runHtmlBtn = document.getElementById('btn-journey-run-html-app');
    if (runHtmlBtn) {
      runHtmlBtn.onclick = () => {
        openHtmlAppRunner({
          id: item.id,
          title: item.title,
          fileUrl: itemUrl,
          appKey: att?.appKey || extractHtmlAppKey({ fileUrl: itemUrl }),
          isHtmlApp: true,
        });
        if (!isPreview) {
          const latestCp = getCourseProgressForUser(course.id);
          const latestStats = computeCourseStats(course, latestCp, stuCode);
          const latestItemSt = latestStats.itemStatusMap[item.id] || { pct: 0, completed: false };
          if (!latestItemSt.completed && (latestItemSt.pct || 0) < 50) {
            updateCourseProgress(course.id, {
              itemId: item.id,
              pct: 50,
              completed: false,
            });
          }
        }
      };
    }

    const closeItemBtn = document.getElementById('btn-journey-close-item');
    if (closeItemBtn) closeItemBtn.onclick = closeModal;

    const markDoneBtn = document.getElementById('btn-journey-mark-done');
    if (markDoneBtn) {
      markDoneBtn.onclick = async () => {
        if (isPreview) {
          closeModal();
          showToast('Đang ở chế độ xem trước — không ghi nhận tiến độ học sinh.', 'info');
          return;
        }
        markDoneBtn.disabled = true;
        await updateCourseProgress(course.id, {
          itemId: item.id,
          pct: 100,
          completed: true,
        });
        closeModal();
        showToast(`Đã đánh dấu XONG: ${item.title}`, 'success');
      };
    }
  }

  function isMaterialStep2Ready() {
    if (isUploadingMaterial) return false;
    if (!String(appState.materialTitle || '').trim()) return false;
    const mode = appState.materialUploadMode;
    if (mode === 'file') {
      if (!pendingRegularFile) return false;
      const ext = getFileExtLower(pendingRegularFile.name);
      if (['.html', '.htm', '.zip'].includes(ext)) {
        return Boolean(pendingHtmlBundle && !pendingHtmlBundle.error && pendingHtmlBundle.files?.length);
      }
      return !appState.materialStepError;
    }
    if (mode === 'weblink') {
      return validateWebUrl(appState.materialWebUrl).valid;
    }
    if (mode === 'drive') {
      return validateDriveUrl(appState.materialDriveUrl).valid;
    }
    return false;
  }

  function getFileExtLower(filePath) {
    const name = String(filePath || '').split('/').pop() || '';
    const dotIdx = name.lastIndexOf('.');
    return dotIdx >= 0 ? name.slice(dotIdx).toLowerCase() : '';
  }

  function guessHtmlAppMime(relPath) {
    const ext = getFileExtLower(relPath);
    return HTML_APP_MIME_MAP[ext] || 'application/octet-stream';
  }

  function normalizeBundleRelPath(rawPath) {
    let clean = String(rawPath || '').replace(/\\/g, '/').trim();
    while (clean.startsWith('./')) clean = clean.slice(2);
    clean = clean.replace(/^\/+/, '').replace(/\/{2,}/g, '/');
    if (!clean || clean.length > 240 || /[\x00-\x1f]/.test(clean)) return '';
    const parts = clean.split('/');
    if (parts.some((seg) => !seg || seg === '.' || seg === '..')) return '';
    return parts.join('/');
  }

  function shouldIgnoreZipEntry(rawName, isDir) {
    if (isDir) return true;
    const clean = String(rawName || '').replace(/\\/g, '/').replace(/^\/+/, '');
    if (!clean) return true;
    const parts = clean.split('/').filter(Boolean);
    if (parts.length === 0) return true;
    if (parts.some((seg) => seg === '__MACOSX' || seg === '.git')) return true;
    const base = parts[parts.length - 1].toLowerCase();
    if (base === '.ds_store' || base === 'thumbs.db') return true;
    return false;
  }

  function textToUint8Array(str) {
    return new TextEncoder().encode(String(str ?? ''));
  }

  function decodeBundleTextBytes(bytes) {
    if (!bytes || bytes.length === 0) return '';
    if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
      return new TextDecoder('utf-16le').decode(bytes.subarray(2));
    }
    if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
      return new TextDecoder('utf-16be').decode(bytes.subarray(2));
    }
    return new TextDecoder('utf-8').decode(bytes).replace(/^\uFEFF/, '');
  }

  function stripRootBaseTag(html) {
    // Strip root-pointing <base href="/..."> tags that break relative asset loading inside /html-apps/<appKey>/
    return String(html || '').replace(
      /<base\b[^>]*\bhref\s*=\s*(?:"\/(?!\/)[^"]*"|'\/(?!\/)[^']*'|\/(?!\/)[^\s>]*)[^>]*>/gi,
      ''
    );
  }

  function uint8ToBase64(bytes) {
    if (!bytes || bytes.length === 0) return '';
    const chunkSize = 8192;
    const parts = [];
    for (let i = 0; i < bytes.length; i += chunkSize) {
      const sub = bytes.subarray(i, i + chunkSize);
      parts.push(String.fromCharCode.apply(null, sub));
    }
    return btoa(parts.join(''));
  }

  function computeRelativeBundlePath(fromFilePath, targetRelPath) {
    const fromParts = String(fromFilePath || '').split('/').filter(Boolean);
    fromParts.pop();
    const toParts = String(targetRelPath || '').split('/').filter(Boolean);
    let common = 0;
    while (common < fromParts.length && common < toParts.length && fromParts[common] === toParts[common]) {
      common += 1;
    }
    const ups = fromParts.length - common;
    const rest = toParts.slice(common);
    if (ups === 0) {
      return `./${rest.join('/')}`;
    }
    return `${'../'.repeat(ups)}${rest.join('/')}`;
  }

  function rewriteRootRelativeUrlsInText(text, currentFilePath, bundlePathSet, lowerPathMap, entryRootDir = '') {
    const ext = getFileExtLower(currentFilePath);
    if (ext !== '.html' && ext !== '.htm' && ext !== '.css' && ext !== '.js' && ext !== '.mjs') return text;

    const jsBaseFile = entryRootDir ? `${entryRootDir}/index.html` : 'index.html';

    const resolveBundleTarget = (rawRootUrl, relativeFromPath = currentFilePath) => {
      const val = String(rawRootUrl || '');
      if (!val.startsWith('/') || val.startsWith('//')) return null;
      const m = val.match(/^\/([^?#\s"'<>]+)([?#].*)?$/);
      if (!m) return null;
      const candidate = normalizeBundleRelPath(m[1]);
      if (!candidate) return null;
      let exact = bundlePathSet.has(candidate)
        ? candidate
        : lowerPathMap.get(candidate.toLowerCase()) || '';
      if (!exact && entryRootDir) {
        const subCandidate = `${entryRootDir}/${candidate}`;
        exact = bundlePathSet.has(subCandidate)
          ? subCandidate
          : lowerPathMap.get(subCandidate.toLowerCase()) || '';
      }
      if (!exact) return null;
      return `${computeRelativeBundlePath(relativeFromPath, exact)}${m[2] || ''}`;
    };

    let out = String(text || '').replace(/^\uFEFF/, '');

    if (ext === '.js' || ext === '.mjs') {
      return out.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g, (mFull, q, urlPath) => {
        const rewritten = resolveBundleTarget(urlPath, jsBaseFile);
        return rewritten ? `${q}${rewritten}${q}` : mFull;
      });
    }

    // CSS url(/...) and @import "/..."
    out = out.replace(/url\(\s*(["']?)(\/(?!\/)[^)"'\s]+)\1\s*\)/gi, (full, q, urlPath) => {
      const rewritten = resolveBundleTarget(urlPath);
      return rewritten ? `url(${q}${rewritten}${q})` : full;
    });
    out = out.replace(/(@import\s+)(["'])(\/(?!\/)[^"']+)\2/gi, (full, prefix, q, urlPath) => {
      const rewritten = resolveBundleTarget(urlPath);
      return rewritten ? `${prefix}${q}${rewritten}${q}` : full;
    });

    if (ext === '.html' || ext === '.htm') {
      out = stripRootBaseTag(out);
      out = out.replace(
        /(\b(?:href|src|poster|action|data|data-src|data-href|content)\s*=\s*)(["'])(\/(?!\/)[^"'<>]*)\2/gi,
        (full, prefix, q, urlPath) => {
          const rewritten = resolveBundleTarget(urlPath);
          return rewritten ? `${prefix}${q}${rewritten}${q}` : full;
        }
      );
      out = out.replace(/(\bsrcset\s*=\s*)(["'])([^"']*)\2/gi, (full, prefix, q, srcsetVal) => {
        const rewrittenParts = srcsetVal.split(',').map((part) => {
          const trimmed = part.trim();
          if (!trimmed) return part;
          const spaceIdx = trimmed.search(/\s/);
          const urlToken = spaceIdx === -1 ? trimmed : trimmed.slice(0, spaceIdx);
          const desc = spaceIdx === -1 ? '' : trimmed.slice(spaceIdx);
          const rewritten = resolveBundleTarget(urlToken);
          return rewritten ? `${rewritten}${desc}` : trimmed;
        });
        return `${prefix}${q}${rewrittenParts.join(', ')}${q}`;
      });
      // Rewrite exact root-relative bundle asset strings inside inline <script> blocks
      out = out.replace(/(<script\b[^>]*>)([\s\S]*?)(<\/script>)/gi, (full, openTag, scriptBody, closeTag) => {
        const updatedBody = scriptBody.replace(/(["'])(\/(?!\/)[^"'\n\r<>]+)\1/g, (mFull, q, urlPath) => {
          const rewritten = resolveBundleTarget(urlPath);
          return rewritten ? `${q}${rewritten}${q}` : mFull;
        });
        return `${openTag}${updatedBody}${closeTag}`;
      });
    }

    return out;
  }

  function sortHtmlEntryCandidates(paths) {
    return [...paths].sort((a, b) => {
      const al = a.toLowerCase();
      const bl = b.toLowerCase();
      const score = (p, pl) => {
        if (pl === 'index.html') return 0;
        if (pl === 'index.htm') return 1;
        const depth = p.split('/').length;
        if (depth === 1) return 2;
        const base = pl.split('/').pop();
        if (base === 'index.html' || base === 'index.htm') return 10 + depth;
        return 100 + depth;
      };
      const diff = score(a, al) - score(b, bl);
      return diff !== 0 ? diff : a.localeCompare(b);
    });
  }

  async function prepareSingleHtmlApp(file) {
    if (!file) throw new Error('Không tìm thấy file HTML.');
    if (file.size > HTML_APP_MAX_FILE_BYTES) {
      throw new Error(`File "${file.name}" vượt quá giới hạn 10 MB.`);
    }
    const buf = await file.arrayBuffer();
    const rawBytes = new Uint8Array(buf);
    if (rawBytes.length === 0) {
      throw new Error('File HTML đang trống.');
    }
    const decoded = stripRootBaseTag(decodeBundleTextBytes(rawBytes));
    const bytes = textToUint8Array(decoded);
    return {
      kind: 'html',
      fileName: file.name,
      files: [
        {
          path: 'index.html',
          contentType: 'text/html; charset=utf-8',
          bytes,
        },
      ],
      htmlEntries: ['index.html'],
      entryFile: 'index.html',
      totalBytes: bytes.length,
      strippedWrapper: '',
    };
  }

  async function unpackHtmlAppZip(file) {
    await ensureDocxLibsLoaded();
    if (!global.JSZip) {
      throw new Error('Thư viện giải nén JSZip chưa sẵn sàng. Vui lòng tải lại trang.');
    }
    let zip;
    try {
      zip = await global.JSZip.loadAsync(file);
    } catch (_) {
      throw new Error('Không thể đọc file ZIP. Hãy kiểm tra file nén hợp lệ.');
    }

    const rawEntries = [];
    zip.forEach((relPath, zipObj) => {
      if (shouldIgnoreZipEntry(relPath, zipObj.dir)) return;
      const norm = normalizeBundleRelPath(relPath);
      if (!norm) {
        rawEntries.push({ invalidPath: relPath, zipObj });
        return;
      }
      rawEntries.push({ path: norm, zipObj });
    });

    const invalidEntry = rawEntries.find((e) => e.invalidPath);
    if (invalidEntry) {
      throw new Error(`Đường dẫn không hợp lệ trong gói ZIP: "${invalidEntry.invalidPath}".`);
    }
    if (rawEntries.length === 0) {
      throw new Error('File ZIP không chứa tệp hợp lệ nào.');
    }

    let entries = rawEntries;
    const strippedWrappers = [];
    while (entries.length > 0) {
      const firstSegments = new Set(
        entries.map((e) => {
          const slashIdx = e.path.indexOf('/');
          return slashIdx > 0 ? e.path.slice(0, slashIdx) : '';
        })
      );
      if (firstSegments.size !== 1) break;
      const prefix = Array.from(firstSegments)[0];
      if (!prefix || !entries.every((e) => e.path.startsWith(`${prefix}/`))) break;
      strippedWrappers.push(prefix);
      entries = entries.map((e) => ({
        ...e,
        path: e.path.slice(prefix.length + 1),
      }));
    }
    const strippedWrapper = strippedWrappers.join('/');

    // Deduplicate normalized paths cleanly
    const dedupMap = new Map();
    for (const item of entries) {
      if (!item.path) continue;
      dedupMap.set(item.path, item);
    }
    entries = Array.from(dedupMap.values());

    if (entries.length === 0) {
      throw new Error('File ZIP không chứa tệp hợp lệ nào.');
    }
    if (entries.length > HTML_APP_MAX_FILES) {
      throw new Error(`Gói ZIP có ${entries.length} tệp, vượt quá giới hạn tối đa ${HTML_APP_MAX_FILES} tệp.`);
    }

    for (const entry of entries) {
      const ext = getFileExtLower(entry.path);
      if (HTML_APP_BLOCKED_EXTS.has(ext)) {
        throw new Error(`Loại file không được phép trong gói ứng dụng: "${entry.path}".`);
      }
    }

    const htmlPaths = entries
      .map((e) => e.path)
      .filter((p) => /\.(html?)$/i.test(p));
    if (htmlPaths.length === 0) {
      throw new Error('Gói ZIP cần có ít nhất 1 file .html hoặc .htm làm trang mở đầu.');
    }

    const htmlEntries = sortHtmlEntryCandidates(htmlPaths);
    const primaryEntry = htmlEntries[0] || 'index.html';
    const primaryEntrySlash = primaryEntry.lastIndexOf('/');
    const entryRootDir = primaryEntrySlash > 0 ? primaryEntry.slice(0, primaryEntrySlash) : '';

    let totalBytes = 0;
    const loadedFiles = [];
    for (const entry of entries) {
      const bytes = await entry.zipObj.async('uint8array');
      if (bytes.length > HTML_APP_MAX_FILE_BYTES) {
        throw new Error(`Tệp "${entry.path}" (${formatAppBundleSize(bytes.length)}) vượt quá giới hạn 10 MB/file.`);
      }
      totalBytes += bytes.length;
      if (totalBytes > HTML_APP_MAX_TOTAL_BYTES) {
        throw new Error('Tổng dung lượng giải nén của gói ZIP vượt quá giới hạn 25 MB.');
      }
      loadedFiles.push({
        path: entry.path,
        contentType: guessHtmlAppMime(entry.path),
        bytes,
      });
    }

    const bundlePathSet = new Set(loadedFiles.map((f) => f.path));
    const lowerPathMap = new Map(loadedFiles.map((f) => [f.path.toLowerCase(), f.path]));
    let finalTotalBytes = 0;
    const processedFiles = loadedFiles.map((f) => {
      const ext = getFileExtLower(f.path);
      let nextBytes = f.bytes;
      if (ext === '.html' || ext === '.htm' || ext === '.css' || ext === '.js' || ext === '.mjs') {
        try {
          const decoded = decodeBundleTextBytes(f.bytes);
          const rewritten = rewriteRootRelativeUrlsInText(
            decoded,
            f.path,
            bundlePathSet,
            lowerPathMap,
            entryRootDir
          );
          nextBytes = textToUint8Array(rewritten);
        } catch (_) {
          nextBytes = f.bytes;
        }
      }
      finalTotalBytes += nextBytes.length;
      return {
        path: f.path,
        contentType: f.contentType,
        bytes: nextBytes,
      };
    });

    return {
      kind: 'zip',
      fileName: file.name,
      files: processedFiles,
      htmlEntries,
      entryFile: primaryEntry,
      totalBytes: finalTotalBytes,
      strippedWrapper,
    };
  }

  async function uploadHtmlAppBundleInBatches(appKey, files, onProgress) {
    const encodedItems = files.map((f) => ({
      path: f.path,
      contentType: f.contentType || guessHtmlAppMime(f.path),
      base64: uint8ToBase64(f.bytes),
    }));

    const batches = [];
    let currentBatch = [];
    let currentBytes = 128;
    for (const item of encodedItems) {
      const itemSize = item.path.length + item.contentType.length + item.base64.length + 64;
      if (
        currentBatch.length >= HTML_APP_BATCH_MAX_FILES ||
        (currentBatch.length > 0 && currentBytes + itemSize > HTML_APP_BATCH_MAX_PAYLOAD)
      ) {
        batches.push(currentBatch);
        currentBatch = [];
        currentBytes = 128;
      }
      currentBatch.push(item);
      currentBytes += itemSize;
    }
    if (currentBatch.length > 0) {
      batches.push(currentBatch);
    }

    let uploadedCount = 0;
    for (let i = 0; i < batches.length; i += 1) {
      const batch = batches[i];
      if (typeof onProgress === 'function') {
        onProgress(i + 1, batches.length, uploadedCount, encodedItems.length);
      }
      const res = await fetch('/api/html-apps/upload-batch', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          appKey,
          reset: i === 0,
          files: batch,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        throw new Error(json.error || `Không thể tải gói ứng dụng lên (HTTP ${res.status}).`);
      }
      uploadedCount += batch.length;
      if (typeof onProgress === 'function') {
        onProgress(i + 1, batches.length, uploadedCount, encodedItems.length);
      }
    }
  }

  async function uploadHtmlFileOrZipAsApp(file) {
    const ext = getFileExtLower(file?.name);
    const bundle = ext === '.zip' ? await unpackHtmlAppZip(file) : await prepareSingleHtmlApp(file);
    const appKey = `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const entryFile = bundle.entryFile || 'index.html';
    const encodedEntry =
      entryFile
        .split('/')
        .filter(Boolean)
        .map((seg) => encodeURIComponent(seg))
        .join('/') || 'index.html';
    try {
      await uploadHtmlAppBundleInBatches(appKey, bundle.files);
    } catch (uploadErr) {
      deleteHtmlAppBundle({ appKey }).catch(() => {});
      throw uploadErr;
    }
    return {
      appKey,
      url: `/html-apps/${appKey}/${encodedEntry}`,
      entryFile,
      bundleFileCount: bundle.files.length,
      totalBytes: bundle.totalBytes,
      isHtmlApp: true,
    };
  }

  function extractHtmlAppKey(mat) {
    const rawKey = String(mat?.appKey || '').trim();
    if (/^[a-zA-Z0-9_-]{4,100}$/.test(rawKey)) return rawKey;
    const url = String(mat?.fileUrl || '').trim();
    const m = url.match(/^\/html-apps\/([a-zA-Z0-9_-]{4,100})(?:\/|$)/);
    return m ? m[1] : '';
  }

  async function deleteHtmlAppBundle(mat) {
    const appKey = extractHtmlAppKey(mat);
    if (!appKey) return true;
    const res = await fetch('/api/html-apps/delete', {
      method: 'POST',
      headers: authHeaders({ 'Content-Type': 'application/json' }),
      body: JSON.stringify({ appKey }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.ok) {
      throw new Error(json.error || `Không thể xóa tệp ứng dụng trên máy chủ (HTTP ${res.status}).`);
    }
    return true;
  }

  function getHtmlAppStudentStorageCode() {
    if (appState.previewingAsStudent && appState.previewStudentCode) {
      return String(appState.previewStudentCode).trim().toUpperCase();
    }
    return String(appState.currentUser?.code || 'GUEST').trim().toUpperCase();
  }

  function getHtmlAppStorageKey(matId, studentCode) {
    return `${HTML_APP_STORAGE_PREFIX}${String(matId || '')}:${String(studentCode || 'GUEST')}`;
  }

  function readHtmlAppStorage(matId, studentCode) {
    const storageKey = getHtmlAppStorageKey(matId, studentCode);
    if (isStorageConsentDeclined()) {
      return inMemoryHtmlAppStorageMap[storageKey] ? { ...inMemoryHtmlAppStorageMap[storageKey] } : {};
    }
    try {
      const raw = localStorage.getItem(storageKey);
      if (!raw) return {};
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
      const clean = {};
      Object.keys(parsed).forEach((k) => {
        if (parsed[k] !== undefined && parsed[k] !== null) {
          clean[String(k)] = String(parsed[k]);
        }
      });
      return clean;
    } catch (_) {
      return {};
    }
  }

  function writeHtmlAppStorage(matId, studentCode, dataObj) {
    if (!dataObj || typeof dataObj !== 'object' || Array.isArray(dataObj)) return;
    const clean = {};
    const keys = Object.keys(dataObj);
    let approxBytes = 2;
    for (let i = 0; i < keys.length; i += 1) {
      const k = String(keys[i]);
      const v = String(dataObj[keys[i]] ?? '');
      const entryCost = k.length + v.length + 8;
      if (approxBytes + entryCost > HTML_APP_STORAGE_CAP_BYTES) break;
      clean[k] = v;
      approxBytes += entryCost;
    }
    const storageKey = getHtmlAppStorageKey(matId, studentCode);
    inMemoryHtmlAppStorageMap[storageKey] = clean;
    if (isStorageConsentDeclined()) return;
    try {
      const serialized = JSON.stringify(clean);
      if (serialized.length <= HTML_APP_STORAGE_CAP_BYTES) {
        localStorage.setItem(storageKey, serialized);
      }
    } catch (_) {}
  }

  function clearHtmlAppStorageForMaterial(matId) {
    if (!matId) return;
    const keyPrefix = `${HTML_APP_STORAGE_PREFIX}${String(matId)}:`;
    try {
      const toRemove = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i);
        if (k && k.startsWith(keyPrefix)) toRemove.push(k);
      }
      toRemove.forEach((k) => localStorage.removeItem(k));
    } catch (_) {}
  }

  function renderHtmlBundlePreviewHtml(bundle) {
    if (!bundle) return '';
    if (bundle.error) {
      return `
        <div class="mat-html-bundle-card is-error text-xs font-semibold leading-relaxed">
          ⚠ ${escapeHtml(bundle.error)}
        </div>
      `;
    }
    const count = (bundle.files || []).length;
    const entries = bundle.htmlEntries || ['index.html'];
    const entrySelectorHtml =
      entries.length > 1
        ? `
          <div class="mt-2 pt-2 border-t border-slate-200/70">
            <label for="mat-html-entry-select" class="block text-xs font-bold text-ink-navy mb-1">Trang mở đầu (Entry HTML)</label>
            <select id="mat-html-entry-select" class="w-full px-3 py-1.5 min-h-[36px] rounded-lg border border-slate-200 text-xs font-semibold bg-white">
              ${entries
                .map(
                  (p) =>
                    `<option value="${escapeHtml(p)}" ${p === bundle.entryFile ? 'selected' : ''}>${escapeHtml(p)}</option>`
                )
                .join('')}
            </select>
          </div>
        `
        : `
          <div class="text-xs text-ink-muted mt-1.5 flex items-center gap-1.5 flex-wrap">
            <span>Trang mở đầu:</span>
            <code class="px-1.5 py-0.5 rounded bg-white/80 border border-slate-200 font-mono text-xs font-bold text-ink-navy">${escapeHtml(
              bundle.entryFile || 'index.html'
            )}</code>
          </div>
        `;
    return `
      <div class="mat-html-bundle-card space-y-1">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <span class="html-app-badge px-2 py-0.5 rounded text-xs font-extrabold">Sẵn sàng đóng gói HTML</span>
          <span class="text-xs font-bold text-ink-navy tabular-nums">${count} file · ${escapeHtml(
      formatAppBundleSize(bundle.totalBytes)
    )}</span>
        </div>
        ${
          bundle.strippedWrapper
            ? `<div class="text-xs text-ink-muted">Đã tự động gỡ thư mục bọc ngoài <code>${escapeHtml(
                bundle.strippedWrapper
              )}/</code></div>`
            : ''
        }
        ${entrySelectorHtml}
      </div>
    `;
  }

  async function logoutUser() {
    const token = appState.sessionToken;
    resetAuthState();
    if (token) {
      try {
        await fetch('/api/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch (_) {}
    }
    render();
    showToast('Đã đăng xuất khỏi lớp học.', 'info');
  }

  // --- Student Stats, XP, Rank & Leaderboard ---
  function computeStudentXp(subs) {
    return (subs || []).reduce((acc, item) => acc + 100 + Math.round(Number(item.score || 0) * 10), 0);
  }

  function getRankTier(xp) {
    if (xp >= 1500) return 'Thủ khoa';
    if (xp >= 700) return 'Á quân';
    if (xp >= 250) return 'Chiến binh';
    return 'Tân binh';
  }

  function getActiveStudent() {
    const students = appState.data?.students || [];
    if (appState.currentUser?.role === 'student') {
      const found = students.find(
        (s) => String(s.code || '').toUpperCase() === String(appState.currentUser.code || '').toUpperCase()
      );
      return (
        found || {
          code: appState.currentUser.code,
          name: appState.currentUser.name,
          className: appState.currentUser.className || '',
          enrolledCourses: appState.data?.courses?.length || 0,
        }
      );
    }
    return students[0] || {
      code: appState.currentUser?.code || '',
      name: appState.currentUser?.name || 'Học sinh',
      className: appState.currentUser?.className || '',
      enrolledCourses: appState.data?.courses?.length || 0,
    };
  }

  function getStudentStats(studentCode) {
    const students = appState.data?.students || [];
    const stu =
      students.find((s) => String(s.code || '').toUpperCase() === String(studentCode || '').toUpperCase()) ||
      getActiveStudent();
    const subs = (appState.data?.submissions || []).filter(
      (s) => String(s.studentCode || '').toUpperCase() === String(stu.code || '').toUpperCase()
    );
    const examCount = subs.length;
    const gradedSubs = subs.filter(
      (item) => !item.scoreHidden && item.score !== null && item.score !== undefined && Number.isFinite(Number(item.score))
    );
    const avgNum =
      gradedSubs.length > 0
        ? gradedSubs.reduce((acc, item) => acc + Number(item.score || 0), 0) / gradedSubs.length
        : 0;
    const avg = gradedSubs.length > 0 ? avgNum.toFixed(1).replace('.', ',') : examCount > 0 ? '—' : '0,0';
    const xp = computeStudentXp(gradedSubs);
    const totalCorrect = gradedSubs.reduce((acc, item) => acc + Number(item.correctCount || 0), 0);
    return {
      student: stu,
      courseCount: stu.enrolledCourses || (appState.data?.courses?.length || 0),
      examCount,
      avgNum,
      avgDisplay: avg,
      xp,
      rankTier: getRankTier(xp),
      totalCorrect,
      submissions: subs,
    };
  }

  function getLeaderboardEntries(activeCode) {
    const serverBoard = appState.data?.classLeaderboard;
    if (Array.isArray(serverBoard) && serverBoard.length > 0 && !appState.previewingAsStudent) {
      return serverBoard.map((item, idx) => ({
        rank: item.rank || idx + 1,
        code: item.code,
        displayName: item.displayName || item.name || item.code,
        className: item.className || '',
        examCount: Number(item.examCount || 0),
        avgScore: Number(item.avgScore || 0),
        xp: Number(item.xp || 0),
        isCurrent:
          Boolean(item.isCurrentUser) ||
          String(item.code || '').toUpperCase() === String(activeCode || '').toUpperCase(),
      }));
    }

    const students = appState.data?.students || [];
    const submissions = appState.data?.submissions || [];
    const computed = students.map((stu) => {
      const subs = submissions.filter(
        (s) => String(s.studentCode || '').toUpperCase() === String(stu.code || '').toUpperCase()
      );
      const count = subs.length;
      const avgScore = count > 0 ? subs.reduce((acc, s) => acc + Number(s.score || 0), 0) / count : 0;
      const xp = computeStudentXp(subs);
      return {
        code: stu.code,
        displayName: stu.name || stu.code,
        className: stu.className || '',
        examCount: count,
        avgScore: Number(avgScore.toFixed(1)),
        xp,
      };
    });

    computed.sort((a, b) => b.xp - a.xp || b.avgScore - a.avgScore || String(a.code).localeCompare(String(b.code)));
    const ranked = computed.map((item, idx) => ({
      ...item,
      rank: idx + 1,
      isCurrent: String(item.code || '').toUpperCase() === String(activeCode || '').toUpperCase(),
    }));
    const top8 = ranked.slice(0, 8);
    const activeInTop = top8.some((r) => r.isCurrent);
    if (!activeInTop) {
      const me = ranked.find((r) => r.isCurrent);
      if (me) top8.push(me);
    }
    return top8;
  }

  // --- Class & Code Helpers ---
  function getManagedClasses() {
    const base = Array.isArray(appState.data?.classInfo?.classes) ? appState.data.classInfo.classes : [];
    const topLevel = Array.isArray(appState.data?.classes) ? appState.data.classes : [];
    const fromStudents = (appState.data?.students || []).map((s) => String(s.className || '').trim()).filter(Boolean);
    const seen = new Set();
    const list = [];
    for (const raw of [...base, ...topLevel, ...fromStudents]) {
      const name = String(raw || '').trim();
      const key = name.toUpperCase();
      if (name && !seen.has(key)) {
        seen.add(key);
        list.push(name);
      }
    }
    return list;
  }

  function getGroupedClassBucketsForUi() {
    if (
      global.MS_MAI_ACCOUNTS_STUDIO &&
      typeof global.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets === 'function'
    ) {
      return global.MS_MAI_ACCOUNTS_STUDIO.buildGroupedClassBuckets(appState.data || {});
    }
    const managed = getManagedClasses();
    const managedMap = new Map();
    managed.forEach((cls) => managedMap.set(cls.toUpperCase(), cls));
    const rawGroups = Array.isArray(appState.data?.classInfo?.classGroups)
      ? appState.data.classInfo.classGroups
      : [];
    const seenGroupNames = new Set();
    const assignedUpper = new Set();
    const groups = [];
    rawGroups.forEach((g, idx) => {
      if (!g || typeof g !== 'object') return;
      const name = String(g.name || '').trim();
      if (!name || seenGroupNames.has(name.toUpperCase())) return;
      seenGroupNames.add(name.toUpperCase());
      const resolved = [];
      (Array.isArray(g.classes) ? g.classes : []).forEach((c) => {
        const key = String(c || '').trim().toUpperCase();
        const canonical = managedMap.get(key);
        if (canonical && !assignedUpper.has(key)) {
          assignedUpper.add(key);
          resolved.push(canonical);
        }
      });
      groups.push({ id: String(g.id || `grp_${idx + 1}`).trim() || `grp_${idx + 1}`, name, classes: resolved });
    });
    const ungrouped = managed.filter((cls) => !assignedUpper.has(cls.toUpperCase()));
    return { groups, ungrouped };
  }

  function getDefaultClassName() {
    const classes = getManagedClasses();
    return classes[0] || '';
  }

  function formatTargetClassLabel(targetClass) {
    const raw = String(targetClass || '').trim();
    if (!raw || raw.toUpperCase() === 'ALL' || raw.toLowerCase() === 'tất cả lớp') {
      return 'Tất cả lớp';
    }
    if (/^lớp\s+/i.test(raw)) return raw;
    return `Lớp ${raw}`;
  }

  function getSelectedTeacherClass() {
    const classes = getManagedClasses();
    if (appState.teacherSelectedClass === 'ALL') return 'ALL';
    if (appState.teacherSelectedClass && classes.includes(appState.teacherSelectedClass)) {
      return appState.teacherSelectedClass;
    }
    return classes[0] || 'ALL';
  }

  function suggestNextStudentCode(className) {
    const cleanCls = String(className || '').replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
    const prefix = cleanCls ? `HS${cleanCls}-` : 'HS-';
    let maxNum = 0;
    for (const stu of appState.data?.students || []) {
      const code = String(stu.code || '').toUpperCase();
      if (code.startsWith(prefix)) {
        const num = parseInt(code.slice(prefix.length), 10);
        if (!Number.isNaN(num) && num > maxNum) maxNum = num;
      }
    }
    return `${prefix}${String(maxNum + 1).padStart(3, '0')}`;
  }

  function getStudentInitials(name) {
    const parts = String(name || 'HS').trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return String(parts[0] || 'H').slice(0, 2).toUpperCase();
  }

  // --- Exam Policy, VN Date, Target & Reminder Helpers ---
  const EXAM_REMINDER_READ_PREFIX = 'ms_mai_exam_reminders_read_v1:';

  function getReadExamReminderIds() {
    const code = String(appState.currentUser?.code || 'GUEST').trim().toUpperCase();
    if (isStorageConsentDeclined()) {
      return inMemoryReminderReadMap[code] ? new Set(inMemoryReminderReadMap[code]) : new Set();
    }
    try {
      const raw = localStorage.getItem(`${EXAM_REMINDER_READ_PREFIX}${code}`);
      if (!raw) return new Set();
      const arr = JSON.parse(raw);
      return Array.isArray(arr) ? new Set(arr.map((x) => String(x))) : new Set();
    } catch (_) {
      return new Set();
    }
  }

  function markExamReminderRead(reminderId) {
    if (!reminderId) return;
    const code = String(appState.currentUser?.code || 'GUEST').trim().toUpperCase();
    const set = getReadExamReminderIds();
    set.add(String(reminderId));
    const arr = Array.from(set).slice(-200);
    inMemoryReminderReadMap[code] = arr;
    if (isStorageConsentDeclined()) return;
    try {
      localStorage.setItem(`${EXAM_REMINDER_READ_PREFIX}${code}`, JSON.stringify(arr));
    } catch (_) {}
  }

  function parseExamDateTimeVNMs(raw, edge = 'start') {
    const clean = String(raw || '').trim();
    if (!clean) return null;
    const isoNaive = clean.match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{1,2}):(\d{2})(?::(\d{2}))?$/);
    if (isoNaive) {
      const y = Number(isoNaive[1]);
      const mo = Number(isoNaive[2]) - 1;
      const d = Number(isoNaive[3]);
      const hh = Number(isoNaive[4]);
      const mi = Number(isoNaive[5]);
      const ss = isoNaive[6] !== undefined ? Number(isoNaive[6]) : edge === 'end' ? 59 : 0;
      const utcMs = Date.UTC(y, mo, d, hh, mi, ss) - 7 * 3600 * 1000;
      return Number.isFinite(utcMs) ? utcMs : null;
    }
    const isoDate = clean.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (isoDate) {
      const y = Number(isoDate[1]);
      const mo = Number(isoDate[2]) - 1;
      const d = Number(isoDate[3]);
      const hh = edge === 'end' ? 23 : 0;
      const mi = edge === 'end' ? 59 : 0;
      const ss = edge === 'end' ? 59 : 0;
      const utcMs = Date.UTC(y, mo, d, hh, mi, ss) - 7 * 3600 * 1000;
      return Number.isFinite(utcMs) ? utcMs : null;
    }
    const vn = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[^\d]+(\d{1,2}):(\d{2}))?/);
    if (vn) {
      const d = Number(vn[1]);
      const mo = Number(vn[2]) - 1;
      const y = Number(vn[3]);
      const hh = vn[4] !== undefined ? Number(vn[4]) : edge === 'end' ? 23 : 0;
      const mi = vn[5] !== undefined ? Number(vn[5]) : edge === 'end' ? 59 : 0;
      const ss = edge === 'end' ? 59 : 0;
      const utcMs = Date.UTC(y, mo, d, hh, mi, ss) - 7 * 3600 * 1000;
      return Number.isFinite(utcMs) ? utcMs : null;
    }
    const parsed = Date.parse(clean);
    return Number.isFinite(parsed) ? parsed : null;
  }

  function formatShortVnDateTimeDisplay(tsOrStr) {
    if (tsOrStr === null || tsOrStr === undefined || tsOrStr === '') return '';
    if (typeof tsOrStr === 'number' || tsOrStr instanceof Date) {
      const ms = tsOrStr instanceof Date ? tsOrStr.getTime() : tsOrStr;
      if (!Number.isFinite(ms)) return '';
      const vn = new Date(ms + 7 * 3600 * 1000);
      const dd = String(vn.getUTCDate()).padStart(2, '0');
      const mo = String(vn.getUTCMonth() + 1).padStart(2, '0');
      const yyyy = vn.getUTCFullYear();
      const hh = String(vn.getUTCHours()).padStart(2, '0');
      const mi = String(vn.getUTCMinutes()).padStart(2, '0');
      return `${dd}/${mo}/${yyyy} ${hh}:${mi}`;
    }
    const clean = String(tsOrStr).trim();
    if (!clean) return '';
    if (/^\d{10,13}$/.test(clean)) {
      const num = Number(clean);
      return formatShortVnDateTimeDisplay(clean.length === 10 ? num * 1000 : num);
    }
    if (/(?:Z|[+-]\d{2}:?\d{2})$/i.test(clean)) {
      const parsed = Date.parse(clean);
      if (Number.isFinite(parsed)) {
        return formatShortVnDateTimeDisplay(parsed);
      }
    }
    const m = clean.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T ](\d{1,2}):(\d{2})(?::\d{2})?)?$/);
    if (m) {
      const dd = String(m[3]).padStart(2, '0');
      const mo = String(m[2]).padStart(2, '0');
      const timePart =
        m[4] !== undefined && m[5] !== undefined
          ? ` ${String(m[4]).padStart(2, '0')}:${m[5]}`
          : '';
      return `${dd}/${mo}/${m[1]}${timePart}`;
    }
    const vnM = clean.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:[T ](\d{1,2}):(\d{2})(?::\d{2})?)?$/);
    if (vnM) {
      const dd = String(vnM[1]).padStart(2, '0');
      const mo = String(vnM[2]).padStart(2, '0');
      const timePart =
        vnM[4] !== undefined && vnM[5] !== undefined
          ? ` ${String(vnM[4]).padStart(2, '0')}:${vnM[5]}`
          : '';
      return `${dd}/${mo}/${vnM[3]}${timePart}`;
    }
    return clean;
  }

  function formatExamTargetLabel(exam) {
    if (!exam) return 'Tất cả lớp';
    const mode = String(exam.accessMode || '').trim().toLowerCase();
    if (mode === 'students') {
      const codes = Array.isArray(exam.allowedStudentCodes) ? exam.allowedStudentCodes.filter(Boolean) : [];
      return codes.length > 0 ? `${codes.length} học sinh chỉ định` : 'Học sinh chỉ định';
    }
    if (Array.isArray(exam.targetClasses) && exam.targetClasses.length > 0) {
      const clean = exam.targetClasses.map((c) => String(c || '').trim().replace(/^lớp\s+/i, '')).filter(Boolean);
      if (clean.length > 0) return `Lớp ${clean.join(', ')}`;
    }
    return formatTargetClassLabel(exam.targetClass);
  }

  function formatExamScheduleRange(exam) {
    const openStr = formatShortVnDateTimeDisplay(exam?.openAt);
    const closeStr = formatShortVnDateTimeDisplay(exam?.closeAt);
    if (openStr && closeStr) return `${openStr} – ${closeStr}`;
    if (openStr) return `Mở từ ${openStr}`;
    if (closeStr) return `Hạn ${closeStr}`;
    return 'Không thời hạn';
  }

  function isExamClosedNow(exam, nowMs = Date.now()) {
    const status = String(exam?.status || 'published').trim().toLowerCase() || 'published';
    if (status === 'closed' || exam?.isClosed === true) return true;
    const closeMs = parseExamDateTimeVNMs(exam?.closeAt, 'end');
    return closeMs !== null && nowMs > closeMs;
  }

  function canRevealExamScoreNow(exam, nowMs = Date.now()) {
    const mode = String(exam?.revealScoreMode || 'immediate').trim().toLowerCase();
    if (mode === 'never') return false;
    if (mode === 'after_close') return isExamClosedNow(exam, nowMs);
    return true;
  }

  function canRevealExamAnswersNow(exam, nowMs = Date.now()) {
    if (!canRevealExamScoreNow(exam, nowMs)) return false;
    const mode = String(exam?.revealAnswersMode || '').trim().toLowerCase();
    if (mode === 'never') return false;
    if (mode === 'after_close') return isExamClosedNow(exam, nowMs);
    if (mode === 'immediate') return true;
    return Boolean(exam?.revealAnswers);
  }

  function sortExamsByDeadline(exams = [], studentSubmissions = []) {
    const doneIds = new Set(
      (Array.isArray(studentSubmissions) ? studentSubmissions : [])
        .map((s) => String(s?.examId || '').trim())
        .filter(Boolean)
    );
    const nowMs = Date.now();
    return exams
      .map((ex, origIdx) => {
        const exId = String(ex?.id || '').trim();
        const entryInfo = getExamEntryStatus(ex, studentSubmissions);
        const hasAttempted = Boolean(exId && doneIds.has(exId));
        const openMs = parseExamDateTimeVNMs(ex?.openAt, 'start');
        const closeMs = parseExamDateTimeVNMs(ex?.closeAt, 'end');
        let tier = 0; // 0: Cần làm, 1: Chưa mở, 2: Đã làm, 3: Đã đóng
        if (entryInfo.notOpenedYet && !entryInfo.isClosed) {
          tier = 1;
        } else if (!entryInfo.isClosed && !hasAttempted) {
          tier = 0;
        } else if (hasAttempted) {
          tier = 2;
        } else {
          tier = 3;
        }
        return { ex, origIdx, tier, openMs, closeMs, nowMs };
      })
      .sort((a, b) => {
        if (a.tier !== b.tier) return a.tier - b.tier;
        if (a.tier === 0) {
          const ca = a.closeMs !== null ? a.closeMs : Number.MAX_SAFE_INTEGER;
          const cb = b.closeMs !== null ? b.closeMs : Number.MAX_SAFE_INTEGER;
          if (ca !== cb) return ca - cb;
        } else if (a.tier === 1) {
          const oa = a.openMs !== null ? a.openMs : Number.MAX_SAFE_INTEGER;
          const ob = b.openMs !== null ? b.openMs : Number.MAX_SAFE_INTEGER;
          if (oa !== ob) return oa - ob;
        }
        return a.origIdx - b.origIdx;
      })
      .map((item) => item.ex);
  }

  function isWideExamLayout() {
    return typeof global.innerWidth === 'number' && global.innerWidth >= 1200;
  }

  const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];

  function formatExamReviewChoiceText(val, qObj) {
    const clean = String(val ?? '').trim();
    if (!clean) return '';
    const qType = String(qObj?.type || 'mcq').trim().toLowerCase();
    if ((qType === 'mcq' || qType === 'tf') && Array.isArray(qObj?.options)) {
      const upper = clean.toUpperCase();
      const optIdx = OPTION_LETTERS.indexOf(upper);
      if (optIdx >= 0 && optIdx < qObj.options.length) {
        const rawOpt = String(qObj.options[optIdx] ?? '').trim();
        const optText = rawOpt.replace(/^[A-F][.)]\s*/i, '').trim();
        if (optText) {
          return `${upper}. ${optText}`;
        }
      }
    }
    return clean;
  }

  function getExamEntryStatus(exam, studentSubmissions = []) {
    const nowMs = Date.now();
    const status = String(exam?.status || 'published').trim().toLowerCase() || 'published';
    const openMs = parseExamDateTimeVNMs(exam?.openAt, 'start');
    const closeMs = parseExamDateTimeVNMs(exam?.closeAt, 'end');
    const notOpenedYet = openMs !== null && nowMs < openMs;
    const pastCloseAt = closeMs !== null && nowMs > closeMs;
    const isDraft = status === 'draft';
    const isClosed = status === 'closed' || exam?.isClosed === true || pastCloseAt;
    const hasPassword = Boolean(exam?.hasPassword || String(exam?.password || '').trim());
    const maxAttempts = Math.max(0, Number.parseInt(String(exam?.maxAttempts ?? 0), 10) || 0);
    const usedAttempts = Array.isArray(studentSubmissions)
      ? studentSubmissions.filter((s) => s && s.examId === exam?.id).length
      : 0;
    const outOfAttempts = maxAttempts > 0 && usedAttempts >= maxAttempts;
    const isTeacherPreview = Boolean(appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent);
    const canEnter = isTeacherPreview || (!isDraft && !isClosed && !notOpenedYet && !outOfAttempts);

    let blockReason = '';
    if (isDraft) {
      blockReason = 'Đề thi đang ở trạng thái bản nháp, chưa mở cho học sinh.';
    } else if (notOpenedYet) {
      blockReason = `Đề thi chưa đến giờ mở (mở từ ${formatShortVnDateTimeDisplay(exam?.openAt)}).`;
    } else if (isClosed) {
      blockReason = 'Đề thi đã đóng hoặc đã hết thời gian mở.';
    } else if (outOfAttempts) {
      blockReason = `Em đã dùng hết số lượt làm bài cho phép (${usedAttempts}/${maxAttempts} lượt).`;
    }

    return {
      status,
      isDraft,
      notOpenedYet,
      isClosed,
      hasPassword,
      maxAttempts,
      usedAttempts,
      outOfAttempts,
      isTeacherPreview,
      canEnter,
      blockReason,
    };
  }

  function getTfGroupAnswerProgress(q, ansVal) {
    const stmts = Array.isArray(q?.statements) ? q.statements : [];
    const total = stmts.length;
    if (!ansVal || typeof ansVal !== 'object' || total === 0) {
      return { answered: 0, total, complete: false, partial: false };
    }
    let answered = 0;
    stmts.forEach((st, idx) => {
      const k = String(st?.key || String.fromCharCode(97 + idx)).toLowerCase();
      const v = String(ansVal[k] ?? ansVal[k.toUpperCase()] ?? '').trim().toUpperCase();
      if (v === 'TRUE' || v === 'FALSE') answered += 1;
    });
    return {
      answered,
      total,
      complete: total > 0 && answered === total,
      partial: answered > 0 && answered < total,
    };
  }

  function isExamQuestionAnsweredInState(q, ansVal) {
    if (String(q?.type || 'mcq').toLowerCase() === 'tf_group') {
      return getTfGroupAnswerProgress(q, ansVal).complete;
    }
    return String(ansVal ?? '').trim() !== '';
  }

  function getTfGroupDisplayLabels(q) {
    const stmts = Array.isArray(q?.statements) ? q.statements : [];
    const combined = [q?.question || '', ...stmts.map((s) => s?.text || '')].join(' ');
    const hasViChars = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(combined);
    if (!hasViChars && /[a-z]{3,}/i.test(combined)) {
      return { trueLabel: 'True', falseLabel: 'False' };
    }
    return { trueLabel: 'Đúng', falseLabel: 'Sai' };
  }

  function formatTfGroupChoiceLabel(val, trueLabel = 'Đúng', falseLabel = 'Sai') {
    const up = String(val || '').trim().toUpperCase();
    if (up === 'TRUE' || up === 'ĐÚNG' || up === 'T' || up === 'Đ') return trueLabel;
    if (up === 'FALSE' || up === 'SAI' || up === 'F' || up === 'S') return falseLabel;
    return 'Chưa chọn';
  }

  function getAnsweredQuestionCount(state) {
    const ans = state?.answers || {};
    const exam = (appState.data?.exams || []).find((e) => e.id === state?.examId);
    const questions = Array.isArray(exam?.questions) ? exam.questions : null;
    if (questions) {
      return questions.reduce((acc, q, idx) => acc + (isExamQuestionAnsweredInState(q, ans[idx]) ? 1 : 0), 0);
    }
    return Object.keys(ans).filter((k) => {
      const v = ans[k];
      if (v && typeof v === 'object') return Object.keys(v).length > 0;
      return String(v ?? '').trim() !== '';
    }).length;
  }

  // --- Navigation & Screen Switching ---
  function switchStudentTab(tab) {
    if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
      appState.screen = 'teacher';
      appState.examLobbyId = null;
      appState.examLobbyView = 'info';
      persistSession();
      render();
      scrollTopInstant();
      return;
    }
    pendingExplicitTabLoader = true;
    appState.screen = 'student';
    appState.studentTab = tab;
    appState.examLobbyId = null;
    appState.examLobbyView = 'info';
    appState.courseJourneyCourseId = null;
    appState.courseJourneyPreviewMode = false;
    persistSession();
    render();
    scrollTopInstant();
  }

  function openExamLobby(examId, initialView = 'info') {
    const exam = (appState.data?.exams || []).find((e) => e.id === examId);
    if (!exam) return;
    const safeView = exam.showLeaderboard === false && initialView === 'leaderboard' ? 'info' : initialView;
    appState.screen = 'student';
    appState.studentTab = 'exams';
    appState.examLobbyId = examId;
    appState.examLobbyView = safeView;
    persistSession();
    render();
    scrollTopInstant();
  }

  function navigateToGradesExam(examId) {
    pendingExplicitTabLoader = true;
    appState.screen = 'teacher';
    appState.teacherTab = 'grades';
    appState.teacherGradeExamFilter = examId || 'all';
    appState.teacherGradeClassFilter = 'all';
    appState.teacherGradeSearch = '';
    appState.teacherGradeLimit = GRADE_PAGE_SIZE;
    persistSession();
    render();
    scrollTopInstant();
  }

  // --- Shared Brand Lockup, Seal Badge & Footer ---
  function renderBrandLockup(opts = {}) {
    const compactExam = Boolean(opts && opts.compactExam);
    return `
      <button type="button" id="brand-home-btn" class="brand-lockup-btn ${
        compactExam ? 'hidden sm:flex' : 'flex'
      } items-center gap-2 sm:gap-2.5 text-left cursor-pointer group min-w-0 shrink" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="brand-logo-img ${
          compactExam ? 'hidden sm:block ' : ''
        }group-hover:scale-105 shrink-0" />
        <span class="hidden sm:block leading-tight truncate">
          <span class="block text-sm font-extrabold text-ink-navy font-display tracking-tight truncate">Ms. Mai Huynh English</span>
          <span class="block text-xs font-bold text-ink-muted truncate">Lớp học Cô Mai Huỳnh</span>
        </span>
      </button>
    `;
  }

  function renderStampBadge() {
    return `
      <div class="hero-stamp-badge" aria-hidden="true">
        <svg viewBox="0 0 120 120" class="w-full h-full">
          <defs>
            <path id="stamp-circle-path" d="M 60, 60 m -42, 0 a 42,42 0 1,1 84,0 a 42,42 0 1,1 -84,0" />
          </defs>
          <circle cx="60" cy="60" r="54" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="2" />
          <text fill="var(--color-accent)" font-size="10.2" font-weight="800" letter-spacing="2.4">
            <textPath href="#stamp-circle-path" startOffset="0%">CÔ MAI ENGLISH • THPT 10-11-12 • </textPath>
          </text>
          <circle cx="60" cy="60" r="18" fill="var(--color-primary)" />
          <path d="M54 60l4 4 8-8" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </div>
    `;
  }

  function renderFooter() {
    return `
      <footer class="legal-site-footer" aria-label="Thông tin cuối trang">
        <div class="legal-site-footer-inner">
          <span class="legal-site-footer-copy">© 2026 Lớp Tiếng Anh Cô Mai Huỳnh</span>
          <span class="legal-site-footer-sep hidden sm:inline" aria-hidden="true">·</span>
          <div class="legal-site-footer-links">
            <button type="button" data-legal-doc="privacy" class="legal-footer-link cursor-pointer">Chính sách bảo mật</button>
            <span aria-hidden="true">·</span>
            <button type="button" data-legal-doc="terms" class="legal-footer-link cursor-pointer">Điều khoản sử dụng</button>
          </div>
        </div>
      </footer>
    `;
  }

  // --- MapStudy Live Countdown Helpers ---
  function getCountdownTargets() {
    const now = new Date();
    const year = now.getFullYear();

    let thptDate = new Date(`${year}-06-26T07:30:00+07:00`);
    if (thptDate.getTime() <= now.getTime()) {
      thptDate = new Date(`${year + 1}-06-26T07:30:00+07:00`);
    }

    // Midterm milestone: next month 15th at 08:00 GMT+7 (always >= 10 days ahead)
    let midMonth = now.getMonth();
    let midYear = year;
    let midtermDate = new Date(midYear, midMonth, 15, 8, 0, 0);
    if (midtermDate.getTime() - now.getTime() < 7 * 86400000) {
      midMonth += 1;
      if (midMonth > 11) {
        midMonth = 0;
        midYear += 1;
      }
      midtermDate = new Date(midYear, midMonth, 15, 8, 0, 0);
    }

    // Weekly practice goal: upcoming Sunday 23:59:59
    const sunday = new Date(now);
    const dayOffset = (7 - sunday.getDay()) % 7 || 7;
    sunday.setDate(sunday.getDate() + dayOffset);
    sunday.setHours(23, 59, 59, 0);

    return [
      {
        id: 'thpt',
        variant: 'amber',
        badge: 'Mục tiêu trọng tâm',
        title: `Kỳ thi THPT Quốc gia ${thptDate.getFullYear()}`,
        targetMs: thptDate.getTime(),
      },
      {
        id: 'midterm',
        variant: 'coral',
        badge: 'Lịch lớp Cô Mai',
        title: 'Kiểm tra Giữa kỳ Tiếng Anh',
        targetMs: midtermDate.getTime(),
      },
      {
        id: 'weekly',
        variant: 'cobalt',
        badge: 'Chặng tuần này',
        title: 'Mục tiêu Luyện đề Tuần',
        targetMs: sunday.getTime(),
      },
    ];
  }

  function splitRemainingParts(targetMs) {
    const diffSec = Math.max(0, Math.floor((targetMs - Date.now()) / 1000));
    const days = Math.floor(diffSec / 86400);
    const hours = Math.floor((diffSec % 86400) / 3600);
    const mins = Math.floor((diffSec % 3600) / 60);
    const secs = diffSec % 60;
    return {
      days: String(days).padStart(2, '0'),
      hours: String(hours).padStart(2, '0'),
      mins: String(mins).padStart(2, '0'),
      secs: String(secs).padStart(2, '0'),
    };
  }

  function startHomeCountdownTimer() {
    clearCountdownTimer();
    if (appState.screen !== 'student' || appState.studentTab !== 'home') return;
    if (!document.querySelector('[data-cd-id]')) return;
    const targets = getCountdownTargets();

    const updateDom = () => {
      for (const item of targets) {
        const card = document.querySelector(`[data-cd-id="${item.id}"]`);
        if (!card) continue;
        const p = splitRemainingParts(item.targetMs);
        const dEl = card.querySelector('[data-cd-unit="days"]');
        const hEl = card.querySelector('[data-cd-unit="hours"]');
        const mEl = card.querySelector('[data-cd-unit="mins"]');
        const sEl = card.querySelector('[data-cd-unit="secs"]');
        if (dEl) dEl.textContent = p.days;
        if (hEl) hEl.textContent = p.hours;
        if (mEl) mEl.textContent = p.mins;
        if (sEl) sEl.textContent = p.secs;
      }
    };

    appState.countdownTimerId = setInterval(updateDom, 1000);
  }

  function renderOutsideThemePickerHtml(activeThemeId) {
    const items = [
      { id: 'cobalt', label: 'Xanh Đại Dương', dot: '#155E94' },
      { id: 'emerald', label: 'Ngọc Lục Bảo', dot: '#15803D' },
      { id: 'crimson', label: 'Hồng Ngọc', dot: '#B41625' },
    ];
    return `
      <div class="outside-theme-picker" role="group" aria-label="Chọn gam màu">
        ${items
          .map((item) => {
            const isActive = item.id === activeThemeId;
            return `
              <button
                type="button"
                data-outside-theme="${item.id}"
                class="outside-theme-btn ${isActive ? 'is-active' : ''}"
                aria-pressed="${isActive ? 'true' : 'false'}"
                title="Chọn gam màu ${escapeHtml(item.label)}"
              >
                <span class="outside-theme-dot" style="background:${item.dot};" aria-hidden="true"></span>
                <span class="outside-theme-label">${escapeHtml(item.label)}</span>
              </button>
            `;
          })
          .join('')}
      </div>
    `;
  }

  // --- Screen 1: Welcome ---
  function renderWelcomeScreen() {
    const bgCls = getHeroBgClass();
    return `
      <header class="welcome-floating-header">
        <div class="welcome-floating-pill">
          ${renderBrandLockup()}
          <span class="welcome-nav-divider" aria-hidden="true"></span>
          <div class="welcome-nav-actions">
            <a href="/" class="welcome-nav-settings-btn welcome-nav-home-btn" title="Về trang chủ Ms. Mai Huynh English" aria-label="Về trang chủ">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" class="w-4 h-4 shrink-0" aria-hidden="true"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.8V20a1 1 0 0 0 1 1h4.5v-6h3v6H18a1 1 0 0 0 1-1V9.8"/></svg>
              <span>Trang chủ</span>
            </a>
            <button type="button" data-open-settings="menu" class="welcome-nav-settings-btn cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">
              ${ICONS.settings}
              <span>Cài đặt</span>
            </button>
            <button type="button" id="btn-top-login" class="welcome-nav-login-btn inline-flex items-center justify-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer">
              ${ICONS.login}
              <span>Đăng nhập</span>
            </button>
          </div>
        </div>
      </header>

      <section class="hero-backdrop welcome-stage ${bgCls}" aria-labelledby="welcome-heading">
        <div class="welcome-stage-inner max-w-6xl mx-auto px-4 sm:px-6">
          <div class="welcome-copy-zone">
            <div class="welcome-eyebrow-pill inline-flex items-center gap-2 max-w-full px-3.5 py-1.5 rounded-full text-xs font-extrabold">
              <span class="w-2 h-2 rounded-full bg-brand-red" aria-hidden="true"></span>
              <span>Cổng học tập · Cô Mai Huỳnh</span>
            </div>
            <h1 id="welcome-heading" class="font-display hero-title">
              Chào mừng các em<br />học sinh đến với<br />lớp học của <span class="hero-accent-word">cô Mai</span>
            </h1>
            <p class="hero-tagline">Tri thức là chìa khóa mở ra tương lai.</p>
            <div class="welcome-cta-row flex flex-wrap items-center gap-4 mt-4">
              <button type="button" id="btn-hero-start" class="btn-ink-pill min-h-[44px] text-sm md:text-base px-6 sm:px-7 py-3.5 inline-flex items-center justify-center gap-2.5 cursor-pointer">
                ${ICONS.login}
                <span>Đăng nhập vào lớp học</span>
              </button>
              <span class="welcome-cta-dash hidden sm:inline-block" aria-hidden="true"></span>
              <div class="welcome-cta-stamp hidden sm:block" aria-hidden="true">
                ${renderStampBadge('welcome', true)}
              </div>
            </div>
          </div>
        </div>
        ${renderFooter()}
      </section>
    `;
  }

  // --- Screen 2: Google-Only 3-State Login ---
  function renderLoginFooterBookSvg() {
    return `
      <svg viewBox="0 0 720 116" preserveAspectRatio="none" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path class="glogin-wave-1" d="M0 54C120 18 240 28 360 52C480 76 600 44 720 18V116H0V54Z" />
        <path class="glogin-wave-2" d="M0 78C136 48 282 54 434 78C562 98 648 82 720 56V116H0V78Z" />
        <path class="glogin-wave-3" d="M0 96C150 74 330 82 496 102C598 112 666 104 720 88V116H0V96Z" />
        <g transform="translate(24, 16)">
          <polygon points="10,74 152,66 286,86 144,98" fill="var(--glogin-book-cover)" opacity="0.92" />
          <path d="M18 68C64 56 108 58 148 70V16C108 4 64 2 18 14V68Z" fill="var(--glogin-book-page)" stroke="var(--glogin-book-line)" stroke-width="1.5" />
          <path d="M276 80C230 62 188 60 148 70V16C188 6 230 8 276 26V80Z" fill="var(--glogin-book-page)" stroke="var(--glogin-book-line)" stroke-width="1.5" opacity="0.96" />
          <line x1="148" y1="16" x2="148" y2="70" stroke="var(--glogin-book-line)" stroke-width="2" />
          <line x1="36" y1="26" x2="128" y2="26" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <line x1="36" y1="38" x2="124" y2="38" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <line x1="36" y1="50" x2="118" y2="50" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <line x1="168" y1="28" x2="254" y2="36" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.85" />
          <line x1="168" y1="40" x2="250" y2="48" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
          <line x1="168" y1="52" x2="242" y2="60" stroke="var(--glogin-book-line)" stroke-width="2" stroke-linecap="round" opacity="0.7" />
        </g>
      </svg>
    `;
  }

  function renderLoginCardBody() {
    const sf = appState.socialFlow;

    if (sf && sf.step === 'not_enrolled') {
      const chars = Array.isArray(sf.codeChars) && sf.codeChars.length === 10 ? sf.codeChars : Array(10).fill('');
      const hasCodeErr = Boolean(sf.error && sf.errorField === 'code');
      const hasNameErr = Boolean(sf.error && sf.errorField === 'name');
      const renderCodeBox = (idx) => `
        <input
          id="glogin-code-${idx}"
          type="text"
          inputmode="text"
          maxlength="1"
          autocomplete="off"
          autocapitalize="characters"
          spellcheck="false"
          data-glogin-cell="${idx}"
          class="glogin-code-cell${hasCodeErr ? ' is-error' : ''}"
          value="${escapeHtml(chars[idx] || '')}"
          aria-label="Ký tự mã lớp thứ ${idx + 1}"
          ${hasCodeErr ? 'aria-describedby="glogin-code-error"' : ''}
          ${sf.loading ? 'disabled' : ''}
        />
      `;

      return `
        <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo is-compact" />
        <h1 class="glogin-title">Tham gia lớp học cô Mai</h1>
        <p class="glogin-sub">Nhập mã lớp và họ tên thật để cô Mai nhận ra và duyệt em vào lớp.</p>

        <div class="glogin-account-chip">
          <div class="glogin-account-info">
            <span class="glogin-account-icon">${ICONS.mail}</span>
            <span class="glogin-account-email" title="${escapeHtml(sf.email || '')}">${escapeHtml(sf.email || '')}</span>
          </div>
          <button type="button" id="btn-glogin-switch-email" class="glogin-switch-link cursor-pointer" ${
            sf.loading || appState.loginSubmitting ? 'disabled' : ''
          }>Đổi email</button>
        </div>

        <div class="glogin-join-steps">
          <div class="glogin-step-block">
            <label for="glogin-code-0" class="glogin-step-head">
              <span class="glogin-step-num" aria-hidden="true">1</span>
              <span>Mã tham gia lớp cô Mai đã gửi</span>
            </label>
            <div class="glogin-code-grid" id="glogin-code-grid">
              ${[0, 1, 2, 3].map(renderCodeBox).join('')}
              <span class="glogin-code-dash" aria-hidden="true">-</span>
              ${[4, 5, 6, 7, 8, 9].map(renderCodeBox).join('')}
            </div>
            ${
              hasCodeErr
                ? `<div id="glogin-code-error" class="glogin-error-inline" role="alert">${escapeHtml(sf.error)}</div>`
                : ''
            }
          </div>

          <div class="glogin-step-block">
            <label for="glogin-student-name" class="glogin-step-head">
              <span class="glogin-step-num" aria-hidden="true">2</span>
              <span>Họ và tên của em</span>
            </label>
            <input
              id="glogin-student-name"
              type="text"
              autocomplete="name"
              maxlength="80"
              placeholder="VD: Nguyễn Minh Anh"
              class="glogin-name-input${hasNameErr ? ' is-error' : ''}"
              value="${escapeHtml(sf.studentFullName || '')}"
              ${sf.loading ? 'disabled' : ''}
            />
            <p class="glogin-field-hint">Điền đúng họ tên thật để cô Mai biết em là ai khi duyệt vào lớp.</p>
          </div>
        </div>

        ${
          sf.error && !hasCodeErr
            ? `<div id="login-error-box" class="glogin-error-msg">${escapeHtml(sf.error)}</div>`
            : ''
        }

        <button type="button" id="btn-glogin-submit-join" class="glogin-primary-btn cursor-pointer" ${
          sf.loading ? 'disabled' : ''
        }>
          ${sf.loading ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu vào lớp'}
        </button>
      `;
    }

    if (sf && sf.step === 'pending_approval') {
      const className = String(sf.className || sf.request?.className || '').trim();
      const email = String(sf.email || sf.request?.email || '').trim();
      const displayName = String(sf.displayName || sf.request?.name || email || 'Học sinh').trim();
      const joinCode = String(sf.joinCode || sf.request?.joinCode || className || '—').trim();

      return `
        <div class="glogin-hourglass-circle" aria-hidden="true">
          ${ICONS.hourglass}
        </div>
        <h1 class="glogin-title">Đã gửi yêu cầu cho cô Mai</h1>
        <p class="glogin-sub">
          ${
            className
              ? `Khi cô duyệt, em sẽ tự động vào được lớp <strong class="glogin-email-highlight">${escapeHtml(className)}</strong>.`
              : 'Khi cô duyệt, em sẽ tự động vào được lớp học.'
          }
        </p>

        <div class="glogin-summary-card">
          <div class="glogin-summary-hero">
            <div class="glogin-summary-avatar">${escapeHtml(displayName.slice(0, 1).toUpperCase() || 'H')}</div>
            <div class="glogin-summary-hero-meta">
              <div class="glogin-summary-hero-name">${escapeHtml(displayName)}</div>
              <div class="glogin-summary-hero-email">${escapeHtml(email || '—')}</div>
            </div>
            <span class="glogin-status-pill">Chờ duyệt</span>
          </div>
          <div class="glogin-summary-divider"></div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">Lớp đăng ký</span>
            <span class="glogin-summary-val">${escapeHtml(className ? `Lớp ${className}` : '—')}</span>
          </div>
          <div class="glogin-summary-row">
            <span class="glogin-summary-label">Mã tham gia</span>
            <span class="glogin-summary-val tabular-nums">${escapeHtml(joinCode)}</span>
          </div>
        </div>

        ${
          sf.error
            ? `<div id="login-error-box" class="glogin-error-msg mb-3">${escapeHtml(sf.error)}</div>`
            : ''
        }

        <button type="button" id="btn-glogin-check-status" class="glogin-primary-btn cursor-pointer" style="margin-top:0;" ${
          sf.loading ? 'disabled' : ''
        }>
          <span>${sf.loading ? 'Đang kiểm tra...' : 'Kiểm tra cô đã duyệt chưa'}</span>
        </button>

        <button type="button" id="btn-glogin-use-other" class="glogin-help-link cursor-pointer" ${
          sf.loading || appState.loginSubmitting ? 'disabled' : ''
        }>
          Dùng email khác
        </button>
      `;
    }

    const deepLinkBannerHtml = appState.pendingExamDeepLink
      ? `<div id="login-deeplink-notice" class="glogin-exam-notice">
           <span>🔗 Đăng nhập bằng Google để vào làm đề thi được chia sẻ.</span>
         </div>`
      : '';

    return `
      <img src="/assets/logo-mai-160.webp" alt="Ms. Mai Huynh English" class="glogin-logo" />
      <div class="glogin-eyebrow-pill">Cổng học tập · Cô Mai Huỳnh</div>
      <h1 class="glogin-title">Đăng nhập lớp học</h1>
      <p class="glogin-sub">
        Dùng tài khoản Google mà cô Mai đã đăng ký cho&nbsp;em.
      </p>
      ${deepLinkBannerHtml}

      <button type="button" id="btn-login-google" class="glogin-google-btn cursor-pointer" ${
        appState.loginSubmitting ? 'disabled' : ''
      }>
        ${ICONS.googleLogo}
        <span>${appState.loginSubmitting ? 'Đang kết nối Google...' : 'Đăng nhập bằng Google'}</span>
      </button>
      <p class="glogin-newcomer-hint">Học sinh mới có mã lớp? Cứ đăng nhập Google, bước sau sẽ cho nhập mã.</p>

      ${
        appState.loginError
          ? `<div id="login-error-box" class="glogin-error-msg">${escapeHtml(appState.loginError)}</div>`
          : ''
      }

      <div class="glogin-trust-row">
        <span class="glogin-trust-pill">${ICONS.check}<span>Không cần nhớ mật khẩu</span></span>
        <span class="glogin-trust-pill">${ICONS.shield}<span>An toàn hơn</span></span>
      </div>

      <button type="button" id="btn-register-help" data-open-login-help="1" class="glogin-help-link cursor-pointer">
        Chưa vào được? Xem hướng dẫn
      </button>
    `;
  }

  function renderLoginScreen() {
    const isDark = readUserSettings().colorMode === 'dark';
    const modeIcon = isDark ? ICONS.sun : ICONS.moon;
    const modeTitle = isDark ? 'Chuyển Nền sáng' : 'Chuyển Nền tối';
    const sf = appState.socialLoginFlow;
    const isFormStep = Boolean(sf && (sf.step === 'not_enrolled' || sf.step === 'pending_approval'));
    return `
      <div class="glogin-page">
        <header class="glogin-topbar">
          <button type="button" id="btn-back-welcome" class="glogin-back-pill cursor-pointer" aria-label="Quay lại trang chào cổng lớp học" title="Quay lại">
            ${ICONS.backArrow}
            <span>Quay lại</span>
          </button>
          <div class="glogin-topbar-actions">
            <button type="button" data-open-settings="menu" class="glogin-settings-pill cursor-pointer" title="Cài đặt giao diện" aria-label="Cài đặt">
              ${ICONS.settings}
              <span>Cài đặt</span>
            </button>
            <button
              type="button"
              id="btn-login-theme-mode"
              data-toggle-color-mode="1"
              class="glogin-mode-btn cursor-pointer"
              title="${escapeHtml(modeTitle)}"
              aria-label="${escapeHtml(modeTitle)}"
            >
              ${modeIcon}
            </button>
          </div>
        </header>

        <main class="glogin-main">
          <div class="glogin-card ${isFormStep ? 'is-form-step' : 'is-google-home'}" id="login-card-box">
            ${renderLoginCardBody()}
          </div>
        </main>
      </div>
    `;
  }

  function renderTabGradingLoaderSvg() {
    return `
      <div class="tab-grading-loader-inner">
        <svg class="msmai-grading-loader" viewBox="0 0 120 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <circle class="gloader-dot gloader-dot-1" cx="36" cy="50" r="6.8" />
          <circle class="gloader-dot gloader-dot-2" cx="60" cy="50" r="6.0" />
          <circle class="gloader-dot gloader-dot-3" cx="84" cy="50" r="5.2" />
        </svg>
      </div>
    `;
  }

  let pendingMobileDockSpec = null;
  let mobileDockEventsBound = false;

  function closeMobileDockMore({ restoreFocus = false } = {}) {
    if (typeof document === 'undefined') return;
    const menu = document.getElementById('mobile-dock-more');
    const moreBtn = document.getElementById('btn-dock-more');
    if (menu) menu.hidden = true;
    if (moreBtn) {
      moreBtn.setAttribute('aria-expanded', 'false');
      if (restoreFocus && typeof moreBtn.focus === 'function') {
        moreBtn.focus();
      }
    }
  }

  function openMobileDockMore() {
    if (typeof document === 'undefined') return;
    const menu = document.getElementById('mobile-dock-more');
    const moreBtn = document.getElementById('btn-dock-more');
    if (!menu || !moreBtn) return;
    menu.hidden = false;
    moreBtn.setAttribute('aria-expanded', 'true');
    const firstItem = menu.querySelector('[role="menuitem"]');
    if (firstItem && typeof firstItem.focus === 'function') {
      firstItem.focus();
    }
  }

  let examLayoutResizeBound = false;
  let lastWideExamLayout = isWideExamLayout();

  function bindExamLayoutResizeOnce() {
    if (examLayoutResizeBound || typeof global.addEventListener !== 'function') return;
    examLayoutResizeBound = true;
    lastWideExamLayout = isWideExamLayout();
    global.addEventListener('resize', () => {
      const wideNow = isWideExamLayout();
      if (wideNow === lastWideExamLayout) return;
      lastWideExamLayout = wideNow;
      if (appState.screen === 'exam' && appState.activeExam && !appState.activeExam.result) {
        appState.examShowQMap = wideNow;
        render();
      }
    });
  }

  function bindMobileDockEventsOnce() {
    if (mobileDockEventsBound || typeof document === 'undefined') return;
    mobileDockEventsBound = true;
    document.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== 'function') return;
      const moreBtn = target.closest('#btn-dock-more');
      if (moreBtn) {
        const menu = document.getElementById('mobile-dock-more');
        if (menu && menu.hidden) {
          openMobileDockMore();
        } else {
          closeMobileDockMore({ restoreFocus: true });
        }
        return;
      }
      const menuItem = target.closest('#mobile-dock-more [role="menuitem"]');
      if (menuItem) {
        const teacherTab = menuItem.getAttribute('data-teacher-tab');
        const navTab = menuItem.getAttribute('data-nav-tab');
        closeMobileDockMore({ restoreFocus: false });
        if (teacherTab) {
          pendingExplicitTabLoader = true;
          pendingHtmlBundle = null;
          pendingHtmlUnpackPromise = null;
          appState.teacherTab = teacherTab;
          appState.courseJourneyCourseId = null;
          appState.courseJourneyPreviewMode = false;
          persistSession();
          render();
        } else if (navTab) {
          switchStudentTab(navTab);
        }
        return;
      }
      const menu = document.getElementById('mobile-dock-more');
      if (menu && !menu.hidden && !target.closest('#mobile-dock-more')) {
        closeMobileDockMore({ restoreFocus: false });
      }
    });

    document.addEventListener('keydown', (e) => {
      const menu = document.getElementById('mobile-dock-more');
      if (!menu || menu.hidden) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeMobileDockMore({ restoreFocus: true });
      }
    });
  }

  function syncPersistentMobileDock(spec) {
    if (typeof document === 'undefined' || !document.body) return;
    bindMobileDockEventsOnce();
    let dock = document.getElementById('mobile-dock-persistent');
    let moreMenu = document.getElementById('mobile-dock-more');
    if (!spec || !Array.isArray(spec.navItems) || spec.navItems.length === 0) {
      document.body.classList.remove('has-mobile-dock');
      closeMobileDockMore({ restoreFocus: false });
      if (dock) {
        dock.hidden = true;
      }
      return;
    }
    document.body.classList.add('has-mobile-dock');
    if (!dock) {
      dock = document.createElement('nav');
      dock.id = 'mobile-dock-persistent';
      dock.className = 'mobile-bottom-dock';
      dock.setAttribute('aria-label', 'Menu nhanh trên điện thoại');
      dock.setAttribute('translate', 'no');
      document.body.appendChild(dock);
    }

    const useOverflow = spec.navItems.length > 6;
    const dockMainItems = useOverflow ? spec.navItems.filter((i) => i.dockMain) : spec.navItems;
    const primaryItems = useOverflow
      ? (dockMainItems.length > 0 ? dockMainItems.slice(0, 4) : spec.navItems.slice(0, 4))
      : spec.navItems;
    const primaryKeys = new Set(primaryItems.map((i) => i.key));
    const overflowItems = useOverflow ? spec.navItems.filter((i) => !primaryKeys.has(i.key)) : [];
    const overflowActive = overflowItems.some((i) => i.key === spec.activeKey);

    if (useOverflow) {
      if (!moreMenu) {
        moreMenu = document.createElement('div');
        moreMenu.id = 'mobile-dock-more';
        moreMenu.className = 'mobile-dock-more-popover';
        moreMenu.setAttribute('role', 'menu');
        moreMenu.setAttribute('aria-label', 'Chuyên mục khác');
        moreMenu.setAttribute('translate', 'no');
        moreMenu.hidden = true;
        document.body.appendChild(moreMenu);
      }
    } else if (moreMenu) {
      closeMobileDockMore({ restoreFocus: false });
    }

    const signature = `${spec.role}|${spec.navAttr}|${useOverflow ? 'more' : 'all'}|${spec.navItems
      .map((i) => `${i.key}:${i.dockMain ? '1' : '0'}`)
      .join(',')}`;
    if (dock.dataset.dockSignature !== signature) {
      dock.dataset.dockSignature = signature;
      const primaryHtml = primaryItems
        .map(
          (item) => `
        <button type="button" ${spec.navAttr}="${item.key}" title="${escapeHtml(item.label)}" aria-label="${escapeHtml(item.label)}" class="dock-item-btn ${
            spec.activeKey === item.key ? 'active' : ''
          }">
          <span>${item.icon}</span>
          <span class="truncate max-w-full px-1">${escapeHtml(item.shortLabel || item.label)}</span>
        </button>
      `
        )
        .join('');
      const moreBtnHtml = useOverflow
        ? `
        <button type="button" id="btn-dock-more" aria-haspopup="menu" aria-expanded="false" aria-label="Thêm mục điều hướng" title="Thêm" class="dock-item-btn ${
          overflowActive ? 'active is-active' : ''
        }">
          <span>${ICONS.moreDots}</span>
          <span class="truncate max-w-full px-1">Thêm</span>
        </button>
      `
        : '';
      dock.innerHTML = primaryHtml + moreBtnHtml;
    } else {
      const btns = dock.querySelectorAll('.dock-item-btn');
      btns.forEach((btn) => {
        if (btn.id === 'btn-dock-more') {
          btn.classList.toggle('active', overflowActive);
          btn.classList.toggle('is-active', overflowActive);
          return;
        }
        const key = btn.getAttribute(spec.navAttr);
        btn.classList.toggle('active', key === spec.activeKey);
      });
    }

    if (useOverflow && moreMenu) {
      const menuSig = `${spec.role}|${spec.navAttr}|${overflowItems.map((i) => i.key).join(',')}`;
      if (moreMenu.dataset.menuSignature !== menuSig) {
        moreMenu.dataset.menuSignature = menuSig;
        moreMenu.innerHTML = overflowItems
          .map(
            (item) => `
          <button type="button" role="menuitem" ${spec.navAttr}="${item.key}" class="dock-more-item ${
              spec.activeKey === item.key ? 'active is-active' : ''
            }">
            <span class="dock-more-icon" aria-hidden="true">${item.icon}</span>
            <span class="dock-more-label">${escapeHtml(item.label)}</span>
          </button>
        `
          )
          .join('');
      } else {
        moreMenu.querySelectorAll('.dock-more-item').forEach((btn) => {
          const key = btn.getAttribute(spec.navAttr);
          const isAct = key === spec.activeKey;
          btn.classList.toggle('active', isAct);
          btn.classList.toggle('is-active', isAct);
        });
      }
      closeMobileDockMore({ restoreFocus: false });
    }
    dock.hidden = false;
  }

  function scrollTopInstant() {
    if (typeof global.scrollTo === 'function' && (global.scrollY || 0) > 0) {
      global.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  // --- Shared Azota-Inspired Sidebar Icon Rail + Workspace Shell ---
  function renderPortalShell({
    role,
    navAttr,
    navItems,
    activeKey,
    topTitle,
    topBadge,
    userLabel,
    contentHtml,
  }) {
    const expanded = Boolean(appState.sidebarExpanded);
    const toggleLabel = expanded ? 'Thu gọn menu' : 'Mở rộng menu';
    pendingMobileDockSpec = { role, navAttr, navItems, activeKey };
    const activeProfile = appState.currentUser ? getActiveAccountProfile(appState.currentUser) : null;
    const avatarUrl = activeProfile?.avatarUrl || appState.currentUser?.avatarUrl || '';
    const avatarInitials = getStudentInitials(
      activeProfile?.name || appState.currentUser?.name || appState.currentUser?.code || userLabel || 'U'
    );
    const topbarAvatarInner = avatarUrl
      ? `<img src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(userLabel)}" class="topbar-avatar-img" />`
      : `<span class="topbar-avatar-initials" aria-hidden="true">${escapeHtml(avatarInitials)}</span>`;

    return `
      <div class="portal-layout">
        <aside class="side-rail ${expanded ? 'is-expanded' : ''}" aria-label="${role === 'teacher' ? 'Menu quản trị Cô Mai' : 'Menu chính học sinh'}">
          <div>
            <div class="rail-brand-row">
              <button type="button" id="brand-home-btn" class="rail-brand-btn" title="Ms. Mai Huynh English" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
                <span class="rail-logo-tile">${ICONS.logoBook}</span>
                <span class="rail-label text-left leading-tight">
                  <span class="block text-sm font-extrabold font-display">Ms. Mai Huynh</span>
                  <span class="block text-xs font-semibold" style="color: var(--color-rail-subtext);">English</span>
                </span>
              </button>
            </div>

            <nav class="rail-nav-list" aria-label="Điều hướng chính">
              ${(() => {
                let lastGroup = '';
                return navItems
                  .map((item) => {
                    const groupHtml =
                      item.groupLabel && item.groupLabel !== lastGroup
                        ? `<div class="rail-group-label">${escapeHtml(item.groupLabel)}</div>`
                        : '';
                    if (item.groupLabel) lastGroup = item.groupLabel;
                    return `${groupHtml}
                <button type="button" ${navAttr}="${item.key}" title="${escapeHtml(item.label)}" aria-label="${escapeHtml(item.label)}" class="rail-nav-btn ${
                      activeKey === item.key ? 'active' : ''
                    }">
                  <span class="shrink-0">${item.icon}</span>
                  <span class="rail-label">${escapeHtml(item.label)}</span>
                  <span class="rail-tooltip">${escapeHtml(item.label)}</span>
                </button>
              `;
                  })
                  .join('');
              })()}
            </nav>
          </div>

          <div class="rail-footer-actions">
            <button type="button" id="btn-toggle-sidebar" class="rail-foot-btn" title="${toggleLabel}" aria-label="${toggleLabel}">
              <span class="shrink-0">${ICONS.panelToggle}</span>
              <span class="rail-label text-xs font-bold">${toggleLabel}</span>
              <span class="rail-tooltip">${toggleLabel}</span>
            </button>
          </div>
        </aside>

        <div class="portal-workspace">
          <header class="workspace-topbar">
            <div class="flex items-center gap-2 sm:gap-2.5 min-w-0 flex-1">
              <button type="button" id="mobile-brand-btn" class="md:hidden mobile-logo-tile cursor-pointer" aria-label="Về trang chính">
                ${ICONS.logoBook}
              </button>
              <div class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate">
                ${escapeHtml(topTitle)}
              </div>
              ${
                topBadge
                  ? `<span class="hidden md:inline-flex meta-pill topbar-summary-pill text-xs font-bold shrink-0">${escapeHtml(topBadge)}</span>`
                  : ''
              }
            </div>

            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button type="button" data-open-settings="1" class="topbar-avatar-btn" title="Cài đặt · ${escapeHtml(userLabel)}" aria-label="Mở Cài đặt (${escapeHtml(userLabel)})">
                ${topbarAvatarInner}
              </button>
              <button type="button" data-toggle-color-mode="1" class="btn-quiet w-9 h-9 min-w-[36px] min-h-[36px] rounded-full inline-flex items-center justify-center cursor-pointer shrink-0" title="${readUserSettings().colorMode === 'dark' ? 'Chuyển Nền sáng' : 'Chuyển Nền tối'}" aria-label="Đổi chế độ nền sáng tối">
                ${readUserSettings().colorMode === 'dark' ? ICONS.sun : ICONS.moon}
              </button>
            </div>
          </header>

          <main id="${role === 'teacher' ? 'teacher-dashboard' : 'student-dashboard'}" class="workspace-body">
            ${contentHtml}
          </main>
        </div>
      </div>
    `;
  }

  function getFilteredMaterials() {
    const q = appState.materialSearch.trim().toLowerCase();
    const activeFilter =
      appState.materialFilter === 'Tất cả'
        ? 'Tất cả'
        : normalizeMaterialCategory(appState.materialFilter);
    return (appState.data?.materials || []).filter((m) => {
      const mCat = normalizeMaterialCategory(m.category);
      const matchCat =
        activeFilter === 'Tất cả' ||
        (activeFilter === 'Ứng dụng HTML'
          ? mCat === 'Ứng dụng HTML' || isHtmlAppMaterial(m)
          : mCat === activeFilter);
      const matchSearch =
        !q ||
        String(m.title || '').toLowerCase().includes(q) ||
        mCat.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }

  function renderMaterialsListHtml() {
    const totalCount = (appState.data?.materials || []).length;
    const filtered = getFilteredMaterials();
    if (filtered.length === 0) {
      const emptyMsg =
        totalCount === 0
          ? 'Cô Mai chưa đăng tải tài liệu nào.'
          : 'Không tìm thấy tài liệu phù hợp.';
      return `<div class="surface-panel p-8 text-center text-ink-muted text-sm md:col-span-2">${emptyMsg}</div>`;
    }
    return filtered
      .map((m) => {
        const isApp = isHtmlAppMaterial(m);
        if (isApp) {
          const bundleCount = Number(m.bundleFileCount || 1);
          return `
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="html-app-badge px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0">
                  HTML APP
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${escapeHtml(m.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${escapeHtml(normalizeMaterialCategory(m.category || 'Ứng dụng HTML'))}</span>
                    <span class="meta-pill">${escapeHtml(formatTargetClassLabel(m.targetClass))}</span>
                    ${bundleCount > 1 ? `<span class="meta-pill tabular-nums">${bundleCount} file</span>` : ''}
                    <span class="meta-pill tabular-nums">${escapeHtml(m.fileSize || 'Ứng dụng web')}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${escapeHtml(m.uploadedAt)}</span>
                <button type="button" data-view-material="${escapeHtml(m.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5 shrink-0 cursor-pointer">
                  <span>Chạy ứng dụng ▶</span>
                </button>
              </div>
            </div>
          `;
        }
        const isWebLink = isWebLinkMaterial(m);
        if (isWebLink) {
          return `
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 bg-sky-100 text-sky-900 border border-sky-200">
                  WEB
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${escapeHtml(m.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${escapeHtml(normalizeMaterialCategory(m.category || 'Link web'))}</span>
                    <span class="meta-pill">${escapeHtml(formatTargetClassLabel(m.targetClass))}</span>
                    <span class="meta-pill">${escapeHtml(m.fileSize || formatShortWebUrl(m.fileUrl))}</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${escapeHtml(m.uploadedAt)}</span>
                <button type="button" data-view-material="${escapeHtml(m.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  Xem trước
                </button>
              </div>
            </div>
          `;
        }
        const isDrive = isDriveMaterial(m);
        if (isDrive) {
          return `
            <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
              <div class="flex items-start gap-3.5 min-w-0">
                <span class="mat-drive-badge px-2.5 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 inline-flex items-center gap-1.5">
                  ${ICONS.googleDrive}
                  <span>DRIVE</span>
                </span>
                <div class="min-w-0 flex-1">
                  <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${escapeHtml(m.title)}</h3>
                  <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                    <span class="meta-pill font-semibold">${escapeHtml(normalizeMaterialCategory(m.category || 'Tài liệu'))}</span>
                    <span class="meta-pill">${escapeHtml(formatTargetClassLabel(m.targetClass))}</span>
                    <span class="meta-pill">Google Drive</span>
                  </div>
                </div>
              </div>
              <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
                <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${escapeHtml(m.uploadedAt)}</span>
                <button type="button" data-view-material="${escapeHtml(m.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                  Mở trên Drive
                </button>
              </div>
            </div>
          `;
        }
        const badgeCls =
          m.fileType === 'MP3' || m.fileType === 'WAV'
            ? 'bg-amber-100 text-amber-900 border border-amber-200'
            : m.fileType === 'DOCX' || m.fileType === 'DOC'
            ? 'mat-type-badge'
            : 'bg-rose-100 text-rose-900 border border-rose-200';
        return `
          <div class="course-row-card p-4 sm:p-5 flex flex-col justify-between gap-4 min-w-0">
            <div class="flex items-start gap-3.5 min-w-0">
              <span class="px-3 py-1.5 rounded-xl text-xs font-extrabold tracking-wide shrink-0 ${badgeCls}">
                ${escapeHtml(m.fileType)}
              </span>
              <div class="min-w-0 flex-1">
                <h3 class="font-extrabold text-ink-navy text-base leading-snug font-display break-words">${escapeHtml(m.title)}</h3>
                <div class="text-xs text-ink-muted mt-2 flex flex-wrap items-center gap-1.5">
                  <span class="meta-pill font-semibold">${escapeHtml(normalizeMaterialCategory(m.category))}</span>
                  <span class="meta-pill">${escapeHtml(formatTargetClassLabel(m.targetClass))}</span>
                  <span class="meta-pill tabular-nums">${escapeHtml(m.fileSize || 'Tài liệu lớp')}</span>
                </div>
              </div>
            </div>
            <div class="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
              <span class="text-xs text-ink-muted tabular-nums">Cập nhật: ${escapeHtml(m.uploadedAt)}</span>
              <button type="button" data-view-material="${escapeHtml(m.id)}" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-full text-xs font-bold inline-flex items-center justify-center shrink-0 cursor-pointer">
                Xem & Tải về
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderTeacherMaterialListItemsHtml(materialsList, query = '') {
    if (!materialsList || materialsList.length === 0) {
      return `<div class="py-10 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Chưa có tài liệu nào được đăng. Hãy chọn một cách đăng ở phía trên.</div>`;
    }
    const q = String(query || '').trim().toLowerCase();
    const filtered = q
      ? materialsList.filter((m) => String(m.title || '').toLowerCase().includes(q))
      : materialsList;
    if (filtered.length === 0) {
      return `<div class="py-8 px-4 text-center text-ink-muted text-sm rounded-2xl border border-slate-200 bg-slate-50/50">Không tìm thấy tài liệu nào khớp với "${escapeHtml(query.trim())}".</div>`;
    }
    return filtered
      .map((m) => {
        const isApp = isHtmlAppMaterial(m);
        const isWebLink = isWebLinkMaterial(m);
        const isDrive = isDriveMaterial(m);
        const bundleCount = Number(m.bundleFileCount || 1);
        const entryName = m.entryFile || 'index.html';
        const badgeHtml = isApp
          ? `<span class="html-app-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0">HTML APP</span>`
          : isWebLink
          ? `<span class="px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 bg-sky-100 text-sky-900 border border-sky-200">LINK WEB</span>`
          : isDrive
          ? `<span class="mat-drive-badge px-2.5 py-0.5 rounded-md text-xs font-extrabold shrink-0 inline-flex items-center gap-1">${ICONS.googleDrive}<span>DRIVE</span></span>`
          : `<span class="mat-type-badge px-2.5 py-0.5 rounded-md text-xs font-bold shrink-0">${escapeHtml(m.fileType || 'FILE')}</span>`;
        return `
          <div class="p-3.5 sm:p-4 rounded-2xl border border-slate-200 flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 min-w-0">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 min-w-0">
                ${badgeHtml}
                <span class="font-bold text-sm text-ink-navy break-words min-w-0">${escapeHtml(m.title)}</span>
              </div>
              <div class="text-xs text-ink-muted mt-1.5 flex flex-wrap items-center gap-2 tabular-nums">
                <span class="meta-pill">${escapeHtml(m.category || 'Tài liệu')}</span>
                <span class="meta-pill">${escapeHtml(formatTargetClassLabel(m.targetClass))}</span>
                ${
                  isApp
                    ? `<span class="meta-pill">${escapeHtml(entryName)}${bundleCount > 1 ? ` · ${bundleCount} file` : ''}</span>`
                    : ''
                }
                ${m.fileSize ? `<span class="meta-pill">${escapeHtml(m.fileSize)}</span>` : ''}
                <span>${escapeHtml(m.uploadedAt)}</span>
              </div>
            </div>
            <div class="flex items-center gap-2 shrink-0 w-full sm:w-auto justify-end">
              <button type="button" data-view-material="${escapeHtml(m.id)}" class="${
                isApp
                  ? 'btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold'
                  : 'btn-quiet px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold text-ink-navy'
              } inline-flex items-center justify-center cursor-pointer">${isApp ? 'Chạy thử' : 'Xem'}</button>
              <button type="button" data-del-material="${escapeHtml(m.id)}" class="mat-delete-btn px-4 py-2 min-h-[44px] rounded-xl text-xs font-semibold inline-flex items-center justify-center cursor-pointer">Xóa</button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  function renderCourseCoverGrid(courses) {
    const coverVariants = ['cover-crimson', 'cover-orange', 'cover-cobalt', 'cover-violet', 'cover-emerald'];
    const numerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'];
    const visibleCourses = (courses || [])
      .map((c) => normalizeCourseStructure(c))
      .filter((c) => appState.currentUser?.role === 'teacher' || c.status !== 'draft');

    if (visibleCourses.length === 0) {
      return `<div class="surface-panel p-8 text-center text-sm text-ink-muted">Chưa có khóa học nào được đăng.</div>`;
    }

    const activeStu = getActiveStudent();
    const stuCode =
      appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent
        ? appState.currentUser?.code || 'COMAI'
        : activeStu?.code || '';

    return `
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${visibleCourses
          .map((c, idx) => {
            const coverCls = coverVariants[idx % coverVariants.length];
            const numeral = numerals[idx] || String(idx + 1);
            const stats = computeCourseStats(c, null, stuCode);
            const progress = stats.overallPct;
            return `
              <article class="course-row-card overflow-hidden flex flex-col justify-between">
                <div>
                  <div class="course-cover-art ${coverCls} gap-3">
                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-center gap-1.5">
                        <span class="px-2.5 py-0.5 rounded-full bg-white/95 text-slate-900 text-xs font-extrabold tracking-wide">
                          ${escapeHtml(formatTargetClassLabel(c.targetClass))}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full bg-slate-900/35 text-white text-xs font-bold tabular-nums">
                          ${c.units.filter((u) => u && u.visible !== false).length} chủ đề · ${stats.totalItems} bài
                        </span>
                      </div>
                      <div class="text-xs font-bold text-white/90 uppercase tracking-wider mt-3">Hành trình học tập</div>
                      <div class="text-base sm:text-lg font-extrabold text-white font-display leading-snug mt-0.5 line-clamp-2">
                        ${escapeHtml(c.title)}
                      </div>
                    </div>
                    <span class="cover-numeral shrink-0" aria-hidden="true">${
                      c.coverImage
                        ? `<img src="${escapeHtml(c.coverImage)}" alt="${escapeHtml(c.title)}" class="course-cover-logo-thumb" />`
                        : numeral
                    }</span>
                  </div>

                  <div class="p-4 sm:p-5">
                    <p class="text-xs sm:text-sm text-ink-muted leading-relaxed line-clamp-2">${escapeHtml(c.subtitle)}</p>
                    <div class="mt-3 flex items-center justify-between text-xs text-ink-muted font-semibold">
                      <span>Giảng viên: <b class="text-ink-navy">${escapeHtml(c.instructorName || 'Cô Mai Huỳnh')}</b></span>
                      <span class="tabular-nums font-extrabold text-brand-red">${progress}%</span>
                    </div>
                    <div class="mt-1.5 h-2 bg-slate-100 rounded-full overflow-hidden">
                      <div class="h-full bg-brand-red rounded-full" style="width:${Math.min(100, Math.max(0, progress))}%"></div>
                    </div>
                  </div>
                </div>

                <div class="px-4 sm:px-5 pb-4 sm:pb-5 pt-1 flex flex-wrap items-center justify-between gap-2">
                  <span class="text-xs font-semibold text-ink-muted tabular-nums">${stats.doneItems}/${stats.totalItems} đã xong</span>
                  <button type="button" data-open-course="${escapeHtml(c.id)}" class="btn-cobalt inline-flex items-center justify-center gap-1.5 px-4 py-2 min-h-[38px] rounded-full text-xs font-bold shrink-0 cursor-pointer">
                    <span>${progress > 0 ? 'Tiếp tục' : 'Học ngay'}</span>
                    ${ICONS.play}
                  </button>
                </div>
              </article>
            `;
          })
          .join('')}
      </div>
    `;
  }

  function renderResultsChartSvg(subs) {
    const gradedSubs = (subs || []).filter(
      (s) => s && !s.scoreHidden && s.score !== null && s.score !== undefined && Number.isFinite(Number(s.score))
    );
    if (gradedSubs.length === 0) {
      return `<div class="p-6 text-center text-sm text-ink-muted">Chưa có dữ liệu điểm để vẽ biểu đồ tiến bộ.</div>`;
    }
    const recent = gradedSubs.slice(-8);
    const w = 640;
    const h = 216;
    const padL = 44;
    const innerPadX = 32;
    const padR = 26;
    const padT = 26;
    const padB = 38;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const usableW = Math.max(10, plotW - innerPadX * 2);

    const points = recent.map((s, idx) => {
      const score = Math.max(0, Math.min(10, Number(s.score || 0)));
      const x = recent.length === 1 ? padL + plotW / 2 : padL + innerPadX + (idx / (recent.length - 1)) * usableW;
      const y = padT + (1 - score / 10) * plotH;
      return { x, y, score, label: `Bài ${idx + 1}`, title: s.examTitle };
    });

    const polylinePts = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath =
      points.length > 1
        ? `M ${points[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} ` +
          points.map((p) => `L ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ') +
          ` L ${points[points.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
        : '';

    const gridLines = [0, 5, 8, 10]
      .map((val) => {
        const y = padT + (1 - val / 10) * plotH;
        return `
          <line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - padR}" y2="${y.toFixed(1)}" stroke="var(--color-rule)" stroke-dasharray="${val === 8 ? '4 3' : '0'}" stroke-width="1" />
          <text x="${padL - 8}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="12" font-weight="700" fill="var(--color-muted)">${val}</text>
        `;
      })
      .join('');

    return `
      <svg viewBox="0 0 ${w} ${h}" class="w-full max-w-full h-48 sm:h-56 overflow-hidden" role="img" aria-label="Biểu đồ điểm số các bài thi gần đây">
        <defs>
          <linearGradient id="scoreAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style="stop-color: var(--color-accent); stop-opacity: 0.24;" />
            <stop offset="100%" style="stop-color: var(--color-accent); stop-opacity: 0.02;" />
          </linearGradient>
        </defs>
        ${gridLines}
        ${areaPath ? `<path d="${areaPath}" fill="url(#scoreAreaGrad)" />` : ''}
        ${points.length > 1 ? `<polyline fill="none" stroke="var(--color-accent)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${polylinePts}" />` : ''}
        ${points
          .map(
            (p) => `
          <g>
            <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="5.5" fill="var(--color-paper-2)" stroke="var(--color-accent)" stroke-width="3" />
            <text x="${p.x.toFixed(1)}" y="${(p.y - 11).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="800" fill="var(--color-ink)">${p.score.toFixed(1).replace('.', ',')}</text>
            <text x="${p.x.toFixed(1)}" y="${h - 10}" text-anchor="middle" font-size="12" font-weight="600" fill="var(--color-muted)">${p.label}</text>
          </g>
        `
          )
          .join('')}
      </svg>
    `;
  }

  function renderExamLeaderboardPanel(exam) {
    const allBoards = appState.data?.examLeaderboards || {};
    const rows = Array.isArray(allBoards[exam.id]) ? [...allBoards[exam.id]] : [];
    const rank1 = rows[0] || null;
    const rank2 = rows[1] || null;
    const rank3 = rows[2] || null;

    const trophyGoldSvg = `<svg viewBox="0 0 24 24" class="w-11 h-11 text-amber-500" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>`;
    const trophySilverSvg = `<svg viewBox="0 0 24 24" class="w-10 h-10" style="color: var(--trophy-silver-ink);" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>`;
    const trophyBronzeSvg = `<svg viewBox="0 0 24 24" class="w-9 h-9 text-orange-400" fill="currentColor" aria-hidden="true"><path d="M5 3h14v4a5 5 0 0 1-4 4.9V15h3v2H6v-2h3v-3.1A5 5 0 0 1 5 7V3zm-2 2h2v3a3 3 0 0 1-2-2.8V5zm16 0h2v.2A3 3 0 0 1 19 8V5zM8 19h8v2H8v-2z"/></svg>`;

    const renderPodiumSlot = (entry, pos) => {
      const boxHeight = pos === 1 ? 'h-36 sm:h-44' : pos === 2 ? 'h-28 sm:h-36' : 'h-24 sm:h-28';
      const numBadgeBg = pos === 1 ? 'bg-amber-500 text-white' : pos === 2 ? 'bg-slate-500 text-white' : 'bg-orange-500 text-white';
      const svg = pos === 1 ? trophyGoldSvg : pos === 2 ? trophySilverSvg : trophyBronzeSvg;
      const avatarCls =
        pos === 1
          ? 'w-12 h-12 sm:w-14 sm:h-14 bg-amber-400 border-2 border-amber-500'
          : pos === 2
          ? 'w-10 h-10 sm:w-12 sm:h-12 bg-slate-200 text-slate-800 border border-slate-300'
          : 'w-10 h-10 sm:w-11 sm:h-11 bg-orange-100 text-orange-900 border border-orange-200';
      const avatarStyle = pos === 1 ? ' style="color:#451a03;"' : '';
      const scoreText = entry ? `${Number(entry.bestScore || 0).toFixed(1).replace('.', ',')} điểm` : '—';

      return `
        <div class="flex flex-col items-center text-center min-w-0">
          ${
            entry
              ? `
                <div class="relative mb-2">
                  ${pos === 1 ? `<span class="text-amber-500 flex justify-center -mb-1.5 transform -rotate-12">${ICONS.crown}</span>` : ''}
                  <div class="rounded-full flex items-center justify-center font-extrabold text-xs sm:text-sm ${avatarCls}"${avatarStyle}>
                    ${escapeHtml(getStudentInitials(entry.name))}
                  </div>
                </div>
                <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate max-w-full px-1">${escapeHtml(entry.name)}</div>
                <div class="text-xs font-bold text-emerald-700 tabular-nums mb-2 truncate max-w-full">${escapeHtml(scoreText)}</div>
              `
              : `
                <div class="text-xs text-ink-muted font-bold mb-2">—</div>
              `
          }
          <div class="exam-podium-slot exam-podium-slot--${pos} w-full ${boxHeight} relative flex items-center justify-center">
            <span class="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black tabular-nums ${numBadgeBg}">
              ${pos}
            </span>
            ${svg}
          </div>
        </div>
      `;
    };

    return `
      <div class="surface-panel max-w-5xl mx-auto p-4 sm:p-6 mt-5 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
          <div class="flex flex-wrap items-center gap-2 sm:gap-2.5 min-w-0">
            <span class="text-amber-500">${ICONS.trophy}</span>
            <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display">Bảng xếp hạng</h2>
            <span class="meta-pill px-2.5 py-0.5 rounded-full text-brand-red text-xs font-bold tabular-nums">
              ${rows.length} Thí sinh
            </span>
          </div>
          <span class="text-xs text-ink-muted font-medium">Xếp theo điểm cao nhất</span>
        </div>

        ${
          rows.length === 0
            ? `<div class="py-10 text-center text-sm text-ink-muted">Chưa có học sinh nào nộp bài cho đề thi này.</div>`
            : `
              <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-center pt-5">
                <div class="lg:col-span-6 grid grid-cols-3 gap-2 sm:gap-3 items-end pt-4 min-w-0">
                  ${renderPodiumSlot(rank2, 2)}
                  ${renderPodiumSlot(rank1, 1)}
                  ${renderPodiumSlot(rank3, 3)}
                </div>

                <div class="lg:col-span-6 rounded-2xl border border-slate-200 bg-slate-50/50 p-2.5 sm:p-3.5 space-y-2.5 max-h-[340px] overflow-y-auto min-w-0">
                  ${rows
                    .map((row) => {
                      const isFirst = row.rank === 1;
                      const scoreStr = `${Number(row.bestScore || 0).toFixed(1).replace('.', ',')} điểm`;
                      return `
                        <div class="px-3 sm:px-3.5 py-2.5 rounded-xl border flex items-center justify-between gap-2.5 sm:gap-3 min-w-0 ${
                          isFirst
                            ? 'bg-amber-50/90 border-amber-400'
                            : row.isCurrentUser
                            ? 'accent-pill border-slate-300'
                            : 'bg-white border-slate-200'
                        }">
                          <div class="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <span class="w-7 h-7 rounded-full flex items-center justify-center text-xs font-black shrink-0 tabular-nums ${
                              isFirst ? 'bg-amber-500 text-white' : 'bg-slate-100 text-slate-700'
                            }">${row.rank}</span>
                            <span class="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-extrabold shrink-0 ${
                              isFirst ? 'bg-amber-400' : 'bg-slate-200 text-slate-700'
                            }"${isFirst ? ' style="color:#451a03;"' : ''}>${escapeHtml(getStudentInitials(row.name))}</span>
                            <div class="min-w-0 flex-1">
                              <div class="text-xs sm:text-sm font-extrabold text-ink-navy truncate">
                                ${escapeHtml(row.name)}
                                ${row.isCurrentUser ? '<span class="ml-1 px-1.5 py-0.5 rounded-full bg-brand-red text-white text-xs font-bold">Em</span>' : ''}
                              </div>
                              <div class="text-xs text-emerald-700 font-bold tabular-nums truncate">
                                ${escapeHtml(scoreStr)}
                              </div>
                            </div>
                          </div>
                          <span class="w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${
                            isFirst ? 'bg-amber-400' : 'bg-slate-200 text-slate-600'
                          }"${isFirst ? ' style="color:#451a03;"' : ''}>${isFirst ? ICONS.crown : `<span class="text-xs font-black">${row.rank}</span>`}</span>
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </div>
            `
        }
      </div>
    `;
  }

  function renderExamLobby(exam, stats) {
    const attemptCount = Number(
      (appState.data?.examAttemptCounts || {})[exam.id] ??
        (appState.data?.submissions || []).filter((s) => s.examId === exam.id).length
    );
    const examSubs = [...stats.submissions].filter((s) => s.examId === exam.id).reverse();
    const allowLeaderboard = exam.showLeaderboard !== false;
    const rawView = appState.examLobbyView || 'info';
    const view = rawView === 'leaderboard' && !allowLeaderboard ? 'info' : rawView;
    const entryInfo = getExamEntryStatus(exam, stats.submissions);
    const qrIconSvg = `<svg viewBox="0 0 24 24" class="w-4 h-4 text-brand-red" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3"/></svg>`;

    const statusBadgesHtml = [
      entryInfo.notOpenedYet
        ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">Chưa mở</span>`
        : '',
      entryInfo.isClosed
        ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700">Đã đóng</span>`
        : '',
      entryInfo.hasPassword
        ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-slate-100 text-slate-700">🔒 Có mật khẩu</span>`
        : '',
      entryInfo.maxAttempts > 0
        ? `<span class="meta-pill px-2.5 py-0.5 rounded-full text-xs font-bold text-brand-red tabular-nums">Tối đa ${entryInfo.maxAttempts} lượt (${entryInfo.usedAttempts}/${entryInfo.maxAttempts})</span>`
        : '',
      exam.proctorMode === 'fullscreen'
        ? `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 text-amber-800">🛡 Giám sát toàn màn hình</span>`
        : '',
    ]
      .filter(Boolean)
      .join('');

    return `
      <div class="py-2">
        <div class="mb-4 flex flex-wrap items-center justify-between gap-2">
          <button type="button" id="btn-back-exam-list" class="btn-quiet px-3.5 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
            ${ICONS.backArrow}
            <span>${entryInfo.isTeacherPreview ? 'Quay lại Quản lý đề thi' : 'Quay lại danh sách đề'}</span>
          </button>
        </div>

        ${
          entryInfo.isTeacherPreview
            ? `<div class="exam-notice-banner max-w-lg mx-auto mb-4 text-xs font-bold">
                 <span>👁️ Chế độ xem thử như học sinh — Giáo viên có thể kiểm tra phòng chờ và làm thử mọi đề thi.</span>
               </div>`
            : ''
        }

        <div class="exam-lobby-card max-w-lg mx-auto p-5 sm:p-8">
          <h1 class="text-xl sm:text-2xl font-extrabold text-ink-navy font-display text-center leading-snug break-words">
            ${escapeHtml(exam.title)}
          </h1>
          <div class="mt-2.5 flex items-center justify-center gap-2 text-xs sm:text-sm font-bold text-ink-navy">
            <span>Mã đề thi: <span class="tabular-nums">${escapeHtml(exam.id)}</span></span>
            ${qrIconSvg}
          </div>

          ${
            statusBadgesHtml
              ? `<div class="mt-3 flex flex-wrap items-center justify-center gap-1.5">${statusBadgesHtml}</div>`
              : ''
          }

          <div class="mt-6 space-y-3.5 text-sm">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${ICONS.clock}
                <span>Thời gian làm bài</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${
                Number(exam.durationMinutes) > 0 ? `${exam.durationMinutes} phút` : 'Không giới hạn'
              }</span>
            </div>

            <div class="flex flex-wrap items-center justify-between gap-2">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${ICONS.calendar}
                <span>Đối tượng / Thời gian</span>
              </span>
              <span class="font-extrabold text-ink-navy text-right break-words min-w-0">${escapeHtml(
                formatExamTargetLabel(exam)
              )} · ${escapeHtml(formatExamScheduleRange(exam))}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${ICONS.helpCircle}
                <span>Số lượng câu hỏi</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${(exam.questions || []).length}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${ICONS.doc}
                <span>Loại đề</span>
              </span>
              <span class="font-extrabold text-ink-navy">${exam.mode === 'pdf_sheet' ? 'PDF + Phiếu tô' : 'Trắc nghiệm'}</span>
            </div>

            <div class="flex items-center justify-between gap-3">
              <span class="inline-flex items-center gap-2 text-ink-muted font-medium">
                ${ICONS.users}
                <span>Tổng lượt đã làm của đề</span>
              </span>
              <span class="font-extrabold text-ink-navy tabular-nums">${attemptCount} lượt</span>
            </div>
          </div>

          ${
            !entryInfo.canEnter
              ? `<div class="exam-notice-banner is-warn mt-5 text-xs font-bold">
                   <span>${escapeHtml(entryInfo.blockReason)}</span>
                 </div>`
              : ''
          }

          <button type="button" id="btn-begin-exam" data-exam-id="${escapeHtml(exam.id)}" class="btn-cobalt w-full mt-6 py-3 min-h-[42px] rounded-xl text-sm font-extrabold inline-flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed" ${
            !entryInfo.canEnter ? 'disabled aria-disabled="true"' : ''
          }>
            <span>${entryInfo.canEnter ? 'Bắt đầu thi' : 'Chưa thể vào làm bài'}</span>
            <span aria-hidden="true">${entryInfo.canEnter ? '›' : ''}</span>
          </button>
        </div>

        <div class="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mt-5">
          <button type="button" data-lobby-view="history" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center cursor-pointer transition-colors ${
            view === 'history' ? 'bg-slate-200/80 border-slate-300 text-ink-navy' : 'bg-white border-slate-200 text-ink-navy hover:border-slate-400'
          }">
            Xem lịch sử làm bài
          </button>
          ${
            allowLeaderboard
              ? `<button type="button" data-lobby-view="leaderboard" class="w-full sm:w-auto px-5 py-2.5 min-h-[42px] rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer transition-colors ${
                  view === 'leaderboard' ? 'accent-pill border-slate-300 text-brand-red' : 'bg-white border-slate-200 text-ink-navy hover:border-slate-400'
                }">
                  <span class="text-amber-500">${ICONS.trophy}</span>
                  <span>Bảng xếp hạng</span>
                </button>`
              : ''
          }
        </div>

        ${
          view === 'history'
            ? `
              <div class="surface-panel max-w-3xl mx-auto p-5 sm:p-6 mt-5">
                <div class="flex items-center justify-between gap-2 mb-3">
                  <h2 class="text-base font-extrabold text-ink-navy font-display">Lịch sử làm bài của em</h2>
                  <span class="text-xs font-bold text-ink-muted tabular-nums">${examSubs.length} lần làm</span>
                </div>
                ${
                  examSubs.length === 0
                    ? `<div class="p-4 rounded-xl bg-slate-50 text-sm text-ink-muted">Em chưa làm đề thi này lần nào.</div>`
                    : `
                      <div class="space-y-2.5">
                        ${examSubs
                          .map((s, idx) => {
                            const isHidden = Boolean(
                              s.scoreHidden || s.score === null || s.score === undefined
                            );
                            return `
                              <div class="p-3.5 rounded-xl border border-slate-200 bg-white flex flex-wrap items-center justify-between gap-3">
                                <div>
                                  <div class="text-xs font-extrabold text-ink-navy">Lần #${examSubs.length - idx}</div>
                                  <div class="text-xs text-ink-muted mt-0.5 tabular-nums">${
                                    isHidden
                                      ? `Đã nộp ${s.total} câu`
                                      : `Đúng ${s.correctCount}/${s.total} câu`
                                  } · ${escapeHtml(s.submittedAt)}</div>
                                </div>
                                ${
                                  isHidden
                                    ? `<span class="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Chờ công bố</span>`
                                    : `<span class="px-3 py-1 rounded-full text-xs font-extrabold tabular-nums ${
                                        s.score >= 8 ? 'bg-emerald-50 text-emerald-700' : s.score >= 6.5 ? 'bg-amber-50 text-amber-800' : 'bg-rose-50 text-rose-700'
                                      }">${Number(s.score).toFixed(1).replace('.', ',')}/10</span>`
                                }
                              </div>
                            `;
                          })
                          .join('')}
                      </div>
                    `
                }
              </div>
            `
            : view === 'leaderboard' && allowLeaderboard
            ? renderExamLeaderboardPanel(exam)
            : ''
        }
      </div>
    `;
  }

  function renderStudentHomeSunSvg(cx, cy) {
    return `
      <g>
        <circle cx="${cx}" cy="${cy}" r="86" fill="#fef08a" opacity="0.46" />
        <circle cx="${cx}" cy="${cy}" r="62" fill="#fde047" opacity="0.58" />
        <circle cx="${cx}" cy="${cy}" r="40" fill="#facc15" opacity="0.94" />
        <circle cx="${cx}" cy="${cy}" r="29" fill="#fde047" opacity="0.42" />
      </g>
    `;
  }

  function renderStudentHomeCloudSvg(x, y, scale = 1, opacity = 0.9) {
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})" opacity="${opacity}">
        <rect x="-48" y="0" width="96" height="20" rx="10" fill="#ffffff" />
        <circle cx="-24" cy="2" r="16" fill="#ffffff" />
        <circle cx="0" cy="-6" r="22" fill="#ffffff" />
        <circle cx="25" cy="3" r="15" fill="#ffffff" />
      </g>
    `;
  }

  function renderStudentHomeBirdSvg(x, y, scale = 1, color = '#4e9a5e') {
    const w = 11 * scale;
    const h = 6 * scale;
    const yDip = 2 * scale;
    const strokeW = (2.3 * scale).toFixed(1);
    return `<path d="M${(x - w).toFixed(1)} ${(y + yDip).toFixed(1)} Q${(x - w * 0.5).toFixed(1)} ${(y - h).toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)} Q${(x + w * 0.5).toFixed(1)} ${(y - h).toFixed(1)} ${(x + w).toFixed(1)} ${(y + yDip).toFixed(1)}" stroke="${color}" stroke-width="${strokeW}" stroke-linecap="round" stroke-linejoin="round" fill="none" />`;
  }

  function renderStudentHomeBusSvg({ x, y, scale = 1, body, stripe, board }) {
    const upperXs = [18, 66, 114, 162];
    const lowerXs = [18, 51, 84, 117];
    const wheels = [52, 166];
    return `
      <g transform="translate(${x}, ${y}) scale(${scale})">
        <rect x="46" y="0" width="114" height="18" rx="6" fill="${board}" />
        <text x="103" y="12.5" text-anchor="middle" font-family="Outfit, 'Be Vietnam Pro', sans-serif" font-size="11" font-weight="900" letter-spacing="1.2" fill="#ffffff">ENGLISH</text>
        <rect x="6" y="14" width="208" height="88" rx="14" fill="${body}" />
        <rect x="16" y="16" width="188" height="4" rx="2" fill="#ffffff" opacity="0.16" />
        <rect x="6" y="88" width="208" height="14" rx="7" fill="${board}" opacity="0.48" />
        <rect x="6" y="57" width="208" height="7" fill="${stripe}" />
        ${upperXs.map((wx) => `<rect x="${wx}" y="25" width="38" height="25" rx="6" fill="#ffffff" opacity="0.96" />`).join('')}
        ${lowerXs.map((wx) => `<rect x="${wx}" y="68" width="27" height="20" rx="5" fill="#ffffff" opacity="0.94" />`).join('')}
        <rect x="152" y="67" width="28" height="33" rx="5" fill="${board}" opacity="0.32" />
        <rect x="155" y="69" width="22" height="27" rx="4" fill="#ffffff" opacity="0.94" />
        <line x1="166" y1="69" x2="166" y2="96" stroke="${body}" stroke-width="1.6" />
        <rect x="184" y="68" width="18" height="20" rx="4" fill="#ffffff" opacity="0.94" />
        <circle cx="207" cy="89" r="3.6" fill="${stripe}" />
        <rect x="196" y="96" width="22" height="5" rx="2.5" fill="${board}" />
        ${wheels
          .map(
            (cx) => `
          <circle cx="${cx}" cy="100" r="17.5" fill="${board}" />
          <circle cx="${cx}" cy="100" r="14.5" fill="#1e293b" />
          <circle cx="${cx}" cy="100" r="10.2" fill="#334155" />
          <circle cx="${cx}" cy="100" r="6.2" fill="#e2e8f0" />
          <circle cx="${cx}" cy="100" r="2.4" fill="#475569" />
        `
          )
          .join('')}
      </g>
    `;
  }

  function renderStudentHomeSceneSvg(themeId) {
    const normalized = themeId === 'crimson' || themeId === 'cobalt' ? themeId : 'emerald';

    if (normalized === 'crimson') {
      const eyeCx = 675;
      const eyeCy = 235;
      const eyeR = 105;
      const eyeSpokes = Array.from({ length: 16 }, (_, idx) => {
        const angle = (idx * Math.PI) / 8;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const x1 = (eyeCx + 11 * cos).toFixed(1);
        const y1 = (eyeCy + 11 * sin).toFixed(1);
        const x2 = (eyeCx + eyeR * cos).toFixed(1);
        const y2 = (eyeCy + eyeR * sin).toFixed(1);
        const px = (eyeCx + (eyeR - 1.5) * cos).toFixed(1);
        const py = (eyeCy + (eyeR - 1.5) * sin).toFixed(1);
        return `
          <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#e58899" stroke-width="1.6" />
          <rect x="${(Number(px) - 7).toFixed(1)}" y="${(Number(py) - 4.8).toFixed(1)}" width="14" height="9.6" rx="4.8" fill="#ffffff" stroke="#d96b7e" stroke-width="1.8" />
        `;
      }).join('');

      const phoneH = [263, 278, 293, 308];
      const phoneV = [487, 497];

      return `
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="crimson">
            ${renderStudentHomeSunSvg(515, 120)}
            ${renderStudentHomeCloudSvg(214, 86, 0.92, 0.88)}
            ${renderStudentHomeCloudSvg(594, 74, 0.85, 0.86)}
            ${renderStudentHomeCloudSvg(388, 118, 0.68, 0.78)}
            ${renderStudentHomeBirdSvg(338, 76, 0.92, '#d96b7e')}
            ${renderStudentHomeBirdSvg(368, 94, 0.76, '#d96b7e')}
            ${renderStudentHomeBirdSvg(438, 70, 0.82, '#d96b7e')}

            <!-- Pale Pink London Skyline -->
            <path d="M-320 342V292h95v-24h42v24h56v-36h38v18h48v-28h54v22h42v-42l14-36 14 36v42h40v-30h34v12h36v-44c0-18 28-18 28 0v44h38v-20h44v-54l12-46 12 46v54h42v-28h36v18h46v-32h48v32h62v-18h56v-26h50v26h98v32h130v50H-320Z" fill="#f4c2cb" opacity="0.72" />

            <!-- Pink Road Strip & Dashed Lane Markings -->
            <rect x="-900" y="338" width="2600" height="4" fill="#e296a3" />
            <rect x="-900" y="342" width="2600" height="40" fill="#efafb9" />
            <line x1="-900" y1="362" x2="1700" y2="362" stroke="#fbe9ec" stroke-width="3.5" stroke-dasharray="22 18" stroke-linecap="round" />

            <!-- Big Ben Clock Tower (Left) -->
            <g>
              <line x1="118" y1="40" x2="118" y2="58" stroke="#d96b7e" stroke-width="3" stroke-linecap="round" />
              <polygon points="118,52 90,118 146,118" fill="#e58899" />
              <polygon points="118,74 103,118 133,118" fill="#d96b7e" opacity="0.35" />
              <rect x="86" y="106" width="8" height="14" rx="2" fill="#e58899" />
              <rect x="142" y="106" width="8" height="14" rx="2" fill="#e58899" />
              <rect x="82" y="118" width="72" height="4" rx="2" fill="#d96b7e" />
              <rect x="84" y="122" width="68" height="66" rx="3" fill="#f0a8b6" />
              <rect x="84" y="122" width="6" height="66" fill="#e58899" opacity="0.5" />
              <rect x="146" y="122" width="6" height="66" fill="#e58899" opacity="0.5" />
              <circle cx="118" cy="155" r="23" fill="#ffffff" stroke="#d96b7e" stroke-width="2.6" />
              <line x1="118" y1="136" x2="118" y2="140" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <line x1="118" y1="170" x2="118" y2="174" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <line x1="99" y1="155" x2="103" y2="155" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <line x1="133" y1="155" x2="137" y2="155" stroke="#e58899" stroke-width="2" stroke-linecap="round" />
              <polyline points="110,147 118,155 129,151" stroke="#58151f" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none" />
              <circle cx="118" cy="155" r="2.6" fill="#58151f" />
              <rect x="82" y="186" width="72" height="5" rx="2" fill="#e58899" />
              <rect x="90" y="191" width="56" height="151" fill="#f0a8b6" />
              <line x1="102" y1="196" x2="102" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <line x1="113" y1="196" x2="113" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <line x1="123" y1="196" x2="123" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <line x1="134" y1="196" x2="134" y2="334" stroke="#e58899" stroke-width="2" opacity="0.65" />
              <rect x="88" y="236" width="60" height="4" rx="2" fill="#e58899" />
              <rect x="88" y="288" width="60" height="4" rx="2" fill="#e58899" />
            </g>

            <!-- London Eye Ferris Wheel (Right) -->
            <g>
              <line x1="${eyeCx}" y1="${eyeCy}" x2="622" y2="342" stroke="#d96b7e" stroke-width="7" stroke-linecap="round" />
              <line x1="${eyeCx}" y1="${eyeCy}" x2="728" y2="342" stroke="#d96b7e" stroke-width="7" stroke-linecap="round" />
              <line x1="637" y1="306" x2="713" y2="306" stroke="#d96b7e" stroke-width="4" stroke-linecap="round" />
              <circle cx="${eyeCx}" cy="${eyeCy}" r="${eyeR}" stroke="#e58899" stroke-width="4.5" fill="none" />
              <circle cx="${eyeCx}" cy="${eyeCy}" r="91" stroke="#d96b7e" stroke-width="2.2" fill="none" opacity="0.88" />
              ${eyeSpokes}
              <circle cx="${eyeCx}" cy="${eyeCy}" r="12" fill="#d96b7e" />
              <circle cx="${eyeCx}" cy="${eyeCy}" r="5" fill="#ffffff" />
            </g>

            <!-- Red London Telephone Booth -->
            <g>
              <path d="M470 238c0-10 10-16 22-16s22 6 22 16v4h-44v-4Z" fill="#cc1f2f" />
              <rect x="472" y="238" width="40" height="6" rx="2" fill="#7a111b" />
              <rect x="484" y="239.5" width="16" height="3" rx="1.5" fill="#ffffff" opacity="0.9" />
              <rect x="470" y="244" width="44" height="94" rx="3" fill="#cc1f2f" />
              <rect x="477" y="250" width="30" height="72" rx="2" fill="#ffffff" opacity="0.96" />
              ${phoneV.map((vx) => `<line x1="${vx}" y1="250" x2="${vx}" y2="322" stroke="#cc1f2f" stroke-width="2.4" />`).join('')}
              ${phoneH.map((hy) => `<line x1="477" y1="${hy}" x2="507" y2="${hy}" stroke="#cc1f2f" stroke-width="2.2" />`).join('')}
              <rect x="468" y="334" width="48" height="8" rx="2" fill="#7a111b" />
            </g>

            <!-- Red Double-Decker Bus -->
            ${renderStudentHomeBusSvg({ x: 218, y: 228, scale: 1, body: '#cc1f2f', stripe: '#f5c842', board: '#7a111b' })}
          </g>
        </svg>
      `;
    }

    if (normalized === 'cobalt') {
      const renderBridgeTower = (cx) => {
        const leftX = cx - 32;
        const bodyW = 64;
        return `
          <g>
            <line x1="${cx}" y1="54" x2="${cx}" y2="70" stroke="#5689c0" stroke-width="2.8" stroke-linecap="round" />
            <polygon points="${cx},66 ${cx - 24},114 ${cx + 24},114" fill="#5689c0" />
            <rect x="${leftX - 2}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${leftX + 3},78 ${leftX - 3},92 ${leftX + 9},92" fill="#5689c0" />
            <rect x="${leftX + bodyW - 8}" y="92" width="10" height="22" fill="#76a5d8" />
            <polygon points="${leftX + bodyW - 3},78 ${leftX + bodyW - 9},92 ${leftX + bodyW + 3},92" fill="#5689c0" />
            <rect x="${leftX}" y="114" width="${bodyW}" height="170" fill="#89b3df" />
            <rect x="${leftX - 3}" y="113" width="${bodyW + 6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${leftX - 3}" y="162" width="${bodyW + 6}" height="5" rx="2" fill="#5689c0" />
            <rect x="${leftX - 3}" y="208" width="${bodyW + 6}" height="5" rx="2" fill="#5689c0" />
            <!-- Arched Windows -->
            <path d="M${cx - 18} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${cx + 4} 150v-14a7 7 0 0 1 14 0v14Z" fill="#5689c0" />
            <path d="M${cx - 18} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${cx + 4} 196v-16a7 7 0 0 1 14 0v16Z" fill="#5689c0" />
            <path d="M${cx - 15} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${cx + 7} 195v-14a4 4 0 0 1 8 0v14Z" fill="#e8f3fe" opacity="0.72" />
            <path d="M${cx - 16} 268v-28a16 16 0 0 1 32 0v28Z" fill="#467bb4" />
            <!-- Tower Pier -->
            <rect x="${leftX - 8}" y="284" width="${bodyW + 16}" height="40" rx="4" fill="#467bb4" />
            <rect x="${leftX - 11}" y="282" width="${bodyW + 22}" height="6" rx="3" fill="#5689c0" />
          </g>
        `;
      };

      const leftHangers = [
        [150, 166],
        [124, 196],
        [98, 222],
        [72, 240],
        [46, 252],
      ];
      const rightHangers = [
        [650, 166],
        [676, 196],
        [702, 222],
        [728, 240],
        [754, 252],
      ];

      return `
        <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <g data-scene-landmarks="cobalt">
            ${renderStudentHomeSunSvg(400, 120)}
            ${renderStudentHomeCloudSvg(104, 82, 0.88, 0.88)}
            ${renderStudentHomeCloudSvg(694, 86, 0.88, 0.88)}
            ${renderStudentHomeCloudSvg(292, 114, 0.65, 0.78)}
            ${renderStudentHomeBirdSvg(322, 72, 0.86, '#538cc6')}
            ${renderStudentHomeBirdSvg(352, 88, 0.72, '#538cc6')}
            ${renderStudentHomeBirdSvg(466, 76, 0.84, '#538cc6')}

            <!-- Pale Blue London City Skyline -->
            <path d="M-320 306V254h92v-20h48v20h54v-32h40v18h52v-24h48v24h58v-38l12-34 12 34v38h52v-22h44v-36c0-16 28-16 28 0v36h46v-26h54v-44l10-38 10 38v44h52v-22h48v22h60v-28h56v28h104v20h128v52H-320Z" fill="#c8e0f8" opacity="0.82" />

            <!-- Tower Bridge Upper Walkway -->
            <rect x="236" y="144" width="328" height="18" fill="#76a5d8" />
            <rect x="236" y="142" width="328" height="4" fill="#5689c0" />
            <rect x="236" y="160" width="328" height="4" fill="#5689c0" />
            ${Array.from({ length: 12 }, (_, i) => `<rect x="${254 + i * 25}" y="148" width="12" height="9" rx="2" fill="#e8f3fe" opacity="0.85" />`).join('')}

            <!-- Suspension Cables & Vertical Hangers -->
            <path d="M174 134 Q112 222 24 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M174 142 Q112 226 24 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            <path d="M626 134 Q688 222 776 260" stroke="#467bb4" stroke-width="4" fill="none" />
            <path d="M626 142 Q688 226 776 264" stroke="#76a5d8" stroke-width="1.8" fill="none" />
            ${leftHangers.map(([hx, hy]) => `<line x1="${hx}" y1="${hy}" x2="${hx}" y2="266" stroke="#5689c0" stroke-width="2" />`).join('')}
            ${rightHangers.map(([hx, hy]) => `<line x1="${hx}" y1="${hy}" x2="${hx}" y2="266" stroke="#5689c0" stroke-width="2" />`).join('')}

            <!-- Main Horizontal Bridge Deck -->
            <rect x="-320" y="262" width="1440" height="5" fill="#76a5d8" />
            <rect x="-320" y="267" width="1440" height="18" fill="#467bb4" />
            <line x1="400" y1="267" x2="400" y2="285" stroke="#2f5f94" stroke-width="2.5" />

            <!-- Shore Abutment Towers -->
            <rect x="10" y="234" width="22" height="78" rx="2" fill="#76a5d8" />
            <polygon points="21,218 8,234 34,234" fill="#5689c0" />
            <rect x="768" y="234" width="22" height="78" rx="2" fill="#76a5d8" />
            <polygon points="779,218 766,234 792,234" fill="#5689c0" />

            <!-- Left & Right Gothic Bridge Towers -->
            ${renderBridgeTower(206)}
            ${renderBridgeTower(594)}

            <!-- Blue Double-Decker Bus Centered on Bridge Deck -->
            ${renderStudentHomeBusSvg({ x: 312, y: 178, scale: 0.8, body: '#1967b8', stripe: '#f3c644', board: '#104178' })}

            <!-- Blue Thames River Back Wave -->
            <path d="M-900 308 Q-720 296 -540 308 T-180 308 T180 308 T540 308 T900 308 T1260 308 T1700 308 V382 H-900 Z" fill="#b4d3f2" />

            <!-- Blue-and-White Steamboat (Bottom-Left) -->
            <g>
              <circle cx="94" cy="285" r="7" fill="#ffffff" opacity="0.9" />
              <circle cx="80" cy="274" r="9.5" fill="#ffffff" opacity="0.82" />
              <circle cx="62" cy="265" r="11.5" fill="#ffffff" opacity="0.72" />
              <rect x="96" y="294" width="10" height="17" rx="2" fill="#1967b8" />
              <rect x="96" y="299" width="10" height="4" fill="#f3c644" />
              <rect x="76" y="309" width="50" height="16" rx="3" fill="#ffffff" />
              <rect x="73" y="307" width="56" height="4" rx="2" fill="#467bb4" />
              <rect x="82" y="313" width="9" height="7" rx="1.5" fill="#5689c0" />
              <rect x="96" y="313" width="9" height="7" rx="1.5" fill="#5689c0" />
              <rect x="110" y="313" width="9" height="7" rx="1.5" fill="#5689c0" />
              <polygon points="62,324 150,324 136,344 72,344" fill="#1967b8" />
              <polygon points="66,336 141,336 136,344 72,344" fill="#104178" />
              <circle cx="88" cy="331" r="2.4" fill="#ffffff" />
              <circle cx="104" cy="331" r="2.4" fill="#ffffff" />
              <circle cx="120" cy="331" r="2.4" fill="#ffffff" />
            </g>

            <!-- Blue Thames River Front Wave & White Crest Lines -->
            <path d="M-900 342 Q-720 332 -540 342 T-180 342 T180 342 T540 342 T900 342 T1260 342 T1700 342 V382 H-900 Z" fill="#9ec4ec" />
            <path d="M28 354 Q76 346 124 354 T220 354" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.82" fill="none" />
            <path d="M290 362 Q342 353 394 362 T498 362" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.82" fill="none" />
            <path d="M558 352 Q614 343 670 352 T774 352" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.82" fill="none" />
            <path d="M158 370 Q206 364 254 370" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7" fill="none" />
          </g>
        </svg>
      `;
    }

    // Default: emerald scene (green countryside)
    const wildflowers = [
      { cx: 44, cy: 348, petal: '#fde047', center: '#f97316' },
      { cx: 88, cy: 362, petal: '#ffffff', center: '#facc15' },
      { cx: 204, cy: 358, petal: '#fde047', center: '#f97316' },
      { cx: 306, cy: 368, petal: '#ffffff', center: '#facc15' },
      { cx: 528, cy: 362, petal: '#fde047', center: '#f97316' },
      { cx: 616, cy: 348, petal: '#ffffff', center: '#facc15' },
      { cx: 688, cy: 364, petal: '#fde047', center: '#f97316' },
      { cx: 756, cy: 352, petal: '#ffffff', center: '#facc15' },
    ];
    const renderWildflower = ({ cx, cy, petal, center }) => `
      <g>
        <circle cx="${cx}" cy="${cy - 3.2}" r="2.3" fill="${petal}" />
        <circle cx="${cx + 3}" cy="${cy - 0.8}" r="2.3" fill="${petal}" />
        <circle cx="${cx + 1.9}" cy="${cy + 2.8}" r="2.3" fill="${petal}" />
        <circle cx="${cx - 1.9}" cy="${cy + 2.8}" r="2.3" fill="${petal}" />
        <circle cx="${cx - 3}" cy="${cy - 0.8}" r="2.3" fill="${petal}" />
        <circle cx="${cx}" cy="${cy}" r="1.8" fill="${center}" />
      </g>
    `;

    return `
      <svg viewBox="0 0 800 380" preserveAspectRatio="xMidYMax meet" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <clipPath id="shome-emerald-balloon-clip">
            <path d="M650 50 C678 50 694 72 690 98 C686 118 669 132 662 138 H638 C631 132 614 118 610 98 C606 72 622 50 650 50 Z" />
          </clipPath>
        </defs>
        <g data-scene-landmarks="emerald">
          ${renderStudentHomeSunSvg(330, 120)}
          ${renderStudentHomeCloudSvg(108, 92, 0.92, 0.9)}
          ${renderStudentHomeCloudSvg(492, 78, 0.85, 0.88)}
          ${renderStudentHomeCloudSvg(738, 134, 0.68, 0.8)}
          ${renderStudentHomeBirdSvg(402, 74, 0.95, '#4e9a5e')}
          ${renderStudentHomeBirdSvg(436, 92, 0.78, '#4e9a5e')}
          ${renderStudentHomeBirdSvg(376, 102, 0.7, '#4e9a5e')}

          <!-- Coral/Terracotta Striped Hot-Air Balloon (Upper-Right) -->
          <g>
            <g clip-path="url(#shome-emerald-balloon-clip)">
              <rect x="604" y="48" width="92" height="94" fill="#e06d53" />
              <path d="M632 50 C624 80 626 112 638 138 H662 C674 112 676 80 668 50 Z" fill="#f4a28c" />
              <path d="M643 50 C639 80 640 112 645 138 H655 C660 112 661 80 657 50 Z" fill="#fde6d8" />
              <rect x="604" y="130" width="92" height="10" fill="#c8563d" />
            </g>
            <line x1="640" y1="138" x2="642" y2="150" stroke="#7c5338" stroke-width="1.6" />
            <line x1="660" y1="138" x2="658" y2="150" stroke="#7c5338" stroke-width="1.6" />
            <line x1="650" y1="138" x2="650" y2="150" stroke="#7c5338" stroke-width="1.4" />
            <rect x="639" y="150" width="22" height="13" rx="3" fill="#9e6b4b" />
            <rect x="637" y="148" width="26" height="4" rx="2" fill="#7c5338" />
          </g>

          <!-- Layered Rolling Green Meadow Hills -->
          <path d="M-900 268 Q-500 218 -100 248 T620 232 T1700 256 V382 H-900 Z" fill="#b9dea9" />
          <path d="M-900 292 Q-460 252 -40 278 T760 264 T1700 288 V382 H-900 Z" fill="#95c985" />
          <path d="M-900 320 Q-200 294 420 312 T1700 306 V382 H-900 Z" fill="#7cbd6b" />

          <!-- Pale Green Driveway Oval & Path -->
          <ellipse cx="385" cy="336" rx="268" ry="25" fill="#dcefd4" />
          <path d="M102 322 C110 342 152 349 224 344 L236 332 C172 336 134 332 126 322 Z" fill="#dcefd4" />

          <!-- Three Rounded Green Trees (Right) -->
          <g>
            <rect x="587" y="264" width="10" height="58" rx="4" fill="#9e6b4b" />
            <circle cx="592" cy="240" r="28" fill="#6eb365" />
            <circle cx="574" cy="250" r="20" fill="#6eb365" />
            <circle cx="610" cy="250" r="20" fill="#6eb365" />
            <circle cx="585" cy="230" r="14" fill="#85c57a" />

            <rect x="658" y="242" width="12" height="84" rx="5" fill="#9e6b4b" />
            <circle cx="664" cy="214" r="34" fill="#85c57a" />
            <circle cx="640" cy="228" r="24" fill="#85c57a" />
            <circle cx="688" cy="228" r="24" fill="#85c57a" />
            <circle cx="664" cy="228" r="22" fill="#6eb365" opacity="0.45" />

            <rect x="729" y="266" width="10" height="62" rx="4" fill="#9e6b4b" />
            <circle cx="734" cy="244" r="26" fill="#6eb365" />
            <circle cx="717" cy="254" r="18" fill="#6eb365" />
            <circle cx="751" cy="254" r="18" fill="#6eb365" />
            <circle cx="729" cy="236" r="13" fill="#85c57a" />
          </g>

          <!-- Cream Cottage House (Bottom-Left) -->
          <g>
            <circle cx="48" cy="314" r="14" fill="#5da858" />
            <circle cx="170" cy="316" r="13" fill="#5da858" />
            <rect x="134" y="226" width="18" height="38" fill="#2d8a4e" />
            <rect x="131" y="222" width="24" height="6" rx="2" fill="#216e39" />
            <circle cx="143" cy="210" r="5" fill="#ffffff" opacity="0.72" />
            <circle cx="149" cy="199" r="7" fill="#ffffff" opacity="0.56" />
            <rect x="54" y="262" width="112" height="62" rx="4" fill="#f6f4e8" />
            <rect x="148" y="262" width="18" height="62" rx="3" fill="#ebe7d5" />
            <polygon points="42,266 110,218 178,266" fill="#e06d53" />
            <polyline points="42,266 110,218 178,266" stroke="#c9583e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none" />
            <circle cx="110" cy="246" r="7" fill="#f6f4e8" stroke="#45935a" stroke-width="2" />
            <path d="M98 324v-26a12 12 0 0 1 24 0v26Z" fill="#45935a" />
            <circle cx="116" cy="306" r="2" fill="#f3c644" />
            <rect x="66" y="282" width="20" height="20" rx="3" fill="#dff1e4" stroke="#45935a" stroke-width="2.2" />
            <line x1="76" y1="282" x2="76" y2="302" stroke="#45935a" stroke-width="1.5" />
            <line x1="66" y1="292" x2="86" y2="292" stroke="#45935a" stroke-width="1.5" />
            <rect x="134" y="282" width="20" height="20" rx="3" fill="#dff1e4" stroke="#45935a" stroke-width="2.2" />
            <line x1="144" y1="282" x2="144" y2="302" stroke="#45935a" stroke-width="1.5" />
            <line x1="134" y1="292" x2="154" y2="292" stroke="#45935a" stroke-width="1.5" />
          </g>

          <!-- Green Double-Decker Bus -->
          ${renderStudentHomeBusSvg({ x: 274, y: 212, scale: 1, body: '#1e8242', stripe: '#f3c644', board: '#165e30' })}

          <!-- Scattered Yellow & White Wildflowers -->
          ${wildflowers.map(renderWildflower).join('')}
        </g>
      </svg>
    `;
  }

  function renderStudentTabContent(stats) {
    if (appState.studentTab === 'home') {
      const activeTheme = isValidThemeId(appState.theme) ? appState.theme : resolvePreferredTheme();
      const currentUser = (stats && stats.student) || appState.currentUser || { name: 'Em' };
      const displayName = String(currentUser.name || 'Em').trim() || 'Em';
      const hour = new Date().getHours();
      const timeGreeting = hour < 12 ? 'Chào buổi sáng' : hour < 18 ? 'Chào buổi chiều' : 'Chào buổi tối';

      const allExams = Array.isArray(appState.data?.exams) ? appState.data.exams : [];
      const studentSubs = stats?.submissions || [];
      const doneExamIds = new Set(studentSubs.map((s) => String(s?.examId || '').trim()).filter(Boolean));
      const openPendingExams = allExams
        .filter((ex) => {
          if (!ex) return false;
          const exId = String(ex.id || '').trim();
          if (doneExamIds.has(exId)) return false;
          const st = getExamEntryStatus(ex, studentSubs);
          return !st.isDraft && !st.notOpenedYet && !st.isClosed && !st.outOfAttempts;
        })
        .sort((a, b) => {
          const ca = parseExamDateTimeVNMs(a?.closeAt, 'end') ?? Number.MAX_SAFE_INTEGER;
          const cb = parseExamDateTimeVNMs(b?.closeAt, 'end') ?? Number.MAX_SAFE_INTEGER;
          return ca - cb;
        });
      const upcomingExams = allExams
        .filter((ex) => {
          if (!ex) return false;
          const st = getExamEntryStatus(ex, studentSubs);
          return !st.isDraft && st.notOpenedYet && !st.isClosed;
        })
        .sort((a, b) => {
          const oa = parseExamDateTimeVNMs(a?.openAt, 'start') ?? Number.MAX_SAFE_INTEGER;
          const ob = parseExamDateTimeVNMs(b?.openAt, 'start') ?? Number.MAX_SAFE_INTEGER;
          return oa - ob;
        });

      const hasPendingOpen = openPendingExams.length > 0;
      let examSummaryMetric = 'Không còn đề nào cần làm';
      let examSummaryMeta = allExams.length > 0 ? 'Đã hoàn thành tất cả đề hiện có' : 'Chưa có đề thi mới';
      if (hasPendingOpen) {
        examSummaryMetric = `${openPendingExams.length} đề cần làm`;
        const firstOpen = openPendingExams[0];
        examSummaryMeta = firstOpen?.closeAt
          ? `${firstOpen.title} · Hạn ${formatShortVnDateTimeDisplay(firstOpen.closeAt)}`
          : firstOpen?.title || 'Nhấn để vào làm bài';
      } else if (upcomingExams.length > 0) {
        const nextUp = upcomingExams[0];
        const openStr = formatShortVnDateTimeDisplay(nextUp?.openAt);
        examSummaryMeta = openStr
          ? `Sắp mở: ${nextUp.title}, mở từ ${openStr}`
          : `Sắp mở: ${nextUp.title}`;
      }

      const allCourses = Array.isArray(appState.data?.courses) ? appState.data.courses : [];
      let totalCourseItems = 0;
      let doneCourseItems = 0;
      allCourses.forEach((rawC) => {
        const cs = computeCourseStats(rawC, null, stats?.student?.code);
        totalCourseItems += Number(cs?.totalItems || 0);
        doneCourseItems += Number(cs?.doneItems || 0);
      });
      const coursePct = totalCourseItems > 0 ? Math.round((doneCourseItems / totalCourseItems) * 100) : 0;

      const allMaterials = Array.isArray(appState.data?.materials) ? appState.data.materials : [];
      const latestMaterial = allMaterials[0];
      const latestMatTitle = latestMaterial?.title || 'Chưa có tài liệu mới';
      const latestMatCat = latestMaterial ? normalizeMaterialCategory(latestMaterial.category) : '';

      return `
        <section class="shome-stage" data-shome-theme="${escapeHtml(activeTheme)}" aria-label="Trang chủ chào mừng">
          <div class="shome-copy-wrap">
            <h1 class="shome-greeting-title">${timeGreeting}, ${escapeHtml(displayName)}!</h1>
            <p class="shome-greeting-desc mob-hide">
              Chào mừng em đến với lớp học của cô Mai. Tài liệu, Phòng luyện đề và khóa học đều ở đây, em chọn mục bên dưới để bắt đầu nhé.
            </p>
          </div>

          <div class="shome-summary-grid" aria-label="Tóm tắt học tập hôm nay">
            <button type="button" data-shome-goto="exams" class="shome-summary-card${hasPendingOpen ? ' is-priority' : ''} cursor-pointer">
              <span class="shome-summary-kicker">Phòng luyện đề</span>
              <strong class="shome-summary-metric">${escapeHtml(examSummaryMetric)}</strong>
              <span class="shome-summary-meta">${escapeHtml(examSummaryMeta)}</span>
            </button>

            <button type="button" data-shome-goto="results" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Kết quả học tập</span>
              <strong class="shome-summary-metric">${stats?.examCount || 0} bài đã nộp · ĐTB ${escapeHtml(stats?.avgDisplay || '0,0')}</strong>
              <span class="shome-summary-meta">${allCourses.length > 0 ? `Hoàn thành ${coursePct}% lộ trình (${doneCourseItems}/${totalCourseItems} mục)` : 'Chưa có khóa học được giao'}</span>
            </button>

            <button type="button" data-shome-goto="materials" class="shome-summary-card cursor-pointer">
              <span class="shome-summary-kicker">Kho tài liệu</span>
              <strong class="shome-summary-metric">${allMaterials.length} tài liệu lớp học</strong>
              <span class="shome-summary-meta">${latestMatCat ? `${escapeHtml(latestMatCat)}: ` : ''}${escapeHtml(latestMatTitle)}</span>
            </button>
          </div>

          <div class="shome-scene-wrap" aria-hidden="true">${renderStudentHomeSceneSvg(activeTheme)}</div>
        </section>
      `;
    }

    if (appState.studentTab === 'materials') {
      const cats = ['Tất cả', ...MATERIAL_CATEGORIES];
      return `
        <div>
          <div class="flex flex-wrap items-center justify-between gap-3 mb-3 sm:mb-5">
            <div class="min-w-0 mob-hide">
              <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Kho Tài liệu Tiếng Anh</h1>
              <p class="text-sm text-ink-muted mt-0.5">Tài liệu ôn tập, ngữ pháp, từ vựng và file nghe do cô Mai biên soạn.</p>
            </div>
            <input
              id="material-search-input"
              type="search"
              value="${escapeHtml(appState.materialSearch)}"
              placeholder="Tìm tên tài liệu..."
              class="px-4 py-2.5 min-h-[40px] rounded-full border border-slate-200 bg-white text-sm focus:outline-none focus:border-sky-500 w-full sm:w-72 max-w-full"
            />
          </div>

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${cats
              .map(
                (c) => `
              <button type="button" data-mat-cat="${escapeHtml(c)}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${
                  appState.materialFilter === c ? 'active' : ''
                }">
                ${escapeHtml(c)}
              </button>
            `
              )
              .join('')}
          </div>

          <div id="materials-list-container" class="grid grid-cols-1 md:grid-cols-2 gap-4">
            ${renderMaterialsListHtml()}
          </div>
        </div>
      `;
    }

    if (appState.studentTab === 'exams') {
      const allExams = appState.data.exams || [];
      if (appState.examLobbyId) {
        const lobbyExam = allExams.find((ex) => ex.id === appState.examLobbyId);
        if (lobbyExam) {
          return renderExamLobby(lobbyExam, stats);
        }
        appState.examLobbyId = null;
      }

      const readRemIds = getReadExamReminderIds();
      const unreadReminders = (Array.isArray(appState.data?.examReminders) ? appState.data.examReminders : []).filter(
        (r) => r && r.id && !readRemIds.has(String(r.id))
      );
      const remindersHtml =
        unreadReminders.length > 0
          ? `<div class="space-y-2.5 mb-5" id="student-exam-reminders">
              ${unreadReminders
                .slice(0, 5)
                .map(
                  (r) => `
                  <div class="exam-notice-banner is-warn" data-exam-reminder-card="${escapeHtml(r.id)}">
                    <div class="min-w-0 flex-1 space-y-0.5">
                      <div class="text-xs font-extrabold flex flex-wrap items-center gap-1.5">
                        <span>🔔 Nhắc nhở từ Cô Mai</span>
                        ${r.examTitle ? `<span>· ${escapeHtml(r.examTitle)}</span>` : ''}
                        ${r.sentAt ? `<span class="opacity-75 font-semibold">(${escapeHtml(r.sentAt)})</span>` : ''}
                      </div>
                      <div class="text-xs sm:text-sm font-semibold">${escapeHtml(r.message || '')}</div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      ${
                        r.examId && allExams.some((ex) => ex.id === r.examId)
                          ? `<button type="button" data-open-reminder-exam="${escapeHtml(r.examId)}" data-reminder-id="${escapeHtml(r.id)}" class="btn-cobalt px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                               Xem đề
                             </button>`
                          : ''
                      }
                      <button type="button" data-dismiss-exam-reminder="${escapeHtml(r.id)}" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold cursor-pointer">
                        Đã xem
                      </button>
                    </div>
                  </div>
                `
                )
                .join('')}
            </div>`
          : '';

      const sortedAllExams = sortExamsByDeadline(allExams, stats.submissions);
      const doneExamIdSet = new Set(
        (stats.submissions || []).map((s) => String(s?.examId || '').trim()).filter(Boolean)
      );
      let todoCount = 0;
      let doneCount = 0;
      let pdfCount = 0;
      let listeningCount = 0;
      sortedAllExams.forEach((ex) => {
        const entryInfo = getExamEntryStatus(ex, stats.submissions);
        const hasAttempted = doneExamIdSet.has(String(ex?.id || '').trim());
        if (!entryInfo.notOpenedYet && !entryInfo.isClosed && !hasAttempted) todoCount += 1;
        if (hasAttempted) doneCount += 1;
        if (ex?.mode === 'pdf_sheet') pdfCount += 1;
        if (ex?.audioUrl || ex?.ttsAudioScript) listeningCount += 1;
      });

      const examFilters = [
        { key: 'all', label: `Tất cả (${sortedAllExams.length})` },
        { key: 'todo', label: `Cần làm (${todoCount})` },
        { key: 'done', label: `Đã làm (${doneCount})` },
      ];
      if (pdfCount > 0) examFilters.push({ key: 'pdf_sheet', label: `Đề PDF + Phiếu tô (${pdfCount})` });
      if (listeningCount > 0) examFilters.push({ key: 'listening', label: `Listening (${listeningCount})` });

      const activeExamFilter = examFilters.some((f) => f.key === appState.examFilter) ? appState.examFilter : 'all';
      const filteredExams = sortedAllExams.filter((ex) => {
        if (activeExamFilter === 'todo') {
          const entryInfo = getExamEntryStatus(ex, stats.submissions);
          const hasAttempted = doneExamIdSet.has(String(ex?.id || '').trim());
          return !entryInfo.notOpenedYet && !entryInfo.isClosed && !hasAttempted;
        }
        if (activeExamFilter === 'done') {
          return doneExamIdSet.has(String(ex?.id || '').trim());
        }
        if (activeExamFilter === 'pdf_sheet') return ex.mode === 'pdf_sheet';
        if (activeExamFilter === 'listening') return Boolean(ex.audioUrl || ex.ttsAudioScript);
        return true;
      });
      const stripColors = ['bg-sky-600', 'bg-orange-500', 'bg-violet-600', 'bg-emerald-600'];

      return `
        <div>
          <div class="mb-5 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Phòng luyện đề</h1>
            <p class="text-sm text-ink-muted mt-0.5">Chọn đề thi bên dưới để xem thông tin chi tiết, bảng xếp hạng và bắt đầu làm bài.</p>
          </div>

          ${remindersHtml}

          <div class="flex flex-wrap gap-2 mb-4 md:mb-6 mob-chip-rail">
            ${examFilters
              .map(
                (f) => `
              <button type="button" data-exam-filter="${f.key}" class="chip-tab px-4 py-2 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer ${
                  activeExamFilter === f.key ? 'active' : ''
                }">
                ${escapeHtml(f.label)}
              </button>
            `
              )
              .join('')}
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-5">
            ${
              filteredExams.length === 0
                ? `<div class="surface-panel p-8 text-center text-sm text-ink-muted lg:col-span-2">${
                    sortedAllExams.length === 0
                      ? 'Cô Mai chưa giao đề thi nào.'
                      : 'Chưa có đề thi nào trong mục này.'
                  }</div>`
                : filteredExams
                    .map((ex, idx) => {
                      const lastSub = stats.submissions.filter((s) => s.examId === ex.id).slice(-1)[0];
                      const hasAttempted = Boolean(lastSub);
                      const attemptsCount = Number((appState.data?.examAttemptCounts || {})[ex.id] || 0);
                      const entryInfo = getExamEntryStatus(ex, stats.submissions);
                      const stripCls = stripColors[idx % stripColors.length];
                      const isListening = Boolean(ex.audioUrl || ex.ttsAudioScript);
                      const modePillCls = isListening
                        ? 'exam-pill-listening'
                        : ex.mode === 'pdf_sheet'
                        ? 'exam-pill-pdf'
                        : 'exam-pill-online';
                      const modePillText = isListening
                        ? 'LISTENING'
                        : ex.mode === 'pdf_sheet'
                        ? 'PDF PHIẾU TÔ'
                        : 'ONLINE';
                      let topRightPill = '';
                      if (entryInfo.notOpenedYet) {
                        topRightPill = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-amber-50 text-amber-800">Chưa mở</span>`;
                      } else if (hasAttempted) {
                        topRightPill = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-emerald-50 text-emerald-700">Đã làm</span>`;
                      } else if (entryInfo.isClosed) {
                        topRightPill = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-rose-50 text-rose-700">Đã đóng</span>`;
                      } else {
                        topRightPill = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold shrink-0 whitespace-nowrap bg-sky-50 text-sky-700">Cần làm</span>`;
                      }
                      const whenText = entryInfo.notOpenedYet && ex.openAt
                        ? `Mở từ ${formatShortVnDateTimeDisplay(ex.openAt)}`
                        : ex.closeAt
                        ? `Hạn nộp ${formatShortVnDateTimeDisplay(ex.closeAt)}`
                        : ex.openAt
                        ? `Mở từ ${formatShortVnDateTimeDisplay(ex.openAt)}`
                        : '';
                      const lastSubHidden = Boolean(
                        lastSub && (lastSub.scoreHidden || lastSub.score === null || lastSub.score === undefined)
                      );
                      const cardFooterLabel = lastSub
                        ? lastSubHidden
                          ? `<span class="text-xs font-bold text-amber-700">Đã nộp · Chờ công bố điểm</span>`
                          : `<span class="score-badge ${getScoreToneClass(lastSub.score)} tabular-nums">Điểm gần nhất: ${escapeHtml(formatScoreVi(lastSub.score))}</span>`
                        : `<span class="text-xs text-ink-muted font-medium">Chưa làm đề này</span>`;
                      const enterBtnLabel = !entryInfo.canEnter
                        ? lastSub
                          ? 'Xem kết quả'
                          : 'Xem thông tin'
                        : lastSub
                        ? 'Xem & Làm lại'
                        : 'Vào phòng thi';

                      return `
                        <div class="course-row-card${entryInfo.isClosed ? ' is-exam-closed' : ''} overflow-hidden flex flex-col justify-between min-w-0">
                          <div class="min-w-0">
                            <div class="h-2 ${stripCls}"></div>
                            <div class="p-4 sm:p-5 min-w-0">
                              <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div class="flex flex-wrap items-center gap-1.5">
                                  <span class="${modePillCls} px-2.5 py-0.5 text-xs font-extrabold tracking-wide">${modePillText}</span>
                                </div>
                                ${topRightPill}
                              </div>
                              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display break-words">${escapeHtml(ex.title)}</h2>
                              <p class="text-xs sm:text-sm text-ink-muted mt-1 leading-relaxed break-words">${escapeHtml(ex.description || '')}</p>
                              ${
                                whenText
                                  ? `<div class="exam-card-when">${ICONS.calendar}<span>${escapeHtml(whenText)}</span></div>`
                                  : ''
                              }
                              <div class="mt-3.5 flex flex-wrap items-center gap-2 text-xs text-ink-muted font-semibold tabular-nums">
                                <span class="meta-pill inline-flex items-center gap-1">${ICONS.clock} ${
                                  Number(ex.durationMinutes) > 0 ? `${ex.durationMinutes} phút` : 'Không giới hạn'
                                }</span>
                                <span class="meta-pill">${(ex.questions || []).length} câu hỏi</span>
                                <span class="meta-pill">${escapeHtml(formatExamTargetLabel(ex))}</span>
                                <span class="meta-pill">${attemptsCount} lượt làm</span>
                                ${entryInfo.hasPassword ? `<span class="meta-pill">🔒 Có mật khẩu</span>` : ''}
                                ${
                                  entryInfo.maxAttempts > 0
                                    ? `<span class="meta-pill">Tối đa ${entryInfo.maxAttempts} lượt</span>`
                                    : ''
                                }
                              </div>
                            </div>
                          </div>

                          <div class="px-4 sm:px-5 py-3.5 bg-slate-50/70 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                            ${cardFooterLabel}
                            <button type="button" data-open-exam="${escapeHtml(ex.id)}" class="btn-cobalt px-4 py-2 min-h-[38px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1 shrink-0 cursor-pointer">
                              <span>${enterBtnLabel}</span>
                              <span aria-hidden="true">›</span>
                            </button>
                          </div>
                        </div>
                      `;
                    })
                    .join('')
            }
          </div>
        </div>
      `;
    }

    if (appState.studentTab === 'courses') {
      const coursesList = appState.data.courses || [];
      if (appState.courseJourneyCourseId) {
        const selectedCourse = coursesList.find((c) => c.id === appState.courseJourneyCourseId);
        if (selectedCourse) {
          return renderStudentCourseJourneyView(selectedCourse);
        }
        appState.courseJourneyCourseId = null;
      }
      return `
        <div>
          <div class="mb-6 mob-hide">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Danh sách Khóa học Lớp Cô Mai</h1>
            <p class="text-sm text-ink-muted mt-0.5">Lộ trình ôn tập bám sát chương trình và đề thi THPT Quốc gia.</p>
          </div>
          ${renderCourseCoverGrid(coursesList)}
        </div>
      `;
    }

    // Results Tab
    const subsDesc = [...stats.submissions].reverse();
    return `
      <div class="space-y-4 sm:space-y-6">
        <div class="flex flex-wrap items-center justify-between gap-3 mob-hide">
          <div class="min-w-0">
            <h1 class="text-2xl sm:text-3xl font-extrabold text-ink-navy font-display">Kết quả học tập</h1>
            <p class="text-sm text-ink-muted mt-0.5">Theo dõi điểm số các bài đã làm của ${escapeHtml(stats.student.name)}.</p>
          </div>
          <span class="meta-pill px-3.5 py-1.5 rounded-full text-xs font-bold shrink-0">
            ${stats.student.className ? `Lớp ${escapeHtml(stats.student.className)}` : 'Chưa phân lớp'}
          </span>
        </div>

        <!-- 3 Clean White Stat Cards -->
        <div class="mob-kpi-strip mob-kpi-3 grid grid-cols-3 gap-2 sm:gap-4">
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-brand-red font-display tabular-nums">${escapeHtml(stats.avgDisplay)} <span class="mob-hide">/ 10</span></div>
          </div>
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">Bài đã hoàn thành</span><span class="mob-only">Đã làm</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-ink-navy font-display tabular-nums">${stats.examCount} <span class="mob-hide">bài</span></div>
          </div>
          <div class="surface-panel p-2.5 sm:p-5 min-w-0">
            <span class="block text-xs font-bold text-ink-muted leading-snug"><span class="mob-hide">Số câu trả lời đúng</span><span class="mob-only">Câu đúng</span></span>
            <div class="mt-1.5 sm:mt-2 text-lg sm:text-3xl font-black text-emerald-700 font-display tabular-nums">${stats.totalCorrect} <span class="mob-hide">câu</span></div>
          </div>
        </div>

        <!-- SVG Trajectory Chart -->
        <div class="surface-panel p-4 sm:p-6 min-w-0">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 class="text-base sm:text-lg font-extrabold text-ink-navy font-display">Biểu đồ Điểm số Gần đây</h2>
            <span class="text-xs text-ink-muted font-semibold">Thang điểm 10</span>
          </div>
          ${renderResultsChartSvg(stats.submissions)}
        </div>

        <!-- Scoreboard Table -->
        <div class="min-w-0">
          <div class="mob-grade-list sm:hidden">
            ${
              subsDesc.length === 0
                ? `<div class="surface-panel p-5 text-center text-ink-muted text-sm">Em chưa có bài nộp nào. Hãy vào Phòng luyện đề để làm bài đầu tiên nhé!</div>`
                : subsDesc
                    .map((s) => {
                      const isHidden = Boolean(
                        s.scoreHidden || s.score === null || s.score === undefined
                      );
                      const scoreBadge = isHidden
                        ? `<span class="px-2 py-0.5 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800 shrink-0">Chờ công bố</span>`
                        : `<span class="px-2 py-0.5 rounded-full text-xs font-extrabold tabular-nums shrink-0 ${
                            s.score >= 8 ? 'bg-emerald-50 text-emerald-700' : s.score >= 6.5 ? 'bg-amber-50 text-amber-800' : 'bg-rose-50 text-rose-700'
                          }">${Number(s.score).toFixed(1).replace('.', ',')}đ</span>`;
                      return `
                        <article class="mob-grade-card">
                          <div class="mob-grade-row1">
                            <span class="mob-grade-title font-bold text-sm text-ink-navy truncate" style="flex:1; min-width:0;">${escapeHtml(s.examTitle)}</span>
                            ${scoreBadge}
                          </div>
                          <div class="mob-grade-row2">
                            <span class="text-xs font-semibold text-ink-muted tabular-nums">${
                              isHidden ? `—/${s.total} câu` : `${s.correctCount}/${s.total} câu đúng`
                            }</span>
                            <span class="text-xs text-ink-muted tabular-nums shrink-0">${escapeHtml(s.submittedAt)}</span>
                          </div>
                        </article>
                      `;
                    })
                    .join('')
            }
          </div>
          <div class="surface-panel hidden sm:block overflow-x-auto">
            <table class="w-full min-w-[500px] text-left border-collapse text-sm">
            <thead>
              <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                <th class="py-3.5 px-4">Đề thi / Bài tập</th>
                <th class="py-3.5 px-4">Số câu đúng</th>
                <th class="py-3.5 px-4">Điểm số</th>
                <th class="py-3.5 px-4">Thời gian nộp</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-100">
              ${
                subsDesc.length === 0
                  ? `<tr><td colspan="4" class="py-8 px-4 text-center text-ink-muted text-sm">Em chưa có bài nộp nào. Hãy vào Phòng luyện đề để làm bài đầu tiên nhé!</td></tr>`
                  : subsDesc
                      .map((s) => {
                        const isHidden = Boolean(
                          s.scoreHidden || s.score === null || s.score === undefined
                        );
                        return `
                          <tr class="hover:bg-slate-50/80">
                            <td class="py-3 px-4 font-bold text-ink-navy">${escapeHtml(s.examTitle)}</td>
                            <td class="py-3 px-4 text-ink-muted tabular-nums">${
                              isHidden ? `—/${s.total}` : `${s.correctCount}/${s.total}`
                            }</td>
                            <td class="py-3 px-4">
                              ${
                                isHidden
                                  ? `<span class="px-2.5 py-1 rounded-full text-xs font-extrabold bg-amber-50 text-amber-800">Chờ công bố</span>`
                                  : `<span class="px-2.5 py-1 rounded-full text-xs font-extrabold tabular-nums ${
                                      s.score >= 8 ? 'bg-emerald-50 text-emerald-700' : s.score >= 6.5 ? 'bg-amber-50 text-amber-800' : 'bg-rose-50 text-rose-700'
                                    }">${Number(s.score).toFixed(1).replace('.', ',')}</span>`
                              }
                            </td>
                            <td class="py-3 px-4 text-xs text-ink-muted tabular-nums">${escapeHtml(s.submittedAt)}</td>
                          </tr>
                        `;
                      })
                      .join('')
              }
            </tbody>
          </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderStudentPortal() {
    const activeStu = getActiveStudent();
    const stats = getStudentStats(activeStu.code);
    const contentHtml = renderStudentTabContent(stats);
    const navItems = [
      { key: 'home', label: 'Trang chủ', shortLabel: 'Trang chủ', icon: ICONS.home },
      { key: 'materials', label: 'Kho tài liệu', shortLabel: 'Tài liệu', icon: ICONS.doc },
      { key: 'exams', label: 'Phòng luyện đề', shortLabel: 'Luyện đề', icon: ICONS.exam },
      { key: 'courses', label: 'Khóa học', shortLabel: 'Khóa học', icon: ICONS.gradCap },
      { key: 'results', label: 'Kết quả học tập', shortLabel: 'Kết quả', icon: ICONS.chart },
    ];
    const titleMap = {
      home: 'Trang chủ học sinh',
      materials: 'Kho tài liệu lớp',
      exams: appState.examLobbyId ? 'Thông tin đề thi' : 'Phòng luyện đề',
      courses: 'Lộ trình khóa học',
      results: 'Kết quả học tập',
    };

    return renderPortalShell({
      role: 'student',
      navAttr: 'data-nav-tab',
      navItems,
      activeKey: appState.studentTab,
      topTitle: titleMap[appState.studentTab] || 'Cổng học sinh',
      topBadge: activeStu.className ? `Lớp ${activeStu.className}` : 'Chưa phân lớp',
      userLabel: activeStu.code ? `${activeStu.name} · ${activeStu.code}` : activeStu.name || 'Học sinh',
      contentHtml,
    });
  }

  // --- Screen 5: Exam Room ---
  function buildExamAttemptOrders(exam) {
    const questions = Array.isArray(exam?.questions) ? exam.questions : [];
    const total = questions.length;
    const shouldShuffle = Boolean(exam?.shuffleQuestions && exam?.mode !== 'pdf_sheet');
    if (!shouldShuffle || total === 0) {
      return {
        questionOrder: Array.from({ length: total }, (_, i) => i),
        optionOrders: {},
      };
    }

    const passageIdSet = new Set(
      (Array.isArray(exam.passages) ? exam.passages : [])
        .map((p) => String(p?.id || '').trim())
        .filter(Boolean)
    );

    const blocks = [];
    const passageBlockMap = new Map();
    questions.forEach((q, idx) => {
      const pid = String(q?.passageId || '').trim();
      if (pid && (passageIdSet.size === 0 || passageIdSet.has(pid))) {
        if (!passageBlockMap.has(pid)) {
          const grp = [];
          passageBlockMap.set(pid, grp);
          blocks.push(grp);
        }
        passageBlockMap.get(pid).push(idx);
      } else {
        blocks.push([idx]);
      }
    });

    for (let i = blocks.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = blocks[i];
      blocks[i] = blocks[j];
      blocks[j] = tmp;
    }
    const questionOrder = blocks.flat();

    const optionOrders = {};
    questions.forEach((q, origIdx) => {
      const qType = String(q?.type || 'mcq').trim().toLowerCase();
      if (qType === 'mcq') {
        const opts = Array.isArray(q?.options) ? q.options.slice(0, 6) : ['A', 'B', 'C', 'D'];
        if (opts.length >= 2) {
          const order = Array.from({ length: opts.length }, (_, i) => i);
          for (let i = order.length - 1; i > 0; i -= 1) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = order[i];
            order[i] = order[j];
            order[j] = tmp;
          }
          optionOrders[origIdx] = order;
        }
      }
    });

    return { questionOrder, optionOrders };
  }

  function updateExamProctorPillDom(count) {
    const pill = document.getElementById('exam-proctor-pill');
    if (!pill) return;
    pill.textContent = `🛡 Giám sát · Cảnh báo: ${count}`;
    pill.classList.remove('is-warn', 'is-danger');
    if (count >= 3) pill.classList.add('is-danger');
    else if (count >= 1) pill.classList.add('is-warn');
  }

  function attachExamProctorListeners(exam) {
    cleanupExamProctorListeners();
    if (!exam || exam.proctorMode !== 'fullscreen') return;
    if (!appState.activeExam || appState.activeExam.result) return;
    let lastWarnAt = 0;

    const recordViolation = () => {
      if (appState.screen !== 'exam' || !appState.activeExam || appState.activeExam.result) {
        cleanupExamProctorListeners();
        return;
      }
      const now = Date.now();
      if (now - lastWarnAt < 600) return;
      lastWarnAt = now;
      appState.activeExam.proctorWarnings = Number(appState.activeExam.proctorWarnings || 0) + 1;
      const count = appState.activeExam.proctorWarnings;
      persistSession();
      updateExamProctorPillDom(count);
      showToast(
        `Cảnh báo giám sát (${count}): Vui lòng không chuyển tab hoặc rời màn hình làm bài!`,
        'warning'
      );
    };

    const onVisibilityChange = () => {
      if (document.hidden || document.visibilityState === 'hidden') {
        recordViolation();
      }
    };
    const onWindowBlur = () => {
      const activeTag = document.activeElement?.tagName;
      if (activeTag === 'IFRAME') return;
      recordViolation();
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    global.addEventListener('blur', onWindowBlur);
    activeExamProctorCleanup = () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      global.removeEventListener('blur', onWindowBlur);
    };
  }

  function startLabAutoLogoutCountdown() {
    clearLabAutoLogoutTimer();
    const st = appState.activeExam;
    if (!st || !st.result || st.labAutoLogoutCancelled) return;
    const exam = (appState.data?.exams || []).find((e) => e.id === st.examId);
    const isTeacherPreview = Boolean(appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent);
    if (!exam?.computerLabAutoLogout || isTeacherPreview) return;

    st.labAutoLogoutRemaining = 5;
    labAutoLogoutTimerId = setInterval(async () => {
      const cur = appState.activeExam;
      if (!cur || !cur.result || cur.labAutoLogoutCancelled || appState.screen !== 'exam') {
        clearLabAutoLogoutTimer();
        return;
      }
      cur.labAutoLogoutRemaining = Math.max(0, Number(cur.labAutoLogoutRemaining || 0) - 1);
      const secEl = document.getElementById('lab-autologout-seconds');
      if (secEl) secEl.textContent = String(cur.labAutoLogoutRemaining);
      if (cur.labAutoLogoutRemaining <= 0) {
        clearLabAutoLogoutTimer();
        await logoutUser();
      }
    }, 1000);
  }

  function openExamPreEntryModal(exam, onProceed) {
    const needPassword = Boolean(exam?.hasPassword || String(exam?.password || '').trim());
    const needVerify = Boolean(exam?.requireStudentVerify);
    const stu = getActiveStudent();

    const html = `
      <form id="exam-entry-gate-form" class="space-y-4">
        ${
          needVerify
            ? `
              <div class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
                <div class="font-extrabold text-ink-navy text-sm">Xác nhận thông tin thí sinh</div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">Họ và tên:</span><strong class="text-ink-navy">${escapeHtml(stu?.name || appState.currentUser?.name || '')}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">Mã học sinh:</span><strong class="text-ink-navy tabular-nums">${escapeHtml(stu?.code || appState.currentUser?.code || '')}</strong></div>
                <div class="flex justify-between gap-2"><span class="text-ink-muted">Lớp:</span><strong class="text-ink-navy">${escapeHtml(stu?.className || 'Chưa phân lớp')}</strong></div>
                <label class="flex items-start gap-2.5 pt-2 border-t border-slate-200 cursor-pointer select-none">
                  <input type="checkbox" id="exam-verify-checkbox" class="mt-0.5 w-4 h-4 accent-sky-600 cursor-pointer" />
                  <span class="text-xs font-semibold text-ink-navy leading-snug">Em xác nhận đúng họ tên, mã học sinh và lớp của mình để bắt đầu làm bài thi.</span>
                </label>
              </div>
            `
            : ''
        }
        ${
          needPassword
            ? `
              <div>
                <label for="exam-entry-password-input" class="block text-xs font-bold text-ink-muted mb-1.5">Mật khẩu đề thi</label>
                <input
                  id="exam-entry-password-input"
                  type="password"
                  placeholder="Nhập mật khẩu do Cô Mai cung cấp..."
                  class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-sky-500"
                  autocomplete="off"
                />
              </div>
            `
            : ''
        }
        ${
          exam?.proctorMode === 'fullscreen'
            ? `<div class="exam-notice-banner is-warn text-xs">
                 <span>🛡 Đề thi bật giám sát toàn màn hình. Không chuyển tab hoặc rời cửa sổ trong suốt thời gian làm bài.</span>
               </div>`
            : ''
        }
        <div id="exam-entry-gate-error" class="hidden text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3 py-2"></div>
        <div class="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-1">
          <button type="button" id="btn-exam-entry-cancel" class="btn-quiet px-4 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-bold cursor-pointer">Hủy</button>
          <button type="submit" id="btn-exam-entry-confirm" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-xs sm:text-sm font-extrabold cursor-pointer">Xác nhận &amp; Vào thi</button>
        </div>
      </form>
    `;

    openModal('Xác nhận vào phòng thi', html, 'max-w-md');
    const cancelBtn = document.getElementById('btn-exam-entry-cancel');
    if (cancelBtn) cancelBtn.onclick = closeModal;
    const form = document.getElementById('exam-entry-gate-form');
    const pwInput = document.getElementById('exam-entry-password-input');
    const verifyCb = document.getElementById('exam-verify-checkbox');
    const errEl = document.getElementById('exam-entry-gate-error');
    if (pwInput && !isCoarsePointer()) setTimeout(() => pwInput.focus(), 30);

    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        if (needVerify && verifyCb && !verifyCb.checked) {
          if (errEl) {
            errEl.textContent = 'Vui lòng đánh dấu xác nhận thông tin học sinh.';
            errEl.classList.remove('hidden');
          }
          return;
        }
        const pwVal = needPassword ? String(pwInput?.value || '').trim() : '';
        if (needPassword && !pwVal) {
          if (errEl) {
            errEl.textContent = 'Vui lòng nhập mật khẩu đề thi.';
            errEl.classList.remove('hidden');
          }
          pwInput?.focus();
          return;
        }
        closeModal();
        onProceed({ examPassword: pwVal, verifiedStudent: true });
      };
    }
  }

  function openExamPasswordRetryModal(errMsg, auto) {
    openModal(
      'Nhập lại mật khẩu đề thi',
      `
        <form id="exam-password-retry-form" class="space-y-4">
          <p class="text-xs sm:text-sm text-rose-700 font-semibold">${escapeHtml(
            errMsg || 'Mật khẩu đề thi không chính xác.'
          )}</p>
          <div>
            <label for="exam-retry-password-input" class="block text-xs font-bold text-ink-muted mb-1.5">Mật khẩu đề thi</label>
            <input
              id="exam-retry-password-input"
              type="password"
              placeholder="Nhập đúng mật khẩu để nộp bài..."
              class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm font-semibold focus:outline-none focus:border-sky-500"
              autocomplete="off"
              required
            />
          </div>
          <div class="flex justify-end gap-2.5">
            <button type="button" id="btn-exam-retry-cancel" class="btn-quiet px-4 py-2.5 min-h-[42px] rounded-xl text-xs font-bold cursor-pointer">Đóng</button>
            <button type="submit" id="btn-exam-retry-submit" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-xs font-extrabold cursor-pointer">Xác nhận &amp; Nộp bài</button>
          </div>
        </form>
      `,
      'max-w-sm'
    );
    const cancelBtn = document.getElementById('btn-exam-retry-cancel');
    if (cancelBtn) cancelBtn.onclick = closeModal;
    const form = document.getElementById('exam-password-retry-form');
    const pwEl = document.getElementById('exam-retry-password-input');
    if (pwEl && !isCoarsePointer()) setTimeout(() => pwEl.focus(), 30);
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const nextPw = String(pwEl?.value || '').trim();
        if (!nextPw) {
          pwEl?.focus();
          return;
        }
        if (appState.activeExam) {
          appState.activeExam.examPassword = nextPw;
          persistSession();
        }
        closeModal();
        submitActiveExam(auto);
      };
    }
  }

  function startExamTimer() {
    if (!appState.activeExam) return;
    if (appState.activeExam.timerId) {
      clearInterval(appState.activeExam.timerId);
      appState.activeExam.timerId = null;
    }
    if (appState.activeExam.result || appState.activeExam.unlimitedTime || appState.activeExam.remainingSec === null) {
      return;
    }

    appState.activeExam.timerId = setInterval(() => {
      if (!appState.activeExam || appState.activeExam.result) return;
      appState.activeExam.remainingSec -= 1;
      persistSession();
      const clockEl = document.getElementById('exam-countdown');
      if (clockEl) clockEl.textContent = formatSeconds(appState.activeExam.remainingSec);
      if (appState.activeExam.remainingSec <= 0) {
        submitActiveExam(true);
      }
    }, 1000);
  }

  function enterActiveExamRoom(exam, opts = {}) {
    clearLabAutoLogoutTimer();
    if (appState.activeExam && appState.activeExam.timerId) {
      clearInterval(appState.activeExam.timerId);
    }
    cleanupExamProctorListeners();

    const { questionOrder, optionOrders } = buildExamAttemptOrders(exam);
    const rawDur = exam.durationMinutes;
    const hasExplicitDur = rawDur !== undefined && rawDur !== null && rawDur !== '';
    const durMin = hasExplicitDur ? Number(rawDur) : 15;
    const unlimitedTime = Number.isFinite(durMin) && durMin <= 0;
    const remainingSec = unlimitedTime ? null : (Number.isFinite(durMin) && durMin > 0 ? durMin : 15) * 60;

    appState.screen = 'exam';
    appState.examShowQMap = isWideExamLayout();
    appState.activeExam = {
      examId: exam.id,
      answers: {},
      flagged: {},
      currentQ: 0,
      remainingSec,
      unlimitedTime,
      questionOrder,
      optionOrders,
      examPassword: String(opts.examPassword || ''),
      proctorWarnings: 0,
      startedAtMs: Date.now(),
      labAutoLogoutRemaining: 5,
      labAutoLogoutCancelled: false,
      timerId: null,
      result: null,
      submitting: false,
    };

    if (!unlimitedTime) startExamTimer();
    if (exam.proctorMode === 'fullscreen') {
      try {
        if (
          document.documentElement &&
          typeof document.documentElement.requestFullscreen === 'function' &&
          !document.fullscreenElement
        ) {
          Promise.resolve(document.documentElement.requestFullscreen()).catch(() => {});
        }
      } catch (_) {}
      attachExamProctorListeners(exam);
    }
    persistSession();
    render();
    scrollTopInstant();
  }

  function startExam(examId, opts = {}) {
    const exam = (appState.data?.exams || []).find((e) => e.id === examId);
    if (!exam) return;
    const activeStu = getActiveStudent();
    const stats = getStudentStats(activeStu?.code);
    const entryInfo = getExamEntryStatus(exam, stats.submissions);

    if (!entryInfo.canEnter) {
      showToast(entryInfo.blockReason || 'Hiện không thể vào làm đề thi này.', 'warning');
      return;
    }

    const needPassword = Boolean(entryInfo.hasPassword && !entryInfo.isTeacherPreview);
    const needVerify = Boolean(exam.requireStudentVerify && !entryInfo.isTeacherPreview);
    if (!opts.skipGate && (needPassword || needVerify)) {
      openExamPreEntryModal(exam, (gateData) => {
        enterActiveExamRoom(exam, gateData);
      });
      return;
    }

    enterActiveExamRoom(exam, opts);
  }

  function formatSeconds(sec) {
    if (sec === null || sec === undefined) return '∞';
    const s = Math.max(0, sec);
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  }

  async function submitActiveExam(auto = false) {
    const state = appState.activeExam;
    if (!state || state.result || state.submitting) return;
    state.submitting = true;
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
    stopSpeech();

    const exam = (appState.data?.exams || []).find((e) => e.id === state.examId);
    if (!exam) {
      state.submitting = false;
      return;
    }

    const activeStu = getActiveStudent();
    const durationSeconds = state.startedAtMs
      ? Math.max(0, Math.round((Date.now() - state.startedAtMs) / 1000))
      : state.unlimitedTime || state.remainingSec === null
      ? 0
      : Math.max(0, (Number(exam.durationMinutes || 15) * 60) - Number(state.remainingSec || 0));

    try {
      const res = await fetch('/api/submit', {
        method: 'POST',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({
          examId: exam.id,
          answers: state.answers,
          studentCode: activeStu?.code || appState.currentUser?.code,
          examPassword: state.examPassword || '',
          proctorWarnings: Number(state.proctorWarnings || 0),
          durationSeconds,
        }),
      });
      if (res.status === 401) {
        state.submitting = false;
        cleanupExamProctorListeners();
        resetAuthState();
        render();
        showToast('Phiên đăng nhập đã hết hạn, vui lòng đăng nhập lại.', 'error');
        return;
      }
      const json = await res.json();
      if (!res.ok || !json.ok) {
        state.submitting = false;
        if (res.status === 403 && String(json.error || '').toLowerCase().includes('mật khẩu')) {
          if (!auto && !state.unlimitedTime && state.remainingSec > 0) startExamTimer();
          openExamPasswordRetryModal(json.error, auto);
          return;
        }
        showToast(json.error || 'Nộp bài thất bại, vui lòng thử lại.', 'error');
        if (!auto && !state.unlimitedTime && state.remainingSec > 0) startExamTimer();
        return;
      }

      cleanupExamProctorListeners();
      try {
        if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
          Promise.resolve(document.exitFullscreen()).catch(() => {});
        }
      } catch (_) {}

      state.submitting = false;
      if (json.submission) {
        appState.data.submissions = appState.data.submissions || [];
        appState.data.submissions.push(json.submission);
      }
      const scoreHidden = Boolean(json.result?.scoreHidden || json.result?.revealScore === false);
      state.result = {
        score: scoreHidden ? null : Number(json.result?.score || 0),
        correctCount: scoreHidden ? null : Number(json.result?.correctCount || 0),
        total: Number(json.result?.total || 0),
        revealScore: !scoreHidden,
        scoreHidden,
        revealAnswers: Boolean(json.result?.revealAnswers),
        details: json.result?.details || [],
        proctorWarnings: Number(json.result?.proctorWarnings ?? state.proctorWarnings ?? 0),
        durationSeconds: Number(json.result?.durationSeconds ?? durationSeconds),
        auto,
      };
      state.resultView = 'summary';
      state.resultMenuOpen = false;
      state.labAutoLogoutRemaining = 5;
      state.labAutoLogoutCancelled = false;
      persistSession();
      await loadState();
      const linkedMatches = [];
      (appState.data?.courses || []).forEach((rawC) => {
        const nc = normalizeCourseStructure(rawC);
        nc.units.forEach((u) => {
          (u.items || []).forEach((it) => {
            if (it.type === 'exam' && it.examId === exam.id) {
              linkedMatches.push({ courseId: nc.id, itemId: it.id });
            }
          });
        });
      });
      if (appState.courseExamReturnContext?.courseId && appState.courseExamReturnContext?.itemId) {
        const ctx = appState.courseExamReturnContext;
        if (!linkedMatches.some((m) => m.courseId === ctx.courseId && m.itemId === ctx.itemId)) {
          linkedMatches.push({ courseId: ctx.courseId, itemId: ctx.itemId });
        }
        appState.courseExamReturnContext = null;
      }
      if (exam.autoSyncCourseProgress !== false) {
        const syncScore = scoreHidden ? null : state.result.score;
        for (const m of linkedMatches) {
          applyLocalCourseProgressPatch(m.courseId, {
            itemId: m.itemId,
            pct: 100,
            completed: true,
            score: syncScore,
          });
          if (appState.sessionToken) {
            try {
              await fetch('/api/course/progress', {
                method: 'POST',
                headers: authHeaders({ 'Content-Type': 'application/json' }),
                body: JSON.stringify({
                  courseId: m.courseId,
                  itemId: m.itemId,
                  pct: 100,
                  completed: true,
                  score: syncScore,
                }),
              });
            } catch (_) {}
          }
        }
      }
      render();
      scrollTopInstant();
      startLabAutoLogoutCountdown();
      showToast(
        auto
          ? 'Đã hết thời gian! Hệ thống tự động nộp bài.'
          : scoreHidden
          ? 'Nộp bài thành công! Kết quả đang chờ giáo viên công bố.'
          : `Nộp bài thành công! Điểm của em: ${formatScore(state.result.score)}/10`,
        'success'
      );
    } catch (_) {
      state.submitting = false;
      showToast('Mất kết nối máy chủ khi nộp bài. Vui lòng thử lại.', 'error');
      if (!auto && !state.unlimitedTime && state.remainingSec > 0) startExamTimer();
    }
  }

  function renderConfettiLayer() {
    if (readUserSettings().reducedMotion) return '';
    const pieces = Array.from({ length: 24 }, (_, idx) => {
      const left = ((idx * 4.2 + 3) % 94).toFixed(1);
      const delay = ((idx % 6) * 0.14).toFixed(2);
      const dur = (2.2 + (idx % 4) * 0.35).toFixed(2);
      return `<span class="confetti-piece" style="left:${left}%;top:0;animation-delay:${delay}s;animation-duration:${dur}s;"></span>`;
    }).join('');
    return `<div class="confetti-layer pointer-events-none" style="position:absolute;inset:0;height:185px;z-index:20;" aria-hidden="true">${pieces}</div>`;
  }

  function renderExamTopNav() {
    const stu = getActiveStudent();
    const state = appState.activeExam;
    const exam = (appState.data?.exams || []).find((e) => e.id === state?.examId);
    const total = exam?.questions?.length || 0;
    const answeredCount = getAnsweredQuestionCount(state);
    const isFinished = Boolean(state?.result);
    const allowLeaderboard = exam?.showLeaderboard !== false;

    if (isFinished) {
      const menuOpen = Boolean(state?.resultMenuOpen);
      return `
        <header id="exam-topbar" class="eresult-topbar">
          <div class="eresult-topbar-inner">
            <button type="button" id="brand-home-btn" class="eresult-brand-btn" aria-label="Ms. Mai Huynh English — Trang chủ cổng lớp học">
              <img src="/assets/logo-mai.png" alt="Ms. Mai Huynh English" class="eresult-brand-logo" />
              <span class="eresult-brand-text">
                <span class="eresult-brand-title">Ms. Mai Huynh</span>
                <span class="eresult-brand-sub">English</span>
              </span>
            </button>

            <button type="button" id="btn-exam-back-dash" class="eresult-home-pill hidden md:inline-flex">
              <span aria-hidden="true">←</span>
              <span>Về trang chủ</span>
            </button>

            <div class="relative md:hidden">
              <button type="button" id="btn-eresult-mobile-menu" class="eresult-menu-btn" aria-label="Mở menu kết quả" aria-expanded="${menuOpen ? 'true' : 'false'}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" class="w-5 h-5" aria-hidden="true">
                  <line x1="4" y1="7" x2="20" y2="7" />
                  <line x1="4" y1="12" x2="20" y2="12" />
                  <line x1="4" y1="17" x2="20" y2="17" />
                </svg>
              </button>
              ${
                menuOpen
                  ? `
                <div id="eresult-mobile-dropdown" class="eresult-mobile-dropdown" role="menu">
                  <button type="button" data-eresult-home="1" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">←</span>
                    <span>Về trang chủ</span>
                  </button>
                  ${
                    allowLeaderboard
                      ? `<button type="button" data-eresult-lb="${escapeHtml(exam?.id || '')}" class="eresult-dropdown-item" role="menuitem">
                           <span aria-hidden="true">${ICONS.trophy}</span>
                           <span>Xem bảng xếp hạng</span>
                         </button>`
                      : ''
                  }
                  <button type="button" data-start-exam="${escapeHtml(exam?.id || '')}" class="eresult-dropdown-item" role="menuitem">
                    <span aria-hidden="true">↻</span>
                    <span>Làm lại đề này</span>
                  </button>
                </div>
              `
                  : ''
              }
            </div>
          </div>
        </header>
      `;
    }

    const pw = Number(state?.proctorWarnings || 0);
    const pwCls = pw >= 3 ? 'is-danger' : pw >= 1 ? 'is-warn' : '';
    const countdownLabel =
      state?.unlimitedTime || state?.remainingSec === null
        ? '∞ Không giới hạn'
        : formatSeconds(state?.remainingSec || 0);

    return `
      <header id="exam-topbar" class="sticky top-0 z-30 bg-white border-b border-slate-200">
        <div class="exam-topbar-inner max-w-6xl mx-auto px-3 sm:px-6 py-1.5 md:py-0 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 gap-y-1.5 md:gap-3">
          <div class="exam-topbar-brand order-1 flex items-center gap-2 sm:gap-3 min-w-0 flex-1 py-0">
            ${renderBrandLockup({ compactExam: true })}
            <div class="h-6 w-px bg-slate-200 hidden sm:block shrink-0"></div>
            <div class="min-w-0 flex-1">
              <div class="text-xs sm:text-sm font-extrabold text-ink-navy font-display line-clamp-2 sm:truncate leading-tight">${escapeHtml(exam?.title || 'Phòng làm bài thi')}</div>
              <div class="text-xs text-ink-muted truncate">${escapeHtml(stu.code ? `${stu.name} · ${stu.code}` : stu.name || 'Học sinh')}</div>
            </div>
          </div>

          <div class="exam-topbar-actions order-3 md:order-2 w-full md:w-auto flex flex-wrap items-center justify-between md:justify-end gap-1.5 sm:gap-2 shrink-0">
            ${
              exam?.proctorMode === 'fullscreen'
                ? `<span id="exam-proctor-pill" class="exam-proctor-pill ${pwCls}" title="Giám sát chuyển tab">🛡 Giám sát · Cảnh báo: ${pw}</span>`
                : ''
            }
            <div class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl bg-slate-50 border border-slate-200 text-ink-navy font-extrabold text-xs sm:text-sm inline-flex items-center gap-1.5 tabular-nums shrink-0">
              ${ICONS.clock}
              <span id="exam-countdown">${countdownLabel}</span>
            </div>
            <button type="button" id="btn-toggle-qmap" class="px-2.5 sm:px-3 py-1.5 min-h-[36px] rounded-xl border text-xs font-bold tabular-nums inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 ${
              !isWideExamLayout() && appState.examShowQMap
                ? 'bg-sky-50 border-sky-400 text-brand-red'
                : 'bg-white border-slate-200 text-ink-navy hover:border-sky-300'
            }">
              Câu ${answeredCount}/${total}
            </button>
            <button type="button" id="btn-submit-exam" class="btn-cobalt px-3 sm:px-4 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0">
              ${ICONS.send}
              <span>Nộp bài</span>
            </button>
          </div>

          <button type="button" id="btn-exit-exam" class="exam-topbar-exit order-2 md:order-3 btn-quiet px-3 py-1.5 sm:py-2 min-h-[36px] rounded-xl text-xs font-bold whitespace-nowrap inline-flex items-center justify-center cursor-pointer shrink-0">
            Thoát
          </button>
        </div>
      </header>
    `;
  }

  function renderExamRoom() {
    const state = appState.activeExam;
    const exam = (appState.data?.exams || []).find((e) => e.id === state?.examId);
    if (!exam) return '';

    const questions = Array.isArray(exam.questions) ? exam.questions : [];
    const total = questions.length;
    const answeredCount = getAnsweredQuestionCount(state);
    const allowLeaderboard = exam.showLeaderboard !== false;

    if (state.result) {
      const r = state.result;
      const details = Array.isArray(r.details) ? r.details : [];
      const totalCount = Number(r.total || details.length || total || 0);
      const isScoreHidden = Boolean(r.scoreHidden || r.revealScore === false);
      const correctCount = Number(r.correctCount || 0);
      const answeredInStateCount = getAnsweredQuestionCount(state);
      const unansweredCount =
        details.length > 0
          ? details.filter((d) => {
              if (String(d.type || '').toLowerCase() === 'tf_group' && Array.isArray(d.statementDetails)) {
                return !d.statementDetails.some((s) => String(s.picked || '').trim());
              }
              return !String(d.chosen ?? d.picked ?? '').trim();
            }).length
          : Math.max(0, totalCount - answeredInStateCount);
      const wrongCount = Math.max(0, totalCount - correctCount - unansweredCount);
      const scoreFormatted = isScoreHidden ? '—' : Number(r.score || 0).toFixed(1).replace('.', ',');
      const resultView = state.resultView === 'answers' ? 'answers' : 'summary';
      const isTeacherPreview = Boolean(appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent);
      const showLabLogoutBanner = Boolean(exam.computerLabAutoLogout && !isTeacherPreview && !state.labAutoLogoutCancelled);

      if (resultView === 'answers') {
        const statusIconCheck = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><polyline points="20 6 9 17 4 12" /></svg>`;
        const statusIconCross = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>`;
        const statusIconMinus = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" class="w-3.5 h-3.5" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12" /></svg>`;

        return `
          <div class="eresult-stage is-answers">
            <div class="eresult-answers-wrap">
              <button type="button" id="btn-eresult-back-summary" class="eresult-back-link">
                <span aria-hidden="true">←</span>
                <span>Quay lại kết quả</span>
              </button>

              <h1 class="eresult-answers-heading">Đáp án &amp; lời giải</h1>
              <p class="eresult-answers-sub tabular-nums">
                ${
                  isScoreHidden
                    ? `Bài làm gồm ${totalCount} câu · Điểm đang chờ giáo viên công bố`
                    : `Điểm của em: ${escapeHtml(scoreFormatted)} · Đúng ${correctCount}/${totalCount} câu`
                }
              </p>

              ${
                !r.revealAnswers
                  ? `<div class="eresult-locked-card">
                      <b>Cô Mai đang tạm khóa đáp án chi tiết</b> để các bạn khác trong lớp hoàn thành bài thi. Khi cô mở khóa đáp án, em sẽ xem được từng câu đúng/sai và lời giải tại mục <b>Đề thi</b>.
                    </div>`
                  : `<div class="eresult-q-list">
                      ${details
                        .map((d, i) => {
                          const dType = String(d.type || '').toLowerCase();
                          const isRight = Boolean(d.isRight ?? d.isCorrect);
                          const qText = String(d.question ?? d.q ?? '').trim();
                          const expText = String(d.explanation ?? '').trim();

                          if (dType === 'tf_group' && Array.isArray(d.statementDetails)) {
                            const subList = d.statementDetails;
                            const subRight = Number(d.correctSubCount || 0);
                            const subTotal = Number(d.totalSubCount || subList.length || 0);
                            const anyPicked = subList.some((s) => String(s.picked || '').trim());
                            const isPartial = anyPicked && subRight > 0 && !isRight;
                            const isUnanswered = !anyPicked;
                            const badgeCls = isRight
                              ? 'is-correct'
                              : isUnanswered
                              ? 'is-unanswered'
                              : isPartial
                              ? 'is-partial'
                              : 'is-wrong';
                            const badgeSvg = isRight ? statusIconCheck : isUnanswered ? statusIconMinus : statusIconCross;
                            const ptsTotal = Number(d.points || 0);
                            const ptsEarned = Number(d.earnedPoints || 0);
                            const ptsSummary =
                              ptsTotal > 0
                                ? ` · +${ptsEarned.toFixed(2).replace(/\.?0+$/, '').replace('.', ',')}/${ptsTotal
                                    .toFixed(2)
                                    .replace(/\.?0+$/, '')
                                    .replace('.', ',')}đ`
                                : '';
                            const subLabels = getTfGroupDisplayLabels({ question: qText, statements: subList });
                            const subItemsHtml = subList
                              .map((sub) => {
                                const subOk = Boolean(sub.isCorrect);
                                const subPickedLabel = formatTfGroupChoiceLabel(
                                  sub.picked,
                                  subLabels.trueLabel,
                                  subLabels.falseLabel
                                );
                                const subCorrectLabel = formatTfGroupChoiceLabel(
                                  sub.correct,
                                  subLabels.trueLabel,
                                  subLabels.falseLabel
                                );
                                return `
                                  <li class="eresult-tfg-item ${subOk ? 'is-right' : 'is-wrong'}">
                                    <span class="eresult-tfg-key">${escapeHtml(String(sub.key || 'a'))})</span>
                                    <span class="eresult-tfg-text">${formatExamQuestionHtml(String(sub.text || ''))}</span>
                                    <span class="eresult-tfg-ans">
                                      ${
                                        subOk
                                          ? `<strong class="eresult-ans-correct">${escapeHtml(subPickedLabel)} ✓</strong>`
                                          : sub.picked
                                          ? `<span class="eresult-ans-wrong">${escapeHtml(subPickedLabel)}</span> · Đúng: <strong class="eresult-ans-correct">${escapeHtml(subCorrectLabel)}</strong>`
                                          : `<span>Chưa chọn</span> · Đúng: <strong class="eresult-ans-correct">${escapeHtml(subCorrectLabel)}</strong>`
                                      }
                                    </span>
                                  </li>
                                `;
                              })
                              .join('');
                            return `
                              <article class="eresult-q-card">
                                <span class="eresult-status-icon ${badgeCls}" aria-label="${
                                  isRight ? 'Đúng' : isUnanswered ? 'Chưa làm' : 'Đúng một phần / Sai'
                                }">${badgeSvg}</span>
                                <div class="eresult-q-body">
                                  <h2 class="eresult-q-title">Câu ${i + 1}. ${formatExamQuestionHtml(qText)}</h2>
                                  <p class="eresult-q-choice">Đúng <strong class="${isRight ? 'eresult-ans-correct' : ''}">${subRight}/${subTotal} ý</strong>${ptsSummary}</p>
                                  <ul class="eresult-tfg-list">${subItemsHtml}</ul>
                                  ${
                                    expText
                                      ? `<p class="eresult-q-explain">Lời giải: ${escapeHtml(expText)}</p>`
                                      : ''
                                  }
                                </div>
                              </article>
                            `;
                          }

                          const qObj =
                            questions.find(
                              (q, qIdx) =>
                                q && d.id !== undefined && q.id !== undefined ? String(q.id) === String(d.id) : qIdx === i
                            ) || questions[i];
                          const chosen = String(d.chosen ?? d.picked ?? '').trim();
                          const isUnanswered = !chosen;
                          const correctAns = String(d.correct ?? '').trim();
                          const chosenDisplay = formatExamReviewChoiceText(chosen, qObj);
                          const correctDisplay = formatExamReviewChoiceText(correctAns, qObj);
                          const badgeCls = isRight
                            ? 'is-correct'
                            : isUnanswered
                            ? 'is-unanswered'
                            : 'is-wrong';
                          const badgeSvg = isRight
                            ? statusIconCheck
                            : isUnanswered
                            ? statusIconMinus
                            : statusIconCross;
                          const choiceHtml = isRight
                            ? `Em chọn: <strong class="eresult-ans-correct">${escapeHtml(chosenDisplay)}</strong>`
                            : isUnanswered
                            ? `Em chưa trả lời · Đáp án đúng: <strong class="eresult-ans-correct">${escapeHtml(correctDisplay)}</strong>`
                            : `Em chọn: <strong class="eresult-ans-wrong">${escapeHtml(chosenDisplay)}</strong> · Đáp án đúng: <strong class="eresult-ans-correct">${escapeHtml(correctDisplay)}</strong>`;
                          return `
                            <article class="eresult-q-card">
                              <span class="eresult-status-icon ${badgeCls}" aria-label="${
                                isRight ? 'Đúng' : isUnanswered ? 'Chưa làm' : 'Sai'
                              }">${badgeSvg}</span>
                              <div class="eresult-q-body">
                                <h2 class="eresult-q-title">Câu ${i + 1}. ${formatExamQuestionHtml(qText)}</h2>
                                <p class="eresult-q-choice">${choiceHtml}</p>
                                ${
                                  expText
                                    ? `<p class="eresult-q-explain">Lời giải: ${escapeHtml(expText)}</p>`
                                    : ''
                                }
                              </div>
                            </article>
                          `;
                        })
                        .join('')}
                    </div>`
              }
            </div>
          </div>
        `;
      }

      const labBannerHtml = showLabLogoutBanner
        ? `
          <div id="lab-autologout-banner" class="exam-notice-banner is-lab mb-5 text-left">
            <span class="text-xs sm:text-sm font-bold">
              🖥️ Chế độ phòng máy: Tự động đăng xuất sau <strong id="lab-autologout-seconds" class="tabular-nums">${Math.max(0, Number(state.labAutoLogoutRemaining ?? 5))}</strong>s để bảo vệ tài khoản.
            </span>
            <button type="button" id="btn-cancel-lab-autologout" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">
              Hủy đăng xuất
            </button>
          </div>
        `
        : '';

      return `
        <div class="eresult-stage is-summary">
          ${!isScoreHidden && r.score >= 8.0 ? renderConfettiLayer() : ''}
          <section class="eresult-card" aria-label="Kết quả bài thi">
            <div class="eresult-eyebrow">ĐÃ HOÀN THÀNH BÀI THI</div>
            <h1 class="eresult-exam-title">${escapeHtml(exam.title)}</h1>

            ${
              isScoreHidden
                ? `
                  <div class="exam-notice-banner is-warn my-5 text-left justify-start" id="exam-score-pending-card">
                    <div>
                      <div class="font-extrabold text-sm">Điểm số đang chờ công bố</div>
                      <div class="text-xs mt-1 opacity-90">
                        ${
                          exam.revealScoreMode === 'after_close'
                            ? 'Cô Mai đã cài đặt công bố điểm sau khi hết hạn làm bài. Kết quả sẽ hiển thị khi đề thi đóng.'
                            : 'Cô Mai đã tắt hiển thị điểm tự động cho đề thi này. Bài làm của em đã được lưu an toàn.'
                        }
                      </div>
                    </div>
                  </div>
                  <p class="eresult-breakdown tabular-nums">
                    <span>Đã nộp bài gồm <strong>${totalCount} câu hỏi</strong></span>
                  </p>
                `
                : `
                  <div class="eresult-score-row" aria-label="Điểm số ${escapeHtml(scoreFormatted)} trên 10">
                    <span class="eresult-score-val">${escapeHtml(scoreFormatted)}</span>
                    <span class="eresult-score-denom">/10</span>
                  </div>

                  <p class="eresult-breakdown tabular-nums">
                    <strong>Đúng ${correctCount}/${totalCount} câu</strong>
                    <span class="eresult-dot-sep">·</span>
                    <span>Sai ${wrongCount}</span>
                    <span class="eresult-dot-sep">·</span>
                    <span>Chưa làm ${unansweredCount}</span>
                  </p>
                `
            }

            ${labBannerHtml}

            <div class="eresult-actions">
              ${
                !isScoreHidden || r.revealAnswers
                  ? `<button type="button" id="btn-eresult-view-answers" class="eresult-btn-primary">
                       Xem đáp án
                     </button>`
                  : `<button type="button" id="btn-exam-back-dash-secondary" data-eresult-home="1" class="eresult-btn-primary">
                       Về trang chủ
                     </button>`
              }
              ${
                allowLeaderboard
                  ? `<button type="button" id="btn-result-to-leaderboard" data-exam-id="${escapeHtml(exam.id)}" class="eresult-btn-outline">
                       <span class="eresult-trophy-icon" aria-hidden="true">${ICONS.trophy}</span>
                       <span>Xem bảng xếp hạng</span>
                     </button>`
                  : ''
              }
            </div>
          </section>
          ${
            allowLeaderboard
              ? `<div class="eresult-leaderboard-wrap">${renderExamLeaderboardPanel(exam)}</div>`
              : ''
          }
        </div>
      `;
    }

    const questionOrder =
      Array.isArray(state.questionOrder) && state.questionOrder.length === total
        ? state.questionOrder
        : Array.from({ length: total }, (_, i) => i);
    const optionOrders = state.optionOrders && typeof state.optionOrders === 'object' ? state.optionOrders : {};
    const passages = Array.isArray(exam.passages) ? exam.passages : [];
    const passageMap = new Map(passages.filter((p) => p && p.id).map((p) => [String(p.id), p]));

    const wideExam = isWideExamLayout();
    const useStickyAside = wideExam && exam.mode !== 'pdf_sheet';
    const qMapPanelHtml = `
      <div id="exam-qmap-panel" class="${exam.mode === 'pdf_sheet' ? 'max-w-6xl mx-auto mb-4' : useStickyAside ? '' : 'max-w-3xl mx-auto mb-4'} surface-panel p-4 sm:p-5">
        <div class="flex items-start justify-between gap-2 mb-3">
          <div class="flex flex-wrap items-center justify-between gap-2 flex-1 min-w-0">
            <div class="text-sm font-extrabold text-ink-navy font-display">Bảng câu hỏi (<span id="qmap-answered-count">${answeredCount}</span>/${total})</div>
            <div class="exam-qmap-legend flex flex-wrap items-center gap-3 text-xs text-ink-muted tabular-nums">
              <span class="whitespace-nowrap"><span class="inline-block w-2.5 h-2.5 rounded bg-brand-red align-middle mr-1"></span>Đã làm</span>
              <span class="whitespace-nowrap"><span class="inline-block w-2.5 h-2.5 rounded bg-amber-300 align-middle mr-1"></span>Đánh dấu</span>
              <span class="whitespace-nowrap"><span class="inline-block w-2.5 h-2.5 rounded border border-slate-300 bg-white align-middle mr-1"></span>Chưa làm</span>
            </div>
          </div>
          ${
            useStickyAside
              ? ''
              : '<button type="button" id="btn-close-qmap" class="md:hidden w-9 h-9 min-h-[36px] rounded-full bg-slate-100 text-ink-navy font-bold inline-flex items-center justify-center shrink-0 cursor-pointer" aria-label="Đóng bảng câu hỏi">✕</button>'
          }
        </div>
        <div class="flex flex-wrap gap-2">
          ${questionOrder
            .map((origIdx, dispIdx) => {
              const qObj = questions[origIdx];
              let cls = '';
              if (state.flagged?.[origIdx]) {
                cls = 'flagged';
              } else if (String(qObj?.type || 'mcq').toLowerCase() === 'tf_group') {
                const prog = getTfGroupAnswerProgress(qObj, state.answers?.[origIdx]);
                cls = prog.complete ? 'answered' : prog.partial ? 'is-partial' : '';
              } else {
                const hasAns = String(state.answers?.[origIdx] ?? '').trim() !== '';
                cls = hasAns ? 'answered' : '';
              }
              return `<button type="button" data-jump-q="${dispIdx}" data-qmap-orig="${origIdx}" class="palette-btn ${cls}">${dispIdx + 1}</button>`;
            })
            .join('')}
        </div>
      </div>
    `;
    const qMapDrawer =
      !useStickyAside && appState.examShowQMap
        ? `
        <div class="qmap-sheet-wrap">
          <div id="exam-qmap-backdrop" class="qmap-backdrop"></div>
          ${qMapPanelHtml}
        </div>
      `
        : '';

    const audioInlineBar =
      exam.audioUrl || exam.ttsAudioScript
        ? `
      <div class="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div class="text-xs font-bold text-brand-red">File nghe Tiếng Anh (Listening Audio)</div>
        ${
          exam.audioUrl
            ? `<audio controls class="w-full max-w-full h-10"><source src="${escapeHtml(exam.audioUrl)}" /></audio>`
            : `<div class="flex flex-wrap items-center gap-2">
                <button type="button" id="btn-play-exam-tts" class="btn-cobalt px-3.5 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer">
                  ${ICONS.play} <span>Phát Audio Đề nghe</span>
                </button>
                <button type="button" id="btn-stop-exam-tts" class="btn-quiet px-3 py-1.5 min-h-[36px] rounded-xl text-xs font-bold inline-flex items-center justify-center cursor-pointer">
                  Dừng
                </button>
              </div>`
        }
      </div>
    `
        : '';

    const hasFillOrTf = questions.some((q) => ['fill', 'tf', 'tf_group'].includes(String(q?.type || 'mcq').toLowerCase()));
    const sectionBanner = `
      <div class="exam-section-header">
        ${
          exam.hideGroupTitles
            ? ''
            : `<div class="text-xs sm:text-sm font-extrabold text-brand-red uppercase tracking-wide font-display">
                 ${hasFillOrTf ? 'BÀI THI TRỰC TUYẾN' : 'PHẦN I. TRẮC NGHIỆM NHIỀU PHƯƠNG ÁN LỰA CHỌN'}
               </div>`
        }
        <p class="text-xs sm:text-sm text-ink-muted ${exam.hideGroupTitles ? '' : 'mt-1'}">
          Thí sinh hoàn thành từ câu 1 đến câu ${total}.${exam.shuffleQuestions && exam.mode !== 'pdf_sheet' ? ' Thứ tự câu hỏi và đáp án đã được trộn cho lượt làm này.' : ''}
        </p>
        ${audioInlineBar}
      </div>
    `;

    let lastPassageId = '';
    const questionCards = questionOrder
      .map((origIdx, dispIdx) => {
        const q = questions[origIdx];
        if (!q) return '';

        const pid = String(q.passageId || '').trim();
        const passage = pid ? passageMap.get(pid) : null;
        let passageHtml = '';
        if (passage && pid !== lastPassageId) {
          lastPassageId = pid;
          passageHtml = `
            <div class="exam-passage-box">
              ${
                !exam.hideGroupTitles && passage.title
                  ? `<div class="exam-passage-head">
                       <span class="exam-passage-badge">Đoạn văn / Ngữ cảnh</span>
                       <h3 class="exam-passage-title">${escapeHtml(passage.title)}</h3>
                     </div>`
                  : ''
              }
              <div class="exam-passage-body">${formatExamPassageHtml(passage.content || '')}</div>
              ${
                passage.imageUrl
                  ? `<img src="${escapeHtml(passage.imageUrl)}" alt="Hình minh họa đoạn văn" class="exam-q-media-img" />`
                  : ''
              }
              ${
                passage.audioUrl
                  ? `<div class="exam-q-media-audio"><audio controls><source src="${escapeHtml(passage.audioUrl)}" /></audio></div>`
                  : ''
              }
            </div>
          `;
        } else if (!pid) {
          lastPassageId = '';
        }

        const qType = String(q.type || 'mcq').trim().toLowerCase();
        const isFlagged = Boolean(state.flagged?.[origIdx]);
        const qPoints = Number(q.points);
        const pointsPill =
          Number.isFinite(qPoints) && qPoints > 0 && !exam.hideGroupTitles
            ? `<span class="text-xs font-bold text-ink-muted tabular-nums">(${String(qPoints).replace('.', ',')}đ)</span>`
            : '';

        const mediaHtml = `
          ${
            q.imageUrl
              ? `<img src="${escapeHtml(q.imageUrl)}" alt="Hình minh họa câu ${dispIdx + 1}" class="exam-q-media-img" />`
              : ''
          }
          ${
            q.audioUrl
              ? `<div class="exam-q-media-audio">
                   <span class="text-xs font-bold text-ink-muted">Audio câu ${dispIdx + 1}</span>
                   <audio controls><source src="${escapeHtml(q.audioUrl)}" /></audio>
                 </div>`
              : ''
          }
        `;

        let controlHtml = '';
        if (qType === 'fill') {
          const typedVal = String(state.answers?.[origIdx] ?? '');
          controlHtml = `
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Điền câu trả lời ngắn gọn vào ô bên dưới</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div>
              <label for="exam-fill-${origIdx}" class="sr-only">Trả lời câu ${dispIdx + 1}</label>
              <input
                id="exam-fill-${origIdx}"
                type="text"
                data-fill-q="${origIdx}"
                data-display-idx="${dispIdx}"
                value="${escapeHtml(typedVal)}"
                placeholder="Nhập đáp án của em..."
                class="exam-fill-input"
                autocomplete="off"
              />
            </div>
          `;
        } else if (qType === 'tf_group') {
          const stmts = Array.isArray(q.statements) ? q.statements : [];
          const ansObj = state.answers?.[origIdx] && typeof state.answers[origIdx] === 'object' ? state.answers[origIdx] : {};
          const prog = getTfGroupAnswerProgress(q, ansObj);
          const { trueLabel, falseLabel } = getTfGroupDisplayLabels(q);
          controlHtml = `
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Chọn ${escapeHtml(trueLabel)} / ${escapeHtml(falseLabel)} cho từng ý · <strong class="text-ink-navy tabular-nums" data-tfg-progress="${origIdx}">${prog.answered}/${prog.total} ý</strong></span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="exam-tfg-list">
              ${stmts
                .map((stItem, sIdx) => {
                  const sKey = String(stItem?.key || String.fromCharCode(97 + sIdx)).toLowerCase();
                  const picked = String(ansObj[sKey] ?? ansObj[sKey.toUpperCase()] ?? '').trim().toUpperCase();
                  const isTrue = picked === 'TRUE';
                  const isFalse = picked === 'FALSE';
                  return `
                    <div class="exam-tfg-row" data-tfg-row="${origIdx}-${sKey}">
                      <div class="exam-tfg-stem">
                        <span class="exam-tfg-key">${escapeHtml(sKey)})</span>
                        <span class="exam-tfg-text">${formatExamQuestionHtml(String(stItem?.text || ''))}</span>
                      </div>
                      <div class="exam-tfg-actions" role="group" aria-label="Chọn ${escapeHtml(trueLabel)} hoặc ${escapeHtml(falseLabel)} cho ý ${escapeHtml(sKey)}">
                        <button
                          type="button"
                          data-pick-tfg-q="${origIdx}"
                          data-pick-tfg-key="${escapeHtml(sKey)}"
                          data-pick-tfg-val="TRUE"
                          data-display-idx="${dispIdx}"
                          class="exam-tfg-choice is-true ${isTrue ? 'is-selected' : ''}"
                        >${escapeHtml(trueLabel)}</button>
                        <button
                          type="button"
                          data-pick-tfg-q="${origIdx}"
                          data-pick-tfg-key="${escapeHtml(sKey)}"
                          data-pick-tfg-val="FALSE"
                          data-display-idx="${dispIdx}"
                          class="exam-tfg-choice is-false ${isFalse ? 'is-selected' : ''}"
                        >${escapeHtml(falseLabel)}</button>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>
          `;
        } else if (qType === 'tf') {
          const rawTfOpts = Array.isArray(q.options) && q.options.length >= 2 ? q.options.slice(0, 2) : ['A. Đúng', 'B. Sai'];
          const chosen = state.answers?.[origIdx];
          controlHtml = `
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Chọn Đúng hoặc Sai</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              ${['A', 'B']
                .map((letter, optIdx) => {
                  const text = String(rawTfOpts[optIdx] || (optIdx === 0 ? 'Đúng' : 'Sai')).replace(/^[A-F][.)]\s*/i, '');
                  const active = chosen === letter;
                  return `
                    <button type="button" data-pick-q="${origIdx}" data-pick-opt="${letter}" data-display-idx="${dispIdx}" class="exam-sheet-option ${active ? 'is-selected' : ''}">
                      <span class="exam-option-badge">${letter}</span>
                      <span class="exam-option-text text-[15px] sm:text-base leading-snug min-w-0 flex-1 break-words">${formatExamQuestionHtml(text)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          `;
        } else {
          const rawOpts = Array.isArray(q.options) && q.options.length >= 2 ? q.options.slice(0, 6) : ['A', 'B', 'C', 'D'];
          const optOrder =
            Array.isArray(optionOrders[origIdx]) && optionOrders[origIdx].length === rawOpts.length
              ? optionOrders[origIdx]
              : Array.from({ length: rawOpts.length }, (_, i) => i);
          const chosen = state.answers?.[origIdx];
          controlHtml = `
            <div class="my-4 flex items-center gap-3 text-xs font-semibold text-ink-muted">
              <span class="h-px flex-1 bg-slate-200"></span>
              <span>Chọn một đáp án đúng</span>
              <span class="h-px flex-1 bg-slate-200"></span>
            </div>
            <div class="${exam.mode === 'pdf_sheet' ? 'grid grid-cols-2 sm:grid-cols-4 gap-2.5' : 'space-y-2.5'}">
              ${optOrder
                .map((origOptIdx, dispOptIdx) => {
                  const displayLetter = OPTION_LETTERS[dispOptIdx] || String(dispOptIdx + 1);
                  const origLetter = OPTION_LETTERS[origOptIdx] || displayLetter;
                  const rawOptStr = String(rawOpts[origOptIdx] ?? origLetter);
                  const cleanOptStr = rawOptStr.replace(/^[A-F][.)]\s*/i, '');
                  const active = chosen === origLetter;
                  return `
                    <button type="button" data-pick-q="${origIdx}" data-pick-opt="${origLetter}" data-display-idx="${dispIdx}" class="exam-sheet-option ${active ? 'is-selected' : ''}">
                      <span class="exam-option-badge">${displayLetter}</span>
                      <span class="exam-option-text text-[15px] sm:text-base leading-snug min-w-0 flex-1 break-words">${formatExamQuestionHtml(cleanOptStr)}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>
          `;
        }

        return `
          ${passageHtml}
          <div id="q-card-${dispIdx}" class="exam-q-card">
            <div class="flex items-center justify-between gap-3">
              <div class="flex items-center gap-2">
                <span class="text-sm sm:text-base font-extrabold text-ink-navy font-display tabular-nums">Câu ${dispIdx + 1}</span>
                ${pointsPill}
              </div>
              <button type="button" data-flag-q="${origIdx}" class="inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${
                isFlagged ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'text-ink-muted hover:bg-slate-100'
              }">
                ${ICONS.flag}
                <span>${isFlagged ? 'Đã đánh dấu' : 'Đánh dấu'}</span>
              </button>
            </div>
            <div class="exam-q-stem mt-2.5 text-base sm:text-[17px] font-bold text-ink-navy leading-relaxed break-words min-w-0">${formatExamQuestionHtml(q.question)}</div>
            ${mediaHtml}
            ${controlHtml}
          </div>
        `;
      })
      .join('');

    const pdfLeftPane =
      exam.mode === 'pdf_sheet'
        ? `
      <div class="surface-panel p-3.5 sm:p-5 lg:sticky lg:top-20 max-h-[78dvh] overflow-y-auto min-w-0">
        <div class="text-xs font-extrabold text-brand-red mb-3">Đề thi gốc</div>
        ${
          exam.fileUrl
            ? exam.fileType === 'IMAGE'
              ? `<img src="${escapeHtml(exam.fileUrl)}" alt="Đề thi" class="w-full rounded-xl border" />`
              : `<iframe src="${escapeHtml(exam.fileUrl)}" class="w-full h-[42dvh] sm:h-[66dvh] rounded-xl border" title="Đề thi PDF"></iframe>`
            : exam.pdfInlineHtml || '<p class="text-sm text-ink-muted">Không có file xem trước.</p>'
        }
      </div>
    `
        : '';

    return `
      <div class="py-4 sm:py-6 px-3 sm:px-6">
        ${qMapDrawer}
        ${
          exam.mode === 'pdf_sheet'
            ? `
          <div class="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div class="lg:col-span-6">${pdfLeftPane}</div>
            <div class="lg:col-span-6 space-y-4">
              ${sectionBanner}
              ${questionCards}
            </div>
          </div>
        `
            : `
          <div class="exam-room-shell is-standard">
            <div class="exam-room-main space-y-4">
              ${sectionBanner}
              ${questionCards}
            </div>
            ${
              useStickyAside
                ? `<aside class="exam-qmap-aside" aria-label="Bảng câu hỏi">${qMapPanelHtml}</aside>`
                : ''
            }
          </div>
        `
        }
      </div>
    `;
  }

  // --- Screen 4: Teacher Admin Portal ---
  function buildExamStudioContext() {
    return {
      appState,
      render,
      saveState,
      showToast,
      openModal,
      closeModal,
      openConfirmModal,
      uploadFileToServer,
      escapeHtml,
      formatExamQuestionHtml,
      formatExamPassageHtml,
      formatScore,
      formatTargetClassLabel,
      openExamLobby,
      startExam,
      apiFetch,
      persistSession,
      ICONS,
      navigateToGradesExam,
    };
  }

  function buildAccountsStudioContext() {
    return {
      appState,
      render,
      saveState,
      loadState,
      showToast,
      openModal,
      closeModal,
      openConfirmModal,
      escapeHtml,
      apiFetch,
      ICONS,
    };
  }

  async function prepareHtmlAppBundle(file) {
    if (!file) throw new Error('Chưa chọn file HTML hoặc ZIP.');
    const ext = getFileExtLower(file.name);
    if (ext === '.zip') return unpackHtmlAppZip(file);
    if (ext === '.html' || ext === '.htm') return prepareSingleHtmlApp(file);
    throw new Error('Chỉ hỗ trợ file .html, .htm hoặc gói .zip chứa file HTML.');
  }

  async function uploadHtmlAppBundle(bundle, onProgress) {
    if (!bundle || !Array.isArray(bundle.files) || bundle.files.length === 0) {
      throw new Error('Gói HTML không hợp lệ.');
    }
    const appKey = `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    const entryFile = bundle.entryFile || 'index.html';
    const encodedEntry =
      entryFile
        .split('/')
        .filter(Boolean)
        .map((seg) => encodeURIComponent(seg))
        .join('/') || 'index.html';
    try {
      await uploadHtmlAppBundleInBatches(appKey, bundle.files, onProgress);
    } catch (uploadErr) {
      deleteHtmlAppBundle({ appKey }).catch(() => {});
      throw uploadErr;
    }
    return {
      appKey,
      url: `/html-apps/${appKey}/${encodedEntry}`,
      entryFile,
      bundleFileCount: bundle.files.length,
      totalBytes: bundle.totalBytes,
      isHtmlApp: true,
    };
  }

  async function prepareAndUploadHtmlFile(file, onProgress) {
    const bundle = await prepareHtmlAppBundle(file);
    const uploaded = await uploadHtmlAppBundle(bundle, onProgress);
    return {
      ...uploaded,
      fileName: bundle.fileName || file.name,
      fileSize: formatAppBundleSize(bundle.totalBytes),
    };
  }

  function buildPublicHtmlStudioContext() {
    return {
      appState,
      render,
      showToast,
      openConfirmModal,
      escapeHtml,
      apiFetch,
      ICONS,
      formatAppBundleSize,
      suggestTitleFromFilename,
      getFileExtLower,
      prepareHtmlAppBundle,
      uploadHtmlAppBundle,
      prepareAndUploadHtmlFile,
      deleteHtmlAppBundle,
    };
  }

  function buildAnalyticsStudioContext() {
    return {
      appState,
      render,
      showToast,
      escapeHtml,
      apiFetch,
      ICONS,
    };
  }

  function buildCollectionsStudioContext() {
    return {
      appState,
      render,
      showToast,
      escapeHtml,
      apiFetch,
      ICONS,
    };
  }

  function renderTeacherPortal() {
    const navItems = [
      { key: 'students', label: 'Quản lý tài khoản', shortLabel: 'Tài khoản', icon: ICONS.users, groupLabel: 'Lớp học', dockMain: true },
      { key: 'materials', label: 'Kho tài liệu', shortLabel: 'Tài liệu', icon: ICONS.folder, groupLabel: 'Lớp học', dockMain: true },
      { key: 'exams', label: 'Đề thi & Đáp án', shortLabel: 'Đề thi', icon: ICONS.exam, groupLabel: 'Lớp học', dockMain: true },
      { key: 'courses', label: 'Khóa học', shortLabel: 'Khóa học', icon: ICONS.gradCap, groupLabel: 'Lớp học' },
      { key: 'grades', label: 'Bảng điểm', shortLabel: 'Bảng điểm', icon: ICONS.clipboard, groupLabel: 'Lớp học', dockMain: true },
      { key: 'publicHtml', label: 'Thư viện mở', shortLabel: 'Thư viện', icon: ICONS.globe, groupLabel: 'Trang công khai' },
      { key: 'collections', label: 'Bộ sưu tập', shortLabel: 'Sưu tập', icon: ICONS.sparkles, groupLabel: 'Trang công khai' },
      { key: 'analytics', label: 'Lượt truy cập', shortLabel: 'Thống kê', icon: ICONS.chartBar, groupLabel: 'Trang công khai' },
    ];
    const activeNavItem = navItems.find((item) => item.key === appState.teacherTab);

    const totalStudents = (appState.data.students || []).length;
    const totalExams = (appState.data.exams || []).length;
    const totalSubs = (appState.data.submissions || []).length;

    const teacherContent = renderTeacherTabBody();

    return renderPortalShell({
      role: 'teacher',
      navAttr: 'data-teacher-tab',
      navItems,
      activeKey: appState.teacherTab,
      topTitle: activeNavItem ? activeNavItem.label : 'Cổng Quản Lý Giáo Viên',
      topBadge: `${totalStudents} học sinh · ${totalExams} đề · ${totalSubs} bài nộp`,
      userLabel: 'Giáo viên · COMAI',
      contentHtml: teacherContent,
    });
  }

  function renderTeacherTabBody() {
    const managedClasses = getManagedClasses();
    const classDatalistHtml = `
      <datalist id="teacher-classes-datalist">
        ${managedClasses.map((c) => `<option value="${escapeHtml(c)}"></option>`).join('')}
      </datalist>
    `;

    if (appState.teacherTab === 'students') {
      if (!appState.accountsStudio && global.MS_MAI_ACCOUNTS_STUDIO) {
        appState.accountsStudio = global.MS_MAI_ACCOUNTS_STUDIO.createInitialState();
      }
      if (global.MS_MAI_ACCOUNTS_STUDIO && typeof global.MS_MAI_ACCOUNTS_STUDIO.render === 'function') {
        return global.MS_MAI_ACCOUNTS_STUDIO.render(buildAccountsStudioContext());
      }
      return '<div class="p-6 text-sm text-ink-muted">Đang tải Quản lý tài khoản...</div>';
    }

    if (appState.teacherTab === 'materials') {
      const materialsList = appState.data.materials || [];
      const classesList = getManagedClasses();
      const selectedClasses = Array.isArray(appState.materialSelectedClasses)
        ? appState.materialSelectedClasses.filter((c) => classesList.includes(c))
        : [];
      const allClassesSelected = selectedClasses.length === 0;
      const step = appState.materialUploadStep === 2 && appState.materialUploadMode ? 2 : 1;
      const mode = appState.materialUploadMode;
      const step1DoneLabel =
        mode === 'weblink' ? 'Link web' : mode === 'drive' ? 'Link Google Drive' : 'Chọn file';

      let stepBodyHtml = '';
      if (step === 1) {
        stepBodyHtml = `
          <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
          ${
            appState.materialStepError
              ? `<div id="mat-step1-error" role="alert" class="mat-error-banner mb-4">${escapeHtml(appState.materialStepError)}</div>`
              : ''
          }
          <div class="mat-step-cards-grid">
            <div id="mat-dropzone-card" class="mat-step-card is-dropzone" data-mat-dropzone="1">
              <div class="mat-step-icon-wrap is-file" aria-hidden="true">${ICONS.upload}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Tải file từ máy</h3>
                <p class="mat-step-card-desc">PDF · Word · Video MP4 · MP3 · Ảnh · HTML · ZIP</p>
              </div>
              <button type="button" id="btn-mat-choose-file" class="btn-cobalt mat-step-card-btn">Chọn file</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-html" aria-hidden="true">${ICONS.globe || ICONS.codeTag}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link web</h3>
                <p class="mat-step-card-desc">Dán đường dẫn trang web hoặc tài liệu online có xem trước</p>
              </div>
              <button type="button" id="btn-mat-choose-weblink" class="btn-cobalt mat-step-card-btn">Nhập link</button>
            </div>

            <div class="mat-step-card">
              <div class="mat-step-icon-wrap is-drive" aria-hidden="true">${ICONS.googleDrive}</div>
              <div class="mat-step-card-copy">
                <h3 class="mat-step-card-title">Link Google Drive</h3>
                <p class="mat-step-card-desc">Dán link tài liệu đã có trên Drive</p>
              </div>
              <button type="button" id="btn-mat-choose-drive" class="btn-cobalt mat-step-card-btn">Dán link</button>
            </div>
          </div>
        `;
      } else {
        let sourceBlockHtml = '';
        if (mode === 'file') {
          const fileObj = pendingRegularFile;
          const fileExt = fileObj ? getFileExtLower(fileObj.name) : '';
          const isHtmlPkg = fileExt === '.html' || fileExt === '.htm' || fileExt === '.zip';
          const badgeLabel = isHtmlPkg
            ? 'HTML APP'
            : (fileExt.replace(/^\./, '') || 'FILE').toUpperCase();
          const sizeLabel = fileObj ? formatAppBundleSize(fileObj.size) : '';
          const bundleErr = pendingHtmlBundle?.error || appState.materialStepError;
          const isUnpacking = isHtmlPkg && !pendingHtmlBundle && !bundleErr;
          const progressPct = materialUploadProgress
            ? materialUploadProgress.pct
            : bundleErr
            ? 0
            : isUnpacking
            ? 35
            : 100;
          const statusMsg = materialUploadProgress
            ? materialUploadProgress.text
            : isUnpacking
            ? 'Đang phân tích gói ứng dụng HTML...'
            : `${sizeLabel} · Đã tải xong ✓`;

          const entries = pendingHtmlBundle?.htmlEntries || [];
          const zipMetaHtml =
            isHtmlPkg && pendingHtmlBundle && !pendingHtmlBundle.error
              ? `
                <div class="mt-2 pt-2 border-t border-emerald-200/70 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
                  <span>Gói ứng dụng: <b>${(pendingHtmlBundle.files || []).length}</b> file${
                    pendingHtmlBundle.strippedWrapper
                      ? ` · Đã gỡ thư mục <code>${escapeHtml(pendingHtmlBundle.strippedWrapper)}/</code>`
                      : ''
                  }</span>
                  ${
                    entries.length > 1
                      ? `<div class="flex items-center gap-2">
                          <label for="mat-html-entry-select" class="font-bold text-ink-navy">Trang đầu:</label>
                          <select id="mat-html-entry-select" class="px-2.5 py-1.5 min-h-[36px] rounded-lg border border-slate-200 bg-white text-xs font-semibold">
                            ${entries
                              .map(
                                (p) =>
                                  `<option value="${escapeHtml(p)}" ${
                                    p === pendingHtmlBundle.entryFile ? 'selected' : ''
                                  }>${escapeHtml(p)}</option>`
                              )
                              .join('')}
                          </select>
                        </div>`
                      : `<span>Trang đầu: <code class="font-mono font-bold text-ink-navy">${escapeHtml(
                          pendingHtmlBundle.entryFile || 'index.html'
                        )}</code></span>`
                  }
                </div>
              `
              : '';

          sourceBlockHtml = `
            <input id="mat-file-input" type="file" accept=".html,.htm,.zip,.pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.wav,.ogg,.m4a,.aac,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.txt,.md,.csv" class="sr-only" />
            ${
              bundleErr
                ? `
                  <div class="mat-source-card is-error" data-mat-dropzone="1">
                    <div class="flex flex-wrap items-center justify-between gap-3">
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-bold text-rose-800">Không thể dùng tệp này</div>
                        <div class="text-xs text-rose-700 mt-0.5">${escapeHtml(bundleErr)}</div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn">Đổi file</button>
                    </div>
                  </div>
                `
                : `
                  <div class="mat-source-card is-ready" data-mat-dropzone="1">
                    <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                      <div class="flex items-center gap-3 min-w-0 flex-1">
                        <span class="${
                          isHtmlPkg ? 'html-app-badge' : 'mat-type-badge'
                        } px-2.5 py-1 rounded-lg text-xs font-extrabold shrink-0">${escapeHtml(badgeLabel)}</span>
                        <div class="min-w-0 flex-1">
                          <div class="text-sm font-extrabold text-ink-navy truncate">${escapeHtml(
                            fileObj?.name || 'Tệp đã chọn'
                          )}</div>
                          <div id="mat-source-file-status" class="text-xs font-semibold text-ink-muted mt-0.5 tabular-nums">${escapeHtml(
                            statusMsg
                          )}</div>
                        </div>
                      </div>
                      <button type="button" id="btn-mat-change-file" class="mat-secondary-pill-btn shrink-0">Đổi file</button>
                    </div>
                    <div class="mat-source-progress-track mt-3" aria-hidden="true">
                      <div id="mat-html-progress-bar" class="mat-source-progress-fill" style="width:${Math.max(
                        0,
                        Math.min(100, progressPct)
                      )}%"></div>
                    </div>
                    ${zipMetaHtml}
                  </div>
                `
            }
          `;
        } else if (mode === 'weblink') {
          const webCheck = validateWebUrl(appState.materialWebUrl);
          if (appState.materialWebConfirmed && webCheck.valid) {
            const preview = appState.materialWebPreview;
            const smartEmbed = String(preview?.embedUrl || getSmartWebEmbedUrl(webCheck.url) || '').trim();
            const hasEmbedFlag = preview && typeof preview.embeddable === 'boolean';
            const canEmbed = hasEmbedFlag
              ? Boolean(preview.embeddable)
              : Boolean(smartEmbed) || !isKnownNonEmbeddableHost(webCheck.url);

            let webPreviewStageHtml = '';
            if (appState.materialWebPreviewLoading) {
              webPreviewStageHtml = `
                <div class="mat-weblink-card is-loading">
                  <div class="mat-weblink-card-body">
                    <div class="flex items-center gap-3 text-sm font-bold text-ink-navy">
                      <span class="inline-block w-4 h-4 rounded-full border-2 border-cobalt border-t-transparent animate-spin shrink-0"></span>
                      <span>Đang kiểm tra bản xem trước trang web...</span>
                    </div>
                    <p class="mat-weblink-card-desc">Đang kiểm tra xem trang đích có cho phép nhúng trực tiếp hoặc cần mở ở tab mới.</p>
                  </div>
                </div>
              `;
            } else if (canEmbed || appState.materialWebForceIframe) {
              const iframeSrc = smartEmbed || webCheck.url;
              webPreviewStageHtml = `
                <div class="rounded-2xl border border-slate-200 overflow-hidden bg-white">
                  <div class="px-3.5 py-2 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-ink-muted">
                    <span>Bản xem trước trang web</span>
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="truncate font-mono">${escapeHtml(webCheck.host)}</span>
                      ${
                        appState.materialWebForceIframe
                          ? `<button type="button" id="btn-mat-hide-embed-weblink" class="mat-inline-link-btn text-xs cursor-pointer">Quay lại thẻ link</button>`
                          : ''
                      }
                    </div>
                  </div>
                  <iframe src="${escapeHtml(iframeSrc)}" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" referrerpolicy="no-referrer" allowfullscreen class="w-full h-[320px] sm:h-[360px] bg-white block"></iframe>
                </div>
                <p class="text-xs text-ink-muted">Lưu ý: nếu khung trên bị trang đích chặn hiển thị, học sinh vẫn luôn mở được qua nút <b>Mở tab mới</b>.</p>
              `;
            } else {
              webPreviewStageHtml = renderWebLinkRichCard({
                url: webCheck.url,
                title: appState.materialTitle,
                preview,
                host: webCheck.host,
                showTryEmbedBtn: true,
              });
            }

            sourceBlockHtml = `
              <div class="space-y-3">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${ICONS.globe || ICONS.codeTag}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link web · ${escapeHtml(webCheck.host)}</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${escapeHtml(
                          formatShortWebUrl(webCheck.url)
                        )} · Đã nhận link ✓</div>
                      </div>
                    </div>
                    <div class="flex items-center gap-2 shrink-0">
                      <a href="${escapeHtml(webCheck.url)}" target="_blank" rel="noopener noreferrer" class="mat-secondary-pill-btn">Mở tab mới ↗</a>
                      <button type="button" id="btn-mat-edit-weblink" class="mat-secondary-pill-btn">Đổi link</button>
                    </div>
                  </div>
                </div>
                ${webPreviewStageHtml}
              </div>
            `;
          } else {
            const rawWeb = String(appState.materialWebUrl || '').trim();
            const inlineWebError = rawWeb && !webCheck.valid ? webCheck.error : '';
            sourceBlockHtml = `
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-web-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${ICONS.globe || ICONS.codeTag}
                    <span>Nhập link web</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">Đổi cách đăng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-web-url-input"
                    type="url"
                    value="${escapeHtml(appState.materialWebUrl || '')}"
                    placeholder="https://example.com/tai-lieu-hoac-bai-hoc"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-weblink" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">Xác nhận &amp; xem trước</button>
                </div>
                <div id="mat-web-url-error" role="alert" class="mat-inline-error ${inlineWebError ? '' : 'hidden'}">${escapeHtml(
              inlineWebError
            )}</div>
                <p class="text-xs text-ink-muted">Dán đường dẫn web bất kỳ (tài liệu tham khảo, bài luyện tập online, Quizlet, Wordwall...) để hiển thị bản xem trước cho học sinh.</p>
              </div>
            `;
          }
        } else if (mode === 'drive') {
          const driveCheck = validateDriveUrl(appState.materialDriveUrl);
          if (appState.materialDriveConfirmed && driveCheck.valid) {
            sourceBlockHtml = `
              <div class="space-y-1.5">
                <div class="mat-source-card is-ready">
                  <div class="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    <div class="flex items-center gap-3 min-w-0 flex-1">
                      <span class="mat-drive-icon-box shrink-0" aria-hidden="true">${ICONS.googleDrive}</span>
                      <div class="min-w-0 flex-1">
                        <div class="text-sm font-extrabold text-ink-navy">Link Google Drive</div>
                        <div class="text-xs font-semibold text-ink-muted truncate mt-0.5">${escapeHtml(
                          formatShortDriveUrl(driveCheck.url)
                        )} · Đã nhận link ✓</div>
                      </div>
                    </div>
                    <button type="button" id="btn-mat-edit-drive" class="mat-secondary-pill-btn shrink-0">Đổi link</button>
                  </div>
                </div>
                <p class="text-xs text-ink-muted">Nhắc nhỏ: cần đặt quyền chia sẻ trên Drive là <b>"Bất kỳ ai có đường liên kết"</b>.</p>
              </div>
            `;
          } else {
            const rawDrive = String(appState.materialDriveUrl || '').trim();
            const inlineDriveError = rawDrive && !driveCheck.valid ? driveCheck.error : '';
            sourceBlockHtml = `
              <div class="mat-drive-entry-card space-y-2.5">
                <div class="flex items-center justify-between gap-2">
                  <label for="mat-drive-url-input" class="text-xs sm:text-sm font-bold text-ink-navy inline-flex items-center gap-2">
                    ${ICONS.googleDrive}
                    <span>Link Google Drive</span>
                  </label>
                  <button type="button" id="btn-mat-switch-source" class="mat-inline-link-btn text-xs">Đổi cách đăng</button>
                </div>
                <div class="flex flex-col sm:flex-row gap-2">
                  <input
                    id="mat-drive-url-input"
                    type="url"
                    value="${escapeHtml(appState.materialDriveUrl || '')}"
                    placeholder="https://drive.google.com/file/d/.../view"
                    class="flex-1 px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm min-w-0"
                  />
                  <button type="button" id="btn-mat-confirm-drive" class="btn-cobalt px-4 py-2 min-h-[44px] rounded-xl text-xs font-bold shrink-0 cursor-pointer">Xác nhận link</button>
                </div>
                <div id="mat-drive-url-error" role="alert" class="mat-inline-error ${inlineDriveError ? '' : 'hidden'}">${escapeHtml(
              inlineDriveError
            )}</div>
                <p class="text-xs text-ink-muted">Chấp nhận link từ <code>drive.google.com</code> hoặc <code>docs.google.com</code>. Cần bật quyền chia sẻ <b>"Bất kỳ ai có đường liên kết"</b>.</p>
              </div>
            `;
          }
        }

        const step2CanSubmit = isMaterialStep2Ready();
        stepBodyHtml = `
          <form id="teacher-upload-material-form" class="mat-step2-form space-y-4 mt-4" novalidate>
            ${sourceBlockHtml}

            <div>
              <label for="mat-title-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Tên tài liệu</label>
              <input
                id="mat-title-input"
                type="text"
                value="${escapeHtml(appState.materialTitle || '')}"
                placeholder="${
                  mode === 'html'
                    ? 'VD: Flashcard Từ vựng Unit 1'
                    : mode === 'drive'
                    ? 'VD: Tài liệu ôn tập Unit 5'
                    : 'Nhập tên tài liệu hiển thị cho học sinh...'
                }"
                class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                required
              />
            </div>

            <div>
              <label for="mat-cat-input" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Phân loại</label>
              <select id="mat-cat-input" class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm">
                ${MATERIAL_CATEGORIES.map(
                  (cat) =>
                    `<option value="${escapeHtml(cat)}" ${
                      appState.materialCategory === cat ? 'selected' : ''
                    }>${escapeHtml(cat)}</option>`
                ).join('')}
              </select>
            </div>

            <div>
              <span id="mat-class-group-label" class="block text-xs sm:text-sm font-bold text-ink-navy mb-1.5">Dành cho lớp</span>
              ${(() => {
                const { groups: matGroups, ungrouped: matUngrouped } = getGroupedClassBucketsForUi();
                const nonEmptyGroups = matGroups.filter((g) => g.classes.length > 0);
                const renderChip = (cls) => {
                  const active = selectedClasses.includes(cls);
                  return `
                    <button
                      type="button"
                      data-mat-class-pick="${escapeHtml(cls)}"
                      aria-pressed="${active ? 'true' : 'false'}"
                      class="mat-class-chip ${active ? 'is-active' : ''}"
                    >
                      ${escapeHtml(cls)}
                    </button>
                  `;
                };
                if (nonEmptyGroups.length === 0) {
                  return `
                    <div role="group" aria-labelledby="mat-class-group-label" class="flex flex-wrap gap-2 mob-chip-rail">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${allClassesSelected ? 'true' : 'false'}"
                        class="mat-class-chip ${allClassesSelected ? 'is-active' : ''}"
                      >
                        Tất cả lớp
                      </button>
                      ${classesList.map(renderChip).join('')}
                    </div>
                  `;
                }
                return `
                  <div role="group" aria-labelledby="mat-class-group-label" class="mat-class-group-list">
                    <div class="flex flex-wrap gap-2">
                      <button
                        type="button"
                        data-mat-class-pick="ALL"
                        aria-pressed="${allClassesSelected ? 'true' : 'false'}"
                        class="mat-class-chip ${allClassesSelected ? 'is-active' : ''}"
                      >
                        Tất cả lớp
                      </button>
                    </div>
                    ${nonEmptyGroups
                      .map((g) => {
                        const groupAllSelected =
                          g.classes.length > 0 && g.classes.every((c) => selectedClasses.includes(c));
                        return `
                          <div class="mat-class-group-row">
                            <button
                              type="button"
                              data-mat-group-pick="${escapeHtml(g.id)}"
                              aria-pressed="${groupAllSelected ? 'true' : 'false'}"
                              class="mat-class-group-btn ${groupAllSelected ? 'is-active' : ''}"
                              title="Chọn hoặc bỏ chọn tất cả lớp trong thư mục ${escapeHtml(g.name)}"
                            >
                              📁 ${escapeHtml(g.name)} (${g.classes.length})
                            </button>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${g.classes.map(renderChip).join('')}
                            </div>
                          </div>
                        `;
                      })
                      .join('')}
                    ${
                      matUngrouped.length > 0
                        ? `
                          <div class="mat-class-group-row is-ungrouped">
                            <span class="mat-class-group-label">Khác</span>
                            <div class="mat-class-group-chips flex flex-wrap gap-2">
                              ${matUngrouped.map(renderChip).join('')}
                            </div>
                          </div>
                        `
                        : ''
                    }
                  </div>
                `;
              })()}
            </div>

            <div>
              <button
                type="button"
                id="btn-mat-toggle-notes"
                aria-expanded="${appState.materialShowNotes ? 'true' : 'false'}"
                class="mat-inline-link-btn min-h-[44px] inline-flex items-center gap-1.5 text-sm font-bold"
              >
                ${appState.materialShowNotes ? '− Ẩn ghi chú bổ sung' : '+ Thêm ghi chú hoặc link (không bắt buộc)'}
              </button>
              <div id="mat-notes-collapse" class="${appState.materialShowNotes ? 'mt-2' : 'hidden'}">
                <label for="mat-text-input" class="block text-xs font-bold text-ink-muted mb-1">Ghi chú hoặc link bổ sung</label>
                <textarea
                  id="mat-text-input"
                  rows="2"
                  placeholder="Ghi chú ngắn cho học sinh hoặc link tham khảo thêm..."
                  class="w-full px-3.5 py-2.5 min-h-[44px] rounded-xl border border-slate-200 bg-white text-sm"
                >${escapeHtml(appState.materialNotes || '')}</textarea>
              </div>
            </div>

            <div id="mat-submit-error" role="alert" class="mat-error-banner ${
              appState.materialStepError ? '' : 'hidden'
            }">${escapeHtml(appState.materialStepError || '')}</div>

            <div class="pt-1 space-y-2.5">
              <button
                type="submit"
                id="mat-submit-btn"
                ${step2CanSubmit ? '' : 'disabled'}
                class="btn-cobalt mat-submit-cta w-full py-3 min-h-[46px] rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                ${ICONS.upload}
                <span>${isUploadingMaterial ? 'Đang tải lên...' : 'Đăng tài liệu cho học sinh'}</span>
              </button>
              <div class="text-center">
                <button type="button" id="btn-mat-cancel-wizard" class="mat-cancel-btn min-h-[44px] px-6 rounded-full text-sm font-bold cursor-pointer">
                  Hủy
                </button>
              </div>
            </div>
          </form>
        `;
      }

      return `
        <div class="space-y-4 sm:space-y-6">
          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="Đăng tài liệu và ứng dụng mới">
            <div class="mb-4 mob-hide">
              <h2 class="text-lg sm:text-xl font-extrabold text-ink-navy font-display">Tải Tài liệu &amp; Ứng dụng HTML lên</h2>
              ${
                step === 1
                  ? `<p class="text-xs sm:text-sm text-ink-muted mt-0.5">Chọn cách đưa tài liệu lên.</p>`
                  : ''
              }
            </div>

            <nav class="mat-stepper" aria-label="Tiến trình đăng tài liệu">
              <div class="mat-step-item">
                <span class="mat-step-num ${step === 2 ? 'is-done' : 'is-active'}" aria-hidden="true">${
                  step === 2 ? ICONS.check : '1'
                }</span>
                <span class="mat-step-label ${step === 2 ? 'is-done' : 'is-active'}">${
                  step === 2 ? escapeHtml(step1DoneLabel) : 'Chọn cách đăng'
                }</span>
              </div>
              <div class="mat-step-line ${step === 2 ? 'is-done' : ''}" aria-hidden="true"></div>
              <div class="mat-step-item">
                <span class="mat-step-num ${step === 2 ? 'is-active' : ''}" aria-hidden="true">2</span>
                <span class="mat-step-label ${step === 2 ? 'is-active' : ''}">Điền thông tin</span>
              </div>
            </nav>

            ${stepBodyHtml}
          </section>

          <section class="surface-panel p-4 sm:p-6 min-w-0" aria-label="Danh sách tài liệu đã đăng">
            <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h2 class="text-base sm:text-lg font-extrabold text-ink-navy tabular-nums font-display">Tài liệu đã đăng (${
                materialsList.length
              })</h2>
              ${
                materialsList.length > 5
                  ? `
                    <div class="w-full sm:w-72">
                      <label for="teacher-mat-search-input" class="sr-only">Tìm theo tên tài liệu</label>
                      <input
                        id="teacher-mat-search-input"
                        type="search"
                        value="${escapeHtml(appState.teacherMaterialSearch || '')}"
                        placeholder="Tìm theo tên tài liệu..."
                        class="w-full px-3.5 py-2 min-h-[44px] rounded-full border border-slate-200 bg-white text-sm"
                      />
                    </div>
                  `
                  : ''
              }
            </div>
            <div id="teacher-materials-list" class="space-y-3">
              ${renderTeacherMaterialListItemsHtml(materialsList, appState.teacherMaterialSearch)}
            </div>
          </section>
        </div>
      `;
    }

    if (appState.teacherTab === 'exams') {
      if (global.MS_MAI_EXAM_STUDIO && typeof global.MS_MAI_EXAM_STUDIO.render === 'function') {
        return global.MS_MAI_EXAM_STUDIO.render(buildExamStudioContext());
      }
      return `<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải trình quản lý đề thi...</div>`;
    }

    // Tab 4: Courses Management — Admin COMAI Course Hub & Studio (.cadmin-*)
    if (appState.teacherTab === 'courses') {
      const coursesList = Array.isArray(appState.data?.courses) ? appState.data.courses : [];
      const subTab = appState.courseSubTab === 'editor' ? 'editor' : 'list';

      if (subTab === 'list') {
        appState.courseJourneyCourseId = null;
        appState.courseJourneyPreviewMode = false;

        if (appState.isLoading) {
          return `
            <div class="cadmin-shell">
              <div class="cadmin-empty-state" role="status" aria-live="polite">
                <div class="html-app-spinner" aria-hidden="true"></div>
                <p class="cadmin-empty-title">Đang tải danh sách khóa học...</p>
              </div>
            </div>
          `;
        }

        if (coursesList.length === 0) {
          return `
            <div class="cadmin-shell">
              <div class="cadmin-list-header">
                <div class="mob-hide">
                  <h1 class="cadmin-list-title">Khóa học hiện có (0)</h1>
                  <p class="cadmin-list-sub">Tạo khóa học theo chủ đề, gắn đề thi tự động và theo dõi tiến độ học sinh.</p>
                </div>
                <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                  ${ICONS.plus}
                  <span>Tạo khóa học mới</span>
                </button>
              </div>
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${ICONS.gradCapOutline}</div>
                <h2 class="cadmin-empty-title">Chưa có khóa học nào</h2>
                <p class="cadmin-empty-desc">Nhấn <b>Tạo khóa học mới</b> ở góc trên để xây dựng các chủ đề bài giảng, tài liệu, đề thi và giao cho lớp học.</p>
              </div>
            </div>
          `;
        }

        const cardsHtml = coursesList
          .map((rawC) => {
            const c = normalizeCourseStructure(rawC);
            const readiness = computeCourseReadiness(c);
            const isPub = c.status === 'published';
            const clsLabel =
              readiness.selectedClasses.length === 0
                ? 'Tất cả lớp'
                : `Lớp ${readiness.selectedClasses.join(', ')}`;
            const gradObj =
              COURSE_COVER_GRADIENTS.find((g) => g.key === c.gradient) || COURSE_COVER_GRADIENTS[0];
            const iconHtml = c.coverImage
              ? `<img src="${escapeHtml(c.coverImage)}" alt="${escapeHtml(c.title)}" />`
              : ICONS.gradCapOutline;
            return `
              <article class="cadmin-course-card" data-open-course="${escapeHtml(c.id)}">
                <div class="cadmin-course-card-top">
                  <div class="cadmin-course-card-icon" style="${
                    c.coverImage ? '' : `background:${gradObj.css};`
                  }" aria-hidden="true">${iconHtml}</div>
                  <div class="cadmin-course-card-body">
                    <h2 class="cadmin-course-card-title">${escapeHtml(c.title || 'Khóa học chưa đặt tên')}</h2>
                    ${
                      c.subtitle
                        ? `<p class="cadmin-course-card-sub">${escapeHtml(c.subtitle)}</p>`
                        : ''
                    }
                  </div>
                </div>
                <div class="cadmin-course-card-meta">
                  <span class="cadmin-status-pill ${isPub ? 'is-published' : 'is-draft'}">${
                    isPub ? 'Đã xuất bản' : 'Bản nháp'
                  }</span>
                  <span class="cadmin-chip is-muted">${escapeHtml(clsLabel)}</span>
                  <span class="cadmin-chip is-muted tabular-nums">${readiness.totalUnits} chủ đề · ${readiness.totalItems} mục</span>
                </div>
                <div class="cadmin-course-card-foot">
                  <span class="tabular-nums font-semibold">${readiness.studentCount} học sinh · Hoàn thiện ${readiness.doneCount}/5</span>
                  <div class="cadmin-course-card-actions">
                    <button type="button" data-open-course="${escapeHtml(c.id)}" class="cadmin-btn-soft cadmin-btn-sm">Cài đặt</button>
                    <button type="button" data-delete-course="${escapeHtml(c.id)}" class="cadmin-icon-btn is-danger" aria-label="Xóa khóa học ${escapeHtml(c.title)}" title="Xóa khóa học">
                      ${ICONS.trash}
                    </button>
                  </div>
                </div>
              </article>
            `;
          })
          .join('');

        return `
          <div class="cadmin-shell">
            <div class="cadmin-list-header">
              <div>
                <h1 class="cadmin-list-title">Khóa học hiện có (${coursesList.length})</h1>
                <p class="cadmin-list-sub mob-hide">Bấm vào một khóa học để mở trung tâm cài đặt, nội dung và tiến độ học sinh.</p>
              </div>
              <button type="button" id="btn-header-create-course" class="cadmin-btn-primary">
                ${ICONS.plus}
                <span>Tạo khóa học mới</span>
              </button>
            </div>
            <div class="cadmin-course-grid">
              ${cardsHtml}
            </div>
          </div>
        `;
      }

      // Editor / Settings Hub Flow
      if (!appState.courseStudioDraft) {
        if (appState.courseEditingId) {
          openCourseEditorForEdit(appState.courseEditingId, { silent: true });
        } else {
          openCourseEditorForCreate();
          return '';
        }
      }

      const draft = normalizeCourseStructure(appState.courseStudioDraft);
      appState.courseStudioDraft = draft;
      const validViews = [
        'hub',
        'topics',
        'topic_detail',
        'item_editor',
        'students',
        'schedule',
        'info',
        'grading',
        'publish',
        'preview',
      ];
      const view = validViews.includes(appState.courseStudioView)
        ? appState.courseStudioView
        : 'hub';
      const readiness = computeCourseReadiness(draft);
      const isPublished = draft.status === 'published';
      const units = Array.isArray(draft.units) ? draft.units : [];
      const examsList = Array.isArray(appState.data?.exams) ? appState.data.exams : [];

      if (view !== 'preview') {
        appState.courseJourneyCourseId = null;
        appState.courseJourneyPreviewMode = false;
      }

      const errorBannerHtml = appState.courseFormError
        ? `<div class="mat-error-banner" role="alert">${escapeHtml(appState.courseFormError)}</div>`
        : '';

      const renderHeroCardHtml = ({ showBackToHub = false } = {}) => `
        <div class="cadmin-top-nav flex-wrap">
          ${
            showBackToHub
              ? `<button type="button" data-cadmin-nav="hub" class="cadmin-back-link" aria-label="Quay lại Cài đặt khóa học">
                  <span>← Cài đặt khóa học</span>
                </button>`
              : ''
          }
          <button type="button" id="btn-course-back-list" class="cadmin-back-link">
            ${ICONS.chevronLeft}
            <span>Danh sách khóa học</span>
          </button>
        </div>
        ${errorBannerHtml}
        <header class="cadmin-hero-card">
          <div class="cadmin-hero-left">
            <div class="cadmin-hero-icon" aria-hidden="true">${
              draft.coverImage
                ? `<img src="${escapeHtml(draft.coverImage)}" alt="${escapeHtml(draft.title || 'Logo khóa học')}" class="w-full h-full object-cover rounded-[inherit]" />`
                : ICONS.gradCapOutline
            }</div>
            <div class="cadmin-hero-meta">
              <span class="cadmin-hero-eyebrow">Cài đặt khóa học</span>
              <h1 class="cadmin-hero-title">${escapeHtml(draft.title || 'Khóa học chưa đặt tên')}</h1>
              <span class="cadmin-status-pill ${isPublished ? 'is-published' : 'is-draft'}">${
                isPublished ? 'Đã xuất bản' : 'Bản nháp'
              }</span>
            </div>
          </div>
          <div class="cadmin-hero-actions">
            <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
              Xem như học sinh
            </button>
            ${
              isPublished
                ? `<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-outline" ${
                    isSavingCourse ? 'disabled' : ''
                  }>${isSavingCourse ? 'Đang lưu...' : 'Chuyển về nháp'}</button>`
                : `<button type="button" id="btn-cadmin-toggle-publish" class="cadmin-btn-primary ${
                    readiness.readyToPublish ? '' : 'is-soft'
                  }" ${isSavingCourse ? 'disabled' : ''}>${
                    isSavingCourse ? 'Đang lưu...' : 'Xuất bản'
                  }</button>`
            }
          </div>
        </header>
      `;

      // View: Inline Student Preview
      if (view === 'preview') {
        appState.courseJourneyCourseId = draft.id;
        appState.courseJourneyPreviewMode = true;
        return `
          <div class="cadmin-shell">
            <div class="cadmin-preview-banner" role="region" aria-label="Chế độ xem trước học sinh">
              <div class="cadmin-preview-banner-left">
                ${ICONS.eye}
                <span>Đang xem trước với tư cách Học sinh · <strong>${escapeHtml(draft.title || 'Khóa học')}</strong></span>
              </div>
              <button type="button" id="btn-cadmin-exit-preview" class="cadmin-preview-banner-btn">
                ${ICONS.chevronLeft}
                <span>Quay lại Cài đặt khóa học</span>
              </button>
            </div>
            ${renderStudentCourseJourneyView(draft)}
          </div>
        `;
      }

      // Screen 1: Course Settings Hub
      if (view === 'hub' || view === 'schedule') {
        const clsSummary =
          readiness.selectedClasses.length === 0
            ? 'Tất cả lớp'
            : `Lớp ${readiness.selectedClasses.join(', ')}`;
        const checklistText =
          readiness.remaining === 0
            ? 'Đã sẵn sàng xuất bản cho học sinh!'
            : `Còn ${readiness.remaining} mục cần hoàn tất để xuất bản cho học sinh`;

        return `
          <div class="cadmin-shell">
            ${renderHeroCardHtml()}

            <section class="cadmin-checklist-banner ${readiness.remaining === 0 ? 'is-ready' : ''}" aria-label="Tiến độ hoàn thiện khóa học">
              <div class="cadmin-checklist-top">
                <span class="cadmin-checklist-text">${escapeHtml(checklistText)}</span>
                <span class="cadmin-checklist-count tabular-nums">${readiness.doneCount}/5</span>
              </div>
              <div class="cadmin-checklist-track" role="progressbar" aria-valuenow="${readiness.pct}" aria-valuemin="0" aria-valuemax="100">
                <div class="cadmin-checklist-fill" style="width:${readiness.pct}%"></div>
              </div>
            </section>

            <div class="cadmin-hub-grid">
              <button type="button" class="cadmin-hub-card" data-cadmin-nav="info">
                <span class="cadmin-hub-icon is-rose" aria-hidden="true">${ICONS.doc}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Thông tin khóa học</span>
                  <span class="cadmin-hub-sub block">Tên, mô tả, giáo viên, ảnh bìa</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${readiness.items.info.cls}">${readiness.items.info.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="students">
                <span class="cadmin-hub-icon is-mint" aria-hidden="true">${ICONS.users}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Lớp &amp; học sinh</span>
                  <span class="cadmin-hub-sub block">${escapeHtml(clsSummary)} · ${readiness.studentCount} học sinh</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${readiness.items.students.cls}">${readiness.items.students.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="topics">
                <span class="cadmin-hub-icon is-amber" aria-hidden="true">${ICONS.bookOpen}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Nội dung khóa học</span>
                  <span class="cadmin-hub-sub block">${readiness.totalUnits} chủ đề · ${readiness.totalItems} mục: bài giảng, tài liệu, đề thi, liên kết</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${readiness.items.content.cls}">${readiness.items.content.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="grading">
                <span class="cadmin-hub-icon is-violet" aria-hidden="true">${ICONS.starOutline}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Chấm điểm &amp; quy định</span>
                  <span class="cadmin-hub-sub block">Thang điểm, số lần làm bài, hạn nộp mặc định</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${readiness.items.grading.cls}">${readiness.items.grading.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
                </span>
              </button>

              <button type="button" class="cadmin-hub-card" data-cadmin-nav="publish">
                <span class="cadmin-hub-icon is-slate" aria-hidden="true">${ICONS.bookmark}</span>
                <span class="cadmin-hub-body">
                  <span class="cadmin-hub-title block">Xuất bản &amp; hiển thị</span>
                  <span class="cadmin-hub-sub block">Chọn thời điểm mở cho học sinh, xem thử</span>
                </span>
                <span class="cadmin-hub-right">
                  <span class="cadmin-status-pill ${readiness.items.publish.cls}">${readiness.items.publish.label}</span>
                  <span class="cadmin-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
                </span>
              </button>
            </div>
          </div>
        `;
      }

      // Screen 2: Topics List (Nội dung khóa học)
      if (view === 'topics') {
        const topicsHtml =
          units.length === 0
            ? `
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${ICONS.bookOpen}</div>
                <h2 class="cadmin-empty-title">Chưa có chủ đề nào</h2>
                <p class="cadmin-empty-desc">Nhấn "+ Thêm chủ đề" để tạo UNIT đầu tiên cho khóa học.</p>
              </div>
            `
            : units
                .map((unit, uIdx) => {
                  const uItems = Array.isArray(unit.items) ? unit.items : [];
                  const counts = { lecture: 0, document: 0, exam: 0, link: 0 };
                  uItems.forEach((it) => {
                    counts[it.type] = (counts[it.type] || 0) + 1;
                  });
                  let chipsHtml = '';
                  if (uItems.length === 0) {
                    chipsHtml = `<span class="cadmin-chip is-muted">Mới tạo</span>`;
                  } else {
                    const parts = [];
                    if (counts.lecture > 0)
                      parts.push(`<span class="cadmin-chip is-lecture">${counts.lecture} bài giảng</span>`);
                    if (counts.document > 0)
                      parts.push(`<span class="cadmin-chip is-document">${counts.document} tài liệu</span>`);
                    if (counts.exam > 0)
                      parts.push(`<span class="cadmin-chip is-exam">${counts.exam} đề thi</span>`);
                    if (counts.link > 0)
                      parts.push(`<span class="cadmin-chip is-link">${counts.link} liên kết</span>`);
                    chipsHtml = parts.join('');
                  }
                  const isVis = unit.visible !== false;
                  return `
                    <div
                      class="cadmin-topic-card"
                      draggable="true"
                      data-topic-idx="${uIdx}"
                      data-open-topic="${uIdx}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-topic-drag-handle="${uIdx}"
                        aria-label="Kéo đổi thứ tự ${escapeHtml(unit.title)}"
                        title="Kéo hoặc dùng phím mũi tên lên/xuống để đổi thứ tự"
                      >${ICONS.gripDots}</button>
                      <div class="cadmin-topic-num" aria-hidden="true">${uIdx + 1}</div>
                      <div class="cadmin-topic-main">
                        <h2 class="cadmin-topic-title">${escapeHtml(unit.title)}</h2>
                        <div class="cadmin-topic-count">${
                          uItems.length > 0 ? `${uItems.length} mục` : 'Chưa có mục nào'
                        }</div>
                        <div class="cadmin-chip-row">${chipsHtml}</div>
                      </div>
                      <div class="cadmin-topic-right">
                        <div class="cadmin-vis-wrap">
                          <span class="cadmin-vis-label">Hiển thị với học sinh</span>
                          <button
                            type="button"
                            role="switch"
                            aria-checked="${isVis ? 'true' : 'false'}"
                            aria-label="Hiển thị ${escapeHtml(unit.title)} với học sinh"
                            data-topic-visible-toggle="${uIdx}"
                            class="cadmin-toggle ${isVis ? 'is-on' : ''}"
                          >
                            <span class="cadmin-toggle-knob"></span>
                          </button>
                        </div>
                        <div class="cadmin-move-group" role="group" aria-label="Đổi thứ tự ${escapeHtml(unit.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-up="${uIdx}"
                            ${uIdx === 0 ? 'disabled' : ''}
                            aria-label="Chuyển ${escapeHtml(unit.title)} lên trên"
                            title="Chuyển lên trên"
                          >${ICONS.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-topic-down="${uIdx}"
                            ${uIdx === units.length - 1 ? 'disabled' : ''}
                            aria-label="Chuyển ${escapeHtml(unit.title)} xuống dưới"
                            title="Chuyển xuống dưới"
                          >${ICONS.chevronDown}</button>
                        </div>
                        <span class="cadmin-chevron" aria-hidden="true">${ICONS.chevronRight}</span>
                      </div>
                    </div>
                  `;
                })
                .join('');

        return `
          <div class="cadmin-shell">
            ${errorBannerHtml}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
                ${ICONS.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">Nội dung khóa học</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Nội dung khóa học</h1>
                <p class="cadmin-page-sub">${units.length} chủ đề · ${readiness.totalItems} mục.<span class="mob-hide"> Bấm vào một chủ đề để xem và sửa các mục bên trong.</span></p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-add-topic" class="cadmin-btn-primary">
                  ${ICONS.plus}
                  <span>Thêm chủ đề</span>
                </button>
              </div>
            </div>

            <div class="cadmin-topic-list">
              ${topicsHtml}
            </div>
          </div>
        `;
      }

      // Screen 3: Topic Detail (Chi tiết chủ đề)
      if (view === 'topic_detail') {
        const safeTopicIdx = Math.max(
          0,
          Math.min(
            Number.isInteger(appState.courseStudioTopicIdx) ? appState.courseStudioTopicIdx : 0,
            Math.max(0, units.length - 1)
          )
        );
        appState.courseStudioTopicIdx = safeTopicIdx;
        const unit = units[safeTopicIdx];
        if (!unit) {
          appState.courseStudioView = 'topics';
          return '';
        }
        const unitItems = Array.isArray(unit.items) ? unit.items : [];
        const counts = { all: unitItems.length, lecture: 0, document: 0, exam: 0, link: 0 };
        unitItems.forEach((it) => {
          counts[it.type] = (counts[it.type] || 0) + 1;
        });
        const activeFilter = ['all', 'lecture', 'document', 'exam', 'link'].includes(
          appState.courseStudioItemTypeFilter
        )
          ? appState.courseStudioItemTypeFilter
          : 'all';

        const filteredEntries = unitItems
          .map((item, origIdx) => ({ item, origIdx }))
          .filter(({ item }) => activeFilter === 'all' || item.type === activeFilter);

        const renameBarHtml = appState.courseStudioRenamingTopic
          ? `
            <div class="cadmin-rename-row">
              <label for="cadmin-rename-topic-input" class="sr-only">Đổi tên chủ đề</label>
              <input id="cadmin-rename-topic-input" type="text" class="cadmin-input" value="${escapeHtml(unit.title)}" placeholder="VD: UNIT 1" />
              <button type="button" id="btn-cadmin-rename-topic-save" class="cadmin-btn-primary cadmin-btn-sm">Lưu tên</button>
              <button type="button" id="btn-cadmin-rename-topic-cancel" class="cadmin-btn-outline cadmin-btn-sm">Hủy</button>
            </div>
          `
          : '';

        const itemsHtml =
          filteredEntries.length === 0
            ? `
              <div class="cadmin-empty-state">
                <div class="cadmin-empty-icon" aria-hidden="true">${ICONS.bookOpen}</div>
                <h2 class="cadmin-empty-title">${
                  unitItems.length === 0 ? 'Chủ đề chưa có mục nào' : 'Không có mục nào thuộc bộ lọc này'
                }</h2>
                <p class="cadmin-empty-desc">Nhấn "+ Thêm mục" để bổ sung bài giảng, tài liệu, đề thi hoặc liên kết học tập.</p>
                <button type="button" id="btn-cadmin-empty-add-item" class="cadmin-btn-primary cadmin-btn-sm">
                  ${ICONS.plus}
                  <span>Thêm mục</span>
                </button>
              </div>
            `
            : filteredEntries
                .map(({ item, origIdx }, filteredIdx) => {
                  const metaLine = formatCourseItemMetaLine(item);
                  const hiddenTag = item.visible === false ? ' · Đang ẩn' : '';
                  const prevOrigIdx = filteredIdx > 0 ? filteredEntries[filteredIdx - 1].origIdx : -1;
                  const nextOrigIdx =
                    filteredIdx < filteredEntries.length - 1 ? filteredEntries[filteredIdx + 1].origIdx : -1;
                  return `
                    <div
                      class="cadmin-item-card ${item.visible === false ? 'is-hidden-item' : ''}"
                      draggable="true"
                      data-item-orig-idx="${origIdx}"
                    >
                      <button
                        type="button"
                        class="cadmin-drag-handle"
                        data-item-drag-handle="${safeTopicIdx}:${origIdx}"
                        aria-label="Kéo đổi thứ tự ${escapeHtml(item.title)}"
                        title="Kéo hoặc phím mũi tên lên/xuống để đổi thứ tự"
                      >${ICONS.gripDots}</button>
                      <div class="cadmin-item-icon is-${escapeHtml(item.type)}" aria-hidden="true">
                        ${getCourseAdminItemIcon(item.type)}
                      </div>
                      <div class="cadmin-item-main" data-edit-topic-item="${origIdx}">
                        <h3 class="cadmin-item-title">${escapeHtml(item.title)}</h3>
                        <div class="cadmin-item-meta">${escapeHtml(metaLine + hiddenTag)}</div>
                      </div>
                      <div class="cadmin-item-right">
                        <span class="cadmin-chip is-${escapeHtml(item.type)}">${escapeHtml(
                          getCourseItemTypeLabel(item.type)
                        )}</span>
                        <div class="cadmin-move-group" role="group" aria-label="Đổi thứ tự ${escapeHtml(item.title)}">
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-up="${safeTopicIdx}:${origIdx}:${prevOrigIdx}"
                            ${prevOrigIdx < 0 ? 'disabled' : ''}
                            aria-label="Chuyển ${escapeHtml(item.title)} lên trên"
                            title="Chuyển lên trên"
                          >${ICONS.chevronUp}</button>
                          <button
                            type="button"
                            class="cadmin-move-btn"
                            data-move-item-down="${safeTopicIdx}:${origIdx}:${nextOrigIdx}"
                            ${nextOrigIdx < 0 ? 'disabled' : ''}
                            aria-label="Chuyển ${escapeHtml(item.title)} xuống dưới"
                            title="Chuyển xuống dưới"
                          >${ICONS.chevronDown}</button>
                        </div>
                        <div class="cadmin-item-actions">
                          <button
                            type="button"
                            class="cadmin-icon-btn"
                            data-edit-topic-item="${origIdx}"
                            aria-label="Chỉnh sửa ${escapeHtml(item.title)}"
                            title="Chỉnh sửa mục"
                          >${ICONS.editPen}</button>
                          <button
                            type="button"
                            class="cadmin-icon-btn is-danger"
                            data-delete-topic-item="${origIdx}"
                            aria-label="Xóa ${escapeHtml(item.title)}"
                            title="Xóa mục"
                          >${ICONS.trash}</button>
                        </div>
                      </div>
                    </div>
                  `;
                })
                .join('');

        return `
          <div class="cadmin-shell">
            ${errorBannerHtml}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="topics" aria-label="Quay lại Nội dung khóa học">
                ${ICONS.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">Nội dung khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">${escapeHtml(unit.title)}</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">${escapeHtml(unit.title)}</h1>
                <p class="cadmin-page-sub">${unitItems.length} mục · kéo ⋮⋮ hoặc bấm ↑↓ để đổi thứ tự</p>
              </div>
              <div class="cadmin-head-actions">
                <button type="button" id="btn-cadmin-rename-topic" class="cadmin-btn-outline">
                  ${ICONS.editPen}
                  <span>Đổi tên chủ đề</span>
                </button>
                <button type="button" id="btn-cadmin-add-item" class="cadmin-btn-primary">
                  ${ICONS.plus}
                  <span>Thêm mục</span>
                </button>
              </div>
            </div>

            ${renameBarHtml}

            <div class="cadmin-filter-bar mob-chip-rail" role="group" aria-label="Lọc theo loại mục">
              <button type="button" data-cadmin-item-filter="all" class="cadmin-filter-pill ${activeFilter === 'all' ? 'is-active' : ''}">Tất cả ${counts.all}</button>
              <button type="button" data-cadmin-item-filter="lecture" class="cadmin-filter-pill ${activeFilter === 'lecture' ? 'is-active' : ''}">Bài giảng ${counts.lecture}</button>
              <button type="button" data-cadmin-item-filter="document" class="cadmin-filter-pill ${activeFilter === 'document' ? 'is-active' : ''}">Tài liệu ${counts.document}</button>
              <button type="button" data-cadmin-item-filter="exam" class="cadmin-filter-pill ${activeFilter === 'exam' ? 'is-active' : ''}">Đề thi ${counts.exam}</button>
              <button type="button" data-cadmin-item-filter="link" class="cadmin-filter-pill ${activeFilter === 'link' ? 'is-active' : ''}">Liên kết ${counts.link}</button>
            </div>

            <div class="cadmin-item-list">
              ${itemsHtml}
            </div>
          </div>
        `;
      }

      // Screen 4: 4-Step Accordion Item Editor
      if (view === 'item_editor') {
        const uIdx = appState.courseStudioSelectedUnitIdx;
        const unit = units[uIdx] || units[0];
        const itemDraft = appState.courseStudioItemDraft;
        if (!unit || !itemDraft) {
          appState.courseStudioView = 'topic_detail';
          return '';
        }
        const activeStep = [1, 2, 3, 4].includes(appState.courseStudioEditorStep)
          ? appState.courseStudioEditorStep
          : 1;
        const type = itemDraft.type || 'lecture';
        const typeLabel = getCourseItemTypeLabel(type);
        const displayTitle = String(itemDraft.title || '').trim() || 'Chưa đặt tên mục';
        const metaLine = formatCourseItemMetaLine(itemDraft);
        const step2HeadingMap = {
          exam: 'Nội dung đề thi',
          lecture: 'Nội dung bài giảng',
          document: 'Nội dung tài liệu',
          link: 'Nội dung liên kết',
        };
        const step2Title = step2HeadingMap[type] || 'Nội dung mục học';
        const step3Summary = formatCourseStep3Summary(itemDraft);
        const step4Summary = `${itemDraft.visible !== false ? 'Hiển thị' : 'Đang ẩn'} · ${
          itemDraft.required !== false ? 'Bắt buộc' : 'Tự chọn'
        }`;

        const step2BodyHtml =
          type === 'exam'
            ? `
              <div class="cadmin-field">
                <label for="cadmin-item-exam-select" class="cadmin-field-label">Chọn đề thi từ ngân hàng đề</label>
                <select id="cadmin-item-exam-select" class="cadmin-select">
                  <option value="">-- Chọn đề thi liên kết --</option>
                  ${examsList
                    .map(
                      (ex) =>
                        `<option value="${escapeHtml(ex.id)}" ${
                          itemDraft.examId === ex.id ? 'selected' : ''
                        }>${escapeHtml(ex.title)} (${(ex.questions || []).length} câu · ${
                          ex.durationMinutes || 40
                        } phút)</option>`
                    )
                    .join('')}
                </select>
                <p class="cadmin-field-hint">Chọn đề thi sẽ tự động điền số câu hỏi và thời gian làm bài.</p>
              </div>
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-questions" class="cadmin-field-label">Số câu hỏi</label>
                  <input id="cadmin-item-questions" type="number" min="0" max="300" class="cadmin-input tabular-nums" value="${escapeHtml(itemDraft.questionCount || '')}" placeholder="44" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Thời gian làm bài</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${escapeHtml(itemDraft.duration)}" placeholder="40 phút" />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">Hướng dẫn làm bài (tuỳ chọn)</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Lưu ý cho học sinh trước khi vào phòng thi...">${escapeHtml(itemDraft.rawContent)}</textarea>
              </div>
            `
            : `
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-item-duration" class="cadmin-field-label">Thời lượng dự kiến</label>
                  <input id="cadmin-item-duration" type="text" class="cadmin-input" value="${escapeHtml(itemDraft.duration)}" placeholder="15 phút" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-item-url" class="cadmin-field-label">Đường dẫn URL / Google Drive</label>
                  <input id="cadmin-item-url" type="url" class="cadmin-input" value="${escapeHtml(itemDraft.url)}" placeholder="https://..." />
                </div>
              </div>
              <div class="cadmin-field">
                <label for="cadmin-item-content" class="cadmin-field-label">Nội dung / Ghi chú cho học sinh</label>
                <textarea id="cadmin-item-content" class="cadmin-textarea" rows="3" placeholder="Nhập nội dung bài giảng, tóm tắt ngữ pháp hoặc hướng dẫn...">${escapeHtml(itemDraft.rawContent)}</textarea>
              </div>
              <div class="cadmin-upload-box">
                <div class="cadmin-upload-info">
                  ${
                    itemDraft.attachment?.url
                      ? `<strong>${escapeHtml(itemDraft.attachment.name || 'Tệp đính kèm')}</strong><span>${escapeHtml(
                          itemDraft.attachment.fileType || 'FILE'
                        )}${itemDraft.attachment.fileSize ? ` · ${escapeHtml(itemDraft.attachment.fileSize)}` : ''}</span>`
                      : `<strong>Đính kèm tệp, Video MP4 hoặc ứng dụng HTML/ZIP</strong><span>Hỗ trợ PDF, Word, Video MP4, Audio, Ảnh, hoặc gói HTML tương tác (tối đa 15 MB).</span>`
                  }
                </div>
                <div class="flex items-center gap-2 flex-wrap">
                  <input id="cadmin-item-file-input" type="file" accept=".pdf,.doc,.docx,.mp3,.wav,.m4a,.mp4,.webm,.mov,video/mp4,video/webm,video/quicktime,.png,.jpg,.jpeg,.webp,.gif,.html,.htm,.zip,.txt" class="hidden" />
                  <button type="button" id="btn-cadmin-item-upload" class="cadmin-btn-outline cadmin-btn-sm" ${
                    isUploadingCourseAttachment ? 'disabled' : ''
                  }>
                    ${ICONS.upload}
                    <span>${isUploadingCourseAttachment ? 'Đang tải...' : 'Tải tệp lên'}</span>
                  </button>
                  ${
                    itemDraft.attachment?.url
                      ? `<button type="button" id="btn-cadmin-item-remove-att" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">Gỡ tệp</button>`
                      : ''
                  }
                </div>
              </div>
            `;

        return `
          <div class="cadmin-shell">
            ${errorBannerHtml}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" id="btn-cadmin-editor-back" aria-label="Quay lại ${escapeHtml(unit.title)}">
                ${ICONS.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topics">Nội dung khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="topic_detail">${escapeHtml(unit.title)}</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span id="cadmin-crumb-item-title" class="cadmin-crumb-current">${escapeHtml(displayTitle)}</span>
              </div>
            </nav>

            <div class="cadmin-preview-block">
              <div class="cadmin-preview-label">XEM TRƯỚC (HỌC SINH SẼ THẤY)</div>
              <div class="cadmin-preview-card" aria-live="polite">
                <span class="cadmin-drag-handle" aria-hidden="true">${ICONS.gripDots}</span>
                <div id="cadmin-preview-icon" class="cadmin-item-icon is-${escapeHtml(type)}" aria-hidden="true">
                  ${getCourseAdminItemIcon(type)}
                </div>
                <div class="cadmin-item-main" style="cursor:default;">
                  <h2 id="cadmin-preview-title" class="cadmin-item-title">${escapeHtml(displayTitle)}</h2>
                  <div id="cadmin-preview-meta" class="cadmin-item-meta">${escapeHtml(metaLine)}</div>
                </div>
                <span id="cadmin-preview-badge" class="cadmin-chip is-${escapeHtml(type)}">${escapeHtml(typeLabel)}</span>
              </div>
            </div>

            <div class="cadmin-step-list">
              <!-- Step 1 -->
              <section class="cadmin-step-card ${activeStep === 1 ? 'is-open' : ''}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="1" aria-expanded="${activeStep === 1}">
                  <span class="cadmin-step-num" aria-hidden="true">1</span>
                  <span class="cadmin-step-title">Thông tin cơ bản</span>
                  <span id="cadmin-step1-summary" class="cadmin-step-summary">${escapeHtml(typeLabel)} · ${escapeHtml(displayTitle)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${ICONS.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field">
                    <span class="cadmin-field-label">Loại mục</span>
                    <div class="cadmin-seg-control" role="group" aria-label="Loại mục">
                      <button type="button" data-cadmin-item-type="lecture" class="cadmin-seg-btn ${type === 'lecture' ? 'is-active' : ''}">Bài giảng</button>
                      <button type="button" data-cadmin-item-type="document" class="cadmin-seg-btn ${type === 'document' ? 'is-active' : ''}">Tài liệu</button>
                      <button type="button" data-cadmin-item-type="exam" class="cadmin-seg-btn ${type === 'exam' ? 'is-active' : ''}">Đề thi</button>
                      <button type="button" data-cadmin-item-type="link" class="cadmin-seg-btn ${type === 'link' ? 'is-active' : ''}">Liên kết</button>
                    </div>
                  </div>
                  <div class="cadmin-field">
                    <label for="cadmin-item-title" class="cadmin-field-label">Tên mục</label>
                    <input id="cadmin-item-title" type="text" class="cadmin-input" value="${escapeHtml(itemDraft.title)}" placeholder="VD: E12 UNIT 1 EXERCISE" />
                  </div>
                </div>
              </section>

              <!-- Step 2 -->
              <section class="cadmin-step-card ${activeStep === 2 ? 'is-open' : ''}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="2" aria-expanded="${activeStep === 2}">
                  <span class="cadmin-step-num" aria-hidden="true">2</span>
                  <span class="cadmin-step-title">${escapeHtml(step2Title)}</span>
                  <span id="cadmin-step2-summary" class="cadmin-step-summary">${escapeHtml(metaLine)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${ICONS.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  ${step2BodyHtml}
                </div>
              </section>

              <!-- Step 3 -->
              <section class="cadmin-step-card ${activeStep === 3 ? 'is-open' : ''}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="3" aria-expanded="${activeStep === 3}">
                  <span class="cadmin-step-num" aria-hidden="true">3</span>
                  <span class="cadmin-step-title">Hạn nộp &amp; số lần làm bài</span>
                  <span id="cadmin-step3-summary" class="cadmin-step-summary">${escapeHtml(step3Summary)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${ICONS.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-item-due" class="cadmin-field-label">Hạn nộp</label>
                      <input id="cadmin-item-due" type="text" class="cadmin-input" value="${escapeHtml(itemDraft.dueDate)}" placeholder="22/11/2026 · 23:59" />
                      <p class="cadmin-field-hint">Định dạng gợi ý: DD/MM/YYYY · HH:mm (để trống nếu không giới hạn).</p>
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-item-attempts" class="cadmin-field-label">Số lần làm tối đa</label>
                      <input id="cadmin-item-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${escapeHtml(itemDraft.maxAttempts ?? '')}" placeholder="2" />
                      <p class="cadmin-field-hint">Nhập 0 nếu cho phép học sinh làm lại không giới hạn.</p>
                    </div>
                  </div>
                </div>
              </section>

              <!-- Step 4 -->
              <section class="cadmin-step-card ${activeStep === 4 ? 'is-open' : ''}">
                <button type="button" class="cadmin-step-head" data-cadmin-step="4" aria-expanded="${activeStep === 4}">
                  <span class="cadmin-step-num" aria-hidden="true">4</span>
                  <span class="cadmin-step-title">Hiển thị &amp; yêu cầu</span>
                  <span id="cadmin-step4-summary" class="cadmin-step-summary">${escapeHtml(step4Summary)}</span>
                  <span class="cadmin-step-chev" aria-hidden="true">${ICONS.chevronDown}</span>
                </button>
                <div class="cadmin-step-body">
                  <div class="cadmin-switch-row">
                    <div class="cadmin-switch-text">
                      <div class="cadmin-switch-title">Hiển thị với học sinh</div>
                      <div class="cadmin-switch-sub">Tắt để tạm ẩn mục này khỏi hành trình học tập của học sinh.</div>
                    </div>
                    <button
                      type="button"
                      id="cadmin-item-visible"
                      role="switch"
                      aria-checked="${itemDraft.visible !== false ? 'true' : 'false'}"
                      aria-label="Hiển thị với học sinh"
                      class="cadmin-toggle ${itemDraft.visible !== false ? 'is-on' : ''}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                  <div class="cadmin-switch-row">
                    <div class="cadmin-switch-text">
                      <div class="cadmin-switch-title">Bắt buộc hoàn thành</div>
                      <div class="cadmin-switch-sub">Tính vào tiến độ hoàn thành khóa học và cảnh báo nợ đề thi.</div>
                    </div>
                    <button
                      type="button"
                      id="cadmin-item-required"
                      role="switch"
                      aria-checked="${itemDraft.required !== false ? 'true' : 'false'}"
                      aria-label="Bắt buộc hoàn thành"
                      class="cadmin-toggle ${itemDraft.required !== false ? 'is-on' : ''}"
                    >
                      <span class="cadmin-toggle-knob"></span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <div class="cadmin-editor-actions">
              <button type="button" id="btn-cadmin-item-cancel" class="cadmin-btn-outline">Hủy</button>
              <button type="button" id="btn-cadmin-item-save" class="cadmin-btn-primary" ${
                isSavingCourse ? 'disabled' : ''
              }>${isSavingCourse ? 'Đang lưu...' : 'Lưu thay đổi'}</button>
            </div>
          </div>
        `;
      }

      // Screen 5: Students & Progress (Học sinh & tiến độ)
      if (view === 'students') {
        const progressData = computeCourseStudentProgressRows(draft);
        const { visibleRows, needsRemindRows, classOptions, activeClassFilter, kpi } = progressData;
        const filterRemindOnly = Boolean(appState.courseStudioProgressNeedsRemindOnly);

        const classFilterControlHtml =
          classOptions.length > 1
            ? `
              <select id="cadmin-progress-class-select" class="cadmin-table-select" aria-label="Lọc theo lớp">
                <option value="ALL" ${activeClassFilter === 'ALL' ? 'selected' : ''}>Tất cả lớp</option>
                ${classOptions
                  .map(
                    (cls) =>
                      `<option value="${escapeHtml(cls)}" ${
                        activeClassFilter.toUpperCase() === cls.toUpperCase() ? 'selected' : ''
                      }>Lớp ${escapeHtml(cls)}</option>`
                  )
                  .join('')}
              </select>
            `
            : `<span class="cadmin-table-pill is-active">${
                classOptions.length === 1 ? `Lớp ${escapeHtml(classOptions[0])}` : 'Tất cả lớp'
              }</span>`;

        const rowsHtml =
          visibleRows.length === 0
            ? `
              <tr>
                <td colspan="6" style="text-align:center;padding:30px 14px;color:var(--cadmin-muted);">
                  ${
                    filterRemindOnly
                      ? 'Tuyệt vời! Không có học sinh nào cần nhắc nhở.'
                      : 'Chưa có học sinh nào thuộc lớp áp dụng của khóa học này.'
                  }
                </td>
              </tr>
            `
            : visibleRows
                .map((row) => {
                  const scoreHtml =
                    row.avgScore !== null && Number.isFinite(row.avgScore)
                      ? `<span class="cadmin-score-val">${escapeHtml(formatScore(row.avgScore))}</span>`
                      : `<span class="cadmin-score-val is-empty">–</span>`;
                  const remindBtnHtml = row.needsRemind
                    ? `<button type="button" class="cadmin-remind-btn ${
                        row.reminded ? 'is-sent' : ''
                      }" data-remind-student="${escapeHtml(row.student.code)}">${
                        row.reminded ? 'Đã nhắc ✓' : 'Nhắc nhở'
                      }</button>`
                    : '';
                  return `
                    <tr>
                      <td>
                        <div class="cadmin-student-cell">
                          <span class="cadmin-avatar is-c${row.avatarIdx}" aria-hidden="true">${escapeHtml(row.initials)}</span>
                          <div class="min-w-0">
                            <div class="cadmin-student-name">${escapeHtml(row.student.name || row.student.code)}</div>
                            <div class="cadmin-student-code tabular-nums">${escapeHtml(row.student.code)}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div class="cadmin-current-lesson" title="${escapeHtml(row.currentLesson)}">${escapeHtml(
                          row.currentLesson
                        )}</div>
                      </td>
                      <td>
                        <div class="cadmin-bar-wrap">
                          <div class="cadmin-bar-track" aria-hidden="true">
                            <div class="cadmin-bar-fill" style="width:${Math.max(
                              0,
                              Math.min(100, row.overallPct)
                            )}%"></div>
                          </div>
                          <span class="cadmin-bar-pct">${row.overallPct}%</span>
                        </div>
                      </td>
                      <td>${scoreHtml}</td>
                      <td>
                        <span class="cadmin-status-pill ${row.statusCls}">${escapeHtml(row.statusLabel)}</span>
                      </td>
                      <td style="text-align:right;">${remindBtnHtml}</td>
                    </tr>
                  `;
                })
                .join('');

        return `
          <div class="cadmin-shell">
            ${renderHeroCardHtml({ showBackToHub: true })}

            <nav class="cadmin-subtabs mob-chip-rail" role="tablist" aria-label="Điều hướng nhanh khóa học">
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="topics" class="cadmin-subtab">
                ${ICONS.bookOpen}
                <span>Nội dung</span>
              </button>
              <button type="button" role="tab" aria-selected="false" data-cadmin-nav="info" class="cadmin-subtab">
                ${ICONS.doc}
                <span>Thông tin chung</span>
              </button>
              <button type="button" role="tab" aria-selected="true" data-cadmin-nav="students" class="cadmin-subtab is-active">
                ${ICONS.users}
                <span>Học sinh &amp; tiến độ</span>
              </button>
            </nav>

            <section class="cadmin-kpi-grid mob-kpi-strip" aria-label="Thống kê tiến độ khóa học">
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${kpi.total}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Tổng số học sinh</span><span class="mob-only">Tổng HS</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${kpi.inProgress}</div>
                <div class="cadmin-kpi-label">Đang học</div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${kpi.notStarted}</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Chưa bắt đầu</span><span class="mob-only">Chưa học</span></div>
              </div>
              <div class="cadmin-kpi-card">
                <div class="cadmin-kpi-val">${
                  kpi.avgScore !== null && Number.isFinite(kpi.avgScore)
                    ? escapeHtml(formatScore(kpi.avgScore))
                    : '–'
                }</div>
                <div class="cadmin-kpi-label"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></div>
              </div>
            </section>

            <section class="cadmin-table-card" aria-label="Tiến độ từng học sinh">
              <div class="cadmin-table-toolbar">
                <h2 class="cadmin-table-title">Tiến độ từng học sinh</h2>
                <div class="cadmin-table-actions">
                  ${classFilterControlHtml}
                  <button
                    type="button"
                    id="btn-cadmin-filter-remind"
                    aria-pressed="${filterRemindOnly}"
                    class="cadmin-table-pill ${filterRemindOnly ? 'is-active' : ''}"
                  >
                    Cần nhắc nhở (${needsRemindRows.length})
                  </button>
                  <button type="button" id="btn-cadmin-export-progress" class="cadmin-table-pill is-outline">
                    Xuất Excel
                  </button>
                  <button
                    type="button"
                    id="btn-cadmin-bulk-remind"
                    class="cadmin-table-pill is-active"
                    ${needsRemindRows.length === 0 ? 'disabled' : ''}
                  >
                    Gửi nhắc nhở (${needsRemindRows.length})
                  </button>
                </div>
              </div>

              <div class="cadmin-table-scroll">
                <table class="cadmin-progress-table">
                  <thead>
                    <tr>
                      <th>HỌC SINH</th>
                      <th>ĐANG HỌC Ở</th>
                      <th>TIẾN ĐỘ KHÓA HỌC</th>
                      <th>ĐIỂM</th>
                      <th>TRẠNG THÁI</th>
                      <th></th>
                    </tr>
                  </thead>
                  <tbody>
                    ${rowsHtml}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        `;
      }

      // Sub-view: Course Info (Thông tin khóa học)
      if (view === 'info') {
        const managedClasses = getManagedClasses();
        const selectedClasses = parseCourseTargetClasses(draft.targetClass);
        const allPickerClasses = [...managedClasses];
        selectedClasses.forEach((cls) => {
          if (!allPickerClasses.some((m) => m.toUpperCase() === cls.toUpperCase())) {
            allPickerClasses.push(cls);
          }
        });
        const allSelected = selectedClasses.length === 0;
        const activeGrad =
          COURSE_COVER_GRADIENTS.find((g) => g.key === draft.gradient) || COURSE_COVER_GRADIENTS[0];

        return `
          <div class="cadmin-shell">
            ${errorBannerHtml}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
                ${ICONS.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">Thông tin khóa học</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Thông tin khóa học</h1>
                <p class="cadmin-page-sub mob-hide">Cập nhật tên khóa học, mô tả, giảng viên phụ trách, lớp áp dụng và ảnh bìa.</p>
              </div>
            </div>

            <section class="cadmin-form-card">
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-info-title" class="cadmin-field-label">Tên khóa học</label>
                  <input id="cadmin-info-title" type="text" class="cadmin-input" value="${escapeHtml(draft.title)}" placeholder="VD: ENGLISH 12 – 12A1" />
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-info-instructor" class="cadmin-field-label">Giáo viên phụ trách</label>
                  <input id="cadmin-info-instructor" type="text" class="cadmin-input" value="${escapeHtml(draft.instructorName)}" placeholder="Cô Mai Huỳnh" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-info-desc" class="cadmin-field-label">Mô tả khóa học</label>
                <textarea id="cadmin-info-desc" class="cadmin-textarea" rows="3" placeholder="Giới thiệu mục tiêu, nội dung và phương pháp học...">${escapeHtml(draft.subtitle)}</textarea>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">Lớp học áp dụng</span>
                <div class="cadmin-class-chips mob-chip-rail" role="group" aria-label="Chọn lớp áp dụng">
                  <button type="button" data-cadmin-class-chip="ALL" class="cadmin-class-chip ${allSelected ? 'is-selected' : ''}">Tất cả lớp</button>
                  ${allPickerClasses
                    .map((cls) => {
                      const isSel = selectedClasses.some((c) => c.toUpperCase() === cls.toUpperCase());
                      return `<button type="button" data-cadmin-class-chip="${escapeHtml(cls)}" class="cadmin-class-chip ${isSel ? 'is-selected' : ''}">Lớp ${escapeHtml(cls)}</button>`;
                    })
                    .join('')}
                </div>
                <div class="flex items-center gap-2 flex-wrap mt-2">
                  <label for="cadmin-custom-class-input" class="sr-only">Thêm tên lớp mới</label>
                  <input id="cadmin-custom-class-input" type="text" class="cadmin-input" style="max-width:220px;min-height:40px;" placeholder="Thêm lớp khác (VD: 12A2)" />
                  <button type="button" id="btn-cadmin-add-custom-class" class="cadmin-btn-soft cadmin-btn-sm">+ Thêm lớp</button>
                </div>
              </div>

              <hr class="cadmin-form-divider" />

              <div class="cadmin-field">
                <span class="cadmin-field-label">Ảnh bìa &amp; màu đại diện</span>
                <div class="cadmin-cover-row">
                  <div class="cadmin-cover-preview" style="${
                    draft.coverImage ? '' : `background:${activeGrad.css};`
                  }">
                    ${
                      draft.coverImage
                        ? `<img src="${escapeHtml(draft.coverImage)}" alt="Ảnh bìa khóa học" />`
                        : ICONS.gradCapOutline
                    }
                  </div>
                  <div class="flex flex-col gap-3 min-w-0 flex-1">
                    <div class="flex items-center gap-2 flex-wrap">
                      <input id="cadmin-cover-file-input" type="file" accept=".png,.jpg,.jpeg,.webp,.gif" class="hidden" />
                      <button type="button" id="btn-cadmin-upload-cover" class="cadmin-btn-outline cadmin-btn-sm" ${
                        isUploadingCourseCover ? 'disabled' : ''
                      }>
                        ${ICONS.image}
                        <span>${isUploadingCourseCover ? 'Đang tải ảnh...' : 'Tải ảnh bìa'}</span>
                      </button>
                      ${
                        draft.coverImage
                          ? `<button type="button" id="btn-cadmin-remove-cover" class="cadmin-btn-outline cadmin-btn-danger cadmin-btn-sm">Xóa ảnh</button>`
                          : ''
                      }
                    </div>
                    <div class="cadmin-gradient-grid" role="group" aria-label="Chọn màu đại diện">
                      ${COURSE_COVER_GRADIENTS.map(
                        (g) => `
                          <button
                            type="button"
                            data-cadmin-gradient="${escapeHtml(g.key)}"
                            class="cadmin-gradient-swatch ${draft.gradient === g.key ? 'is-active' : ''}"
                            style="background:${g.css};"
                            aria-label="${escapeHtml(g.label)}"
                            title="${escapeHtml(g.label)}"
                          ></button>
                        `
                      ).join('')}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay lại</button>
              <button type="button" id="btn-cadmin-save-info" class="cadmin-btn-primary" ${
                isSavingCourse ? 'disabled' : ''
              }>${isSavingCourse ? 'Đang lưu...' : 'Lưu thông tin khóa học'}</button>
            </div>
          </div>
        `;
      }

      // Sub-view: Grading & Rules (Chấm điểm & quy định)
      if (view === 'grading') {
        const gp = draft.gradingPolicy || {
          scale: 10,
          passScore: 5,
          defaultMaxAttempts: 2,
          defaultDueDays: 7,
          latePolicy: 'allow',
          configured: false,
        };
        return `
          <div class="cadmin-shell">
            ${errorBannerHtml}
            <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
              <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
                ${ICONS.chevronLeft}
              </button>
              <div class="cadmin-breadcrumbs">
                <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
                <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
                <span class="cadmin-crumb-current">Chấm điểm &amp; quy định</span>
              </div>
            </nav>

            <div class="cadmin-page-head">
              <div class="cadmin-page-head-left">
                <h1 class="cadmin-page-title">Chấm điểm &amp; quy định</h1>
                <p class="cadmin-page-sub mob-hide">Thiết lập thang điểm, điểm đạt chuẩn, số lần làm bài mặc định và quy định nộp muộn.</p>
              </div>
            </div>

            <section class="cadmin-form-card">
              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-scale" class="cadmin-field-label">Thang điểm</label>
                  <select id="cadmin-grading-scale" class="cadmin-select">
                    <option value="10" ${Number(gp.scale) === 10 ? 'selected' : ''}>Thang điểm 10 (chuẩn THPT)</option>
                    <option value="100" ${Number(gp.scale) === 100 ? 'selected' : ''}>Thang điểm 100 (%)</option>
                  </select>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-pass" class="cadmin-field-label">Điểm đạt tối thiểu</label>
                  <input id="cadmin-grading-pass" type="number" step="0.5" min="0" max="100" class="cadmin-input tabular-nums" value="${escapeHtml(gp.passScore)}" />
                </div>
              </div>

              <div class="cadmin-field-grid">
                <div class="cadmin-field">
                  <label for="cadmin-grading-attempts" class="cadmin-field-label">Số lần làm bài mặc định cho đề thi mới</label>
                  <input id="cadmin-grading-attempts" type="number" min="0" max="50" class="cadmin-input tabular-nums" value="${escapeHtml(gp.defaultMaxAttempts)}" />
                  <p class="cadmin-field-hint">Nhập 0 nếu cho phép làm lại không giới hạn.</p>
                </div>
                <div class="cadmin-field">
                  <label for="cadmin-grading-due-days" class="cadmin-field-label">Hạn nộp mặc định (số ngày kể từ ngày giao)</label>
                  <input id="cadmin-grading-due-days" type="number" min="0" max="365" class="cadmin-input tabular-nums" value="${escapeHtml(gp.defaultDueDays)}" />
                </div>
              </div>

              <div class="cadmin-field">
                <label for="cadmin-grading-late" class="cadmin-field-label">Quy định khi học sinh nộp bài quá hạn</label>
                <select id="cadmin-grading-late" class="cadmin-select">
                  <option value="allow" ${gp.latePolicy === 'allow' ? 'selected' : ''}>Cho phép nộp muộn và gắn nhãn cảnh báo</option>
                  <option value="deduct" ${gp.latePolicy === 'deduct' ? 'selected' : ''}>Cho phép nộp muộn nhưng trừ điểm chuyên cần</option>
                  <option value="block" ${gp.latePolicy === 'block' ? 'selected' : ''}>Khóa bài thi ngay khi hết hạn nộp</option>
                </select>
              </div>
            </section>

            <div class="cadmin-editor-actions">
              <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay lại</button>
              <button type="button" id="btn-cadmin-save-grading" class="cadmin-btn-primary" ${
                isSavingCourse ? 'disabled' : ''
              }>${isSavingCourse ? 'Đang lưu...' : 'Lưu quy định chấm điểm'}</button>
            </div>
          </div>
        `;
      }

      // Sub-view: Publish & Visibility (Xuất bản & hiển thị)
      const ps = draft.publishSettings || {
        mode: 'immediate',
        openAt: '',
        closeAt: '',
        allowPreviewBeforeOpen: false,
        showInCatalog: true,
      };
      return `
        <div class="cadmin-shell">
          ${errorBannerHtml}
          <nav class="cadmin-breadcrumb-bar" aria-label="Đường dẫn">
            <button type="button" class="cadmin-back-circle" data-cadmin-nav="hub" aria-label="Quay lại Cài đặt khóa học">
              ${ICONS.chevronLeft}
            </button>
            <div class="cadmin-breadcrumbs">
              <button type="button" class="cadmin-crumb-btn" data-cadmin-nav="hub">Cài đặt khóa học</button>
              <span class="cadmin-crumb-sep" aria-hidden="true">›</span>
              <span class="cadmin-crumb-current">Xuất bản &amp; hiển thị</span>
            </div>
          </nav>

          <div class="cadmin-page-head">
            <div class="cadmin-page-head-left">
              <h1 class="cadmin-page-title">Xuất bản &amp; hiển thị</h1>
              <p class="cadmin-page-sub mob-hide">Chọn trạng thái khóa học, thời điểm mở cho học sinh và xem thử giao diện thực tế.</p>
            </div>
            <div class="cadmin-head-actions">
              <button type="button" id="btn-cadmin-preview-student" class="cadmin-btn-outline">
                ${ICONS.eye}
                <span>Xem như học sinh</span>
              </button>
            </div>
          </div>

          <section class="cadmin-form-card">
            <div class="cadmin-field">
              <span class="cadmin-field-label">Trạng thái phát hành</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Trạng thái khóa học">
                <button type="button" role="radio" aria-checked="${!isPublished}" data-cadmin-pub-status="draft" class="cadmin-radio-card ${!isPublished ? 'is-selected' : ''}">
                  <div>
                    <div class="cadmin-switch-title">Bản nháp</div>
                    <div class="cadmin-switch-sub">Chỉ giáo viên nhìn thấy. Học sinh chưa thể truy cập khóa học này.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${isPublished}" data-cadmin-pub-status="published" class="cadmin-radio-card ${isPublished ? 'is-selected' : ''}">
                  <div>
                    <div class="cadmin-switch-title">Đã xuất bản</div>
                    <div class="cadmin-switch-sub">Hiển thị trong cổng học sinh cho các lớp đã chọn.</div>
                  </div>
                </button>
              </div>
            </div>

            <hr class="cadmin-form-divider" />

            <div class="cadmin-field">
              <span class="cadmin-field-label">Thời điểm mở khóa học</span>
              <div class="cadmin-radio-group" role="radiogroup" aria-label="Thời điểm mở">
                <button type="button" role="radio" aria-checked="${ps.mode !== 'scheduled'}" data-cadmin-pub-mode="immediate" class="cadmin-radio-card ${ps.mode !== 'scheduled' ? 'is-selected' : ''}">
                  <div>
                    <div class="cadmin-switch-title">Mở ngay khi xuất bản</div>
                    <div class="cadmin-switch-sub">Học sinh có thể vào học ngay lập tức sau khi xuất bản.</div>
                  </div>
                </button>
                <button type="button" role="radio" aria-checked="${ps.mode === 'scheduled'}" data-cadmin-pub-mode="scheduled" class="cadmin-radio-card ${ps.mode === 'scheduled' ? 'is-selected' : ''}">
                  <div>
                    <div class="cadmin-switch-title">Hẹn lịch mở &amp; đóng</div>
                    <div class="cadmin-switch-sub">Tự động mở khóa học theo khung thời gian chỉ định.</div>
                  </div>
                </button>
              </div>
            </div>

            ${
              ps.mode === 'scheduled'
                ? `
                  <div class="cadmin-field-grid">
                    <div class="cadmin-field">
                      <label for="cadmin-publish-open-at" class="cadmin-field-label">Thời điểm mở</label>
                      <input id="cadmin-publish-open-at" type="datetime-local" class="cadmin-input" value="${escapeHtml(ps.openAt)}" />
                    </div>
                    <div class="cadmin-field">
                      <label for="cadmin-publish-close-at" class="cadmin-field-label">Thời điểm đóng (tuỳ chọn)</label>
                      <input id="cadmin-publish-close-at" type="datetime-local" class="cadmin-input" value="${escapeHtml(ps.closeAt)}" />
                    </div>
                  </div>
                `
                : ''
            }

            <div class="cadmin-switch-row">
              <div class="cadmin-switch-text">
                <div class="cadmin-switch-title">Cho phép học sinh xem trước mục lục trước giờ mở</div>
                <div class="cadmin-switch-sub">Học sinh thấy tên các chủ đề nhưng chưa mở được bài chi tiết.</div>
              </div>
              <button
                type="button"
                id="cadmin-publish-allow-preview"
                role="switch"
                aria-checked="${ps.allowPreviewBeforeOpen ? 'true' : 'false'}"
                class="cadmin-toggle ${ps.allowPreviewBeforeOpen ? 'is-on' : ''}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>

            <div class="cadmin-switch-row">
              <div class="cadmin-switch-text">
                <div class="cadmin-switch-title">Hiển thị trên danh mục khóa học của lớp</div>
                <div class="cadmin-switch-sub">Xuất hiện trong mục "Khóa học" của học sinh thuộc lớp được giao.</div>
              </div>
              <button
                type="button"
                id="cadmin-publish-show-catalog"
                role="switch"
                aria-checked="${ps.showInCatalog !== false ? 'true' : 'false'}"
                class="cadmin-toggle ${ps.showInCatalog !== false ? 'is-on' : ''}"
              >
                <span class="cadmin-toggle-knob"></span>
              </button>
            </div>
          </section>

          <div class="cadmin-editor-actions">
            <button type="button" data-cadmin-nav="hub" class="cadmin-btn-outline">Quay lại</button>
            <button type="button" id="btn-cadmin-save-publish" class="cadmin-btn-primary" ${
              isSavingCourse ? 'disabled' : ''
            }>${isSavingCourse ? 'Đang lưu...' : 'Lưu cài đặt xuất bản'}</button>
          </div>
        </div>
      `;
    }

    // Tab 6: Public HTML Library Studio (Trang chủ Góc học mở)
    if (appState.teacherTab === 'publicHtml') {
      if (!appState.publicHtmlStudio && global.MS_MAI_PUBLIC_HTML_STUDIO) {
        appState.publicHtmlStudio = global.MS_MAI_PUBLIC_HTML_STUDIO.createInitialState();
      }
      if (global.MS_MAI_PUBLIC_HTML_STUDIO && typeof global.MS_MAI_PUBLIC_HTML_STUDIO.render === 'function') {
        return global.MS_MAI_PUBLIC_HTML_STUDIO.render(buildPublicHtmlStudioContext());
      }
      return `<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải Thư viện HTML Trang chủ...</div>`;
    }

    // Tab 7: Traffic & Visitor Analytics Studio (Thống kê lượt truy cập)
    if (appState.teacherTab === 'analytics') {
      if (!appState.analyticsStudio && global.MS_MAI_ANALYTICS_STUDIO) {
        appState.analyticsStudio = global.MS_MAI_ANALYTICS_STUDIO.createInitialState();
      }
      if (global.MS_MAI_ANALYTICS_STUDIO && typeof global.MS_MAI_ANALYTICS_STUDIO.render === 'function') {
        return global.MS_MAI_ANALYTICS_STUDIO.render(buildAnalyticsStudioContext());
      }
      return `<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải Thống kê lượt truy cập...</div>`;
    }

    // Tab 8: Favorite Collections Studio (Bộ sưu tập ưa thích)
    if (appState.teacherTab === 'collections') {
      if (!appState.collectionsStudio && global.MS_MAI_COLLECTIONS_STUDIO) {
        appState.collectionsStudio = global.MS_MAI_COLLECTIONS_STUDIO.createInitialState();
      }
      if (global.MS_MAI_COLLECTIONS_STUDIO && typeof global.MS_MAI_COLLECTIONS_STUDIO.render === 'function') {
        return global.MS_MAI_COLLECTIONS_STUDIO.render(buildCollectionsStudioContext());
      }
      return `<div class="surface-panel p-6 text-sm text-ink-muted">Đang tải Bộ sưu tập ưa thích...</div>`;
    }

    // Tab 5: Gradebook (Bảng điểm theo từng bài ôn thi, bài thi)
    return renderTeacherGradesTab();
  }

  function getGradebookView() {
    const allExams = Array.isArray(appState.data?.exams) ? appState.data.exams : [];
    const allStudents = Array.isArray(appState.data?.students) ? appState.data.students : [];
    const examById = new Map();
    allExams.forEach((ex) => {
      if (ex && ex.id) examById.set(ex.id, ex);
    });
    const studentByCode = new Map();
    const classSet = new Set(getManagedClasses());
    allStudents.forEach((st) => {
      if (!st) return;
      const codeKey = String(st.code || '').trim().toUpperCase();
      if (codeKey) studentByCode.set(codeKey, st);
      const cls = String(st.className || '').trim();
      if (cls) classSet.add(cls);
    });

    const allSubs = [...(appState.data?.submissions || [])].reverse();
    const examCounts = new Map();
    const enrichedSubs = allSubs.map((s) => {
      const exId = String(s?.examId || '').trim();
      if (exId) examCounts.set(exId, (examCounts.get(exId) || 0) + 1);
      const codeKey = String(s?.studentCode || '').trim().toUpperCase();
      const stu = studentByCode.get(codeKey);
      const studentName = String(stu?.name || s?.studentName || 'Học sinh').trim();
      const studentCode = String(s?.studentCode || '').trim();
      const studentClass = String(stu?.className || s?.className || '').trim();
      if (studentClass) classSet.add(studentClass);
      const exObj = examById.get(exId);
      const examTitle = String(s?.examTitle || exObj?.title || '').trim();
      const totalQuestions =
        Number.isFinite(Number(s?.total)) && Number(s.total) > 0
          ? Number(s.total)
          : Array.isArray(exObj?.questions)
          ? exObj.questions.length
          : 0;
      const correctCount =
        s?.correctCount !== null && s?.correctCount !== undefined && Number.isFinite(Number(s.correctCount))
          ? Number(s.correctCount)
          : null;
      const scoreNum =
        s?.score !== null && s?.score !== undefined && Number.isFinite(Number(s.score))
          ? Number(s.score)
          : null;
      return {
        sub: s,
        examId: exId,
        studentName,
        studentCode,
        studentClass,
        examTitle,
        totalQuestions,
        correctCount,
        scoreNum,
        submittedDisplay: formatShortVnDateTimeDisplay(s?.submittedAt),
      };
    });

    const classOptions = Array.from(classSet).filter(Boolean).sort((a, b) => a.localeCompare(b, 'vi'));
    const rawExamFilter = appState.teacherGradeExamFilter || 'all';
    const currentExamFilter = rawExamFilter !== 'all' && !examById.has(rawExamFilter) ? 'all' : rawExamFilter;
    const rawClassFilter = appState.teacherGradeClassFilter || 'all';
    const currentClassFilter =
      rawClassFilter !== 'all' && !classOptions.some((c) => c.toLowerCase() === rawClassFilter.toLowerCase())
        ? 'all'
        : rawClassFilter;
    const searchQuery = String(appState.teacherGradeSearch || '');
    const searchLower = searchQuery.trim().toLowerCase();

    const filteredRows = enrichedSubs.filter((row) => {
      if (currentExamFilter !== 'all' && row.examId !== currentExamFilter) return false;
      if (currentClassFilter !== 'all' && row.studentClass.toLowerCase() !== currentClassFilter.toLowerCase()) {
        return false;
      }
      if (
        searchLower &&
        !row.studentName.toLowerCase().includes(searchLower) &&
        !row.studentCode.toLowerCase().includes(searchLower)
      ) {
        return false;
      }
      return true;
    });

    const scoredRows = filteredRows.filter((r) => r.scoreNum !== null);
    const avgScore = scoredRows.length
      ? scoredRows.reduce((acc, r) => acc + r.scoreNum, 0) / scoredRows.length
      : null;
    const goodCount = scoredRows.filter((r) => r.scoreNum >= 8).length;
    const lowCount = scoredRows.filter((r) => r.scoreNum < 5).length;
    const goodPct = scoredRows.length ? Math.round((goodCount / scoredRows.length) * 100) : 0;
    const lowPct = scoredRows.length ? Math.round((lowCount / scoredRows.length) * 100) : 0;

    const limit = Math.max(GRADE_PAGE_SIZE, Number(appState.teacherGradeLimit) || GRADE_PAGE_SIZE);
    const visibleRows = filteredRows.slice(0, limit);
    const hasMore = visibleRows.length < filteredRows.length;

    return {
      allExams,
      examById,
      examCounts,
      allSubsCount: enrichedSubs.length,
      classOptions,
      currentExamFilter,
      currentClassFilter,
      searchQuery,
      filteredRows,
      visibleRows,
      totalCount: filteredRows.length,
      visibleCount: visibleRows.length,
      hasMore,
      avgScore,
      goodCount,
      goodPct,
      lowCount,
      lowPct,
    };
  }

  function renderGradeResultsHtml(view = getGradebookView()) {
    const selectedExamTitle =
      view.currentExamFilter !== 'all' ? view.examById.get(view.currentExamFilter)?.title || '' : '';
    const avgDisplay = view.avgScore !== null ? formatScoreVi(view.avgScore) : '–';
    const avgToneCls = view.avgScore !== null ? getScoreToneClass(view.avgScore) : 'text-ink-navy';

    return `
      <div class="mob-kpi-strip gradebook-kpi-grid grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 sm:mb-5">
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted">Lượt nộp</div>
          <div class="gradebook-kpi-val text-lg font-black text-ink-navy tabular-nums mt-0.5">${view.totalCount}</div>
        </div>
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Điểm trung bình</span><span class="mob-only">Điểm TB</span></div>
          <div class="gradebook-kpi-val text-lg font-black tabular-nums mt-0.5 ${avgToneCls}">${escapeHtml(avgDisplay)}</div>
        </div>
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Giỏi (từ 8)</span><span class="mob-only">Giỏi ≥8</span></div>
          <div class="gradebook-kpi-val text-lg font-black tabular-nums mt-0.5 score-good">${view.goodCount}</div>
          <div class="gradebook-kpi-sub">${view.goodPct}% bài nộp</div>
        </div>
        <div class="gradebook-kpi-card p-3 rounded-xl bg-slate-50 border border-slate-100 text-center">
          <div class="text-xs font-medium text-ink-muted"><span class="mob-hide">Chưa đạt (dưới 5)</span><span class="mob-only">Dưới 5</span></div>
          <div class="gradebook-kpi-val text-lg font-black tabular-nums mt-0.5 score-low">${view.lowCount}</div>
          <div class="gradebook-kpi-sub">${view.lowPct}% bài nộp</div>
        </div>
      </div>

      <div class="surface-panel p-4 sm:p-5 min-w-0">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-3 sm:mb-4">
          <h3 class="text-sm font-extrabold text-ink-navy font-display min-w-0 flex-1 break-words">
            Chi tiết bảng điểm ${selectedExamTitle ? `· ${escapeHtml(selectedExamTitle)}` : 'toàn bộ đề thi'}
          </h3>
          <span class="text-xs text-ink-muted tabular-nums shrink-0">Đang hiện ${view.visibleCount}/${view.totalCount}</span>
        </div>

        ${
          view.totalCount === 0
            ? `<div class="py-12 text-center text-ink-muted text-sm">
                ${
                  view.allSubsCount === 0
                    ? 'Chưa có học sinh nào nộp bài trong hệ thống.'
                    : 'Không tìm thấy bài nộp phù hợp với bộ lọc hiện tại.'
                }
              </div>`
            : `
              <div class="mob-grade-list sm:hidden">
                ${view.visibleRows
                  .map((row) => {
                    const scoreBadgeHtml =
                      row.scoreNum !== null
                        ? `<span class="score-badge ${getScoreToneClass(row.scoreNum)} tabular-nums shrink-0">${escapeHtml(
                            formatScoreVi(row.scoreNum)
                          )}</span>`
                        : `<span class="text-xs text-ink-muted shrink-0">—</span>`;
                    return `
                      <article class="mob-grade-card">
                        <div class="mob-grade-row1">
                          <div class="flex items-center gap-1.5 min-w-0 flex-1">
                            <span class="mob-grade-title">${escapeHtml(row.studentName)}</span>
                            ${
                              row.studentClass
                                ? `<span class="meta-pill text-xs font-bold shrink-0">${escapeHtml(row.studentClass)}</span>`
                                : ''
                            }
                          </div>
                          ${scoreBadgeHtml}
                        </div>
                        <div class="mob-grade-row2">
                          <span class="mob-grade-title">${escapeHtml(row.examTitle)}</span>
                          <span class="text-xs text-ink-muted tabular-nums shrink-0">${escapeHtml(row.submittedDisplay)}</span>
                        </div>
                      </article>
                    `;
                  })
                  .join('')}
              </div>

              <div class="hidden sm:block overflow-x-auto">
                <table class="grades-table-mobile w-full min-w-[640px] text-left border-collapse text-sm">
                  <thead>
                    <tr class="bg-slate-50 border-b border-slate-200 text-xs font-bold text-ink-muted">
                      <th class="py-2.5 px-3 whitespace-nowrap">Học sinh</th>
                      <th class="py-2.5 px-3 whitespace-nowrap">Lớp</th>
                      <th class="py-2.5 px-3 min-w-[170px]">Đề thi</th>
                      <th class="py-2.5 px-3 text-center whitespace-nowrap">Câu đúng</th>
                      <th class="py-2.5 px-3 text-center whitespace-nowrap">Điểm</th>
                      <th class="py-2.5 px-3 whitespace-nowrap">Nộp lúc</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100">
                    ${view.visibleRows
                      .map((row) => {
                        const correctDisplay =
                          row.correctCount !== null && row.totalQuestions > 0
                            ? `${row.correctCount}/${row.totalQuestions}`
                            : row.correctCount !== null
                            ? `${row.correctCount}`
                            : '—';
                        const scoreCellHtml =
                          row.scoreNum !== null
                            ? `<span class="score-badge ${getScoreToneClass(row.scoreNum)} tabular-nums">${escapeHtml(
                                formatScoreVi(row.scoreNum)
                              )}</span>`
                            : '—';
                        return `
                          <tr class="hover:bg-slate-50/50 transition-colors">
                            <td class="py-2.5 px-3 min-w-[160px]">
                              <div class="gradebook-stu-name">${escapeHtml(row.studentName)}</div>
                              <span class="gradebook-stu-code tabular-nums">${escapeHtml(row.studentCode)}</span>
                            </td>
                            <td class="py-2.5 px-3 whitespace-nowrap">
                              ${
                                row.studentClass
                                  ? `<span class="gradebook-class-pill">${escapeHtml(row.studentClass)}</span>`
                                  : '<span class="text-xs text-ink-muted">—</span>'
                              }
                            </td>
                            <td class="py-2.5 px-3 text-ink-navy font-medium min-w-[170px]">${escapeHtml(row.examTitle)}</td>
                            <td class="py-2.5 px-3 text-center text-ink-navy font-semibold tabular-nums whitespace-nowrap">${escapeHtml(correctDisplay)}</td>
                            <td class="py-2.5 px-3 text-center whitespace-nowrap">${scoreCellHtml}</td>
                            <td class="py-2.5 px-3 text-xs text-ink-muted tabular-nums whitespace-nowrap">${escapeHtml(row.submittedDisplay)}</td>
                          </tr>
                        `;
                      })
                      .join('')}
                  </tbody>
                </table>
              </div>

              <div class="gradebook-pagination">
                <span class="gradebook-pagination-info">Đang hiện ${view.visibleCount}/${view.totalCount}</span>
                ${
                  view.hasMore
                    ? `<button type="button" id="btn-gradebook-load-more">Xem thêm</button>`
                    : ''
                }
              </div>
            `
        }
      </div>
    `;
  }

  function bindGradebookResultEvents() {
    const loadMoreBtn = document.getElementById('btn-gradebook-load-more');
    if (loadMoreBtn) {
      loadMoreBtn.onclick = () => {
        appState.teacherGradeLimit = (Number(appState.teacherGradeLimit) || GRADE_PAGE_SIZE) + GRADE_PAGE_SIZE;
        const container = document.getElementById('gradebook-results');
        if (container) {
          container.innerHTML = renderGradeResultsHtml(getGradebookView());
          bindGradebookResultEvents();
        }
      };
    }
  }

  // Tab 5: Gradebook (Bảng điểm theo từng bài ôn thi, bài thi)
  function renderTeacherGradesTab() {
    const view = getGradebookView();
    return `
      <div class="space-y-4 sm:space-y-6 teacher-grades-shell">
        <div class="surface-panel p-4 sm:p-5 min-w-0">
          <div class="mb-3 mob-hide">
            <h2 class="text-base font-extrabold text-ink-navy font-display">Bảng điểm học sinh</h2>
            <p class="text-xs text-ink-muted mt-1">Lọc theo đề thi, lớp hoặc tìm kiếm theo tên và mã học sinh.</p>
          </div>
          <div class="gradebook-filter-bar">
            <div class="gradebook-filter-field">
              <label for="grade-exam-select" class="gradebook-filter-label">Đề thi</label>
              <select id="grade-exam-select" class="truncate">
                <option value="all" ${view.currentExamFilter === 'all' ? 'selected' : ''}>Tất cả các đề (${view.allSubsCount})</option>
                ${view.allExams
                  .map((ex) => {
                    const subCount = view.examCounts.get(ex.id) || 0;
                    return `<option value="${escapeHtml(ex.id)}" ${view.currentExamFilter === ex.id ? 'selected' : ''}>${escapeHtml(
                      ex.title
                    )} (${subCount})</option>`;
                  })
                  .join('')}
              </select>
            </div>
            <div class="gradebook-filter-field">
              <label for="grade-class-select" class="gradebook-filter-label">Lớp</label>
              <select id="grade-class-select" class="truncate">
                <option value="all" ${view.currentClassFilter === 'all' ? 'selected' : ''}>Tất cả lớp</option>
                ${view.classOptions
                  .map(
                    (cls) =>
                      `<option value="${escapeHtml(cls)}" ${
                        view.currentClassFilter.toLowerCase() === cls.toLowerCase() ? 'selected' : ''
                      }>Lớp ${escapeHtml(cls)}</option>`
                  )
                  .join('')}
              </select>
            </div>
            <div class="gradebook-filter-field">
              <label for="grade-search-input" class="gradebook-filter-label">Tìm học sinh</label>
              <div class="gradebook-search-wrap">
                ${ICONS.search}
                <input
                  id="grade-search-input"
                  type="search"
                  value="${escapeHtml(view.searchQuery)}"
                  placeholder="Tìm tên hoặc mã học sinh..."
                  autocomplete="off"
                />
              </div>
            </div>
          </div>
        </div>

        <div id="gradebook-results">
          ${renderGradeResultsHtml(view)}
        </div>
      </div>
    `;
  }

  // --- Dedicated Sandboxed HTML App Runner ---
  function openHtmlAppRunner(mat) {
    if (!mat) return;
    const appUrl = String(mat.fileUrl || '').trim();
    if (!appUrl) {
      showToast('Ứng dụng HTML chưa có đường dẫn hợp lệ.', 'error');
      return;
    }

    closeModal();
    try {
      if (document.activeElement && typeof document.activeElement.blur === 'function') {
        document.activeElement.blur();
      }
    } catch (_) {}
    const root = document.getElementById('modal-root');
    if (!root) return;
    root.className = 'relative z-[70]';

    const studentCode = getHtmlAppStudentStorageCode();
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.classList.add('modal-open');
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';

    root.innerHTML = `
      <div id="html-app-runner-overlay" class="html-app-runner-overlay fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4" role="dialog" aria-modal="true" aria-labelledby="html-app-runner-title">
        <div id="html-app-runner-panel" class="html-app-runner-panel w-full sm:max-w-6xl flex flex-col overflow-hidden">
          <header class="html-app-runner-bar">
            <div class="flex items-center gap-2 min-w-0 flex-1">
              <span class="html-app-badge px-2 py-0.5 rounded-full text-xs font-extrabold shrink-0">HTML APP</span>
              <h2 id="html-app-runner-title" class="text-sm sm:text-base font-extrabold text-ink-navy font-display truncate min-w-0">
                ${escapeHtml(mat.title)}
              </h2>
            </div>
            <div class="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                id="html-app-reload-btn"
                class="btn-quiet html-app-bar-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="Khởi động lại"
                aria-label="Khởi động lại"
              >
                <span aria-hidden="true">↻</span>
                <span class="hidden sm:inline">Khởi động lại</span>
              </button>
              <button
                type="button"
                id="html-app-fullscreen-btn"
                class="btn-quiet html-app-bar-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                title="Toàn màn hình"
                aria-label="Toàn màn hình"
                aria-pressed="false"
              >
                <span aria-hidden="true">⛶</span>
                <span id="html-app-fullscreen-label" class="hidden sm:inline">Toàn màn hình</span>
              </button>
              <button
                type="button"
                id="html-app-close-btn"
                class="html-app-close-btn min-h-[40px] min-w-[40px] sm:min-h-[36px] sm:min-w-[36px] px-2.5 sm:px-3 rounded-lg text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
                title="Đóng"
                aria-label="Đóng"
              >
                <span aria-hidden="true">✕</span>
                <span class="hidden sm:inline">Đóng</span>
              </button>
            </div>
          </header>
          <div id="html-app-runner-stage" class="html-app-runner-stage relative flex-1 min-h-0 overflow-hidden">
            <div id="html-app-loading" class="html-app-loading-overlay">
              <div class="html-app-spinner" aria-hidden="true"></div>
              <div class="text-xs sm:text-sm font-bold text-ink-navy">Đang khởi chạy ứng dụng...</div>
              <div class="text-xs text-ink-muted">Môi trường chạy an toàn · Tự động lưu tiến độ</div>
            </div>
          </div>
        </div>
      </div>
    `;

    const overlay = document.getElementById('html-app-runner-overlay');
    const runnerPanel = document.getElementById('html-app-runner-panel');
    const stageEl = document.getElementById('html-app-runner-stage');
    const loadingEl = document.getElementById('html-app-loading');
    const reloadBtn = document.getElementById('html-app-reload-btn');
    const fsBtn = document.getElementById('html-app-fullscreen-btn');
    const fsLabel = document.getElementById('html-app-fullscreen-label');
    const closeBtn = document.getElementById('html-app-close-btn');

    let iframe = null;
    let loadingTimer = null;
    let readyPollTimer = null;
    let reloadSeq = 0;
    let enteredNativeFs = false;

    const focusIframe = () => {
      if (!iframe) return;
      try {
        if (typeof iframe.focus === 'function') iframe.focus();
      } catch (_) {}
      try {
        if (iframe.contentWindow && typeof iframe.contentWindow.focus === 'function') {
          iframe.contentWindow.focus();
        }
      } catch (_) {}
    };

    const hideLoading = () => {
      if (loadingTimer) {
        clearTimeout(loadingTimer);
        loadingTimer = null;
      }
      if (readyPollTimer) {
        clearInterval(readyPollTimer);
        readyPollTimer = null;
      }
      if (loadingEl) {
        loadingEl.classList.add('is-hidden');
        loadingEl.setAttribute('aria-hidden', 'true');
      }
      focusIframe();
    };

    const showLoading = () => {
      if (loadingTimer) {
        clearTimeout(loadingTimer);
        loadingTimer = null;
      }
      if (readyPollTimer) {
        clearInterval(readyPollTimer);
        readyPollTimer = null;
      }
      if (loadingEl) {
        loadingEl.classList.remove('is-hidden');
        loadingEl.removeAttribute('aria-hidden');
      }
      loadingTimer = setTimeout(hideLoading, 3500);
    };

    const syncFsUi = (active) => {
      if (!fsBtn) return;
      fsBtn.setAttribute('aria-pressed', active ? 'true' : 'false');
      fsBtn.setAttribute('aria-label', active ? 'Thu gọn' : 'Toàn màn hình');
      fsBtn.setAttribute('title', active ? 'Thu gọn' : 'Toàn màn hình');
      if (fsLabel) fsLabel.textContent = active ? 'Thu gọn' : 'Toàn màn hình';
    };

    const enterFullscreen = async () => {
      if (!runnerPanel || !overlay) return;
      runnerPanel.classList.add('is-fullscreen');
      overlay.classList.add('is-fullscreen');
      syncFsUi(true);
      if (typeof runnerPanel.requestFullscreen === 'function') {
        try {
          await runnerPanel.requestFullscreen();
          if (document.fullscreenElement === runnerPanel) {
            enteredNativeFs = true;
          }
        } catch (_) {}
      }
    };

    const exitFullscreen = async () => {
      if (runnerPanel) runnerPanel.classList.remove('is-fullscreen');
      if (overlay) overlay.classList.remove('is-fullscreen');
      syncFsUi(false);
      if (document.fullscreenElement === runnerPanel && typeof document.exitFullscreen === 'function') {
        try {
          await document.exitFullscreen();
        } catch (_) {}
      }
      enteredNativeFs = false;
    };

    const onMessage = (event) => {
      if (!iframe || !iframe.contentWindow || event.source !== iframe.contentWindow) return;
      const msg = event.data;
      if (!msg || typeof msg !== 'object') return;
      if (msg.type === 'msmai-app-ready') {
        hideLoading();
      } else if (msg.type === 'msmai-app-storage-sync') {
        if (msg.data && typeof msg.data === 'object' && !Array.isArray(msg.data)) {
          writeHtmlAppStorage(mat.id, studentCode, msg.data);
        }
      }
    };

    const onFullscreenChange = () => {
      if (document.fullscreenElement === runnerPanel) {
        enteredNativeFs = true;
        if (runnerPanel) runnerPanel.classList.add('is-fullscreen');
        if (overlay) overlay.classList.add('is-fullscreen');
        syncFsUi(true);
      } else if (enteredNativeFs) {
        enteredNativeFs = false;
        if (runnerPanel) runnerPanel.classList.remove('is-fullscreen');
        if (overlay) overlay.classList.remove('is-fullscreen');
        syncFsUi(false);
      }
    };

    const FORWARDED_GAME_KEYS = new Set([
      'Space',
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'Enter',
      'KeyW',
      'KeyA',
      'KeyS',
      'KeyD',
    ]);

    const forwardGameKeyIfApplicable = (e) => {
      const targetEl = e.target;
      const tag = targetEl?.tagName || '';
      if (
        ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag) ||
        targetEl?.isContentEditable
      ) {
        return false;
      }
      if (!FORWARDED_GAME_KEYS.has(e.code) && e.key !== ' ') {
        return false;
      }
      e.preventDefault();
      e.stopPropagation();
      focusIframe();
      try {
        iframe?.contentWindow?.postMessage(
          {
            type: 'msmai-app-key',
            eventType: e.type,
            key: e.key,
            code: e.code,
            keyCode: e.keyCode || e.which || 0,
          },
          '*'
        );
      } catch (_) {}
      return true;
    };

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (document.fullscreenElement === runnerPanel) {
          return;
        }
        if (runnerPanel && runnerPanel.classList.contains('is-fullscreen')) {
          e.preventDefault();
          exitFullscreen();
          return;
        }
        e.preventDefault();
        closeModal();
        return;
      }
      forwardGameKeyIfApplicable(e);
    };

    const onKeyUp = (e) => {
      forwardGameKeyIfApplicable(e);
    };

    const cleanupRunner = () => {
      if (loadingTimer) {
        clearTimeout(loadingTimer);
        loadingTimer = null;
      }
      if (readyPollTimer) {
        clearInterval(readyPollTimer);
        readyPollTimer = null;
      }
      global.removeEventListener('message', onMessage);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('keydown', onKeyDown, true);
      document.removeEventListener('keyup', onKeyUp, true);
      if (document.fullscreenElement === runnerPanel && typeof document.exitFullscreen === 'function') {
        try {
          document.exitFullscreen().catch(() => {});
        } catch (_) {}
      }
      if (iframe) {
        iframe.onload = null;
        iframe.onerror = null;
        try {
          iframe.src = 'about:blank';
        } catch (_) {}
        try {
          iframe.remove();
        } catch (_) {}
        iframe = null;
      }
      document.documentElement.classList.remove('modal-open');
      document.body.classList.remove('modal-open');
      document.body.style.overflow = prevBodyOverflow;
    };

    activeModalCleanup = cleanupRunner;
    global.addEventListener('message', onMessage);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('keydown', onKeyDown, true);
    document.addEventListener('keyup', onKeyUp, true);

    if (closeBtn) {
      closeBtn.onclick = () => closeModal();
    }
    if (overlay) {
      overlay.onclick = (e) => {
        if (e.target === overlay) closeModal();
      };
    }
    if (fsBtn) {
      fsBtn.onclick = async () => {
        fsBtn.blur();
        const isActive =
          (runnerPanel && runnerPanel.classList.contains('is-fullscreen')) ||
          document.fullscreenElement === runnerPanel;
        if (isActive) {
          await exitFullscreen();
        } else {
          await enterFullscreen();
        }
        focusIframe();
      };
    }

    const loadAppIntoIframe = () => {
      if (!stageEl) return;
      showLoading();
      if (iframe) {
        iframe.onload = null;
        iframe.onerror = null;
        try {
          iframe.src = 'about:blank';
        } catch (_) {}
        try {
          iframe.remove();
        } catch (_) {}
        iframe = null;
      }

      const latestStorage = readHtmlAppStorage(mat.id, studentCode);
      const nextFrame = document.createElement('iframe');
      nextFrame.id = 'html-app-runner-frame';
      nextFrame.className = 'html-app-runner-frame w-full h-full border-0 block';
      nextFrame.title = String(mat.title || 'HTML App');
      nextFrame.setAttribute('tabindex', '0');
      nextFrame.setAttribute(
        'sandbox',
        'allow-scripts allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-downloads allow-presentation allow-pointer-lock'
      );
      nextFrame.setAttribute('allow', 'fullscreen; autoplay');
      // Set name and src BEFORE mounting so Chromium passes window.name synchronously to the sandboxed frame
      nextFrame.name = `__MSMAI_APP__:${JSON.stringify({
        appId: String(mat.id || ''),
        storage: latestStorage,
      })}`;
      nextFrame.onerror = () => {
        if (nextFrame !== iframe) return;
        hideLoading();
      };
      nextFrame.onload = () => {
        if (nextFrame !== iframe) return;
        const curSrc = String(nextFrame.getAttribute('src') || '');
        if (!curSrc || curSrc === 'about:blank') return;
        hideLoading();
        const curStorage = readHtmlAppStorage(mat.id, studentCode);
        try {
          nextFrame.contentWindow?.postMessage(
            { type: 'msmai-app-hydrate', appId: String(mat.id || ''), data: curStorage },
            '*'
          );
        } catch (_) {}
        focusIframe();
      };
      reloadSeq += 1;
      const hashIdx = appUrl.indexOf('#');
      const basePart = hashIdx >= 0 ? appUrl.slice(0, hashIdx) : appUrl;
      const hashPart = hashIdx >= 0 ? appUrl.slice(hashIdx) : '';
      const sep = basePart.includes('?') ? '&' : '?';
      const targetUrl = `${basePart}${sep}_v=${Date.now()}_${reloadSeq}${hashPart}`;
      nextFrame.src = targetUrl;
      iframe = nextFrame;
      void stageEl.offsetHeight;
      stageEl.appendChild(nextFrame);
      readyPollTimer = setInterval(() => {
        if (nextFrame !== iframe) {
          clearInterval(readyPollTimer);
          readyPollTimer = null;
          return;
        }
        try {
          const rs = nextFrame.contentDocument?.readyState;
          if (rs === 'interactive' || rs === 'complete') {
            clearInterval(readyPollTimer);
            readyPollTimer = null;
            hideLoading();
          }
        } catch (_) {}
      }, 120);
    };

    if (reloadBtn) {
      reloadBtn.onclick = () => {
        reloadBtn.blur();
        loadAppIntoIframe();
      };
    }

    loadAppIntoIframe();
  }

  // --- Modals ---
  function openMaterialModal(matId) {
    const mat = (appState.data?.materials || []).find((m) => m.id === matId);
    if (!mat) return;
    if (isHtmlAppMaterial(mat)) {
      openHtmlAppRunner(mat);
      return;
    }
    let body = `<div class="space-y-4 min-w-0">`;
    const isDrive = isDriveMaterial(mat);
    const isWebLink = isWebLinkMaterial(mat);
    body += `<div class="flex flex-wrap items-center gap-2 text-xs text-ink-muted min-w-0">
      ${
        isWebLink
          ? `<span class="px-2.5 py-1 rounded-full font-bold bg-sky-100 text-sky-900 border border-sky-200 max-w-full">LINK WEB</span>`
          : isDrive
          ? `<span class="mat-drive-badge px-2.5 py-1 rounded-full font-bold inline-flex items-center gap-1.5 max-w-full">${ICONS.googleDrive}<span>DRIVE</span></span>`
          : `<span class="mat-type-badge px-2.5 py-1 rounded-full font-bold max-w-full break-words">${escapeHtml(mat.fileType)}</span>`
      }
      <span class="meta-pill max-w-full break-words">Phân loại: <b>${escapeHtml(mat.category)}</b></span>
      <span class="meta-pill max-w-full break-words">Đối tượng: <b>${escapeHtml(formatTargetClassLabel(mat.targetClass))}</b></span>
    </div>`;

    if (mat.ttsScript) {
      body += `
        <div class="p-3.5 sm:p-4 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="text-xs font-bold text-amber-900">Trình phát bài nghe Tiếng Anh (Unit Audio)</div>
          <div class="flex flex-wrap items-center gap-2 shrink-0">
            <button type="button" id="modal-tts-play" class="btn-cobalt px-4 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Nghe Audio</button>
            <button type="button" id="modal-tts-stop" class="btn-quiet px-3.5 py-1.5 min-h-[38px] rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer">Dừng</button>
          </div>
        </div>
      `;
    }

    const fUrl = String(mat.fileUrl || '').trim();
    const previewMeta = fUrl
      ? buildInlineFilePreview({
          url: fUrl,
          fileName: '',
          fileType: mat.fileType || '',
          title: mat.title || '',
          isDrive,
          isWebLink,
          linkPreview: mat.linkPreview || null,
          viewerIdPrefix: 'material',
          showDownloadAlways: true,
        })
      : { html: '', hasPreview: false, isDocx: false, isText: false };
    if (previewMeta.html) {
      body += previewMeta.html;
    }

    if (mat.previewText) {
      body += `<pre class="whitespace-pre-wrap break-words font-sans text-sm bg-slate-50 border border-slate-200 rounded-2xl p-4 text-ink-navy leading-relaxed">${escapeHtml(mat.previewText)}</pre>`;
    }
    body += `</div>`;

    openModal(mat.title, body, 'max-w-3xl');
    const playBtn = document.getElementById('modal-tts-play');
    if (playBtn) playBtn.onclick = () => speakEnglish(mat.ttsScript);
    const stopBtn = document.getElementById('modal-tts-stop');
    if (stopBtn) stopBtn.onclick = stopSpeech;

    if (fUrl) {
      hydrateInlineFilePreview({
        url: fUrl,
        title: mat.title || '',
        fileName: mat.title || '',
        isDocx: previewMeta.isDocx,
        isText: previewMeta.isText,
        viewerIdPrefix: 'material',
      });
    }
  }

  function openCourseModal(courseId) {
    if (appState.currentUser?.role === 'teacher') {
      openCourseEditorForEdit(courseId);
      return;
    }
    openStudentCourseJourney(courseId);
  }

  let lastRenderedPortalTabKey = '';
  const LOADER_SHOW_DELAY_MS = 120;
  const LOADER_MIN_VISIBLE_MS = 120;
  const LOADER_LEAVE_DURATION_MS = 70;
  const LOADER_SAFETY_TIMEOUT_MS = 6000;
  let loaderPending = false;
  let tabLoaderDelayTimer = null;
  let tabLoaderHideTimer = null;
  let tabLoaderCleanupTimer = null;
  let tabLoaderSafetyTimer = null;
  let pendingExplicitTabLoader = false;
  let activeLoaderFetchCount = 0;
  let loaderShownAt = 0;
  let globalButtonLoaderBound = false;

  const origGlobalFetch = typeof global.fetch === 'function' ? global.fetch.bind(global) : null;
  if (origGlobalFetch) {
    global.fetch = function (...args) {
      activeLoaderFetchCount += 1;
      scheduleLoaderCompletionCheck();
      let p;
      try {
        p = origGlobalFetch(...args);
      } catch (err) {
        activeLoaderFetchCount = Math.max(0, activeLoaderFetchCount - 1);
        scheduleLoaderCompletionCheck();
        throw err;
      }
      const onSettled = () => {
        activeLoaderFetchCount = Math.max(0, activeLoaderFetchCount - 1);
        scheduleLoaderCompletionCheck();
      };
      Promise.resolve(p).then(onSettled, onSettled);
      return p;
    };
  }

  function ensureGlobalDotsLoader() {
    if (typeof document === 'undefined' || !document.body) return null;
    let loaderEl = document.getElementById('tab-transition-loader');
    if (!loaderEl) {
      loaderEl = document.createElement('div');
      loaderEl.id = 'tab-transition-loader';
      loaderEl.className = 'tab-transition-loader';
      loaderEl.setAttribute('aria-hidden', 'true');
      loaderEl.innerHTML = renderTabGradingLoaderSvg();
      document.body.appendChild(loaderEl);
    }
    const inPortal = appState.screen === 'student' || appState.screen === 'teacher';
    loaderEl.setAttribute('data-in-portal', inPortal ? '1' : '0');
    loaderEl.setAttribute('data-sidebar-expanded', appState.sidebarExpanded ? '1' : '0');
    return loaderEl;
  }

  function bindGlobalButtonLoaderOnce() {
    if (globalButtonLoaderBound || typeof document === 'undefined') return;
    globalButtonLoaderBound = true;
    document.addEventListener(
      'click',
      (e) => {
        const target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        const btn = target.closest(
          'button, [role="button"], [role="tab"], input[type="submit"], input[type="button"], a.btn-cobalt, a.btn-ink-pill, a.btn-quiet'
        );
        if (!btn || btn.disabled || btn.getAttribute('aria-disabled') === 'true') return;
        if (
          btn.id === 'btn-dock-more' ||
          btn.id === 'btn-gradebook-load-more' ||
          btn.hasAttribute('data-pick-q') ||
          btn.hasAttribute('data-pick-opt') ||
          btn.hasAttribute('data-flag-q') ||
          btn.hasAttribute('data-jump-q')
        ) {
          return;
        }
        const isTabSwitch = Boolean(
          btn.hasAttribute('data-nav-tab') ||
            btn.hasAttribute('data-teacher-tab') ||
            btn.hasAttribute('data-journey-tab') ||
            btn.hasAttribute('data-students-subtab') ||
            btn.hasAttribute('data-cstudio-tab')
        );
        triggerTabTransitionLoader({ mode: isTabSwitch ? 'tab' : 'button' });
      },
      true
    );
  }

  function clearLoaderTimers() {
    if (tabLoaderDelayTimer) {
      clearTimeout(tabLoaderDelayTimer);
      tabLoaderDelayTimer = null;
    }
    if (tabLoaderHideTimer) {
      clearTimeout(tabLoaderHideTimer);
      tabLoaderHideTimer = null;
    }
    if (tabLoaderCleanupTimer) {
      clearTimeout(tabLoaderCleanupTimer);
      tabLoaderCleanupTimer = null;
    }
    if (tabLoaderSafetyTimer) {
      clearTimeout(tabLoaderSafetyTimer);
      tabLoaderSafetyTimer = null;
    }
  }

  function hideLoaderWithLeave(loaderEl) {
    loaderPending = false;
    clearLoaderTimers();
    if (!loaderEl) return;
    if (!loaderEl.classList.contains('is-active')) {
      loaderEl.classList.remove('is-leaving');
      return;
    }
    loaderEl.classList.add('is-leaving');
    tabLoaderCleanupTimer = setTimeout(() => {
      tabLoaderCleanupTimer = null;
      loaderEl.classList.remove('is-active', 'is-leaving');
    }, LOADER_LEAVE_DURATION_MS);
  }

  function areVisibleDomAssetsLoaded() {
    if (typeof document === 'undefined') return true;
    const imgs = document.querySelectorAll('#app img, #modal-root img');
    let allReady = true;
    imgs.forEach((img) => {
      if (!img.complete) {
        allReady = false;
        if (!img.dataset.loaderWatched) {
          img.dataset.loaderWatched = '1';
          const onDone = () => {
            delete img.dataset.loaderWatched;
            scheduleLoaderCompletionCheck();
          };
          img.addEventListener('load', onDone, { once: true });
          img.addEventListener('error', onDone, { once: true });
        }
      }
    });
    const iframe = document.getElementById('html-app-runner-frame');
    if (iframe && iframe.dataset.loaderPending === '1') {
      allReady = false;
      if (!iframe.dataset.loaderWatched) {
        iframe.dataset.loaderWatched = '1';
        const onIframeDone = () => {
          delete iframe.dataset.loaderWatched;
          delete iframe.dataset.loaderPending;
          scheduleLoaderCompletionCheck();
        };
        iframe.addEventListener('load', onIframeDone, { once: true });
        iframe.addEventListener('error', onIframeDone, { once: true });
      }
    }
    return allReady;
  }

  function scheduleLoaderCompletionCheck() {
    if (typeof document === 'undefined') return;
    const loaderEl = document.getElementById('tab-transition-loader');
    if (!loaderEl) return;
    if (document.documentElement.getAttribute('data-reduced-motion') === '1') {
      loaderPending = false;
      clearLoaderTimers();
      loaderEl.classList.remove('is-active', 'is-leaving');
      return;
    }
    if (!loaderEl.classList.contains('is-active')) {
      if (loaderPending) {
        areVisibleDomAssetsLoaded();
      }
      return;
    }
    if (tabLoaderHideTimer) {
      clearTimeout(tabLoaderHideTimer);
      tabLoaderHideTimer = null;
    }
    tabLoaderHideTimer = setTimeout(() => {
      tabLoaderHideTimer = null;
      if (activeLoaderFetchCount > 0 || !areVisibleDomAssetsLoaded()) {
        return;
      }
      const elapsed = Date.now() - loaderShownAt;
      const waitMore = Math.max(0, LOADER_MIN_VISIBLE_MS - elapsed);
      tabLoaderHideTimer = setTimeout(() => {
        tabLoaderHideTimer = null;
        if (activeLoaderFetchCount > 0 || !areVisibleDomAssetsLoaded()) {
          return;
        }
        hideLoaderWithLeave(loaderEl);
      }, waitMore);
    }, 24);
  }

  function computePortalTabKey() {
    if (appState.screen === 'student') {
      return `student:${appState.studentTab}:${appState.courseJourneyCourseId || ''}:${appState.courseJourneyTab || 'journey'}:${appState.examLobbyId || ''}`;
    }
    if (appState.screen === 'teacher') {
      const studioKey =
        appState.teacherTab === 'courses' && appState.courseSubTab === 'editor'
          ? `${appState.courseEditingId || 'new'}:${appState.courseStudioView || 'hub'}`
          : '';
      const examStudioKey =
        appState.teacherTab === 'exams' && appState.examStudio
          ? `${appState.examStudio.view || 'list'}:${appState.examStudio.step || 1}`
          : '';
      const accountsStudioKey =
        appState.teacherTab === 'students' && appState.accountsStudio
          ? `${appState.accountsStudio.view || 'main'}:${appState.accountsStudio.tab || 'students'}`
          : '';
      return `teacher:${appState.teacherTab}:${accountsStudioKey}:${studioKey}:${examStudioKey}`;
    }
    return appState.screen || '';
  }

  function triggerTabTransitionLoader(opts = {}) {
    bindGlobalButtonLoaderOnce();
    const loaderEl = ensureGlobalDotsLoader();
    if (!loaderEl) return;
    if (document.documentElement.getAttribute('data-reduced-motion') === '1') {
      loaderPending = false;
      clearLoaderTimers();
      loaderEl.classList.remove('is-active', 'is-leaving');
      return;
    }
    const mode = opts && opts.mode === 'button' ? 'button' : 'tab';
    loaderEl.setAttribute('data-loader-mode', mode);

    if (loaderEl.classList.contains('is-active') && !loaderEl.classList.contains('is-leaving')) {
      if (tabLoaderHideTimer) {
        clearTimeout(tabLoaderHideTimer);
        tabLoaderHideTimer = null;
      }
      if (tabLoaderSafetyTimer) {
        clearTimeout(tabLoaderSafetyTimer);
        tabLoaderSafetyTimer = null;
      }
      tabLoaderSafetyTimer = setTimeout(() => {
        hideLoaderWithLeave(loaderEl);
      }, LOADER_SAFETY_TIMEOUT_MS);
      scheduleLoaderCompletionCheck();
      return;
    }

    clearLoaderTimers();
    loaderEl.classList.remove('is-active', 'is-leaving');
    loaderPending = true;

    tabLoaderDelayTimer = setTimeout(() => {
      tabLoaderDelayTimer = null;
      if (!loaderPending) return;
      if (document.documentElement.getAttribute('data-reduced-motion') === '1') {
        loaderPending = false;
        clearLoaderTimers();
        loaderEl.classList.remove('is-active', 'is-leaving');
        return;
      }
      // Fast path: everything already settled within SHOW_DELAY_MS -> zero flash
      if (activeLoaderFetchCount === 0 && areVisibleDomAssetsLoaded()) {
        loaderPending = false;
        clearLoaderTimers();
        return;
      }
      // Slow path: still fetching or waiting on DOM assets/iframe -> show loader
      loaderPending = false;
      loaderEl.classList.remove('is-leaving');
      loaderEl.classList.add('is-active');
      loaderShownAt = Date.now();
      scheduleLoaderCompletionCheck();
    }, LOADER_SHOW_DELAY_MS);

    tabLoaderSafetyTimer = setTimeout(() => {
      hideLoaderWithLeave(loaderEl);
    }, LOADER_SAFETY_TIMEOUT_MS);
  }

  let pushedLoginHistory = false;

  function syncPortalHistory(screen, { push = false } = {}) {
    try {
      if (!global.history || typeof global.history.pushState !== 'function') return;
      const cur = global.history.state && typeof global.history.state === 'object' ? global.history.state : {};
      const targetUrl = `${global.location.pathname || '/lop-hoc/'}${global.location.search || ''}`;
      if (screen === 'login') {
        if (cur.portalView === 'login') return;
        if (push) {
          global.history.pushState({ ...cur, portalView: 'login' }, '', targetUrl);
          pushedLoginHistory = true;
        } else {
          global.history.replaceState({ ...cur, portalView: 'login' }, '', targetUrl);
        }
      } else {
        const viewName = screen === 'welcome' ? 'welcome' : 'portal';
        if (cur.portalView === viewName) return;
        global.history.replaceState({ ...cur, portalView: viewName }, '', targetUrl);
      }
    } catch (_) {}
  }

  function goToLoginScreen() {
    appState.screen = 'login';
    appState.loginError = '';
    appState.socialFlow = null;
    syncPortalHistory('login', { push: true });
    render();
  }

  function goToWelcomeScreen({ fromPopstate = false } = {}) {
    closeModal();
    appState.screen = 'welcome';
    appState.loginError = '';
    appState.socialFlow = null;
    if (!fromPopstate && pushedLoginHistory && global.history.state?.portalView === 'login') {
      pushedLoginHistory = false;
      render();
      try {
        global.history.back();
      } catch (_) {}
      return;
    }
    if (!fromPopstate) {
      syncPortalHistory('welcome', { push: false });
    }
    render();
  }

  // --- Main Render & Event Wiring ---
  function render() {
    clearCountdownTimer();
    const root = document.getElementById('app');
    if (!root) return;

    // Guard authenticated screens
    if (
      (appState.screen === 'student' || appState.screen === 'teacher' || appState.screen === 'exam') &&
      (!appState.sessionToken || !appState.currentUser || !appState.data)
    ) {
      appState.screen = 'welcome';
    }
    if (appState.screen === 'teacher' && appState.currentUser?.role !== 'teacher') {
      appState.screen = appState.currentUser ? 'student' : 'welcome';
    }
    const isTeacherExamLobbyPreview = Boolean(
      appState.currentUser?.role === 'teacher' &&
        appState.studentTab === 'exams' &&
        appState.examLobbyId
    );
    if (
      appState.screen === 'student' &&
      appState.currentUser?.role === 'teacher' &&
      !appState.previewingAsStudent &&
      !isTeacherExamLobbyPreview
    ) {
      appState.screen = 'teacher';
    }
    if (appState.screen === 'exam' && !appState.activeExam) {
      appState.screen = appState.currentUser?.role === 'teacher' ? 'teacher' : 'student';
    }

    if (
      appState.screen === 'teacher' &&
      appState.currentUser?.role === 'teacher' &&
      !areTeacherStudiosLoaded()
    ) {
      ensureTeacherStudiosLoaded()
        .then((ok) => {
          if (ok && appState.screen === 'teacher') render();
        })
        .catch((err) => {
          showToast(err?.message || 'Không thể tải công cụ quản trị giáo viên.', 'error');
        });
    }

    applyDomTheme(resolvePreferredTheme());
    pendingMobileDockSpec = null;
    let html = '';
    if (appState.screen === 'welcome') {
      html = renderWelcomeScreen();
    } else if (appState.screen === 'login') {
      html = renderLoginScreen();
    } else if (appState.screen === 'exam') {
      html = renderExamTopNav() + renderExamRoom();
    } else if (appState.screen === 'teacher') {
      html = renderTeacherPortal();
    } else {
      html = renderStudentPortal();
    }

    const prevTabKey = lastRenderedPortalTabKey;
    const nextTabKey = computePortalTabKey();
    lastRenderedPortalTabKey = nextTabKey;
    const shouldShowTabLoader =
      pendingExplicitTabLoader ||
      Boolean(
        prevTabKey &&
          prevTabKey !== nextTabKey &&
          (appState.screen === 'student' || appState.screen === 'teacher')
      );
    pendingExplicitTabLoader = false;

    syncBeforeUnload();
    root.setAttribute('translate', 'no');
    root.classList.add('notranslate');
    root.innerHTML = html;
    syncPersistentMobileDock(pendingMobileDockSpec);
    bindGlobalButtonLoaderOnce();
    bindExamLayoutResizeOnce();
    ensureGlobalDotsLoader();
    bindEvents();
    if (
      appState.screen === 'teacher' &&
      appState.currentUser?.role === 'teacher' &&
      ((appState.teacherTab === 'exams' && appState.examStudio?.view === 'wizard') ||
        Boolean(document.getElementById('acc-excel-file-input')))
    ) {
      ensureDocxLibsLoaded().catch(() => {});
    }
    startHomeCountdownTimer();
    if (
      prevTabKey &&
      prevTabKey !== nextTabKey &&
      appState.screen === 'teacher' &&
      appState.teacherTab === 'exams'
    ) {
      scrollTopInstant();
    }
    if (shouldShowTabLoader) {
      triggerTabTransitionLoader({ mode: 'tab' });
    } else {
      scheduleLoaderCompletionCheck();
    }
  }

  function bindEvents() {
    // Brand Home Button (Rail logo + Topbar/Header logos)
    document.querySelectorAll('#brand-home-btn, #mobile-brand-btn').forEach((brandBtn) => {
      brandBtn.onclick = () => {
        if (appState.screen === 'welcome' || appState.screen === 'login') {
          goToWelcomeScreen();
        } else if (appState.screen === 'teacher') {
          appState.teacherTab = 'students';
          persistSession();
          render();
        } else if (appState.screen === 'student') {
          switchStudentTab('home');
        } else if (appState.screen === 'exam' && appState.activeExam?.result) {
          appState.activeExam = null;
          if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
            appState.screen = 'teacher';
            persistSession();
            render();
          } else {
            switchStudentTab('home');
          }
        }
      };
    });

    // Theme Settings Modal Triggers (Rail, Topbar, Welcome/Login)
    document.querySelectorAll('[data-open-settings]').forEach((btn) => {
      btn.onclick = () => {
        const sec = btn.getAttribute('data-open-settings');
        openSettingsModal(sec && sec !== '1' && sec !== 'menu' ? sec : null);
      };
    });

    // Quick Light/Dark Mode Toggle
    document.querySelectorAll('[data-toggle-color-mode]').forEach((btn) => {
      btn.onclick = () => {
        const nextMode = readUserSettings().colorMode === 'dark' ? 'light' : 'dark';
        writeUserSettings({ colorMode: nextMode });
        render();
        showToast(nextMode === 'dark' ? 'Đã bật giao diện Nền tối dịu mắt.' : 'Đã chuyển về giao diện Nền sáng.', 'info');
      };
    });

    // Sidebar Collapse / Expand Toggle (persist across tabs, roles & reloads)
    const toggleSidebarBtn = document.getElementById('btn-toggle-sidebar');
    if (toggleSidebarBtn) {
      toggleSidebarBtn.onclick = () => {
        appState.sidebarExpanded = !appState.sidebarExpanded;
        writeUserSettings({ sidebarDefaultExpanded: appState.sidebarExpanded });
        render();
      };
    }

    // Student Home Summary Card Quick Navigation
    document.querySelectorAll('[data-shome-goto]').forEach((card) => {
      card.onclick = () => {
        const tab = card.getAttribute('data-shome-goto');
        if (tab) switchStudentTab(tab);
      };
    });

    // Outside Theme Picker on Welcome & Login
    document.querySelectorAll('[data-outside-theme]').forEach((btn) => {
      btn.onclick = () => {
        const chosen = btn.getAttribute('data-outside-theme');
        if (isValidThemeId(chosen)) {
          setUserTheme(chosen);
        }
      };
    });

    // Welcome -> Login
    ['btn-top-login', 'btn-hero-start'].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.onclick = () => {
          goToLoginScreen();
        };
      }
    });

    // Login -> Back to Welcome
    const backWelcomeBtn = document.getElementById('btn-back-welcome');
    if (backWelcomeBtn) {
      backWelcomeBtn.onclick = () => {
        goToWelcomeScreen();
      };
    }

    // Google-Only 3-State Login Events
    const googleLoginBtn = document.getElementById('btn-login-google');
    if (googleLoginBtn) {
      googleLoginBtn.onclick = () => {
        if (appState.loginSubmitting) return;
        startGoogleOAuth();
      };
    }

    const switchEmailBtn = document.getElementById('btn-glogin-switch-email');
    if (switchEmailBtn) {
      switchEmailBtn.onclick = () => {
        if (appState.loginSubmitting || appState.socialFlow?.loading) return;
        startGoogleOAuth();
      };
    }

    const codeCells = Array.from(document.querySelectorAll('.glogin-code-cell'));
    if (codeCells.length > 0 && appState.socialFlow?.step === 'not_enrolled') {
      if (!Array.isArray(appState.socialFlow.codeChars) || appState.socialFlow.codeChars.length !== 10) {
        appState.socialFlow.codeChars = Array(10).fill('');
      }
      const applyPastedCode = (rawText, startIdx = 0) => {
        const cleaned = String(rawText || '')
          .replace(/[^A-Za-z0-9]/g, '')
          .toUpperCase();
        if (!cleaned) return;
        const fillFrom = cleaned.length >= 6 || String(rawText || '').includes('-') ? 0 : startIdx;
        const chars = appState.socialFlow.codeChars;
        for (let k = 0; k < cleaned.length && fillFrom + k < codeCells.length; k += 1) {
          const ch = cleaned[k];
          chars[fillFrom + k] = ch;
          codeCells[fillFrom + k].value = ch;
        }
        appState.socialFlow.error = '';
        appState.socialFlow.errorField = '';
        const errBox = document.getElementById('login-error-box');
        if (errBox) errBox.remove();
        const inlineCodeErr = document.getElementById('glogin-code-error');
        if (inlineCodeErr) inlineCodeErr.remove();
        codeCells.forEach((c) => {
          c.classList.remove('is-error');
          c.removeAttribute('aria-describedby');
        });
        const nameEl = document.getElementById('glogin-student-name');
        if (fillFrom + cleaned.length >= codeCells.length && nameEl && !String(nameEl.value || '').trim()) {
          nameEl.focus();
        } else {
          const nextIdx = Math.min(fillFrom + cleaned.length, codeCells.length - 1);
          codeCells[nextIdx]?.focus();
          codeCells[nextIdx]?.select?.();
        }
      };

      codeCells.forEach((cell, idx) => {
        cell.onfocus = () => {
          try {
            cell.select();
          } catch (_) {}
        };
        cell.oninput = (e) => {
          const raw = String(e.target.value || '');
          const cleaned = raw.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
          if (cleaned.length > 1) {
            applyPastedCode(cleaned, idx);
            return;
          }
          const ch = cleaned.slice(0, 1);
          e.target.value = ch;
          if (appState.socialFlow && Array.isArray(appState.socialFlow.codeChars)) {
            appState.socialFlow.codeChars[idx] = ch;
            appState.socialFlow.error = '';
            appState.socialFlow.errorField = '';
          }
          const errBox = document.getElementById('login-error-box');
          if (errBox) errBox.remove();
          const inlineCodeErr = document.getElementById('glogin-code-error');
          if (inlineCodeErr) inlineCodeErr.remove();
          codeCells.forEach((c) => {
            c.classList.remove('is-error');
            c.removeAttribute('aria-describedby');
          });
          if (ch && idx < codeCells.length - 1) {
            codeCells[idx + 1].focus();
          } else if (ch && idx === codeCells.length - 1) {
            const nameEl = document.getElementById('glogin-student-name');
            if (nameEl && !String(nameEl.value || '').trim()) {
              nameEl.focus();
            }
          }
        };
        cell.onkeydown = (e) => {
          if (e.key === 'Backspace') {
            if (cell.value) {
              cell.value = '';
              if (appState.socialFlow?.codeChars) appState.socialFlow.codeChars[idx] = '';
              e.preventDefault();
            } else if (idx > 0) {
              codeCells[idx - 1].value = '';
              if (appState.socialFlow?.codeChars) appState.socialFlow.codeChars[idx - 1] = '';
              codeCells[idx - 1].focus();
              e.preventDefault();
            }
          } else if (e.key === 'ArrowLeft' && idx > 0) {
            e.preventDefault();
            codeCells[idx - 1].focus();
          } else if (e.key === 'ArrowRight' && idx < codeCells.length - 1) {
            e.preventDefault();
            codeCells[idx + 1].focus();
          } else if (e.key === 'Enter') {
            e.preventDefault();
            submitJoinCodeRequest();
          }
        };
        cell.onpaste = (e) => {
          e.preventDefault();
          const pasted = (e.clipboardData || global.clipboardData)?.getData('text') || '';
          applyPastedCode(pasted, idx);
        };
      });
    }

    const studentNameInput = document.getElementById('glogin-student-name');
    if (studentNameInput && appState.socialFlow?.step === 'not_enrolled') {
      studentNameInput.oninput = (e) => {
        if (!appState.socialFlow) return;
        appState.socialFlow.studentFullName = String(e.target.value || '');
        if (appState.socialFlow.errorField === 'name') {
          appState.socialFlow.error = '';
          appState.socialFlow.errorField = '';
          const errBox = document.getElementById('login-error-box');
          if (errBox) errBox.remove();
        }
        studentNameInput.classList.remove('is-error');
      };
      studentNameInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitJoinCodeRequest();
        }
      };
    }

    const submitJoinBtn = document.getElementById('btn-glogin-submit-join');
    if (submitJoinBtn) {
      submitJoinBtn.onclick = () => submitJoinCodeRequest();
    }

    const checkStatusBtn = document.getElementById('btn-glogin-check-status');
    if (checkStatusBtn) {
      checkStatusBtn.onclick = () => checkJoinApprovalStatus();
    }

    const useOtherEmailBtn = document.getElementById('btn-glogin-use-other');
    if (useOtherEmailBtn) {
      useOtherEmailBtn.onclick = () => {
        if (appState.loginSubmitting || appState.socialFlow?.loading) return;
        appState.socialFlow = null;
        appState.loginError = '';
        startGoogleOAuth();
      };
    }

    // Google Login & Join-Code Help Modal
    const regHelpBtn = document.getElementById('btn-register-help');
    if (regHelpBtn) {
      regHelpBtn.onclick = (e) => {
        if (e) e.preventDefault();
        openLoginHelpModal();
      };
    }

    // Student Top Nav & Dashboard Card Links
    document.querySelectorAll('[data-nav-tab]').forEach((el) => {
      if (el.closest('#mobile-dock-more')) return;
      el.onclick = () => switchStudentTab(el.getAttribute('data-nav-tab'));
    });

    document.querySelectorAll('[data-nav-html-apps]').forEach((el) => {
      el.onclick = () => {
        appState.materialFilter = 'Ứng dụng HTML';
        appState.materialSearch = '';
        switchStudentTab('materials');
      };
    });

    // Exams Filter Chips & Mobile Select
    document.querySelectorAll('[data-exam-filter]').forEach((btn) => {
      btn.onclick = () => {
        appState.examFilter = btn.getAttribute('data-exam-filter') || 'all';
        render();
      };
    });

    const mobileExamFilterSelect = document.getElementById('mobile-exam-filter-select');
    if (mobileExamFilterSelect) {
      mobileExamFilterSelect.onchange = (e) => {
        appState.examFilter = e.target.value || 'all';
        render();
      };
    }

    // Materials filter & search (no full render on keystroke!)
    document.querySelectorAll('[data-mat-cat]').forEach((btn) => {
      btn.onclick = () => {
        appState.materialFilter = btn.getAttribute('data-mat-cat');
        render();
      };
    });

    const mobileMatFilterSelect = document.getElementById('mobile-mat-filter-select');
    if (mobileMatFilterSelect) {
      mobileMatFilterSelect.onchange = (e) => {
        appState.materialFilter = e.target.value || 'Tất cả';
        render();
      };
    }

    const matSearch = document.getElementById('material-search-input');
    if (matSearch) {
      matSearch.oninput = (e) => {
        appState.materialSearch = e.target.value;
        const container = document.getElementById('materials-list-container');
        if (container) {
          container.innerHTML = renderMaterialsListHtml();
          container.querySelectorAll('[data-view-material]').forEach((btn) => {
            btn.onclick = () => openMaterialModal(btn.getAttribute('data-view-material'));
          });
        }
      };
    }

    document.querySelectorAll('[data-view-material]').forEach((btn) => {
      btn.onclick = () => openMaterialModal(btn.getAttribute('data-view-material'));
    });

    document.querySelectorAll('[data-open-course]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.target && e.target.closest && e.target.closest('[data-delete-course]')) return;
        if (e && e.stopPropagation) e.stopPropagation();
        openCourseModal(btn.getAttribute('data-open-course'));
      };
    });

    // Student Home: Daily English Sparks & 10s Fun Quiz
    document.querySelectorAll('[data-speak-daily-spark]').forEach((btn) => {
      btn.onclick = () => {
        const len = DAILY_ENGLISH_SPARKS.length;
        const idx = (((appState.dailySparkIndex || 0) % len) + len) % len;
        const spark = DAILY_ENGLISH_SPARKS[idx];
        if (spark) {
          speakEnglish(`${spark.phrase}. ${spark.example}`);
        }
      };
    });

    document.querySelectorAll('[data-next-daily-spark]').forEach((btn) => {
      btn.onclick = () => {
        const prevScroll = global.scrollY;
        appState.dailySparkIndex = ((appState.dailySparkIndex || 0) + 1) % DAILY_ENGLISH_SPARKS.length;
        render();
        global.scrollTo(0, prevScroll);
      };
    });

    document.querySelectorAll('[data-daily-quiz-choice]').forEach((btn) => {
      btn.onclick = () => {
        if (appState.dailyQuizSelected !== null && appState.dailyQuizSelected !== undefined) return;
        const len = DAILY_FUN_QUIZZES.length;
        const idx = (((appState.dailyQuizIndex || 0) % len) + len) % len;
        const quiz = DAILY_FUN_QUIZZES[idx];
        const choice = parseInt(btn.getAttribute('data-daily-quiz-choice'), 10);
        if (!quiz || Number.isNaN(choice)) return;
        const prevScroll = global.scrollY;
        appState.dailyQuizSelected = choice;
        if (choice === quiz.answerIndex) {
          appState.dailyQuizBonusXp = (appState.dailyQuizBonusXp || 0) + 20;
          render();
          global.scrollTo(0, prevScroll);
          showToast('Tuyệt vời! Em nhận thêm +20 XP từ Đố vui 10 giây 🎉', 'success');
        } else {
          render();
          global.scrollTo(0, prevScroll);
          showToast('Cố lên nhé! Xem gợi ý để nhớ ngay cụm từ này ✨', 'info');
        }
      };
    });

    document.querySelectorAll('[data-next-daily-quiz]').forEach((btn) => {
      btn.onclick = () => {
        const prevScroll = global.scrollY;
        appState.dailyQuizIndex = ((appState.dailyQuizIndex || 0) + 1) % DAILY_FUN_QUIZZES.length;
        appState.dailyQuizSelected = null;
        render();
        global.scrollTo(0, prevScroll);
      };
    });

    // Exam Reminders, Lobby & Room Controls
    document.querySelectorAll('[data-open-reminder-exam]').forEach((btn) => {
      btn.onclick = () => {
        const remId = btn.getAttribute('data-reminder-id');
        const exId = btn.getAttribute('data-open-reminder-exam');
        if (remId) markExamReminderRead(remId);
        if (exId) openExamLobby(exId, 'info');
        else render();
      };
    });

    document.querySelectorAll('[data-dismiss-exam-reminder]').forEach((btn) => {
      btn.onclick = () => {
        const remId = btn.getAttribute('data-dismiss-exam-reminder');
        if (remId) markExamReminderRead(remId);
        render();
      };
    });

    document.querySelectorAll('[data-open-exam]').forEach((btn) => {
      btn.onclick = () => openExamLobby(btn.getAttribute('data-open-exam'), 'info');
    });

    const backExamListBtn = document.getElementById('btn-back-exam-list');
    if (backExamListBtn) {
      backExamListBtn.onclick = () => {
        appState.examLobbyId = null;
        appState.examLobbyView = 'info';
        if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
          appState.screen = 'teacher';
          appState.teacherTab = 'exams';
          persistSession();
          render();
          scrollTopInstant();
          return;
        }
        persistSession();
        render();
      };
    }

    const beginExamBtn = document.getElementById('btn-begin-exam');
    if (beginExamBtn) {
      beginExamBtn.onclick = () => startExam(beginExamBtn.getAttribute('data-exam-id'));
    }

    document.querySelectorAll('[data-lobby-view]').forEach((btn) => {
      btn.onclick = () => {
        const view = btn.getAttribute('data-lobby-view');
        appState.examLobbyView = appState.examLobbyView === view ? 'info' : view;
        persistSession();
        render();
      };
    });

    document.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.onclick = () => startExam(btn.getAttribute('data-start-exam'));
    });

    const syncExamAnsweredIndicators = () => {
      const ex = (appState.data?.exams || []).find((item) => item.id === appState.activeExam?.examId);
      const totalQ = ex?.questions?.length || 0;
      const ansCount = getAnsweredQuestionCount(appState.activeExam);
      const qmapToggle = document.getElementById('btn-toggle-qmap');
      if (qmapToggle) qmapToggle.textContent = `Câu ${ansCount}/${totalQ}`;
      const qmapCountEl = document.getElementById('qmap-answered-count');
      if (qmapCountEl) qmapCountEl.textContent = String(ansCount);
    };

    document.querySelectorAll('[data-pick-q]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.activeExam || appState.activeExam.result) return;
        const qIdx = parseInt(btn.getAttribute('data-pick-q'), 10);
        const dispIdxAttr = btn.getAttribute('data-display-idx');
        const dispIdx = dispIdxAttr !== null ? parseInt(dispIdxAttr, 10) : qIdx;
        const opt = btn.getAttribute('data-pick-opt');
        if (Number.isNaN(qIdx) || !opt) return;
        appState.activeExam.answers[qIdx] = opt;
        persistSession();

        const cardEl = btn.closest('.exam-q-card');
        if (cardEl) {
          cardEl.querySelectorAll('[data-pick-q]').forEach((optBtn) => {
            optBtn.classList.toggle('is-selected', optBtn === btn);
          });
        }
        syncExamAnsweredIndicators();
        const paletteBtn = document.querySelector(`[data-qmap-orig="${qIdx}"]`);
        if (paletteBtn && !appState.activeExam.flagged?.[qIdx]) {
          paletteBtn.classList.add('answered');
        }

        if (readUserSettings().examAutoAdvance) {
          const nextCard = document.getElementById(`q-card-${dispIdx + 1}`);
          if (nextCard) {
            setTimeout(() => nextCard.scrollIntoView({ behavior: 'smooth', block: 'center' }), 110);
          }
        }
      };
    });

    document.querySelectorAll('[data-pick-tfg-q]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.activeExam || appState.activeExam.result) return;
        const qIdx = parseInt(btn.getAttribute('data-pick-tfg-q'), 10);
        const sKey = String(btn.getAttribute('data-pick-tfg-key') || '').trim().toLowerCase();
        const val = String(btn.getAttribute('data-pick-tfg-val') || '').trim().toUpperCase();
        if (Number.isNaN(qIdx) || !sKey || (val !== 'TRUE' && val !== 'FALSE')) return;

        const prev = appState.activeExam.answers[qIdx];
        const nextObj = prev && typeof prev === 'object' ? { ...prev } : {};
        nextObj[sKey] = val;
        appState.activeExam.answers[qIdx] = nextObj;
        persistSession();

        const rowEl = btn.closest('.exam-tfg-row');
        if (rowEl) {
          rowEl.querySelectorAll('[data-pick-tfg-q]').forEach((b) => {
            b.classList.toggle('is-selected', b === btn);
          });
        }

        const ex = (appState.data?.exams || []).find((item) => item.id === appState.activeExam?.examId);
        const qObj = ex?.questions?.[qIdx];
        const prog = getTfGroupAnswerProgress(qObj, nextObj);
        const progEl = document.querySelector(`[data-tfg-progress="${qIdx}"]`);
        if (progEl) {
          progEl.textContent = `${prog.answered}/${prog.total} ý`;
        }

        syncExamAnsweredIndicators();
        const paletteBtn = document.querySelector(`[data-qmap-orig="${qIdx}"]`);
        if (paletteBtn && !appState.activeExam.flagged?.[qIdx]) {
          paletteBtn.classList.toggle('answered', prog.complete);
          paletteBtn.classList.toggle('is-partial', prog.partial);
        }
      };
    });

    document.querySelectorAll('[data-fill-q]').forEach((inp) => {
      inp.oninput = (e) => {
        if (!appState.activeExam || appState.activeExam.result) return;
        const qIdx = parseInt(inp.getAttribute('data-fill-q'), 10);
        if (Number.isNaN(qIdx)) return;
        const val = String(e.target.value || '');
        if (val.trim()) {
          appState.activeExam.answers[qIdx] = val;
        } else {
          delete appState.activeExam.answers[qIdx];
        }
        persistSession();
        syncExamAnsweredIndicators();
        const paletteBtn = document.querySelector(`[data-qmap-orig="${qIdx}"]`);
        if (paletteBtn && !appState.activeExam.flagged?.[qIdx]) {
          paletteBtn.classList.toggle('answered', Boolean(val.trim()));
        }
      };
    });

    document.querySelectorAll('[data-flag-q]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.activeExam || appState.activeExam.result) return;
        const qIdx = parseInt(btn.getAttribute('data-flag-q'), 10);
        if (Number.isNaN(qIdx)) return;
        const nextFlagged = !appState.activeExam.flagged[qIdx];
        appState.activeExam.flagged[qIdx] = nextFlagged;
        persistSession();

        btn.className = `inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[36px] rounded-lg text-xs font-bold shrink-0 cursor-pointer transition-colors ${
          nextFlagged ? 'bg-amber-100 text-amber-900 border border-amber-300' : 'text-ink-muted hover:bg-slate-100'
        }`;
        const labelSpan = btn.querySelector('span');
        if (labelSpan) labelSpan.textContent = nextFlagged ? 'Đã đánh dấu' : 'Đánh dấu';
        const paletteBtn = document.querySelector(`[data-qmap-orig="${qIdx}"]`);
        if (paletteBtn) {
          paletteBtn.classList.toggle('flagged', nextFlagged);
          const ex = (appState.data?.exams || []).find((item) => item.id === appState.activeExam?.examId);
          const qObj = ex?.questions?.[qIdx];
          if (String(qObj?.type || 'mcq').toLowerCase() === 'tf_group') {
            const prog = getTfGroupAnswerProgress(qObj, appState.activeExam.answers?.[qIdx]);
            paletteBtn.classList.toggle('answered', !nextFlagged && prog.complete);
            paletteBtn.classList.toggle('is-partial', !nextFlagged && prog.partial);
          } else {
            const hasAns = String(appState.activeExam.answers?.[qIdx] ?? '').trim() !== '';
            paletteBtn.classList.toggle('answered', !nextFlagged && hasAns);
          }
        }
      };
    });

    const toggleQMapBtn = document.getElementById('btn-toggle-qmap');
    if (toggleQMapBtn) {
      toggleQMapBtn.onclick = () => {
        const curExam = (appState.data?.exams || []).find((e) => e.id === appState.activeExam?.examId);
        if (isWideExamLayout() && curExam?.mode !== 'pdf_sheet') {
          const panel = document.getElementById('exam-qmap-panel');
          if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          return;
        }
        appState.examShowQMap = !appState.examShowQMap;
        render();
      };
    }

    ['exam-qmap-backdrop', 'btn-close-qmap'].forEach((id) => {
      const closeEl = document.getElementById(id);
      if (closeEl) {
        closeEl.onclick = () => {
          if (appState.examShowQMap) {
            appState.examShowQMap = false;
            render();
          }
        };
      }
    });

    document.querySelectorAll('[data-jump-q]').forEach((btn) => {
      btn.onclick = () => {
        const qIdx = btn.getAttribute('data-jump-q');
        if (global.innerWidth < 768 && appState.examShowQMap) {
          appState.examShowQMap = false;
          render();
        }
        const target = document.getElementById(`q-card-${qIdx}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      };
    });

    const submitExamBtn = document.getElementById('btn-submit-exam');
    if (submitExamBtn) {
      submitExamBtn.onclick = () => {
        const st = appState.activeExam;
        const ex = (appState.data?.exams || []).find((item) => item.id === st?.examId);
        const total = ex?.questions?.length || 0;
        const answered = getAnsweredQuestionCount(st);
        if (readUserSettings().examConfirmSubmit && total > 0 && answered < total) {
          const missing = total - answered;
          openConfirmModal({
            title: 'Xác nhận nộp bài',
            message: `Bạn mới trả lời ${answered}/${total} câu (còn ${missing} câu chưa chọn). Bạn có chắc chắn muốn nộp bài ngay không?`,
            confirmLabel: 'Nộp bài ngay',
            cancelLabel: 'Làm tiếp',
            danger: false,
            onConfirm: () => submitActiveExam(false),
          });
          return;
        }
        submitActiveExam(false);
      };
    }

    const cancelLabLogoutBtn = document.getElementById('btn-cancel-lab-autologout');
    if (cancelLabLogoutBtn) {
      cancelLabLogoutBtn.onclick = () => {
        clearLabAutoLogoutTimer();
        if (appState.activeExam) {
          appState.activeExam.labAutoLogoutCancelled = true;
        }
        const banner = document.getElementById('lab-autologout-banner');
        if (banner) banner.remove();
        showToast('Đã hủy tự động đăng xuất.', 'info');
      };
    }

    const cleanupExamLeaveState = () => {
      clearLabAutoLogoutTimer();
      cleanupExamProctorListeners();
      if (appState.activeExam?.timerId) clearInterval(appState.activeExam.timerId);
      stopSpeech();
      try {
        if (document.fullscreenElement && typeof document.exitFullscreen === 'function') {
          Promise.resolve(document.exitFullscreen()).catch(() => {});
        }
      } catch (_) {}
      appState.activeExam = null;
      appState.examShowQMap = false;
    };

    const performExitExam = () => {
      cleanupExamLeaveState();
      if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
        appState.screen = 'teacher';
        persistSession();
        render();
      } else {
        switchStudentTab('exams');
      }
    };

    const exitExamBtn = document.getElementById('btn-exit-exam');
    if (exitExamBtn) {
      exitExamBtn.onclick = () => {
        if (appState.activeExam && !appState.activeExam.result) {
          openConfirmModal({
            title: 'Thoát khỏi phòng thi?',
            message: 'Em chưa nộp bài làm hiện tại. Nếu thoát ra ngoài, đáp án đang chọn có thể chưa được ghi nhận.',
            confirmLabel: 'Thoát phòng thi',
            danger: true,
            onConfirm: performExitExam,
          });
          return;
        }
        performExitExam();
      };
    }

    const navigateHomeFromResult = () => {
      cleanupExamLeaveState();
      if (appState.currentUser?.role === 'teacher' && !appState.previewingAsStudent) {
        appState.screen = 'teacher';
        persistSession();
        render();
      } else {
        switchStudentTab('home');
      }
    };

    const navigateLeaderboardFromResult = (exId) => {
      cleanupExamLeaveState();
      if (appState.currentUser?.role === 'teacher') {
        appState.screen = 'teacher';
        appState.teacherTab = 'grades';
        appState.teacherGradeExamFilter = exId || 'all';
        appState.teacherGradeClassFilter = 'all';
        appState.teacherGradeSearch = '';
        appState.teacherGradeLimit = GRADE_PAGE_SIZE;
        persistSession();
        render();
        return;
      }
      appState.screen = 'student';
      openExamLobby(exId, 'leaderboard');
    };

    const backDashBtn = document.getElementById('btn-exam-back-dash');
    if (backDashBtn) {
      backDashBtn.onclick = navigateHomeFromResult;
    }

    document.querySelectorAll('[data-eresult-home]').forEach((btn) => {
      btn.onclick = navigateHomeFromResult;
    });

    const resultLbBtn = document.getElementById('btn-result-to-leaderboard');
    if (resultLbBtn) {
      resultLbBtn.onclick = () => navigateLeaderboardFromResult(resultLbBtn.getAttribute('data-exam-id'));
    }

    document.querySelectorAll('[data-eresult-lb]').forEach((btn) => {
      btn.onclick = () => navigateLeaderboardFromResult(btn.getAttribute('data-eresult-lb'));
    });

    const viewAnswersBtn = document.getElementById('btn-eresult-view-answers');
    if (viewAnswersBtn) {
      viewAnswersBtn.onclick = () => {
        if (!appState.activeExam) return;
        appState.activeExam.resultView = 'answers';
        appState.activeExam.resultMenuOpen = false;
        persistSession();
        render();
        global.scrollTo({ top: 0, behavior: 'instant' });
      };
    }

    const backSummaryBtn = document.getElementById('btn-eresult-back-summary');
    if (backSummaryBtn) {
      backSummaryBtn.onclick = () => {
        if (!appState.activeExam) return;
        appState.activeExam.resultView = 'summary';
        appState.activeExam.resultMenuOpen = false;
        persistSession();
        render();
        global.scrollTo({ top: 0, behavior: 'instant' });
      };
    }

    const resultMobileMenuBtn = document.getElementById('btn-eresult-mobile-menu');
    if (resultMobileMenuBtn) {
      resultMobileMenuBtn.onclick = (e) => {
        e.stopPropagation();
        if (!appState.activeExam) return;
        appState.activeExam.resultMenuOpen = !appState.activeExam.resultMenuOpen;
        render();
      };
    }

    if (appState._eresultOutsideClick) {
      document.removeEventListener('click', appState._eresultOutsideClick);
      appState._eresultOutsideClick = null;
    }

    if (appState.activeExam?.resultMenuOpen) {
      const closeOnOutsideClick = (e) => {
        const dropdown = document.getElementById('eresult-mobile-dropdown');
        const toggleBtn = document.getElementById('btn-eresult-mobile-menu');
        if (dropdown && dropdown.contains(e.target)) return;
        if (toggleBtn && toggleBtn.contains(e.target)) return;
        document.removeEventListener('click', closeOnOutsideClick);
        appState._eresultOutsideClick = null;
        if (appState.activeExam?.resultMenuOpen) {
          appState.activeExam.resultMenuOpen = false;
          render();
        }
      };
      appState._eresultOutsideClick = closeOnOutsideClick;
      setTimeout(() => {
        if (appState._eresultOutsideClick === closeOnOutsideClick) {
          document.addEventListener('click', closeOnOutsideClick);
        }
      }, 0);
    }

    const playExamTts = document.getElementById('btn-play-exam-tts');
    if (playExamTts) {
      playExamTts.onclick = () => {
        const ex = (appState.data?.exams || []).find((e) => e.id === appState.activeExam?.examId);
        if (ex?.ttsAudioScript) speakEnglish(ex.ttsAudioScript);
      };
    }
    const stopExamTts = document.getElementById('btn-stop-exam-tts');
    if (stopExamTts) stopExamTts.onclick = stopSpeech;

    // --- Teacher Portal Events ---
    document.querySelectorAll('[data-teacher-tab]').forEach((btn) => {
      if (btn.closest('#mobile-dock-more')) return;
      btn.onclick = () => {
        pendingExplicitTabLoader = true;
        pendingHtmlBundle = null;
        pendingHtmlUnpackPromise = null;
        appState.teacherTab = btn.getAttribute('data-teacher-tab');
        appState.courseJourneyCourseId = null;
        appState.courseJourneyPreviewMode = false;
        persistSession();
        render();
      };
    });

    if (
      appState.screen === 'teacher' &&
      appState.teacherTab === 'students' &&
      global.MS_MAI_ACCOUNTS_STUDIO &&
      typeof global.MS_MAI_ACCOUNTS_STUDIO.bind === 'function'
    ) {
      global.MS_MAI_ACCOUNTS_STUDIO.bind(buildAccountsStudioContext());
    }

    if (
      appState.screen === 'teacher' &&
      appState.teacherTab === 'publicHtml' &&
      global.MS_MAI_PUBLIC_HTML_STUDIO &&
      typeof global.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents === 'function'
    ) {
      global.MS_MAI_PUBLIC_HTML_STUDIO.bindEvents(buildPublicHtmlStudioContext());
    }

    if (
      appState.screen === 'teacher' &&
      appState.teacherTab === 'analytics' &&
      global.MS_MAI_ANALYTICS_STUDIO &&
      typeof global.MS_MAI_ANALYTICS_STUDIO.bind === 'function'
    ) {
      global.MS_MAI_ANALYTICS_STUDIO.bind(buildAnalyticsStudioContext());
    }

    if (
      appState.screen === 'teacher' &&
      appState.teacherTab === 'collections' &&
      global.MS_MAI_COLLECTIONS_STUDIO &&
      typeof global.MS_MAI_COLLECTIONS_STUDIO.bind === 'function'
    ) {
      global.MS_MAI_COLLECTIONS_STUDIO.bind(buildCollectionsStudioContext());
    }

    // 2-Step Material & HTML App Upload Wizard
    const matFileInput = document.getElementById('mat-file-input');
    const matTitleInput = document.getElementById('mat-title-input');
    const matCatSelect = document.getElementById('mat-cat-input');
    const matWebUrlInput = document.getElementById('mat-web-url-input');
    const matWebErrorEl = document.getElementById('mat-web-url-error');
    const matDriveUrlInput = document.getElementById('mat-drive-url-input');
    const matDriveErrorEl = document.getElementById('mat-drive-url-error');
    const matSubmitErrorEl = document.getElementById('mat-submit-error');
    const matSubmitBtn = document.getElementById('mat-submit-btn');

    const syncSubmitButtonState = () => {
      if (!matSubmitBtn) return;
      matSubmitBtn.disabled = !isMaterialStep2Ready();
    };

    const showWizardError = (msg) => {
      appState.materialStepError = msg;
      if (matSubmitErrorEl) {
        matSubmitErrorEl.textContent = msg;
        matSubmitErrorEl.classList.toggle('hidden', !msg);
      }
      if (msg) showToast(msg, 'error');
    };

    const handleSelectedMaterialFile = async (file) => {
      if (!file) return;
      const ext = getFileExtLower(file.name);
      if (!ALLOWED_MATERIAL_EXTENSIONS.has(ext)) {
        appState.materialStepError =
          'Định dạng file chưa hỗ trợ. Vui lòng chọn PDF, Word, Video MP4, MP3, Ảnh, HTML hoặc ZIP.';
        if (appState.materialUploadStep === 2 && appState.materialUploadMode === 'file') {
          pendingRegularFile = file;
          pendingHtmlBundle = { error: appState.materialStepError, fileName: file.name };
        }
        render();
        showToast(appState.materialStepError, 'error');
        return;
      }
      if (file.size <= 0) {
        appState.materialStepError = 'Tệp đang trống (0 byte). Vui lòng chọn tệp khác.';
        render();
        showToast(appState.materialStepError, 'error');
        return;
      }

      const isHtmlPkg = ext === '.html' || ext === '.htm' || ext === '.zip';
      if (!isHtmlPkg && file.size > REGULAR_FILE_MAX_BYTES) {
        appState.materialStepError = `Tệp "${file.name}" (${formatAppBundleSize(
          file.size
        )}) vượt quá giới hạn 15 MB. Hãy chọn tệp nhỏ hơn hoặc dùng Link Google Drive.`;
        if (appState.materialUploadStep === 2 && appState.materialUploadMode === 'file') {
          pendingRegularFile = file;
          pendingHtmlBundle = { error: appState.materialStepError, fileName: file.name };
        }
        render();
        showToast(appState.materialStepError, 'error');
        return;
      }

      appState.materialStepError = '';
      pendingRegularFile = file;
      pendingHtmlBundle = null;
      materialUploadProgress = null;
      appState.materialUploadMode = 'file';
      appState.materialUploadStep = 2;
      appState.materialTitle = suggestTitleFromFilename(file.name);
      appState.materialCategory = suggestCategoryForMaterial('file', file.name);

      if (ext === '.html' || ext === '.htm') {
        const selectedFile = file;
        const p = (async () => {
          try {
            const bundle = await prepareSingleHtmlApp(selectedFile);
            if (pendingRegularFile !== selectedFile) return;
            pendingHtmlBundle = bundle;
          } catch (err) {
            if (pendingRegularFile !== selectedFile) return;
            const errMsg = err?.message || 'Không thể đọc tệp HTML.';
            pendingHtmlBundle = { error: errMsg, fileName: selectedFile.name };
            showToast(errMsg, 'error');
          }
        })();
        pendingHtmlUnpackPromise = p;
        await p;
        if (pendingRegularFile === selectedFile) {
          render();
        }
        return;
      }

      render();

      if (isHtmlPkg) {
        const selectedFile = file;
        pendingHtmlUnpackPromise = (async () => {
          try {
            const bundle = await unpackHtmlAppZip(selectedFile);
            if (pendingRegularFile !== selectedFile) return;
            pendingHtmlBundle = bundle;
          } catch (err) {
            if (pendingRegularFile !== selectedFile) return;
            const errMsg = err?.message || 'Không thể đọc gói ứng dụng HTML.';
            pendingHtmlBundle = { error: errMsg, fileName: selectedFile.name };
            showToast(errMsg, 'error');
          } finally {
            if (
              pendingRegularFile === selectedFile &&
              appState.teacherTab === 'materials' &&
              appState.materialUploadMode === 'file' &&
              appState.materialUploadStep === 2
            ) {
              const titleDom = document.getElementById('mat-title-input');
              const catDom = document.getElementById('mat-cat-input');
              const notesDom = document.getElementById('mat-text-input');
              if (titleDom) appState.materialTitle = titleDom.value;
              if (catDom && catDom.value) appState.materialCategory = catDom.value;
              if (notesDom) appState.materialNotes = notesDom.value;
              const activeId = document.activeElement?.id || '';
              const selStart = document.activeElement?.selectionStart;
              const selEnd = document.activeElement?.selectionEnd;
              render();
              if (activeId) {
                const restored = document.getElementById(activeId);
                if (restored && typeof restored.focus === 'function') {
                  restored.focus();
                  if (typeof selStart === 'number' && typeof restored.setSelectionRange === 'function') {
                    try {
                      restored.setSelectionRange(selStart, selEnd ?? selStart);
                    } catch (_) {}
                  }
                }
              }
            }
          }
        })();
      }
    };

    const triggerFilePicker = () => {
      const input = document.getElementById('mat-file-input');
      if (input) {
        input.value = '';
        input.click();
      }
    };

    const btnChooseFile = document.getElementById('btn-mat-choose-file');
    if (btnChooseFile) btnChooseFile.onclick = triggerFilePicker;

    const btnChangeFile = document.getElementById('btn-mat-change-file');
    if (btnChangeFile) btnChangeFile.onclick = triggerFilePicker;

    const btnChooseWebLink = document.getElementById('btn-mat-choose-weblink');
    if (btnChooseWebLink) {
      btnChooseWebLink.onclick = () => {
        resetMaterialWizardDraft();
        appState.materialUploadMode = 'weblink';
        appState.materialUploadStep = 2;
        appState.materialCategory = 'Link web';
        render();
        setTimeout(() => document.getElementById('mat-web-url-input')?.focus(), 0);
      };
    }

    const btnChooseDrive = document.getElementById('btn-mat-choose-drive');
    if (btnChooseDrive) {
      btnChooseDrive.onclick = () => {
        resetMaterialWizardDraft();
        appState.materialUploadMode = 'drive';
        appState.materialUploadStep = 2;
        appState.materialCategory = 'Tài liệu';
        render();
        setTimeout(() => document.getElementById('mat-drive-url-input')?.focus(), 0);
      };
    }

    const btnSwitchSource = document.getElementById('btn-mat-switch-source');
    if (btnSwitchSource) {
      btnSwitchSource.onclick = () => {
        resetMaterialWizardDraft();
        render();
      };
    }

    const btnCancelWizard = document.getElementById('btn-mat-cancel-wizard');
    if (btnCancelWizard) {
      btnCancelWizard.onclick = () => {
        resetMaterialWizardDraft();
        render();
      };
    }

    if (matFileInput) {
      matFileInput.onchange = () => {
        const file = matFileInput.files?.[0] || null;
        if (file) handleSelectedMaterialFile(file);
      };
    }

    document.querySelectorAll('[data-mat-dropzone]').forEach((zone) => {
      zone.addEventListener('dragenter', (ev) => {
        ev.preventDefault();
        zone.classList.add('is-dragover');
      });
      zone.addEventListener('dragover', (ev) => {
        ev.preventDefault();
        zone.classList.add('is-dragover');
      });
      zone.addEventListener('dragleave', (ev) => {
        if (!zone.contains(ev.relatedTarget)) {
          zone.classList.remove('is-dragover');
        }
      });
      zone.addEventListener('drop', (ev) => {
        ev.preventDefault();
        zone.classList.remove('is-dragover');
        const droppedFile = ev.dataTransfer?.files?.[0] || null;
        if (droppedFile) handleSelectedMaterialFile(droppedFile);
      });
    });

    const confirmWebLinkInput = async () => {
      const check = validateWebUrl(appState.materialWebUrl);
      if (!check.valid) {
        if (matWebErrorEl) {
          matWebErrorEl.textContent = check.error;
          matWebErrorEl.classList.remove('hidden');
        }
        showToast(check.error, 'warning');
        matWebUrlInput?.focus();
        return;
      }
      const reqId = ++webPreviewReqSeq;
      const fallbackEmbedUrl = getSmartWebEmbedUrl(check.url);
      const fallbackEmbeddable = Boolean(fallbackEmbedUrl) || !isKnownNonEmbeddableHost(check.url);

      appState.materialWebUrl = check.url;
      appState.materialWebConfirmed = true;
      appState.materialWebPreview = null;
      appState.materialWebPreviewLoading = true;
      appState.materialWebForceIframe = false;
      appState.materialStepError = '';
      if (!String(appState.materialTitle || '').trim()) {
        appState.materialTitle = check.host;
      }
      render();
      setTimeout(() => {
        const titleEl = document.getElementById('mat-title-input');
        if (titleEl) titleEl.focus();
      }, 0);

      try {
        const res = await fetch('/api/link-preview', {
          method: 'POST',
          headers: authHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ url: check.url }),
        });
        const data = await res.json().catch(() => null);
        if (reqId !== webPreviewReqSeq || !appState.materialWebConfirmed) return;
        if (res.ok && data && data.ok) {
          appState.materialWebPreview = data;
          const fetchedTitle = String(data.title || '').trim();
          const curTitle = String(appState.materialTitle || '').trim();
          if (fetchedTitle && (!curTitle || curTitle === check.host)) {
            appState.materialTitle = fetchedTitle;
          }
        } else {
          appState.materialWebPreview = {
            ok: true,
            url: check.url,
            embedUrl: fallbackEmbedUrl,
            host: check.host,
            siteName: formatWebSiteName(check.host),
            title: '',
            description: '',
            image: '',
            favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(check.host)}&sz=64`,
            embeddable: fallbackEmbeddable,
          };
        }
      } catch (_) {
        if (reqId !== webPreviewReqSeq || !appState.materialWebConfirmed) return;
        appState.materialWebPreview = {
          ok: true,
          url: check.url,
          embedUrl: fallbackEmbedUrl,
          host: check.host,
          siteName: formatWebSiteName(check.host),
          title: '',
          description: '',
          image: '',
          favicon: `https://www.google.com/s2/favicons?domain=${encodeURIComponent(check.host)}&sz=64`,
          embeddable: fallbackEmbeddable,
        };
      } finally {
        if (reqId === webPreviewReqSeq && appState.materialWebConfirmed) {
          appState.materialWebPreviewLoading = false;
          render();
        }
      }
    };

    if (matWebUrlInput) {
      matWebUrlInput.oninput = (e) => {
        appState.materialWebUrl = e.target.value;
        appState.materialWebConfirmed = false;
        appState.materialWebPreview = null;
        appState.materialWebPreviewLoading = false;
        appState.materialWebForceIframe = false;
        webPreviewReqSeq += 1;
        appState.materialStepError = '';
        const trimmed = e.target.value.trim();
        const check = validateWebUrl(trimmed);
        if (matWebErrorEl) {
          const showErr = Boolean(trimmed) && !check.valid;
          matWebErrorEl.textContent = showErr ? check.error : '';
          matWebErrorEl.classList.toggle('hidden', !showErr);
        }
        syncSubmitButtonState();
      };
      matWebUrlInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          confirmWebLinkInput();
        }
      };
    }

    const btnConfirmWeb = document.getElementById('btn-mat-confirm-weblink');
    if (btnConfirmWeb) btnConfirmWeb.onclick = confirmWebLinkInput;

    const btnEditWeb = document.getElementById('btn-mat-edit-weblink');
    if (btnEditWeb) {
      btnEditWeb.onclick = () => {
        appState.materialWebConfirmed = false;
        appState.materialWebPreview = null;
        appState.materialWebPreviewLoading = false;
        appState.materialWebForceIframe = false;
        webPreviewReqSeq += 1;
        render();
        setTimeout(() => document.getElementById('mat-web-url-input')?.focus(), 0);
      };
    }

    const btnTryEmbedWeb = document.getElementById('btn-mat-try-embed-weblink');
    if (btnTryEmbedWeb) {
      btnTryEmbedWeb.onclick = () => {
        appState.materialWebForceIframe = true;
        render();
      };
    }

    const btnHideEmbedWeb = document.getElementById('btn-mat-hide-embed-weblink');
    if (btnHideEmbedWeb) {
      btnHideEmbedWeb.onclick = () => {
        appState.materialWebForceIframe = false;
        render();
      };
    }

    const confirmDriveLinkInput = () => {
      const check = validateDriveUrl(appState.materialDriveUrl);
      if (!check.valid) {
        if (matDriveErrorEl) {
          matDriveErrorEl.textContent = check.error;
          matDriveErrorEl.classList.remove('hidden');
        }
        showToast(check.error, 'warning');
        matDriveUrlInput?.focus();
        return;
      }
      appState.materialDriveUrl = check.url;
      appState.materialDriveConfirmed = true;
      appState.materialStepError = '';
      render();
      setTimeout(() => {
        const titleEl = document.getElementById('mat-title-input');
        if (titleEl && !titleEl.value.trim()) titleEl.focus();
      }, 0);
    };

    if (matDriveUrlInput) {
      matDriveUrlInput.oninput = (e) => {
        appState.materialDriveUrl = e.target.value;
        appState.materialDriveConfirmed = false;
        appState.materialStepError = '';
        const trimmed = e.target.value.trim();
        const check = validateDriveUrl(trimmed);
        if (matDriveErrorEl) {
          const showErr = Boolean(trimmed) && !check.valid;
          matDriveErrorEl.textContent = showErr ? check.error : '';
          matDriveErrorEl.classList.toggle('hidden', !showErr);
        }
        syncSubmitButtonState();
      };
      matDriveUrlInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          confirmDriveLinkInput();
        }
      };
    }

    const btnConfirmDrive = document.getElementById('btn-mat-confirm-drive');
    if (btnConfirmDrive) btnConfirmDrive.onclick = confirmDriveLinkInput;

    const btnEditDrive = document.getElementById('btn-mat-edit-drive');
    if (btnEditDrive) {
      btnEditDrive.onclick = () => {
        appState.materialDriveConfirmed = false;
        render();
        setTimeout(() => document.getElementById('mat-drive-url-input')?.focus(), 0);
      };
    }

    if (matTitleInput) {
      matTitleInput.oninput = (e) => {
        appState.materialTitle = e.target.value;
        appState.materialStepError = '';
        syncSubmitButtonState();
      };
    }

    if (matCatSelect) {
      matCatSelect.onchange = (e) => {
        appState.materialCategory = e.target.value || 'Tài liệu';
      };
    }

    document.querySelectorAll('[data-mat-class-pick]').forEach((btn) => {
      btn.onclick = () => {
        const pick = btn.getAttribute('data-mat-class-pick');
        if (pick === 'ALL') {
          appState.materialSelectedClasses = [];
        } else {
          const prev = Array.isArray(appState.materialSelectedClasses)
            ? [...appState.materialSelectedClasses]
            : [];
          const idx = prev.indexOf(pick);
          if (idx >= 0) prev.splice(idx, 1);
          else prev.push(pick);
          appState.materialSelectedClasses = prev;
        }
        render();
      };
    });

    document.querySelectorAll('[data-mat-group-pick]').forEach((btn) => {
      btn.onclick = () => {
        const gid = btn.getAttribute('data-mat-group-pick');
        if (!gid) return;
        const { groups } = getGroupedClassBucketsForUi();
        const group = groups.find((g) => g.id === gid);
        if (!group || !group.classes.length) return;
        const prev = Array.isArray(appState.materialSelectedClasses)
          ? [...appState.materialSelectedClasses]
          : [];
        const allIn = group.classes.every((c) => prev.includes(c));
        if (allIn) {
          const removeSet = new Set(group.classes);
          appState.materialSelectedClasses = prev.filter((c) => !removeSet.has(c));
        } else {
          const nextSet = new Set(prev);
          group.classes.forEach((c) => nextSet.add(c));
          appState.materialSelectedClasses = Array.from(nextSet);
        }
        render();
      };
    });

    const btnToggleNotes = document.getElementById('btn-mat-toggle-notes');
    if (btnToggleNotes) {
      btnToggleNotes.onclick = () => {
        appState.materialShowNotes = !appState.materialShowNotes;
        btnToggleNotes.setAttribute('aria-expanded', appState.materialShowNotes ? 'true' : 'false');
        btnToggleNotes.textContent = appState.materialShowNotes
          ? '− Ẩn ghi chú bổ sung'
          : '+ Thêm ghi chú hoặc link (không bắt buộc)';
        const collapseEl = document.getElementById('mat-notes-collapse');
        if (collapseEl) {
          collapseEl.classList.toggle('hidden', !appState.materialShowNotes);
          if (appState.materialShowNotes) collapseEl.classList.add('mt-2');
          else collapseEl.classList.remove('mt-2');
        }
        if (appState.materialShowNotes) {
          document.getElementById('mat-text-input')?.focus();
        }
      };
    }

    const matNotesInput = document.getElementById('mat-text-input');
    if (matNotesInput) {
      matNotesInput.oninput = (e) => {
        appState.materialNotes = e.target.value;
      };
    }

    const uploadMatForm = document.getElementById('teacher-upload-material-form');
    if (uploadMatForm) {
      uploadMatForm.onsubmit = async (e) => {
        e.preventDefault();
        if (isUploadingMaterial) return;

        const title = String(document.getElementById('mat-title-input')?.value || appState.materialTitle || '').trim();
        const category = document.getElementById('mat-cat-input')?.value || appState.materialCategory || 'Tài liệu';
        const targetClass = resolveSelectedTargetClassValue();
        const previewText = String(document.getElementById('mat-text-input')?.value || appState.materialNotes || '').trim();
        const mode = appState.materialUploadMode;

        if (!title) {
          showWizardError('Vui lòng nhập tên tài liệu trước khi đăng.');
          document.getElementById('mat-title-input')?.focus();
          return;
        }

        const setStepProgress = (text, pct) => {
          materialUploadProgress = { text, pct };
          const statusEl = document.getElementById('mat-source-file-status');
          const barEl = document.getElementById('mat-html-progress-bar');
          if (statusEl && text) statusEl.textContent = text;
          if (barEl) barEl.style.width = `${Math.max(0, Math.min(100, pct))}%`;
        };

        let isHtmlUpload = false;
        let bundleToUpload = null;
        let validDriveUrl = '';
        let validWebCheck = null;

        if (mode === 'weblink') {
          const webCheck = validateWebUrl(document.getElementById('mat-web-url-input')?.value || appState.materialWebUrl);
          if (!webCheck.valid) {
            showWizardError(webCheck.error);
            document.getElementById('mat-web-url-input')?.focus();
            return;
          }
          validWebCheck = webCheck;
        } else if (mode === 'drive') {
          const driveCheck = validateDriveUrl(document.getElementById('mat-drive-url-input')?.value || appState.materialDriveUrl);
          if (!driveCheck.valid) {
            showWizardError(driveCheck.error);
            document.getElementById('mat-drive-url-input')?.focus();
            return;
          }
          validDriveUrl = driveCheck.url;
        } else if (mode === 'file') {
          if (!pendingRegularFile) {
            showWizardError('Chưa có tệp được chọn. Vui lòng chọn tệp từ máy.');
            return;
          }
          const ext = getFileExtLower(pendingRegularFile.name);
          if (ext === '.html' || ext === '.htm' || ext === '.zip') {
            isHtmlUpload = true;
            if (pendingHtmlUnpackPromise) {
              await pendingHtmlUnpackPromise;
            }
            if (!pendingHtmlBundle || pendingHtmlBundle.error) {
              showWizardError(pendingHtmlBundle?.error || 'Gói ứng dụng HTML không hợp lệ.');
              return;
            }
            const entrySelect = document.getElementById('mat-html-entry-select');
            const chosenEntry = entrySelect?.value || pendingHtmlBundle.entryFile || 'index.html';
            bundleToUpload = {
              ...pendingHtmlBundle,
              entryFile: chosenEntry,
            };
          } else if (pendingRegularFile.size > REGULAR_FILE_MAX_BYTES) {
            showWizardError('Tệp vượt quá giới hạn 15 MB. Vui lòng dùng Link Google Drive.');
            return;
          }
        } else {
          showWizardError('Vui lòng chọn cách đăng tài liệu.');
          return;
        }

        isUploadingMaterial = true;
        syncSubmitButtonState();
        if (matSubmitBtn) {
          const spanEl = matSubmitBtn.querySelector('span');
          if (spanEl) spanEl.textContent = 'Đang đăng tài liệu...';
        }
        showWizardError('');

        try {
          if (isHtmlUpload && bundleToUpload) {
            const appKey = `app-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
            const entryFile = bundleToUpload.entryFile || 'index.html';
            const encodedEntry =
              entryFile
                .split('/')
                .filter(Boolean)
                .map((seg) => encodeURIComponent(seg))
                .join('/') || 'index.html';
            const totalFiles = bundleToUpload.files.length;
            setStepProgress(`Đang tải ứng dụng lên (0/${totalFiles} file)...`, 12);

            try {
              await uploadHtmlAppBundleInBatches(appKey, bundleToUpload.files, (batchIdx, totalBatches, doneFiles, allFiles) => {
                const pct = allFiles > 0 ? Math.max(15, Math.round((doneFiles / allFiles) * 100)) : 100;
                setStepProgress(
                  `Đang tải gói HTML (${doneFiles}/${allFiles} file · đợt ${batchIdx}/${totalBatches})...`,
                  pct
                );
              });
            } catch (uploadErr) {
              deleteHtmlAppBundle({ appKey }).catch(() => {});
              throw uploadErr;
            }

            setStepProgress('Đang lưu vào hệ thống...', 100);
            appState.data.materials = Array.isArray(appState.data.materials) ? appState.data.materials : [];
            const newMatId = `mat-${Date.now()}`;
            appState.data.materials.unshift({
              id: newMatId,
              title,
              category: category || 'Ứng dụng HTML',
              targetClass,
              sourceType: mode === 'html' ? 'html' : 'file',
              fileType: bundleToUpload.kind === 'zip' ? 'HTML_ZIP' : 'HTML',
              fileSize: formatAppBundleSize(bundleToUpload.totalBytes),
              uploadedAt: new Date().toISOString().slice(0, 10),
              downloads: 0,
              fileUrl: `/html-apps/${appKey}/${encodedEntry}`,
              appKey,
              entryFile,
              bundleFileCount: totalFiles,
              isHtmlApp: true,
              previewText,
            });
            const savedHtml = await saveState(true);
            if (!savedHtml) {
              appState.data.materials = appState.data.materials.filter((m) => m.id !== newMatId);
              deleteHtmlAppBundle({ appKey }).catch(() => {});
              throw new Error('Không thể lưu dữ liệu tài liệu lên máy chủ. Vui lòng thử lại.');
            }
            resetMaterialWizardDraft();
            render();
            showToast('Đã đăng thành công!', 'success');
            return;
          }

          if (mode === 'weblink' && validWebCheck) {
            appState.data.materials = Array.isArray(appState.data.materials) ? appState.data.materials : [];
            const newWebMatId = `mat-${Date.now()}`;
            const curPreview = appState.materialWebPreview;
            const smartWebEmbed = getSmartWebEmbedUrl(validWebCheck.url);
            const savedLinkPreview = curPreview
              ? {
                  title: String(curPreview.title || '').slice(0, 160),
                  description: String(curPreview.description || '').slice(0, 240),
                  image: String(curPreview.image || '').slice(0, 500),
                  siteName: String(curPreview.siteName || formatWebSiteName(validWebCheck.host)).slice(0, 80),
                  favicon: String(curPreview.favicon || '').slice(0, 300),
                  host: String(curPreview.host || validWebCheck.host).slice(0, 120),
                  embeddable: Boolean(curPreview.embeddable),
                  embedUrl: String(curPreview.embedUrl || '').slice(0, 500),
                }
              : {
                  host: validWebCheck.host,
                  siteName: formatWebSiteName(validWebCheck.host),
                  embeddable: Boolean(smartWebEmbed) || !isKnownNonEmbeddableHost(validWebCheck.url),
                  embedUrl: smartWebEmbed,
                };
            appState.data.materials.unshift({
              id: newWebMatId,
              title,
              category: category || 'Link web',
              targetClass,
              sourceType: 'weblink',
              fileType: 'WEB',
              fileSize: validWebCheck.host,
              uploadedAt: new Date().toISOString().slice(0, 10),
              downloads: 0,
              fileUrl: validWebCheck.url,
              previewText,
              linkPreview: savedLinkPreview,
            });
            const savedWeb = await saveState(true);
            if (!savedWeb) {
              appState.data.materials = appState.data.materials.filter((m) => m.id !== newWebMatId);
              throw new Error('Không thể lưu dữ liệu link web lên máy chủ. Vui lòng thử lại.');
            }
            resetMaterialWizardDraft();
            render();
            showToast('Đã đăng link web thành công!', 'success');
            return;
          }

          if (mode === 'drive') {
            appState.data.materials = Array.isArray(appState.data.materials) ? appState.data.materials : [];
            const newDriveMatId = `mat-${Date.now()}`;
            appState.data.materials.unshift({
              id: newDriveMatId,
              title,
              category: category || 'Tài liệu',
              targetClass,
              sourceType: 'drive',
              fileType: 'DRIVE',
              fileSize: 'Google Drive',
              uploadedAt: new Date().toISOString().slice(0, 10),
              downloads: 0,
              fileUrl: validDriveUrl,
              previewText,
            });
            const savedDrive = await saveState(true);
            if (!savedDrive) {
              appState.data.materials = appState.data.materials.filter((m) => m.id !== newDriveMatId);
              throw new Error('Không thể lưu dữ liệu tài liệu lên máy chủ. Vui lòng thử lại.');
            }
            resetMaterialWizardDraft();
            render();
            showToast('Đã đăng thành công!', 'success');
            return;
          }

          const file = pendingRegularFile;
          const extUpper = (file.name.split('.').pop() || 'FILE').toUpperCase();
          const sizeStr = formatAppBundleSize(file.size);
          setStepProgress(`${sizeStr} · Đang tải tệp lên máy chủ...`, 55);
          const up = await uploadFileToServer(file);
          setStepProgress(`${sizeStr} · Đã tải xong ✓`, 100);

          appState.data.materials = Array.isArray(appState.data.materials) ? appState.data.materials : [];
          const newFileMatId = `mat-${Date.now()}`;
          appState.data.materials.unshift({
            id: newFileMatId,
            title,
            category: category || suggestCategoryForMaterial('file', file.name),
            targetClass,
            sourceType: 'file',
            fileType: extUpper,
            fileSize: sizeStr,
            uploadedAt: new Date().toISOString().slice(0, 10),
            downloads: 0,
            fileUrl: up.url,
            previewText,
          });
          const savedFile = await saveState(true);
          if (!savedFile) {
            appState.data.materials = appState.data.materials.filter((m) => m.id !== newFileMatId);
            throw new Error('Không thể lưu dữ liệu tài liệu lên máy chủ. Vui lòng thử lại.');
          }
          resetMaterialWizardDraft();
          render();
          showToast('Đã đăng thành công!', 'success');
        } catch (err) {
          materialUploadProgress = null;
          showWizardError(`Không thể đăng tài liệu: ${err?.message || 'Lỗi kết nối máy chủ.'}`);
        } finally {
          isUploadingMaterial = false;
          syncSubmitButtonState();
          const freshBtn = document.getElementById('mat-submit-btn');
          if (freshBtn) {
            const spanEl = freshBtn.querySelector('span');
            if (spanEl) spanEl.textContent = 'Đăng tài liệu cho học sinh';
            freshBtn.disabled = !isMaterialStep2Ready();
          }
        }
      };
    }

    const bindTeacherMaterialListActions = (rootEl = document) => {
      rootEl.querySelectorAll('[data-view-material]').forEach((btn) => {
        btn.onclick = () => openMaterialModal(btn.getAttribute('data-view-material'));
      });
      rootEl.querySelectorAll('[data-del-material]').forEach((btn) => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-del-material');
          const targetMat = (appState.data.materials || []).find((m) => m.id === id);
          const label = targetMat?.title || id;
          openConfirmModal({
            title: 'Xác nhận xóa tài liệu',
            message: `Bạn có chắc chắn muốn xóa tài liệu "${label}" không? Học sinh sẽ không còn xem được tài liệu này.`,
            confirmLabel: 'Xóa tài liệu',
            cancelLabel: 'Hủy',
            danger: true,
            onConfirm: async () => {
              if (targetMat && isHtmlAppMaterial(targetMat)) {
                try {
                  await deleteHtmlAppBundle(targetMat);
                } catch (err) {
                  showToast(err.message || 'Không thể xóa gói ứng dụng trên máy chủ.', 'error');
                  return;
                }
              }
              clearHtmlAppStorageForMaterial(id);
              appState.data.materials = (appState.data.materials || []).filter((m) => m.id !== id);
              await saveState();
              render();
              showToast(`Đã xóa tài liệu "${label}".`, 'info');
            },
          });
        };
      });
    };

    const teacherMatListEl = document.getElementById('teacher-materials-list');
    if (teacherMatListEl) {
      bindTeacherMaterialListActions(teacherMatListEl);
    }

    const teacherMatSearchInput = document.getElementById('teacher-mat-search-input');
    if (teacherMatSearchInput) {
      teacherMatSearchInput.oninput = (e) => {
        appState.teacherMaterialSearch = e.target.value;
        const listEl = document.getElementById('teacher-materials-list');
        if (listEl) {
          listEl.innerHTML = renderTeacherMaterialListItemsHtml(
            appState.data.materials || [],
            appState.teacherMaterialSearch
          );
          bindTeacherMaterialListActions(listEl);
        }
      };
    }

    if (
      appState.screen === 'teacher' &&
      appState.teacherTab === 'exams' &&
      global.MS_MAI_EXAM_STUDIO &&
      typeof global.MS_MAI_EXAM_STUDIO.bind === 'function'
    ) {
      global.MS_MAI_EXAM_STUDIO.bind(buildExamStudioContext());
    }

    const tabCourseList = document.getElementById('tab-course-list');
    if (tabCourseList) {
      tabCourseList.onclick = () => {
        appState.courseSubTab = 'list';
        appState.courseFormError = '';
        persistSession();
        render();
      };
    }

    const tabCourseCreate = document.getElementById('tab-course-create');
    if (tabCourseCreate) {
      tabCourseCreate.onclick = () => {
        if (appState.courseSubTab !== 'editor') {
          openCourseEditorForCreate();
        }
      };
    }

    const headerCreateCourseBtn = document.getElementById('btn-header-create-course');
    if (headerCreateCourseBtn) {
      headerCreateCourseBtn.onclick = () => openCourseEditorForCreate();
    }

    const emptyCreateCourseBtn = document.getElementById('btn-empty-create-course');
    if (emptyCreateCourseBtn) {
      emptyCreateCourseBtn.onclick = () => openCourseEditorForCreate();
    }

    document.querySelectorAll('[data-edit-course]').forEach((btn) => {
      btn.onclick = () => openCourseEditorForEdit(btn.getAttribute('data-edit-course'));
    });

    document.querySelectorAll('[data-delete-course]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const courseId = btn.getAttribute('data-delete-course');
        const courses = appState.data?.courses || [];
        const course = courses.find((c) => c.id === courseId);
        if (!course) return;
        const normCourse = normalizeCourseStructure(course);
        const totalItems = normCourse.units.reduce((acc, u) => acc + (u.items || []).length, 0);
        openConfirmModal({
          title: 'Xóa khóa học',
          message: `Bạn có chắc muốn xóa khóa học "${course.title}" (${totalItems} bài học)? Thao tác này không thể hoàn tác.`,
          confirmLabel: 'Xóa khóa học',
          cancelLabel: 'Hủy',
          danger: true,
          onConfirm: async () => {
            const prevCourses = courses.slice();
            appState.data.courses = courses.filter((c) => c.id !== courseId);
            const ok = await saveState(true);
            if (!ok) {
              appState.data.courses = prevCourses;
              render();
              showToast('Không thể xóa khóa học. Vui lòng thử lại.', 'error');
              return;
            }
            if (appState.courseEditingId === courseId) {
              resetCourseEditorState();
              appState.courseSubTab = 'list';
            }
            persistSession();
            render();
            showToast(`Đã xóa khóa học "${course.title}".`, 'success');
          },
        });
      };
    });

    // --- Admin COMAI Course Hub & Studio (.cadmin-*) Events ---
    const courseBackListBtn = document.getElementById('btn-course-back-list');
    if (courseBackListBtn) {
      courseBackListBtn.onclick = () => {
        resetCourseEditorState();
        appState.courseSubTab = 'list';
        persistSession();
        render();
      };
    }

    const cancelPendingItemEdit = () => {
      const draft = appState.courseStudioDraft;
      const uIdx = appState.courseStudioSelectedUnitIdx;
      const iIdx = appState.courseStudioSelectedItemIdx;
      if (appState.courseStudioView === 'item_editor' && draft?.units?.[uIdx]?.items) {
        if (appState.courseStudioIsNewItem) {
          draft.units[uIdx].items.splice(iIdx, 1);
          appState.courseStudioIsNewItem = false;
        } else if (appState.courseStudioItemSnapshot && draft.units[uIdx].items[iIdx]) {
          draft.units[uIdx].items[iIdx] = normalizeCourseItem(
            appState.courseStudioItemSnapshot,
            iIdx
          );
        }
      }
    };

    document.querySelectorAll('[data-cadmin-nav]').forEach((navBtn) => {
      navBtn.onclick = () => {
        const targetView = navBtn.getAttribute('data-cadmin-nav') || 'hub';
        if (appState.courseStudioView === 'item_editor') {
          cancelPendingItemEdit();
        } else {
          syncCourseStudioDomInputs();
        }
        appState.courseStudioRenamingTopic = false;
        appState.courseFormError = '';
        appState.courseStudioView = targetView;
        persistSession();
        render();
        scrollTopInstant();
      };
    });

    const previewStudentBtn = document.getElementById('btn-cadmin-preview-student');
    if (previewStudentBtn) {
      previewStudentBtn.onclick = () => {
        syncCourseStudioDomInputs();
        appState.courseStudioReturnView =
          appState.courseStudioView === 'students'
            ? 'students'
            : appState.courseStudioView === 'publish'
            ? 'publish'
            : 'hub';
        appState.courseStudioView = 'preview';
        appState.courseJourneyTab = 'journey';
        appState.courseJourneySelectedDay = null;
        persistSession();
        render();
        scrollTopInstant();
      };
    }

    const exitPreviewBtn = document.getElementById('btn-cadmin-exit-preview');
    if (exitPreviewBtn) {
      exitPreviewBtn.onclick = () => {
        appState.courseStudioView = appState.courseStudioReturnView || 'hub';
        appState.courseJourneyCourseId = null;
        appState.courseJourneyPreviewMode = false;
        persistSession();
        render();
      };
    }

    const togglePublishBtn = document.getElementById('btn-cadmin-toggle-publish');
    if (togglePublishBtn) {
      togglePublishBtn.onclick = async () => {
        if (!appState.courseStudioDraft) return;
        if (appState.courseStudioDraft.status === 'published') {
          await persistCourseStudioDraft({ unpublish: true });
        } else {
          await persistCourseStudioDraft({ publish: true });
        }
      };
    }

    // Screen 2: Topics List Events
    const addTopicBtn = document.getElementById('btn-cadmin-add-topic');
    if (addTopicBtn) {
      addTopicBtn.onclick = async () => {
        if (!appState.courseStudioDraft) return;
        const units = appState.courseStudioDraft.units || [];
        units.push({
          id: createCourseItemId('unit'),
          title: `UNIT ${units.length + 1}`,
          visible: false,
          items: [],
        });
        appState.courseStudioDraft.units = units;
        render();
        await persistCourseStudioDraft({ publish: false, silent: true });
        showToast(`Đã thêm chủ đề UNIT ${units.length}.`, 'success');
      };
    }

    document.querySelectorAll('[data-topic-visible-toggle]').forEach((btn) => {
      btn.onclick = async (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const uIdx = parseInt(btn.getAttribute('data-topic-visible-toggle'), 10);
        const unit = appState.courseStudioDraft?.units?.[uIdx];
        if (!unit) return;
        unit.visible = unit.visible === false;
        render();
        await persistCourseStudioDraft({ publish: false, silent: true });
        showToast(
          unit.visible
            ? `Đã bật hiển thị "${unit.title}" với học sinh.`
            : `Đã ẩn "${unit.title}" khỏi học sinh.`,
          'info'
        );
      };
    });

    document.querySelectorAll('[data-open-topic]').forEach((card) => {
      card.onclick = (e) => {
        if (
          e.target &&
          e.target.closest &&
          e.target.closest('.cadmin-drag-handle, .cadmin-move-group, .cadmin-move-btn, [data-topic-visible-toggle]')
        ) {
          return;
        }
        const uIdx = parseInt(card.getAttribute('data-open-topic'), 10);
        if (Number.isNaN(uIdx)) return;
        appState.courseStudioTopicIdx = uIdx;
        appState.courseStudioItemTypeFilter = 'all';
        appState.courseStudioRenamingTopic = false;
        appState.courseStudioView = 'topic_detail';
        persistSession();
        render();
      };
    });

    document.querySelectorAll('.cadmin-move-group').forEach((grp) => {
      grp.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
      };
    });

    document.querySelectorAll('[data-move-topic-up]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const uIdx = parseInt(btn.getAttribute('data-move-topic-up'), 10);
        if (Number.isNaN(uIdx) || uIdx <= 0) return;
        moveCourseStudioUnit(uIdx, uIdx - 1);
      };
    });

    document.querySelectorAll('[data-move-topic-down]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const uIdx = parseInt(btn.getAttribute('data-move-topic-down'), 10);
        const unitsLen = appState.courseStudioDraft?.units?.length || 0;
        if (Number.isNaN(uIdx) || uIdx >= unitsLen - 1) return;
        moveCourseStudioUnit(uIdx, uIdx + 1);
      };
    });

    // Topic drag & drop reorder
    document.querySelectorAll('.cadmin-topic-card[draggable="true"]').forEach((card) => {
      card.ondragstart = (e) => {
        const uIdx = parseInt(card.getAttribute('data-topic-idx'), 10);
        if (Number.isNaN(uIdx)) return;
        courseStudioDragUnitIdx = uIdx;
        courseStudioDragItem = null;
        card.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', `topic:${uIdx}`);
        }
      };
      card.ondragover = (e) => {
        if (courseStudioDragUnitIdx === null) return;
        e.preventDefault();
        card.classList.add('is-drag-over');
      };
      card.ondragleave = () => {
        card.classList.remove('is-drag-over');
      };
      card.ondrop = (e) => {
        if (courseStudioDragUnitIdx === null) return;
        e.preventDefault();
        card.classList.remove('is-drag-over');
        const toU = parseInt(card.getAttribute('data-topic-idx'), 10);
        const fromU = courseStudioDragUnitIdx;
        courseStudioDragUnitIdx = null;
        if (!Number.isNaN(fromU) && !Number.isNaN(toU) && fromU !== toU) {
          moveCourseStudioUnit(fromU, toU);
        }
      };
      card.ondragend = () => {
        courseStudioDragUnitIdx = null;
        document.querySelectorAll('.cadmin-topic-card').forEach((el) => {
          el.classList.remove('is-dragging', 'is-drag-over');
        });
      };
    });

    document.querySelectorAll('[data-topic-drag-handle]').forEach((handle) => {
      handle.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
      };
      handle.onkeydown = (e) => {
        const uIdx = parseInt(handle.getAttribute('data-topic-drag-handle'), 10);
        const unitsLen = appState.courseStudioDraft?.units?.length || 0;
        if (Number.isNaN(uIdx)) return;
        if (e.key === 'ArrowUp' && uIdx > 0) {
          e.preventDefault();
          moveCourseStudioUnit(uIdx, uIdx - 1);
          document.querySelector(`[data-topic-drag-handle="${uIdx - 1}"]`)?.focus();
        } else if (e.key === 'ArrowDown' && uIdx < unitsLen - 1) {
          e.preventDefault();
          moveCourseStudioUnit(uIdx, uIdx + 1);
          document.querySelector(`[data-topic-drag-handle="${uIdx + 1}"]`)?.focus();
        }
      };
    });

    // Screen 3: Topic Detail Events
    const renameTopicBtn = document.getElementById('btn-cadmin-rename-topic');
    if (renameTopicBtn) {
      renameTopicBtn.onclick = () => {
        appState.courseStudioRenamingTopic = !appState.courseStudioRenamingTopic;
        render();
        if (appState.courseStudioRenamingTopic) {
          const inp = document.getElementById('cadmin-rename-topic-input');
          if (inp) {
            inp.focus();
            inp.select();
          }
        }
      };
    }

    const commitRenameTopic = async () => {
      const inp = document.getElementById('cadmin-rename-topic-input');
      const uIdx = appState.courseStudioTopicIdx;
      const unit = appState.courseStudioDraft?.units?.[uIdx];
      if (!unit || !inp) return;
      const nextTitle = inp.value.trim();
      if (!nextTitle) {
        showToast('Tên chủ đề không được để trống.', 'warning');
        inp.focus();
        return;
      }
      unit.title = nextTitle;
      appState.courseStudioRenamingTopic = false;
      render();
      await persistCourseStudioDraft({ publish: false, silent: true });
      showToast(`Đã đổi tên chủ đề thành "${nextTitle}".`, 'success');
    };

    const renameSaveBtn = document.getElementById('btn-cadmin-rename-topic-save');
    if (renameSaveBtn) renameSaveBtn.onclick = commitRenameTopic;

    const renameCancelBtn = document.getElementById('btn-cadmin-rename-topic-cancel');
    if (renameCancelBtn) {
      renameCancelBtn.onclick = () => {
        appState.courseStudioRenamingTopic = false;
        render();
      };
    }

    const renameInput = document.getElementById('cadmin-rename-topic-input');
    if (renameInput) {
      renameInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          commitRenameTopic();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          appState.courseStudioRenamingTopic = false;
          render();
        }
      };
    }

    document.querySelectorAll('[data-cadmin-item-filter]').forEach((pill) => {
      pill.onclick = () => {
        appState.courseStudioItemTypeFilter =
          pill.getAttribute('data-cadmin-item-filter') || 'all';
        render();
      };
    });

    const addNewTopicItem = () => {
      const draft = appState.courseStudioDraft;
      const uIdx = appState.courseStudioTopicIdx;
      const unit = draft?.units?.[uIdx];
      if (!unit) return;
      const activeFilter = appState.courseStudioItemTypeFilter;
      const type = ['lecture', 'document', 'exam', 'link'].includes(activeFilter)
        ? activeFilter
        : 'lecture';
      const defAttempts = draft.gradingPolicy?.defaultMaxAttempts ?? 2;
      const defaultTitles = {
        lecture: `Bài giảng ${unit.items.length + 1}`,
        document: `Tài liệu ${unit.items.length + 1}`,
        exam: `Đề thi ${unit.items.length + 1}`,
        link: `Liên kết ${unit.items.length + 1}`,
      };
      const newItem = normalizeCourseItem(
        {
          id: createCourseItemId('item'),
          type,
          title: defaultTitles[type] || `Mục ${unit.items.length + 1}`,
          duration: type === 'exam' ? '40 phút' : '15 phút',
          questionCount: type === 'exam' ? 40 : 0,
          maxAttempts: type === 'exam' ? defAttempts : 0,
          required: true,
          visible: true,
        },
        unit.items.length
      );
      unit.items.push(newItem);
      openCourseStudioItemEditor(uIdx, unit.items.length - 1, { isNew: true });
      const titleEl = document.getElementById('cadmin-item-title');
      if (titleEl) {
        titleEl.focus();
        titleEl.select();
      }
    };

    const addItemBtn = document.getElementById('btn-cadmin-add-item');
    if (addItemBtn) addItemBtn.onclick = addNewTopicItem;
    const emptyAddItemBtn = document.getElementById('btn-cadmin-empty-add-item');
    if (emptyAddItemBtn) emptyAddItemBtn.onclick = addNewTopicItem;

    document.querySelectorAll('[data-edit-topic-item]').forEach((el) => {
      el.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const origIdx = parseInt(el.getAttribute('data-edit-topic-item'), 10);
        if (Number.isNaN(origIdx)) return;
        openCourseStudioItemEditor(appState.courseStudioTopicIdx, origIdx, { isNew: false });
      };
    });

    document.querySelectorAll('[data-delete-topic-item]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const uIdx = appState.courseStudioTopicIdx;
        const origIdx = parseInt(btn.getAttribute('data-delete-topic-item'), 10);
        const unit = appState.courseStudioDraft?.units?.[uIdx];
        const item = unit?.items?.[origIdx];
        if (!unit || !item) return;
        openConfirmModal({
          title: 'Xóa mục học',
          message: `Bạn có chắc muốn xóa "${item.title}" khỏi ${unit.title}?`,
          confirmLabel: 'Xóa mục',
          cancelLabel: 'Hủy',
          danger: true,
          onConfirm: async () => {
            unit.items.splice(origIdx, 1);
            render();
            await persistCourseStudioDraft({ publish: false, silent: true });
            showToast(`Đã xóa "${item.title}".`, 'success');
          },
        });
      };
    });

    // Item drag & drop reorder (Screen 3)
    document.querySelectorAll('.cadmin-item-card[draggable="true"]').forEach((card) => {
      card.ondragstart = (e) => {
        const origIdx = parseInt(card.getAttribute('data-item-orig-idx'), 10);
        if (Number.isNaN(origIdx)) return;
        courseStudioDragItem = { uIdx: appState.courseStudioTopicIdx, iIdx: origIdx };
        courseStudioDragUnitIdx = null;
        card.classList.add('is-dragging');
        if (e.dataTransfer) {
          e.dataTransfer.effectAllowed = 'move';
          e.dataTransfer.setData('text/plain', `item:${origIdx}`);
        }
      };
      card.ondragover = (e) => {
        if (!courseStudioDragItem) return;
        e.preventDefault();
        card.classList.add('is-drag-over');
      };
      card.ondragleave = () => {
        card.classList.remove('is-drag-over');
      };
      card.ondrop = (e) => {
        if (!courseStudioDragItem) return;
        e.preventDefault();
        card.classList.remove('is-drag-over');
        const toI = parseInt(card.getAttribute('data-item-orig-idx'), 10);
        const src = courseStudioDragItem;
        courseStudioDragItem = null;
        if (src && !Number.isNaN(toI) && src.iIdx !== toI) {
          moveCourseStudioItem(src.uIdx, src.iIdx, appState.courseStudioTopicIdx, toI);
        }
      };
      card.ondragend = () => {
        courseStudioDragItem = null;
        document.querySelectorAll('.cadmin-item-card').forEach((el) => {
          el.classList.remove('is-dragging', 'is-drag-over');
        });
      };
    });

    const parseItemMoveAttr = (raw) => {
      const parts = String(raw || '').split(':');
      return {
        uIdx: parseInt(parts[0], 10),
        fromI: parseInt(parts[1], 10),
        toI: parseInt(parts[2], 10),
      };
    };

    document.querySelectorAll('[data-move-item-up]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const { uIdx, fromI, toI } = parseItemMoveAttr(btn.getAttribute('data-move-item-up'));
        if (Number.isNaN(uIdx) || Number.isNaN(fromI) || Number.isNaN(toI) || toI < 0) return;
        moveCourseStudioItem(uIdx, fromI, uIdx, toI);
      };
    });

    document.querySelectorAll('[data-move-item-down]').forEach((btn) => {
      btn.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
        const { uIdx, fromI, toI } = parseItemMoveAttr(btn.getAttribute('data-move-item-down'));
        if (Number.isNaN(uIdx) || Number.isNaN(fromI) || Number.isNaN(toI) || toI < 0) return;
        moveCourseStudioItem(uIdx, fromI, uIdx, toI);
      };
    });

    document.querySelectorAll('[data-item-drag-handle]').forEach((handle) => {
      handle.onclick = (e) => {
        if (e && e.stopPropagation) e.stopPropagation();
      };
      handle.onkeydown = (e) => {
        const parts = String(handle.getAttribute('data-item-drag-handle') || '').split(':');
        const uIdx = parseInt(parts[0], 10);
        const iIdx = parseInt(parts[1], 10);
        const unitItems = appState.courseStudioDraft?.units?.[uIdx]?.items || [];
        if (Number.isNaN(uIdx) || Number.isNaN(iIdx) || !unitItems.length) return;
        const activeFilter = ['all', 'lecture', 'document', 'exam', 'link'].includes(
          appState.courseStudioItemTypeFilter
        )
          ? appState.courseStudioItemTypeFilter
          : 'all';
        const visibleIndices = unitItems
          .map((it, idx) => ({ it, idx }))
          .filter(({ it }) => activeFilter === 'all' || it.type === activeFilter)
          .map(({ idx }) => idx);
        const visPos = visibleIndices.indexOf(iIdx);
        if (visPos < 0) return;
        if (e.key === 'ArrowUp' && visPos > 0) {
          e.preventDefault();
          const targetIdx = visibleIndices[visPos - 1];
          moveCourseStudioItem(uIdx, iIdx, uIdx, targetIdx);
          document.querySelector(`[data-item-drag-handle="${uIdx}:${targetIdx}"]`)?.focus();
        } else if (e.key === 'ArrowDown' && visPos < visibleIndices.length - 1) {
          e.preventDefault();
          const targetIdx = visibleIndices[visPos + 1];
          moveCourseStudioItem(uIdx, iIdx, uIdx, targetIdx);
          document.querySelector(`[data-item-drag-handle="${uIdx}:${targetIdx}"]`)?.focus();
        }
      };
    });

    // Screen 4: 4-Step Accordion Item Editor Events
    document.querySelectorAll('[data-cadmin-step]').forEach((headBtn) => {
      headBtn.onclick = () => {
        syncCourseStudioDomInputs();
        const step = parseInt(headBtn.getAttribute('data-cadmin-step'), 10);
        if (Number.isNaN(step)) return;
        appState.courseStudioEditorStep = appState.courseStudioEditorStep === step ? 0 : step;
        render();
      };
    });

    document.querySelectorAll('[data-cadmin-item-type]').forEach((segBtn) => {
      segBtn.onclick = () => {
        if (!appState.courseStudioItemDraft) return;
        syncCourseStudioDomInputs();
        const nextType = segBtn.getAttribute('data-cadmin-item-type') || 'lecture';
        const prevType = appState.courseStudioItemDraft.type;
        appState.courseStudioItemDraft.type = nextType;
        if (nextType === 'exam') {
          if (!appState.courseStudioItemDraft.maxAttempts) {
            appState.courseStudioItemDraft.maxAttempts =
              appState.courseStudioDraft?.gradingPolicy?.defaultMaxAttempts ?? 2;
          }
          if (prevType !== 'exam' && appState.courseStudioItemDraft.duration === '15 phút') {
            appState.courseStudioItemDraft.duration = '40 phút';
          }
        } else if (prevType === 'exam' && appState.courseStudioItemDraft.duration === '40 phút') {
          appState.courseStudioItemDraft.duration = '15 phút';
        }
        render();
      };
    });

    const bindCadminLiveField = (elId, key, isInt = false) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.oninput = () => {
        if (!appState.courseStudioItemDraft) return;
        if (isInt) {
          const parsed = parseInt(el.value, 10);
          appState.courseStudioItemDraft[key] = Number.isFinite(parsed) && parsed >= 0 ? parsed : 0;
        } else {
          appState.courseStudioItemDraft[key] = el.value;
          if (key === 'rawContent') {
            appState.courseStudioItemDraft.content = formatLessonContentHtml(el.value);
          }
        }
        updateCourseItemEditorLivePreview();
      };
    };
    bindCadminLiveField('cadmin-item-title', 'title');
    bindCadminLiveField('cadmin-item-questions', 'questionCount', true);
    bindCadminLiveField('cadmin-item-duration', 'duration');
    bindCadminLiveField('cadmin-item-due', 'dueDate');
    bindCadminLiveField('cadmin-item-attempts', 'maxAttempts', true);
    bindCadminLiveField('cadmin-item-url', 'url');
    bindCadminLiveField('cadmin-item-content', 'rawContent');

    const cadminExamSelect = document.getElementById('cadmin-item-exam-select');
    if (cadminExamSelect) {
      cadminExamSelect.onchange = () => {
        if (!appState.courseStudioItemDraft) return;
        syncCourseStudioDomInputs();
        const examId = cadminExamSelect.value;
        appState.courseStudioItemDraft.examId = examId;
        const foundExam = (appState.data?.exams || []).find((ex) => ex.id === examId);
        if (foundExam) {
          appState.courseStudioItemDraft.questionCount = (foundExam.questions || []).length;
          appState.courseStudioItemDraft.duration = `${foundExam.durationMinutes || 40} phút`;
          if (
            !appState.courseStudioItemDraft.title.trim() ||
            /^(Đề thi|Bài giảng|Tài liệu|Liên kết) \d+$/i.test(
              appState.courseStudioItemDraft.title.trim()
            )
          ) {
            appState.courseStudioItemDraft.title = foundExam.title;
          }
        }
        render();
      };
    }

    const cadminItemUploadBtn = document.getElementById('btn-cadmin-item-upload');
    const cadminItemFileInput = document.getElementById('cadmin-item-file-input');
    if (cadminItemUploadBtn && cadminItemFileInput) {
      cadminItemUploadBtn.onclick = () => cadminItemFileInput.click();
      cadminItemFileInput.onchange = async () => {
        const file = cadminItemFileInput.files?.[0];
        if (!file || !appState.courseStudioItemDraft) return;
        const ext = getFileExtLower(file.name);
        const isHtmlPkg = ext === '.html' || ext === '.htm' || ext === '.zip';
        const maxBytes = 15 * 1024 * 1024;
        if (!isHtmlPkg && file.size > maxBytes) {
          showToast(`File "${file.name}" vượt quá giới hạn 15 MB.`, 'warning');
          cadminItemFileInput.value = '';
          return;
        }
        syncCourseStudioDomInputs();
        isUploadingCourseAttachment = true;
        render();
        try {
          if (isHtmlPkg) {
            const uploadedApp = await uploadHtmlFileOrZipAsApp(file);
            appState.courseStudioItemDraft.attachment = {
              type: 'html-app',
              name: file.name,
              url: uploadedApp.url,
              appKey: uploadedApp.appKey,
              entryFile: uploadedApp.entryFile,
              bundleFileCount: uploadedApp.bundleFileCount,
              isHtmlApp: true,
              fileType: ext === '.zip' ? 'HTML_ZIP' : 'HTML',
              fileSize: formatAppBundleSize(uploadedApp.totalBytes || file.size),
            };
            appState.courseStudioItemDraft.url = uploadedApp.url;
            showToast(`Đã tải lên ứng dụng HTML "${file.name}".`, 'success');
          } else {
            const uploaded = await uploadFileToServer(file);
            appState.courseStudioItemDraft.attachment = {
              type: 'file',
              name: uploaded.filename || file.name,
              url: uploaded.url,
              fileType: ext.replace('.', '').toUpperCase() || 'FILE',
              fileSize: formatAppBundleSize(file.size),
            };
            appState.courseStudioItemDraft.url = uploaded.url;
            showToast(`Đã tải lên tệp "${file.name}".`, 'success');
          }
        } catch (err) {
          showToast(err?.message || 'Không thể tải tệp lên.', 'error');
        } finally {
          isUploadingCourseAttachment = false;
          render();
        }
      };
    }

    const cadminRemoveAttBtn = document.getElementById('btn-cadmin-item-remove-att');
    if (cadminRemoveAttBtn) {
      cadminRemoveAttBtn.onclick = () => {
        if (!appState.courseStudioItemDraft) return;
        syncCourseStudioDomInputs();
        const prevUrl = appState.courseStudioItemDraft.attachment?.url || '';
        appState.courseStudioItemDraft.attachment = null;
        if (appState.courseStudioItemDraft.url === prevUrl) {
          appState.courseStudioItemDraft.url = '';
        }
        render();
      };
    }

    const cadminVisibleSwitch = document.getElementById('cadmin-item-visible');
    if (cadminVisibleSwitch) {
      cadminVisibleSwitch.onclick = () => {
        if (!appState.courseStudioItemDraft) return;
        const nextVal = !(appState.courseStudioItemDraft.visible !== false);
        appState.courseStudioItemDraft.visible = nextVal;
        cadminVisibleSwitch.setAttribute('aria-checked', String(nextVal));
        cadminVisibleSwitch.classList.toggle('is-on', nextVal);
        updateCourseItemEditorLivePreview();
      };
    }

    const cadminRequiredSwitch = document.getElementById('cadmin-item-required');
    if (cadminRequiredSwitch) {
      cadminRequiredSwitch.onclick = () => {
        if (!appState.courseStudioItemDraft) return;
        const nextVal = !(appState.courseStudioItemDraft.required !== false);
        appState.courseStudioItemDraft.required = nextVal;
        cadminRequiredSwitch.setAttribute('aria-checked', String(nextVal));
        cadminRequiredSwitch.classList.toggle('is-on', nextVal);
        updateCourseItemEditorLivePreview();
      };
    }

    const handleItemEditorCancel = () => {
      cancelPendingItemEdit();
      appState.courseStudioView = 'topic_detail';
      persistSession();
      render();
    };
    const cadminItemCancelBtn = document.getElementById('btn-cadmin-item-cancel');
    if (cadminItemCancelBtn) cadminItemCancelBtn.onclick = handleItemEditorCancel;
    const cadminEditorBackBtn = document.getElementById('btn-cadmin-editor-back');
    if (cadminEditorBackBtn) cadminEditorBackBtn.onclick = handleItemEditorCancel;

    const cadminItemSaveBtn = document.getElementById('btn-cadmin-item-save');
    if (cadminItemSaveBtn) {
      cadminItemSaveBtn.onclick = async () => {
        syncCourseStudioDomInputs();
        if (appState.courseStudioItemDraft && !String(appState.courseStudioItemDraft.title || '').trim()) {
          showToast('Vui lòng nhập Tên mục trước khi lưu.', 'warning');
          appState.courseStudioEditorStep = 1;
          render();
          document.getElementById('cadmin-item-title')?.focus();
          return;
        }
        appState.courseStudioIsNewItem = false;
        commitActiveCourseStudioItemDraft();
        await persistCourseStudioDraft({ publish: false, nextView: 'topic_detail' });
      };
    }

    // Screen 5: Students & Progress Events
    const progressClassSelect = document.getElementById('cadmin-progress-class-select');
    if (progressClassSelect) {
      progressClassSelect.onchange = () => {
        appState.courseStudioProgressClassFilter = progressClassSelect.value || 'ALL';
        render();
      };
    }

    const filterRemindBtn = document.getElementById('btn-cadmin-filter-remind');
    if (filterRemindBtn) {
      filterRemindBtn.onclick = () => {
        appState.courseStudioProgressNeedsRemindOnly =
          !appState.courseStudioProgressNeedsRemindOnly;
        render();
      };
    }

    const exportProgressBtn = document.getElementById('btn-cadmin-export-progress');
    if (exportProgressBtn) {
      exportProgressBtn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        const pData = computeCourseStudentProgressRows(appState.courseStudioDraft);
        exportCourseProgressCsv(appState.courseStudioDraft, pData.visibleRows);
      };
    }

    const bulkRemindBtn = document.getElementById('btn-cadmin-bulk-remind');
    if (bulkRemindBtn) {
      bulkRemindBtn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        const pData = computeCourseStudentProgressRows(appState.courseStudioDraft);
        openCourseRemindModal(appState.courseStudioDraft, pData.needsRemindRows);
      };
    }

    document.querySelectorAll('[data-remind-student]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        const code = String(btn.getAttribute('data-remind-student') || '').trim().toUpperCase();
        const pData = computeCourseStudentProgressRows(appState.courseStudioDraft);
        const match = pData.allRows.find((r) => r.codeUpper === code);
        if (match) {
          openCourseRemindModal(appState.courseStudioDraft, [match]);
        }
      };
    });

    // Sub-View: Info Events
    const bindCadminDraftText = (elId, key) => {
      const el = document.getElementById(elId);
      if (!el) return;
      el.oninput = () => {
        if (appState.courseStudioDraft) {
          appState.courseStudioDraft[key] = el.value;
        }
      };
    };
    bindCadminDraftText('cadmin-info-title', 'title');
    bindCadminDraftText('cadmin-info-desc', 'subtitle');
    bindCadminDraftText('cadmin-info-instructor', 'instructorName');
    bindCadminDraftText('cadmin-week-label', 'weekLabel');
    bindCadminDraftText('cadmin-weekly-schedule', 'weeklySchedule');
    bindCadminDraftText('cadmin-meet-url', 'meetUrl');

    document.querySelectorAll('[data-cadmin-class-chip]').forEach((chip) => {
      chip.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        const clsVal = chip.getAttribute('data-cadmin-class-chip');
        if (clsVal === 'ALL') {
          appState.courseStudioDraft.targetClass = 'Tất cả lớp';
        } else {
          const cur = parseCourseTargetClasses(appState.courseStudioDraft.targetClass);
          const existIdx = cur.findIndex((c) => c.toUpperCase() === clsVal.toUpperCase());
          if (existIdx >= 0) cur.splice(existIdx, 1);
          else cur.push(clsVal);
          appState.courseStudioDraft.targetClass = cur.length > 0 ? cur.join(', ') : 'Tất cả lớp';
        }
        render();
      };
    });

    const cadminAddClassBtn = document.getElementById('btn-cadmin-add-custom-class');
    const cadminCustomClassInput = document.getElementById('cadmin-custom-class-input');
    const applyCadminCustomClass = () => {
      if (!appState.courseStudioDraft || !cadminCustomClassInput) return;
      const clsName = cadminCustomClassInput.value.trim().toUpperCase().replace(/^LỚP\s+/i, '');
      if (!clsName) return;
      syncCourseStudioDomInputs();
      const cur = parseCourseTargetClasses(appState.courseStudioDraft.targetClass);
      if (!cur.some((c) => c.toUpperCase() === clsName)) {
        cur.push(clsName);
      }
      appState.courseStudioDraft.targetClass = cur.join(', ');
      render();
    };
    if (cadminAddClassBtn) cadminAddClassBtn.onclick = applyCadminCustomClass;
    if (cadminCustomClassInput) {
      cadminCustomClassInput.onkeydown = (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          applyCadminCustomClass();
        }
      };
    }

    const coverUploadBtn = document.getElementById('btn-cadmin-upload-cover');
    const coverFileInput = document.getElementById('cadmin-cover-file-input');
    if (coverUploadBtn && coverFileInput) {
      coverUploadBtn.onclick = () => coverFileInput.click();
      coverFileInput.onchange = async () => {
        const file = coverFileInput.files?.[0];
        if (!file || !appState.courseStudioDraft) return;
        if (file.size > 10 * 1024 * 1024) {
          showToast('Ảnh bìa vượt quá giới hạn 10 MB.', 'warning');
          coverFileInput.value = '';
          return;
        }
        syncCourseStudioDomInputs();
        isUploadingCourseCover = true;
        render();
        try {
          const uploaded = await uploadFileToServer(file);
          appState.courseStudioDraft.coverImage = uploaded.url;
          showToast('Đã tải ảnh bìa khóa học!', 'success');
        } catch (err) {
          showToast(err?.message || 'Không thể tải ảnh bìa lên.', 'error');
        } finally {
          isUploadingCourseCover = false;
          render();
        }
      };
    }

    const removeCoverBtn = document.getElementById('btn-cadmin-remove-cover');
    if (removeCoverBtn) {
      removeCoverBtn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.coverImage = '';
        render();
      };
    }

    document.querySelectorAll('[data-cadmin-gradient]').forEach((sw) => {
      sw.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.gradient =
          sw.getAttribute('data-cadmin-gradient') || 'from-rose-600 to-red-700';
        render();
      };
    });

    const saveInfoBtn = document.getElementById('btn-cadmin-save-info');
    if (saveInfoBtn) {
      saveInfoBtn.onclick = async () => {
        await persistCourseStudioDraft({ publish: false, nextView: 'hub' });
      };
    }

    // Sub-View: Schedule Events
    document.querySelectorAll('[data-sch-field]').forEach((el) => {
      const handler = () => {
        if (!appState.courseStudioDraft) return;
        const parts = String(el.getAttribute('data-sch-field') || '').split(':');
        const sIdx = parseInt(parts[0], 10);
        const field = parts[1];
        const row = appState.courseStudioDraft.schedule?.[sIdx];
        if (row && field) row[field] = el.value;
      };
      el.oninput = handler;
      el.onchange = handler;
    });

    document.querySelectorAll('[data-remove-schedule]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        const sIdx = parseInt(btn.getAttribute('data-remove-schedule'), 10);
        if (Number.isNaN(sIdx)) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.schedule.splice(sIdx, 1);
        render();
      };
    });

    const cadminAddScheduleBtn = document.getElementById('btn-cadmin-add-schedule');
    if (cadminAddScheduleBtn) {
      cadminAddScheduleBtn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.schedule = Array.isArray(appState.courseStudioDraft.schedule)
          ? appState.courseStudioDraft.schedule
          : [];
        appState.courseStudioDraft.schedule.push({
          id: createCourseItemId('sch'),
          time: '19:00',
          dayLabel: 'HÔM NAY',
          dayNumber: '21',
          title: 'Buổi học mới',
          subtitle: 'Google Meet · 90 phút',
          status: 'soon',
        });
        render();
      };
    }

    const cadminSaveScheduleBtn = document.getElementById('btn-cadmin-save-schedule');
    if (cadminSaveScheduleBtn) {
      cadminSaveScheduleBtn.onclick = async () => {
        await persistCourseStudioDraft({ publish: false, nextView: 'hub' });
      };
    }

    // Sub-View: Grading Events
    const saveGradingBtn = document.getElementById('btn-cadmin-save-grading');
    if (saveGradingBtn) {
      saveGradingBtn.onclick = async () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.gradingPolicy = appState.courseStudioDraft.gradingPolicy || {};
        appState.courseStudioDraft.gradingPolicy.configured = true;
        await persistCourseStudioDraft({ publish: false, nextView: 'hub' });
      };
    }

    // Sub-View: Publish Events
    document.querySelectorAll('[data-cadmin-pub-status]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.status =
          btn.getAttribute('data-cadmin-pub-status') === 'published' ? 'published' : 'draft';
        render();
      };
    });

    document.querySelectorAll('[data-cadmin-pub-mode]').forEach((btn) => {
      btn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.publishSettings =
          appState.courseStudioDraft.publishSettings || {};
        appState.courseStudioDraft.publishSettings.mode =
          btn.getAttribute('data-cadmin-pub-mode') === 'scheduled' ? 'scheduled' : 'immediate';
        render();
      };
    });

    const pubAllowPreviewBtn = document.getElementById('cadmin-publish-allow-preview');
    if (pubAllowPreviewBtn) {
      pubAllowPreviewBtn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.publishSettings =
          appState.courseStudioDraft.publishSettings || {};
        const nextVal = !appState.courseStudioDraft.publishSettings.allowPreviewBeforeOpen;
        appState.courseStudioDraft.publishSettings.allowPreviewBeforeOpen = nextVal;
        pubAllowPreviewBtn.setAttribute('aria-checked', String(nextVal));
        pubAllowPreviewBtn.classList.toggle('is-on', nextVal);
      };
    }

    const pubShowCatalogBtn = document.getElementById('cadmin-publish-show-catalog');
    if (pubShowCatalogBtn) {
      pubShowCatalogBtn.onclick = () => {
        if (!appState.courseStudioDraft) return;
        syncCourseStudioDomInputs();
        appState.courseStudioDraft.publishSettings =
          appState.courseStudioDraft.publishSettings || {};
        const nextVal = !(appState.courseStudioDraft.publishSettings.showInCatalog !== false);
        appState.courseStudioDraft.publishSettings.showInCatalog = nextVal;
        pubShowCatalogBtn.setAttribute('aria-checked', String(nextVal));
        pubShowCatalogBtn.classList.toggle('is-on', nextVal);
      };
    }

    const savePublishBtn = document.getElementById('btn-cadmin-save-publish');
    if (savePublishBtn) {
      savePublishBtn.onclick = async () => {
        await persistCourseStudioDraft({ publish: false, nextView: 'hub' });
      };
    }

    // --- Student Course Journey (.cjourney-*) Events ---
    const getActiveJourneyCourse = () => {
      if (isInlineCoursePreviewMode() && appState.courseStudioDraft) {
        return normalizeCourseStructure(appState.courseStudioDraft);
      }
      const found = (appState.data?.courses || []).find(
        (c) => c.id === appState.courseJourneyCourseId
      );
      return found ? normalizeCourseStructure(found) : null;
    };

    const journeyBackBtn = document.getElementById('btn-journey-back');
    if (journeyBackBtn) {
      journeyBackBtn.onclick = () => {
        if (isInlineCoursePreviewMode()) {
          appState.courseStudioView = appState.courseStudioReturnView || 'hub';
          persistSession();
          render();
          return;
        }
        appState.courseJourneyCourseId = null;
        persistSession();
        render();
      };
    }

    const journeyBookmarkBtn = document.getElementById('btn-journey-bookmark');
    if (journeyBookmarkBtn) {
      journeyBookmarkBtn.onclick = async () => {
        if (isInlineCoursePreviewMode()) {
          showToast('Đang ở chế độ xem trước — không thay đổi mục yêu thích.', 'info');
          return;
        }
        const course = getActiveJourneyCourse();
        if (!course) return;
        const cp = getCourseProgressForUser(course.id);
        await updateCourseProgress(course.id, { bookmarked: !cp.bookmarked });
        showToast(
          !cp.bookmarked ? 'Đã lưu khóa học vào mục yêu thích!' : 'Đã bỏ lưu khóa học.',
          'info'
        );
      };
    }

    document.querySelectorAll('[data-journey-tab]').forEach((tabBtn) => {
      tabBtn.onclick = () => {
        appState.courseJourneyTab = tabBtn.getAttribute('data-journey-tab') || 'journey';
        persistSession();
        render();
      };
    });

    const journeyResumeBtn = document.getElementById('btn-journey-resume');
    if (journeyResumeBtn) {
      journeyResumeBtn.onclick = () => {
        const course = getActiveJourneyCourse();
        if (!course) return;
        const parts = String(journeyResumeBtn.getAttribute('data-resume-item') || '').split(':');
        const uIdx = parseInt(parts[0], 10);
        const iIdx = parseInt(parts[1], 10);
        if (!Number.isNaN(uIdx) && !Number.isNaN(iIdx)) {
          openJourneyItemModal(course, uIdx, iIdx);
        }
      };
    }

    document.querySelectorAll('[data-toggle-journey-station]').forEach((btn) => {
      btn.onclick = () => {
        const course = getActiveJourneyCourse();
        if (!course) return;
        const uIdx = parseInt(btn.getAttribute('data-toggle-journey-station'), 10);
        const unit = course.units[uIdx];
        if (!unit) return;
        const map = appState.courseJourneyExpandedUnits[course.id] || {};
        const visibleUnits = course.units
          .map((u, idx) => ({ u, idx }))
          .filter(({ u }) => u && u.visible !== false);
        const firstPopEntry = visibleUnits.find(({ u }) =>
          (u.items || []).some((it) => it.visible !== false)
        );
        const firstPopIdx = firstPopEntry ? firstPopEntry.idx : visibleUnits[0]?.idx ?? -1;
        const curExpanded = Object.prototype.hasOwnProperty.call(map, unit.id)
          ? Boolean(map[unit.id])
          : uIdx === firstPopIdx;
        appState.courseJourneyExpandedUnits[course.id] = {
          ...map,
          [unit.id]: !curExpanded,
        };
        render();
      };
    });

    document.querySelectorAll('[data-open-journey-item]').forEach((btn) => {
      btn.onclick = () => {
        const course = getActiveJourneyCourse();
        if (!course) return;
        const parts = String(btn.getAttribute('data-open-journey-item') || '').split(':');
        const uIdx = parseInt(parts[0], 10);
        const iIdx = parseInt(parts[1], 10);
        if (!Number.isNaN(uIdx) && !Number.isNaN(iIdx)) {
          openJourneyItemModal(course, uIdx, iIdx);
        }
      };
    });

    document.querySelectorAll('[data-journey-day]').forEach((btn) => {
      btn.onclick = () => {
        const dayNum = btn.getAttribute('data-journey-day');
        appState.courseJourneySelectedDay =
          appState.courseJourneySelectedDay === dayNum ? null : dayNum;
        render();
      };
    });

    const joinMeetBtn = document.getElementById('btn-journey-join-meet');
    if (joinMeetBtn) {
      joinMeetBtn.onclick = () => {
        const course = getActiveJourneyCourse();
        const url = String(course?.meetUrl || '').trim();
        if (url && /^https?:\/\//i.test(url)) {
          global.open(url, '_blank', 'noopener,noreferrer');
        } else {
          showToast('Cô Mai chưa gắn link phòng học trực tuyến cho khóa này.', 'info');
        }
      };
    }

    // Teacher Gradebook Filters & Search (update #gradebook-results in place)
    const updateGradebookResultsOnly = () => {
      const container = document.getElementById('gradebook-results');
      if (container) {
        container.innerHTML = renderGradeResultsHtml(getGradebookView());
        bindGradebookResultEvents();
      }
    };
    const gradeExamSelect = document.getElementById('grade-exam-select');
    if (gradeExamSelect) {
      gradeExamSelect.onchange = (e) => {
        appState.teacherGradeExamFilter = e.target.value || 'all';
        appState.teacherGradeLimit = GRADE_PAGE_SIZE;
        updateGradebookResultsOnly();
      };
    }
    const gradeClassSelect = document.getElementById('grade-class-select');
    if (gradeClassSelect) {
      gradeClassSelect.onchange = (e) => {
        appState.teacherGradeClassFilter = e.target.value || 'all';
        appState.teacherGradeLimit = GRADE_PAGE_SIZE;
        updateGradebookResultsOnly();
      };
    }
    const gradeSearchInput = document.getElementById('grade-search-input');
    if (gradeSearchInput) {
      gradeSearchInput.oninput = (e) => {
        appState.teacherGradeSearch = e.target.value;
        appState.teacherGradeLimit = GRADE_PAGE_SIZE;
        updateGradebookResultsOnly();
      };
    }
    bindGradebookResultEvents();
  }

  // --- Anti-Translate & DOM Integrity Guard ---
  let pageGuardInstalled = false;
  let internalDomSync = false;

  function installPageIntegrityAndTranslateGuard() {
    if (pageGuardInstalled) return;
    pageGuardInstalled = true;

    const TRANSLATE_ATTRS = [
      '_msttexthash',
      '_msthash',
      '_istranslated',
      'data-immersive-translate-walked',
      'data-immersive-translate-translation-element-mark',
      'contenteditable',
    ];
    const FOREIGN_TRANSLATOR_SELECTORS = [
      '#goog-gt-tt',
      '.goog-te-banner-frame',
      '.goog-te-balloon-frame',
      '.goog-te-menu-frame',
      '.goog-te-spinner-pos',
      '.VIpgJd-ZVi9od-ORHb-OEVmcd',
      '.VIpgJd-ZVi9od-aZ2wEe-wOHMyf',
      'immersive-translate-shadow',
      'immersive-translate-toast',
      '[class*="immersive-translate-"]',
    ].join(', ');

    const isGsiNode = (el) => {
      if (!el || el.nodeType !== 1) return false;
      const id = String(el.id || '');
      if (id.startsWith('credential_picker') || el.hasAttribute('data-gsi')) return true;
      if (el.tagName === 'IFRAME') {
        const src = String(el.getAttribute('src') || '');
        if (src.includes('accounts.google.com')) return true;
      }
      return Boolean(el.closest && el.closest('#credential_picker_container, .g_id_signin, [data-gsi]'));
    };

    const lockRootAntiTranslate = () => {
      internalDomSync = true;
      try {
        const docEl = document.documentElement;
        const bodyEl = document.body;
        const appRoot = document.getElementById('app');

        [docEl, bodyEl, appRoot].forEach((el) => {
          if (!el) return;
          if (el.getAttribute('translate') !== 'no') {
            el.setAttribute('translate', 'no');
          }
          if (!el.classList.contains('notranslate')) {
            el.classList.add('notranslate');
          }
          el.classList.remove('translated-ltr', 'translated-rtl');
        });

        if (document.designMode && document.designMode.toLowerCase() !== 'off') {
          document.designMode = 'off';
        }
      } finally {
        internalDomSync = false;
      }
    };

    lockRootAntiTranslate();

    let restoreTimer = null;
    let lastWarnAt = 0;

    const scheduleRestoreFromTamper = (shouldRerender) => {
      lockRootAntiTranslate();
      if (!shouldRerender || restoreTimer) return;
      restoreTimer = setTimeout(() => {
        restoreTimer = null;
        internalDomSync = true;
        try {
          document.querySelectorAll(FOREIGN_TRANSLATOR_SELECTORS).forEach((n) => {
            if (!isGsiNode(n)) n.remove();
          });
          document.querySelectorAll('[' + TRANSLATE_ATTRS.join('], [') + ']').forEach((el) => {
            if (!isGsiNode(el)) {
              TRANSLATE_ATTRS.forEach((attr) => el.removeAttribute(attr));
            }
          });
          render();
          lockRootAntiTranslate();
        } finally {
          internalDomSync = false;
        }
      }, 60);
    };

    if (typeof MutationObserver !== 'undefined') {
      const observer = new MutationObserver((mutations) => {
        if (internalDomSync) return;
        let dirtyTranslate = false;
        let dirtyRoot = false;

        for (let i = 0; i < mutations.length; i += 1) {
          const m = mutations[i];
          const target = m.target;
          if (target && target.nodeType === 1 && isGsiNode(target)) continue;

          if (m.type === 'attributes') {
            const attrName = m.attributeName || '';
            if (target === document.documentElement || target === document.body || target?.id === 'app') {
              if (
                target.getAttribute('translate') !== 'no' ||
                !target.classList.contains('notranslate') ||
                target.classList.contains('translated-ltr') ||
                target.classList.contains('translated-rtl')
              ) {
                dirtyRoot = true;
                dirtyTranslate = true;
                break;
              }
            }
            if (TRANSLATE_ATTRS.includes(attrName) && target?.hasAttribute?.(attrName)) {
              dirtyTranslate = true;
              break;
            }
          } else if (m.type === 'childList') {
            for (let j = 0; j < m.addedNodes.length; j += 1) {
              const node = m.addedNodes[j];
              if (!node || node.nodeType !== 1 || isGsiNode(node)) continue;
              const tag = node.tagName || '';
              if (
                tag === 'FONT' ||
                tag.startsWith('IMMERSIVE-TRANSLATE') ||
                (node.matches && node.matches(FOREIGN_TRANSLATOR_SELECTORS)) ||
                (node.querySelector && node.querySelector('font, [' + TRANSLATE_ATTRS.join('], [') + ']'))
              ) {
                dirtyTranslate = true;
                break;
              }
            }
            if (dirtyTranslate) break;
          }
        }

        if (dirtyTranslate || dirtyRoot) {
          scheduleRestoreFromTamper(dirtyTranslate);
        }
      });

      observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'translate', 'lang', ...TRANSLATE_ATTRS],
      });
    }

    const isEditableField = (el) => {
      if (!el || el.nodeType !== 1) return false;
      const tag = el.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    document.addEventListener(
      'contextmenu',
      (e) => {
        if (!isEditableField(e.target)) {
          e.preventDefault();
        }
      },
      true
    );

    ['copy', 'cut', 'dragstart'].forEach((evtName) => {
      document.addEventListener(
        evtName,
        (e) => {
          if (
            evtName === 'dragstart' &&
            e.target &&
            e.target.closest &&
            e.target.closest('.cstudio-item-row[draggable="true"], .cstudio-unit-card[draggable="true"], .cadmin-topic-card[draggable="true"], .cadmin-item-card[draggable="true"]')
          ) {
            return;
          }
          if (!isEditableField(e.target)) {
            e.preventDefault();
          }
        },
        true
      );
    });

    document.addEventListener(
      'keydown',
      (e) => {
        const key = String(e.key || '').toUpperCase();
        const ctrlOrMeta = e.ctrlKey || e.metaKey;
        const isDevToolsKey =
          e.key === 'F12' ||
          (ctrlOrMeta && e.shiftKey && ['I', 'J', 'C', 'K'].includes(key)) ||
          (ctrlOrMeta && e.altKey && ['I', 'J', 'C', 'U'].includes(key)) ||
          (ctrlOrMeta && ['U', 'S'].includes(key));
        if (isDevToolsKey) {
          e.preventDefault();
          e.stopPropagation();
        }
      },
      true
    );
  }

  // --- Bootstrap ---
  async function bootApp() {
    installPageIntegrityAndTranslateGuard();
    if (isStorageConsentDeclined()) {
      inMemoryConsentDeclined = true;
      inMemoryUserSettings = { ...DEFAULT_USER_SETTINGS };
      inMemoryThemePrefs = { activeFallback: 'cobalt', byUser: {}, userChosen: false };
      try {
        sessionStorage.setItem('ms_mai_cookie_consent', 'declined');
      } catch (_) {}
      clearPersistentPreferenceStorage();
    }
    applyUserSettingsToDom();
    applyDomTheme(resolvePreferredTheme());

    const hash = String(global.location.hash || '');
    const search = String(global.location.search || '');
    const initialDeepExamId = String(new URLSearchParams(search).get('exam') || '').trim();
    if (initialDeepExamId) {
      appState.pendingExamDeepLink = initialDeepExamId;
    }

    if (hash.includes('access_token=')) {
      const hashParams = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = hashParams.get('access_token');
      if (accessToken) {
        try {
          global.history.replaceState(null, '', global.location.pathname || '/lop-hoc/');
        } catch (_) {}
        appState.screen = 'login';
        render();
        await authenticateWithOAuthToken({ provider: 'google', accessToken });
        return;
      }
    }

    if (search.includes('error=') || hash.includes('error=')) {
      try {
        global.history.replaceState(null, '', global.location.pathname || '/lop-hoc/');
      } catch (_) {}
      appState.screen = 'login';
      appState.loginError = 'Đăng nhập Google đã bị hủy hoặc chưa được cấp quyền.';
      render();
      return;
    }

    let saved = null;
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      if (raw) saved = JSON.parse(raw);
    } catch (_) {
      saved = null;
    }

    if (saved && saved.sessionToken && saved.currentUser) {
      appState.sessionToken = saved.sessionToken;
      appState.currentUser = saved.currentUser;
      appState.studentTab = saved.studentTab || 'home';
      appState.teacherTab = saved.teacherTab || 'students';
      appState.previewingAsStudent = false;
      appState.previewStudentCode = '';
      appState.courseJourneyPreviewMode = false;

      const loaded = await loadState();
      if (loaded) {
        syncAndApplyUserTheme();
        if (appState.pendingExamDeepLink) {
          const handledDeepLink = tryHandlePendingExamDeepLink();
          if (handledDeepLink) return;
        }
        if (
          saved.screen === 'exam' &&
          saved.activeExam &&
          saved.activeExam.examId &&
          (appState.data?.exams || []).some((ex) => ex.id === saved.activeExam.examId)
        ) {
          const restoredExam = (appState.data?.exams || []).find((ex) => ex.id === saved.activeExam.examId);
          const restoredUnlimited = Boolean(saved.activeExam.unlimitedTime);
          appState.activeExam = {
            examId: saved.activeExam.examId,
            answers: saved.activeExam.answers || {},
            flagged: saved.activeExam.flagged || {},
            currentQ: saved.activeExam.currentQ || 0,
            remainingSec: restoredUnlimited
              ? null
              : Number.isFinite(saved.activeExam.remainingSec)
              ? saved.activeExam.remainingSec
              : 900,
            unlimitedTime: restoredUnlimited,
            questionOrder: Array.isArray(saved.activeExam.questionOrder)
              ? saved.activeExam.questionOrder
              : null,
            optionOrders:
              saved.activeExam.optionOrders && typeof saved.activeExam.optionOrders === 'object'
                ? saved.activeExam.optionOrders
                : null,
            examPassword: saved.activeExam.examPassword || '',
            proctorWarnings: Number(saved.activeExam.proctorWarnings || 0),
            startedAtMs: Number(saved.activeExam.startedAtMs || 0) || Date.now(),
            labAutoLogoutRemaining: 5,
            labAutoLogoutCancelled: false,
            timerId: null,
            result: saved.activeExam.result || null,
            submitting: false,
          };
          appState.screen = 'exam';
          appState.examShowQMap = isWideExamLayout();
          render();
          if (!appState.activeExam.result) {
            if (!appState.activeExam.unlimitedTime && appState.activeExam.remainingSec <= 0) {
              submitActiveExam(true);
            } else {
              if (!appState.activeExam.unlimitedTime) startExamTimer();
              if (restoredExam) attachExamProctorListeners(restoredExam);
            }
          }
          return;
        }

        if (appState.currentUser.role === 'teacher') {
          try {
            await ensureTeacherStudiosLoaded();
          } catch (err) {
            showToast(err?.message || 'Không thể tải công cụ quản trị giáo viên.', 'error');
          }
          appState.screen = 'teacher';
          appState.courseJourneyCourseId = null;
          if (
            saved.teacherTab === 'courses' &&
            saved.courseSubTab === 'editor' &&
            saved.courseEditingId &&
            (appState.data?.courses || []).some((c) => c.id === saved.courseEditingId)
          ) {
            openCourseEditorForEdit(saved.courseEditingId, { silent: true });
            appState.courseStudioTab = saved.courseStudioTab || 'content';
            const validViews = [
              'hub',
              'topics',
              'topic_detail',
              'item_editor',
              'students',
              'schedule',
              'info',
              'grading',
              'publish',
              'preview',
            ];
            const restoredView = validViews.includes(saved.courseStudioView)
              ? saved.courseStudioView
              : 'hub';
            appState.courseStudioView = restoredView === 'item_editor' ? 'topic_detail' : restoredView;
            appState.courseStudioReturnView =
              saved.courseStudioReturnView === 'students' ? 'students' : 'hub';
            const parsedTopicIdx = Number.isInteger(saved.courseStudioTopicIdx)
              ? saved.courseStudioTopicIdx
              : 0;
            const maxUnitIdx = Math.max(0, (appState.courseStudioDraft?.units?.length || 1) - 1);
            appState.courseStudioTopicIdx = Math.max(0, Math.min(parsedTopicIdx, maxUnitIdx));
          }
        } else {
          appState.screen = 'student';
          if (
            saved.courseJourneyCourseId &&
            (appState.data?.courses || []).some((c) => c.id === saved.courseJourneyCourseId)
          ) {
            appState.courseJourneyCourseId = saved.courseJourneyCourseId;
            appState.courseJourneyTab = saved.courseJourneyTab || 'journey';
          }
        }
        persistSession();
        syncPortalHistory(appState.screen, { push: false });
        render();
        return;
      }
    }

    resetAuthState();
    if (initialDeepExamId) {
      appState.pendingExamDeepLink = initialDeepExamId;
      appState.screen = 'login';
    }
    syncPortalHistory(appState.screen, { push: false });
    render();
  }

  function initCookieConsentBanner() {
    try {
      if (
        document.cookie.includes('ms_mai_cookie_consent=') ||
        localStorage.getItem('ms_mai_cookie_consent') ||
        sessionStorage.getItem('ms_mai_cookie_consent')
      ) {
        return;
      }
      if (document.getElementById('cookie-consent-banner')) return;
      const banner = document.createElement('div');
      banner.id = 'cookie-consent-banner';
      banner.className = 'cookie-consent-banner';
      banner.setAttribute('role', 'region');
      banner.setAttribute('aria-label', 'Thông báo Cookie');
      banner.innerHTML = `
        <p class="cookie-consent-text">
          Trang web ghi nhớ giao diện em chọn và phiên học trên máy này. Chọn Từ chối thì chỉ giữ đến khi đóng trang.
          <button type="button" data-legal-doc="privacy" class="legal-footer-link">Chính sách bảo mật</button>
          ·
          <button type="button" data-legal-doc="terms" class="legal-footer-link">Điều khoản sử dụng</button>
        </p>
        <div class="cookie-consent-actions">
          <button type="button" id="btn-cookie-decline" class="cookie-consent-btn-decline">Từ chối</button>
          <button type="button" id="btn-cookie-accept" class="cookie-consent-btn-accept">Chấp nhận</button>
        </div>
      `;
      document.body.appendChild(banner);
      const saveChoice = (val) => {
        if (val === 'declined') {
          inMemoryUserSettings = { ...readUserSettings() };
          inMemoryThemePrefs = { ...readThemePrefs() };
          inMemoryConsentDeclined = true;
          try {
            document.cookie = 'ms_mai_cookie_consent=declined; path=/; SameSite=Lax';
            sessionStorage.setItem('ms_mai_cookie_consent', 'declined');
          } catch (_) {}
          clearPersistentPreferenceStorage();
        } else {
          inMemoryConsentDeclined = false;
          try {
            document.cookie = 'ms_mai_cookie_consent=accepted; path=/; max-age=15552000; SameSite=Lax';
            sessionStorage.removeItem('ms_mai_cookie_consent');
            localStorage.setItem('ms_mai_cookie_consent', 'accepted');
            if (inMemoryUserSettings) {
              localStorage.setItem(USER_SETTINGS_KEY, JSON.stringify(inMemoryUserSettings));
            }
            if (inMemoryThemePrefs) {
              localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(inMemoryThemePrefs));
            }
          } catch (_) {}
        }
        banner.remove();
      };
      document.getElementById('btn-cookie-decline')?.addEventListener('click', () => saveChoice('declined'));
      document.getElementById('btn-cookie-accept')?.addEventListener('click', () => saveChoice('accepted'));
    } catch {}
  }

  function openLoginHelpModal() {
    openModal(
      'Hướng dẫn đăng nhập lớp học',
      `<div class="space-y-3 text-sm leading-relaxed text-ink-navy">
        <p>Trang web dành riêng cho học sinh lớp Tiếng Anh của <b>Cô Mai Huỳnh</b> và sử dụng <b>đăng nhập bằng Google</b> để em vào lớp nhanh chóng, an toàn.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><b>Bước 1 — Chọn đúng tài khoản Google:</b> Nhấn <b>Đăng nhập bằng Google</b> và chọn đúng địa chỉ Gmail mà cô Mai đã đăng ký cho em.</li>
          <li><b>Bước 2 — Nếu Gmail chưa có trong lớp:</b> Em có thể đổi sang tài khoản Google khác, hoặc nhập <b>Mã tham gia lớp</b> (VD: <code>12A1-K7M2Q9</code>) do cô Mai gửi để xin vào lớp.</li>
          <li><b>Bước 3 — Chờ cô duyệt:</b> Sau khi gửi mã tham gia, khi cô Mai duyệt xong em chỉ cần nhấn <b>Kiểm tra lại</b> là có thể vào học ngay.</li>
          <li><b>Cần hỗ trợ thêm:</b> Em hãy nhắn trực tiếp cho Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> kèm địa chỉ Gmail để cô kiểm tra và thêm vào lớp nhé.</li>
        </ul>
        <div class="pt-2 flex justify-end">
          <button type="button" id="btn-close-login-help" class="btn-cobalt px-5 py-2.5 min-h-[42px] rounded-xl text-sm font-bold cursor-pointer">
            Đã hiểu, đóng lại
          </button>
        </div>
      </div>`,
      'max-w-md'
    );
    const closeHelpBtn = document.getElementById('btn-close-login-help');
    if (closeHelpBtn) closeHelpBtn.onclick = () => closeModal();
  }

  function openLegalModal(docType) {
    const isPrivacy = docType !== 'terms';
    const title = isPrivacy ? 'Chính sách bảo mật & Bảo vệ thông tin' : 'Điều khoản sử dụng';
    const bodyHtml = isPrivacy
      ? `<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
          <p class="settings-legal-meta">Cập nhật lần cuối: 22/11/2026 · Áp dụng cho trang web <b>msmaihuynhenglish.com</b>.</p>
          <p><b>1. Thông tin cần thiết cho việc học:</b> Trang web chỉ lưu các thông tin cơ bản để nhận diện học sinh trong lớp Tiếng Anh Cô Mai Huỳnh, gồm: họ tên, lớp học, địa chỉ email Google dùng để vào lớp, ảnh đại diện (nếu em tự chọn), điểm số bài làm và tiến độ học tập.</p>
          <p><b>2. Bảo mật &amp; Quyền riêng tư:</b> Toàn bộ kết quả học tập được lưu trữ an toàn và phân quyền rõ ràng theo vai trò Giáo viên / Học sinh. Chỉ cô Mai và chính em mới xem được thông tin, bài làm của em.</p>
          <p><b>3. Ghi nhớ tùy chọn trên máy:</b> Nếu em chọn <b>Chấp nhận</b> cookie/bộ nhớ trình duyệt, trang web sẽ lưu cài đặt giao diện (Sáng/Tối, gam màu, cỡ chữ) và tốc độ đọc trên máy. Nếu em chọn <b>Từ chối</b>, các tùy chọn này chỉ giữ tạm thời trong phiên hiện tại và không ghi vào <code>localStorage</code>.</p>
          <p><b>4. Quyền của học sinh &amp; phụ huynh:</b> Học sinh và phụ huynh có thể liên hệ trực tiếp Cô Mai Huỳnh qua email <a href="mailto:huynhmai.edu@gmail.com" class="font-bold underline" style="color: var(--color-accent);">huynhmai.edu@gmail.com</a> bất cứ lúc nào để kiểm tra, chỉnh sửa hoặc xóa thông tin học tập của mình.</p>
        </div>`
      : `<div class="space-y-3 text-sm leading-relaxed text-ink-navy settings-legal-content">
          <p class="settings-legal-meta">Cập nhật lần cuối: 22/11/2026 · Áp dụng cho trang web <b>msmaihuynhenglish.com</b>.</p>
          <p><b>1. Phạm vi phục vụ:</b> Trang web cung cấp tài liệu học tập, bài giảng, khóa học và đề luyện tập trực tuyến dành riêng cho học sinh lớp Tiếng Anh Cô Mai Huỳnh.</p>
          <p><b>2. Quy tắc học tập:</b> Học sinh sử dụng đúng tài khoản Google đã đăng ký với cô Mai để vào lớp; không chia sẻ tài khoản cho người ngoài, không sao chép hoặc phát tán đề thi khi chưa được cô cho phép.</p>
          <p><b>3. Bản quyền nội dung:</b> Tài liệu, bài giảng và bộ đề trên trang web thuộc quyền quản lý của lớp học Cô Mai Huỳnh.</p>
        </div>`;
    openModal(title, bodyHtml, 'max-w-2xl');
  }

  global.addEventListener('popstate', (e) => {
    const view = e?.state?.portalView;
    if (!appState.currentUser) {
      if (appState.screen === 'login' && view !== 'login') {
        pushedLoginHistory = false;
        goToWelcomeScreen({ fromPopstate: true });
      } else if (appState.screen === 'welcome' && view === 'login') {
        appState.screen = 'login';
        appState.loginError = '';
        appState.socialFlow = null;
        render();
      }
    }
  });

  document.addEventListener('click', (e) => {
    const helpBtn = e.target?.closest?.('[data-open-login-help], #btn-register-help');
    if (helpBtn) {
      e.preventDefault();
      openLoginHelpModal();
      return;
    }
    const legalBtn = e.target?.closest?.('[data-legal-doc]');
    if (legalBtn) {
      e.preventDefault();
      openSettingsModal('legal', { mobileView: 'detail' });
    }
  });

  document.addEventListener(
    'play',
    (e) => {
      const el = e?.target;
      if (el && el.tagName === 'AUDIO') {
        const rate = normalizeTtsRate(readUserSettings().ttsRate);
        try {
          el.defaultPlaybackRate = rate;
          el.playbackRate = rate;
        } catch (_) {}
      }
    },
    true
  );

  function startPortalApp() {
    if (global.__MS_MAI_APP_BOOTED__) return;
    global.__MS_MAI_APP_BOOTED__ = true;
    try {
      global.speechSynthesis?.getVoices?.();
    } catch (_) {}
    bootApp();
    initCookieConsentBanner();
    try {
      const sp = new URLSearchParams(global.location.search);
      const legalParam = sp.get('legal');
      const h = String(global.location.hash || '').toLowerCase();
      if (legalParam === 'privacy' || h === '#privacy' || legalParam === 'terms' || h === '#terms') {
        openSettingsModal('legal', { mobileView: 'detail' });
      }
    } catch {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startPortalApp);
  } else {
    startPortalApp();
  }
})(window);
