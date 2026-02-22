document.addEventListener('DOMContentLoaded', () => {
    const hero = document.getElementById('hero');
    const videoWrapper = document.getElementById('videoWrapper');
    const heroText = document.getElementById('heroText');
    const header = document.getElementById('header');

    // تأثير تمدد الفيديو عند حركة الماوس
    hero.addEventListener('mousemove', () => {
        videoWrapper.classList.add('expanded');
        heroText.classList.add('fade-out');
    });

    hero.addEventListener('mouseleave', () => {
        videoWrapper.classList.remove('expanded');
        heroText.classList.remove('fade-out');
    });

    // تغيير شكل الهيدر عند السكرول
    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(5, 20, 43, 0.95)';
            header.style.padding = '20px 80px';
        } else {
            header.style.background = 'transparent';
            header.style.padding = '40px 80px';
        }
    });
});
