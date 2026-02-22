document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. تأثير الترويسة عند النزول (Header Scroll Effect) ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- 2. تفاعل الفيديو والقسم الرئيسي (Hero Video Interaction) ---
    const heroSection = document.getElementById('hero');
    const videoWrapper = document.getElementById('videoWrapper');
    const heroText = document.getElementById('heroText');

    // تمدد الفيديو عند حركة الماوس داخل قسم الـ Hero
    heroSection.addEventListener('mousemove', () => {
        videoWrapper.classList.add('expanded');
        heroText.classList.add('fade-out');
    });

    // اختياري: عودة الفيديو لحجمه الطبيعي عند الخروج من القسم
    heroSection.addEventListener('mouseleave', () => {
        videoWrapper.classList.remove('expanded');
        heroText.classList.remove('fade-out');
    });
});
