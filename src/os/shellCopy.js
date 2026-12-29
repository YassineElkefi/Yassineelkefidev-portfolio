import { useTranslation } from 'react-i18next'
import { useTheme } from '../context/ThemeContext'

/* Shell-only copy for the non-candy desktop skins.
   App contents keep their original translations untouched. */
const PRO_COPY = {
  en: {
    apps: {
      about: 'About',
      projects: 'Projects',
      experience: 'Experience',
      technology: 'Tech Stack',
      terminal: 'Terminal',
      contact: 'Contact',
      resume: 'Resume',
      settings: 'Settings',
    },
    boot: {
      subtitle: '2.0 · SYSTEM BUILD',
      step_1: 'Initializing workspace',
      step_2: 'Indexing 20+ projects',
      step_3: 'Mounting applications',
      step_4: 'Calibrating interface',
      step_5: 'System ready',
      ready: 'SYSTEM ONLINE',
      skip: 'Skip boot',
    },
    welcome: {
      badge: 'YASSINE ELKEFI',
      available: 'Available for opportunities',
      eyebrow: 'YASSINE.OS 2.0 / PORTFOLIO SYSTEM',
      title: 'Welcome to the',
      title_accent: 'workspace.',
      subtitle: 'A direct tour of my work, stack, and experience. Open a module to begin.',
      enter: 'Enter Desktop',
      explore: 'Browse Projects',
      download: 'Download CV',
      quick_launch: 'Quick launch',
    },
    desktop: {
      profile: 'PROFILE',
      greeting: 'Yassine Elkefi',
      currently: 'Building reliable web & mobile products.',
      say_hi: 'Get in touch',
      no_notifications: 'No new notifications.',
      opened_notice: '{{app}} launched',
    },
    command: {
      palette: 'Command palette',
      search: 'Type an application name...',
      no_results: 'No matching applications',
      enter: 'Application',
      navigate: 'to navigate',
      open: 'to open',
    },
  },
  fr: {
    apps: {
      about: 'À propos',
      projects: 'Projets',
      experience: 'Expérience',
      technology: 'Stack technique',
      terminal: 'Terminal',
      contact: 'Contact',
      resume: 'CV',
      settings: 'Réglages',
    },
    boot: {
      subtitle: '2.0 · BUILD SYSTÈME',
      step_1: 'Initialisation de l’espace',
      step_2: 'Indexation de 20+ projets',
      step_3: 'Montage des applications',
      step_4: 'Calibration de l’interface',
      step_5: 'Système prêt',
      ready: 'SYSTÈME EN LIGNE',
      skip: 'Passer le démarrage',
    },
    welcome: {
      badge: 'YASSINE ELKEFI',
      available: 'Disponible pour de nouvelles opportunités',
      eyebrow: 'YASSINE.OS 2.0 / SYSTÈME PORTFOLIO',
      title: 'Bienvenue dans le',
      title_accent: 'poste de travail.',
      subtitle: 'Un parcours direct de mes projets, ma stack et mon expérience. Ouvre un module pour commencer.',
      enter: 'Entrer sur le bureau',
      explore: 'Voir les projets',
      download: 'Télécharger le CV',
      quick_launch: 'Lancement rapide',
    },
    desktop: {
      profile: 'PROFIL',
      greeting: 'Yassine Elkefi',
      currently: 'Je construis des produits web et mobiles fiables.',
      say_hi: 'Me contacter',
      no_notifications: 'Aucune nouvelle notification.',
      opened_notice: '{{app}} lancé',
    },
    command: {
      palette: 'Palette de commandes',
      search: 'Saisir un nom d’application...',
      no_results: 'Aucune application correspondante',
      enter: 'Application',
      navigate: 'pour naviguer',
      open: 'pour ouvrir',
    },
  },
  ar: {
    apps: {
      about: 'نبذة عني',
      projects: 'المشاريع',
      experience: 'الخبرة',
      technology: 'التقنيات',
      terminal: 'الطرفية',
      contact: 'التواصل',
      resume: 'السيرة الذاتية',
      settings: 'الإعدادات',
    },
    boot: {
      subtitle: '2.0 · إصدار النظام',
      step_1: 'تهيئة مساحة العمل',
      step_2: 'فهرسة أكثر من 20 مشروعاً',
      step_3: 'تحميل التطبيقات',
      step_4: 'معايرة الواجهة',
      step_5: 'النظام جاهز',
      ready: 'النظام متصل',
      skip: 'تخطي البدء',
    },
    welcome: {
      badge: 'ياسين الكافي',
      available: 'متاح للفرص المهنية',
      eyebrow: 'YASSINE.OS 2.0 / نظام المعرض',
      title: 'مرحباً بك في',
      title_accent: 'مساحة العمل.',
      subtitle: 'جولة مباشرة في مشاريعي وتقنياتي وخبرتي. افتح أي وحدة للبدء.',
      enter: 'ادخل إلى المكتب',
      explore: 'تصفح المشاريع',
      download: 'تحميل السيرة',
      quick_launch: 'تشغيل سريع',
    },
    desktop: {
      profile: 'الملف الشخصي',
      greeting: 'ياسين الكافي',
      currently: 'أبني منتجات ويب وتطبيقات محمولة موثوقة.',
      say_hi: 'تواصل معي',
      no_notifications: 'لا توجد إشعارات جديدة.',
      opened_notice: 'تم فتح {{app}}',
    },
    command: {
      palette: 'لوحة الأوامر',
      search: 'اكتب اسم التطبيق...',
      no_results: 'لا توجد تطبيقات مطابقة',
      enter: 'تطبيق',
      navigate: 'للتنقل',
      open: 'للفتح',
    },
  },
}

const SKIN_FLAVORS = {
  field: {
    en: { subtitle: '2.0 · FIELD SYSTEM', eyebrow: 'YASSINE.OS / FIELD DECK 01', title_accent: 'field station.', ready: 'ALL SYSTEMS GREEN' },
    fr: { subtitle: '2.0 · SYSTÈME TERRAIN', eyebrow: 'YASSINE.OS / POSTE DE TERRAIN 01', title_accent: 'poste de terrain.', ready: 'TOUS LES SYSTÈMES OK' },
    ar: { subtitle: '2.0 · نظام الميدان', eyebrow: 'YASSINE.OS / منصة الميدان 01', title_accent: 'محطة العمل.', ready: 'جميع الأنظمة جاهزة' },
  },
  monolith: {
    en: { subtitle: '2.0 · EDITION 01', eyebrow: 'YASSINE.OS / INDEX 01 — 2026', title_accent: 'studio index.', ready: 'READY' },
    fr: { subtitle: '2.0 · ÉDITION 01', eyebrow: 'YASSINE.OS / INDEX 01 — 2026', title_accent: 'index du studio.', ready: 'PRÊT' },
    ar: { subtitle: '2.0 · الإصدار 01', eyebrow: 'YASSINE.OS / الفهرس 01 — 2026', title_accent: 'فهرس الأعمال.', ready: 'جاهز' },
  },
  cockpit: {
    en: { subtitle: '2.0 · FLIGHT DECK', eyebrow: 'YASSINE.OS / COCKPIT · SYS ONLINE', title_accent: 'control deck.', ready: 'CLEARED FOR ENTRY' },
    fr: { subtitle: '2.0 · POSTE DE PILOTAGE', eyebrow: 'YASSINE.OS / COCKPIT · SYS ONLINE', title_accent: 'poste de contrôle.', ready: 'ACCÈS AUTORISÉ' },
    ar: { subtitle: '2.0 · قمرة القيادة', eyebrow: 'YASSINE.OS / قمرة القيادة · متصل', title_accent: 'لوحة التحكم.', ready: 'جاهز للدخول' },
  },
  phosphor: {
    en: { subtitle: '2.0 · TERMINAL BUILD 84', eyebrow: 'YASSINE.OS / TTY1 · SESSION ACTIVE', title_accent: 'mainframe.', ready: 'POST COMPLETE · READY' },
    fr: { subtitle: '2.0 · BUILD TERMINAL 84', eyebrow: 'YASSINE.OS / TTY1 · SESSION ACTIVE', title_accent: 'système central.', ready: 'POST TERMINÉ · PRÊT' },
    ar: { subtitle: '2.0 · بناء الطرفية 84', eyebrow: 'YASSINE.OS / TTY1 · الجلسة نشطة', title_accent: 'النظام الرئيسي.', ready: 'اكتمل الفحص · جاهز' },
  },
}

export const SKIN_LIST = [
  { id: 'field', labelKey: 'os.skins.field', noteKey: 'os.skins.field_note' },
  { id: 'monolith', labelKey: 'os.skins.monolith', noteKey: 'os.skins.monolith_note' },
  { id: 'cockpit', labelKey: 'os.skins.cockpit', noteKey: 'os.skins.cockpit_note' },
  { id: 'phosphor', labelKey: 'os.skins.phosphor', noteKey: 'os.skins.phosphor_note' },
  { id: 'candy', labelKey: 'os.skins.candy', noteKey: 'os.skins.candy_note' },
]

const getLang = (i18n) => (i18n.resolvedLanguage || i18n.language || 'en').slice(0, 2)

export const useShellCopy = () => {
  const { t, i18n } = useTranslation()
  const { osSkin } = useTheme()
  const lang = getLang(i18n)

  if (osSkin === 'candy') {
    return {
      skin: 'candy',
      appLabel: (id) => t(`os.apps.${id}`),
      boot: {
        title: t('os.boot.title'),
        subtitle: t('os.boot.subtitle'),
        steps: [1, 2, 3, 4, 5].map((index) => t(`os.boot.step_${index}`)),
        ready: t('os.boot.ready'),
        skip: t('os.boot.skip'),
      },
      welcome: {
        badge: t('os.welcome.badge'),
        available: t('os.welcome.available'),
        eyebrow: t('os.welcome.eyebrow'),
        title: t('os.welcome.title'),
        titleAccent: t('os.welcome.title_accent'),
        role: t('os.welcome.role'),
        subtitle: t('os.welcome.subtitle'),
        enter: t('os.welcome.enter'),
        explore: t('os.welcome.explore'),
        download: t('os.welcome.download'),
        quickLaunch: t('os.welcome.quick_launch'),
      },
      desktop: {
        profile: t('os.desktop.profile'),
        greeting: t('os.desktop.greeting'),
        currently: t('os.desktop.currently'),
        sayHi: t('os.desktop.say_hi'),
        noNotifications: t('os.desktop.no_notifications'),
        openedNotice: (app) => t('os.desktop.opened_notice', { app }),
      },
      command: {
        palette: t('os.command.palette'),
        search: t('os.command.search'),
        noResults: t('os.command.no_results'),
        enter: t('os.command.enter'),
        navigate: t('os.command.navigate'),
        open: t('os.command.open'),
      },
    }
  }

  const pro = PRO_COPY[lang] || PRO_COPY.en
  const flavor = (SKIN_FLAVORS[osSkin] || {})[lang] || (SKIN_FLAVORS[osSkin] || {}).en || {}

  return {
    skin: osSkin,
    appLabel: (id) => pro.apps[id] || t(`os.apps.${id}`),
    boot: {
      title: t('os.boot.title'),
      subtitle: flavor.subtitle || pro.boot.subtitle,
      steps: [1, 2, 3, 4, 5].map((index) => pro.boot[`step_${index}`]),
      ready: flavor.ready || pro.boot.ready,
      skip: pro.boot.skip,
    },
    welcome: {
      badge: pro.welcome.badge,
      available: pro.welcome.available,
      eyebrow: flavor.eyebrow || pro.welcome.eyebrow,
      title: pro.welcome.title,
      titleAccent: flavor.title_accent || pro.welcome.title_accent,
      role: t('os.welcome.role'),
      subtitle: pro.welcome.subtitle,
      enter: pro.welcome.enter,
      explore: pro.welcome.explore,
      download: pro.welcome.download,
      quickLaunch: pro.welcome.quick_launch,
    },
    desktop: {
      profile: pro.desktop.profile,
      greeting: pro.desktop.greeting,
      currently: pro.desktop.currently,
      sayHi: pro.desktop.say_hi,
      noNotifications: pro.desktop.no_notifications,
      openedNotice: (app) => pro.desktop.opened_notice.replace('{{app}}', app),
    },
    command: pro.command,
  }
}
