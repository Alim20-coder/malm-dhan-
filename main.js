const slider = document.getElementById('hero-slider');
const beforeImage = document.getElementById('before-image');
const handle = document.getElementById('slider-handle');

const updateSlider = (value) => {
    beforeImage.style.width = `${value}%`;
    handle.style.left = `${value}%`;
};

slider.addEventListener('input', (e) => updateSlider(e.target.value));

// منع مشاكل التمرير في الموبايل
slider.addEventListener('touchstart', () => document.body.style.overflow = 'hidden');
slider.addEventListener('touchend', () => document.body.style.overflow = 'auto');

window.addEventListener('DOMContentLoaded', () => {
    // حركة تعريفية بسيطة
    setTimeout(() => {
        let step = 50, direction = 1;
        const autoMove = setInterval(() => {
            step += direction;
            slider.value = step;
            updateSlider(step);
            if (step >= 55) direction = -1;
            if (step <= 45) {
                clearInterval(autoMove);
                updateSlider(50);
            }
        }, 30);
    }, 1000);
});

//  a3mlna logic 
document.addEventListener('DOMContentLoaded', () => {
    const track = document.getElementById('testimonial-track');
    const dotsContainer = document.getElementById('testimonial-dots');

    const reviews = [
        {
            name: "أبو فهد القحطاني",
            text: "شغل يبيض الوجه، دقة في المواعيد ونظافة في العمل. دهانات الجدران في فيلتي بحي حطين طلعت خيال.",
            location: "حي حطين",
            stars: 5
        },
        {
            name: "م. خالد العتيبي",
            text: "تعاملت معهم في تشطيب مكتبنا بالعليا، صراحة احترافية عالية جداً واختيار موفق للألوان الهادئة.",
            location: "حي العليا",
            stars: 5
        },
        {
            name: "سارة الشمري",
            text: "أفضل معلم دهانات في الرياض، حوّل غرف النوم للوحة فنية والأسعار كانت جداً معقولة مقارنة بالجودة.",
            location: "حي العقيق",
            stars: 4
        }
    ];

    // 1. إنشاء الكروت والنقاط
    reviews.forEach((rev, index) => {
        // الكرت
        const card = document.createElement('div');
        card.className = 'testimonial-card';
        card.innerHTML = `
            <div class="testimonial-content shadow-sm text-center">
                <div class="mb-3 text-warning">
                    ${'<i class="fas fa-star"></i>'.repeat(rev.stars)}
                </div>
                <p class="fs-5 mb-4 text-dark" style="font-style: italic;">"${rev.text}"</p>
                <h5 class="fw-bold mb-1" style="color: #8B4513;">${rev.name}</h5>
                <small class="text-muted">${rev.location}</small>
            </div>
        `;
        track.appendChild(card);

        // النقطة
        const dot = document.createElement('div');
        dot.className = `dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    // 2. منطق التحريك
    let currentIndex = 0;

    function goToSlide(index) {
        currentIndex = index;
        track.style.transform = `translateX(${index * 100}%)`; // RTL يستخدم الموجب
        
        // تحديث النقاط
        document.querySelectorAll('.dot').forEach((d, i) => {
            d.classList.toggle('active', i === index);
        });
    }

    // 3. أوتو بلاي (كل 5 ثواني)
    setInterval(() => {
        currentIndex = (currentIndex + 1) % reviews.length;
        goToSlide(currentIndex);
    }, 5000);
});