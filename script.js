document.addEventListener('DOMContentLoaded', () => {
    const trackCards = document.querySelectorAll('.track-card');
    const projectItems = document.querySelectorAll('.project-item');

    trackCards.forEach(card => {
        card.addEventListener('click', () => {
            // 1. شيل الـ Active من كل المربعات وحطها على اللي اداس عليه
            trackCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');

            // 2. خد قيمة الفلتر (cv, nlp, ml...)
            const filter = card.getAttribute('data-filter');

            // 3. لفة على كل المشاريع
            projectItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.style.display = 'block';
                    // أنيميشن خفيف للدخول
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transition = '0.5s';
                    }, 10);
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});