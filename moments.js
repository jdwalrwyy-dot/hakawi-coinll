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
    * { font-family: 'Cairo', sans-serif; -webkit-tap-highlight-color: transparent; box-sizing: border-box; }
    html, body { height: 100%; min-height: 100dvh; background-color: #0D041A; color: #FFFFFF; margin: 0; padding: 0; overflow-x: hidden; user-select: none; }
    .royal-bg { background: linear-gradient(180deg, #16072B 0%, #0D041A 100%); }
    .royal-card { background: linear-gradient(145deg, rgba(42, 13, 78, 0.85), rgba(20, 6, 40, 0.95)); border: 1px solid rgba(245, 184, 46, 0.25); box-shadow: 0 4px 20px rgba(0, 0, 0, 0.45); }
    .gold-gradient { background: linear-gradient(135deg, #FFD700 0%, #F5B82E 50%, #D99B16 100%); }
    .gold-text { background: linear-gradient(180deg, #FFF5B8 0%, #FFD700 50%, #D99614 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; }
    .neon-purple-glow { box-shadow: 0 0 16px rgba(176, 38, 255, 0.5); }
    .gold-glow { box-shadow: 0 0 18px rgba(255, 215, 0, 0.4); }
    @keyframes pulseRing { 0% { transform: scale(0.95); opacity: 0.85; } 70% { transform: scale(1.2); opacity: 0; } 100% { transform: scale(1.2); opacity: 0; } }
    .mic-speaking::after { content: ''; position: absolute; inset: -4px; border-radius: 9999px; border: 2px solid #FFD700; animation: pulseRing 1.5s infinite; }
    @keyframes royalBannerFade { 0% { transform: translateY(20px) scale(0.9); opacity: 0; } 15% { transform: translateY(0) scale(1); opacity: 1; } 85% { transform: translateY(0) scale(1); opacity: 1; } 100% { transform: translateY(-15px) scale(0.95); opacity: 0; } }
    .gift-banner-anim { animation: royalBannerFade 3.2s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    @keyframes targetHitPulse { 0% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0.95); } 50% { transform: scale(1.25); box-shadow: 0 0 25px 10px rgba(255, 215, 0, 0.8); } 100% { transform: scale(1); box-shadow: 0 0 0 0 rgba(255, 215, 0, 0); } }
    .mic-gift-hit { animation: targetHitPulse 1s ease-out 2; border-color: #FFD700 !important; }
    ::-webkit-scrollbar { display: none; }
  </style>
</head>
<body class="royal-bg flex justify-center">

  <div id="app" class="w-full max-w-md h-[100dvh] relative flex flex-col bg-[#0D041A] shadow-2xl overflow-hidden">

    <!-- 1. شاشة تسجيل الدخول -->
    <div id="login-screen" class="relative w-full h-[100dvh] overflow-hidden">
      <img src="welcome_bg.png.png" alt="حكاوي كوين" class="absolute inset-0 w-full h-full object-cover object-top z-0" />
      <div class="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[#0D041A] via-[#130526]/85 to-transparent z-10 pointer-events-none"></div>
      <div class="absolute inset-x-0 bottom-0 z-20 w-full px-5 pb-3 flex flex-col gap-2">
        <button type="button" onclick="startLogin('Google')" class="w-full py-2.5 px-4 rounded-xl bg-white text-gray-900 font-bold text-sm flex items-center justify-center gap-2.5 shadow-lg active:scale-95 transition">
          <svg class="w
