// ==================== قسم لحظات (Moments) بنظام فيسبوك الملكي - حكاوي كوين ====================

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
    text: 'أهلاً بكل ملوك وملكات حكاوي كوين ✨ جربوا تدوسوا دوسة طويلة على زرار (أعجبني) تحت البوست وشوفوا التفاعلات، وجربوا المشاركة والبلاغ!',
    image: 'welcome_bg.png.png',
    reactions: { like: 85, love: 42, haha: 14, wow: 6, sad: 0, angry: 0 },
    myReaction: null,
    sharesCount: 19,
    comments: [
      { id: 101, user: 'أبو الفوارس', text: 'منورة الدنيا يا ملكة 👑🔥', likes: 12, liked: false },
      { id: 102, user: 'سارة', text: 'التصميم بقى عالمي والله 💜', likes: 7, liked: false }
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
    text: 'سهرة الليلة في ديوانية الصعيد والجدعان هتكون نار 🔥 اللي جاهز للمسابقات يكتب تم!',
    image: '',
    reactions: { like: 54, love: 31, haha: 9, wow: 3, sad: 0, angry: 0 },
    myReaction: 'love',
    sharesCount: 11,
    comments: [
      { id: 103, user: 'كابتن مصر', text: 'تم يا كبير، جاهزين 💪', likes: 5, liked: false }
    ]
  }
];

let selectedMomentImageBase64 = '';
let activeCommentPostId = null;
let replyingToUser = '';
let activeSharePostId = null;
let activeReportPostId = null;
let openMenuPostId = null;
let reactionHoldTimer = null;
let reactionPopupPostId = null;

function initMomentsModule() {
  const saved = localStorage.getItem('hikawi_moments_v2');
  if (saved) {
    try {
      momentsPosts = JSON.parse(saved);
    } catch (e) {}
  }

  const container = document.getElementById('tab-moments');
  if (!container) return;

  container.innerHTML = `
    <!-- شريط "بم تفكر؟" على طريقة فيسبوك -->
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
          <span>😊</span><span>شعور / حالة</span>
        </button>
        <button onclick="if(typeof openCreateRoomModal==='function') openCreateRoomModal()" class="flex items-center justify-center gap-1.5 py-1 rounded-xl bg-[#190630] text-pink-400 active:scale-95 transition">
          <span>🎙️</span><span>غرفة صوتية</span>
        </button>
      </div>
    </div>

    <!-- ساحة المنشورات -->
    <div id="moments-feed-list" class="space-y-3 pb-4"></div>

    <!-- نافذة إنشاء منشور جديد -->
    <div id="new-moment-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="royal-card w-full max-w-sm rounded-3xl p-5 relative">
        <button onclick="closeNewMomentModal()" class="absolute top-4 left-4 text-purple-300 text-lg font-bold">✕</button>
        <h3 class="text-base font-black gold-text text-center mb-3">✨ إنشاء منشور</h3>

        <textarea id="moment-text-input" rows="3" placeholder="اكتب ما يدور في ذهنك..." class="w-full bg-[#140426] border border-[#F5B82E]/40 rounded-2xl p-3 text-white text-xs outline-none focus:border-[#FFD700] resize-none"></textarea>

        <div id="moment-img-preview-box" class="hidden relative mt-2 rounded-2xl overflow-hidden border border-[#FFD700]/40 max-h-40">
          <img id="moment-img-preview" src="" class="w-full h-36 object-cover" />
          <button onclick="clearMomentImage()" class="absolute top-2 left-2 bg-black/70 text-white w-6 h-6 rounded-full text-xs font-bold">✕</button>
        </div>

        <div class="flex items-center justify-between gap-2 mt-3">
          <label class="flex items-center gap-1.5 bg-[#2A0D4E] border border-purple-500/40 px-3 py-2 rounded-xl text-xs font-bold text-purple-200 cursor-pointer active:scale-95 transition">
            <span>🖼️</span>
            <span>صورة من الجهاز</span>
            <input type="file" accept="image/*" onchange="handleMomentImageSelect(event)" class="hidden" />
          </label>

          <button onclick="publishMoment()" class="flex-1 py-2.5 rounded-xl gold-gradient text-[#1A0833] font-black text-xs gold-glow active:scale-95 transition">
            نشر الآن 🚀
          </button>
        </div>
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
            <button type="submit" class="px-4 py-2 rounded-full gold-gradient text-[#1A0833] font-black text-xs">إرسال</button>
          </form>
        </div>
      </div>
    </div>

    <!-- نافذة المشاركة (Share Modal) -->
    <div id="moment-share-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center" onclick="if(event.target === this) closeShareModal()">
      <div class="w-full max-w-md bg-gradient-to-b from-[#210940] to-[#110324] border-t-2 border-[#FFD700] rounded-t-3xl p-4 space-y-3">
        <div class="flex items-center justify-between border-b border-purple-500/20 pb-2">
          <h4 class="text-sm font-black gold-text">↗️ مشاركة المنشور</h4>
          <button onclick="closeShareModal()" class="w-7 h-7 rounded-full bg-white/10 text-purple-200 text-xs font-bold">✕</button>
        </div>

        <button onclick="repostToMyMoments()" class="w-full p-3 rounded-2xl bg-[#2A0D4E] border border-[#FFD700]/40 flex items-center gap-3 text-right active:scale-98 transition">
          <span class="text-2xl">🔄</span>
          <div>
            <p class="text-xs font-black text-white">مشاركة الآن في لحظاتي</p>
            <p class="text-[10px] text-purple-300">إعادة نشر المنشور على صفحتك ليراه أصدقاؤك</p>
          </div>
        </button>

        <button onclick="sharePostToRoom()" class="w-full p-3 rounded-2xl bg-[#2A0D4E] border border-purple-500/30 flex items-center gap-3 text-right active:scale-98 transition">
          <span class="text-2xl">🎙️</span>
          <div>
            <p class="text-xs font-black text-white">مشاركة في الغرفة الصوتية</p>
            <p class="text-[10px] text-purple-300">إرسال رابط المنشور إلى ديوانية حكاوي كوين</p>
          </div>
        </button>

        <button onclick="copyPostLink()" class="w-full p-3 rounded-2xl bg-[#2A0D4E] border border-purple-500/30 flex items-center gap-3 text-right active:scale-98 transition">
          <span class="text-2xl">🔗</span>
          <div>
            <p class="text-xs font-black text-white">نسخ رابط المنشور</p>
            <p class="text-[10px] text-purple-300">نسخ الرابط لمشاركته على واتساب أو فيسبوك</p>
          </div>
        </button>
      </div>
    </div>

    <!-- نافذة الإبلاغ عن منشور (Report Modal) -->
    <div id="moment-report-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4" onclick="if(event.target === this) closeReportModal()">
      <div class="royal-card w-full max-w-sm rounded-3xl p-5 space-y-3">
        <div class="flex items-center justify-between border-b border-purple-500/20 pb-2">
          <h4 class="text-sm font-black text-red-400">🚨 إبلاغ عن منشور</h4>
          <button onclick="closeReportModal()" class="text-purple-300 text-sm font-bold">✕</button>
        </div>
        <p class="text-xs text-purple-200">اختر سبب الإبلاغ لمراجعته من قبل إدارة حكاوي كوين:</p>

        <div class="space-y-2 text-xs">
          <button onclick="submitReport('محتوى غير لائق أو مسيء')" class="w-full text-right p-2.5 rounded-xl bg-[#16062C] border border-purple-500/30 text-white hover:border-red-400">🚫 محتوى غير لائق أو مسيء</button>
          <button onclick="submitReport('محتوى مزعج أو إعلانات وهمية (Spam)')" class="w-full text-right p-2.5 rounded-xl bg-[#16062C] border border-purple-500/30 text-white hover:border-red-400">📢 محتوى مزعج أو إعلانات وهمية</button>
          <button onclick="submitReport('انتحال شخصية أو احتيال')" class="w-full text-right p-2.5 rounded-xl bg-[#16062C] border border-purple-500/30 text-white hover:border-red-400">🎭 انتحال شخصية أو احتيال</button>
          <button onclick="submitReport('خطاب كراهية أو تنمر')" class="w-full text-right p-2.5 rounded-xl bg-[#16062C] border border-purple-500/30 text-white hover:border-red-400">⚠️ خطاب كراهية أو تنمر</button>
        </div>
      </div>
    </div>
  `;

  // إغلاق شريط التفاعلات أو قائمة الـ 3 نقط عند لمس أي مكان آخر
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.reaction-wrapper')) {
      if (reactionPopupPostId !== null) {
        reactionPopupPostId = null;
        renderMomentsFeed();
      }
    }
    if (!e.target.closest('.post-menu-wrapper')) {
      if (openMenuPostId !== null) {
        openMenuPostId = null;
        renderMomentsFeed();
      }
    }
  });

  renderMomentsFeed();
}

function saveMomentsToStorage() {
  try {
    localStorage.setItem('hikawi_moments_v2', JSON.stringify(momentsPosts));
  } catch (e) {}
}

function getReactionsSummary(post) {
  const r = post.reactions || { like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 };
  const total = Object.values(r).reduce((a, b) => a + b, 0);
  const topIcons = REACTIONS_LIST
    .filter(item => (r[item.key] || 0) > 0)
    .sort((a, b) => (r[b.key] || 0) - (r[a.key] || 0))
    .slice(0, 3)
    .map(item => item.icon);
  return { total, topIcons };
}

function renderMomentsFeed() {
  const list = document.getElementById('moments-feed-list');
  if (!list) return;

  const myId = (typeof currentUser !== 'undefined' && currentUser) ? currentUser.id : null;

  list.innerHTML = momentsPosts.map(post => {
    const isMyPost = myId && post.authorId === myId;
    const summary = getReactionsSummary(post);
    const activeReactionObj = REACTIONS_LIST.find(x => x.key === post.myReaction);

    return `
      <article class="royal-card rounded-2xl p-3.5 space-y-2.5 relative">
        <!-- 1. رأس المنشور + قائمة الـ 3 نقط (بلاغ / حذف / نسخ) -->
        <div class="flex items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 overflow-hidden">
            <div class="w-10 h-10 rounded-full p-[1.5px] gold-gradient flex items-center justify-center text-xl bg-[#1A0733] shrink-0">
              ${post.authorAvatar}
            </div>
            <div class="overflow-hidden">
              <div class="flex items-center gap-1.5">
                <h4 class="text-xs font-black text-white truncate">${post.authorName}</h4>
                <span class="bg-[#FFD700]/20 border border-[#FFD700]/50 text-[#FFD700] text-[9px] font-bold px-1.5 py-0.2 rounded-full shrink-0">${post.badge}</span>
              </div>
              <p class="text-[10px] text-purple-300">${post.time}</p>
            </div>
          </div>

          <div class="flex items-center gap-1.5 shrink-0 post-menu-wrapper relative">
            ${post.roomId ? `
              <button onclick="if(typeof enterRoom==='function') enterRoom(${post.roomId})" class="bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-[10px] font-bold px-2 py-1 rounded-full active:scale-95 transition">
                🎙️ الغرفة
              </button>
            ` : ''}
            <button onclick="sendGiftFromMoment('${post.authorName}')" class="bg-[#2A0D4E] border border-[#FFD700]/40 text-[#FFD700] text-[10px] font-bold px-2 py-1 rounded-full active:scale-95 transition">
              🎁
            </button>
            <button onclick="togglePostMenu(${post.id})" class="w-7 h-7 rounded-full bg-[#190630] text-purple-200 font-black text-sm flex items-center justify-center">
              •••
            </button>

            <!-- قائمة خيارات البوست -->
            ${openMenuPostId === post.id ? `
              <div class="absolute left-0 top-8 z-30 w-44 bg-[#1E083B] border border-[#FFD700]/50 rounded-2xl shadow-2xl overflow-hidden text-xs">
                <button onclick="copyPostText(${post.id})" class="w-full text-right px-3.5 py-2.5 text-white hover:bg-white/10 flex items-center gap-2">
                  <span>📋</span><span>نسخ النص</span>
                </button>
                <button onclick="openReportModal(${post.id})" class="w-full text-right px-3.5 py-2.5 text-red-400 hover:bg-red-500/10 flex items-center gap-2 border-t border-purple-500/20">
                  <span>🚨</span><span>إبلاغ عن المنشور</span>
                </button>
                ${isMyPost ? `
                  <button onclick="deleteMyMoment(${post.id})" class="w-full text-right px-3.5 py-2.5 text-red-300 hover:bg-red-500/10 flex items-center gap-2 border-t border-purple-500/20">
                    <span>🗑️</span><span>حذف منشوري</span>
                  </button>
                ` : ''}
              </div>
            ` : ''}
          </div>
        </div>

        <!-- 2. نص المنشور -->
        ${post.text ? `<p class="text-xs text-purple-50 leading-relaxed whitespace-pre-line">${post.text}</p>` : ''}

        <!-- 3. صورة المنشور أو البوست المُعاد مشاركته -->
        ${post.sharedFrom ? `
          <div class="rounded-xl p-3 bg-[#140426] border border-[#FFD700]/30 space-y-1.5">
            <p class="text-[10px] font-bold text-[#FFD700]">🔄 مُعاد مشاركته من ${post.sharedFrom.authorName}</p>
            <p class="text-[11px] text-purple-100">${post.sharedFrom.text || ''}</p>
            ${post.sharedFrom.image ? `<img src="${post.sharedFrom.image}" class="w-full max-h-44 object-cover object-top rounded-lg pointer-events-none" />` : ''}
          </div>
        ` : ''}

        ${post.image ? `
          <div class="rounded-xl overflow-hidden border border-purple-500/30 max-h-60 bg-black/40">
            <img src="${post.image}" class="w-full h-full object-cover object-top pointer-events-none select-none" />
          </div>
        ` : ''}

        <!-- 4. شريط عدّادات التفاعل والتعليقات والمشاركات (مثل فيسبوك) -->
        <div class="flex items-center justify-between text-[11px] text-purple-300 pt-1">
          <div class="flex items-center gap-1">
            ${summary.topIcons.length > 0 ? `
              <span class="flex -space-x-1 space-x-reverse text-xs">${summary.topIcons.join('')}</span>
              <span class="font-bold text-purple-100 mr-1">${summary.total}</span>
            ` : `<span>كن أول المتفاعلين</span>`}
          </div>

          <div class="flex items-center gap-3">
            <button onclick="openCommentsModal(${post.id})">${post.comments.length} تعليق</button>
            <span>${post.sharesCount || 0} مشاركة</span>
          </div>
        </div>

        <!-- 5. شريط الأزرار الثلاثة (أعجبني بالضغطة الطويلة + تعليق + مشاركة) -->
        <div class="relative grid grid-cols-3 gap-1 pt-1.5 border-t border-purple-500/20 text-xs font-bold reaction-wrapper">
          
          <!-- شريط التفاعلات الطائر عند الضغط المطول -->
          ${reactionPopupPostId === post.id ? `
            <div class="absolute -top-12 right-0 z-40 bg-[#230945] border-2 border-[#FFD700] rounded-full px-2.5 py-1.5 shadow-[0_0_25px_rgba(0,0,0,0.9)] flex items-center gap-2 animate-bounce">
              ${REACTIONS_LIST.map(rx => `
                <button onclick="setPostReaction(${post.id}, '${rx.key}')" class="text-xl hover:scale-125 active:scale-125 transition-transform" title="${rx.label}">
                  ${rx.icon}
                </button>
              `).join('')}
            </div>
          ` : ''}

          <!-- زر أعجبني (ضغطة عادية = لايك | ضغطة طويلة = قائمة التفاعلات) -->
          <button
            onmousedown="startReactionHold(${post.id})"
            onmouseup="cancelReactionHold()"
            onmouseleave="cancelReactionHold()"
            ontouchstart="startReactionHold(${post.id})"
            ontouchend="cancelReactionHold()"
            onclick="handleLikeClick(${post.id})"
            oncontextmenu="event.preventDefault(); openReactionPopup(${post.id});"
            class="flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-[#16062C] active:scale-95 transition ${activeReactionObj ? activeReactionObj.color + ' font-black' : 'text-purple-200'}"
          >
            <span class="text-sm">${activeReactionObj ? activeReactionObj.icon : '👍'}</span>
            <span>${activeReactionObj ? activeReactionObj.label : 'أعجبني'}</span>
          </button>

          <!-- زر تعليق -->
          <button onclick="openCommentsModal(${post.id})" class="flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-[#16062C] text-purple-200 active:scale-95 transition">
            <span>💬</span>
            <span>تعليق</span>
          </button>

          <!-- زر مشاركة -->
          <button onclick="openShareModal(${post.id})" class="flex items-center justify-center gap-1.5 py-1.5 rounded-xl bg-[#16062C] text-purple-200 active:scale-95 transition">
            <span>↗️</span>
            <span>مشاركة</span>
          </button>
        </div>
      </article>
    `;
  }).join('');
}

// ==================== منطق التفاعلات بالضغطة المطولة ====================
function startReactionHold(postId) {
  clearTimeout(reactionHoldTimer);
  reactionHoldTimer = setTimeout(() => {
    openReactionPopup(postId);
  }, 420); // 420 مللي ثانية للضغطة المطولة
}

function cancelReactionHold() {
  clearTimeout(reactionHoldTimer);
}

function openReactionPopup(postId) {
  reactionPopupPostId = postId;
  renderMomentsFeed();
}

function handleLikeClick(postId) {
  // إذا كانت قائمة التفاعلات مفتوحة للتو لا نغلقها بضغطة عادية
  if (reactionPopupPostId === postId) return;

  const post = momentsPosts.find(p => p.id === postId);
  if (!post) return;
  if (!post.reactions) post.reactions = { like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 };

  if (post.myReaction) {
    post.reactions[post.myReaction] = Math.max(0, (post.reactions[post.myReaction] || 1) - 1);
    post.myReaction = null;
  } else {
    post.myReaction = 'like';
    post.reactions.like = (post.reactions.like || 0) + 1;
  }

  saveMomentsToStorage();
  renderMomentsFeed();
}

function setPostReaction(postId, reactionKey) {
  const post = momentsPosts.find(p => p.id === postId);
  if (!post) return;
  if (!post.reactions) post.reactions = { like: 0, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 };

  if (post.myReaction) {
    post.reactions[post.myReaction] = Math.max(0, (post.reactions[post.myReaction] || 1) - 1);
  }
  post.myReaction = reactionKey;
  post.reactions[reactionKey] = (post.reactions[reactionKey] || 0) + 1;

  reactionPopupPostId = null;
  saveMomentsToStorage();
  renderMomentsFeed();
}

// ==================== قائمة الـ 3 نقط + البلاغ + المشاركة ====================
function togglePostMenu(postId) {
  openMenuPostId = (openMenuPostId === postId) ? null : postId;
  renderMomentsFeed();
}

function copyPostText(postId) {
  const post = momentsPosts.find(p => p.id === postId);
  openMenuPostId = null;
  renderMomentsFeed();
  if (post && post.text && navigator.clipboard) {
    navigator.clipboard.writeText(post.text);
    alert('✅ تم نسخ نص المنشور');
  }
}

function openReportModal(postId) {
  activeReportPostId = postId;
  openMenuPostId = null;
  renderMomentsFeed();
  document.getElementById('moment-report-modal').classList.remove('hidden');
}

function closeReportModal() {
  document.getElementById('moment-report-modal').classList.add('hidden');
  activeReportPostId = null;
}

function submitReport(reason) {
  const postId = activeReportPostId;
  closeReportModal();
  if (confirm(`تم استلام بلاغك بخصوص: "${reason}".\nهل تريد إخفاء هذا المنشور من صفحتك الآن؟`)) {
    momentsPosts = momentsPosts.filter(p => p.id !== postId);
    saveMomentsToStorage();
    renderMomentsFeed();
  }
}

function openShareModal(postId) {
  activeSharePostId = postId;
  document.getElementById('moment-share-modal').classList.remove('hidden');
}

function closeShareModal() {
  document.getElementById('moment-share-modal').classList.add('hidden');
  activeSharePostId = null;
}

function repostToMyMoments() {
  const orig = momentsPosts.find(p => p.id === activeSharePostId);
  if (!orig) return;

  orig.sharesCount = (orig.sharesCount || 0) + 1;
  const user = (typeof currentUser !== 'undefined' && currentUser)
    ? currentUser
    : { name: 'مستخدم حكاوي', avatar: '👑', id: '1000000' };

  const sharedPost = {
    id: Date.now(),
    authorName: user.name,
    authorAvatar: user.avatar,
    authorId: user.id,
    badge: 'ملكي 👑',
    time: 'الآن • 🔄 مشاركة',
    text: '',
    image: '',
    sharedFrom: {
      authorName: orig.authorName,
      text: orig.text,
      image: orig.image
    },
    reactions: { like: 1, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 },
    myReaction: 'like',
    sharesCount: 0,
    comments: []
  };

  momentsPosts.unshift(sharedPost);
  saveMomentsToStorage();
  closeShareModal();
  renderMomentsFeed();
  alert('✅ تمت مشاركة المنشور في لحظاتك!');
}

function sharePostToRoom() {
  const orig = momentsPosts.find(p => p.id === activeSharePostId);
  if (orig) {
    orig.sharesCount = (orig.sharesCount || 0) + 1;
    saveMomentsToStorage();
    renderMomentsFeed();
  }
  closeShareModal();
  if (typeof enterRoom === 'function') {
    enterRoom(1001);
  }
}

function copyPostLink() {
  const orig = momentsPosts.find(p => p.id === activeSharePostId);
  if (orig) {
    orig.sharesCount = (orig.sharesCount || 0) + 1;
    saveMomentsToStorage();
    renderMomentsFeed();
  }
  closeShareModal();
  if (navigator.clipboard) {
    navigator.clipboard.writeText(window.location.href);
  }
  alert('🔗 تم نسخ رابط المنشور لمشاركته مع أصدقائك!');
}

// ==================== إنشاء وحذف المنشورات والتعليقات ====================
function deleteMyMoment(postId) {
  openMenuPostId = null;
  if (!confirm('هل تريد حذف هذا المنشور؟')) return;
  momentsPosts = momentsPosts.filter(p => p.id !== postId);
  saveMomentsToStorage();
  renderMomentsFeed();
}

function openNewMomentModal() {
  selectedMomentImageBase64 = '';
  document.getElementById('moment-text-input').value = '';
  document.getElementById('moment-img-preview-box').classList.add('hidden');
  document.getElementById('new-moment-modal').classList.remove('hidden');
}

function closeNewMomentModal() {
  document.getElementById('new-moment-modal').classList.add('hidden');
}

function handleMomentImageSelect(event) {
  const file = event.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(e) {
    selectedMomentImageBase64 = e.target.result;
    document.getElementById('moment-img-preview').src = selectedMomentImageBase64;
    document.getElementById('moment-img-preview-box').classList.remove('hidden');
  };
  reader.readAsDataURL(file);
}

function clearMomentImage() {
  selectedMomentImageBase64 = '';
  document.getElementById('moment-img-preview-box').classList.add('hidden');
}

function publishMoment() {
  const text = document.getElementById('moment-text-input').value.trim();
  if (!text && !selectedMomentImageBase64) {
    alert('اكتب نصاً أو اختر صورة للنشر');
    return;
  }

  const user = (typeof currentUser !== 'undefined' && currentUser)
    ? currentUser
    : { name: 'مستخدم حكاوي', avatar: '👑', id: '1000000' };

  const newPost = {
    id: Date.now(),
    authorName: user.name,
    authorAvatar: user.avatar,
    authorId: user.id,
    roomId: 1001,
    badge: 'ملكي 👑',
    time: 'الآن • 🌍',
    text: text,
    image: selectedMomentImageBase64,
    reactions: { like: 1, love: 0, haha: 0, wow: 0, sad: 0, angry: 0 },
    myReaction: 'like',
    sharesCount: 0,
    comments: []
  };

  momentsPosts.unshift(newPost);
  saveMomentsToStorage();
  renderMomentsFeed();
  closeNewMomentModal();
}

function openCommentsModal(postId) {
  activeCommentPostId = postId;
  cancelReply();
  renderCommentsList();
  document.getElementById('moment-comments-modal').classList.remove('hidden');
}

function closeCommentsModal() {
  document.getElementById('moment-comments-modal').classList.add('hidden');
  activeCommentPostId = null;
  cancelReply();
}

function startReplyTo(userName) {
  replyingToUser = userName;
  document.getElementById('replying-label').innerText = `↩️ الرد على ${userName}`;
  document.getElementById('replying-indicator').classList.remove('hidden');
  document.getElementById('moment-comment-input').focus();
}

function cancelReply() {
  replyingToUser = '';
  const ind = document.getElementById('replying-indicator');
  if (ind) ind.classList.add('hidden');
}

function renderCommentsList() {
  const post = momentsPosts.find(p => p.id === activeCommentPostId);
  const list = document.getElementById('comments-modal-list');
  if (!post || !list) return;

  if (post.comments.length === 0) {
    list.innerHTML = `<p class="text-center text-xs text-purple-300 mt-8">لا توجد تعليقات بعد.. كن أول من يعلق!</p>`;
    return;
  }

  list.innerHTML = post.comments.map((c, idx) => `
    <div class="bg-[#1A0733] border border-purple-500/25 rounded-2xl px-3 py-2 text-xs flex items-center justify-between gap-2">
      <div class="flex-1 cursor-pointer" onclick="startReplyTo('${c.user}')">
        <span class="font-bold text-[#FFD700]">${c.user}: </span>
        <span class="text-white">${c.text}</span>
        <span class="block text-[9px] text-purple-400 mt-0.5">اضغط للرد</span>
      </div>
      <button onclick="toggleCommentLike(${idx})" class="flex items-center gap-1 px-2 py-1 rounded-full bg-[#120424] text-[11px] ${c.liked ? 'text-pink-400 font-bold' : 'text-purple-300'}">
        <span>${c.liked ? '❤️' : '🤍'}</span>
        <span>${c.likes || 0}</span>
      </button>
    </div>
  `).join('');
}

function toggleCommentLike(commentIndex) {
  const post = momentsPosts.find(p => p.id === activeCommentPostId);
  if (!post || !post.comments[commentIndex]) return;
  const c = post.comments[commentIndex];
  c.liked = !c.liked;
  c.likes = (c.likes || 0) + (c.liked ? 1 : -1);
  saveMomentsToStorage();
  renderCommentsList();
}

function submitMomentComment(e) {
  e.preventDefault();
  const input = document.getElementById('moment-comment-input');
  let text = input.value.trim();
  if (!text || !activeCommentPostId) return;

  const post = momentsPosts.find(p => p.id === activeCommentPostId);
  if (!post) return;

  if (replyingToUser) {
    text = `↩️ @${replyingToUser} : ${text}`;
  }

  const userName = (typeof currentUser !== 'undefined' && currentUser) ? currentUser.name : 'زائر';
  post.comments.push({ id: Date.now(), user: userName, text: text, likes: 0, liked: false });
  input.value = '';
  cancelReply();

  saveMomentsToStorage();
  renderCommentsList();
  renderMomentsFeed();
}

function sendGiftFromMoment(authorName) {
  if (typeof currentUser !== 'undefined' && currentUser && currentUser.coins >= 50) {
    currentUser.coins -= 50;
    localStorage.setItem('hikawi_user', JSON.stringify(currentUser));
    if (typeof loadUserToUI === 'function') loadUserToUI(currentUser);
    alert(`🎁 أرسلت وردة ذهبية (50 كوينز) دعماً لـ ${authorName}!`);
  } else {
    alert('رصيدك غير كافٍ للدعم (تحتاج 50 كوينز)');
  }
}

window.addEventListener('DOMContentLoaded', initMomentsModule);
