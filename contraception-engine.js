(function () {
  'use strict';

  /* =========================================================================
     ابزار نرمال‌سازی هوشمند متن فارسی و انگلیسی برای جستجوی بدون خطا
     ========================================================================= */
  function normalizeFa(text) {
    if (!text) return '';
    return String(text)
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/ة/g, 'ه')
      .replace(/[أإآ]/g, 'ا')
      .replace(/\u200c/g, ' ')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .toLowerCase();
  }

  /* =========================================================================
     تصاویر برداری (Inline SVG) برای ۹ روش پیشگیری
     ========================================================================= */
  var METHOD_SVGS = {
    cu_iud: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#FFFBEB"/><path d="M38 14 Q60 9 82 14 Q76 36 67 45 L67 56 L53 56 L53 45 Q44 36 38 14 Z" fill="#FFE4E6" stroke="#F43F5E" stroke-width="1.2"/><line x1="48" y1="22" x2="72" y2="22" stroke="#B45309" stroke-width="3" stroke-linecap="round"/><line x1="60" y1="22" x2="60" y2="46" stroke="#D97706" stroke-width="3" stroke-linecap="round"/><line x1="51" y1="22" x2="56" y2="22" stroke="#F59E0B" stroke-width="4"/><line x1="64" y1="22" x2="69" y2="22" stroke="#F59E0B" stroke-width="4"/></svg>',
    lng_iud: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#F0FDFA"/><path d="M38 14 Q60 9 82 14 Q76 36 67 45 L67 56 L53 56 L53 45 Q44 36 38 14 Z" fill="#FFE4E6" stroke="#F43F5E" stroke-width="1.2"/><path d="M49 22 Q60 19 71 22" stroke="#0F766E" stroke-width="3" stroke-linecap="round" fill="none"/><line x1="60" y1="21" x2="60" y2="46" stroke="#0F766E" stroke-width="3" stroke-linecap="round"/><rect x="57" y="27" width="6" height="13" rx="2.5" fill="#14B8A6"/></svg>',
    implant: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#F0FDFA"/><path d="M14 46 Q48 22 106 29 L106 54 Q50 50 14 60 Z" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/><rect x="46" y="34" width="32" height="4.5" rx="2.2" fill="#0F766E" transform="rotate(-5 62 36)"/><circle cx="62" cy="36" r="10" fill="none" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="3 2"/></svg>',
    dmpa: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#FFFBEB"/><rect x="68" y="14" width="36" height="38" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1.4"/><rect x="68" y="14" width="36" height="10" rx="4" fill="#D97706"/><text x="86" y="42" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">۳ ماه</text><g transform="translate(14,18) rotate(-22 20 16)"><rect x="14" y="12" width="26" height="8" rx="2" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.4"/><rect x="19" y="13.5" width="13" height="5" fill="#CCFBF1"/><line x1="40" y1="16" x2="52" y2="16" stroke="#0F766E" stroke-width="1.5"/><line x1="6" y1="16" x2="14" y2="16" stroke="#0F766E" stroke-width="1.5"/></g></svg>',
    pop: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#ECFDF5"/><circle cx="46" cy="33" r="15" fill="#FFFFFF" stroke="#059669" stroke-width="2"/><text x="46" y="37" text-anchor="middle" font-size="10" font-weight="800" fill="#059669">POP</text><path d="M84 20 C84 20 93 31 93 38 A9 9 0 0 1 75 38 C75 31 84 20 84 20 Z" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.8"/></svg>',
    coc: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#FFF1F2"/><rect x="30" y="12" width="60" height="42" rx="7" fill="#FFFFFF" stroke="#E11D48" stroke-width="1.5"/><circle cx="42" cy="23" r="3.5" fill="#FDA4AF"/><circle cx="54" cy="23" r="3.5" fill="#FDA4AF"/><circle cx="66" cy="23" r="3.5" fill="#FDA4AF"/><circle cx="78" cy="23" r="3.5" fill="#FDA4AF"/><circle cx="42" cy="34" r="3.5" fill="#FDA4AF"/><circle cx="54" cy="34" r="3.5" fill="#FDA4AF"/><circle cx="66" cy="34" r="3.5" fill="#FDA4AF"/><circle cx="78" cy="34" r="3.5" fill="#FDA4AF"/><circle cx="42" cy="44" r="3.5" fill="#E2E8F0"/><circle cx="54" cy="44" r="3.5" fill="#E2E8F0"/><circle cx="66" cy="44" r="3.5" fill="#E2E8F0"/><circle cx="78" cy="44" r="3.5" fill="#E2E8F0"/></svg>',
    patch_ring: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#FDF2F8"/><rect x="24" y="16" width="32" height="32" rx="6" fill="#FDE68A" stroke="#D97706" stroke-width="1.5"/><circle cx="84" cy="32" r="14" fill="none" stroke="#0F766E" stroke-width="4.5"/></svg>',
    barrier: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#EFF6FF"/><path d="M60 10 L84 18 V35 C84 47 74 54 60 59 C46 54 36 47 36 35 V18 L60 10Z" fill="#DBEAFE" stroke="#0F766E" stroke-width="1.8"/><text x="60" y="34" text-anchor="middle" font-size="9" font-weight="800" fill="#0F766E">محافظ STI</text><path d="M54 42 L58 46 L67 38" stroke="#0F766E" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>',
    permanent: '<svg viewBox="0 0 120 66" width="100%" height="62" xmlns="http://www.w3.org/2000/svg"><rect width="120" height="66" fill="#F0FDFA"/><circle cx="60" cy="33" r="21" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.8"/><rect x="51" y="31" width="18" height="14" rx="3" fill="#0F766E"/><path d="M55 31 V26 A5 5 0 0 1 65 26 V31" fill="none" stroke="#0F766E" stroke-width="2.4" stroke-linecap="round"/><circle cx="60" cy="38" r="2" fill="#FFFFFF"/></svg>'
  };

  /* =========================================================================
     دیتابیس ۹ روش پیشگیری (Williams 26th Ed & UpToDate)
     ========================================================================= */
  var METHODS = [
    {
      id: 'implant',
      name: 'ایمپلنت بازویی (پروژستینی)',
      rank: 1,
      tier: 'سطح ۱ (LARC)',
      perfectFail: '0.1%',
      typicalFail: '0.1%',
      duration: '۳ سال (مطالعات تا ۵ سال)',
      mechanism: 'مهار تخمک‌گذاری + غلیظ کردن موکوس دهانه رحم (اتونوژسترل).',
      fertilityReturn: 'فوری پس از خروج',
      humor: '«بذار و فراموش کن!» حتی اگر کلید خانه‌ات را هر روز گم می‌کنی، این میله کوچک حواسش هست.'
    },
    {
      id: 'lng_iud',
      name: 'آی‌یودی هورمونی (LNG-IUD)',
      rank: 2,
      tier: 'سطح ۱ (LARC)',
      perfectFail: '0.1-0.4%',
      typicalFail: '0.1-0.4%',
      duration: 'تا ۸ سال (نوع ۵۲mg مثل میرنا)',
      mechanism: 'غلیظ کردن موکوس سرویکس + نازک کردن آندومتر (اثر موضعی).',
      fertilityReturn: 'فوری پس از خروج',
      humor: 'هم پیشگیری فوق‌العاده، هم خداحافظی با پریودهای سنگین و کلافه‌کننده!'
    },
    {
      id: 'permanent',
      name: 'روش‌های دائمی (توبکتومی / وازکتومی)',
      rank: 3,
      tier: 'سطح ۱ (دائمی)',
      perfectFail: '0.1-0.5%',
      typicalFail: '0.15-0.5%',
      duration: 'دائمی',
      mechanism: 'انسداد مسیر اسپرم (وازکتومی) یا بستن/برداشتن لوله‌های رحمی.',
      fertilityReturn: 'دائمی (غیرقابل‌برگشت در نظر گرفته شود)',
      humor: 'وقتی ۱۰۰٪ مطمئنید پرونده بچه‌دار شدن بسته شده! (وازکتومی ایمن‌تر و ساده‌تر است).'
    },
    {
      id: 'cu_iud',
      name: 'آی‌یودی مسی (Cu-IUD)',
      rank: 4,
      tier: 'سطح ۱ (بدون هورمون)',
      perfectFail: '0.6%',
      typicalFail: '0.8%',
      duration: '۱۰ تا ۱۲ سال',
      mechanism: 'واکنش التهابی استریل موضعی (سمی برای اسپرم) — کاملاً بدون هورمون.',
      fertilityReturn: 'فوری پس از خروج',
      humor: 'یک دهه آرامشِ بدون هورمون! فقط روزهای اول پریود، کیسه آب گرمت را دم دست نگه دار.'
    },
    {
      id: 'dmpa',
      name: 'آمپول سه‌ماهه (DMPA)',
      rank: 5,
      tier: 'سطح ۲',
      perfectFail: '0.2%',
      typicalFail: '4%',
      duration: 'هر ۳ ماه (۱۳ هفته)',
      mechanism: 'مهار تخمک‌گذاری با پروژستین تزریقی (مدروکسی‌پروژسترون).',
      fertilityReturn: 'تأخیر در بازگشت باروری (میانگین ۱۰ ماه)',
      humor: 'سالی فقط ۴ بار یادآوری می‌خواهد؛ ولی اگر سال بعد قصد بارداری داری، سمتش نرو!'
    },
    {
      id: 'coc',
      name: 'قرص ترکیبی (COC / ال‌دی)',
      rank: 6,
      tier: 'سطح ۲',
      perfectFail: '0.3%',
      typicalFail: '7%',
      duration: 'مصرف روزانه',
      mechanism: 'مهار تخمک‌گذاری با ترکیب استروژن و پروژستین.',
      fertilityReturn: 'فوری پس از قطع',
      humor: 'اگر آلارم گوشی‌ات را هر شب Snooze می‌کنی، حواست به فراموشی قرص‌ها باشد!'
    },
    {
      id: 'patch_ring',
      name: 'پچ پوستی و حلقه واژینال (CHC)',
      rank: 7,
      tier: 'سطح ۲',
      perfectFail: '0.3%',
      typicalFail: '7%',
      duration: 'هفتگی (پچ) / ماهانه (حلقه)',
      mechanism: 'مهار تخمک‌گذاری با استروژن + پروژستین (بدون عبور اولیه کبدی).',
      fertilityReturn: 'فوری پس از قطع',
      humor: 'همان مزایای قرص ترکیبی، ولی بدون نیاز به یادآوری هر شب!'
    },
    {
      id: 'pop',
      name: 'قرص فقط پروژستین (مینی‌پیل / POP)',
      rank: 8,
      tier: 'سطح ۲',
      perfectFail: '0.3%',
      typicalFail: '7%',
      duration: 'مصرف روزانه (ساعت دقیق)',
      mechanism: 'غلیظ کردن موکوس سرویکس (و مهار تخمک‌گذاری در نوع دروسپیرنون).',
      fertilityReturn: 'فوری پس از قطع',
      humor: 'دوست صمیمی مادران شیرده و کسانی که با استروژن میانه خوبی ندارند!'
    },
    {
      id: 'barrier',
      name: 'کاندوم و روش‌های سدی (Barrier)',
      rank: 9,
      tier: 'سطح ۳',
      perfectFail: '2%',
      typicalFail: '13%',
      duration: 'در هر رابطه',
      mechanism: 'ایجاد سد فیزیکی مانع ورود اسپرم + محافظت در برابر عفونت‌های مقاربتی (STI).',
      fertilityReturn: 'فوری',
      humor: 'قهرمان بی‌رقیب در برابر STI! ترکیبش با روش‌های سطح ۱ یعنی محافظت دوگانه.'
    }
  ];

  /* =========================================================================
     دیتابیس ۲۰ شرایط پزشکی دقیقاً طبق CDC US MEC 2024 & UpToDate
     ========================================================================= */
  var CONDITIONS = [
    {
      id: 'migraine_aura',
      title: 'میگرن با اورا (Migraine with aura)',
      cat: 'neuro_endo',
      keywords: 'سردرد میگرنی اورا اختلال بینایی migraine aura headache',
      mec: { cu_iud: 1, lng_iud: 2, implant: 2, dmpa: 2, pop: 2, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): افزایش چشمگیر ریسک سکته مغزی ایسکمیک با استروژن.',
        patch_ring: 'منع مطلق (MEC 4): حاوی استروژن و افزایش ریسک سکته مغزی.'
      }
    },
    {
      id: 'migraine_no_aura_35',
      title: 'میگرن بدون اورا (سن ≥ ۳۵ سال)',
      cat: 'neuro_endo',
      keywords: 'سردرد میگرن بدون اورا بالای ۳۵ سال migraine without aura',
      mec: { cu_iud: 1, lng_iud: 2, implant: 2, dmpa: 2, pop: 1, coc: 2, patch_ring: 2, barrier: 1, permanent: 1 },
      notes: {
        coc: 'MEC 2 در CDC US MEC 2024 (توجه: در صورت بروز اورا فوراً قطع شود).',
        patch_ring: 'MEC 2 در CDC US MEC 2024 (مزایا معمولاً بیشتر از ریسک).'
      }
    },
    {
      id: 'smoke_35_15',
      title: 'سیگار کشیدن (سن ≥ ۳۵ و ≥ ۱۵ نخ در روز)',
      cat: 'drugs_life',
      keywords: 'سیگاری دخانیات smoking cigarettes tobacco 35',
      mec: { cu_iud: 1, lng_iud: 1, implant: 1, dmpa: 1, pop: 1, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک بسیار بالای سکته قلبی و ترومبوآمبولی.',
        patch_ring: 'منع مطلق (MEC 4): استروژن + سیگار بالای ۳۵ سال خطر شدید قلبی دارد.'
      }
    },
    {
      id: 'htn_controlled',
      title: 'فشار خون کنترل‌شده (۱۴۰-۱۵۹ / ۹۰-۹۹)',
      cat: 'cardio',
      keywords: 'فشارخون پرفشاری خون hypertension htn bp',
      mec: { cu_iud: 1, lng_iud: 1, implant: 1, dmpa: 2, pop: 1, coc: 3, patch_ring: 3, barrier: 1, permanent: 1 },
      notes: {
        coc: 'معمولاً غیرمجاز (MEC 3): استروژن ریسک حوادث قلبی-عروقی را بالا می‌برد.',
        patch_ring: 'معمولاً غیرمجاز (MEC 3): ترجیح با روش‌های بدون استروژن است.'
      }
    },
    {
      id: 'htn_severe',
      title: 'فشار خون بالا (≥ ۱۶۰/۱۰۰ یا عارضه عروقی)',
      cat: 'cardio',
      keywords: 'فشارخون شدید فشار بالا severe hypertension vascular',
      mec: { cu_iud: 1, lng_iud: 2, implant: 2, dmpa: 3, pop: 2, coc: 4, patch_ring: 4, barrier: 1, permanent: 2 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک شدید سکته مغزی و انفارکتوس میوکارد.',
        patch_ring: 'منع مطلق (MEC 4): استروژن اکیداً ممنوع است.',
        dmpa: 'معمولاً غیرمجاز (MEC 3): در فشار خون شدید و بیماری عروقی توصیه نمی‌شود.'
      }
    },
    {
      id: 'vte_dvt',
      title: 'سابقه لخته خون (DVT/PE) یا ترومبوفیلی',
      cat: 'cardio',
      keywords: 'لخته خون ترومبوز آمبولی ریه dvt pe vte thrombophilia',
      mec: { cu_iud: 1, lng_iud: 2, implant: 2, dmpa: 3, pop: 2, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک بالای عود لخته خون و آمبولی.',
        patch_ring: 'منع مطلق (MEC 4): استروژن ریسک ترومبوز را به‌شدت افزایش می‌دهد.',
        dmpa: 'آپدیت ۲۰۲۴ (MEC 3): احتیاط در افراد با ریسک بالای ترومبوآمبولی وریدی.'
      }
    },
    {
      id: 'postpartum_lt21',
      title: 'پس از زایمان (کمتر از ۲۱ روز)',
      cat: 'pregnancy',
      keywords: 'زایمان نفاس پس از زایمان postpartum delivery',
      mec: { cu_iud: 2, lng_iud: 2, implant: 1, dmpa: 1, pop: 1, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک بالای ترومبوآمبولی (VTE) در ۲۱ روز اول پس از زایمان.',
        patch_ring: 'منع مطلق (MEC 4): ریسک بالای لخته خون پس از زایمان.',
        cu_iud: 'نکته زمانی: تا ۴۸ ساعت اول مجاز (MEC 2)؛ از ۴۸ ساعت تا ۴ هفته MEC 3 است.',
        lng_iud: 'نکته زمانی: تا ۴۸ ساعت اول مجاز (MEC 2)؛ از ۴۸ ساعت تا ۴ هفته MEC 3 است.'
      }
    },
    {
      id: 'bf_lt1m',
      title: 'شیردهی (کمتر از ۱ ماه پس از زایمان)',
      cat: 'pregnancy',
      keywords: 'شیر دهی شیرده مادر شیرده breastfeeding lactation',
      mec: { cu_iud: 2, lng_iud: 2, implant: 2, dmpa: 2, pop: 2, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق زیر ۲۱ روز (MEC 4) و MEC 3 در روزهای ۲۱-۳۰: کاهش شیر و ریسک لخته.',
        patch_ring: 'منع مطلق/شدید: استروژن تولید شیر مادر را کاهش می‌دهد.'
      }
    },
    {
      id: 'bf_1_6m',
      title: 'شیردهی (۱ تا ۶ ماه پس از زایمان)',
      cat: 'pregnancy',
      keywords: 'شیر دهی شیرده نوزاد breastfeeding 1 6 month',
      mec: { cu_iud: 1, lng_iud: 1, implant: 1, dmpa: 1, pop: 1, coc: 2, patch_ring: 2, barrier: 1, permanent: 1 },
      notes: {
        coc: 'MEC 2: پس از ۱ ماهگی معمولاً مجاز است ولی روش‌های بدون استروژن همچنان ارجح‌ترند.',
        patch_ring: 'MEC 2: در صورت کاهش حجم شیر، به روش پروژستینی تغییر دهید.'
      }
    },
    {
      id: 'breast_ca_current',
      title: 'سرطان پستان فعال',
      cat: 'gyn_cancer',
      keywords: 'سرطان سینه پستان breast cancer active',
      mec: { cu_iud: 1, lng_iud: 4, implant: 4, dmpa: 4, pop: 4, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        lng_iud: 'منع مطلق (MEC 4): تمام روش‌های هورمونی در سرطان پستان فعال ممنوع‌اند.',
        implant: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
        dmpa: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
        pop: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
        coc: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
        patch_ring: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
        cu_iud: 'بهترین گزینه برگشت‌پذیر و کاملاً بدون هورمون (MEC 1).'
      }
    },
    {
      id: 'breast_ca_past5',
      title: 'سابقه سرطان پستان (بیش از ۵ سال بدون عود)',
      cat: 'gyn_cancer',
      keywords: 'سابقه سرطان سینه پستان breast cancer history 5 years',
      mec: { cu_iud: 1, lng_iud: 3, implant: 3, dmpa: 3, pop: 3, coc: 3, patch_ring: 3, barrier: 1, permanent: 1 },
      notes: {
        lng_iud: 'معمولاً غیرمجاز (MEC 3): ترجیح با روش‌های غیرهورمونی مثل آی‌یودی مسی است.',
        implant: 'معمولاً غیرمجاز (MEC 3): ریسک نظری عود تومور حساس به هورمون.',
        dmpa: 'معمولاً غیرمجاز (MEC 3): روش‌های غیرهورمونی ارجح‌اند.',
        pop: 'معمولاً غیرمجاز (MEC 3): روش‌های غیرهورمونی ارجح‌اند.',
        coc: 'معمولاً غیرمجاز (MEC 3): روش‌های غیرهورمونی ارجح‌اند.',
        patch_ring: 'معمولاً غیرمجاز (MEC 3): روش‌های غیرهورمونی ارجح‌اند.'
      }
    },
    {
      id: 'unexplained_bleeding',
      title: 'خونریزی واژینال با علت نامشخص',
      cat: 'gyn_cancer',
      keywords: 'خونریزی رحم واژینال نامشخص unexplained vaginal bleeding',
      mec: { cu_iud: 4, lng_iud: 4, implant: 3, dmpa: 3, pop: 2, coc: 2, patch_ring: 2, barrier: 1, permanent: 1 },
      notes: {
        cu_iud: 'منع مطلق برای شروع (MEC 4): ابتدا باید علت خونریزی بررسی و تشخیص داده شود.',
        lng_iud: 'منع مطلق برای شروع (MEC 4): پیش از تعبیه نیاز به بررسی تشخیصی است.',
        implant: 'معمولاً غیرمجاز (MEC 3): می‌تواند الگوی خونریزی را تغییر داده و تشخیص را به تأخیر بیندازد.',
        dmpa: 'معمولاً غیرمجاز (MEC 3): تا مشخص شدن علت خونریزی توصیه نمی‌شود.'
      }
    },
    {
      id: 'active_pid',
      title: 'عفونت فعال لگنی (PID) یا سرویسیت چرکی',
      cat: 'gyn_cancer',
      keywords: 'عفونت لگن دهانه رحم pid cervicitis sti',
      mec: { cu_iud: 4, lng_iud: 4, implant: 1, dmpa: 1, pop: 1, coc: 1, patch_ring: 1, barrier: 1, permanent: 1 },
      notes: {
        cu_iud: 'منع مطلق برای تعبیه جدید (MEC 4): ریسک گسترش عفونت؛ ابتدا درمان کامل آنتی‌بیوتیکی.',
        lng_iud: 'منع مطلق برای تعبیه جدید (MEC 4): پس از درمان کامل عفونت قابل تعبیه است.'
      }
    },
    {
      id: 'distorted_uterus',
      title: 'تغییر شکل حفره رحم (فیبروم ساب‌موکوزال)',
      cat: 'gyn_cancer',
      keywords: 'فیبروم میوم رحم ساب موکوزال fibroid myoma distorted cavity',
      mec: { cu_iud: 4, lng_iud: 4, implant: 1, dmpa: 1, pop: 1, coc: 1, patch_ring: 1, barrier: 1, permanent: 1 },
      notes: {
        cu_iud: 'منع مطلق (MEC 4): تغییر شکل حفره رحم مانع جایگذاری ایمن IUD و افزایش ریسک خروج/سوراخ‌شدگی است.',
        lng_iud: 'منع مطلق (MEC 4): در صورت درگیری حفره رحم قابل تعبیه نیست.'
      }
    },
    {
      id: 'dm_vascular',
      title: 'دیابت با عارضه عروقی (نفروپاتی/رتینوپاتی)',
      cat: 'neuro_endo',
      keywords: 'دیابت قند خون نفروپاتی رتینوپاتی diabetes vascular',
      mec: { cu_iud: 1, lng_iud: 2, implant: 2, dmpa: 3, pop: 2, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک بسیار بالای حوادث عروقی و ترومبوز.',
        patch_ring: 'منع مطلق (MEC 4): استروژن در دیابت با عارضه عروقی ممنوع است.',
        dmpa: 'معمولاً غیرمجاز (MEC 3): به دلیل اثرات متابولیک و عروقی.'
      }
    },
    {
      id: 'cirrhosis_tumor',
      title: 'سیروز کبدی جبران‌نشده یا تومور کبدی',
      cat: 'neuro_endo',
      keywords: 'کبد سیروز آدنوم تومور کبدی liver cirrhosis adenoma',
      mec: { cu_iud: 1, lng_iud: 3, implant: 3, dmpa: 3, pop: 3, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک رشد/پارگی آدنوم و تشدید نارسایی کبدی.',
        patch_ring: 'منع مطلق (MEC 4): متابولیسم کبدی استروژن و ریسک شدید.',
        lng_iud: 'معمولاً غیرمجاز (MEC 3): متابولیسم کبدی هورمون‌ها.',
        implant: 'معمولاً غیرمجاز (MEC 3): متابولیسم کبدی هورمون‌ها.',
        dmpa: 'معمولاً غیرمجاز (MEC 3): متابولیسم کبدی هورمون‌ها.',
        pop: 'معمولاً غیرمجاز (MEC 3): متابولیسم کبدی هورمون‌ها.'
      }
    },
    {
      id: 'obesity_30',
      title: 'چاقی (BMI ≥ 30)',
      cat: 'drugs_life',
      keywords: 'چاقی اضافه وزن bmi obesity weight',
      mec: { cu_iud: 1, lng_iud: 1, implant: 1, dmpa: 1, pop: 1, coc: 2, patch_ring: 2, barrier: 1, permanent: 1 },
      notes: {
        coc: 'MEC 2: مجاز است اما ریسک پایه ترومبوز کمی بالاتر است.',
        patch_ring: 'MEC 2: توجه کنید اثربخشی پچ پوستی در وزن ≥ ۹۰ کیلوگرم کاهش می‌یابد.'
      }
    },
    {
      id: 'enzyme_inducers',
      title: 'مصرف داروهای القاکننده آنزیم کبدی (فنی‌توئین، کاربامازپین، ریفامپین)',
      cat: 'drugs_life',
      keywords: 'صرع تشنج کاربامازپین فنی توئین ریفامپین توپیرامات epilepsy carbamazepine phenytoin rifampin',
      mec: { cu_iud: 1, lng_iud: 1, implant: 2, dmpa: 1, pop: 3, coc: 3, patch_ring: 3, barrier: 1, permanent: 1 },
      notes: {
        coc: 'معمولاً غیرمجاز (MEC 3): القای آنزیم CYP450 باعث افت شدید اثربخشی و بارداری ناخواسته می‌شود.',
        patch_ring: 'معمولاً غیرمجاز (MEC 3): کاهش شدید اثربخشی به دلیل تداخل دارویی.',
        pop: 'معمولاً غیرمجاز (MEC 3): کاهش شدید اثربخشی.',
        implant: 'MEC 2: احتمال کاهش نسبی اثربخشی با القاکننده‌های قوی آنزیمی.',
        dmpa: 'مزیت مهم (MEC 1): بدون تداخل آنزیمی با داروهای ضدتشنج!'
      }
    },
    {
      id: 'sle_apl',
      title: 'لوپوس (SLE) با آنتی‌بادی آنتی‌فسفولیپید مثبت',
      cat: 'cardio',
      keywords: 'لوپوس آنتی فسفولیپید sle lupus apl antiphospholipid',
      mec: { cu_iud: 1, lng_iud: 3, implant: 3, dmpa: 3, pop: 3, coc: 4, patch_ring: 4, barrier: 1, permanent: 1 },
      notes: {
        coc: 'منع مطلق (MEC 4): ریسک بسیار بالای ترومبوز شریانی و وریدی.',
        patch_ring: 'منع مطلق (MEC 4): ریسک شدید ترومبوز.',
        lng_iud: 'معمولاً غیرمجاز (MEC 3): احتیاط در حضور آنتی‌بادی آنتی‌فسفولیپید.',
        implant: 'معمولاً غیرمجاز (MEC 3): احتیاط در حضور aPL.',
        dmpa: 'معمولاً غیرمجاز (MEC 3): احتیاط در حضور aPL.',
        pop: 'معمولاً غیرمجاز (MEC 3): احتیاط در حضور aPL.',
        cu_iud: 'ایمن‌ترین انتخاب برگشت‌پذیر (MEC 1).'
      }
    },
    {
      id: 'bariatric_malabs',
      title: 'سابقه جراحی باریاتریک (سوءجذبی مثل بای‌پس)',
      cat: 'drugs_life',
      keywords: 'باریاتریک بای پس معده لاغری bariatric bypass surgery',
      mec: { cu_iud: 1, lng_iud: 1, implant: 1, dmpa: 1, pop: 3, coc: 3, patch_ring: 1, barrier: 1, permanent: 1 },
      notes: {
        coc: 'معمولاً غیرمجاز (MEC 3): کاهش جذب خوراکی قرص پس از بای‌پس معده.',
        pop: 'معمولاً غیرمجاز (MEC 3): کاهش جذب خوراکی قرص.',
        patch_ring: 'مزیت بزرگ (MEC 1): جذب غیرخوراکی (پوستی/واژینال) بدون مشکل سوءجذب!'
      }
    }
  ];

  // پیش‌محاسبه متن نرمال‌شده برای جستجوی فوق‌العاده سریع
  CONDITIONS.forEach(function (c) {
    c._searchBlob = normalizeFa(c.title + ' ' + c.keywords + ' ' + c.cat);
  });

  var MEC_META = {
    1: { label: 'MEC 1 • ایمن و بی‌مانع', badge: 'mc-badge-1', card: 'mc-card-mec-1' },
    2: { label: 'MEC 2 • مجاز با احتیاط', badge: 'mc-badge-2', card: 'mc-card-mec-2' },
    3: { label: 'MEC 3 • معمولاً غیرمجاز', badge: 'mc-badge-3', card: 'mc-card-mec-3' },
    4: { label: 'MEC 4 • ممنوع مطلق', badge: 'mc-badge-4', card: 'mc-card-mec-4' }
  };

  var PRESETS = {
    bf_3w: ['postpartum_lt21', 'bf_lt1m'],
    smoke_migraine: ['smoke_35_15', 'migraine_aura'],
    epilepsy: ['enzyme_inducers'],
    dvt_obese: ['vte_dvt', 'obesity_30']
  };

  var CHART_DATA = [
    { name: 'ایمپلنت بازویی (Nexplanon)', perfect: 0.1, typical: 0.1, color: '#059669' },
    { name: 'آی‌یودی هورمونی (LNG-IUD)', perfect: 0.2, typical: 0.2, color: '#059669' },
    { name: 'روش‌های دائمی (وازکتومی / توبکتومی)', perfect: 0.15, typical: 0.5, color: '#0F766E' },
    { name: 'آی‌یودی مسی (Cu-IUD)', perfect: 0.6, typical: 0.8, color: '#0D9488' },
    { name: 'آمپول سه‌ماهه (DMPA)', perfect: 0.2, typical: 4.0, color: '#D97706' },
    { name: 'قرص ترکیبی / پچ / حلقه (CHC)', perfect: 0.3, typical: 7.0, color: '#EA580C' },
    { name: 'قرص فقط پروژستین (POP)', perfect: 0.3, typical: 7.0, color: '#EA580C' },
    { name: 'کاندوم مردانه (Barrier)', perfect: 2.0, typical: 13.0, color: '#E11D48' },
    { name: 'روش طبیعی / منقطع (Withdrawal)', perfect: 4.0, typical: 20.0, color: '#9F1239' }
  ];

  /* =========================================================================
     تابع راه‌اندازی امن (کارکرد تضمینی در حالت مستقل، iframe یا تزریق در سایت)
     ========================================================================= */
  function init() {
    var root = document.getElementById('mc-app-root');
    if (!root || root.getAttribute('data-mc-initialized') === '1') return;
    root.setAttribute('data-mc-initialized', '1');

    var state = {
      selectedIds: [],
      category: 'all',
      query: '',
      ec: { time: '0-72', bmi: '<25', pref: 'iud_ok', bf: 'no' },
      chartMode: 'typical'
    };

    // المان‌های DOM
    var searchInput = root.querySelector('#mc-search-input');
    var searchClear = root.querySelector('#mc-search-clear');
    var catTabs = root.querySelector('#mc-cat-tabs');
    var selectedBar = root.querySelector('#mc-selected-bar');
    var selectedTags = root.querySelector('#mc-selected-tags');
    var resetAllBtn = root.querySelector('#mc-reset-all');
    var matchCountEl = root.querySelector('#mc-match-count');
    var condGrid = root.querySelector('#mc-conditions-grid');
    var summaryBanner = root.querySelector('#mc-summary-banner');
    var methodsGrid = root.querySelector('#mc-methods-grid');
    var ecResultsEl = root.querySelector('#mc-ec-results');
    var chartNoteEl = root.querySelector('#mc-chart-note');
    var barsWrapEl = root.querySelector('#mc-bars-wrap');
    var btnTypical = root.querySelector('#mc-btn-typical');
    var btnPerfect = root.querySelector('#mc-btn-perfect');

    function isSelected(id) {
      return state.selectedIds.indexOf(id) !== -1;
    }

    function toggleCondition(id) {
      var idx = state.selectedIds.indexOf(id);
      if (idx === -1) {
        state.selectedIds.push(id);
      } else {
        state.selectedIds.splice(idx, 1);
      }
      renderAllDecision();
    }

    /* -----------------------------------------------------------------------
       رندر چیپ‌های شرایط پزشکی و نوار انتخاب‌شده‌ها
       ----------------------------------------------------------------------- */
    function renderConditions() {
      var normQ = normalizeFa(state.query);
      if (normQ.length > 0) {
        searchClear.classList.add('mc-visible');
      } else {
        searchClear.classList.remove('mc-visible');
      }

      var filtered = CONDITIONS.filter(function (c) {
        var matchCat = state.category === 'all' || c.cat === state.category;
        var matchQ = !normQ || c._searchBlob.indexOf(normQ) !== -1;
        return matchCat && matchQ;
      });

      matchCountEl.textContent = 'نمایش ' + filtered.length + ' شرایط از ' + CONDITIONS.length;
      condGrid.innerHTML = '';

      if (filtered.length === 0) {
        var empty = document.createElement('div');
        empty.className = 'mc-empty-state';
        empty.innerHTML = 'هیچ شرایط پزشکی با عبارت <strong>«' + state.query + '»</strong> یافت نشد.<br>';
        var showAllBtn = document.createElement('button');
        showAllBtn.type = 'button';
        showAllBtn.className = 'mc-btn-primary';
        showAllBtn.textContent = 'نمایش همه شرایط';
        showAllBtn.addEventListener('click', function () {
          state.query = '';
          state.category = 'all';
          searchInput.value = '';
          updateCatTabsUI();
          renderConditions();
        });
        empty.appendChild(showAllBtn);
        condGrid.appendChild(empty);
        return;
      }

      filtered.forEach(function (cond) {
        var active = isSelected(cond.id);
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'mc-cond-chip' + (active ? ' mc-selected' : '');
        btn.innerHTML = '<span>' + (active ? '✓' : '+') + '</span><span>' + cond.title + '</span>';
        btn.addEventListener('click', function () {
          toggleCondition(cond.id);
        });
        condGrid.appendChild(btn);
      });
    }

    function renderSelectedBar() {
      if (state.selectedIds.length === 0) {
        selectedBar.classList.remove('mc-visible');
        selectedTags.innerHTML = '';
        return;
      }
      selectedBar.classList.add('mc-visible');
      selectedTags.innerHTML = '';
      state.selectedIds.forEach(function (id) {
        var cond = CONDITIONS.find(function (c) { return c.id === id; });
        if (!cond) return;
        var tag = document.createElement('span');
        tag.className = 'mc-selected-tag';
        tag.innerHTML = '<span>' + cond.title + '</span>';
        var rm = document.createElement('button');
        rm.type = 'button';
        rm.textContent = '×';
        rm.title = 'حذف';
        rm.addEventListener('click', function () {
          toggleCondition(id);
        });
        tag.appendChild(rm);
        selectedTags.appendChild(tag);
      });
    }

    /* -----------------------------------------------------------------------
       محاسبه Math.max MEC و رندر ۹ کارت روش پیشگیری
       ----------------------------------------------------------------------- */
    function renderMethods() {
      var selectedConds = CONDITIONS.filter(function (c) { return isSelected(c.id); });

      var evaluated = METHODS.map(function (m) {
        if (selectedConds.length === 0) {
          return { method: m, finalMec: 1, rationales: [], isDefault: true };
        }
        var maxMec = 1;
        var rationales = [];
        selectedConds.forEach(function (c) {
          var score = c.mec[m.id] || 1;
          if (score > maxMec) maxMec = score;
          if (c.notes && c.notes[m.id]) {
            rationales.push({ title: c.title, mec: score, text: c.notes[m.id] });
          } else if (score >= 2) {
            rationales.push({
              title: c.title,
              mec: score,
              text: score === 4 ? 'منع مطلق (MEC 4).' : score === 3 ? 'ریسک بیشتر از مزایا (MEC 3).' : 'مجاز با احتیاط (MEC 2).'
            });
          }
        });
        return { method: m, finalMec: maxMec, rationales: rationales, isDefault: false };
      });

      // مرتب‌سازی از ایمن‌ترین (MEC 1) به ممنوع‌ترین (MEC 4)، سپس بالاترین اثربخشی
      evaluated.sort(function (a, b) {
        if (a.finalMec !== b.finalMec) return a.finalMec - b.finalMec;
        return a.method.rank - b.method.rank;
      });

      var safeCount = evaluated.filter(function (x) { return x.finalMec <= 2; }).length;
      var warnCount = evaluated.filter(function (x) { return x.finalMec === 3; }).length;
      var stopCount = evaluated.filter(function (x) { return x.finalMec === 4; }).length;

      summaryBanner.innerHTML =
        '<h3 class="mc-summary-title">' +
        (selectedConds.length === 0
          ? 'نتیجه برای فرد سالم (مرتب‌شده بر اساس بالاترین اثربخشی):'
          : 'نتیجه تجمیعی برای ' + selectedConds.length + ' شرایط انتخاب‌شده (از ایمن‌ترین به ممنوع‌ترین):') +
        '</h3>' +
        '<div class="mc-summary-counts">' +
          '<span class="mc-badge mc-badge-1">ایمن (MEC 1-2): ' + safeCount + ' روش</span>' +
          '<span class="mc-badge mc-badge-3">احتیاط (MEC 3): ' + warnCount + ' روش</span>' +
          '<span class="mc-badge mc-badge-4">ممنوع (MEC 4): ' + stopCount + ' روش</span>' +
        '</div>';

      methodsGrid.innerHTML = '';
      evaluated.forEach(function (item) {
        var m = item.method;
        var meta = MEC_META[item.finalMec];
        var card = document.createElement('article');
        card.className = 'mc-method-card ' + meta.card;

        var ratHtml = '';
        if (item.rationales.length > 0) {
          ratHtml = '<div class="mc-rationale-list">' + item.rationales.map(function (r) {
            return '<div class="mc-rationale-item mc-rat-' + r.mec + '"><strong>• ' + r.title + ':</strong> ' + r.text + '</div>';
          }).join('') + '</div>';
        } else if (!item.isDefault) {
          ratHtml = '<div class="mc-rationale-list"><div class="mc-rationale-item mc-rat-1">✓ بدون منع مصرف یا تداخل مهم در شرایط انتخاب‌شده.</div></div>';
        }

        card.innerHTML =
          '<div>' +
            '<div class="mc-svg-box">' + METHOD_SVGS[m.id] + '</div>' +
            '<div class="mc-card-top">' +
              '<span class="mc-badge ' + meta.badge + '">' + meta.label + '</span>' +
              '<span class="mc-tier-label">' + m.tier + '</span>' +
            '</div>' +
            '<h4 class="mc-method-name">' + m.name + '</h4>' +
            '<div class="mc-stats-row">' +
              '<div><span class="mc-stat-label">شکست ایده‌آل</span><span class="mc-stat-val-good">' + m.perfectFail + '</span></div>' +
              '<div><span class="mc-stat-label">شکست معمول</span><span class="mc-stat-val-warn">' + m.typicalFail + '</span></div>' +
            '</div>' +
            ratHtml +
          '</div>' +
          '<div>' +
            '<div class="mc-humor-box"><strong>😉 طنز کلینیکی:</strong> ' + m.humor + '</div>' +
            '<button type="button" class="mc-details-btn">جزئیات علمی (ویلیامز و آپتودیت) ▾</button>' +
            '<div class="mc-details-box">' +
              '<div><strong>مکانیسم:</strong> ' + m.mechanism + '</div>' +
              '<div><strong>مدت اثر:</strong> ' + m.duration + '</div>' +
              '<div><strong>بازگشت باروری:</strong> ' + m.fertilityReturn + '</div>' +
            '</div>' +
          '</div>';

        var detBtn = card.querySelector('.mc-details-btn');
        var detBox = card.querySelector('.mc-details-box');
        detBtn.addEventListener('click', function () {
          var isOpen = detBox.classList.toggle('mc-open');
          detBtn.textContent = isOpen ? 'بستن جزئیات علمی ▴' : 'جزئیات علمی (ویلیامز و آپتودیت) ▾';
        });

        methodsGrid.appendChild(card);
      });
    }

    function renderAllDecision() {
      renderSelectedBar();
      renderConditions();
      renderMethods();
    }

    function updateCatTabsUI() {
      var btns = catTabs.querySelectorAll('.mc-cat-btn');
      btns.forEach(function (b) {
        if (b.getAttribute('data-mc-cat') === state.category) {
          b.classList.add('mc-active');
        } else {
          b.classList.remove('mc-active');
        }
      });
    }

    // رویدادهای جستجو (input, keyup, search)
    function handleSearch() {
      state.query = searchInput.value;
      renderConditions();
    }
    searchInput.addEventListener('input', handleSearch);
    searchInput.addEventListener('keyup', handleSearch);
    searchInput.addEventListener('search', handleSearch);

    searchClear.addEventListener('click', function () {
      searchInput.value = '';
      state.query = '';
      renderConditions();
      searchInput.focus();
    });

    // رویداد تب‌های دسته‌بندی
    catTabs.addEventListener('click', function (e) {
      var btn = e.target.closest('.mc-cat-btn');
      if (!btn) return;
      state.category = btn.getAttribute('data-mc-cat');
      updateCatTabsUI();
      renderConditions();
    });

    // رویداد پاک کردن همه
    resetAllBtn.addEventListener('click', function () {
      state.selectedIds = [];
      renderAllDecision();
    });

    // رویداد کیس‌های رایج مطب
    root.querySelectorAll('.mc-preset-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-mc-preset');
        state.selectedIds = (PRESETS[key] || []).slice();
        state.category = 'all';
        state.query = '';
        searchInput.value = '';
        updateCatTabsUI();
        renderAllDecision();
        var anchor = root.querySelector('#mc-results-anchor');
        if (anchor && anchor.scrollIntoView) {
          anchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    /* -----------------------------------------------------------------------
       بخش ۲: ماشین‌حساب پیشگیری اورژانسی (EC)
       ----------------------------------------------------------------------- */
    function renderEC() {
      var t = state.ec.time;
      var bmi = state.ec.bmi;
      var pref = state.ec.pref;
      var bf = state.ec.bf;

      if (t === '>120') {
        ecResultsEl.innerHTML =
          '<div class="mc-ec-card" style="border-color:#FCA5A5;background:#FEF2F2;">' +
            '<div class="mc-ec-card-head"><h4 class="mc-ec-card-title" style="color:#991B1B;">⚠️ بیش از ۱۲۰ ساعت (۵ روز) گذشته است</h4><span class="mc-badge mc-badge-4">خارج از بازه EC</span></div>' +
            '<p class="mc-ec-card-desc" style="color:#7F1D1D;">طبق UpToDate پس از ۱۲۰ ساعت، روش‌های پیشگیری اورژانسی اثربخشی تأییدشده ندارند. ۲ هفته پس از رابطه (یا در صورت تأخیر قاعدگی) تست بارداری انجام دهید و برای روش روتین مشاوره بگیرید.</p>' +
          '</div>';
        return;
      }

      var cards = [];
      if (pref === 'iud_ok') {
        cards.push({
          title: 'تعبیه آی‌یودی مسی (Cu-IUD) یا هورمونی ۵۲mg (LNG-IUD)',
          badge: 'mc-badge-1',
          rank: 'انتخاب اول (>۹۹٪ اثربخشی)',
          desc: 'مؤثرترین روش اورژانسی تا ۱۲۰ ساعت (۵ روز). اثربخشی آن کاملاً مستقل از BMI است، در شیردهی ایمن است و بلافاصله به‌عنوان پیشگیری بلندمدت ادامه می‌یابد.'
        });
      }

      var uliDesc = 'تک‌دوز خوراکی مؤثر تا ۱۲۰ ساعت (۵ روز). ';
      if (bmi === '>=30') uliDesc += 'در BMI ≥ 30 اثربخشی کمی کاهش می‌یابد اما همچنان از لوونورژسترل بهتر است (IUD ارجح است). ';
      else if (bmi === '25-30') uliDesc += 'در BMI بین ۲۵ تا ۲۹.۹ به‌وضوح از لوونورژسترل مؤثرتر است. ';
      uliDesc += '⚠️ قانون ۵ روز (UpToDate): شروع روش‌های هورمونی را تا ۵ روز پس از مصرف اولیپریستال به تعویق بیندازید.';
      if (bf === 'yes') uliDesc += ' 🤱 نکته شیردهی: در برخی گایدلاین‌ها توصیه به دوشیدن و دور ریختن شیر تا ۲۴ ساعت پس از مصرف می‌شود (در شیردهی، IUD یا لوونورژسترل ساده‌ترند).';

      cards.push({
        title: 'قرص اولیپریستال استات ۳۰ میلی‌گرم (Ella)',
        badge: (pref === 'oral_only' || t === '72-120' || bmi !== '<25') ? 'mc-badge-1' : 'mc-badge-2',
        rank: pref === 'oral_only' ? 'انتخاب اول خوراکی' : 'بهترین گزینه خوراکی',
        desc: uliDesc
      });

      if (t === '0-72') {
        var lngBadge = 'mc-badge-2';
        var lngDesc = 'تک‌دوز خوراکی بدون نسخه (OTC)؛ هرچه سریع‌تر در ۷۲ ساعت اول مصرف شود مؤثرتر است. در دوران شیردهی کاملاً ایمن است.';
        if (bmi === '25-30') {
          lngBadge = 'mc-badge-3';
          lngDesc = '⚠️ در BMI بین ۲۵ تا ۲۹.۹ اثربخشی لوونورژسترل کاهش می‌یابد؛ اولیپریستال یا IUD ارجح است.';
        } else if (bmi === '>=30') {
          lngBadge = 'mc-badge-4';
          lngDesc = '⚠️ در BMI ≥ 30 اثربخشی لوونورژسترل به‌شدت افت می‌کند؛ IUD (یا در صورت عدم تمایل، اولیپریستال) اکیداً ارجح است.';
        }
        cards.push({
          title: 'قرص لوونورژسترل ۱.۵ میلی‌گرم (تک‌دوز)',
          badge: lngBadge,
          rank: 'گزینه خوراکی تا ۷۲ ساعت',
          desc: lngDesc
        });
      } else {
        cards.push({
          title: 'قرص لوونورژسترل ۱.۵ میلی‌گرم',
          badge: 'mc-badge-4',
          rank: 'توصیه نمی‌شود (۷۲-۱۲۰ ساعت)',
          desc: 'پس از ۷۲ ساعت اثربخشی بسیار پایینی دارد. در این بازه از IUD یا اولیپریستال استات استفاده کنید.'
        });
      }

      ecResultsEl.innerHTML = cards.map(function (c) {
        return '<div class="mc-ec-card">' +
          '<div class="mc-ec-card-head">' +
            '<h4 class="mc-ec-card-title">' + c.title + '</h4>' +
            '<span class="mc-badge ' + c.badge + '">' + c.rank + '</span>' +
          '</div>' +
          '<p class="mc-ec-card-desc">' + c.desc + '</p>' +
        '</div>';
      }).join('');
    }

    root.querySelectorAll('.mc-opt-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-mc-ec-key');
        var val = btn.getAttribute('data-mc-ec-val');
        state.ec[key] = val;
        root.querySelectorAll('.mc-opt-btn[data-mc-ec-key="' + key + '"]').forEach(function (b) {
          b.classList.remove('mc-active');
        });
        btn.classList.add('mc-active');
        renderEC();
      });
    });

    /* -----------------------------------------------------------------------
       بخش ۳: نمودار Pure CSS ویلیامز ۲۶
       ----------------------------------------------------------------------- */
    function renderChart() {
      var mode = state.chartMode;
      chartNoteEl.innerHTML = mode === 'typical'
        ? '<strong>💡 مصرف معمول (Typical Use):</strong> واقعیت زندگی روزمره شامل فراموشی قرص یا استفاده نادرست. روش‌های LARC (ایمپلنت و IUD) تقریباً هیچ تفاوتی با مصرف ایده‌آل ندارند.'
        : '<strong>📘 مصرف ایده‌آل (Perfect Use):</strong> فرض می‌کند روش در طول یک سال کامل بدون حتی یک خطا استفاده شود.';

      barsWrapEl.innerHTML = CHART_DATA.map(function (d) {
        var val = mode === 'typical' ? d.typical : d.perfect;
        var pct = Math.max((val / 22) * 100, 2);
        return '<div>' +
          '<div class="mc-bar-row-head">' +
            '<span>' + d.name + '</span>' +
            '<span style="color:' + d.color + ';">' + val + '% شکست</span>' +
          '</div>' +
          '<div class="mc-bar-track">' +
            '<div class="mc-bar-fill" style="width:' + pct + '%;background:' + d.color + ';"></div>' +
          '</div>' +
        '</div>';
      }).join('');
    }

    btnTypical.addEventListener('click', function () {
      state.chartMode = 'typical';
      btnTypical.className = 'mc-chart-btn mc-active-typical';
      btnPerfect.className = 'mc-chart-btn';
      renderChart();
    });

    btnPerfect.addEventListener('click', function () {
      state.chartMode = 'perfect';
      btnPerfect.className = 'mc-chart-btn mc-active-perfect';
      btnTypical.className = 'mc-chart-btn';
      renderChart();
    });

    // اجرای اولیه تمام بخش‌ها
    renderAllDecision();
    renderEC();
    renderChart();
  }

  // راه‌اندازی امن بدون وابستگی به زمان لود صفحه
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

;
(function () {
  function reportHeight() {
    var height = Math.max(document.documentElement ? document.documentElement.scrollHeight : 0, document.body ? document.body.scrollHeight : 0);
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({type:'merso-contraception-engine-height',height:height},window.location.origin);
    }
  }
  function scheduleReport() {
    requestAnimationFrame(function(){reportHeight();setTimeout(reportHeight,120);setTimeout(reportHeight,500);});
  }
  window.addEventListener('load',scheduleReport);
  window.addEventListener('resize',scheduleReport);
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',scheduleReport); else scheduleReport();
  if(window.ResizeObserver&&document.documentElement) new ResizeObserver(scheduleReport).observe(document.documentElement);
  if(window.MutationObserver&&document.documentElement) new MutationObserver(scheduleReport).observe(document.documentElement,{childList:true,subtree:true,attributes:true});
})();