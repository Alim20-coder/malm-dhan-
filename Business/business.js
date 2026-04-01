document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('portfolio-grid');

    // 1. قاعدة بيانات المشاريع (تسهل عليك التعديل مستقبلاً)
    const config = {
        locations: ["حي حطين", "حي العليا", "حي العقيق", "حي النخيل", "حي الياسمين"],
        paints: ["جوتن فينوماستيك", "الجزيرة ورود", "روشن إيطالي", "خيال عصري", "تعتيق فاخر"],
        durations: ["3 أيام", "5 أيام", "أسبوع", "10 أيام"],
        whatsappNumber: "966544528365" // ضع رقم الواتساب هنا
    };

    // 2. توليد مصفوفة المشاريع (15 مشروع)
    const projects = Array.from({ length: 15 }, (_, i) => ({
        id: i + 1,
        image: `../Styles/Photos/${i + 1}.jpeg`,
        location: config.locations[i % config.locations.length],
        paint: config.paints[i % config.paints.length],
        time: config.durations[i % config.durations.length],
        rate: (4.6 + Math.random() * 0.4).toFixed(1)
    }));

    // 3. دالة بناء الـ HTML لكل كارد
    const createCardHTML = (p) => `
        <div class="col-sm-6 col-md-4 col-xl-3 animate-fade-in">
            <div class="card portfolio-card shadow-sm h-100">
                <div class="img-container position-relative overflow-hidden">
                    <div class="rating-badge position-absolute m-3">
                        <i class="fas fa-star text-warning"></i> ${p.rate}
                    </div>
                    <img src="${p.image}" 
                         class="card-img-top transition-transform" 
                         alt="مشروع دهانات ${p.location}"
                         loading="lazy">
                </div>
                <div class="card-body p-4">
                    <div class="d-flex justify-content-between align-items-center mb-3">
                        <small class="text-muted text-truncate">
                            <i class="fas fa-map-marker-alt text-danger me-1"></i> ${p.location}
                        </small>
                        <small class="text-muted">
                            <i class="fas fa-history text-primary me-1"></i> ${p.time}
                        </small>
                    </div>
                    <div class="paint-tag mb-4 d-flex align-items-center">
                        <i class="fas fa-brush me-2" style="color: var(--primary-brown);"></i>
                        <span class="fw-bold small">${p.paint}</span>
                    </div>
                    <div class="d-flex gap-2">
                        <a href="https://wa.me/${config.whatsappNumber}?text=استفسار عن مشروع ${p.location}" 
                           class="btn btn-contact flex-grow-1 d-flex align-items-center justify-content-center">
                            <i class="fab fa-whatsapp me-2"></i> استفسار سريع
                        </a>
                        <button class="btn btn-outline-secondary btn-view" title="عرض الصورة">
                            <i class="fas fa-eye"></i>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // 4. حقن البيانات في الصفحة
    grid.innerHTML = projects.map(project => createCardHTML(project)).join('');

    // 5. إضافة تأثير ظهور تدريجي (Optional)
    const cards = document.querySelectorAll('.animate-fade-in');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'all 0.5s ease forwards';
        card.style.transitionDelay = `${index * 0.05}s`;
        
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100);
    });
});