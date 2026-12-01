<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>حكاوي كوين | Hikawi Queen</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800;900&display=swap" rel="stylesheet">
  <style>
    * {
      font-family: 'Cairo', sans-serif;
      -webkit-tap-highlight-color: transparent;
      box-sizing: border-box;
    }
    html, body {
      height: 100%;
      min-height: 100dvh;
      background-color: #0D041A;
      color: #FFFFFF;
      margin: 0;
      padding: 0;
      overflow-x: hidden;
      user-select: none;
    }
    .royal-bg {
      background: linear-gradient(180deg, #16072B 0%, #0D041A 100%);
    }
    .royal-card {
      background: linear-gradient(145deg, rgba(42, 13, 78, 0.82), rgba(20, 6, 40, 0.94));
      border: 1px solid rgba(245, 184, 46, 0.28);
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
    }
    .gold-gradient {
      background: linear-gradient(135deg, #FFD700 0%, #F5B82E 50%, #D99B16 100%);
    }
    .gold-text {
      background: linear-gradient(180deg, #FFF5B8 0%, #FFD700 50%, #D99614 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
    .neon-purple-glow {
      box-shadow: 0 0 16px rgba(176, 38, 255, 0.5);
    }
    .gold-glow {
      box-shadow: 0 0 18px rgba(255, 215, 0, 0.4);
    }
    @keyframes pulseRing {
      0% { transform: scale(0.95); opacity: 0.85; }
      70% { transform: scale(1.2); opacity: 0; }
      100% { transform: scale(1.2); opacity: 0; }
    }
    .mic-speaking::after {
      content: '';
      position: absolute;
      inset: -4px;
      border-radius: 9999px;
      border: 2px solid #FFD700;
      animation: pulseRing 1.5s infinite;
    }
    @keyframes royalBannerFade {
      0% { transform: translateY(20px) scale(0.9); opacity: 0; }
      15% { transform: translateY(0) scale(1); opacity: 1; }
      85% { transform: translateY(0) scale(1); opacity: 1; }
      100% { transform: translateY(-15px) scale(0.95); opacity: 0; }
    }
    .gift-banner-anim {
      animation: royalBannerFade 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards;
    }
    @keyframes targetHitPulse {
      0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.95); }
      50% { transform: scale(1.25); box-shadow: 0 0 25px 10px rgba(255, 215, 0, 0.8); }
      100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0); }
    }
    .mic-gift-hit {
      animation: targetHitPulse 1s ease-out 2;
      border-color: #FFD700 !important;
    }
    ::-webkit-scrollbar {
      display: none;
    }
  </style>
</head>
<body class="royal-bg flex justify-center">

  <div id="app" class="w-full max-w-md h-[100dvh] relative flex flex-col bg-[#0D041A] shadow-2xl overflow-hidden">

    <!-- ==================== 1. شاشة تسجيل الدخول ==================== -->
    <div id="login-screen" class="relative w-full h-[100dvh] overflow-hidden">
      <img src="welcome_bg.png.png" alt="حكاوي كوين" class="absolute inset-0 w-full h-full object-cover object-top z-0" />
      <div class="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0D041A] via-[#130526]/85 to-transparent z-10 pointer-events-none"></div>

      <div class="absolute inset-x-0 bottom-0 z-20 w-full px-5 pb-3 flex flex-col gap-2">
        <button onclick="startLogin('Google')" class="w-full py-2.5 px-4 rounded-xl bg-white text-gray-900 font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition">
          <svg class="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"/>
            <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"/>
            <path fill="#FBBC05" d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"/>
            <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"/>
          </svg>
          <span>المتابعة باستخدام جوجل</span>
        </button>

        <button onclick="openPhoneModal()" class="w-full py-2.5 px-4 rounded-xl gold-gradient text-[#1A0833] font-extrabold text-sm flex items-center justify-center gap-2 gold-glow active:scale-95 transition">
          <span>📱</span>
          <span>تسجيل الدخول برقم الهاتف</span>
        </button>

        <button onclick="quickDemoLogin()" class="w-full py-2 px-4 rounded-xl bg-[#2A0D4E]/90 border border-[#B026FF]/50 text-purple-200 font-semibold text-xs active:scale-95 transition">
          ✨ دخول تجريبي سريع (معاينة فورية)
        </button>

        <p class="text-[10px] text-center text-purple-300/80 leading-tight">
          بالمتابعة، أنت توافق على <span class="text-[#FFD700] underline">شروط الاستخدام</span> و <span class="text-[#FFD700] underline">سياسة الخصوصية</span>
        </p>
      </div>
    </div>

    <!-- نافذة إدخال رقم الهاتف وكود OTP -->
    <div id="phone-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-5">
      <div class="royal-card w-full max-w-sm rounded-3xl p-6 relative">
        <button onclick="closePhoneModal()" class="absolute top-4 left-4 text-purple-300 text-xl font-bold">✕</button>
        <h3 class="text-xl font-extrabold gold-text text-center mb-2">الدخول برقم الهاتف</h3>
        <p class="text-xs text-purple-200 text-center mb-5">أدخل رقم هاتفك لإرسال كود التفعيل</p>
        
        <div id="phone-step-1">
          <div class="flex gap-2 mb-4" dir="ltr">
            <select class="bg-[#1A0733] border border-[#F5B82E]/40 rounded-xl px-3 py-3 text-white text-sm font-bold outline-none">
              <option value="+20">🇪🇬 +20</option>
              <option value="+966">🇸🇦 +966</option>
              <option value="+971">🇦🇪 +971</option>
              <option value="+965">🇰🇼 +965</option>
            </select>
            <input id="phone-input" type="tel" placeholder="10xxxxxxxx" class="flex-1 bg-[#1A0733] border border-[#F5B82E]/40 rounded-xl px-4 py-3 text-white text-sm outline-none focus:border-[#FFD700]" />
          </div>
          <button onclick="sendOtp()" class="w-full py-3 rounded-xl gold-gradient text-[#1A0833] font-extrabold text-sm">إرسال كود التحقق</button>
        </div>

        <div id="phone-step-2" class="hidden">
          <p class="text-xs text-center text-emerald-400 mb-3">تم إرسال الكود (أدخل أي 6 أرقام للتجربة)</p>
          <input id="otp-input" type="number" placeholder="123456" class="w-full text-center tracking-[0.5em] bg-[#1A0733] border border-[#FFD700] rounded-xl py-3 text-white font-bold text-lg mb-4 outline-none" />
          <button onclick="verifyOtp()" class="w-full py-3 rounded-xl gold-gradient text-[#1A0833] font-extrabold text-sm">تأكيد ودخول</button>
        </div>
      </div>
    </div>

    <!-- ==================== 2. شاشة استكمال البيانات ==================== -->
    <div id="setup-screen" class="hidden w-full h-[100dvh] flex flex-col justify-between p-5 royal-bg overflow-y-auto">
      <div class="mt-2">
        <div class="flex justify-center mb-2">
          <div class="w-16 h-16 rounded-full p-1 gold-gradient gold-glow overflow-hidden">
            <img src="welcome_bg.png.png" class="w-full h-full object-cover object-top rounded-full" />
          </div>
        </div>
        <h2 class="text-xl font-black text-center gold-text">أهلاً بك في حكاوي كوين</h2>
        <p class="text-xs text-purple-200 text-center mt-1">أكمل ملفك الشخصي للحصول على 5,000 كوينز هدية ترحيبية</p>

        <div class="mt-4">
          <label class="block text-xs font-bold text-[#FFD700] mb-2">اختر صورتك الرمزية:</label>
          <div class="grid grid-cols-4 gap-3" id="avatar-grid">
            <button type="button" onclick="selectAvatar('👑', this)" class="avatar-btn selected-avatar aspect-square rounded-2xl bg-[#2A0D4E] border-2 border-[#FFD700] flex items-center justify-center text-2xl">👑</button>
            <button type="button" onclick="selectAvatar('🦁', this)" class="avatar-btn aspect-square rounded-2xl bg-[#2A0D4E] border border-purple-500/30 flex items-center justify-center text-2xl">🦁</button>
            <button type="button" onclick="selectAvatar('🦋', this)" class="avatar-btn aspect-square rounded-2xl bg-[#2A0D4E] border border-purple-500/30 flex items-center justify-center text-2xl">🦋</button>
            <button type="button" onclick="selectAvatar('🦅', this)" class="avatar-btn aspect-square rounded-2xl bg-[#2A0D4E] border border-purple-500/30 flex items-center justify-center text-2xl">🦅</button>
          </div>
        </div>

        <div class="mt-4">
          <label class="block text-xs font-bold text-[#FFD700] mb-1.5">الاسم المستعار:</label>
          <input id="nickname-input" type="text" placeholder="اكتب اسمك هنا..." class="w-full bg-[#1C0836] border border-[#F5B82E]/40 rounded-2xl px-4 py-3 text-white text-sm outline-none focus:border-[#FFD700]" />
        </div>

        <div class="mt-4">
          <label class="block text-xs font-bold text-[#FFD700] mb-1.5">النوع:</label>
          <div class="grid grid-cols-2 gap-3">
            <button type="button" id="gender-male" onclick="selectGender('ذكر')" class="py-2.5 rounded-2xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white font-bold text-sm">👨 ذكر</button>
            <button type="button" id="gender-female" onclick="selectGender('أنثى')" class="py-2.5 rounded-2xl bg-[#1C0836] border border-purple-500/30 text-purple-200 font-bold text-sm">👩 أنثى</button>
          </div>
        </div>
      </div>

      <button onclick="completeSetup()" class="w-full py-3.5 rounded-2xl gold-gradient text-[#1A0833] font-black text-sm gold-glow active:scale-95 transition mt-4">
        ابدأ الآن واستلم 5,000 كوينز 🎁
      </button>
    </div>

    <!-- ==================== 3. التطبيق الرئيسي (Main Shell) ==================== -->
    <div id="main-app" class="hidden flex-1 flex flex-col h-[100dvh] overflow-hidden">
      
      <header class="w-full px-3 py-2 bg-[#16062C]/95 border-b border-[#F5B82E]/25 flex items-center justify-between z-30 shrink-0">
        <div class="flex items-center gap-2">
          <div class="w-9 h-9 rounded-full p-[1.5px] gold-gradient gold-glow shrink-0 overflow-hidden">
            <img src="welcome_bg.png.png" alt="Logo" class="w-full h-full object-cover object-top rounded-full" />
          </div>
          <div>
            <h1 class="text-sm font-black gold-text leading-tight">حكاوي كوين</h1>
            <p class="text-[10px] text-purple-300" id="header-user-id">ID: 1000000</p>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button onclick="addFreeCoins()" title="اضغط لشحن 2,000 كوينز للتجربة" class="flex items-center gap-1.5 bg-[#260B47] border border-[#FFD700]/40 px-2.5 py-1 rounded-full active:scale-95 transition">
            <span class="text-xs">🪙</span>
            <span id="header-coins" class="text-xs font-extrabold text-[#FFD700]">5,000</span>
            <span class="text-[10px] bg-[#FFD700] text-[#1A0833] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">+</span>
          </button>
          <button class="w-8 h-8 rounded-full bg-[#260B47] border border-purple-500/30 flex items-center justify-center text-sm relative">
            🔔
            <span class="w-2 h-2 rounded-full bg-[#B026FF] absolute top-1.5 right-1.5"></span>
          </button>
        </div>
      </header>

      <main class="flex-1 overflow-y-auto pb-20 px-3 pt-2.5">

        <!-- 1. شاشة الغرف الصوتية -->
        <section id="tab-rooms" class="tab-content space-y-2.5">
          
          <!-- بانر الإعلانات المتحرك -->
          <div class="relative w-full h-24 rounded-2xl overflow-hidden border border-[#F5B82E]/40 shadow-lg">
            <div class="banner-slide absolute inset-0 transition-opacity duration-500 opacity-100 bg-gradient-to-l from-[#3A1070] via-[#220842] to-[#120424] flex items-center justify-between px-4">
              <div class="z-10 max-w-[65%]">
                <span class="inline-block bg-[#FFD700] text-[#1A0833] text-[9px] font-black px-2 py-0.5 rounded-full mb-1">✨ فعالية الأسبوع</span>
                <h3 class="text-sm font-black text-white leading-tight">ملك وملكة حكاوي كوين</h3>
                <p class="text-[10px] text-purple-200 mt-0.5">ادعم غرفتك المفضلة واربح إطارات ملكية!</p>
              </div>
              <img src="welcome_bg.png.png" class="w-20 h-20 rounded-full object-cover object-top border-2 border-[#FFD700] gold-glow shrink-0" />
            </div>

            <div class="banner-slide absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-l from-[#4A1259] via-[#26093B] to-[#120424] flex items-center justify-between px-4">
              <div class="z-10 max-w-[70%]">
                <span class="inline-block bg-[#B026FF] text-white text-[9px] font-black px-2 py-0.5 rounded-full mb-1">🎁 عرض خاص</span>
                <h3 class="text-sm font-black gold-text leading-tight">مكافأة الشحن الأول 100%</h3>
                <p class="text-[10px] text-purple-200 mt-0.5">احصل على ضعف الكوينز وهدايا حصرية</p>
              </div>
              <div class="text-4xl">💎</div>
            </div>

            <div class="banner-slide absolute inset-0 transition-opacity duration-500 opacity-0 bg-gradient-to-l from-[#1D2B64] via-[#240B44] to-[#120424] flex items-center justify-between px-4">
              <div class="z-10 max-w-[70%]">
                <span class="inline-block bg-emerald-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full mb-1">🎙️ انضم الآن</span>
                <h3 class="text-sm font-black text-white leading-tight">افتح غرفتك الصوتية مجاناً</h3>
                <p class="text-[10px] text-purple-200 mt-0.5">اجمع أصدقاءك وابدأ السهرة فوراً</p>
              </div>
              <div class="text-4xl">👑</div>
            </div>

            <div class="absolute bottom-1.5 inset-x-0 flex justify-center gap-1.5 z-20">
              <button onclick="setBanner(0)" class="banner-dot w-4 h-1 rounded-full bg-[#FFD700] transition-all"></button>
              <button onclick="setBanner(1)" class="banner-dot w-1.5 h-1 rounded-full bg-white/40 transition-all"></button>
              <button onclick="setBanner(2)" class="banner-dot w-1.5 h-1 rounded-full bg-white/40 transition-all"></button>
            </div>
          </div>

          <!-- شريط التصنيفات + زر إنشاء غرفة -->
          <div class="flex items-center justify-between gap-2">
            <div class="flex gap-1.5 overflow-x-auto py-0.5">
              <button onclick="filterRooms('الكل', this)" class="cat-btn px-3 py-1 rounded-full gold-gradient text-[#1A0833] text-xs font-extrabold shrink-0">الكل</button>
              <button onclick="filterRooms('مصر', this)" class="cat-btn px-3 py-1 rounded-full bg-[#240B44] border border-purple-500/30 text-purple-200 text-xs font-semibold shrink-0">مصر 🇪🇬</button>
              <button onclick="filterRooms('طرب', this)" class="cat-btn px-3 py-1 rounded-full bg-[#240B44] border border-purple-500/30 text-purple-200 text-xs font-semibold shrink-0">طرب 🎶</button>
              <button onclick="filterRooms('مسابقات', this)" class="cat-btn px-3 py-1 rounded-full bg-[#240B44] border border-purple-500/30 text-purple-200 text-xs font-semibold shrink-0">مسابقات 🏆</button>
            </div>
            <button onclick="openCreateRoomModal()" class="shrink-0 px-3 py-1.5 rounded-xl gold-gradient text-[#1A0833] text-xs font-black flex items-center gap-1 gold-glow active:scale-95 transition">
              <span>+</span>
              <span>إنشاء غرفة</span>
            </button>
          </div>

          <!-- شبكة الغرف الحية -->
          <div id="rooms-grid" class="grid grid-cols-2 gap-2.5"></div>
        </section>

        <!-- 2. شاشة البث المباشر -->
        <section id="tab-live" class="tab-content hidden space-y-3">
          <div class="royal-card rounded-3xl p-6 text-center mt-6">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-[#2E0E59] border border-[#FFD700]/40 flex items-center justify-center text-3xl mb-3 neon-purple-glow">📹</div>
            <h3 class="text-lg font-black gold-text">البث المباشر (Live)</h3>
            <p class="text-xs text-purple-200 mt-2">قريباً - جاري بناء قسم البث المباشر والفيديو التفاعلي</p>
          </div>
        </section>

        <!-- 3. شاشة لحظات (يتم تعبئتها تلقائياً من ملف moments.js) -->
        <section id="tab-moments" class="tab-content hidden space-y-3"></section>

        <!-- 4. شاشة ألعاب -->
        <section id="tab-games" class="tab-content hidden space-y-3">
          <div class="royal-card rounded-3xl p-6 text-center mt-6">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-[#2E0E59] border border-[#FFD700]/40 flex items-center justify-center text-3xl mb-3 neon-purple-glow">🎮</div>
            <h3 class="text-lg font-black gold-text">صالة الألعاب</h3>
            <p class="text-xs text-purple-200 mt-2">قريباً - جاري بناء الألعاب الترفيهية وعجلة الحظ لربح الكوينز</p>
          </div>
        </section>

        <!-- 5. شاشة الرسائل -->
        <section id="tab-messages" class="tab-content hidden space-y-3">
          <div class="royal-card rounded-3xl p-6 text-center mt-6">
            <div class="w-16 h-16 mx-auto rounded-2xl bg-[#2E0E59] border border-[#FFD700]/40 flex items-center justify-center text-3xl mb-3 neon-purple-glow">💬</div>
            <h3 class="text-lg font-black gold-text">الرسائل الخاصة</h3>
            <p class="text-xs text-purple-200 mt-2">قريباً - جاري بناء نظام المحادثات الخاصة وإشعارات الأصدقاء</p>
          </div>
        </section>

        <!-- 6. شاشة حسابي -->
        <section id="tab-profile" class="tab-content hidden space-y-3">
          <div class="royal-card rounded-3xl p-5 text-center relative overflow-hidden">
            <div class="w-20 h-20 mx-auto rounded-full p-1 gold-gradient gold-glow flex items-center justify-center text-4xl bg-[#1A0733]" id="profile-avatar">👑</div>
            <h3 class="text-lg font-black text-white mt-2" id="profile-name">مستخدم حكاوي</h3>
            <div class="inline-flex items-center gap-2 bg-[#16062C] border border-[#FFD700]/40 px-3 py-1 rounded-full mt-1">
              <span class="text-xs font-bold text-[#FFD700]" id="profile-id">ID: 1000000</span>
              <span class="text-xs text-purple-300">|</span>
              <span class="text-xs text-purple-200" id="profile-gender">ذكر</span>
            </div>

            <div class="grid grid-cols-2 gap-3 mt-5">
              <div class="bg-[#16062C] border border-[#FFD700]/30 rounded-2xl p-3">
                <p class="text-[11px] text-purple-300">رصيد الكوينز</p>
                <p class="text-base font-black text-[#FFD700] mt-0.5" id="profile-coins">🪙 5,000</p>
              </div>
              <div class="bg-[#16062C] border border-[#B026FF]/40 rounded-2xl p-3">
                <p class="text-[11px] text-purple-300">المستوى</p>
                <p class="text-base font-black text-[#B026FF] mt-0.5">Lv. 1</p>
              </div>
            </div>

            <button onclick="logout()" class="w-full mt-5 py-2.5 rounded-xl bg-red-500/20 border border-red-500/40 text-red-300 text-xs font-bold">
              تسجيل الخروج
            </button>
          </div>
        </section>

      </main>

      <!-- الشريط السفلي الثابت بالـ 6 أيقونات -->
      <nav class="fixed bottom-0 w-full max-w-md bg-[#140526]/95 backdrop-blur-md border-t border-[#F5B82E]/30 px-1 py-1.5 grid grid-cols-6 z-40">
        <button onclick="switchTab('rooms', this)" class="nav-btn active-nav flex flex-col items-center justify-center py-1 text-[#FFD700]">
          <span class="text-lg leading-none">🎙️</span>
          <span class="text-[9px] font-bold mt-1">الغرف</span>
        </button>
        <button onclick="switchTab('live', this)" class="nav-btn flex flex-col items-center justify-center py-1 text-purple-300/70">
          <span class="text-lg leading-none">📹</span>
          <span class="text-[9px] font-semibold mt-1">مباشر</span>
        </button>
        <button onclick="switchTab('moments', this)" class="nav-btn flex flex-col items-center justify-center py-1 text-purple-300/70">
          <span class="text-lg leading-none">📸</span>
          <span class="text-[9px] font-semibold mt-1">لحظات</span>
        </button>
        <button onclick="switchTab('games', this)" class="nav-btn flex flex-col items-center justify-center py-1 text-purple-300/70">
          <span class="text-lg leading-none">🎮</span>
          <span class="text-[9px] font-semibold mt-1">ألعاب</span>
        </button>
        <button onclick="switchTab('messages', this)" class="nav-btn flex flex-col items-center justify-center py-1 text-purple-300/70">
          <span class="text-lg leading-none">💬</span>
          <span class="text-[9px] font-semibold mt-1">الرسائل</span>
        </button>
        <button onclick="switchTab('profile', this)" class="nav-btn flex flex-col items-center justify-center py-1 text-purple-300/70">
          <span class="text-lg leading-none">👤</span>
          <span class="text-[9px] font-semibold mt-1">حسابي</span>
        </button>
      </nav>
    </div>

    <!-- ==================== 4. نافذة إنشاء غرفة صوتية ==================== -->
    <div id="create-room-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="royal-card w-full max-w-sm rounded-3xl p-5 relative max-h-[90dvh] overflow-y-auto">
        <button onclick="closeCreateRoomModal()" class="absolute top-4 left-4 text-purple-300 text-lg font-bold">✕</button>
        <h3 class="text-lg font-black gold-text text-center mb-3">إنشاء غرفة صوتية ملكية</h3>
        
        <div class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1">اسم الغرفة:</label>
            <input id="new-room-title" type="text" placeholder="مثال: ديوانية الملوك والأحباب..." class="w-full bg-[#16062C] border border-[#F5B82E]/40 rounded-xl px-3 py-2 text-white text-sm outline-none focus:border-[#FFD700]" />
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1">خصوصية الغرفة:</label>
            <div class="grid grid-cols-2 gap-2">
              <button type="button" id="create-privacy-public" onclick="setCreatePrivacy('public')" class="py-2 rounded-xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white font-bold text-xs flex items-center justify-center gap-1">
                <span>🌍</span><span>غرفة عامة</span>
              </button>
              <button type="button" id="create-privacy-private" onclick="setCreatePrivacy('private')" class="py-2 rounded-xl bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs flex items-center justify-center gap-1">
                <span>🔒</span><span>غرفة خاصة</span>
              </button>
            </div>
            <div id="create-password-box" class="hidden mt-2">
              <input id="new-room-password" type="number" placeholder="أدخل رمز الغرفة (4 أرقام مثلاً: 1234)" class="w-full bg-[#16062C] border border-[#FFD700]/60 rounded-xl px-3 py-2 text-white text-xs text-center tracking-widest outline-none" />
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1">عدد المايكات في الغرفة:</label>
            <div class="grid grid-cols-5 gap-1.5">
              <button type="button" onclick="setCreateMicCount(5, this)" class="create-mic-btn py-1.5 rounded-lg bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs">5</button>
              <button type="button" onclick="setCreateMicCount(10, this)" class="create-mic-btn py-1.5 rounded-lg gold-gradient text-[#1A0833] font-black text-xs">10</button>
              <button type="button" onclick="setCreateMicCount(15, this)" class="create-mic-btn py-1.5 rounded-lg bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs">15</button>
              <button type="button" onclick="setCreateMicCount(20, this)" class="create-mic-btn py-1.5 rounded-lg bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs">20</button>
              <button type="button" onclick="setCreateMicCount(25, this)" class="create-mic-btn py-1.5 rounded-lg bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs">25</button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1">التصنيف:</label>
            <select id="new-room-cat" class="w-full bg-[#16062C] border border-[#F5B82E]/40 rounded-xl px-3 py-2 text-white text-xs outline-none">
              <option value="مصر">مصر 🇪🇬</option>
              <option value="طرب">طرب 🎶</option>
              <option value="مسابقات">مسابقات 🏆</option>
            </select>
          </div>

          <button onclick="createNewRoom()" class="w-full py-3 rounded-xl gold-gradient text-[#1A0833] font-black text-sm gold-glow mt-1 active:scale-95 transition">
            🚀 افتح الغرفة الآن
          </button>
        </div>
      </div>
    </div>

    <!-- ==================== 5. شاشة الغرفة الصوتية من الداخل ==================== -->
    <div id="active-room-screen" class="hidden fixed inset-0 z-50 w-full max-w-md mx-auto h-[100dvh] flex flex-col justify-between bg-gradient-to-b from-[#230945] via-[#130426] to-[#090212] overflow-hidden transition-all duration-500">
      
      <!-- خلفية الغرفة الديناميكية -->
      <div id="room-bg-layer" class="absolute inset-0 pointer-events-none transition-all duration-500">
        <img id="room-bg-image" src="welcome_bg.png.png" class="w-full h-full object-cover opacity-15" />
      </div>

      <!-- طبقة مسار طيران الهدايا بين المايكات -->
      <div id="flying-gift-layer" class="absolute inset-0 z-50 pointer-events-none overflow-hidden"></div>

      <!-- إشعار علوي أنيق يوضح مسار الهدية -->
      <div id="gift-banner-overlay" class="hidden absolute top-16 inset-x-3 z-40 pointer-events-none flex justify-center">
        <div id="gift-banner-card" class="gift-banner-anim flex items-center gap-2.5 bg-gradient-to-l from-[#3B1073]/95 via-[#220742]/95 to-[#3B1073]/95 border border-[#FFD700] rounded-full px-4 py-1.5 shadow-[0_0_25px_rgba(255,215,0,0.5)]">
          <div id="gift-banner-icon" class="w-8 h-8 flex items-center justify-center shrink-0"></div>
          <div class="text-right">
            <p id="gift-banner-route" class="text-[11px] font-black text-white leading-tight"></p>
            <p id="gift-banner-title" class="text-[10px] font-bold text-[#FFD700] leading-tight"></p>
          </div>
        </div>
      </div>

      <!-- الهيدر العلوي للغرفة + زر الإعدادات ⚙️ -->
      <div class="relative z-10 px-3 pt-2.5 pb-2 flex items-center justify-between border-b border-[#F5B82E]/20 bg-[#140526]/75 backdrop-blur-md shrink-0">
        <div class="flex items-center gap-2 overflow-hidden">
          <div class="w-9 h-9 rounded-xl p-[1.5px] gold-gradient shrink-0 overflow-hidden">
            <img id="room-header-img" src="welcome_bg.png.png" class="w-full h-full object-cover object-top rounded-[10px]" />
          </div>
          <div class="overflow-hidden">
            <div class="flex items-center gap-1">
              <span id="room-privacy-badge" class="text-xs">🌍</span>
              <h2 id="room-header-title" class="text-xs font-black text-white truncate">ديوانية حكاوي كوين</h2>
            </div>
            <div class="flex items-center gap-1.5 text-[10px] text-purple-300">
              <span id="room-header-id">ID: 8821</span>
              <span>•</span>
              <span class="text-[#FFD700]" id="room-listeners">👥 145</span>
              <span>•</span>
              <span class="text-purple-200" id="room-mic-badge">🎙️ 10</span>
            </div>
          </div>
        </div>

        <div class="flex items-center gap-1.5 shrink-0">
          <button onclick="openRoomSettings()" class="w-8 h-8 rounded-full bg-[#2A0D4E] border border-[#FFD700]/40 text-[#FFD700] flex items-center justify-center text-sm active:scale-90 transition" title="إعدادات الغرفة">
            ⚙️
          </button>
          <button onclick="leaveRoom()" class="w-8 h-8 rounded-full bg-red-500/20 border border-red-500/40 text-red-300 flex items-center justify-center text-sm font-bold active:scale-90 transition" title="خروج من الغرفة">
            ✕
          </button>
        </div>
      </div>

      <!-- منطقة المايكات الديناميكية -->
      <div class="relative z-10 px-2.5 py-2 flex flex-col items-center shrink-0 max-h-[48dvh] overflow-y-auto">
        <div id="host-mic-slot" class="mb-2 flex flex-col items-center"></div>
        <div id="guest-mics-grid" class="w-full grid grid-cols-5 gap-y-2 gap-x-1"></div>
      </div>

      <!-- صندوق الدردشة الحية داخل الغرفة -->
      <div id="room-chat-box" class="relative z-10 flex-1 overflow-y-auto px-3 py-1.5 space-y-1.5 flex flex-col justify-end min-h-[110px]">
        <div id="room-messages-list" class="space-y-1.5 max-h-full overflow-y-auto"></div>
      </div>

      <!-- الشريط السفلي للتحكم في الغرفة -->
      <div class="relative z-20 px-3 py-2 bg-[#120424]/95 border-t border-[#F5B82E]/25 flex items-center gap-2 shrink-0">
        <form onsubmit="sendRoomChat(event)" class="flex-1 flex items-center bg-[#230945] border border-purple-500/30 rounded-full px-3 py-1.5">
          <input id="room-chat-input" type="text" placeholder="اكتب رسالة للغرفة..." class="flex-1 bg-transparent text-white text-xs outline-none" />
          <button type="submit" class="text-[#FFD700] font-black text-xs px-1">إرسال</button>
        </form>

        <button id="toggle-self-mute-btn" onclick="toggleSelfMute()" class="w-9 h-9 rounded-full bg-[#230945] border border-purple-500/40 flex items-center justify-center text-base">
          🎙️
        </button>

        <button id="room-gift-btn" onclick="openGiftModal()" class="w-10 h-10 rounded-full gold-gradient text-[#1A0833] flex items-center justify-center shadow-lg gold-glow active:scale-90 transition">
          <svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 7h-2.18A3 3 0 0 0 15 3a2.98 2.98 0 0 0-3 2.02A2.98 2.98 0 0 0 9 3a3 3 0 0 0-2.82 4H4a2 2 0 0 0-2 2v3a1 1 0 0 0 1 1h1v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7h1a1 1 0 0 0 1-1V9a2 2 0 0 0-2-2Zm-5-2a1 1 0 1 1 0 2h-2V6a1 1 0 0 1 2-1ZM9 5a1 1 0 0 1 2 1v1H9a1 1 0 1 1 0-2Zm2 15H6v-7h5v7Zm7 0h-5v-7h5v7Z"/>
          </svg>
        </button>
      </div>

      <!-- ==================== لوحة إعدادات الغرفة الملكية (⚙️) ==================== -->
      <div id="room-settings-modal" class="hidden absolute inset-0 z-40 bg-black/80 backdrop-blur-sm flex items-end justify-center">
        <div class="w-full bg-gradient-to-b from-[#210940] to-[#110324] border-t-2 border-[#FFD700] rounded-t-3xl p-4 max-h-[85dvh] overflow-y-auto space-y-4">
          <div class="flex items-center justify-between border-b border-purple-500/20 pb-2.5">
            <h3 class="text-base font-black gold-text">⚙️ إعدادات الغرفة الملكية</h3>
            <button onclick="closeRoomSettings()" class="w-7 h-7 rounded-full bg-white/10 text-purple-200 text-xs font-bold">✕</button>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1">اسم الغرفة:</label>
            <div class="flex gap-2">
              <input id="settings-room-title" type="text" class="flex-1 bg-[#140426] border border-[#F5B82E]/40 rounded-xl px-3 py-2 text-white text-xs outline-none" />
              <button onclick="saveRoomTitle()" class="px-3 py-2 rounded-xl gold-gradient text-[#1A0833] font-black text-xs">حفظ</button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1.5">نوع الغرفة (عامة / خاصة):</label>
            <div class="grid grid-cols-2 gap-2">
              <button id="set-public-btn" onclick="changeRoomPrivacy('public')" class="py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5">
                <span>🌍</span><span>غرفة عامة</span>
              </button>
              <button id="set-private-btn" onclick="changeRoomPrivacy('private')" class="py-2 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5">
                <span>🔒</span><span>غرفة خاصة</span>
              </button>
            </div>
            <div id="settings-password-area" class="hidden mt-2 flex gap-2">
              <input id="settings-room-pass" type="number" placeholder="رمز الدخول (4 أرقام)" class="flex-1 bg-[#140426] border border-[#FFD700]/50 rounded-xl px-3 py-2 text-white text-xs text-center tracking-widest outline-none" />
              <button onclick="saveRoomPassword()" class="px-3 py-2 rounded-xl bg-[#B026FF] text-white font-bold text-xs">تعيين الرمز</button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1.5">عدد المايكات في الغرفة:</label>
            <div class="grid grid-cols-5 gap-2">
              <button onclick="changeRoomMicCount(5)" class="set-mic-btn py-2 rounded-xl text-xs font-black border" data-count="5">5</button>
              <button onclick="changeRoomMicCount(10)" class="set-mic-btn py-2 rounded-xl text-xs font-black border" data-count="10">10</button>
              <button onclick="changeRoomMicCount(15)" class="set-mic-btn py-2 rounded-xl text-xs font-black border" data-count="15">15</button>
              <button onclick="changeRoomMicCount(20)" class="set-mic-btn py-2 rounded-xl text-xs font-black border" data-count="20">20</button>
              <button onclick="changeRoomMicCount(25)" class="set-mic-btn py-2 rounded-xl text-xs font-black border" data-count="25">25</button>
            </div>
          </div>

          <div>
            <label class="block text-xs font-bold text-[#FFD700] mb-1.5">خلفية الغرفة:</label>
            <div class="grid grid-cols-3 gap-2" id="room-themes-grid"></div>
          </div>
        </div>
      </div>

      <!-- ==================== صندوق الهدايا الـ 3D الفخم ==================== -->
      <div id="gift-modal" class="hidden absolute inset-x-0 bottom-0 z-30 bg-gradient-to-b from-[#1E083B] to-[#110324] backdrop-blur-xl border-t-2 border-[#FFD700]/60 rounded-t-3xl p-4 shadow-[0_-10px_40px_rgba(0,0,0,0.8)]">
        
        <div class="flex items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-purple-500/20">
          <div class="flex items-center gap-1.5 overflow-x-auto" id="gift-recipients-bar"></div>
          <button onclick="closeGiftModal()" class="w-7 h-7 rounded-full bg-white/10 text-purple-200 text-xs font-bold shrink-0 flex items-center justify-center">✕</button>
        </div>

        <div class="flex items-center justify-between mb-3">
          <div class="flex gap-2">
            <button onclick="switchGiftTab('standard', this)" class="gift-tab-btn px-3 py-1 rounded-full gold-gradient text-[#1A0833] text-xs font-black">هدايا شائعة</button>
            <button onclick="switchGiftTab('vip', this)" class="gift-tab-btn px-3 py-1 rounded-full bg-[#2A0D4E] border border-[#FFD700]/30 text-[#FFD700] text-xs font-bold">ملكي VIP 👑</button>
          </div>
          <div class="flex items-center gap-1 bg-[#140426] border border-[#FFD700]/40 px-2.5 py-1 rounded-full">
            <span class="text-xs">🪙</span>
            <span id="gift-modal-coins" class="text-xs font-black text-[#FFD700]">5,000</span>
          </div>
        </div>

        <div id="gifts-grid" class="grid grid-cols-4 gap-2 mb-3"></div>

        <div class="flex items-center justify-between gap-2 pt-1">
          <div class="flex items-center bg-[#140426] border border-purple-500/30 rounded-full p-0.5">
            <button onclick="setGiftMultiplier(1, this)" class="mult-btn px-2.5 py-1 rounded-full gold-gradient text-[#1A0833] text-[11px] font-black">x1</button>
            <button onclick="setGiftMultiplier(10, this)" class="mult-btn px-2.5 py-1 rounded-full text-purple-200 text-[11px] font-bold">x10</button>
            <button onclick="setGiftMultiplier(99, this)" class="mult-btn px-2.5 py-1 rounded-full text-purple-200 text-[11px] font-bold">x99</button>
          </div>

          <button onclick="confirmSendSelectedGift()" class="flex-1 py-2.5 px-4 rounded-full gold-gradient text-[#1A0833] font-black text-xs flex items-center justify-center gap-1.5 gold-glow active:scale-95 transition">
            <span>إرسال الهدية</span>
            <span id="send-gift-total-cost" class="bg-[#1A0833]/15 px-2 py-0.5 rounded-full text-[11px]">(10 🪙)</span>
          </button>
        </div>

      </div>

    </div>

  </div>

  <script>
    let selectedAvatar = '👑';
    let selectedGender = 'ذكر';
    let currentBanner = 0;
    let currentUser = null;

    const ROOM_THEMES = [
      { id: 'queen', name: 'الملكة حكاوي', bgClass: 'from-[#230945] via-[#130426] to-[#090212]', img: 'welcome_bg.png.png', previewBg: 'bg-gradient-to-br from-[#4A148C] to-[#1A0536]' },
      { id: 'royalGold', name: 'القصر الذهبي', bgClass: 'from-[#3D2606] via-[#1F1104] to-[#0D0502]', img: '', previewBg: 'bg-gradient-to-br from-[#B8860B] to-[#2B1803]' },
      { id: 'neonNight', name: 'ليلة النيون', bgClass: 'from-[#18084A] via-[#2B0945] to-[#090214]', img: '', previewBg: 'bg-gradient-to-br from-[#B026FF] to-[#140533]' },
      { id: 'emeraldPalace', name: 'زمرد الشرق', bgClass: 'from-[#06362D] via-[#071F24] to-[#040D12]', img: '', previewBg: 'bg-gradient-to-br from-[#0D9488] to-[#042F2E]' },
      { id: 'crimsonVelvet', name: 'مخمل ملكي', bgClass: 'from-[#4A0822] via-[#240516] to-[#0F0209]', img: '', previewBg: 'bg-gradient-to-br from-[#BE123C] to-[#2E0412]' },
      { id: 'midnightBlue', name: 'سماء الليل', bgClass: 'from-[#0B1D4D] via-[#0B0D2E] to-[#050514]', img: '', previewBg: 'bg-gradient-to-br from-[#1D4ED8] to-[#0A0F2C]' }
    ];

    const GIFT_SVGS = {
      rubyHeart: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_10px_rgba(255,40,120,0.65)]"><defs><linearGradient id="rubyG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FF7EB3"/><stop offset="50%" stop-color="#FF1E56"/><stop offset="100%" stop-color="#8A0032"/></linearGradient></defs><path d="M32 56C32 56 8 40 8 22C8 14 14 8 22 8C26.5 8 30.2 10.2 32 13.5C33.8 10.2 37.5 8 42 8C50 8 56 14 56 22C56 40 32 56 32 56Z" fill="url(#rubyG)" stroke="#FFD700" stroke-width="2.5"/><polygon points="32,16 20,24 32,48 44,24" fill="#FFFFFF" fill-opacity="0.22"/></svg>`,
      goldRose: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_10px_rgba(255,215,0,0.6)]"><defs><linearGradient id="roseG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFF099"/><stop offset="50%" stop-color="#FFB703"/><stop offset="100%" stop-color="#B87400"/></linearGradient></defs><path d="M32 34V58" stroke="#2EC4B6" stroke-width="3.5" stroke-linecap="round"/><path d="M32 46C24 46 20 40 20 40C20 40 26 38 32 43" fill="#2EC4B6"/><path d="M18 22C18 13 24 8 32 8C40 8 46 13 46 22C46 30 39 35 32 35C25 35 18 30 18 22Z" fill="url(#roseG)"/></svg>`,
      diamondMic: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_12px_rgba(176,38,255,0.75)]"><defs><linearGradient id="micG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#E0AAFF"/><stop offset="50%" stop-color="#9D4EDD"/><stop offset="100%" stop-color="#3C096C"/></linearGradient></defs><rect x="23" y="8" width="18" height="28" rx="9" fill="url(#micG)" stroke="#FFD700" stroke-width="2.5"/><path d="M16 26C16 35 23 42 32 42C41 42 48 35 48 26" fill="none" stroke="#FFD700" stroke-width="3" stroke-linecap="round"/><line x1="32" y1="42" x2="32" y2="54" stroke="#FFD700" stroke-width="3.5"/><line x1="22" y1="54" x2="42" y2="54" stroke="#FFD700" stroke-width="3.5" stroke-linecap="round"/></svg>`,
      queenCrown: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_12px_rgba(255,215,0,0.75)]"><defs><linearGradient id="crownG" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#FFF5B8"/><stop offset="50%" stop-color="#FFD700"/><stop offset="100%" stop-color="#B87A00"/></linearGradient></defs><path d="M10 46L6 20L21 31L32 12L43 31L58 20L54 46H10Z" fill="url(#crownG)" stroke="#FFF" stroke-width="1.5" stroke-linejoin="round"/><rect x="10" y="46" width="44" height="6" rx="3" fill="#D99614"/><circle cx="32" cy="34" r="4" fill="#FF1E56"/></svg>`,
      goldFalcon: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_14px_rgba(255,190,0,0.75)]"><defs><linearGradient id="falconG" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFF099"/><stop offset="50%" stop-color="#F59E0B"/><stop offset="100%" stop-color="#78350F"/></linearGradient></defs><path d="M32 12C20 12 8 22 6 34C14 30 20 31 24 35L20 50L32 44L44 50L40 35C44 31 50 30 58 34C56 22 44 12 32 12Z" fill="url(#falconG)" stroke="#FFF3B0" stroke-width="1.5"/></svg>`,
      royalCar: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_14px_rgba(255,215,0,0.75)]"><defs><linearGradient id="carG" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#FFD700"/><stop offset="50%" stop-color="#FF9F1C"/><stop offset="100%" stop-color="#FFD700"/></linearGradient></defs><path d="M12 36L20 22H44L52 36H58V45H6V36H12Z" fill="url(#carG)" stroke="#FFF" stroke-width="1.5" stroke-linejoin="round"/><polygon points="22,25 42,25 47,34 17,34" fill="#1A0833"/><circle cx="17" cy="46" r="6" fill="#111" stroke="#FFD700" stroke-width="2.5"/><circle cx="47" cy="46" r="6" fill="#111" stroke="#FFD700" stroke-width="2.5"/></svg>`,
      royalYacht: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_14px_rgba(0,245,212,0.65)]"><polygon points="26,14 42,14 48,28 20,28" fill="#B026FF" stroke="#FFD700" stroke-width="1.5"/><polygon points="8,30 56,30 48,46 14,46" fill="#FFFFFF" stroke="#FFD700" stroke-width="2"/><path d="M6 50Q18 45 32 50T58 50" fill="none" stroke="#00F5D4" stroke-width="3" stroke-linecap="round"/></svg>`,
      queenPalace: `<svg viewBox="0 0 64 64" class="w-11 h-11 drop-shadow-[0_4px_16px_rgba(255,215,0,0.85)]"><path d="M32 8C24 14 22 20 22 24H42C42 20 40 14 32 8Z" fill="#B026FF" stroke="#FFD700" stroke-width="1.5"/><rect x="14" y="24" width="36" height="30" rx="2" fill="#FFD700"/><rect x="8" y="18" width="6" height="36" fill="#D99614"/><rect x="50" y="18" width="6" height="36" fill="#D99614"/><path d="M27 54V40C27 37 37 37 37 40V54H27Z" fill="#1A0833"/></svg>`
    };

    const GIFTS_CATALOG = [
      { id: 'heart', name: 'قلب الياقوت', price: 10, category: 'standard', svg: GIFT_SVGS.rubyHeart },
      { id: 'rose', name: 'وردة الذهب', price: 50, category: 'standard', svg: GIFT_SVGS.goldRose },
      { id: 'mic', name: 'مايك الألماس', price: 150, category: 'standard', svg: GIFT_SVGS.diamondMic },
      { id: 'crown', name: 'تاج الملكة', price: 300, category: 'standard', svg: GIFT_SVGS.queenCrown },
      { id: 'falcon', name: 'صقر الذهب', price: 500, category: 'vip', svg: GIFT_SVGS.goldFalcon },
      { id: 'car', name: 'سيارة ملكية', price: 1000, category: 'vip', svg: GIFT_SVGS.royalCar },
      { id: 'yacht', name: 'يخت الملوك', price: 2500, category: 'vip', svg: GIFT_SVGS.royalYacht },
      { id: 'palace', name: 'قصر حكاوي', price: 5000, category: 'vip', svg: GIFT_SVGS.queenPalace }
    ];

    let activeGiftTab = 'standard';
    let selectedGiftId = 'heart';
    let giftMultiplier = 1;
    let selectedTarget = { type: 'host', index: 0, name: 'المالك', label: 'المالك' };

    let createPrivacy = 'public';
    let createMicCount = 10;

    let roomsData = [
      {
        id: 1001,
        title: 'ديوانية حكاوي كوين',
        desc: 'أهلاً بالجميع في لمتنا الملكية',
        category: 'مصر',
        privacy: 'public',
        password: '',
        micCount: 10,
        themeId: 'queen',
        listeners: 145,
        img: 'welcome_bg.png.png',
        host: { name: 'الملكة حكاوي', avatar: '👸' }
      },
      {
        id: 1002,
        title: 'سهرة الصعيد والجدعان',
        desc: 'مواويل وطرب ومسابقات كوينز',
        category: 'طرب',
        privacy: 'public',
        password: '',
        micCount: 15,
        themeId: 'royalGold',
        listeners: 98,
        img: '',
        host: { name: 'أبو الفوارس', avatar: '🦁' }
      },
      {
        id: 1003,
        title: 'مجلس كبار الشخصيات VIP',
        desc: 'غرفة خاصة للأصدقاء (الرمز: 1234)',
        category: 'مسابقات',
        privacy: 'private',
        password: '1234',
        micCount: 5,
        themeId: 'crimsonVelvet',
        listeners: 24,
        img: '',
        host: { name: 'كابتن مصر', avatar: '🦅' }
      },
      {
        id: 1004,
        title: 'سهرة الملوك الكبرى',
        desc: 'تحديات ومنافسات 25 مايك',
        category: 'مصر',
        privacy: 'public',
        password: '',
        micCount: 25,
        themeId: 'neonNight',
        listeners: 210,
        img: '',
        host: { name: 'نور الهدى', avatar: '🦋' }
      }
    ];

    let activeRoom = null;
    let micSlots = [];
    let isSelfMuted = false;

    window.onload = function() {
      const savedUser = localStorage.getItem('hikawi_user');
      if (savedUser) {
        currentUser = JSON.parse(savedUser);
        loadUserToUI(currentUser);
        showScreen('main-app');
      } else {
        showScreen('login-screen');
      }

      renderRooms('الكل');

      setInterval(() => {
        currentBanner = (currentBanner + 1) % 3;
        setBanner(currentBanner);
      }, 4000);
    };

    function setBanner(index) {
      currentBanner = index;
      const slides = document.querySelectorAll('.banner-slide');
      const dots = document.querySelectorAll('.banner-dot');
      slides.forEach((s, i) => {
        s.style.opacity = i === index ? '1' : '0';
        s.style.pointerEvents = i === index ? 'auto' : 'none';
      });
      dots.forEach((d, i) => {
        if (i === index) {
          d.classList.remove('w-1.5', 'bg-white/40');
          d.classList.add('w-4', 'bg-[#FFD700]');
        } else {
          d.classList.remove('w-4', 'bg-[#FFD700]');
          d.classList.add('w-1.5', 'bg-white/40');
        }
      });
    }

    function showScreen(screenId) {
      document.getElementById('login-screen').classList.add('hidden');
      document.getElementById('setup-screen').classList.add('hidden');
      document.getElementById('main-app').classList.add('hidden');
      document.getElementById(screenId).classList.remove('hidden');
    }

    function startLogin(provider) { showScreen('setup-screen'); }

    function openPhoneModal() {
      document.getElementById('phone-modal').classList.remove('hidden');
      document.getElementById('phone-step-1').classList.remove('hidden');
      document.getElementById('phone-step-2').classList.add('hidden');
    }
    function closePhoneModal() { document.getElementById('phone-modal').classList.add('hidden'); }

    function sendOtp() {
      const phone = document.getElementById('phone-input').value;
      if (!phone || phone.length < 8) return alert('من فضلك أدخل رقم هاتف صحيح');
      document.getElementById('phone-step-1').classList.add('hidden');
      document.getElementById('phone-step-2').classList.remove('hidden');
    }

    function verifyOtp() {
      const otp = document.getElementById('otp-input').value;
      if (!otp || otp.length < 4) return alert('أدخل كود التحقق');
      closePhoneModal();
      showScreen('setup-screen');
    }

    function quickDemoLogin() {
      currentUser = {
        name: 'وليد الصعيدي',
        avatar: '👑',
        gender: 'ذكر',
        id: Math.floor(1000000 + Math.random() * 9000000),
        coins: 5000
      };
      localStorage.setItem('hikawi_user', JSON.stringify(currentUser));
      loadUserToUI(currentUser);
      showScreen('main-app');
    }

    function selectAvatar(emoji, btn) {
      selectedAvatar = emoji;
      document.querySelectorAll('.avatar-btn').forEach(b => {
        b.classList.remove('border-2', 'border-[#FFD700]');
        b.classList.add('border', 'border-purple-500/30');
      });
      btn.classList.remove('border', 'border-purple-500/30');
      btn.classList.add('border-2', 'border-[#FFD700]');
    }

    function selectGender(gender) {
      selectedGender = gender;
      const maleBtn = document.getElementById('gender-male');
      const femaleBtn = document.getElementById('gender-female');
      if (gender === 'ذكر') {
        maleBtn.className = 'py-2.5 rounded-2xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white font-bold text-sm';
        femaleBtn.className = 'py-2.5 rounded-2xl bg-[#1C0836] border border-purple-500/30 text-purple-200 font-bold text-sm';
      } else {
        femaleBtn.className = 'py-2.5 rounded-2xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white font-bold text-sm';
        maleBtn.className = 'py-2.5 rounded-2xl bg-[#1C0836] border border-purple-500/30 text-purple-200 font-bold text-sm';
      }
    }

    function completeSetup() {
      const nameInput = document.getElementById('nickname-input').value.trim();
      if (!nameInput) return alert('من فضلك اكتب الاسم المستعار أولاً');
      currentUser = {
        name: nameInput,
        avatar: selectedAvatar,
        gender: selectedGender,
        id: Math.floor(1000000 + Math.random() * 9000000),
        coins: 5000
      };
      localStorage.setItem('hikawi_user', JSON.stringify(currentUser));
      loadUserToUI(currentUser);
      showScreen('main-app');
    }

    function loadUserToUI(user) {
      document.getElementById('header-user-id').innerText = 'ID: ' + user.id;
      document.getElementById('header-coins').innerText = user.coins.toLocaleString();
      document.getElementById('profile-avatar').innerText = user.avatar;
      document.getElementById('profile-name').innerText = user.name;
      document.getElementById('profile-id').innerText = 'ID: ' + user.id;
      document.getElementById('profile-gender').innerText = user.gender;
      document.getElementById('profile-coins').innerText = '🪙 ' + user.coins.toLocaleString();
      document.getElementById('gift-modal-coins').innerText = user.coins.toLocaleString();
    }

    function addFreeCoins() {
      if (!currentUser) return;
      currentUser.coins += 2000;
      localStorage.setItem('hikawi_user', JSON.stringify(currentUser));
      loadUserToUI(currentUser);
      alert('🎁 تم شحن 2,000 كوينز مجانية لرصيدك!');
    }

    function switchTab(tabName, btn) {
      document.querySelectorAll('.tab-content').forEach(sec => sec.classList.add('hidden'));
      document.getElementById('tab-' + tabName).classList.remove('hidden');

      document.querySelectorAll('.nav-btn').forEach(b => {
        b.classList.remove('text-[#FFD700]');
        b.classList.add('text-purple-300/70');
      });
      btn.classList.remove('text-purple-300/70');
      btn.classList.add('text-[#FFD700]');
    }

    function logout() {
      localStorage.removeItem('hikawi_user');
      showScreen('login-screen');
    }

    // ==================== قائمة الغرف وإنشاء غرفة ====================
    function renderRooms(category) {
      const grid = document.getElementById('rooms-grid');
      const filtered = category === 'الكل' ? roomsData : roomsData.filter(r => r.category === category);
      
      grid.innerHTML = filtered.map(room => `
        <div onclick="attemptEnterRoom(${room.id})" class="royal-card rounded-2xl overflow-hidden relative cursor-pointer active:scale-95 transition">
          <div class="h-28 relative bg-gradient-to-br from-[#3B1073] to-[#180533] flex items-center justify-center">
            ${room.img 
              ? `<img src="${room.img}" class="w-full h-full object-cover object-top" />` 
              : `<span class="text-4xl">${room.host.avatar}</span>`
            }
            <span class="absolute top-2 right-2 bg-black/65 backdrop-blur-sm text-[#FFD700] text-[10px] font-bold px-2 py-0.5 rounded-full">🔥 ${room.listeners}</span>
            ${room.privacy === 'private' 
              ? `<span class="absolute top-2 left-2 bg-amber-500 text-black text-[9px] font-black px-2 py-0.5 rounded-full">🔒 خاصة</span>` 
              : `<span class="absolute top-2 left-2 bg-emerald-500/90 text-black text-[9px] font-black px-2 py-0.5 rounded-full">🌍 عامة</span>`
            }
            <span class="absolute bottom-2 left-2 bg-[#B026FF] text-white text-[9px] font-bold px-2 py-0.5 rounded-full">🎙️ ${room.micCount}</span>
          </div>
          <div class="p-2.5">
            <h4 class="text-xs font-extrabold text-white truncate">${room.title}</h4>
            <p class="text-[10px] text-purple-300 mt-0.5 truncate">${room.desc}</p>
          </div>
        </div>
      `).join('');
    }

    function filterRooms(cat, btn) {
      document.querySelectorAll('.cat-btn').forEach(b => {
        b.className = 'cat-btn px-3 py-1 rounded-full bg-[#240B44] border border-purple-500/30 text-purple-200 text-xs font-semibold shrink-0';
      });
      btn.className = 'cat-btn px-3 py-1 rounded-full gold-gradient text-[#1A0833] text-xs font-extrabold shrink-0';
      renderRooms(cat);
    }

    function openCreateRoomModal() { document.getElementById('create-room-modal').classList.remove('hidden'); }
    function closeCreateRoomModal() { document.getElementById('create-room-modal').classList.add('hidden'); }

    function setCreatePrivacy(type) {
      createPrivacy = type;
      const pubBtn = document.getElementById('create-privacy-public');
      const privBtn = document.getElementById('create-privacy-private');
      const passBox = document.getElementById('create-password-box');
      if (type === 'public') {
        pubBtn.className = 'py-2 rounded-xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white font-bold text-xs flex items-center justify-center gap-1';
        privBtn.className = 'py-2 rounded-xl bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs flex items-center justify-center gap-1';
        passBox.classList.add('hidden');
      } else {
        privBtn.className = 'py-2 rounded-xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white font-bold text-xs flex items-center justify-center gap-1';
        pubBtn.className = 'py-2 rounded-xl bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs flex items-center justify-center gap-1';
        passBox.classList.remove('hidden');
      }
    }

    function setCreateMicCount(count, btn) {
      createMicCount = count;
      document.querySelectorAll('.create-mic-btn').forEach(b => {
        b.className = 'create-mic-btn py-1.5 rounded-lg bg-[#16062C] border border-purple-500/30 text-purple-200 font-bold text-xs';
      });
      btn.className = 'create-mic-btn py-1.5 rounded-lg gold-gradient text-[#1A0833] font-black text-xs';
    }

    function createNewRoom() {
      const title = document.getElementById('new-room-title').value.trim();
      const cat = document.getElementById('new-room-cat').value;
      const pass = document.getElementById('new-room-password').value.trim();

      if (!title) return alert('اكتب اسم الغرفة أولاً');
      if (createPrivacy === 'private' && !pass) return alert('من فضلك حدد رمز الدخول للغرفة الخاصة');

      const newRoom = {
        id: Math.floor(2000 + Math.random() * 7000),
        title: title,
        desc: createPrivacy === 'private' ? 'غرفة خاصة محمية برمز' : 'أهلاً بالجميع في لمتنا',
        category: cat,
        privacy: createPrivacy,
        password: pass,
        micCount: createMicCount,
        themeId: 'queen',
        listeners: 1,
        img: 'welcome_bg.png.png',
        host: { name: currentUser.name, avatar: currentUser.avatar, isMe: true }
      };

      roomsData.unshift(newRoom);
      renderRooms('الكل');
      closeCreateRoomModal();
      enterRoom(newRoom.id);
    }

    function attemptEnterRoom(roomId) {
      const room = roomsData.find(r => r.id === roomId);
      if (!room) return;

      if (room.privacy === 'private' && !room.host.isMe) {
        const entered = prompt(`🔒 هذه الغرفة خاصة!\nأدخل رمز الدخول للغرفة "${room.title}":`);
        if (entered === null) return;
        if (entered.trim() !== room.password) {
          alert('❌ رمز الدخول غير صحيح!');
          return;
        }
      }
      enterRoom(roomId);
    }

    // ==================== إدارة الغرفة والمايكات ====================
    function buildMicArray(count) {
      const arr = [];
      for (let i = 0; i < count; i++) {
        if (i === 1) arr.push({ user: { name: 'سارة', avatar: '🦋' }, muted: false, locked: false });
        else if (i === 2) arr.push({ user: { name: 'أحمد', avatar: '🦁' }, muted: true, locked: false });
        else arr.push({ user: null, muted: false, locked: false });
      }
      return arr;
    }

    function applyRoomTheme(themeId) {
      const theme = ROOM_THEMES.find(t => t.id === themeId) || ROOM_THEMES[0];
      const screen = document.getElementById('active-room-screen');
      screen.className = `fixed inset-0 z-50 w-full max-w-md mx-auto h-[100dvh] flex flex-col justify-between bg-gradient-to-b ${theme.bgClass} overflow-hidden transition-all duration-500`;
      
      const bgImg = document.getElementById('room-bg-image');
      if (theme.img) {
        bgImg.src = theme.img;
        bgImg.classList.remove('hidden');
      } else {
        bgImg.classList.add('hidden');
      }
    }

    function enterRoom(roomId) {
      activeRoom = roomsData.find(r => r.id === roomId);
      if (!activeRoom) return;

      applyRoomTheme(activeRoom.themeId || 'queen');
      updateRoomHeaderUI();

      micSlots = buildMicArray(activeRoom.micCount || 10);
      renderMics();

      const msgList = document.getElementById('room-messages-list');
      msgList.innerHTML = `
        <div class="bg-[#2A0D4E]/80 border border-[#FFD700]/30 rounded-2xl px-3 py-1.5 text-[11px] text-[#FFD700]">
          👑 مرحباً بك في <b>${activeRoom.title}</b> • اضغط على مايك رقم 1 للصعود وجرب إرسال هدية لأي مايك!
        </div>
        <div class="bg-black/40 rounded-xl px-3 py-1 text-[11px] text-purple-200">
          ✨ انضم <b>${currentUser.name}</b> إلى الغرفة
        </div>
      `;

      document.getElementById('active-room-screen').classList.remove('hidden');
    }

    function updateRoomHeaderUI() {
      if (!activeRoom) return;
      document.getElementById('room-header-title').innerText = activeRoom.title;
      document.getElementById('room-header-id').innerText = 'ID: ' + activeRoom.id;
      document.getElementById('room-listeners').innerText = '👥 ' + (activeRoom.listeners + 1);
      document.getElementById('room-mic-badge').innerText = '🎙️ ' + activeRoom.micCount;
      document.getElementById('room-privacy-badge').innerText = activeRoom.privacy === 'private' ? '🔒' : '🌍';
      document.getElementById('room-header-img').src = activeRoom.img || 'welcome_bg.png.png';
    }

    function leaveRoom() {
      document.getElementById('active-room-screen').classList.add('hidden');
      activeRoom = null;
      renderRooms('الكل');
    }

    function renderMics() {
      const count = micSlots.length;
      const isCompact = count >= 15;

      const hostSlot = document.getElementById('host-mic-slot');
      hostSlot.innerHTML = `
        <div id="mic-node-host" class="relative ${isCompact ? 'w-12 h-12 text-2xl' : 'w-14 h-14 text-3xl'} rounded-full p-1 gold-gradient gold-glow mic-speaking flex items-center justify-center bg-[#1A0733] transition-transform">
          ${activeRoom.host.avatar}
          <span class="absolute -bottom-1 bg-[#FFD700] text-[#1A0833] text-[8px] font-black px-1.5 rounded-full">المالك</span>
        </div>
        <span class="text-[11px] font-extrabold text-white mt-1">${activeRoom.host.name}</span>
      `;

      const grid = document.getElementById('guest-mics-grid');
      grid.className = 'w-full grid grid-cols-5 gap-y-2 gap-x-1';

      const circleSize = isCompact ? 'w-10 h-10 text-lg' : 'w-11 h-11 text-xl';
      const emptyIconSize = isCompact ? 'w-10 h-10 text-xs' : 'w-11 h-11 text-sm';

      grid.innerHTML = micSlots.map((slot, index) => {
        const micNum = index + 1;
        if (slot.user) {
          const isMe = slot.user.id === currentUser.id;
          return `
            <div onclick="handleMicClick(${index})" class="flex flex-col items-center cursor-pointer">
              <div id="mic-node-${index}" class="relative ${circleSize} rounded-full p-[1.5px] ${slot.muted ? 'bg-purple-500/40' : 'gold-gradient mic-speaking'} flex items-center justify-center bg-[#1C0736] transition-transform">
                ${slot.user.avatar}
                <span class="absolute -top-1 -left-1 bg-[#140526] border border-[#FFD700]/60 text-[#FFD700] text-[8px] font-black w-3.5 h-3.5 rounded-full flex items-center justify-center">${micNum}</span>
                ${slot.muted ? '<span class="absolute -bottom-1 -right-1 bg-red-600 text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">🔇</span>' : ''}
              </div>
              <span class="text-[9px] font-bold ${isMe ? 'text-[#FFD700]' : 'text-purple-100'} mt-0.5 truncate max-w-[54px]">${slot.user.name}</span>
            </div>
          `;
        } else {
          return `
            <div onclick="handleMicClick(${index})" class="flex flex-col items-center cursor-pointer active:scale-90 transition">
              <div id="mic-node-${index}" class="${emptyIconSize} rounded-full bg-[#240B44]/80 border border-dashed border-[#F5B82E]/40 flex items-center justify-center text-purple-300 transition-transform">
                ${slot.locked ? '🔒' : '🎙️'}
              </div>
              <span class="text-[9px] text-purple-300/70 mt-0.5">مايك ${micNum}</span>
            </div>
          `;
        }
      }).join('');
    }

    function handleMicClick(index) {
      const slot = micSlots[index];
      if (slot.locked) return alert('هذا المايك مقفل');

      if (slot.user && slot.user.id === currentUser.id) {
        if (confirm('هل تريد النزول من مايك ' + (index + 1) + '؟')) {
          micSlots[index].user = null;
          renderMics();
        }
        return;
      }

      if (!slot.user) {
        micSlots.forEach(s => {
          if (s.user && s.user.id === currentUser.id) s.user = null;
        });
        micSlots[index].user = currentUser;
        micSlots[index].muted = isSelfMuted;
        renderMics();
        appendSystemChat(`🎙️ صعد <b>${currentUser.name}</b> على <b class="text-[#FFD700]">مايك ${index + 1}</b>`);
      } else {
        openGiftModalForTarget({
          type: 'mic',
          index: index,
          name: slot.user.name,
          label: `مايك ${index + 1} (${slot.user.name})`
        });
      }
    }

    function toggleSelfMute() {
      isSelfMuted = !isSelfMuted;
      const btn = document.getElementById('toggle-self-mute-btn');
      btn.innerText = isSelfMuted ? '🔇' : '🎙️';
      btn.className = isSelfMuted 
        ? 'w-9 h-9 rounded-full bg-red-600/30 border border-red-500 flex items-center justify-center text-base'
        : 'w-9 h-9 rounded-full bg-[#230945] border border-purple-500/40 flex items-center justify-center text-base';

      micSlots.forEach(s => {
        if (s.user && s.user.id === currentUser.id) s.muted = isSelfMuted;
      });
      renderMics();
    }

    // ==================== لوحة إعدادات الغرفة (⚙️) ====================
    function openRoomSettings() {
      if (!activeRoom) return;
      document.getElementById('settings-room-title').value = activeRoom.title;
      document.getElementById('settings-room-pass').value = activeRoom.password || '';
      updateSettingsModalUI();
      document.getElementById('room-settings-modal').classList.remove('hidden');
    }

    function closeRoomSettings() { document.getElementById('room-settings-modal').classList.add('hidden'); }

    function updateSettingsModalUI() {
      const pubBtn = document.getElementById('set-public-btn');
      const privBtn = document.getElementById('set-private-btn');
      const passArea = document.getElementById('settings-password-area');

      if (activeRoom.privacy === 'public') {
        pubBtn.className = 'py-2 rounded-xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white text-xs font-black flex items-center justify-center gap-1.5';
        privBtn.className = 'py-2 rounded-xl bg-[#140426] border border-purple-500/30 text-purple-300 text-xs font-bold flex items-center justify-center gap-1.5';
        passArea.classList.add('hidden');
      } else {
        privBtn.className = 'py-2 rounded-xl bg-[#2A0D4E] border-2 border-[#FFD700] text-white text-xs font-black flex items-center justify-center gap-1.5';
        pubBtn.className = 'py-2 rounded-xl bg-[#140426] border border-purple-500/30 text-purple-300 text-xs font-bold flex items-center justify-center gap-1.5';
        passArea.classList.remove('hidden');
      }

      document.querySelectorAll('.set-mic-btn').forEach(btn => {
        const c = parseInt(btn.getAttribute('data-count'));
        if (c === activeRoom.micCount) {
          btn.className = 'set-mic-btn py-2 rounded-xl text-xs font-black gold-gradient text-[#1A0833] border border-[#FFD700]';
        } else {
          btn.className = 'set-mic-btn py-2 rounded-xl text-xs font-bold bg-[#140426] text-purple-200 border border-purple-500/30';
        }
      });

      const themesGrid = document.getElementById('room-themes-grid');
      themesGrid.innerHTML = ROOM_THEMES.map(t => {
        const isSelected = (activeRoom.themeId || 'queen') === t.id;
        return `
          <button onclick="changeRoomTheme('${t.id}')" class="rounded-xl p-1.5 flex flex-col items-center border transition ${isSelected ? 'border-2 border-[#FFD700] bg-[#2D0E54]' : 'border-purple-500/30 bg-[#140426]'}">
            <div class="w-full h-10 rounded-lg ${t.previewBg} overflow-hidden flex items-center justify-center">
              ${t.img ? `<img src="${t.img}" class="w-full h-full object-cover object-top" />` : `<span class="text-xs">✨</span>`}
            </div>
            <span class="text-[10px] font-bold text-white mt-1 truncate w-full text-center">${t.name}</span>
          </button>
        `;
      }).join('');
    }

    function saveRoomTitle() {
      const val = document.getElementById('settings-room-title').value.trim();
      if (!val) return alert('اكتب اسم الغرفة');
      activeRoom.title = val;
      updateRoomHeaderUI();
      appendSystemChat(`⚙️ تم تغيير اسم الغرفة إلى <b class="text-[#FFD700]">${val}</b>`);
    }

    function changeRoomPrivacy(type) {
      activeRoom.privacy = type;
      if (type === 'public') {
        activeRoom.password = '';
        activeRoom.desc = 'غرفة عامة للجميع';
        appendSystemChat(`🌍 تم تحويل الغرفة إلى <b>غرفة عامة</b>`);
      } else {
        if (!activeRoom.password) activeRoom.password = '1234';
        activeRoom.desc = 'غرفة خاصة محمية برمز';
        appendSystemChat(`🔒 تم تحويل الغرفة إلى <b class="text-[#FFD700]">غرفة خاصة</b> (الرمز: ${activeRoom.password})`);
      }
      updateRoomHeaderUI();
      updateSettingsModalUI();
    }

    function saveRoomPassword() {
      const pass = document.getElementById('settings-room-pass').value.trim();
      if (!pass) return alert('أدخل رمز مكون من أرقام');
      activeRoom.password = pass;
      appendSystemChat(`🔑 تم تحديث رمز دخول الغرفة الخاصة بنجاح`);
      alert('تم حفظ رمز الدخول الجديد: ' + pass);
    }

    function changeRoomMicCount(newCount) {
      if (activeRoom.micCount === newCount) return;
      activeRoom.micCount = newCount;

      const currentUsers = micSlots.filter(s => s.user).map(s => s.user);
      const newSlots = [];
      for (let i = 0; i < newCount; i++) {
        newSlots.push({
          user: currentUsers[i] || null,
          muted: false,
          locked: false
        });
      }
      micSlots = newSlots;

      renderMics();
      updateRoomHeaderUI();
      updateSettingsModalUI();
      appendSystemChat(`🎙️ تم تغيير عدد مايكات الغرفة إلى <b class="text-[#FFD700]">${newCount} مايك</b>`);
    }

    function changeRoomTheme(themeId) {
      activeRoom.themeId = themeId;
      applyRoomTheme(themeId);
      updateSettingsModalUI();
      const theme = ROOM_THEMES.find(t => t.id === themeId);
      appendSystemChat(`🎨 تم تغيير خلفية الغرفة إلى <b class="text-[#FFD700]">${theme.name}</b>`);
    }

    // ==================== الدردشة والهدايا الطائرة من مايك لمايك ====================
    function sendRoomChat(e) {
      e.preventDefault();
      const input = document.getElementById('room-chat-input');
      const text = input.value.trim();
      if (!text) return;

      const msgList = document.getElementById('room-messages-list');
      const div = document.createElement('div');
      div.className = 'bg-[#240B44]/85 border border-purple-500/20 rounded-2xl px-3 py-1.5 text-xs';
      div.innerHTML = `<span class="font-bold text-[#FFD700]">${currentUser.avatar} ${currentUser.name}: </span><span class="text-white">${text}</span>`;
      msgList.appendChild(div);
      msgList.scrollTop = msgList.scrollHeight;
      input.value = '';
    }

    function appendSystemChat(htmlText) {
      const msgList = document.getElementById('room-messages-list');
      const div = document.createElement('div');
      div.className = 'bg-black/45 border border-[#F5B82E]/15 rounded-xl px-3 py-1 text-[11px] text-purple-100';
      div.innerHTML = htmlText;
      msgList.appendChild(div);
      msgList.scrollTop = msgList.scrollHeight;
    }

    function openGiftModal() {
      let defaultTarget = { type: 'host', index: 0, name: activeRoom.host.name, label: `المالك (${activeRoom.host.name})` };
      const firstGuestIdx = micSlots.findIndex(s => s.user && s.user.id !== currentUser.id);
      if (firstGuestIdx !== -1) {
        defaultTarget = {
          type: 'mic',
          index: firstGuestIdx,
          name: micSlots[firstGuestIdx].user.name,
          label: `مايك ${firstGuestIdx + 1} (${micSlots[firstGuestIdx].user.name})`
        };
      }
      openGiftModalForTarget(defaultTarget);
    }

    function openGiftModalForTarget(targetObj) {
      selectedTarget = targetObj;
      document.getElementById('gift-modal-coins').innerText = currentUser.coins.toLocaleString();
      renderRecipientsBar();
      renderGiftsGrid();
      updateTotalCostDisplay();
      document.getElementById('gift-modal').classList.remove('hidden');
    }

    function closeGiftModal() { document.getElementById('gift-modal').classList.add('hidden'); }

    function renderRecipientsBar() {
      const bar = document.getElementById('gift-recipients-bar');
      const targets = [
        { type: 'host', index: 0, name: activeRoom.host.name, label: `👑 المالك` }
      ];

      micSlots.forEach((s, idx) => {
        if (s.user && s.user.id === currentUser.id) return;
        const occupantName = s.user ? s.user.name : 'فارغ';
        targets.push({
          type: 'mic',
          index: idx,
          name: occupantName,
          label: `🎙️ مايك ${idx + 1}${s.user ? ' (' + s.user.name + ')' : ''}`
        });
      });

      bar.innerHTML = `<span class="text-[10px] text-purple-300 shrink-0">إلى:</span>` + targets.map(t => {
        const isSelected = selectedTarget.type === t.type && selectedTarget.index === t.index;
        const targetJson = JSON.stringify(t).replace(/"/g, '&quot;');
        return `
          <button onclick="selectRecipientTarget(${targetJson})" class="shrink-0 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${isSelected ? 'gold-gradient text-[#1A0833]' : 'bg-[#2A0D4E] text-purple-200 border border-purple-500/30'}">
            ${t.label}
          </button>
        `;
      }).join('');
    }

    function selectRecipientTarget(targetObj) {
      selectedTarget = targetObj;
      renderRecipientsBar();
    }

    function switchGiftTab(tab, btn) {
      activeGiftTab = tab;
      document.querySelectorAll('.gift-tab-btn').forEach(b => {
        b.className = 'gift-tab-btn px-3 py-1 rounded-full bg-[#2A0D4E] border border-[#FFD700]/30 text-[#FFD700] text-xs font-bold';
      });
      btn.className = 'gift-tab-btn px-3 py-1 rounded-full gold-gradient text-[#1A0833] text-xs font-black';

      const firstInTab = GIFTS_CATALOG.find(g => g.category === tab);
      if (firstInTab) selectedGiftId = firstInTab.id;
      renderGiftsGrid();
      updateTotalCostDisplay();
    }

    function renderGiftsGrid() {
      const grid = document.getElementById('gifts-grid');
      const list = GIFTS_CATALOG.filter(g => g.category === activeGiftTab);
      grid.innerHTML = list.map(g => {
        const isSelected = g.id === selectedGiftId;
        return `
          <button onclick="selectGiftItem('${g.id}')" class="rounded-2xl p-2 flex flex-col items-center justify-between transition relative ${isSelected ? 'bg-gradient-to-b from-[#3E1375] to-[#230847] border-2 border-[#FFD700] gold-glow scale-[1.03]' : 'royal-card opacity-85'}">
            <div class="h-12 flex items-center justify-center">${g.svg}</div>
            <span class="text-[10px] font-extrabold text-white mt-1 truncate w-full text-center">${g.name}</span>
            <span class="text-[10px] text-[#FFD700] font-black mt-0.5">${g.price.toLocaleString()} 🪙</span>
          </button>
        `;
      }).join('');
    }

    function selectGiftItem(id) {
      selectedGiftId = id;
      renderGiftsGrid();
      updateTotalCostDisplay();
    }

    function setGiftMultiplier(mult, btn) {
      giftMultiplier = mult;
      document.querySelectorAll('.mult-btn').forEach(b => {
        b.className = 'mult-btn px-2.5 py-1 rounded-full text-purple-200 text-[11px] font-bold';
      });
      btn.className = 'mult-btn px-2.5 py-1 rounded-full gold-gradient text-[#1A0833] text-[11px] font-black';
      updateTotalCostDisplay();
    }

    function updateTotalCostDisplay() {
      const gift = GIFTS_CATALOG.find(g => g.id === selectedGiftId);
      if (!gift) return;
      const total = gift.price * giftMultiplier;
      document.getElementById('send-gift-total-cost').innerText = `(${total.toLocaleString()} 🪙)`;
    }

    function animateGiftFlight(giftSvg, fromEl, toEl, onArrive) {
      const container = document.getElementById('active-room-screen');
      const layer = document.getElementById('flying-gift-layer');
      if (!container || !layer || !fromEl || !toEl) return;

      const cRect = container.getBoundingClientRect();
      const fRect = fromEl.getBoundingClientRect();
      const tRect = toEl.getBoundingClientRect();

      const startX = (fRect.left - cRect.left) + fRect.width / 2;
      const startY = (fRect.top - cRect.top) + fRect.height / 2;
      const endX = (tRect.left - cRect.left) + tRect.width / 2;
      const endY = (tRect.top - cRect.top) + tRect.height / 2;

      const midX = (startX + endX) / 2 + (startX < endX ? -35 : 35);
      const midY = Math.min(startY, endY) - 45;

      const svgNS = "http://www.w3.org/2000/svg";
      const trailSvg = document.createElementNS(svgNS, "svg");
      trailSvg.setAttribute("class", "absolute inset-0 w-full h-full pointer-events-none");
      const path = document.createElementNS(svgNS, "path");
      path.setAttribute("d", `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`);
      path.setAttribute("fill", "none");
      path.setAttribute("stroke", "#FFD700");
      path.setAttribute("stroke-width", "2.5");
      path.setAttribute("stroke-dasharray", "6 6");
      path.setAttribute("opacity", "0.75");
      trailSvg.appendChild(path);
      layer.appendChild(trailSvg);

      const flyer = document.createElement('div');
      flyer.className = 'absolute z-50 flex items-center justify-center pointer-events-none';
      flyer.style.width = '56px';
      flyer.style.height = '56px';
      flyer.style.left = (startX - 28) + 'px';
      flyer.style.top = (startY - 28) + 'px';
      flyer.innerHTML = giftSvg.replace('w-11 h-11', 'w-14 h-14');
      layer.appendChild(flyer);

      const anim = flyer.animate([
        { transform: 'translate(0px, 0px) scale(0.6)', opacity: 0.9 },
        { transform: `translate(${midX - startX}px, ${midY - startY}px) scale(1.35)`, opacity: 1, offset: 0.5 },
        { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(1.15)`, opacity: 1, offset: 0.88 },
        { transform: `translate(${endX - startX}px, ${endY - startY}px) scale(0.3)`, opacity: 0 }
      ], {
        duration: 1350,
        easing: 'cubic-bezier(0.25, 0.9, 0.35, 1)',
        fill: 'forwards'
      });

      anim.onfinish = () => {
        flyer.remove();
        trailSvg.remove();
        if (onArrive) onArrive();
      };
    }

    function confirmSendSelectedGift() {
      const gift = GIFTS_CATALOG.find(g => g.id === selectedGiftId);
      if (!gift) return;
      const totalCost = gift.price * giftMultiplier;

      if (currentUser.coins < totalCost) {
        alert('رصيدك غير كافٍ! اضغط على علامة (+) بجانب الكوينز في أعلى الشاشة لشحن كوينز مجانية.');
        return;
      }

      currentUser.coins -= totalCost;
      localStorage.setItem('hikawi_user', JSON.stringify(currentUser));
      loadUserToUI(currentUser);
      closeGiftModal();

      const senderMicIdx = micSlots.findIndex(s => s.user && s.user.id === currentUser.id);
      const fromEl = senderMicIdx !== -1 
        ? document.getElementById(`mic-node-${senderMicIdx}`) 
        : document.getElementById('room-gift-btn');
      const senderLocationText = senderMicIdx !== -1 ? `مايك ${senderMicIdx + 1}` : 'المستمعين';

      const toEl = selectedTarget.type === 'host' 
        ? document.getElementById('mic-node-host') 
        : document.getElementById(`mic-node-${selectedTarget.index}`);
      const receiverLocationText = selectedTarget.type === 'host' 
        ? `المالك (${activeRoom.host.name})` 
        : `مايك ${selectedTarget.index + 1}`;

      animateGiftFlight(gift.svg, fromEl, toEl, () => {
        if (toEl) {
          toEl.classList.remove('mic-gift-hit');
          void toEl.offsetWidth;
          toEl.classList.add('mic-gift-hit');
        }
      });

      const bannerOverlay = document.getElementById('gift-banner-overlay');
      const bannerCard = document.getElementById('gift-banner-card');
      document.getElementById('gift-banner-icon').innerHTML = gift.svg.replace('w-11 h-11', 'w-8 h-8');
      document.getElementById('gift-banner-route').innerText = `من ${senderLocationText} (${currentUser.name}) ➔ إلى ${receiverLocationText}`;
      document.getElementById('gift-banner-title').innerText = `${gift.name} x${giftMultiplier}`;

      bannerOverlay.classList.remove('hidden');
      bannerCard.classList.remove('gift-banner-anim');
      void bannerCard.offsetWidth;
      bannerCard.classList.add('gift-banner-anim');

      setTimeout(() => {
        bannerOverlay.classList.add('hidden');
      }, 3200);

      appendSystemChat(`🎁 طارت هدية <b class="text-[#FFD700]">${gift.name} (x${giftMultiplier})</b> من <b>${senderLocationText}</b> إلى <b class="text-[#FFD700]">${receiverLocationText}</b>!`);
    }
  </script>
  <script src="moments.js"></script>
</body>
</html>
