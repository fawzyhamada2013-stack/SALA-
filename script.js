// ==========================================
// 1. الأذكار الشرعية الواقعية الكاملة والحقيقية
// ==========================================

const morningAzkar = [
    { text: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأελُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ.", count: "الترديد: مرة واحدة" },
    { text: "اللَّهُمَّ أَنْتَ رَبِّي لاَ إِلَهَ إِلاَّ أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لاَ يَغْفِرُ الذُّنُوبَ إِلاَّ أنتَ.", count: "الترديد: مرة واحدة (سيد الاستغفار)" },
    { text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: "الترديد: 3 مرات" },
    { text: "حَسْبِيَ اللَّهُ لاَ إِلَهَ إِلاَّ هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ.", count: "الترديد: 7 مرات" }
];

const eveningAzkar = [
    { text: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ لاَ إِلَهَ إِلاَّ اللَّهُ وَحْدَهُ لاَ شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا.", count: "الترديد: مرة واحدة" },
    { text: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ.", count: "الترديد: 3 مرات" },
    { text: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ.", count: "الترديد: مرة واحدة" },
    { text: "بِسْمِ اللَّهِ الَّذِي لاَ يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الأَرْضِ وَلاَ فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ.", count: "الترديد: 3 مرات" }
];

// ==========================================
// 2. إدارة خطوات وتجربة المستخدم والانتقال
// ==========================================

const stepWelcome = document.getElementById("step-welcome");
const stepMain = document.getElementById("step-main");
const btnCompleteAdvice = document.getElementById("btn-complete-advice");

btnCompleteAdvice.addEventListener("click", () => {
    // إخفاء شاشة الترحيب وإظهار الشاشة الرئيسية للتطبيق فوراً
    stepWelcome.classList.add("hidden");
    stepMain.classList.remove("hidden");
    // بناء أذكار الصباح تلقائياً بمجرد دخول الواجهة الرئيسية
    renderAzkar("morning");
});

// ==========================================
// 3. مذكر التوقيت التكراري ونطق التنبيه
// ==========================================

const timeInput = document.getElementById("time-input");
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const timerStatus = document.getElementById("timer-status");
const timerDisplay = document.getElementById("timer-display");
const reminderSound = document.getElementById("reminder-sound");

let timerInterval = null;
let secondsRemaining = 0;
let chosenMinutes = 0;

startBtn.addEventListener("click", () => {
    chosenMinutes = parseInt(timeInput.value);
    secondsRemaining = chosenMinutes * 60; // تحويل الدقائق لثوانٍ رياضياً

    updateTimerDisplay();
    startBtn.disabled = true; startBtn.classList.add("disabled");
    stopBtn.disabled = false; stopBtn.classList.remove("disabled");
    timerStatus.classList.remove("hidden");
    timeInput.disabled = true;

    // تشغيل محرك حساب العداد ثانية بثانية
    timerInterval = setInterval(() => {
        secondsRemaining--;
        updateTimerDisplay();

        if (secondsRemaining <= 0) {
            triggerReminder(); // إطلاق التذكير الصوتي
            secondsRemaining = chosenMinutes * 60; // إعادة تعيين العداد تلقائياً للتكرار الدوري
        }
    }, 1000);
});

stopBtn.addEventListener("click", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    startBtn.disabled = false; startBtn.classList.remove("disabled");
    stopBtn.disabled = true; stopBtn.classList.add("disabled");
    timerStatus.classList.add("hidden");
    timeInput.disabled = false;
});

function updateTimerDisplay() {
    const hrs = Math.floor(secondsRemaining / 3600);
    const mins = Math.floor((secondsRemaining % 3600) / 60);
    const secs = secondsRemaining % 60;
    timerDisplay.innerText = `${String(hrs).padStart(2,'0')}:${String(mins).padStart(2,'0')}:${String(secs).padStart(2,'0')}`;
}

// دالة إصلاح وتحسين الصوت ليعمل عبر النطق التلقائي أو ملف صوتي
function triggerReminder() {
    // 1. تشغيل ملف صوتي إذا قام المستخدم بوضعه داخل الـ HTML
    if (reminderSound.getAttribute('src') !== "") {
        reminderSound.currentTime = 0;
        reminderSound.play().catch(e => console.log(e));
    }
    
    // 2. استخدام محرك النطق الداخلي كحل أساسي يعمل في المتصفحات والتطبيقات
    const speech = new SpeechSynthesisUtterance("صلي على محمد");
    speech.lang = "ar-SA";
    window.speechSynthesis.speak(speech);
}

// ==========================================
// 4. تشغيل عداد السبحة الرقمية التفاعلية
// ==========================================

const counterDisplay = document.getElementById("counter-display");
const btnCount = document.getElementById("btn-count");
const btnReset = document.getElementById("btn-reset");
let count = 0;

btnCount.addEventListener("click", () => {
    count++;
    counterDisplay.innerText = count; // التحديث المباشر للـ DOM بدون أخطاء
});

btnReset.addEventListener("click", () => {
    count = 0;
    counterDisplay.innerText = count;
});

// ==========================================
// 5. محرك التبديل الحقيقي والواقعي للأذكار
// ==========================================

const azkarTitle = document.getElementById("azkar-title");
const azkarContent = document.getElementById("azkar-content");
const btnToggleAzkar = document.getElementById("btn-toggle-azkar");
let currentView = "morning";

function renderAzkar(type) {
    azkarContent.innerHTML = ""; // مسح الأذكار السابقة لمنع التكرار العشوائي
    const data = type === "morning" ? morningAzkar : eveningAzkar;
    
    data.forEach(item => {
        const div = document.createElement("div");
        div.className = "zkr-item";
        div.innerHTML = `
            <p class="zkr-text">${item.text}</p>
            <span class="zkr-count">${item.count}</span>
        `;
        azkarContent.appendChild(div);
    });
}

btnToggleAzkar.addEventListener("click", () => {
    if (currentView === "morning") {
        currentView = "evening";
        azkarTitle.innerHTML = `<i class="fa-solid fa-moon"></i> أذكار المساء الحقيقية`;
        btnToggleAzkar.innerText = "اضغط لتظهر أذكار الصباح";
        renderAzkar("evening"); // جلب وعرض أذكار المساء الحقيقية
    } else {
        currentView = "morning";
        azkarTitle.innerHTML = `<i class="fa-solid fa-book-open"></i> أذكار الصباح الحقيقية`;
        btnToggleAzkar.innerText = "اضغط لتظهر أذكار المساء";
        renderAzkar("morning"); // جلب وعرض أذكار الصباح الحقيقية
    }
});