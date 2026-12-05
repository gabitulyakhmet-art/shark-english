import React, { useState, useEffect } from 'react';
import {
  Bell,
  BellRing,
  Calendar,
  Video,
  Clock,
  Send,
  Search,
  UserCheck,
  Users,
  BookOpen,
  LogOut,
  Lock,
  Smartphone,
  KeyRound,
  AlertCircle,
  Plus,
  Trash2,
  Edit3,
  Check,
  Bot,
  FolderPlus,
  UserPlus,
  Layers,
  GraduationCap
} from 'lucide-react';

// ============================================================================
// SUPABASE LIVE DATABASE CONFIG
// ============================================================================
const SUPABASE_URL = 'https://mnoxzdkhxelknukevlqy.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_WpKn10vxeu_KxaM1EmX6wg_fLfz9CdC';

async function loadCloudState() {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/shark_store?id=eq.main&select=payload`, {
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`
    }
  });
  if (!res.ok) return null;
  const rows = await res.json();
  return rows && rows[0] ? rows[0].payload : null;
}

async function saveCloudState(payload) {
  await fetch(`${SUPABASE_URL}/rest/v1/shark_store`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates'
    },
    body: JSON.stringify({ id: 'main', payload })
  });
}

// ============================================================================
// TRANSLATIONS (KAZAKH, RUSSIAN, ENGLISH)
// ============================================================================
const TRANSLATIONS = {
  kk: {
    appName: 'Shark English',
    subtitle: 'Жеке мектеп академиясы • Robby AI',
    studentRole: 'Оқушы',
    teacherRole: 'Мұғалім',
    adminRole: 'Әкімші',
    loginWelcomeTitle: 'Shark English жүйесіне кіру',
    loginWelcomeSubtitle: 'Күнделікті балдар, сабақ кестесі, Friday Zoom және Robby AI көмекшісі.',
    phoneOrIdLabel: 'Телефон нөмірі немесе Оқушы ID',
    phonePlaceholder: '+7 (700) 000-00-00 немесе ID',
    pinLabel: 'PIN-код немесе Құпиясөз',
    pinPlaceholder: '••••',
    staffLoginLabel: 'Қызметкер логині немесе Email',
    staffLoginPlaceholder: 'Логин немесе Email',
    staffPassLabel: 'Құпиясөз',
    rememberMeLabel: 'Осы құрылғыда есте сақтау',
    loginBtn: 'Кіру',
    forgotPinLink: 'PIN-код немесе қолжетімділік бойынша көмек',
    forgotPinModalTitle: 'Аккаунт және PIN-код ақпараты',
    forgotPinModalBody: 'Оқушыларды топтарға бөлу, жаңа аккаунт қосу және PIN-код беруді Shark English әкімшісі орындайды.',
    forgotPinCloseBtn: 'Жабу',
    loginErrorEmpty: 'Логинді және PIN-код/құпиясөзді толтырыңыз.',
    loginErrorInvalid: 'Деректер дұрыс емес.',
    logoutBtn: 'Шығу',
    tabSchedule: 'Кесте',
    tabGrades: 'Балдар',
    tabAssistant: 'Robby AI',
    notifTitle: 'Хабарламаларға рұқсат беру',
    notifDesc: 'Friday Zoom сабағы басталуына 30 минут қалғанда телефонға ескерту жіберіледі.',
    notifAllowBtn: 'Рұқсат беру',
    notifLaterBtn: 'Кейінірек',
    notifEnabledBadge: '30 мин ескерту қосулы',
    notifTestBtn: '30-мин Zoom хабарламасын тексеру',
    pushHeader: 'SHARK ENGLISH • ЕСКЕРТУ',
    pushBody: 'Friday Zoom сабағы 30 минуттан кейін басталады. Сілтеме дайын.',
    pushJoinBtn: 'Zoom-ға өту',
    fridayClubBadge: 'FRIDAY ZOOM САБАҒЫ',
    fridayTime: 'Жұма, 17:00',
    countdownLabel: 'Басталуына:',
    countdownValue: '00:30:00',
    joinZoomBtn: 'Zoom кездесуіне қосылу',
    zoomJoinedToast: 'Zoom сілтемесі ашылуда...',
    weeklyScheduleTitle: 'Апталық сабақ кестесі',
    savedOnceBadge: 'Тұрақты кесте',
    todayBadge: 'БҮГІН',
    zoomClassTag: 'Zoom',
    gradeScaleLabel: 'Балл шкаласы: 1 – 10 (бір реттік)',
    ptsUnit: 'балл',
    dailyGradesTitle: 'Күнделікті балдар тізімі',
    noGradesYet: 'Әзірге балл қойылған жоқ.',
    groupLabel: 'Топ',
    robbyTitle: 'Robby AI Жеке Көмекші',
    robbySubtitle: 'Кесте, балдар бойынша сұрақ қойыңыз немесе бейне/фильмдегі ағылшын сөзін аударыңыз.',
    robbyPlaceholder: 'Сұрақ немесе ағылшын сөзін жазыңыз...',
    robbySendBtn: 'Жіберу',
    robbyQuickPrompts: 'Жылдам сұрақтар:',
    robbyPromptSchedule: 'Менің кестем қандай?',
    robbyPromptGrades: 'Соңғы балдарым қандай?',
    robbyPromptZoom: 'Friday Zoom қашан және сілтемесі қандай?',
    teacherPanelTitle: 'Мұғалім беті • Топтар мен Балл қою (1–10)',
    teacherAllStudentsLabel: 'Топтағы барлық оқушылар',
    noStudentsInGroup: 'Бұл топта әзірге оқушы жоқ.',
    selectGroupLabel: 'Топты таңдаңыз:',
    scheduleSlotLabel: 'Кестедегі сабақ:',
    gradeScoreLabel: 'Балл (1-ден 10-ға дейін, бір рет):',
    gradeNoteLabel: 'Түсініктеме (міндетті емес):',
    gradeNotePlaceholder: 'Сабақтағы жауап немесе тапсырма туралы жазба...',
    saveGradeBtn: 'Балды сақтау (1–10)',
    gradeSavedSuccess: 'Балл сақталды (1–10 шкала).',
    gradeAlreadyScoredError: 'Бұл оқушыға осы сабақ үшін балл бұрын қойылған (бір рет қана қойылады).',
    adminPanelTitle: 'Әкімші панелі • Топтар, Оқушылар және Кесте',
    adminTabGroups: 'Топтар мен Оқушылар',
    adminTabSchedule: 'Кесте және Zoom',
    adminTabStaff: 'Аккаунттар (2 Әкімші / 2 Мұғалім)',
    createGroupTitle: 'Жаңа топ құру',
    groupNamePlaceholder: 'Топ атауы (мыс: Elementary Group 1)',
    createGroupBtn: 'Топ құру',
    groupCreatedSuccess: 'Жаңа топ құрылды.',
    addStudentTitle: 'Жаңа оқушыны қосу және топқа бөлу',
    studentFullNamePlaceholder: 'Оқушының толық аты-жөні',
    studentLoginPlaceholder: 'Логин / ID (мыс: stu01)',
    studentPhonePlaceholder: '+7 (700) 000-00-00',
    studentPinPlaceholder: '4-таңбалы PIN',
    assignGroupLabel: 'Топқа бекіту:',
    addStudentBtn: 'Оқушыны қосу',
    studentAddedSuccess: 'Оқушы қосылып, топқа бөлінді.',
    moveStudentGroupLabel: 'Топты өзгерту:',
    staffAccountsTitle: 'Қызметкер аккаунттары (2 Әкімші / 2 Мұғалім)',
    staffNamePlaceholder: 'Аты-жөні',
    staffEmailPlaceholder: 'Логин немесе Email',
    staffPasswordPlaceholder: 'Құпиясөз',
    staffRoleLabel: 'Рөлі:',
    addStaffBtn: 'Қызметкер аккаунтын қосу',
    staffAddedSuccess: 'Қызметкер аккаунты қосылды.',
    scheduleManagerTitle: 'Тұрақты апталық кесте',
    scheduleManagerHint: 'Әкімші кестені бір рет бекітеді — ол тұрақты сақталады.',
    daySelectLabel: 'Күн:',
    timeInputLabel: 'Уақыт:',
    classTitleInputLabel: 'Сабақ / Кесте атауы:',
    teacherNameInputLabel: 'Мұғалім:',
    isZoomCheckbox: 'Zoom сессиясы',
    addScheduleBtn: 'Кестеге қосу',
    updateScheduleBtn: 'Өзгерісті сақтау',
    scheduleSavedSuccess: 'Тұрақты кесте сақталды.',
    zoomManagerTitle: 'Friday Zoom баптаулары',
    movieTitleInputLabel: 'Бейне / Фильм атауы:',
    zoomLinkInputLabel: 'Zoom сілтемесі:',
    autoReminderToggle: '30 минут бұрын хабарлама',
    sendTestPushAdminBtn: '30-мин хабарламаны жіберу',
    daysOfWeek: {
      mon: 'Дүйсенбі',
      tue: 'Сейсенбі',
      wed: 'Сәрсенбі',
      thu: 'Бейсенбі',
      fri: 'Жұма',
      sat: 'Сенбі',
      sun: 'Жексенбі'
    }
  },
  ru: {
    appName: 'Shark English',
    subtitle: 'Частная школа • Robby AI',
    studentRole: 'Ученик',
    teacherRole: 'Учитель',
    adminRole: 'Администратор',
    loginWelcomeTitle: 'Вход в Shark English',
    loginWelcomeSubtitle: 'Ежедневные баллы, расписание, Friday Zoom и ассистент Robby AI.',
    phoneOrIdLabel: 'Телефон или ID ученика',
    phonePlaceholder: '+7 (700) 000-00-00 или ID',
    pinLabel: 'PIN-код или Пароль',
    pinPlaceholder: '••••',
    staffLoginLabel: 'Логин сотрудника или Email',
    staffLoginPlaceholder: 'Логин / Email',
    staffPassLabel: 'Пароль',
    rememberMeLabel: 'Запомнить на этом устройстве',
    loginBtn: 'Войти',
    forgotPinLink: 'Помощь по входу и PIN-коду',
    forgotPinModalTitle: 'Доступ и PIN-код ученика',
    forgotPinModalBody: 'Добавление учеников, распределение по группам, создание аккаунтов и выдачу PIN-кодов выполняет администратор Shark English.',
    forgotPinCloseBtn: 'Закрыть',
    loginErrorEmpty: 'Введите логин и PIN-код/пароль.',
    loginErrorInvalid: 'Неверные данные.',
    logoutBtn: 'Выйти',
    tabSchedule: 'Расписание',
    tabGrades: 'Баллы',
    tabAssistant: 'Robby AI',
    notifTitle: 'Разрешить уведомления',
    notifDesc: 'Напоминание придёт на телефон за 30 минут до начала Friday Zoom.',
    notifAllowBtn: 'Разрешить',
    notifLaterBtn: 'Позже',
    notifEnabledBadge: 'Напоминание за 30 мин активно',
    notifTestBtn: 'Тест 30-мин уведомления Zoom',
    pushHeader: 'SHARK ENGLISH • НАПОМИНАНИЕ',
    pushBody: 'Friday Zoom начнётся через 30 минут. Ссылка готова.',
    pushJoinBtn: 'Войти в Zoom',
    fridayClubBadge: 'FRIDAY ZOOM СЕССИЯ',
    fridayTime: 'Пятница, 17:00',
    countdownLabel: 'До начала:',
    countdownValue: '00:30:00',
    joinZoomBtn: 'Подключиться к Zoom',
    zoomJoinedToast: 'Открываем ссылку Zoom...',
    weeklyScheduleTitle: 'Постоянное расписание занятий',
    savedOnceBadge: 'Сохранено постоянно',
    todayBadge: 'СЕГОДНЯ',
    zoomClassTag: 'Zoom',
    gradeScaleLabel: 'Шкала баллов: 1 – 10 (единоразово)',
    ptsUnit: 'баллов',
    dailyGradesTitle: 'Журнал баллов',
    noGradesYet: 'Баллы за занятия ещё не выставлены.',
    groupLabel: 'Группа',
    robbyTitle: 'Robby AI Персональный Ассистент',
    robbySubtitle: 'Спросите про расписание, баллы или переведите слово/фразу из видео или фильма.',
    robbyPlaceholder: 'Напишите вопрос или слово/фразу на английском...',
    robbySendBtn: 'Отправить',
    robbyQuickPrompts: 'Быстрые запросы:',
    robbyPromptSchedule: 'Какое у меня расписание?',
    robbyPromptGrades: 'Какие у меня последние баллы?',
    robbyPromptZoom: 'Когда Friday Zoom и какая ссылка?',
    teacherPanelTitle: 'Страница учителя • Группы и Баллы (1–10)',
    teacherAllStudentsLabel: 'Все ученики в группе',
    noStudentsInGroup: 'В этой группе пока нет учеников.',
    selectGroupLabel: 'Выберите группу:',
    scheduleSlotLabel: 'Занятие по расписанию:',
    gradeScoreLabel: 'Балл (от 1 до 10, один раз):',
    gradeNoteLabel: 'Комментарий (необязательно):',
    gradeNotePlaceholder: 'Краткая заметка по ответу или заданию...',
    saveGradeBtn: 'Сохранить балл (1–10)',
    gradeSavedSuccess: 'Балл сохранён (шкала 1–10).',
    gradeAlreadyScoredError: 'Балл этому ученику за данное занятие уже выставлен (допускается только один раз).',
    adminPanelTitle: 'Панель администратора • Группы, Ученики и Расписание',
    adminTabGroups: 'Группы и Ученики',
    adminTabSchedule: 'Расписание и Zoom',
    adminTabStaff: 'Аккаунты (2 Админа / 2 Учителя)',
    createGroupTitle: 'Создать новую группу',
    groupNamePlaceholder: 'Название группы (напр.: Elementary Group 1)',
    createGroupBtn: 'Создать группу',
    groupCreatedSuccess: 'Новая группа создана.',
    addStudentTitle: 'Добавить ученика и распределить в группу',
    studentFullNamePlaceholder: 'ФИО ученика',
    studentLoginPlaceholder: 'Логин / ID (напр.: stu01)',
    studentPhonePlaceholder: '+7 (700) 000-00-00',
    studentPinPlaceholder: '4-значный PIN',
    assignGroupLabel: 'Назначить группу:',
    addStudentBtn: 'Добавить ученика',
    studentAddedSuccess: 'Ученик добавлен и распределён в группу.',
    moveStudentGroupLabel: 'Перевести в группу:',
    staffAccountsTitle: 'Аккаунты сотрудников (2 Администратора / 2 Учителя)',
    staffNamePlaceholder: 'Имя и фамилия',
    staffEmailPlaceholder: 'Логин или Email',
    staffPasswordPlaceholder: 'Пароль',
    staffRoleLabel: 'Роль:',
    addStaffBtn: 'Добавить аккаунт сотрудника',
    staffAddedSuccess: 'Аккаунт сотрудника добавлен.',
    scheduleManagerTitle: 'Постоянное расписание',
    scheduleManagerHint: 'Администратор задаёт расписание один раз — оно хранится постоянно.',
    daySelectLabel: 'День:',
    timeInputLabel: 'Время:',
    classTitleInputLabel: 'Название занятия по расписанию:',
    teacherNameInputLabel: 'Учитель:',
    isZoomCheckbox: 'Zoom сессия',
    addScheduleBtn: 'Добавить в расписание',
    updateScheduleBtn: 'Сохранить изменения',
    scheduleSavedSuccess: 'Постоянное расписание сохранено.',
    zoomManagerTitle: 'Настройки Friday Zoom',
    movieTitleInputLabel: 'Название видео / фильма:',
    zoomLinkInputLabel: 'Ссылка на Zoom:',
    autoReminderToggle: 'Уведомление за 30 минут',
    sendTestPushAdminBtn: 'Отправить 30-мин напоминание',
    daysOfWeek: {
      mon: 'Понедельник',
      tue: 'Вторник',
      wed: 'Среда',
      thu: 'Четверг',
      fri: 'Пятница',
      sat: 'Суббота',
      sun: 'Воскресенье'
    }
  },
  en: {
    appName: 'Shark English',
    subtitle: 'Private Academy • Robby AI',
    studentRole: 'Student',
    teacherRole: 'Teacher',
    adminRole: 'Admin',
    loginWelcomeTitle: 'Shark English Sign In',
    loginWelcomeSubtitle: 'Daily points, class schedule, Friday Zoom, and Robby AI assistant.',
    phoneOrIdLabel: 'Phone Number or Student ID',
    phonePlaceholder: '+7 (700) 000-00-00 or ID',
    pinLabel: 'PIN Code or Password',
    pinPlaceholder: '••••',
    staffLoginLabel: 'Staff Username or Email',
    staffLoginPlaceholder: 'Username or Email',
    staffPassLabel: 'Password',
    rememberMeLabel: 'Remember on this device',
    loginBtn: 'Sign In',
    forgotPinLink: 'Account & PIN assistance',
    forgotPinModalTitle: 'Student Account & PIN Access',
    forgotPinModalBody: 'Adding students, separating them into groups, creating accounts, and issuing PIN codes is handled by the Shark English administrator.',
    forgotPinCloseBtn: 'Close',
    loginErrorEmpty: 'Please enter your login and PIN/password.',
    loginErrorInvalid: 'Invalid credentials.',
    logoutBtn: 'Sign Out',
    tabSchedule: 'Schedule',
    tabGrades: 'Points',
    tabAssistant: 'Robby AI',
    notifTitle: 'Enable Push Notifications',
    notifDesc: 'Receive a phone reminder 30 minutes before Friday Zoom starts.',
    notifAllowBtn: 'Allow',
    notifLaterBtn: 'Later',
    notifEnabledBadge: '30-min reminder active',
    notifTestBtn: 'Test 30-Min Zoom Alert',
    pushHeader: 'SHARK ENGLISH • REMINDER',
    pushBody: 'Friday Zoom starts in 30 minutes. Meeting link is ready.',
    pushJoinBtn: 'Join Zoom',
    fridayClubBadge: 'FRIDAY ZOOM SESSION',
    fridayTime: 'Friday, 17:00',
    countdownLabel: 'Starts in:',
    countdownValue: '00:30:00',
    joinZoomBtn: 'Join Zoom Meeting',
    zoomJoinedToast: 'Opening Zoom meeting link...',
    weeklyScheduleTitle: 'Recurring Class Schedule',
    savedOnceBadge: 'Saved Permanently',
    todayBadge: 'TODAY',
    zoomClassTag: 'Zoom',
    gradeScaleLabel: 'Points scale: 1 – 10 (one-time per class)',
    ptsUnit: 'pts',
    dailyGradesTitle: 'Recorded Class Points',
    noGradesYet: 'No points recorded yet.',
    groupLabel: 'Group',
    robbyTitle: 'Robby AI Personal Assistant',
    robbySubtitle: 'Ask about your schedule, points, or translate any English word/phrase from a video or movie.',
    robbyPlaceholder: 'Ask a question or enter an English word/phrase...',
    robbySendBtn: 'Send',
    robbyQuickPrompts: 'Quick Prompts:',
    robbyPromptSchedule: 'What is my class schedule?',
    robbyPromptGrades: 'What are my recent points?',
    robbyPromptZoom: 'When is Friday Zoom and what is the link?',
    teacherPanelTitle: 'Teacher Page • Groups & Class Points (1–10)',
    teacherAllStudentsLabel: 'Students in Group',
    noStudentsInGroup: 'No students assigned to this group yet.',
    selectGroupLabel: 'Select Group:',
    scheduleSlotLabel: 'Scheduled Class:',
    gradeScoreLabel: 'Points (1 to 10, one-time):',
    gradeNoteLabel: 'Note (optional):',
    gradeNotePlaceholder: 'Brief note on class performance...',
    saveGradeBtn: 'Save Points (1–10)',
    gradeSavedSuccess: 'Points saved (1–10 scale).',
    gradeAlreadyScoredError: 'Points for this student and scheduled class have already been recorded (one-time only).',
    adminPanelTitle: 'Admin Portal • Groups, Students & Schedule',
    adminTabGroups: 'Groups & Students',
    adminTabSchedule: 'Schedule & Zoom',
    adminTabStaff: 'Accounts (2 Admins / 2 Teachers)',
    createGroupTitle: 'Create Student Group',
    groupNamePlaceholder: 'Group name (e.g., Elementary Group 1)',
    createGroupBtn: 'Create Group',
    groupCreatedSuccess: 'Group created.',
    addStudentTitle: 'Add Student & Assign Group',
    studentFullNamePlaceholder: 'Student full name',
    studentLoginPlaceholder: 'Login / ID (e.g., stu01)',
    studentPhonePlaceholder: '+7 (700) 000-00-00',
    studentPinPlaceholder: '4-digit PIN',
    assignGroupLabel: 'Assign Group:',
    addStudentBtn: 'Add Student',
    studentAddedSuccess: 'Student added and assigned to group.',
    moveStudentGroupLabel: 'Change Group:',
    staffAccountsTitle: 'Staff Accounts (2 Admins / 2 Teachers)',
    staffNamePlaceholder: 'Full name',
    staffEmailPlaceholder: 'Username or Email',
    staffPasswordPlaceholder: 'Password',
    staffRoleLabel: 'Role:',
    addStaffBtn: 'Add Staff Account',
    staffAddedSuccess: 'Staff account added.',
    scheduleManagerTitle: 'Recurring Weekly Schedule',
    scheduleManagerHint: 'Set once by Admin — remains permanently saved.',
    daySelectLabel: 'Day:',
    timeInputLabel: 'Time:',
    classTitleInputLabel: 'Scheduled Class Title:',
    teacherNameInputLabel: 'Teacher:',
    isZoomCheckbox: 'Zoom session',
    addScheduleBtn: 'Add to Schedule',
    updateScheduleBtn: 'Update Schedule',
    scheduleSavedSuccess: 'Recurring schedule saved.',
    zoomManagerTitle: 'Friday Zoom Configuration',
    movieTitleInputLabel: 'Video / Film Title:',
    zoomLinkInputLabel: 'Zoom Link:',
    autoReminderToggle: '30-minute reminder',
    sendTestPushAdminBtn: 'Send 30-Min Alert',
    daysOfWeek: {
      mon: 'Monday',
      tue: 'Tuesday',
      wed: 'Wednesday',
      thu: 'Thursday',
      fri: 'Friday',
      sat: 'Saturday',
      sun: 'Sunday'
    }
  }
};

// ============================================================================
// INITIAL ACCOUNTS (2 ADMINS, 2 TEACHERS, BLANK START FOR GROUPS & STUDENTS)
// ============================================================================
const INITIAL_GROUPS = [];

const INITIAL_ACCOUNTS = [
  {
    id: 'admin_1',
    role: 'admin',
    loginId: 'admin1@sharkenglish.kz',
    phone: '+7 (777) 000-01-01',
    pin: 'admin123',
    name: 'Admin 1',
    group: 'Administration'
  },
  {
    id: 'admin_2',
    role: 'admin',
    loginId: 'admin2@sharkenglish.kz',
    phone: '+7 (777) 000-02-02',
    pin: 'admin123',
    name: 'Admin 2',
    group: 'Administration'
  },
  {
    id: 'teacher_1',
    role: 'teacher',
    loginId: 'teacher1@sharkenglish.kz',
    phone: '+7 (777) 000-03-03',
    pin: 'teacher123',
    name: 'Teacher 1',
    assignedGroupIds: [],
    group: 'Teaching Staff'
  },
  {
    id: 'teacher_2',
    role: 'teacher',
    loginId: 'teacher2@sharkenglish.kz',
    phone: '+7 (777) 000-04-04',
    pin: 'teacher123',
    name: 'Teacher 2',
    assignedGroupIds: [],
    group: 'Teaching Staff'
  }
];

const INITIAL_SCHEDULE = [];
const INITIAL_GRADES = [];

const PHRASE_DICTIONARY = [
  {
    english: 'Just keep swimming',
    kk: 'Тек алға қарай жүзе бер / тоқтама',
    ru: 'Просто продолжай плыть / не останавливайся',
    enMeaning: 'Keep moving forward despite difficulties.'
  },
  {
    english: 'What does that mean?',
    kk: 'Бұл нені білдіреді?',
    ru: 'Что это значит?',
    enMeaning: 'Asking for the meaning of a word or phrase.'
  },
  {
    english: 'Pay attention',
    kk: 'Назар аудар / зейін қой',
    ru: 'Обрати внимание / будь внимателен',
    enMeaning: 'Focus carefully on what is happening or being said.'
  },
  {
    english: 'Let it go',
    kk: 'Жібере сал / қаперге алма',
    ru: 'Отпусти / не бери в голову',
    enMeaning: 'Stop holding onto something or let it pass.'
  }
];

const BrandEmblem = ({ className = 'w-10 h-10' }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect width="100" height="100" rx="22" fill="#0F172A" />
    <rect x="4" y="4" width="92" height="92" rx="19" stroke="#38BDF8" strokeWidth="2" />
    <path
      d="M24 62C24 41 40 26 62 26C70 26 76 29 80 33L68 44L82 52C78 65 65 74 48 74C34 74 24 69 24 62Z"
      fill="#38BDF8"
    />
    <circle cx="62" cy="43" r="4" fill="#FFFFFF" />
    <circle cx="63" cy="43" r="2" fill="#0F172A" />
    <path d="M48 58H68" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export default function App() {
  const [lang, setLang] = useState('kk');
  const t = TRANSLATIONS[lang];

  const [groups, setGroups] = useState(() => {
    try {
      const saved = localStorage.getItem('shark_prod_groups_v1');
      return saved ? JSON.parse(saved) : INITIAL_GROUPS;
    } catch (e) {
      return INITIAL_GROUPS;
    }
  });

  const [accounts, setAccounts] = useState(() => {
    try {
      const saved = localStorage.getItem('shark_prod_accounts_v1');
      return saved ? JSON.parse(saved) : INITIAL_ACCOUNTS;
    } catch (e) {
      return INITIAL_ACCOUNTS;
    }
  });

  const [cloudReady, setCloudReady] = useState(false);

  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const saved = localStorage.getItem('shark_prod_user_v1');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  const [loginRoleTab, setLoginRoleTab] = useState('student');
  const [loginIdentifier, setLoginIdentifier] = useState('');
  const [loginSecret, setLoginSecret] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loginError, setLoginError] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);

  const [studentTab, setStudentTab] = useState('schedule');
  const [adminTab, setAdminTab] = useState('groups');

  const [notifPermission, setNotifPermission] = useState('prompt');
  const [showPushBanner, setShowPushBanner] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const [movieTitle, setMovieTitle] = useState(() => {
    try {
      const saved = localStorage.getItem('shark_prod_movie_v1');
      return saved ? JSON.parse(saved) : { kk: 'Friday Zoom', ru: 'Friday Zoom', en: 'Friday Zoom' };
    } catch (e) {
      return { kk: 'Friday Zoom', ru: 'Friday Zoom', en: 'Friday Zoom' };
    }
  });

  const [zoomLink, setZoomLink] = useState(() => {
    try {
      return localStorage.getItem('shark_prod_zoom_v1') || '';
    } catch (e) {
      return '';
    }
  });

  const [autoReminder30Min, setAutoReminder30Min] = useState(true);

  const [weeklySchedule, setWeeklySchedule] = useState(() => {
    try {
      const saved = localStorage.getItem('shark_prod_schedule_v1');
      return saved ? JSON.parse(saved) : INITIAL_SCHEDULE;
    } catch (e) {
      return INITIAL_SCHEDULE;
    }
  });

  const [grades, setGrades] = useState(() => {
    try {
      const saved = localStorage.getItem('shark_prod_grades_v1');
      return saved ? JSON.parse(saved) : INITIAL_GRADES;
    } catch (e) {
      return INITIAL_GRADES;
    }
  });

  const [teacherGroupId, setTeacherGroupId] = useState('');
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [selectedScheduleId, setSelectedScheduleId] = useState('');
  const [scoreValue, setScoreValue] = useState(10);
  const [gradeComment, setGradeComment] = useState('');

  const [robbyInput, setRobbyInput] = useState('');
  const [robbyMessages, setRobbyMessages] = useState([
    { id: 'welcome_robby', sender: 'robby', text: 'Shark English • Robby AI' }
  ]);

  const [newGroupName, setNewGroupName] = useState('');
  const [newGroupTeacher, setNewGroupTeacher] = useState('');
  const [studentNameInput, setStudentNameInput] = useState('');
  const [studentLoginInput, setStudentLoginInput] = useState('');
  const [studentPhoneInput, setStudentPhoneInput] = useState('');
  const [studentPinInput, setStudentPinInput] = useState('');
  const [studentGroupSelect, setStudentGroupSelect] = useState('');

  const [staffNameInput, setStaffNameInput] = useState('');
  const [staffLoginInput, setStaffLoginInput] = useState('');
  const [staffPassInput, setStaffPassInput] = useState('');
  const [staffRoleSelect, setStaffRoleSelect] = useState('teacher');

  const [editingScheduleId, setEditingScheduleId] = useState(null);
  const [schedDayKey, setSchedDayKey] = useState('mon');
  const [schedTime, setSchedTime] = useState('');
  const [schedTopic, setSchedTopic] = useState('');
  const [schedGroupName, setSchedGroupName] = useState('');
  const [schedTeacherName, setSchedTeacherName] = useState('');
  const [schedIsZoom, setSchedIsZoom] = useState(false);

  useEffect(() => {
    let active = true;
    loadCloudState()
      .then((cloudData) => {
        if (!active) return;
        if (cloudData) {
          if (Array.isArray(cloudData.groups)) setGroups(cloudData.groups);
          if (Array.isArray(cloudData.accounts) && cloudData.accounts.length > 0) {
            setAccounts(cloudData.accounts);
          }
          if (Array.isArray(cloudData.weeklySchedule)) setWeeklySchedule(cloudData.weeklySchedule);
          if (Array.isArray(cloudData.grades)) setGrades(cloudData.grades);
          if (cloudData.movieTitle) setMovieTitle(cloudData.movieTitle);
          if (typeof cloudData.zoomLink === 'string') setZoomLink(cloudData.zoomLink);
        }
        setCloudReady(true);
      })
      .catch(() => {
        if (active) setCloudReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!cloudReady) return;
    saveCloudState({
      groups,
      accounts,
      weeklySchedule,
      grades,
      movieTitle,
      zoomLink
    }).catch(() => {});
  }, [cloudReady, groups, accounts, weeklySchedule, grades, movieTitle, zoomLink]);

  useEffect(() => {
    try {
      localStorage.setItem('shark_prod_groups_v1', JSON.stringify(groups));
    } catch (e) {}
  }, [groups]);

  useEffect(() => {
    try {
      localStorage.setItem('shark_prod_accounts_v1', JSON.stringify(accounts));
    } catch (e) {}
  }, [accounts]);

  useEffect(() => {
    try {
      localStorage.setItem('shark_prod_schedule_v1', JSON.stringify(weeklySchedule));
    } catch (e) {}
  }, [weeklySchedule]);

  useEffect(() => {
    try {
      localStorage.setItem('shark_prod_grades_v1', JSON.stringify(grades));
    } catch (e) {}
  }, [grades]);

  useEffect(() => {
    try {
      localStorage.setItem('shark_prod_movie_v1', JSON.stringify(movieTitle));
    } catch (e) {}
  }, [movieTitle]);

  useEffect(() => {
    try {
      localStorage.setItem('shark_prod_zoom_v1', zoomLink);
    } catch (e) {}
  }, [zoomLink]);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      if (Notification.permission === 'granted') setNotifPermission('granted');
    }
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3200);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setLoginError('');

    const cleanId = loginIdentifier.trim().toLowerCase();
    const cleanSecret = loginSecret.trim();

    if (!cleanId || !cleanSecret) {
      setLoginError(t.loginErrorEmpty);
      return;
    }

    const digitsOnlyInput = cleanId.replace(/\D/g, '');

    const matched = accounts.find((acc) => {
      if (acc.role !== loginRoleTab) return false;
      const accDigits = (acc.phone || '').replace(/\D/g, '');
      const idMatches =
        (acc.loginId && acc.loginId.toLowerCase() === cleanId) ||
        (acc.name && acc.name.toLowerCase() === cleanId) ||
        (digitsOnlyInput.length >= 7 && accDigits === digitsOnlyInput);
      return idMatches && acc.pin === cleanSecret;
    });

    if (!matched) {
      setLoginError(t.loginErrorInvalid);
      return;
    }

    setCurrentUser(matched);
    setLoginIdentifier('');
    setLoginSecret('');
    setStudentTab('schedule');
    setAdminTab('groups');

    if (matched.role === 'teacher') {
      const firstGroup = groups[0];
      setTeacherGroupId(firstGroup?.id || '');
      const firstStu = accounts.find((a) => a.role === 'student' && a.groupId === firstGroup?.id);
      setSelectedStudentId(firstStu?.id || '');
    }

    if (rememberMe) {
      try {
        localStorage.setItem('shark_prod_user_v1', JSON.stringify(matched));
      } catch (e) {}
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setShowPushBanner(false);
    try {
      localStorage.removeItem('shark_prod_user_v1');
    } catch (e) {}
  };

  const handleIdentifierChange = (val) => {
    setLoginError('');
    if (
      loginRoleTab === 'student' &&
      /^[+0-9\s()-]+$/.test(val) &&
      val.replace(/\D/g, '').length > 0
    ) {
      let digits = val.replace(/\D/g, '');
      if (digits.startsWith('8')) digits = '7' + digits.slice(1);
      if (!digits.startsWith('7')) digits = '7' + digits;
      digits = digits.slice(0, 11);

      let formatted = '+7';
      if (digits.length > 1) formatted += ` (${digits.slice(1, 4)}`;
      if (digits.length >= 4) formatted += `) ${digits.slice(4, 7)}`;
      if (digits.length >= 7) formatted += `-${digits.slice(7, 9)}`;
      if (digits.length >= 9) formatted += `-${digits.slice(9, 11)}`;
      setLoginIdentifier(formatted);
    } else {
      setLoginIdentifier(val);
    }
  };

  const handleRequestNotifications = async () => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      try {
        await Notification.requestPermission();
      } catch (e) {}
    }
    setNotifPermission('granted');
    triggerSimulatedPush();
  };

  const triggerSimulatedPush = () => {
    setShowPushBanner(true);
    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted'
    ) {
      try {
        new Notification('Shark English', { body: t.pushBody });
      } catch (e) {}
    }
  };

  const buildRobbyReply = (queryText, userObj) => {
    const q = queryText.trim();
    const lower = q.toLowerCase();

    const dictMatch = PHRASE_DICTIONARY.find(
      (item) =>
        lower.includes(item.english.toLowerCase()) ||
        item.english.toLowerCase().includes(lower)
    );

    if (dictMatch) {
      return `English: "${dictMatch.english}"\nKZ: ${dictMatch.kk}\nRU: ${dictMatch.ru}\nNote: ${dictMatch.enMeaning}`;
    }

    if (lower.includes('schedule') || lower.includes('кесте') || lower.includes('расписан')) {
      if (!weeklySchedule.length) return t.noGradesYet;
      return weeklySchedule
        .map((s) => `• ${t.daysOfWeek[s.dayKey]} (${s.time}): ${s.topic[lang]} [${s.group}]`)
        .join('\n');
    }

    if (lower.includes('grade') || lower.includes('point') || lower.includes('балл') || lower.includes('оценк')) {
      const list = userObj?.role === 'student' ? grades.filter((g) => g.studentId === userObj.id) : grades;
      if (!list.length) return t.noGradesYet;
      return list
        .slice(0, 5)
        .map((g) => `• ${g.studentName} — ${g.topic[lang]}: ${g.points}/10 (${g.date})`)
        .join('\n');
    }

    if (lower.includes('zoom') || lower.includes('friday') || lower.includes('жұма') || lower.includes('пятниц')) {
      return `${t.fridayTime} — ${movieTitle[lang]}\nLink: ${zoomLink || '—'}`;
    }

    return `Translation for "${q}":\nKZ: «${q}» — сабақ/бейне контексіндегі ағылшын тіркесі.\nRU: «${q}» — английская фраза в контексте урока или видео.\nEN: "${q}"`;
  };

  const handleRobbySubmit = (e) => {
    e.preventDefault();
    if (!robbyInput.trim()) return;
    const userMsg = { id: `u_${Date.now()}`, sender: 'user', text: robbyInput.trim() };
    const botMsg = {
      id: `b_${Date.now() + 1}`,
      sender: 'robby',
      text: buildRobbyReply(robbyInput, currentUser)
    };
    setRobbyMessages((prev) => [...prev, userMsg, botMsg]);
    setRobbyInput('');
  };

  const handleQuickPrompt = (promptText) => {
    const userMsg = { id: `u_${Date.now()}`, sender: 'user', text: promptText };
    const botMsg = {
      id: `b_${Date.now() + 1}`,
      sender: 'robby',
      text: buildRobbyReply(promptText, currentUser)
    };
    setRobbyMessages((prev) => [...prev, userMsg, botMsg]);
  };

  const handleTeacherSaveOneTimeScore = (e) => {
    e.preventDefault();
    const numericScore = Math.min(10, Math.max(1, Number(scoreValue) || 1));

    const alreadyScored = grades.some(
      (g) => g.studentId === selectedStudentId && g.scheduleId === selectedScheduleId
    );
    if (alreadyScored) {
      triggerToast(t.gradeAlreadyScoredError);
      return;
    }

    const studentObj = accounts.find((a) => a.id === selectedStudentId);
    const schedObj = weeklySchedule.find((s) => s.id === selectedScheduleId) || weeklySchedule[0];
    if (!studentObj || !schedObj) return;

    const newRecord = {
      id: `g_${Date.now()}`,
      studentId: studentObj.id,
      studentName: studentObj.name,
      groupId: studentObj.groupId,
      scheduleId: schedObj.id,
      date: new Date().toLocaleDateString(),
      topic: schedObj.topic,
      points: numericScore,
      comment: gradeComment.trim()
    };

    setGrades([newRecord, ...grades]);
    setGradeComment('');
    triggerToast(t.gradeSavedSuccess);
  };

  const handleCreateGroup = (e) => {
    e.preventDefault();
    const cleanName = newGroupName.trim();
    if (!cleanName) return;

    const created = {
      id: `grp_${Date.now()}`,
      name: cleanName,
      teacherName: newGroupTeacher.trim()
    };
    setGroups([...groups, created]);
    setStudentGroupSelect(created.id);
    if (!teacherGroupId) setTeacherGroupId(created.id);
    setNewGroupName('');
    setNewGroupTeacher('');
    triggerToast(t.groupCreatedSuccess);
  };

  const handleAddStudentByAdmin = (e) => {
    e.preventDefault();
    const cleanName = studentNameInput.trim();
    const cleanLogin = studentLoginInput.trim().toLowerCase();
    const cleanPin = studentPinInput.trim();
    if (!cleanName || !cleanLogin || !cleanPin) return;

    const targetGroup = groups.find((g) => g.id === studentGroupSelect) || groups[0];
    const newStudent = {
      id: `stu_${Date.now()}`,
      role: 'student',
      loginId: cleanLogin,
      phone: studentPhoneInput.trim(),
      pin: cleanPin,
      name: cleanName,
      groupId: targetGroup ? targetGroup.id : '',
      group: targetGroup ? targetGroup.name : ''
    };

    setAccounts([...accounts, newStudent]);
    if (!selectedStudentId) setSelectedStudentId(newStudent.id);
    setStudentNameInput('');
    setStudentLoginInput('');
    setStudentPhoneInput('');
    setStudentPinInput('');
    triggerToast(t.studentAddedSuccess);
  };

  const handleReassignStudentGroup = (studentId, newGrpId) => {
    const targetGroup = groups.find((g) => g.id === newGrpId);
    if (!targetGroup) return;

    setAccounts(
      accounts.map((acc) =>
        acc.id === studentId ? { ...acc, groupId: targetGroup.id, group: targetGroup.name } : acc
      )
    );
    triggerToast(t.studentAddedSuccess);
  };

  const handleAddStaffAccount = (e) => {
    e.preventDefault();
    const cleanName = staffNameInput.trim();
    const cleanLogin = staffLoginInput.trim().toLowerCase();
    const cleanPass = staffPassInput.trim();
    if (!cleanName || !cleanLogin || !cleanPass) return;

    const createdStaff = {
      id: `${staffRoleSelect}_${Date.now()}`,
      role: staffRoleSelect,
      loginId: cleanLogin,
      phone: '',
      pin: cleanPass,
      name: cleanName,
      assignedGroupIds: [],
      group: staffRoleSelect === 'admin' ? 'Administration' : 'Teaching Staff'
    };

    setAccounts([...accounts, createdStaff]);
    setStaffNameInput('');
    setStaffLoginInput('');
    setStaffPassInput('');
    triggerToast(t.staffAddedSuccess);
  };

  const handleSaveScheduleItem = (e) => {
    e.preventDefault();
    const cleanTopic = schedTopic.trim();
    if (!cleanTopic) return;

    if (editingScheduleId) {
      setWeeklySchedule(
        weeklySchedule.map((item) =>
          item.id === editingScheduleId
            ? {
                ...item,
                dayKey: schedDayKey,
                time: schedTime.trim(),
                topic: { kk: cleanTopic, ru: cleanTopic, en: cleanTopic },
                group: schedGroupName.trim(),
                teacher: schedTeacherName.trim(),
                isZoom: schedIsZoom
              }
            : item
        )
      );
      setEditingScheduleId(null);
    } else {
      const created = {
        id: `sch_${Date.now()}`,
        dayKey: schedDayKey,
        time: schedTime.trim(),
        topic: { kk: cleanTopic, ru: cleanTopic, en: cleanTopic },
        group: schedGroupName.trim(),
        teacher: schedTeacherName.trim(),
        isZoom: schedIsZoom
      };
      setWeeklySchedule([...weeklySchedule, created]);
      if (!selectedScheduleId) setSelectedScheduleId(created.id);
    }

    setSchedTopic('');
    setSchedTime('');
    setSchedIsZoom(false);
    triggerToast(t.scheduleSavedSuccess);
  };

  const handleEditScheduleClick = (item) => {
    setEditingScheduleId(item.id);
    setSchedDayKey(item.dayKey);
    setSchedTime(item.time);
    setSchedTopic(item.topic[lang]);
    setSchedGroupName(item.group);
    setSchedTeacherName(item.teacher);
    setSchedIsZoom(Boolean(item.isZoom));
  };

  const handleDeleteScheduleItem = (id) => {
    setWeeklySchedule(weeklySchedule.filter((item) => item.id !== id));
    if (editingScheduleId === id) {
      setEditingScheduleId(null);
      setSchedTopic('');
    }
    triggerToast(t.scheduleSavedSuccess);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-900 font-sans flex flex-col items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-800">
          <div className="bg-slate-900 text-white p-5 border-b border-sky-500/30">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <BrandEmblem className="w-10 h-10 shrink-0" />
                <div>
                  <h1 className="font-bold text-lg tracking-tight leading-none">{t.appName}</h1>
                  <p className="text-[11px] text-sky-300 font-medium mt-1">{t.subtitle}</p>
                </div>
              </div>

              <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
                {[
                  { code: 'kk', label: 'ҚАЗ' },
                  { code: 'ru', label: 'РУС' },
                  { code: 'en', label: 'ENG' }
                ].map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setLang(item.code)}
                    className={`px-2 py-1 rounded text-[11px] font-bold transition ${
                      lang === item.code ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800">
              <h2 className="font-bold text-sm text-white">{t.loginWelcomeTitle}</h2>
              <p className="text-xs text-slate-300 mt-1">{t.loginWelcomeSubtitle}</p>
            </div>
          </div>

          <div className="p-5 space-y-4">
            <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
              {[
                { key: 'student', label: t.studentRole },
                { key: 'teacher', label: t.teacherRole },
                { key: 'admin', label: t.adminRole }
              ].map((r) => (
                <button
                  key={r.key}
                  type="button"
                  onClick={() => {
                    setLoginRoleTab(r.key);
                    setLoginIdentifier('');
                    setLoginSecret('');
                    setLoginError('');
                  }}
                  className={`py-2 px-2 rounded-lg text-xs font-bold transition ${
                    loginRoleTab === r.key ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {loginRoleTab === 'student' ? t.phoneOrIdLabel : t.staffLoginLabel}
                </label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={loginIdentifier}
                    onChange={(e) => handleIdentifierChange(e.target.value)}
                    placeholder={loginRoleTab === 'student' ? t.phonePlaceholder : t.staffLoginPlaceholder}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-sm text-slate-900 focus:outline-none focus:border-sky-600 focus:bg-white"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {loginRoleTab === 'student' ? t.pinLabel : t.staffPassLabel}
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="password"
                    value={loginSecret}
                    onChange={(e) => {
                      setLoginError('');
                      setLoginSecret(e.target.value);
                    }}
                    placeholder={t.pinPlaceholder}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-sm font-semibold tracking-wider text-slate-900 focus:outline-none focus:border-sky-600 focus:bg-white"
                  />
                </div>
              </div>

              {loginError && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold p-2.5 rounded-xl flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                  <span>{loginError}</span>
                </div>
              )}

              <label className="flex items-center gap-2 text-xs font-medium text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded border-slate-300 text-sky-600"
                />
                <span>{t.rememberMeLabel}</span>
              </label>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
              >
                <KeyRound className="w-4 h-4 text-sky-400" />
                <span>{t.loginBtn}</span>
              </button>
            </form>

            <div className="text-center pt-1">
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-xs font-semibold text-sky-700 hover:text-sky-900 underline"
              >
                {t.forgotPinLink}
              </button>
            </div>
          </div>
        </div>

        {showForgotModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl border border-slate-200 space-y-3">
              <h3 className="font-bold text-sm text-slate-900">{t.forgotPinModalTitle}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{t.forgotPinModalBody}</p>
              <button
                type="button"
                onClick={() => setShowForgotModal(false)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl"
              >
                {t.forgotPinCloseBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  const isStudent = currentUser.role === 'student';
  const isTeacher = currentUser.role === 'teacher';
  const isAdmin = currentUser.role === 'admin';

  const activeTeacherGroupId = groups.some((g) => g.id === teacherGroupId)
    ? teacherGroupId
    : groups[0]?.id || '';

  const studentsInTeacherGroup = accounts.filter(
    (a) => a.role === 'student' && a.groupId === activeTeacherGroupId
  );

  const activeStudentForTeacher =
    studentsInTeacherGroup.find((s) => s.id === selectedStudentId) || studentsInTeacherGroup[0];

  const myStudentGrades = isStudent ? grades.filter((g) => g.studentId === currentUser.id) : grades;

  const dayKeysOrder = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
  const todayDayKey = dayKeysOrder[new Date().getDay()];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col items-center">
      {showPushBanner && (
        <div className="fixed top-3 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-md bg-slate-900 text-white p-4 rounded-xl shadow-2xl border border-sky-400">
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <BellRing className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-[10px] font-bold tracking-wider text-sky-300 uppercase">
                  {t.pushHeader}
                </p>
                <p className="text-xs font-semibold leading-snug mt-0.5">{t.pushBody}</p>
              </div>
            </div>
            <button
              onClick={() => setShowPushBanner(false)}
              className="text-slate-400 hover:text-white text-xs font-bold px-1"
            >
              ✕
            </button>
          </div>
          {zoomLink && (
            <div className="mt-3 flex justify-end">
              <a
                href={zoomLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault();
                  setShowPushBanner(false);
                  triggerToast(t.zoomJoinedToast);
                }}
                className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs px-3.5 py-1.5 rounded-lg flex items-center gap-1.5"
              >
                <Video className="w-3.5 h-3.5" />
                {t.pushJoinBtn}
              </a>
            </div>
          )}
        </div>
      )}

      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white border border-sky-400/50 text-xs font-semibold px-4 py-2.5 rounded-xl shadow-lg">
          {toastMessage}
        </div>
      )}

      <div className="w-full max-w-md min-h-screen bg-white shadow-xl flex flex-col justify-between border-x border-slate-200">
        <header className="bg-slate-900 text-white p-4 border-b border-slate-800">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <BrandEmblem className="w-9 h-9 shrink-0" />
              <div>
                <h1 className="font-bold text-base tracking-tight leading-none">{t.appName}</h1>
                <p className="text-[10px] text-sky-300 font-medium mt-1">{t.subtitle}</p>
              </div>
            </div>

            <div className="flex items-center bg-slate-800 p-1 rounded-lg border border-slate-700">
              {[
                { code: 'kk', label: 'ҚАЗ' },
                { code: 'ru', label: 'РУС' },
                { code: 'en', label: 'ENG' }
              ].map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLang(item.code)}
                  className={`px-2 py-0.5 rounded text-[10px] font-bold transition ${
                    lang === item.code ? 'bg-sky-500 text-slate-950' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{currentUser.name}</p>
              <p className="text-[10px] text-sky-200 truncate">{currentUser.group}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold px-2.5 py-1.5 rounded-lg flex items-center gap-1.5 shrink-0"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.logoutBtn}</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 space-y-4 overflow-y-auto pb-24">
          {isStudent && notifPermission === 'prompt' && (
            <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 flex items-start gap-3">
              <Bell className="w-5 h-5 text-sky-700 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-bold text-xs text-slate-900">{t.notifTitle}</h3>
                <p className="text-[11px] text-slate-600 mt-0.5">{t.notifDesc}</p>
                <div className="mt-2 flex items-center gap-2">
                  <button
                    onClick={handleRequestNotifications}
                    className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-1.5 rounded-lg"
                  >
                    {t.notifAllowBtn}
                  </button>
                  <button
                    onClick={() => setNotifPermission('dismissed')}
                    className="text-slate-500 hover:text-slate-800 text-xs font-semibold px-2 py-1.5"
                  >
                    {t.notifLaterBtn}
                  </button>
                </div>
              </div>
            </div>
          )}

          {isStudent && studentTab === 'schedule' && (
            <div className="space-y-4">
              <div className="bg-slate-900 text-white rounded-2xl p-4 border border-sky-500/30 shadow-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-sky-500 text-slate-950 text-[10px] font-bold px-2.5 py-0.5 rounded uppercase">
                    {t.fridayClubBadge}
                  </span>
                  <span className="text-[10px] text-sky-200 flex items-center gap-1">
                    <Bell className="w-3 h-3 text-sky-400" />
                    {t.notifEnabledBadge}
                  </span>
                </div>

                <h2 className="text-base font-bold mt-2.5">{movieTitle[lang]}</h2>
                <p className="text-xs text-slate-300 mt-1 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  {t.fridayTime}
                </p>

                <div className="mt-3 bg-slate-800/90 rounded-xl px-3 py-2 flex items-center justify-between border border-slate-700">
                  <span className="text-[11px] text-slate-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-sky-400" />
                    {t.countdownLabel}
                  </span>
                  <span className="font-mono font-bold text-xs text-sky-300">{t.countdownValue}</span>
                </div>

                <div className="mt-3 flex flex-col sm:flex-row gap-2">
                  <a
                    href={zoomLink || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => {
                      e.preventDefault();
                      triggerToast(t.zoomJoinedToast);
                    }}
                    className="flex-1 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs py-2.5 px-3.5 rounded-xl flex items-center justify-center gap-1.5"
                  >
                    <Video className="w-4 h-4" />
                    {t.joinZoomBtn}
                  </a>
                  <button
                    onClick={triggerSimulatedPush}
                    className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 font-semibold text-xs py-2.5 px-3 rounded-xl flex items-center justify-center gap-1.5"
                  >
                    <BellRing className="w-3.5 h-3.5 text-sky-400" />
                    <span>{t.notifTestBtn}</span>
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-sky-700" />
                    {t.weeklyScheduleTitle}
                  </h3>
                  <span className="text-[10px] font-semibold bg-sky-50 text-sky-800 border border-sky-200 px-2 py-0.5 rounded">
                    {t.savedOnceBadge}
                  </span>
                </div>

                {weeklySchedule.length === 0 ? (
                  <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center text-xs text-slate-500">
                    {t.noGradesYet}
                  </div>
                ) : (
                  <div className="space-y-2">
                    {weeklySchedule.map((item) => {
                      const isToday = item.dayKey === todayDayKey;
                      return (
                        <div
                          key={item.id}
                          className={`p-3 rounded-xl border ${
                            isToday ? 'bg-sky-50/70 border-sky-300' : 'bg-white border-slate-200'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                              <span className="text-[11px] font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded">
                                {t.daysOfWeek[item.dayKey]} • {item.time}
                              </span>
                              {isToday && (
                                <span className="text-[10px] font-bold bg-sky-600 text-white px-1.5 py-0.5 rounded">
                                  {t.todayBadge}
                                </span>
                              )}
                            </div>
                            <span className="text-[10px] font-semibold text-slate-500">{item.group}</span>
                          </div>
                          <p className="font-bold text-slate-900 text-xs mt-1.5">{item.topic[lang]}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[11px] text-slate-600 flex items-center gap-1">
                              <UserCheck className="w-3.5 h-3.5 text-sky-700" />
                              {item.teacher}
                            </span>
                            {item.isZoom && (
                              <span className="text-[10px] font-bold text-sky-700 bg-sky-100 px-2 py-0.5 rounded">
                                {t.zoomClassTag}
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {isStudent && studentTab === 'grades' && (
            <div className="space-y-3">
              <div className="bg-slate-900 text-white rounded-xl p-3.5 flex items-center justify-between">
                <div>
                  <h2 className="text-xs font-bold uppercase tracking-wide">{t.dailyGradesTitle}</h2>
                  <p className="text-[11px] text-sky-300 mt-0.5">{t.gradeScaleLabel}</p>
                </div>
                <span className="text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-400/40 px-2.5 py-1 rounded-lg">
                  {myStudentGrades.reduce((sum, g) => sum + g.points, 0)} {t.ptsUnit}
                </span>
              </div>

              {myStudentGrades.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 text-center text-xs text-slate-500">
                  {t.noGradesYet}
                </div>
              ) : (
                <div className="space-y-2">
                  {myStudentGrades.map((g) => (
                    <div
                      key={g.id}
                      className="bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold text-slate-400">{g.date}</p>
                        <p className="text-xs font-bold text-slate-900 truncate mt-0.5">{g.topic[lang]}</p>
                        {g.comment && <p className="text-[11px] text-slate-600 mt-1">{g.comment}</p>}
                      </div>
                      <div className="bg-sky-50 border border-sky-200 rounded-xl px-3 py-2 text-center shrink-0">
                        <span className="text-base font-bold text-slate-900">{g.points}</span>
                        <span className="text-[10px] font-bold text-sky-800 block">/ 10</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {isStudent && studentTab === 'assistant' && (
            <div className="space-y-3">
              <div className="bg-slate-900 text-white rounded-xl p-3.5 border border-slate-800">
                <div className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-sky-400 shrink-0" />
                  <div>
                    <h2 className="text-xs font-bold">{t.robbyTitle}</h2>
                    <p className="text-[11px] text-slate-300 mt-0.5">{t.robbySubtitle}</p>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-[10px] font-bold text-slate-500 uppercase mb-1.5">
                  {t.robbyQuickPrompts}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {[t.robbyPromptSchedule, t.robbyPromptGrades, t.robbyPromptZoom].map((qp) => (
                    <button
                      key={qp}
                      type="button"
                      onClick={() => handleQuickPrompt(qp)}
                      className="text-[11px] font-semibold bg-sky-50 hover:bg-sky-100 text-sky-900 border border-sky-200 px-2.5 py-1 rounded-lg"
                    >
                      {qp}
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2.5 max-h-64 overflow-y-auto">
                {robbyMessages.map((m) => (
                  <div
                    key={m.id}
                    className={`p-2.5 rounded-xl text-xs whitespace-pre-line leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-slate-900 text-white ml-6'
                        : 'bg-white border border-slate-200 text-slate-800 mr-4'
                    }`}
                  >
                    {m.text}
                  </div>
                ))}
              </div>

              <form onSubmit={handleRobbySubmit} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={robbyInput}
                    onChange={(e) => setRobbyInput(e.target.value)}
                    placeholder={t.robbyPlaceholder}
                    className="w-full bg-white border border-slate-300 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:border-sky-600"
                  />
                </div>
                <button
                  type="submit"
                  className="bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs px-3.5 py-2 rounded-xl flex items-center gap-1"
                >
                  <Send className="w-3.5 h-3.5 text-sky-400" />
                  <span>{t.robbySendBtn}</span>
                </button>
              </form>
            </div>
          )}

          {isTeacher && (
            <div className="space-y-4">
              <div className="bg-slate-900 text-white px-4 py-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-sky-400" />
                  <span className="text-xs font-bold">{t.teacherPanelTitle}</span>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    {t.selectGroupLabel}
                  </label>
                  {groups.length === 0 ? (
                    <p className="text-xs text-slate-500">{t.noStudentsInGroup}</p>
                  ) : (
                    <div className="flex flex-wrap gap-1.5">
                      {groups.map((g) => (
                        <button
                          key={g.id}
                          type="button"
                          onClick={() => {
                            setTeacherGroupId(g.id);
                            const firstInGrp = accounts.find((a) => a.role === 'student' && a.groupId === g.id);
                            setSelectedStudentId(firstInGrp?.id || '');
                          }}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                            activeTeacherGroupId === g.id
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-slate-50 text-slate-700 border-slate-200'
                          }`}
                        >
                          {g.name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-[11px] font-bold text-slate-500 uppercase mb-1.5">
                    {t.teacherAllStudentsLabel} ({studentsInTeacherGroup.length})
                  </p>
                  {studentsInTeacherGroup.length === 0 ? (
                    <p className="text-xs text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-3">
                      {t.noStudentsInGroup}
                    </p>
                  ) : (
                    <div className="space-y-1.5">
                      {studentsInTeacherGroup.map((st) => {
                        const stScoreRecord = grades.find(
                          (g) => g.studentId === st.id && g.scheduleId === selectedScheduleId
                        );
                        const isSelected = activeStudentForTeacher?.id === st.id;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => setSelectedStudentId(st.id)}
                            className={`w-full px-3 py-2 rounded-xl border text-left flex items-center justify-between transition ${
                              isSelected ? 'bg-sky-50 border-sky-500' : 'bg-slate-50 border-slate-200 hover:bg-white'
                            }`}
                          >
                            <div>
                              <p className="text-xs font-bold text-slate-900">{st.name}</p>
                              <p className="text-[10px] text-slate-500">
                                {t.groupLabel}: {st.group}
                              </p>
                            </div>
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-800">
                              {stScoreRecord ? `${stScoreRecord.points}/10` : '— / 10'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              <form
                onSubmit={handleTeacherSaveOneTimeScore}
                className="bg-white border border-slate-200 rounded-xl p-4 space-y-3"
              >
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.scheduleSlotLabel}
                  </label>
                  <select
                    value={selectedScheduleId}
                    onChange={(e) => setSelectedScheduleId(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900"
                  >
                    {weeklySchedule.map((sch) => (
                      <option key={sch.id} value={sch.id}>
                        {t.daysOfWeek[sch.dayKey]} ({sch.time}) — {sch.topic[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.gradeScoreLabel}
                  </label>
                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setScoreValue(num)}
                        className={`py-2 rounded-lg text-xs font-bold border transition ${
                          scoreValue === num
                            ? 'bg-slate-900 text-white border-slate-900'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-sky-50'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t.gradeNoteLabel}
                  </label>
                  <input
                    type="text"
                    value={gradeComment}
                    onChange={(e) => setGradeComment(e.target.value)}
                    placeholder={t.gradeNotePlaceholder}
                    className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs py-3 rounded-xl flex items-center justify-center gap-1.5 transition"
                >
                  <Check className="w-4 h-4" />
                  <span>{t.saveGradeBtn}</span>
                </button>
              </form>
            </div>
          )}

          {isAdmin && (
            <div className="space-y-4">
              <div className="bg-slate-900 text-white px-4 py-3 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-sky-400" />
                  <span className="text-xs font-bold">{t.adminPanelTitle}</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200">
                <button
                  type="button"
                  onClick={() => setAdminTab('groups')}
                  className={`py-2 px-1 rounded-lg text-[11px] font-bold transition ${
                    adminTab === 'groups' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.adminTabGroups}
                </button>
                <button
                  type="button"
                  onClick={() => setAdminTab('schedule')}
                  className={`py-2 px-1 rounded-lg text-[11px] font-bold transition ${
                    adminTab === 'schedule' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.adminTabSchedule}
                </button>
                <button
                  type="button"
                  onClick={() => setAdminTab('staff')}
                  className={`py-2 px-1 rounded-lg text-[11px] font-bold transition ${
                    adminTab === 'staff' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {t.adminTabStaff}
                </button>
              </div>

              {adminTab === 'groups' && (
                <>
                  <form
                    onSubmit={handleCreateGroup}
                    className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5"
                  >
                    <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <FolderPlus className="w-4 h-4 text-sky-700" />
                      {t.createGroupTitle}
                    </h3>
                    <input
                      type="text"
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      placeholder={t.groupNamePlaceholder}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                    />
                    <input
                      type="text"
                      value={newGroupTeacher}
                      onChange={(e) => setNewGroupTeacher(e.target.value)}
                      placeholder={t.teacherNameInputLabel}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                    />
                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4 text-sky-400" />
                      <span>{t.createGroupBtn}</span>
                    </button>
                  </form>

                  <form
                    onSubmit={handleAddStudentByAdmin}
                    className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5"
                  >
                    <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <UserPlus className="w-4 h-4 text-sky-700" />
                      {t.addStudentTitle}
                    </h3>
                    <input
                      type="text"
                      value={studentNameInput}
                      onChange={(e) => setStudentNameInput(e.target.value)}
                      placeholder={t.studentFullNamePlaceholder}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                    />
                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="text"
                        value={studentLoginInput}
                        onChange={(e) => setStudentLoginInput(e.target.value)}
                        placeholder={t.studentLoginPlaceholder}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                      />
                      <input
                        type="text"
                        value={studentPinInput}
                        onChange={(e) => setStudentPinInput(e.target.value)}
                        placeholder={t.studentPinPlaceholder}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                      />
                    </div>
                    <input
                      type="text"
                      value={studentPhoneInput}
                      onChange={(e) => setStudentPhoneInput(e.target.value)}
                      placeholder={t.studentPhonePlaceholder}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900"
                    />
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        {t.assignGroupLabel}
                      </label>
                      <select
                        value={studentGroupSelect}
                        onChange={(e) => setStudentGroupSelect(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold text-slate-900"
                      >
                        {groups.map((g) => (
                          <option key={g.id} value={g.id}>
                            {g.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Check className="w-4 h-4" />
                      <span>{t.addStudentBtn}</span>
                    </button>
                  </form>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                    <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Layers className="w-4 h-4 text-sky-700" />
                      {t.teacherAllStudentsLabel}
                    </h3>
                    {groups.map((grp) => {
                      const grpStudents = accounts.filter(
                        (a) => a.role === 'student' && a.groupId === grp.id
                      );
                      return (
                        <div
                          key={grp.id}
                          className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-2"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-slate-900">{grp.name}</span>
                            <span className="text-[10px] font-semibold text-slate-500">
                              {grpStudents.length}
                            </span>
                          </div>
                          {grpStudents.map((st) => (
                            <div
                              key={st.id}
                              className="bg-white border border-slate-200 rounded-lg p-2 flex items-center justify-between gap-2"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-slate-900 truncate">{st.name}</p>
                                <p className="text-[10px] font-mono text-slate-500 truncate">
                                  {st.loginId} / PIN: {st.pin}
                                </p>
                              </div>
                              <select
                                value={st.groupId}
                                onChange={(e) => handleReassignStudentGroup(st.id, e.target.value)}
                                aria-label={t.moveStudentGroupLabel}
                                className="bg-slate-50 border border-slate-300 rounded-lg px-2 py-1 text-[10px] font-semibold text-slate-800"
                              >
                                {groups.map((targetG) => (
                                  <option key={targetG.id} value={targetG.id}>
                                    {targetG.name}
                                  </option>
                                ))}
                              </select>
                            </div>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                </>
              )}

              {adminTab === 'schedule' && (
                <>
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                    <div>
                      <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-sky-700" />
                        {t.scheduleManagerTitle}
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">{t.scheduleManagerHint}</p>
                    </div>

                    <div className="space-y-2">
                      {weeklySchedule.map((item) => (
                        <div
                          key={item.id}
                          className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <p className="text-[11px] font-bold text-slate-900">
                              {t.daysOfWeek[item.dayKey]} • {item.time}
                            </p>
                            <p className="text-xs text-slate-700 truncate">{item.topic[lang]}</p>
                            <p className="text-[10px] text-slate-500 truncate">
                              {item.group} • {item.teacher}
                            </p>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleEditScheduleClick(item)}
                              className="p-1.5 text-slate-600 hover:text-sky-700 rounded-lg"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteScheduleItem(item.id)}
                              className="p-1.5 text-slate-600 hover:text-red-600 rounded-lg"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form onSubmit={handleSaveScheduleItem} className="pt-2 border-t border-slate-200 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            {t.daySelectLabel}
                          </label>
                          <select
                            value={schedDayKey}
                            onChange={(e) => setSchedDayKey(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-xs font-semibold"
                          >
                            {Object.entries(t.daysOfWeek).map(([key, label]) => (
                              <option key={key} value={key}>
                                {label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            {t.timeInputLabel}
                          </label>
                          <input
                            type="text"
                            value={schedTime}
                            onChange={(e) => setSchedTime(e.target.value)}
                            placeholder="15:30 - 16:30"
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-xs font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 mb-1">
                          {t.classTitleInputLabel}
                        </label>
                        <input
                          type="text"
                          value={schedTopic}
                          onChange={(e) => setSchedTopic(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            {t.groupLabel}
                          </label>
                          <input
                            type="text"
                            value={schedGroupName}
                            onChange={(e) => setSchedGroupName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] font-bold text-slate-600 mb-1">
                            {t.teacherNameInputLabel}
                          </label>
                          <input
                            type="text"
                            value={schedTeacherName}
                            onChange={(e) => setSchedTeacherName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded-xl px-2.5 py-2 text-xs"
                          />
                        </div>
                      </div>

                      <label className="flex items-center gap-2 text-xs font-semibold text-slate-700 cursor-pointer pt-1">
                        <input
                          type="checkbox"
                          checked={schedIsZoom}
                          onChange={(e) => setSchedIsZoom(e.target.checked)}
                          className="rounded border-slate-300 text-sky-600"
                        />
                        <span>{t.isZoomCheckbox}</span>
                      </label>

                      <button
                        type="submit"
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                      >
                        <Check className="w-4 h-4 text-sky-400" />
                        <span>{editingScheduleId ? t.updateScheduleBtn : t.addScheduleBtn}</span>
                      </button>
                    </form>
                  </div>

                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3">
                    <h3 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Video className="w-4 h-4 text-sky-700" />
                      {t.zoomManagerTitle}
                    </h3>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        {t.movieTitleInputLabel}
                      </label>
                      <input
                        type="text"
                        value={movieTitle[lang]}
                        onChange={(e) => setMovieTitle({ ...movieTitle, [lang]: e.target.value })}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        {t.zoomLinkInputLabel}
                      </label>
                      <input
                        type="text"
                        value={zoomLink}
                        onChange={(e) => setZoomLink(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-mono"
                      />
                    </div>
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-xs font-semibold text-slate-700">{t.autoReminderToggle}</span>
                      <button
                        type="button"
                        onClick={() => setAutoReminder30Min(!autoReminder30Min)}
                        className={`w-11 h-6 rounded-full transition p-0.5 ${
                          autoReminder30Min ? 'bg-sky-600' : 'bg-slate-300'
                        }`}
                      >
                        <div
                          className={`w-5 h-5 bg-white rounded-full transition-transform ${
                            autoReminder30Min ? 'translate-x-5' : 'translate-x-0'
                          }`}
                        />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={triggerSimulatedPush}
                      className="w-full bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <BellRing className="w-4 h-4" />
                      <span>{t.sendTestPushAdminBtn}</span>
                    </button>
                  </div>
                </>
              )}

              {adminTab === 'staff' && (
                <div className="space-y-4">
                  <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5">
                    <h3 className="text-xs font-bold text-slate-900">{t.staffAccountsTitle}</h3>
                    <div className="space-y-2">
                      {accounts
                        .filter((a) => a.role === 'admin' || a.role === 'teacher')
                        .map((stf) => (
                          <div
                            key={stf.id}
                            className="bg-slate-50 border border-slate-200 rounded-xl p-2.5 flex items-center justify-between"
                          >
                            <div className="min-w-0">
                              <p className="text-xs font-bold text-slate-900 truncate">{stf.name}</p>
                              <p className="text-[10px] font-mono text-slate-500 truncate">{stf.loginId}</p>
                            </div>
                            <span className="text-[10px] font-bold uppercase bg-white border border-slate-200 text-slate-800 px-2 py-0.5 rounded">
                              {stf.role === 'admin' ? t.adminRole : t.teacherRole}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                  <form
                    onSubmit={handleAddStaffAccount}
                    className="bg-white border border-slate-200 rounded-xl p-4 space-y-2.5"
                  >
                    <h3 className="text-xs font-bold text-slate-900">{t.addStaffBtn}</h3>
                    <input
                      type="text"
                      value={staffNameInput}
                      onChange={(e) => setStaffNameInput(e.target.value)}
                      placeholder={t.staffNamePlaceholder}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      type="text"
                      value={staffLoginInput}
                      onChange={(e) => setStaffLoginInput(e.target.value)}
                      placeholder={t.staffEmailPlaceholder}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                    <input
                      type="password"
                      value={staffPassInput}
                      onChange={(e) => setStaffPassInput(e.target.value)}
                      placeholder={t.staffPasswordPlaceholder}
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs"
                    />
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">
                        {t.staffRoleLabel}
                      </label>
                      <select
                        value={staffRoleSelect}
                        onChange={(e) => setStaffRoleSelect(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-semibold"
                      >
                        <option value="teacher">{t.teacherRole}</option>
                        <option value="admin">{t.adminRole}</option>
                      </select>
                    </div>
                    <button
                      type="submit"
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl flex items-center justify-center gap-1.5"
                    >
                      <Plus className="w-4 h-4 text-sky-400" />
                      <span>{t.addStaffBtn}</span>
                    </button>
                  </form>
                </div>
              )}
            </div>
          )}
        </main>

        {isStudent && (
          <nav className="sticky bottom-0 z-30 bg-white border-t border-slate-200 px-3 py-2 flex items-center justify-around">
            {[
              { key: 'schedule', icon: Calendar, label: t.tabSchedule },
              { key: 'grades', icon: BookOpen, label: t.tabGrades },
              { key: 'assistant', icon: Bot, label: t.tabAssistant }
            ].map((tab) => {
              const IconComp = tab.icon;
              const active = studentTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setStudentTab(tab.key)}
                  className={`flex flex-col items-center gap-1 px-4 py-1.5 rounded-xl transition ${
                    active ? 'bg-slate-900 text-white font-bold' : 'text-slate-500 hover:text-slate-900 font-medium'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${active ? 'text-sky-400' : ''}`} />
                  <span className="text-[10px]">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}