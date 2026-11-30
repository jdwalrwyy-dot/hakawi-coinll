// ==================== قسم لحظات (Moments) - حكاوي كوين ====================

let momentsPosts = [
  {
    id: 1,
    authorName: 'الملكة حكاوي',
    authorAvatar: '👸',
    authorId: '1000001',
    badge: 'VIP 👑',
    time: 'منذ 15 دقيقة',
    text: 'أهلاً بكل ملوك وملكات حكاوي كوين ✨ شاركونا أجمل لحظاتكم وصوركم هنا في ساحة اللحظات!',
    image: 'welcome_bg.png.png',
    likes: 128,
    likedByMe: false,
    comments: [
      { user: 'أبو الفوارس', text: 'منورة الدنيا يا ملكة 👑🔥' },
      { user: 'سارة', text: 'أجمل تطبيق والله 💜' }
    ]
  },
  {
    id: 2,
    authorName: 'وليد الصعيدي',
    authorAvatar: '👑',
    authorId: '1000002',
    badge: 'مؤسس',
    time: 'منذ ساعة',
    text: 'سهرة الليلة في ديوانية الصعيد والجدعان هتكون نار 🔥 اللي جاهز للمسابقات يكتب تم!',
    image: '',
    likes: 84,
    likedByMe: true,
    comments: [
      { user: 'كابتن مصر', text: 'تم يا كبير، جاهزين 💪' }
    ]
  }
];

let selectedMomentImageBase64 = '';
let activeCommentPostId = null;

function initMomentsModule() {
  // تحميل المنشورات المحفوظة إن وجدت
  const saved = localStorage.getItem('hikawi_moments');
  if (saved) {
    try {
      momentsPosts = JSON.parse(saved);
    } catch (e) {}
  }

  const container = document.getElementById('tab-moments');
  if (!container) return;

  container.innerHTML = `
    <!-- شريط إنشاء منشور جديد -->
    <div class="royal-card rounded-2xl p-3 flex items-center justify-between gap-2.5">
      <div class="flex items-center gap-2.5 flex-1 cursor-pointer" onclick="openNewMomentModal()">
        <div class="w-10 h-10 rounded-full p-[1.5px] gold-gradient flex items-center justify-center text-xl bg-[#1A0733] shrink-0" id="moments-my-avatar">
          ${(typeof currentUser !== 'undefined' && currentUser) ? currentUser.avatar : '👑'}
        </div>
        <div class="flex-1 bg-[#140426] border border-purple-500/30 rounded-full px-3.5 py-2 text-xs text-purple-300">
          شارك لحظة أو صورة مع أصدقائك...
        </div>
      </div>
      <button onclick="openNewMomentModal()" class="px-3 py-2 rounded-xl gold-gradient text-[#1A0833] font-black text-xs shrink-0 gold-glow active:scale-95 transition">
        📸 نشر
      </button>
    </div>

    <!-- قائمة المنشورات -->
    <div id="moments-feed-list" class="space-y-3 pb-4"></div>

    <!-- نافذة كتابة منشور جديد -->
    <div id="new-moment-modal" class="hidden fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
      <div class="royal-card w-full max-w-sm rounded-3xl p-5 relative">
        <button onclick="closeNewMomentModal()" class="absolute top-4 left-4 text-purple-300 text-lg font-bold">✕</button>
        <h3 class="text-base font-black gold-text text-center mb-3">✨ مشاركة لحظة جديدة</h3>

        <textarea id="moment-text-input" rows="3" placeholder="اكتب ما يدور في ذهنك..." class="w-full bg-[#140426] border border-[#F5B82E]/40 rounded-2xl p-3 text-white text-xs outline-none focus:border-[#FFD700] resize-none"></textarea>

        <!-- معاينة الصورة المختارة -->
        <div id="moment-img-preview-box" class="hidden relative mt-2 rounded-2xl overflow-hidden border border-[#FFD700]/40 max-h-40">
          <img id="moment-img-preview" src="" class="w-full h-36 object-cover" />
          <button onclick="clearMomentImage()" class="absolute top-2 left-2 bg-black/70 text-white w-6 h-6 rounded-full text-xs font-bold">✕</button>
        </div>

        <div class="flex items-center justify-between gap-2 mt-3">
          <label class="flex items-center gap-1.5 bg-[#2A0D4E] border border-purple-500/40 px-3 py-2 rounded-xl text-xs font-bold text-purple-200 cursor-pointer active:scale-95 transition">
            <span>🖼️</span>
            <span>إضافة صورة</span>
            <input type="file" accept="image/*" onchange="handleMomentImageSelect(event)" class="hidden" />
          </label>

          <button onclick="publishMoment()" class="flex-1 py-2.5 rounded-xl gold-gradient text-[#1A0833] font-black text-xs gold-glow active:scale-95 transition">
            نشر الآن 🚀
          </button>
        </div>
      </div>
    </div>

    <!-- نافذة التعليقات -->
    <div id="moment-comments-modal" class="hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end justify-center">
      <div class="w-full max-w-md bg-gradient-to-b from-[#210940] to-[#110324] border-t-2 border-[#FFD700] rounded-t-3xl p-4 h-[65dvh] flex flex-col justify-between">
        <div class="flex items-center justify-between border-b border-purple-500/20 pb-2">
          <h4 class="text-sm font-black gold-text">💬 التعليقات</h4>
          <button onclick="closeCommentsModal()" class="w-7 h-7 rounded-full bg-white/10 text-purple-200 text-xs font-bold">✕</button>
        </div>

        <div id="comments-modal-list" class="flex-1 overflow-y-auto py-3 space-y-2"></div>

        <form onsubmit="submitMomentComment(event)" class="flex items-center gap-2 pt-2 border-t border-purple-500/20">
          <input id="moment-comment-input" type="text" placeholder="اكتب تعليقك..." class="flex-1 bg-[#140426] border border-[#F5B82E]/40 rounded-full px-3.5 py-2 text-white text-xs outline-none" />
          <button type="submit" class="px-4 py-2 rounded-full gold-gradient text-[#1A0833] font-black text-xs">إرسال</button>
        </form>
      </div>
    </div>
  `;

  renderMomentsFeed();
}

function saveMomentsToStorage() {
  try {
    localStorage.setItem('hikawi_moments', JSON.stringify(momentsPosts));
  } catch (e) {}
}

function renderMomentsFeed() {
  const list = document.getElementById('moments-feed-list');
  if (!list) return;

  list.innerHTML = momentsPosts.map(post => `
    <article class="royal-card rounded-2xl p-3.5 space-y-2.5">
      <!-- رأس المنشور -->
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-full p-[1.5px] gold-gradient flex items-center justify-center text-xl bg-[#1A0733]">
            ${post.authorAvatar}
          </div>
          <div>
            <div class="flex items-center gap-1.5">
              <h4 class="text-xs font-black text-white">${post.authorName}</h4>
              <span class="bg-[#FFD700]/20 border border-[#FFD700]/50 text-[#FFD700] text-[9px] font-bold px-1.5 py-0.2 rounded-full">${post.badge}</span>
            </div>
            <p class="text-[10px] text-purple-300">${post.time}</p>
          </div>
        </div>
        <button onclick="sendGiftFromMoment('${post.authorName}')" class="bg-[#2A0D4E] border border-[#FFD700]/40 text-[#FFD700] text-[10px] font-bold px-2.5 py-1 rounded-full active:scale-95 transition">
          🎁 دعم
        </button>
      </div>

      <!-- نص المنشور -->
      ${post.text ? `<p class="text-xs text-purple-50 leading-relaxed whitespace-pre-line">${post.text}</p>` : ''}

      <!-- صورة المنشور إن وجدت -->
      ${post.image ? `
        <div class="rounded-xl overflow-hidden border border-purple-500/30 max-h-60 bg-black/40">
          <img src="${post.image}" class="w-full h-full object-cover object-top" />
        </div>
      ` : ''}

      <!-- أزرار التفاعل (إعجاب + تعليق) -->
      <div class="flex items-center justify-between pt-2 border-t border-purple-500/20 text-xs">
        <button onclick="toggleMomentLike(${post.id})" class="flex items-center gap-1.5 px-3 py-1 rounded-full ${post.likedByMe ? 'bg-pink-500/20 text-pink-400 border border-pink-500/40 font-black' : 'bg-[#16062C] text-purple-200'} active:scale-90 transition">
          <span>${post.likedByMe ? '❤️' : '🤍'}</span>
          <span>${post.likes}</span>
        </button>

        <button onclick="openCommentsModal(${post.id})" class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#16062C] text-purple-200 active:scale-90 transition">
          <span>💬</span>
          <span>${post.comments.length} تعليق</span>
        </button>
      </div>
    </article>
  `).join('');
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
    badge: 'ملكي 👑',
    time: 'الآن',
    text: text,
    image: selectedMomentImageBase64,
    likes: 1,
    likedByMe: true,
    comments: []
  };

  momentsPosts.unshift(newPost);
  saveMomentsToStorage();
  renderMomentsFeed();
  closeNewMomentModal();
}

function toggleMomentLike(postId) {
  const post = momentsPosts.find(p => p.id === postId);
  if (!post) return;
  post.likedByMe = !post.likedByMe;
  post.likes += post.likedByMe ? 1 : -1;
  saveMomentsToStorage();
  renderMomentsFeed();
}

function openCommentsModal(postId) {
  activeCommentPostId = postId;
  renderCommentsList();
  document.getElementById('moment-comments-modal').classList.remove('hidden');
}

function closeCommentsModal() {
  document.getElementById('moment-comments-modal').classList.add('hidden');
  activeCommentPostId = null;
}

function renderCommentsList() {
  const post = momentsPosts.find(p => p.id === activeCommentPostId);
  const list = document.getElementById('comments-modal-list');
  if (!post || !list) return;

  if (post.comments.length === 0) {
    list.innerHTML = `<p class="text-center text-xs text-purple-300 mt-8">لا توجد تعليقات بعد.. كن أول من يعلق!</p>`;
    return;
  }

  list.innerHTML = post.comments.map(c => `
    <div class="bg-[#1A0733] border border-purple-500/20 rounded-2xl px-3 py-2 text-xs">
      <span class="font-bold text-[#FFD700]">${c.user}: </span>
      <span class="text-white">${c.text}</span>
    </div>
  `).join('');
}

function submitMomentComment(e) {
  e.preventDefault();
  const input = document.getElementById('moment-comment-input');
  const text = input.value.trim();
  if (!text || !activeCommentPostId) return;

  const post = momentsPosts.find(p => p.id === activeCommentPostId);
  if (!post) return;

  const userName = (typeof currentUser !== 'undefined' && currentUser) ? currentUser.name : 'زائر';
  post.comments.push({ user: userName, text: text });
  input.value = '';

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

// تشغيل قسم اللحظات تلقائياً عند تحميل الصفحة
window.addEventListener('DOMContentLoaded', initMomentsModule);
