const data = {
    'icpc': {
        title: "المسابقة البرمجية الجامعية ICPC",
        desc: "تحدي الخوارزميات الأكبر لطلاب الهندسة في SVU. يهدف لاختيار الفرق التي ستمثل الجامعة في البطولة الوطنية البرمجية.",
        img: "images/svu2.jpeg",
        loc: "مختبرات دمشق واللاذقية",
        cat: "تقني / برمجة",
        time: "09:00 صباحاً",
        map: "images/map_svu.jpeg"
    },
    'grad': {
        title: "حفل تخرج الدفعة 20",
        desc: "الاحتفال السنوي الرسمي لتكريم خريجي الجامعة الافتراضية السورية بجميع اختصاصاتها في دار الأوبرا.",
        img: "images/svu.jpeg",
        loc: "دار الأوبرا - دمشق",
        cat: "رسمي / مناسبات",
        time: "11:00 صباحاً",
        map: "images/map2_svu.jpeg"
    },
    'cyber': {
        title: "ندوة الأمن السيبراني",
        desc: "ندوة علمية متخصصة تناقش أحدث تقنيات حماية البيانات والأنظمة السحابية المطبقة عالمياً.",
        img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200",
        loc: "أونلاين عبر Zoom",
        cat: "ندوة علمية",
        time: "06:00 مساءً",
        map: "images/map_svu.jpeg"
    },
    'orientation': {
        title: "يوم التوجيه الأكاديمي للطلاب الجدد",
        desc: "لقاء تعريفي شامل للطلاب المستجدين حول كيفية التعامل مع نظام الـ LMS وآليات الدراسة الافتراضية.",
        img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=1200",
        loc: "منصة المزامنة (BBB)",
        cat: "إرشادي / طلابي",
        time: "10:00 صباحاً",
        map: "images/map_svu.jpeg"
    },
    'expo': {
        title: "معرض مشاريع التخرج المتميزة",
        desc: "معرض سنوي يستعرض ابتكارات الطلاب البرمجية والتطبيقية بحضور ممثلي الشركات السورية الرائدة.",
        img: "https://images.unsplash.com/photo-1558403194-611308249627?w=1200",
        loc: "دمشق - فندق الشام",
        cat: "معرض تقني",
        time: "03:00 مساءً",
        map: "images/map_svu.jpeg"
    }
};

window.onload = function() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    if (id && data[id]) {
        document.getElementById('evTitle').innerText = data[id].title;
        document.getElementById('evDesc').innerText = data[id].desc;
        document.getElementById('evImg').src = data[id].img;
        document.getElementById('evLoc').innerText = data[id].loc;
        document.getElementById('evCat').innerText = data[id].cat;
        document.getElementById('evTime').innerText = data[id].time;
        document.getElementById('evMap').src = data[id].map;
    }
};

function addToCalendar() { alert("تمت الإضافة للتقويم!"); }

function shareEvent() { alert("تم نسخ رابط الفعالية!"); }


document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const alertPlaceholder = document.getElementById('alertPlaceholder');
    const name = document.getElementById('userName').value;
    const email = document.getElementById('userEmail').value;

    // التحقق البسيط (شرط 2)
    if (name.length < 3 || !email.includes('@')) {
        showAlert('يرجى التأكد من كتابة الاسم والبريد بشكل صحيح!', 'danger');
    } else {
        showAlert('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'success');
        this.reset();
    }
});

function showAlert(message, type) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `<div class="alert alert-${type} alert-dismissible fade show" role="alert">
        ${message} <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
    document.getElementById('alertPlaceholder').append(wrapper);
};