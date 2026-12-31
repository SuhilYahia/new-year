import type { LetterParagraph, SceneMeta } from '../types/experience';

/**
 * Centralized personalized Arabic content for the 2027 New Year gift.
 * Do NOT modify the verbatim personal letter text.
 */
export const GIFT_CONTENT = {
  recipientName: 'سعاد محمد حسن',
  senderName: 'ابنكِ سهيل',
  senderSignature: 'ابنكِ سهيل ❤️',
  senderPlain: 'ابنك سهيل',
  year: '2027',
  occasionTitle: 'إلى أمي الغالية',
  pageTitle: 'هدية خاصة — 2027',

  scenesMeta: [
    { index: 0, id: 'awakening', labelAr: 'الاستيقاظ' },
    { index: 1, id: 'name-reveal', labelAr: 'الاسم' },
    { index: 2, id: 'rose-garden', labelAr: 'الحديقة' },
    { index: 3, id: 'bouquet', labelAr: 'الباقة' },
    { index: 4, id: 'envelope', labelAr: 'المظروف' },
    { index: 5, id: 'personal-letter', labelAr: 'الرسالة' },
    { index: 6, id: 'finale', labelAr: 'الختام' },
  ] as readonly SceneMeta[],

  awakening: {
    lineOne: 'هناك هدايا لا تُشترى، ومشاعر لا تختصرها الكلمات...',
    lineTwo: 'وهذه هديتي لأغلى إنسانة في حياتي.',
    cta: 'ابدئي الرحلة يا أمي',
    skipToLetter: 'انتقلي للرسالة مباشرة',
    audioHint: 'يُنصح بتشغيل الصوت لتجربة أكثر دفئًا',
  },

  nameReveal: {
    eyebrow: 'إهداءٌ خاص لعام 2027',
    name: 'سعاد محمد حسن',
    supporting: 'إلى أمي الغالية، إلى أجمل نعم الله في حياتي.',
    continueCta: 'ادخلي حديقة الحب',
  },

  roseGarden: {
    title: 'حديقة الحب',
    subtitle: 'المسي كل وردةٍ مضيئة لتكشف لكِ كلمةً من قلبي',
    counterLabel: (revealed: number, total: number) => `اكتشفتِ ${revealed} من ${total} ورود`,
    phrases: [
      'أنتِ الأمان',
      'أنتِ البركة',
      'أنتِ الحب الذي لا ينتهي',
      'أنتِ أجمل هدايا العمر',
      'أنتِ نور حياتي',
      'أنتِ دعائي وأمنيتي',
      'أنتِ تاج رأسي',
      'أحبكِ يا أمي',
    ] as const,
    continueCta: 'إلى باقتكِ الخاصة',
    hintMobile: 'المسي الورود برفق',
  },

  bouquet: {
    eyebrow: 'باقة تفوق الكلمات',
    message: 'لو جمعت لكِ كل ورود الأرض، لما أوفيتكِ شيئًا من جميلكِ.',
    rotateHint: 'اسحبي لتتأملي الباقة من كل زاوية',
    cta: 'هذه الورود لكِ يا أمي',
  },

  envelope: {
    title: 'رسالة من قلبي إليكِ',
    subtitle: 'اضغطي على الختم الشمعي لفتح الرسالة',
    openCta: 'افتحي الرسالة',
    readImmediatelyCta: 'اقرئي الرسالة كاملة فورًا',
    openingStatus: 'تُفتح رسالتكِ الآن...',
  },

  personalLetter: {
    headerEyebrow: 'من قلب سهيل إلى أمه الغالية',
    showAllCta: 'إظهار الرسالة كاملة',
    continueCta: 'إلى الختام والأمنية',
    paragraphs: [
      {
        id: 'salutation',
        emphasis: 'salutation',
        text: 'إلى أمي الغالية، سعاد محمد حسن',
      },
      {
        id: 'p1',
        emphasis: 'body',
        text: 'يا أمي، مع بداية عامٍ جديد، وبينما يتمنى الناس أمنياتٍ كثيرة، تختصر أمنياتي كلها في أمنية واحدة: أن تبقي لي بخير.',
      },
      {
        id: 'p2',
        emphasis: 'body',
        text: 'أنتِ أول وطنٍ عرفته، وأصدق حبٍ عشته، وأحنّ قلبٍ احتواني. ومهما بلغت من العمر، سأظل ذلك الطفل الذي يجد الأمان في قربكِ، والطمأنينة في صوتكِ، والبركة في دعائكِ.',
      },
      {
        id: 'p3',
        emphasis: 'body',
        text: 'يا أمي، إن كان في حياتي خير، فبفضل الله ثم دعائكِ، وإن كان في طريقي نور، فمن أثر رضاكِ.',
      },
      {
        id: 'p4',
        emphasis: 'body',
        text: 'ولو جمعت لكِ كل ورود الأرض، لما أوفيتكِ شيئًا من جميلكِ، ولو أهديتكِ أجمل الكلمات، لما استطعت أن أصف مكانتكِ في قلبي.',
      },
      {
        id: 'p5',
        emphasis: 'body',
        text: 'ومع بداية عام 2027، أسأل الله أن يحفظكِ بعينه التي لا تنام، وأن يلبسكِ ثوب الصحة والعافية، ويملأ قلبكِ سعادةً وطمأنينة، ويجعل كل أيامكِ خيرًا وبركة، ويرزقني برّكِ ورضاكِ ما حييت.',
      },
      {
        id: 'p6',
        emphasis: 'bold',
        text: 'كل عام وأنتِ نبض قلبي، وبركة عمري، وأجمل نعم الله في حياتي.',
      },
      {
        id: 'p7',
        emphasis: 'body',
        text: 'كل عام وأنا أحمد الله على وجودكِ، وأدعو أن تبقي تاجًا فوق رأسي.',
      },
      {
        id: 'p8',
        emphasis: 'body',
        text: 'أحبكِ حبًا لا تختصره الكلمات، ولا تحدّه السنين، ولا توفيه ورود العالم.',
      },
      {
        id: 'p9',
        emphasis: 'bold',
        text: 'إليكِ كل الورد، وكل الحب، وكل الدعاء.',
      },
      {
        id: 'signature',
        emphasis: 'signature',
        text: 'ابنكِ سهيل ❤️',
      },
      {
        id: 'year',
        emphasis: 'year',
        text: '2027',
      },
    ] as readonly LetterParagraph[],
  },

  finale: {
    year: '2027',
    greetingLine1: 'كل عام وأنتِ بخير يا أمي',
    greetingLine2: 'كل عام وأنتِ أجمل أعوامي',
    recipient: 'سعاد محمد حسن',
    sender: 'ابنكِ سهيل ❤️',
    prayer:
      'اللهم احفظ أمي، وأطل عمرها في طاعتك، وارزقها الصحة والعافية والسعادة، واجعل أيامها مليئة بالخير والبركة.',
    replayCta: 'عيشي اللحظة من جديد',
    saveCta: 'احتفظي بالذكرى',
    savingLabel: 'جارٍ إعداد بطاقتكِ...',
    savedToast: 'تم حفظ بطاقة الذكرى بنجاح',
    exportFilename: 'gift-for-mom-2027.png',
  },

  controls: {
    mute: 'كتم الصوت',
    unmute: 'تشغيل الصوت',
    letterShortcut: 'الرسالة',
    reduceMotionOn: 'تقليل الحركة: مفعّل',
    reduceMotionOff: 'تقليل الحركة',
    switchToLight: 'الوضع الفاتح',
    switchToDark: 'الوضع الداكن',
    previousScene: 'المشهد السابق',
    nextScene: 'المشهد التالي',
    sceneNavLabel: 'التنقل بين مشاهد الرحلة',
    loadingText: 'تُحضَّر الورود لكِ يا أمي...',
    fallbackNotice: 'تم عرض النسخة الهادئة لتبقى التجربة سلسة على جهازكِ',
  },

  cardExport: {
    eyebrow: 'عامٌ سعيدٌ مبارك',
    year: '2027',
    headline: 'كل عام وأنتِ بخير يا أمي',
    subline: 'كل عام وأنتِ أجمل أعوامي',
    recipient: 'سعاد محمد حسن',
    prayer:
      'اللهم احفظ أمي، وأطل عمرها في طاعتك، وارزقها الصحة والعافية والسعادة، واجعل أيامها مليئة بالخير والبركة.',
    sender: 'ابنكِ سهيل ❤️',
    footer: 'إليكِ كل الورد، وكل الحب، وكل الدعاء',
  },
} as const;
