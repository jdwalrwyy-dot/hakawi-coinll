// ==================== قسم لحظات (Moments) الشامل - حكاوي كوين ====================

const REACTIONS_LIST = [
  { key: 'like', icon: '👍', label: 'أعجبني', color: 'text-blue-400' },
  { key: 'love', icon: '❤️', label: 'أحببته', color: 'text-rose-500' },
  { key: 'haha', icon: '😂', label: 'أضحكني', color: 'text-amber-400' },
  { key: 'wow',  icon: '😮', label: 'واو',     color: 'text-amber-300' },
  { key: 'sad',  icon: '😢', label: 'أحزنني', color: 'text-yellow-500' },
  { key: 'angry',icon: '😡', label: 'أغضبني', color: 'text-orange-500' }
];

let momentsPosts = [
  {
    id: 1,
    authorName: 'الملكة حكاوي',
    authorAvatar: '👸',
    authorId: '1000001',
    roomId: 1001,
    badge: 'VIP 👑',
    time: 'منذ 15 دقيقة • 🌍',
    edited: false,
    text: 'أهلاً بكل ملوك وملكات حكاوي كوين ✨ اضغط على الصورة لفتحها بملء الشاشة أو تحميلها، وجرب الدوسة الطويلة على زرار (أعجبني)!',
    mediaUrl: 'welcome_bg.png.png',
    mediaType: 'image',
    reactions: { like: 85, love: 42, haha: 14, wow: 6, sad: 0, angry: 0 },
    myReaction: null,
    sharesCount: 19,
    comments: [
      { id: 101, user: 'أبو الفوارس', text: 'منورة الدنيا يا ملكة 👑🔥', likes: 12, liked: false },
      { id: 102, user: 'سارة', text: 'أجمل تطبيق والله 💜', likes: 7, liked: false }
    ]
  },
  {
    id: 2,
    authorName: 'وليد الصعيدي',
    authorAvatar: '👑',
    authorId: '1000002',
    roomId: 1002,
    badge: 'مؤسس',
    time: 'منذ ساعة • 🌍',
    edited: false,
    text: 'سهرة الليلة في ديوانية الصعيد والجدعان هتكون نار 🔥 اللي جاهز للمسابقات يكتب تم!',
    mediaUrl: '',
    mediaType: '',
    reactions: { like: 54, love: 31, haha: 9, wow: 3, sad: 0, angry: 0 },
    myReaction: 'love',
    sharesCount: 11,
    comments: [
      { id: 103, user: 'كابتن مصر', text: 'تم يا كبير، جاهزين 💪', likes: 5, liked: false }
    ]
  }
];

// سجل الإشعارات الخاص بهدايا اللحظات فقط (لا يتأثر بهدايا الغرف الصوتية أو البث المباشر)
let momentsGiftNotifications = [
  {
    id: 901,
    sender: 'أبو الفوارس',
    receiver: 'أنت',
    giftName: 'تاج الملكة 👑',
    coins: 100,
    time: 'منذ 5 دقائق',
    unread: true
  }
];

let selectedMediaUrl = '';
let selectedMediaType = ''; // 'image' | 'video'
let editingPostId = null;
let activeCommentPostId = null;
let replyingToUser = '';
let activeSharePostId = null;
let activeReportPostId = null;
let openMenuPostId = null;
let reactionHoldTimer = null;
let reactionPopupPostId = null;
let fullscreenMediaData = { url: '', type: '', filename: '' };

function initMomentsModule() {
  const saved = localStorage.getItem('hikawi_moments_v3');
  if (saved) {
    try { momentsPosts = JSON.parse(saved); } catch (e) {}
  }

  const savedNotifs = localStorage.getItem('hikawi_moments_notifs');
  if (savedNotifs) {
    try { momentsGiftNotifications = JSON.parse(savedNotifs); } catch (e) {}
  }

  const container = document.getElementById('tab-moments');
  if (!container) return;

  container.innerHTML = `
    <!-- شريط "بم تفكر؟" -->
    <div class="royal-card rounded-2xl p-3 space-y-2.5">
      <div class="flex items-center gap-2.5 cursor-pointer" onclick="openNewMomentModal()">
        <div class="w-10 h-10 rounded-full p-[1.5px] gold-gradient flex items-center justify-center text-xl bg-[#1A0733] shrink-0">
          ${(typeof currentUser !== 'undefined' && currentUser) ? currentUser.avatar : '👑'}
        </div>
        <div class="flex-1 bg-[#140426] border border-purple-500/30 rounded-full px-4 py-2.5 text-xs text-purple-200">
          بم تفكر يا ${(typeof currentUser !== 'undefined' && currentUser) ? currentUser.name : 'ملك'}؟ شارك لحظتك...
        </div>
      </div>
      <div class="grid grid-cols-3 gap-2 pt-2 border-t border-purple-500/20 text-[11px] font-bold">
        <button onclick="openNewMomentModal()" class="flex items-center justify-center gap-1.5 py-1 rounded-xl bg-[#190630] text-emerald-400 active:scale-95 transition">
          <span>🖼️</span><span>صورة</span>
        </button>
        <button onclick="openNewMomentModal()" class="flex items-center justify-center gap-1.5 py-1 rounded-xl bg-[#190630] text-amber-400 active:scale-95 transition">
          <span>🎬</span><span>فيديو</span>
        </button>
        <button onclick="if(typeof openCreateRoomModal==='function') openCreateRoomModal()" class="flex items-center justify-center gap-1.5 py-1 rounded-xl bg-[#190630] text-pink-400 active:scale-95 transition">
          <span>🎙️</span><span>غرفة صوتية</span>
        </button>
      </div>
    </div>

    <!-- ساحة المنشورات -->
    <div id="moments-feed-list" class="space-y-3 pb-4"></div>

    <!-- نافذة إنشاء / تعديل منشور -->
    <div id="new-moment-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="royal-card w-full max-w-sm rounded-3xl p-5 relative">
        <button onclick="closeNewMomentModal()" class="absolute top-4 left-4 text-purple-300 text-lg font-bold">✕</button>
        <h3 id="moment-modal-heading" class="text-base font-black gold-text text-center mb-3">✨ إنشاء منشور</h3>

        <textarea id="moment-text-input" rows="3" placeholder="اكتب ما يدور في ذهنك..." class="w-full bg-[#140426] border border-[#F5B82E]/40 rounded-2xl p-3 text-white text-xs outline-none focus:border-[#FFD700] resize-none"></textarea>

        <!-- معاينة الصورة أو الفيديو المختار -->
        <div id="moment-media-preview-box" class="hidden relative mt-2 rounded-2xl overflow-hidden border border-[#FFD700]/40 max-h-44 bg-black flex items-center justify-center">
          <img id="moment-img-preview" src="" class="hidden w-full h-40 object-cover" />
          <video id="moment-vid-preview" src="" controls class="hidden w-full h-40 object-contain"></video>
          <button onclick="clearMomentMedia()" class="absolute top-2 left-2 z-10 bg-black/80 text-white w-7 h-7 rounded-full text-xs font-bold border border-white/20">✕</button>
        </div>

        <div class="flex items-center justify-between gap-2 mt-3">
          <label class="flex items-center gap-1.5 bg-[#2A0D4E] border border-purple-500/40 px-3 py-2 rounded-xl text-xs font-bold text-purple-200 cursor-pointer active:scale-95 transition">
            <span>📎</span>
            <span>صورة / فيديو</span>
            <input type="file" accept="image/*,video/*" onchange="handleMomentMediaSelect(event)" class="hidden" />
          </label>

          <button id="publish-moment-btn" onclick="publishMoment()" class="flex-1 py-2.5 rounded-xl gold-gradient text-[#1A0833] font-black text-xs gold-glow active:scale-95 transition">
            نشر الآن 🚀
          </button>
        </div>
      </div>
    </div>

    <!-- عارض الصور والفيديوهات بملء الشاشة (Full-Screen Lightbox) -->
    <div id="fullscreen-media-modal" class="hidden fixed inset-0 z-50 bg-black flex flex-col justify-between">
      <!-- الشريط العلوي للعارض -->
      <div class="flex items-center justify-between px-4 py-3 bg-gradient-to-b from-black/90 to-transparent z-10">
        <button onclick="closeFullscreenMedia()" class="w-9 h-9 rounded-full bg-white/15 text-white font-black text-base flex items-center justify-center active:scale-90 transition">
          ✕
        </button>
        <button onclick="downloadCurrentFullscreenMedia()" class="flex items-center gap-1.5 px-4 py-2 rounded-full gold-gradient text-[#1A0833] font-black text-xs gold-glow active:scale-95 transition">
          <span>⬇️</span>
          <span>تحميل وحفظ</span>
        </button>
      </div>

      <!-- منطقة العرض الكاملة -->
      <div class="flex-1 flex items-center justify-center overflow-hidden p-1" onclick="if(event.target === this) closeFullscreenMedia()">
        <img id="fullscreen-img-view" src="" class="hidden w-full h-full object-contain select-none" />
        <video id="fullscreen-vid-view" src="" controls playsinline class="hidden w-full h-full object-contain"></video>
      </div>
    </div>

    <!-- نافذة التعليقات والردود -->
    <div id="moment-comments-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end justify-center" onclick="if(event.target === this) closeCommentsModal()">
      <div class="w-full max-w-md bg-gradient-to-b from-[#210940] to-[#110324] border-t-2 border-[#FFD700] rounded-t-3xl p-4 h-[70dvh] flex flex-col justify-between shadow-2xl">
        <div class="flex items-center justify-between border-b border-purple-500/20 pb-2">
          <h4 class="text-sm font-black gold-text">💬 التعليقات</h4>
          <button onclick="closeCommentsModal()" class="w-7 h-7 rounded-full bg-white/10 text-purple-200 text-xs font-bold">✕</button>
        </div>

        <div id="comments-modal-list" class="flex-1 overflow-y-auto py-3 space-y-2"></div>

        <div>
          <div id="replying-indicator" class="hidden flex items-center justify-between bg-[#2D0E54] border border-[#FFD700]/40 rounded-t-xl px-3 py-1 text-[11px] text-[#FFD700]">
            <span id="replying-label">جاري الرد...</span>
            <button type="button" onclick="cancelReply()" class="text-red-300 font-bold">✕ إلغاء</button>
          </div>
          <form onsubmit="submitMomentComment(event)" class="flex items-center gap-2 pt-2 border-t border-purple-500/20">
            <input id="moment-comment-input" type="text" placeholder="اكتب تعليقاً..." class="flex-1 bg-[#140426] border border-[#F5B82E]/40 rounded-full px-3.5 py-2 text-white text-xs outline-none" />
            <button type="submit" class="px-4 py-2 rounded-full gold-
