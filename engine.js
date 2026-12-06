
        const initEngine = () => {
            if (window.__MERSO_CONTRACEPTION_ENGINE_INITIALIZED__) return;
            window.__MERSO_CONTRACEPTION_ENGINE_INITIALIZED__ = true;

            const normalizeSearch = (value) => String(value ?? '')
                .normalize('NFKC')
                .replace(/[يى]/g, 'ی')
                .replace(/ك/g, 'ک')
                .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
                .replace(/[\u200c\u200d]/g, ' ')
                .replace(/\s+/g, '')
                .toLocaleLowerCase('fa');

            // -------------------------------------------------------------------------
            // ۱. تصاویر برداری (SVG) اختصاصی برای هر ۸ روش پیشگیری
            // -------------------------------------------------------------------------
            const METHOD_SVGS = {
                cu_iud: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#fffbeb"/>
                        <path d="M36 16 Q60 10 84 16 Q78 40 68 50 L68 62 L52 62 L52 50 Q42 40 36 16 Z" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2"/>
                        <line x1="47" y1="24" x2="73" y2="24" stroke="#b45309" stroke-width="3.2" stroke-linecap="round"/>
                        <line x1="60" y1="24" x2="60" y2="50" stroke="#d97706" stroke-width="3.2" stroke-linecap="round"/>
                        <line x1="50" y1="24" x2="55" y2="24" stroke="#f59e0b" stroke-width="4.2"/>
                        <line x1="65" y1="24" x2="70" y2="24" stroke="#f59e0b" stroke-width="4.2"/>
                        <path d="M58 51 Q56 59 59 64 M62 51 Q64 59 61 64" stroke="#b45309" stroke-width="1" fill="none"/>
                    </svg>`,
                lng_iud: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#f0fdfa"/>
                        <path d="M36 16 Q60 10 84 16 Q78 40 68 50 L68 62 L52 62 L52 50 Q42 40 36 16 Z" fill="#ffe4e6" stroke="#f43f5e" stroke-width="1.2"/>
                        <path d="M48 24 Q60 21 72 24" stroke="#0f766e" stroke-width="3.2" stroke-linecap="round" fill="none"/>
                        <line x1="60" y1="23" x2="60" y2="50" stroke="#0f766e" stroke-width="3.2" stroke-linecap="round"/>
                        <rect x="57" y="29" width="6" height="14" rx="2.5" fill="#14b8a6" stroke="#ffffff" stroke-width="0.8"/>
                        <path d="M58 51 Q56 59 59 64 M62 51 Q64 59 61 64" stroke="#0f766e" stroke-width="1" fill="none"/>
                    </svg>`,
                implant: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#f0fdfa"/>
                        <path d="M14 50 Q48 24 106 32 L106 58 Q50 54 14 66 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
                        <rect x="46" y="37" width="34" height="4.5" rx="2.2" fill="#0f766e" transform="rotate(-6 63 39)"/>
                        <circle cx="63" cy="39" r="11" fill="none" stroke="#0f766e" stroke-width="1.2" stroke-dasharray="3 2"/>
                    </svg>`,
                pop: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#ecfdf5"/>
                        <circle cx="46" cy="36" r="16" fill="#ffffff" stroke="#059669" stroke-width="2"/>
                        <text x="46" y="40" text-anchor="middle" font-family="Vazirmatn" font-size="10" font-weight="800" fill="#059669">POP</text>
                        <path d="M84 22 C84 22 94 34 94 41 A10 10 0 0 1 74 41 C74 34 84 22 84 22 Z" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
                    </svg>`,
                dmpa: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#fffbeb"/>
                        <rect x="66" y="16" width="38" height="40" rx="6" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
                        <rect x="66" y="16" width="38" height="11" rx="4" fill="#d97706"/>
                        <text x="85" y="45" text-anchor="middle" font-family="Vazirmatn" font-size="11" font-weight="800" fill="#b45309">۳ ماه</text>
                        <g transform="translate(14, 20) rotate(-25 20 18)">
                            <rect x="14" y="14" width="28" height="9" rx="2.5" fill="#ffffff" stroke="#0f766e" stroke-width="1.5"/>
                            <rect x="20" y="15.5" width="14" height="6" fill="#ccfbf1"/>
                            <line x1="42" y1="18.5" x2="54" y2="18.5" stroke="#0f766e" stroke-width="1.6"/>
                            <line x1="6" y1="18.5" x2="14" y2="18.5" stroke="#0f766e" stroke-width="1.6"/>
                        </g>
                    </svg>`,
                chc: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#fff1f2"/>
                        <rect x="18" y="15" width="50" height="42" rx="7" fill="#ffffff" stroke="#e11d48" stroke-width="1.5"/>
                        <circle cx="28" cy="25" r="3.5" fill="#fda4af"/><circle cx="38" cy="25" r="3.5" fill="#fda4af"/><circle cx="48" cy="25" r="3.5" fill="#fda4af"/><circle cx="58" cy="25" r="3.5" fill="#fda4af"/>
                        <circle cx="28" cy="36" r="3.5" fill="#fda4af"/><circle cx="38" cy="36" r="3.5" fill="#fda4af"/><circle cx="48" cy="36" r="3.5" fill="#fda4af"/><circle cx="58" cy="36" r="3.5" fill="#fda4af"/>
                        <circle cx="28" cy="47" r="3.5" fill="#e2e8f0"/><circle cx="38" cy="47" r="3.5" fill="#e2e8f0"/><circle cx="48" cy="47" r="3.5" fill="#e2e8f0"/><circle cx="58" cy="47" r="3.5" fill="#e2e8f0"/>
                        <circle cx="90" cy="36" r="14" fill="none" stroke="#0f766e" stroke-width="4.5"/>
                    </svg>`,
                barrier: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#eff6ff"/>
                        <path d="M60 11 L86 20 V38 C86 51 75 59 60 64 C45 59 34 51 34 38 V20 L60 11Z" fill="#0f766e" fill-opacity="0.12" stroke="#0f766e" stroke-width="1.8"/>
                        <text x="60" y="36" text-anchor="middle" font-family="Vazirmatn" font-size="9.5" font-weight="800" fill="#0f766e">محافظ STI</text>
                        <path d="M54 45 L58 49 L67 41" stroke="#0f766e" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
                    </svg>`,
                permanent: `
                    <svg viewBox="0 0 120 72" class="w-full h-16" xmlns="http://www.w3.org/2000/svg">
                        <rect width="120" height="72" rx="12" fill="#f0fdfa"/>
                        <circle cx="60" cy="36" r="23" fill="#ffffff" stroke="#0f766e" stroke-width="1.8"/>
                        <rect x="50" y="34" width="20" height="15" rx="3.5" fill="#0f766e"/>
                        <path d="M54 34 V28 A6 6 0 0 1 66 28 V34" fill="none" stroke="#0f766e" stroke-width="2.5" stroke-linecap="round"/>
                        <circle cx="60" cy="41.5" r="2" fill="#ffffff"/>
                    </svg>`
            };

            // -------------------------------------------------------------------------
            // ۲. دیتابیس ۸ روش پیشگیری (بر اساس Williams 26th Ed & UpToDate)
            // -------------------------------------------------------------------------
            const METHODS = [
                {
                    id: 'implant',
                    name: 'ایمپلنت زیرپوستی (Nexplanon)',
                    shortName: 'ایمپلنت',
                    efficacyRank: 1,
                    tier: 'سطح ۱ (LARC)',
                    perfectFail: '0.1%',
                    typicalFail: '0.1%',
                    duration: '۳ سال (مطالعات جدید تا ۵ سال)',
                    mechanism: 'مهار تخمک‌گذاری + غلیظ کردن موکوس دهانه رحم (اتونوژسترل).',
                    fertilityReturn: 'فوری پس از خروج',
                    stiProtection: 'ندارد (نیاز به کاندوم برای محافظت STI)',
                    humor: '«بذار و فراموش کن!» حتی اگر کلید خانه‌ات را هر روز گم می‌کنی، این میله کوچک حواسش به تو هست.'
                },
                {
                    id: 'lng_iud',
                    name: 'آی‌یودی هورمونی (LNG-IUD)',
                    shortName: 'LNG-IUD',
                    efficacyRank: 2,
                    tier: 'سطح ۱ (LARC)',
                    perfectFail: '0.1-0.4%',
                    typicalFail: '0.1-0.4%',
                    duration: 'تا ۸ سال (نوع ۵۲mg مثل میرنا)',
                    mechanism: 'غلیظ کردن موکوس سرویکس + نازک کردن آندومتر (اثر موضعی لوونورژسترل).',
                    fertilityReturn: 'فوری پس از خروج',
                    stiProtection: 'ندارد',
                    humor: 'هم پیشگیری فوق‌العاده، هم خداحافظی با پریودهای سنگین و کلافه‌کننده! دو نشان با یک تیر.'
                },
                {
                    id: 'permanent',
                    name: 'عقیم‌سازی دائمی (وازکتومی / سالپنژکتومی)',
                    shortName: 'دائمی',
                    efficacyRank: 3,
                    tier: 'سطح ۱ (دائمی)',
                    perfectFail: '0.1-0.5%',
                    typicalFail: '0.15-0.5%',
                    duration: 'دائمی',
                    mechanism: 'انسداد مسیر اسپرم (وازکتومی) یا برداشتن/بستن لوله‌های رحمی.',
                    fertilityReturn: 'دائمی (غیرقابل‌برگشت در نظر گرفته شود)',
                    stiProtection: 'ندارد',
                    humor: 'وقتی ۱۰۰٪ مطمئنید پرونده بچه‌دار شدن بسته شده! (وازکتومی ایمن‌تر و ارزان‌تر از بستن لوله زنان است).'
                },
                {
                    id: 'cu_iud',
                    name: 'آی‌یودی مسی (Cu-IUD T380A)',
                    shortName: 'Cu-IUD',
                    efficacyRank: 4,
                    tier: 'سطح ۱ (بدون هورمون)',
                    perfectFail: '0.6%',
                    typicalFail: '0.8%',
                    duration: '۱۰ تا ۱۲ سال',
                    mechanism: 'واکنش التهابی استریل موضعی (سمی برای اسپرم) — کاملاً بدون هورمون.',
                    fertilityReturn: 'فوری پس از خروج',
                    stiProtection: 'ندارد',
                    humor: 'یک دهه آرامشِ بدون هورمون! فقط روزهای اول پریود، کیسه آب گرمت را دم دست نگه دار.'
                },
                {
                    id: 'dmpa',
                    name: 'آمپول سه‌ماهه (دپوپروورا / DMPA)',
                    shortName: 'DMPA',
                    efficacyRank: 5,
                    tier: 'سطح ۲',
                    perfectFail: '0.2%',
                    typicalFail: '4%',
                    duration: 'هر ۳ ماه (۱۳ هفته)',
                    mechanism: 'مهار تخمک‌گذاری با دوز بالای پروژستین (مدروکسی‌پروژسترون).',
                    fertilityReturn: 'تأخیر در بازگشت باروری (میانگین ۱۰ ماه)',
                    stiProtection: 'ندارد',
                    humor: 'فقط سالی ۴ بار یادآوری می‌خواهد؛ اما اگر سال بعد قصد بارداری داری، سمتش نرو!'
                },
                {
                    id: 'chc',
                    name: 'روش‌های ترکیبی (قرص COC، پچ، حلقه)',
                    shortName: 'CHC',
                    efficacyRank: 6,
                    tier: 'سطح ۲',
                    perfectFail: '0.3%',
                    typicalFail: '7%',
                    duration: 'روزانه (قرص) / هفتگی (پچ) / ماهانه (حلقه)',
                    mechanism: 'مهار تخمک‌گذاری با ترکیب استروژن + پروژستین.',
                    fertilityReturn: 'فوری پس از قطع',
                    stiProtection: 'ندارد',
                    humor: 'اگر آلارم گوشی‌ات را هر شب Snooze می‌کنی، شاید حلقه ماهانه از قرص روزانه بهتر باشد!'
                },
                {
                    id: 'pop',
                    name: 'قرص تک‌هورمونی پروژستینی (POP)',
                    shortName: 'POP',
                    efficacyRank: 7,
                    tier: 'سطح ۲',
                    perfectFail: '0.3%',
                    typicalFail: '7%',
                    duration: 'مصرف روزانه (ساعت دقیق)',
                    mechanism: 'غلیظ کردن موکوس سرویکس (و مهار تخمک‌گذاری در نوع دروسپیرنون).',
                    fertilityReturn: 'فوری پس از قطع',
                    stiProtection: 'ندارد',
                    humor: 'دوست صمیمی مادران شیرده و کسانی که با استروژن میانه خوبی ندارند!'
                },
                {
                    id: 'barrier',
                    name: 'کاندوم و روش‌های سدی (Barrier)',
                    shortName: 'کاندوم',
                    efficacyRank: 8,
                    tier: 'سطح ۳',
                    perfectFail: '2%',
                    typicalFail: '13%',
                    duration: 'در هر رابطه',
                    mechanism: 'ایجاد سد فیزیکی مانع ورود اسپرم.',
                    fertilityReturn: 'فوری',
                    stiProtection: 'تنها روش محافظت‌کننده در برابر عفونت‌های مقاربتی (STI/HIV)!',
                    humor: 'قهرمان بی‌رقیب در برابر STI! ترکیبش با روش‌های سطح ۱ یعنی «محافظت دوگانه».'
                }
            ];

            // -------------------------------------------------------------------------
            // ۳. دیتابیس ۱۹ شرایط پزشکی دقیقاً طبق CDC US MEC 2024 & UpToDate
            // -------------------------------------------------------------------------
            const CONDITIONS = [
                {
                    id: 'migraine_aura',
                    label: 'میگرن با اورا (در هر سنی)',
                    cat: 'neuro',
                    mec: { cu_iud: 1, lng_iud: 2, implant: 2, pop: 2, dmpa: 2, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): افزایش چشمگیر ریسک سکته مغزی ایسکمیک با استروژن.'
                    }
                },
                {
                    id: 'migraine_no_aura',
                    label: 'میگرن بدون اورا',
                    cat: 'neuro',
                    mec: { cu_iud: 1, lng_iud: 2, implant: 2, pop: 1, dmpa: 2, chc: 2, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'نکته آپتودیت: در CDC US MEC در تمام سنین MEC 2 است (برخلاف WHO که بالای ۳۵ سال را ۳ می‌داند).'
                    }
                },
                {
                    id: 'htn_mod',
                    label: 'فشار خون کنترل‌شده یا 140-159/90-99',
                    cat: 'cardio',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 1, pop: 1, dmpa: 2, chc: 3, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع نسبی (MEC 3): استروژن می‌تواند فشار خون را تشدید و ریسک قلبی-عروقی را افزایش دهد.'
                    }
                },
                {
                    id: 'htn_sev',
                    label: 'فشار خون شدید (≥160/100) یا بیماری عروقی',
                    cat: 'cardio',
                    mec: { cu_iud: 1, lng_iud: 2, implant: 2, pop: 2, dmpa: 3, chc: 4, barrier: 1, permanent: 2 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک بالای سکته مغزی و انفارکتوس میوکارد.',
                        dmpa: 'احتیاط (MEC 3): در فشار خون شدید و بیماری عروقی توصیه نمی‌شود.'
                    }
                },
                {
                    id: 'smoke_ge15',
                    label: 'سیگار در سن ≥۳۵ سال (≥۱۵ نخ/روز)',
                    cat: 'cardio',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 1, pop: 1, dmpa: 1, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک بسیار بالای سکته قلبی و ترومبوآمبولی.'
                    }
                },
                {
                    id: 'smoke_lt15',
                    label: 'سیگار در سن ≥۳۵ سال (<۱۵ نخ/روز)',
                    cat: 'cardio',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 1, pop: 1, dmpa: 1, chc: 3, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع نسبی (MEC 3): ترجیح با روش‌های بدون استروژن است.'
                    }
                },
                {
                    id: 'bf_lt21',
                    label: 'شیردهی زیر ۲۱ روز پس از زایمان',
                    cat: 'gyn',
                    mec: { cu_iud: 2, lng_iud: 2, implant: 2, pop: 2, dmpa: 2, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک بالای VTE پس از زایمان + کاهش تولید شیر مادر.',
                        cu_iud: 'نکته زمان تعبیه: تعبیه فوری تا ۴۸ ساعت پس از زایمان مجاز (MEC 2)؛ از ۴۸ ساعت تا ۴ هفته MEC 3 است.',
                        lng_iud: 'نکته زمان تعبیه: مشابه IUD مسی، تا ۴۸ ساعت مجاز (MEC 2) و بین ۴۸ ساعت تا ۴ هفته MEC 3 است.'
                    }
                },
                {
                    id: 'bf_21_29',
                    label: 'شیردهی ۲۱ تا ۲۹ روز پس از زایمان',
                    cat: 'gyn',
                    mec: { cu_iud: 3, lng_iud: 3, implant: 1, pop: 1, dmpa: 1, chc: 3, barrier: 1, permanent: 1 },
                    notes: {
                        cu_iud: 'MEC 3 قبل از هفته ۴ به دلیل ریسک پرفوراسیون رحم (پس از هفته ۴ به MEC 1 تبدیل می‌شود).',
                        lng_iud: 'MEC 3 قبل از هفته ۴ به دلیل ریسک پرفوراسیون (پس از هفته ۴ به MEC 1 تبدیل می‌شود).',
                        chc: 'MEC 3: نگرانی از کاهش شیر مادر و ریسک ترومبوز.'
                    }
                },
                {
                    id: 'vte_history',
                    label: 'سابقه DVT/PE یا ترومبوفیلی (بدون آنتی‌کواگولان)',
                    cat: 'heme',
                    mec: { cu_iud: 1, lng_iud: 2, implant: 2, pop: 2, dmpa: 3, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک بسیار بالای عود ترومبوآمبولی وریدی.',
                        dmpa: 'آپدیت ۲۰۲۴ (MEC 3): احتیاط در بیماران با ریسک بالای ترومبوآمبولی.'
                    }
                },
                {
                    id: 'breast_ca',
                    label: 'سرطان پستان فعلی (یا سابقه <۵ سال)',
                    cat: 'gyn',
                    mec: { cu_iud: 1, lng_iud: 4, implant: 4, pop: 4, dmpa: 4, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        lng_iud: 'منع مطلق (MEC 4): تمامی روش‌های هورمونی در سرطان پستان فعال ممنوع‌اند.',
                        implant: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
                        pop: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
                        dmpa: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
                        chc: 'منع مطلق (MEC 4): روش هورمونی ممنوع است.',
                        cu_iud: 'بهترین گزینه برگشت‌پذیر بدون هورمون (MEC 1).'
                    }
                },
                {
                    id: 'obesity',
                    label: 'چاقی (BMI ≥ 30)',
                    cat: 'metabolic',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 1, pop: 1, dmpa: 1, chc: 2, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'MEC 2: توجه کنید که پچ پوستی در وزن ≥ ۹۰ کیلوگرم اثربخشی کمتری دارد.'
                    }
                },
                {
                    id: 'bariatric',
                    label: 'جراحی باریاتریک مال‌ابسورپتیو (بای‌پس معده)',
                    cat: 'metabolic',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 1, pop: 3, dmpa: 1, chc: 3, barrier: 1, permanent: 1 },
                    notes: {
                        pop: 'MEC 3: کاهش جذب خوراکی قرص در جراحی‌های مال‌ابسورپتیو.',
                        chc: 'قرص خوراکی MEC 3 (کاهش جذب)؛ اما پچ پوستی و حلقه واژینال MEC 1 هستند!'
                    }
                },
                {
                    id: 'dm_vasc',
                    label: 'دیابت با عارضه عروقی یا >۲۰ سال',
                    cat: 'metabolic',
                    mec: { cu_iud: 1, lng_iud: 2, implant: 2, pop: 2, dmpa: 3, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک بالای حوادث عروقی.',
                        dmpa: 'MEC 3: به دلیل اثرات متابولیک و عروقی.'
                    }
                },
                {
                    id: 'sickle_cell',
                    label: 'بیماری سلول داسی‌شکل (Sickle Cell - آپدیت ۲۰۲۴)',
                    cat: 'heme',
                    mec: { cu_iud: 2, lng_iud: 1, implant: 1, pop: 1, dmpa: 2, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'آپدیت ۲۰۲۴ (MEC 4): به دلیل ریسک بالای ترومبوز از ۲ به ۴ (منع مطلق) ارتقا یافت!',
                        dmpa: 'MEC 2 (و در صورت وجود ریسک بالای VTE برابر MEC 3 است).'
                    }
                },
                {
                    id: 'ckd_nephrotic',
                    label: 'سندرم نفروتیک / CKD شدید (آپدیت ۲۰۲۴)',
                    cat: 'heme',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 1, pop: 1, dmpa: 2, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'آپدیت ۲۰۲۴ (MEC 4): منع مطلق به دلیل وضعیت هایپرکواگولابل.',
                        dmpa: 'MEC 2 (در صورت ریسک بالای ترومبوز MEC 3).'
                    }
                },
                {
                    id: 'sle_apl',
                    label: 'لوپوس (SLE) با آنتی‌بادی آنتی‌فسفولیپید مثبت',
                    cat: 'heme',
                    mec: { cu_iud: 1, lng_iud: 3, implant: 3, pop: 3, dmpa: 3, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک بسیار بالای ترومبوز شریانی و وریدی.',
                        lng_iud: 'MEC 3: احتیاط به دلیل ریسک ترومبوز با پروژستین‌ها در حضور aPL.',
                        implant: 'MEC 3: احتیاط در حضور آنتی‌بادی آنتی‌فسفولیپید.',
                        pop: 'MEC 3: احتیاط در حضور آنتی‌بادی آنتی‌فسفولیپید.',
                        dmpa: 'MEC 3: احتیاط در حضور آنتی‌بادی آنتی‌فسفولیپید.',
                        cu_iud: 'بهترین و ایمن‌ترین انتخاب (MEC 1).'
                    }
                },
                {
                    id: 'aed_rifampin',
                    label: 'داروهای ضدتشنج القاکننده آنزیم (کاربامازپین/فنی‌توئین/توپیرامات) یا ریفامپین',
                    cat: 'neuro',
                    mec: { cu_iud: 1, lng_iud: 1, implant: 2, pop: 3, dmpa: 1, chc: 3, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'MEC 3: القای آنزیم‌های کبدی (CYP450) باعث کاهش شدید اثربخشی و بارداری ناخواسته می‌شود.',
                        pop: 'MEC 3: کاهش اثربخشی به دلیل تداخل آنزیمی.',
                        implant: 'MEC 2: کاهش نسبی اثربخشی در مصرف همزمان با القاکننده‌های قوی آنزیمی.',
                        dmpa: 'مزیت بزرگ (MEC 1): بدون تداخل آنزیمی با داروهای ضدتشنج!'
                    }
                },
                {
                    id: 'hmb',
                    label: 'خونریزی شدید قاعدگی (HMB) یا آندومتریوز',
                    cat: 'gyn',
                    mec: { cu_iud: 2, lng_iud: 1, implant: 1, pop: 1, dmpa: 1, chc: 1, barrier: 1, permanent: 1 },
                    notes: {
                        lng_iud: 'خط اول درمان! (MEC 1): کاهش تا ۹۰٪ خونریزی قاعدگی و درد آندومتریوز.',
                        cu_iud: 'MEC 2: می‌تواند خونریزی و درد قاعدگی را تشدید کند؛ انتخاب اول نیست.'
                    }
                },
                {
                    id: 'cirrhosis_adenoma',
                    label: 'سیروز دکامپانسه یا آدنوم کبدی',
                    cat: 'metabolic',
                    mec: { cu_iud: 1, lng_iud: 3, implant: 3, pop: 3, dmpa: 3, chc: 4, barrier: 1, permanent: 1 },
                    notes: {
                        chc: 'منع مطلق (MEC 4): ریسک رشد/پارگی آدنوم کبدی و تشدید نارسایی کبدی.',
                        lng_iud: 'MEC 3: متابولیسم کبدی هورمون‌ها.',
                        implant: 'MEC 3: متابولیسم کبدی هورمون‌ها.',
                        pop: 'MEC 3: متابولیسم کبدی هورمون‌ها.',
                        dmpa: 'MEC 3: متابولیسم کبدی هورمون‌ها.'
                    }
                }
            ];

            // -------------------------------------------------------------------------
            // ۴. وضعیت (State) موتور تصمیم‌گیری
            // -------------------------------------------------------------------------
            const state = {
                selectedConditions: new Set(),
                activeCategory: 'all',
                searchQuery: '',
                ec: {
                    time: '0-72',
                    bmi: '<25',
                    pref: 'any'
                }
            };

            const MEC_LABELS = {
                1: { text: 'MEC 1 • آزاد / بی‌مانع', badgeClass: 'mec-badge-1', borderClass: 'mec-card-border-1' },
                2: { text: 'MEC 2 • مزایا > ریسک', badgeClass: 'mec-badge-2', borderClass: 'mec-card-border-2' },
                3: { text: 'MEC 3 • ریسک > مزایا', badgeClass: 'mec-badge-3', borderClass: 'mec-card-border-3' },
                4: { text: 'MEC 4 • منع مطلق', badgeClass: 'mec-badge-4', borderClass: 'mec-card-border-4' }
            };

            // -------------------------------------------------------------------------
            // ۵. رندر چیپ‌های شرایط پزشکی
            // -------------------------------------------------------------------------
            const conditionsGrid = document.getElementById('conditions-grid');
            const selectedCounter = document.getElementById('selected-counter');
            const btnReset = document.getElementById('btn-reset-conditions');

            function renderConditionChips() {
                conditionsGrid.innerHTML = '';
                const q = normalizeSearch(state.searchQuery);

                const filtered = CONDITIONS.filter(c => {
                    const matchCat = state.activeCategory === 'all' || c.cat === state.activeCategory;
                    const matchQuery = !q || normalizeSearch(c.label).includes(q);
                    return matchCat && matchQuery;
                });

                if (filtered.length === 0) {
                    conditionsGrid.innerHTML = `<p class="text-sm text-slate-400 py-2">هیچ شرایطی با عبارت «${state.searchQuery}» یافت نشد.</p>`;
                    return;
                }

                filtered.forEach(cond => {
                    const isSelected = state.selectedConditions.has(cond.id);
                    const btn = document.createElement('button');
                    btn.type = 'button';
                    btn.className = isSelected
                        ? 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#0f766e] text-white border border-[#0f766e] shadow-sm transition-all flex items-center gap-1.5'
                        : 'px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium bg-white text-slate-700 border border-slate-300 hover:border-[#0f766e] hover:bg-teal-50/50 transition-all flex items-center gap-1.5';

                    btn.innerHTML = `
                        <span>${isSelected ? '✓' : '+'}</span>
                        <span>${cond.label}</span>
                    `;

                    btn.addEventListener('click', () => {
                        if (state.selectedConditions.has(cond.id)) {
                            state.selectedConditions.delete(cond.id);
                        } else {
                            state.selectedConditions.add(cond.id);
                        }
                        updateAllDecisionUI();
                    });

                    conditionsGrid.appendChild(btn);
                });
            }

            // -------------------------------------------------------------------------
            // ۶. منطق تجمیع (Math.max) و رندر نتایج ۸ روش
            // -------------------------------------------------------------------------
            const summaryBanner = document.getElementById('summary-banner');
            const resultsGrid = document.getElementById('methods-results-grid');

            function updateAllDecisionUI() {
                // بروزرسانی شمارنده و دکمه ریست
                const count = state.selectedConditions.size;
                selectedCounter.textContent = count === 0 ? '۰ شرایط انتخاب شده' : `${count} شرایط انتخاب شده`;
                if (count > 0) {
                    selectedCounter.className = 'px-3 py-1.5 rounded-xl bg-teal-50 text-[#0f766e] text-xs font-extrabold border border-teal-200';
                    btnReset.classList.remove('hidden');
                } else {
                    selectedCounter.className = 'px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-extrabold border border-slate-200';
                    btnReset.classList.add('hidden');
                }

                renderConditionChips();
                renderMethodResults();
            }

            function renderMethodResults() {
                const selectedCondObjs = CONDITIONS.filter(c => state.selectedConditions.has(c.id));

                // محاسبه MEC نهایی برای هر روش
                const evaluatedMethods = METHODS.map(method => {
                    if (selectedCondObjs.length === 0) {
                        return {
                            ...method,
                            finalMec: 1,
                            triggeredNotes: [],
                            isDefault: true
                        };
                    }

                    let maxMec = 1;
                    const triggeredNotes = [];

                    selectedCondObjs.forEach(cond => {
                        const val = cond.mec[method.id] || 1;
                        if (val > maxMec) maxMec = val;

                        // ثبت دلیل بالینی اگر MEC >= 3 یا یادداشت اختصاصی وجود داشته باشد
                        if (cond.notes && cond.notes[method.id]) {
                            triggeredNotes.push({
                                condLabel: cond.label,
                                mec: val,
                                text: cond.notes[method.id]
                            });
                        } else if (val >= 3) {
                            triggeredNotes.push({
                                condLabel: cond.label,
                                mec: val,
                                text: val === 4 ? 'منع مطلق (MEC 4) به دلیل این شرایط.' : 'ریسک بیشتر از مزایا (MEC 3).'
                            });
                        }
                    });

                    return {
                        ...method,
                        finalMec: maxMec,
                        triggeredNotes,
                        isDefault: false
                    };
                });

                // مرتب‌سازی خودکار: ابتدا ایمن‌ترین (MEC 1 -> 2 -> 3 -> 4)، سپس بالاترین اثربخشی
                evaluatedMethods.sort((a, b) => {
                    if (a.finalMec !== b.finalMec) return a.finalMec - b.finalMec;
                    return a.efficacyRank - b.efficacyRank;
                });

                // محاسبه آمار بنر خلاصه
                const safeCount = evaluatedMethods.filter(m => m.finalMec <= 2).length;
                const cautionCount = evaluatedMethods.filter(m => m.finalMec === 3).length;
                const contraCount = evaluatedMethods.filter(m => m.finalMec === 4).length;

                summaryBanner.innerHTML = `
                    <div>
                        <h3 class="text-base sm:text-lg font-black text-slate-900">
                            ${selectedCondObjs.length === 0
                                ? 'نتیجه برای: فرد سالم بدون بیماری زمینه‌ای (مرتب‌شده بر اساس بالاترین اثربخشی)'
                                : `نتیجه تجمیعی برای ${selectedCondObjs.length} شرایط انتخاب‌شده (مرتب‌شده از ایمن‌ترین به ممنوع‌ترین):`
                            }
                        </h3>
                        ${selectedCondObjs.length > 0 ? `
                            <div class="flex flex-wrap gap-1.5 mt-2">
                                ${selectedCondObjs.map(c => `<span class="px-2.5 py-0.5 rounded-lg bg-slate-100 text-slate-700 text-[11px] font-bold border border-slate-200">${c.label}</span>`).join('')}
                            </div>
                        ` : ''}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 shrink-0">
                        <span class="mec-badge-1 px-3 py-1.5 rounded-xl text-xs font-extrabold">ایمن (MEC 1-2): ${safeCount} روش</span>
                        <span class="mec-badge-3 px-3 py-1.5 rounded-xl text-xs font-extrabold">احتیاط (MEC 3): ${cautionCount} روش</span>
                        <span class="mec-badge-4 px-3 py-1.5 rounded-xl text-xs font-extrabold">ممنوع (MEC 4): ${contraCount} روش</span>
                    </div>
                `;

                // رندر کارت‌های روش‌ها
                resultsGrid.innerHTML = '';
                evaluatedMethods.forEach(item => {
                    const mecMeta = MEC_LABELS[item.finalMec];
                    const card = document.createElement('div');
                    card.className = `bg-white rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition-all p-4 flex flex-col justify-between ${mecMeta.borderClass} ${item.finalMec === 4 ? 'opacity-90 bg-rose-50/20' : ''}`;

                    // بخش دلایل بالینی
                    let notesHtml = '';
                    if (item.triggeredNotes.length > 0) {
                        notesHtml = `
                            <div class="mt-3 space-y-1.5">
                                ${item.triggeredNotes.map(n => `
                                    <div class="p-2.5 rounded-xl text-xs leading-relaxed ${n.mec === 4 ? 'bg-rose-50 text-rose-900 border border-rose-200' : n.mec === 3 ? 'bg-amber-50 text-amber-900 border border-amber-200' : 'bg-sky-50 text-sky-900 border border-sky-200'}">
                                        <span class="font-extrabold block mb-0.5">• ${n.condLabel}:</span>
                                        ${n.text}
                                    </div>
                                `).join('')}
                            </div>
                        `;
                    } else if (!item.isDefault) {
                        notesHtml = `
                            <div class="mt-3 p-2.5 rounded-xl bg-emerald-50/70 text-emerald-900 border border-emerald-200/70 text-xs">
                                ✓ بدون منع مصرف یا تداخل مهم در شرایط انتخاب‌شده.
                            </div>
                        `;
                    }

                    card.innerHTML = `
                        <div>
                            <!-- تصویر SVG و بج MEC -->
                            <div class="mb-3 rounded-xl overflow-hidden border border-slate-100">
                                ${METHOD_SVGS[item.id]}
                            </div>

                            <div class="flex items-center justify-between gap-2 mb-2">
                                <span class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold ${mecMeta.badgeClass}">${mecMeta.text}</span>
                                <span class="text-[11px] font-bold text-slate-500">${item.tier}</span>
                            </div>

                            <h4 class="text-base font-extrabold text-slate-900 leading-snug">${item.name}</h4>
                            <!-- آمار شکست سریع -->
                            <div class="grid grid-cols-2 gap-2 mt-3 bg-slate-50 p-2 rounded-xl border border-slate-100 text-center">
                                <div>
                                    <div class="text-[10px] text-slate-500">شکست ایده‌آل</div>
                                    <div class="text-xs font-black text-[#0f766e]">${item.perfectFail}</div>
                                </div>
                                <div class="border-r border-slate-200">
                                    <div class="text-[10px] text-slate-500">شکست معمول</div>
                                    <div class="text-xs font-black text-rose-600">${item.typicalFail}</div>
                                </div>
                            </div>

                            ${notesHtml}
                        </div>

                        <div class="mt-4 pt-3 border-t border-slate-100 space-y-2.5">
                            <!-- طنز کلینیکی -->
                            <div class="p-2.5 rounded-xl bg-amber-50/70 border border-amber-200/60 text-[11px] text-amber-950 leading-relaxed">
                                <span class="font-extrabold text-amber-800">😉 طنز کلینیکی:</span> ${item.humor}
                            </div>

                            <!-- دکمه باز/بسته کردن جزئیات علمی -->
                            <button type="button" class="toggle-details-btn w-full py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all flex items-center justify-center gap-1">
                                <span>جزئیات علمی (ویلیامز و آپتودیت)</span>
                                <span class="arrow-icon transition-transform">▾</span>
                            </button>

                            <div class="details-panel p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1.5 leading-relaxed">
                                <div><strong class="text-slate-900">مکانیسم:</strong> ${item.mechanism}</div>
                                <div><strong class="text-slate-900">مدت اثر:</strong> ${item.duration}</div>
                                <div><strong class="text-slate-900">بازگشت باروری:</strong> ${item.fertilityReturn}</div>
                                <div><strong class="text-slate-900">محافظت STI:</strong> ${item.stiProtection}</div>
                            </div>
                        </div>
                    `;

                    // رویداد باز و بسته کردن جزئیات علمی
                    const toggleBtn = card.querySelector('.toggle-details-btn');
                    const panel = card.querySelector('.details-panel');
                    const arrow = card.querySelector('.arrow-icon');
                    toggleBtn.addEventListener('click', () => {
                        const isOpen = panel.classList.toggle('open');
                        arrow.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
                    });

                    resultsGrid.appendChild(card);
                });
            }

            // رویدادهای جستجو، تب‌ها، دکمه ریست و کیس‌های رایج
            document.getElementById('condition-search').addEventListener('input', (e) => {
                state.searchQuery = e.target.value;
                renderConditionChips();
            });

            document.querySelectorAll('.cat-tab').forEach(tab => {
                tab.addEventListener('click', () => {
                    document.querySelectorAll('.cat-tab').forEach(t => {
                        t.className = 'cat-tab px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all';
                    });
                    tab.className = 'cat-tab active px-3 py-2 rounded-xl text-xs font-bold bg-[#0f766e] text-white transition-all';
                    state.activeCategory = tab.dataset.cat;
                    renderConditionChips();
                });
            });

            btnReset.addEventListener('click', () => {
                state.selectedConditions.clear();
                updateAllDecisionUI();
            });

            const PRESETS = {
                bf_15d: ['bf_lt21'],
                smoke_migraine: ['smoke_ge15', 'migraine_aura'],
                dvt_hmb: ['vte_history', 'hmb'],
                epilepsy_obese: ['aed_rifampin', 'obesity']
            };

            document.querySelectorAll('.preset-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const presetKey = btn.dataset.preset;
                    state.selectedConditions = new Set(PRESETS[presetKey] || []);
                    state.activeCategory = 'all';
                    state.searchQuery = '';
                    document.getElementById('condition-search').value = '';
                    document.querySelectorAll('.cat-tab').forEach(t => {
                        t.className = t.dataset.cat === 'all'
                            ? 'cat-tab active px-3 py-2 rounded-xl text-xs font-bold bg-[#0f766e] text-white transition-all'
                            : 'cat-tab px-3 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all';
                    });
                    updateAllDecisionUI();
                    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
                });
            });

            // اجرای اولیه موتور
            updateAllDecisionUI();

            // -------------------------------------------------------------------------
            // ۷. ماشین‌حساب تعاملی پیشگیری اورژانسی (EC) بر اساس UpToDate
            // -------------------------------------------------------------------------
            const ecOutput = document.getElementById('ec-output');

            function renderECOutput() {
                const { time, bmi, pref } = state.ec;

                if (time === '>120') {
                    ecOutput.innerHTML = `
                        <div class="p-5 rounded-2xl bg-rose-50 border-2 border-rose-200 space-y-2">
                            <div class="flex items-center gap-2 text-rose-800 font-black text-base">
                                <span>⚠️</span>
                                <span>بیش از ۱۲۰ ساعت (۵ روز) سپری شده است</span>
                            </div>
                            <p class="text-sm text-rose-900 leading-relaxed">
                                طبق گایدلاین UpToDate، پس از گذشت ۱۲۰ ساعت از رابطه محافظت‌نشده، هیچ‌یک از روش‌های پیشگیری اورژانسی (قرص یا IUD) اثربخشی تأییدشده‌ای برای جلوگیری از آن رابطه ندارند.
                            </p>
                            <p class="text-xs font-bold text-rose-800 bg-white p-3 rounded-xl border border-rose-200">
                                اقدام توصیه‌شده: ۲ هفته پس از رابطه (یا در صورت تأخیر قاعدگی) تست بارداری (بتا-hCG) انجام دهید و برای شروع یک روش پیشگیری روتین با پزشک مشورت کنید.
                            </p>
                        </div>
                    `;
                    return;
                }

                const cards = [];

                // ۱. IUD (مسی یا LNG 52mg)
                if (pref === 'any') {
                    cards.push({
                        rank: 'انتخاب اول (مؤثرترین روش • >۹۹٪)',
                        badge: 'mec-badge-1',
                        title: 'تعبیه آی‌یودی مسی (Cu-IUD) یا هورمونی ۵۲mg (LNG-IUD)',
                        desc: 'مؤثرترین روش پیشگیری اورژانسی تا ۱۲۰ ساعت (۵ روز) پس از رابطه. اثربخشی آن کاملاً مستقل از BMI است و بلافاصله به‌عنوان روش پیشگیری طولانی‌مدت (۸ تا ۱۰ سال) ادامه می‌یابد.'
                    });
                }

                // ۲. اولیپریستال استات (Ella 30mg)
                const isUlipristalTop = pref === 'oral' || time === '72-120' || bmi !== '<25';
                cards.push({
                    rank: pref === 'oral' ? 'انتخاب اول خوراکی (تا ۱۲۰ ساعت)' : 'انتخاب دوم / بهترین گزینه خوراکی',
                    badge: isUlipristalTop ? 'mec-badge-1' : 'mec-badge-2',
                    title: 'قرص اولیپریستال استات ۳۰ میلی‌گرم (Ella)',
                    desc: `تک‌دوز خوراکی مؤثر تا ۱۲۰ ساعت (۵ روز). ${bmi === '>=30' ? 'در BMI ≥ 30 اثربخشی آن ممکن است کمی کاهش یابد اما همچنان از لوونورژسترل بهتر است (IUD ارجح است).' : bmi === '25-29.9' ? 'در BMI بین ۲۵ تا ۲۹.۹ به‌وضوح از لوونورژسترل مؤثرتر است.' : 'حتی نزدیک به زمان تخمک‌گذاری بسیار مؤثر است.'} ⚠️ نکته مهم آپتودیت: شروع مجدد روش‌های هورمونی را ۵ روز پس از مصرف آن به تعویق بیندازید.`
                });

                // ۳. لوونورژسترل ۱.۵mg
                if (time === '0-72') {
                    let lngBadge = 'mec-badge-2';
                    let lngNote = 'در دسترس‌ترین گزینه بدون نسخه (OTC)؛ هرچه زودتر در ۷۲ ساعت اول مصرف شود مؤثرتر است.';
                    if (bmi === '25-29.9') {
                        lngBadge = 'mec-badge-3';
                        lngNote = '⚠️ هشدار BMI: در BMI بین ۲۵ تا ۲۹.۹ اثربخشی لوونورژسترل کاهش می‌یابد؛ اولیپریستال یا IUD ارجح است.';
                    } else if (bmi === '>=30') {
                        lngBadge = 'mec-badge-4';
                        lngNote = '⚠️ هشدار شدید BMI: در BMI ≥ 30 اثربخشی لوونورژسترل به‌شدت افت می‌کند (نزدیک به عدم مصرف)؛ IUD (و در صورت عدم تمایل، اولیپریستال) اکیداً ارجح است.';
                    }
                    cards.push({
                        rank: 'گزینه بعدی خوراکی (فقط تا ۷۲ ساعت)',
                        badge: lngBadge,
                        title: 'قرص لوونورژسترل ۱.۵ میلی‌گرم (تک‌دوز)',
                        desc: lngNote
                    });
                } else {
                    cards.push({
                        rank: 'توصیه نمی‌شود (بازه ۷۲ تا ۱۲۰ ساعت)',
                        badge: 'mec-badge-4',
                        title: 'قرص لوونورژسترل ۱.۵ میلی‌گرم',
                        desc: 'پس از ۷۲ ساعت اثربخشی بسیار پایینی دارد و در بازه ۷۲ تا ۱۲۰ ساعت توصیه نمی‌شود. از IUD یا اولیپریستال استفاده کنید.'
                    });
                }

                ecOutput.innerHTML = cards.map(c => `
                    <div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5">
                        <div class="flex items-center justify-between flex-wrap gap-2">
                            <h4 class="font-extrabold text-slate-900 text-sm sm:text-base">${c.title}</h4>
                            <span class="px-2.5 py-0.5 rounded-lg text-[11px] font-extrabold ${c.badge}">${c.rank}</span>
                        </div>
                        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">${c.desc}</p>
                    </div>
                `).join('');
            }

            function bindECButtons(selector, key) {
                document.querySelectorAll(selector).forEach(btn => {
                    btn.addEventListener('click', () => {
                        document.querySelectorAll(selector).forEach(b => {
                            b.className = `${selector.slice(1)} px-3 py-2.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:border-teal-500 transition-all`;
                        });
                        btn.className = `${selector.slice(1)} active px-3 py-2.5 rounded-xl text-xs font-bold bg-[#0f766e] text-white border border-[#0f766e] transition-all`;
                        state.ec[key] = btn.dataset[`ec${key.charAt(0).toUpperCase() + key.slice(1)}`];
                        renderECOutput();
                    });
                });
            }

            bindECButtons('.ec-time-btn', 'time');
            bindECButtons('.ec-bmi-btn', 'bmi');
            bindECButtons('.ec-pref-btn', 'pref');
            renderECOutput();

            // -------------------------------------------------------------------------
            // ۸. نمودار تعاملی مقایسه شکست روش‌ها (ویلیامز ویرایش ۲۶)
            // -------------------------------------------------------------------------
            const CHART_DATA = [
                { name: 'ایمپلنت زیرپوستی (Nexplanon)', perfect: 0.1, typical: 0.1, color: 'bg-emerald-600' },
                { name: 'آی‌یودی هورمونی (LNG-IUD)', perfect: 0.2, typical: 0.2, color: 'bg-emerald-600' },
                { name: 'عقیم‌سازی (وازکتومی / بستن لوله)', perfect: 0.15, typical: 0.5, color: 'bg-teal-600' },
                { name: 'آی‌یودی مسی (Cu-IUD T380A)', perfect: 0.6, typical: 0.8, color: 'bg-teal-500' },
                { name: 'آمپول سه‌ماهه (DMPA)', perfect: 0.2, typical: 4.0, color: 'bg-amber-500' },
                { name: 'روش‌های ترکیبی (قرص COC / پچ / حلقه)', perfect: 0.3, typical: 7.0, color: 'bg-amber-600' },
                { name: 'قرص تک‌هورمونی پروژستینی (POP)', perfect: 0.3, typical: 7.0, color: 'bg-orange-500' },
                { name: 'کاندوم مردانه', perfect: 2.0, typical: 13.0, color: 'bg-rose-500' },
                { name: 'روش طبیعی (منقطع / Withdrawal)', perfect: 4.0, typical: 20.0, color: 'bg-rose-700' }
            ];

            const chartContainer = document.getElementById('chart-container');
            const chartNote = document.getElementById('chart-note');
            const btnTypical = document.getElementById('btn-chart-typical');
            const btnPerfect = document.getElementById('btn-chart-perfect');

            function renderChart(mode) {
                chartNote.innerHTML = mode === 'typical'
                    ? '<strong>💡 مصرف معمول (واقعیت):</strong> شامل فراموش کردن قرص، تأخیر در تزریق آمپول یا استفاده نادرست از کاندوم است. ببینید چطور روش‌های LARC (ایمپلنت و IUD) تقریباً هیچ تفاوتی با مصرف ایده‌آل ندارند!'
                    : '<strong>📘 مصرف ایده‌آل (روی کاغذ):</strong> فرض می‌کند فرد بدون حتی یک ثانیه خطا در طول یک سال کامل از روش استفاده کند. روی «مصرف معمول» بزنید تا واقعیت بالینی را ببینید!';

                chartContainer.innerHTML = CHART_DATA.map(d => {
                    const val = mode === 'typical' ? d.typical : d.perfect;
                    const widthPct = Math.max((val / 22) * 100, 1.8);
                    return `
                        <div class="space-y-1">
                            <div class="flex justify-between text-xs sm:text-sm font-bold text-slate-700">
                                <span>${d.name}</span>
                                <span class="font-black ${val >= 10 ? 'text-rose-600' : val >= 4 ? 'text-amber-700' : 'text-[#0f766e]'}">${val}% شکست</span>
                            </div>
                            <div class="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden p-0.5">
                                <div class="h-full rounded-full ${d.color} bar-fill" style="width: ${widthPct}%"></div>
                            </div>
                        </div>
                    `;
                }).join('');
            }

            btnTypical.addEventListener('click', () => {
                btnTypical.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-rose-600 text-white shadow-xs transition-all';
                btnPerfect.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition-all';
                renderChart('typical');
            });

            btnPerfect.addEventListener('click', () => {
                btnPerfect.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-[#0f766e] text-white shadow-xs transition-all';
                btnTypical.className = 'px-4 py-2 rounded-lg text-xs sm:text-sm font-bold text-slate-600 hover:text-slate-900 transition-all';
                renderChart('perfect');
            });

            renderChart('typical');

            // -------------------------------------------------------------------------
            // ۹. دکمه باز/بسته کردن باکس آپدیت ۲۰۲۴
            // -------------------------------------------------------------------------
            const toggle2024Btn = document.getElementById('toggle-2024-btn');
            const mec2024Content = document.getElementById('mec-2024-content');
            toggle2024Btn.addEventListener('click', () => {
                mec2024Content.classList.toggle('hidden');
            });
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initEngine, { once: true });
        } else {
            initEngine();
        }
