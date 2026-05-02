// برومبتات الشيخ - سكريبت الأدمن

// بيانات الأدمن الافتراضية
const ADMIN_EMAIL = 'admin';
const ADMIN_PASSWORD = 'admin';

// تخزين البرومبتات
let prompts = {
    births: [
        { id: 1, name: 'مولد الأمير علي', text: 'تصميم إعلان مولدPrince Imam Ali بأسلوب إسلامي فاخر، ألوان ذهبية وخضراء، الخط عربي واضح، زخاتات إسلامية، خلفية ذهبية متدرجة' },
        { id: 2, name: 'مولد السيدة فاطمة', text: 'تصميم إعلان مولدLady Fatimah بأسلوب إسلامي أنيق، ألوان وردية وذهبية، الخط عربي واضح، زخات إسلامية دقيقة، خلفية وردية متدرجة' },
        { id: 3, name: 'مولد أمير المؤمنين', text: 'تصميم إعلان مولدأمير المؤمنين Imam Ali بأسلوب إسلامي ملكي، ألوان خضراء وذهبية، الخط عربي فاخر، زخات إسلامية, خلفية خضراء متدرجة' },
        { id: 4, name: 'احتفال ديني', text: 'تصميم إعلان احتفال ديني بأسلوب إسلامي مبهج،ألوان أخضر وذهبي، الخط عربي جميل، زخاتات احتفالية، خلفية متدرجة' },
        { id: 5, name: 'مولد النبي', text: 'تصميم إعلان مولد النبي محمد بأسلوب إسلامي ضيائي، ألوان ذهبية وخضراء داكنة، الخط عربي النسخ، زخات نورانية، خلفية ذهبية متدرجة' },
        { id: 6, name: 'ليلة المعراج', text: 'تصميم إعلان ليلة المعراج بأسلوب إسلامي روحي، ألوان زرقاء وذهبية، الخط عربي جميل، زخاتالنور، خلفية متدرجة' }
    ],
    deaths: [
        { id: 1, name: 'استشهاد الإمام الحسين', text: 'تصميم إعلان استشهاد Imam Hussein بأسلوب حزين إسلامي، ألوان سوداء وحمراء، الخط العربي الفارسي،زخات كربلاء, خلفية سوداء متدرجة' },
        { id: 2, name: 'معركة كربلاء', text: 'تصميم إعلان ذكرى معركة كربلاء بأسلوب إسلامي حزين، ألوان سوداء وحمراء داكنة، الخط العربي,زخات إسلامية, خلفية سوداء' },
        { id: 3, name: 'مجلس حسيني', text: 'تصميم إعلان مجلس حسيني بأسلوب إسلامي التقليدي، ألوان سوداء وذهبية، الخط العربي الواضح،زخات إسلامية, خلفية سوداء متدرجة' },
        { id: 4, name: 'رحيل عالم ديني', text: 'تصميم إعلان رحيل عالم ديني بأسلوب إسلاميوقور، ألوان سوداء,dark green, الخط العربي,زخات إسلامية, خلفية سوداء' },
        { id: 5, name: 'الذكرى السنوية', text: 'تصميم إعلان ذكرى سنوية لأحد العلماء بأسلوب إسلاميوقور، ألوان سوداء وبيضاء، الخط العربي,kufi زخات, خلفية رمادية داكنة' },
        { id: 6, name: 'الشهادة', text: 'تصميم إعلان شهادة martyr بأسلوب إسلامي بطولي، ألوان حمراء وسوداء، الخط العربيالعريض،زخات إسلامية, خلفية متدرجة' }
    ]
};

let currentFilter = 'all';

// تحميل البيانات من localStorage
function loadPrompts() {
    const stored = localStorage.getItem('sheikhPrompts');
    if (stored) {
        prompts = JSON.parse(stored);
    }
}

// حفظ البيانات في localStorage
function savePrompts() {
    localStorage.setItem('sheikhPrompts', JSON.stringify(prompts));
}

// تسجيل دخول الأدمن
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
                sessionStorage.setItem('adminLoggedIn', 'true');
                window.location.href = 'dashboard.html';
            } else {
                document.getElementById('errorMsg').style.display = 'block';
            }
        });
    }
    
    // التحقق من تسجيل دخول الأدمن
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (window.location.pathname.includes('dashboard.html') && !isLoggedIn) {
        window.location.href = 'admin-login.html';
    }
    
    // تحميل البرومبتات في لوحة التحكم
    if (document.getElementById('promptsContainer')) {
        loadPrompts();
        renderPrompts();
    }
});

// نموذج إضافة/تعديل البرومبت
if (document.getElementById('promptForm')) {
    document.getElementById('promptForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('promptName').value;
        const category = document.getElementById('promptCategory').value;
        const text = document.getElementById('promptText').value;
        const editId = document.getElementById('editId').value;
        
        if (editId) {
            // تعديل برومبت موجود
            const promptIndex = prompts[category].findIndex(p => p.id === parseInt(editId));
            if (promptIndex > -1) {
                prompts[category][promptIndex].name = name;
                prompts[category][promptIndex].text = text;
            }
        } else {
            // إضافة برومبت جديد
            const newId = prompts[category].length > 0 
                ? Math.max(...prompts[category].map(p => p.id)) + 1 
                : 1;
            prompts[category].push({ id: newId, name, text });
        }
        
        savePrompts();
        renderPrompts();
        resetForm();
    });
}

// عرض البرومبتات
function renderPrompts() {
    const container = document.getElementById('promptsContainer');
    let allPrompts = [];
    
    if (currentFilter === 'all') {
        allPrompts = [...prompts.births, ...prompts.deaths];
    } else {
        allPrompts = prompts[currentFilter];
    }
    
    if (allPrompts.length === 0) {
        container.innerHTML = '<div class="no-data">لا توجد برومبتات</div>';
        return;
    }
    
    container.innerHTML = allPrompts.map(p => {
        const category = prompts.births.some(b => b.id === p.id) ? 'births' : 'deaths';
        return `
            <div class="prompt-item ${category}">
                <div class="prompt-info">
                    <h3>${p.name}</h3>
                    <p>${p.text.substring(0, 80)}${p.text.length > 80 ? '...' : ''}</p>
                    <span class="category ${category}">${category === 'births' ? 'مواليد' : 'وفيات'}</span>
                </div>
                <div class="prompt-actions">
                    <button class="edit-btn" onclick="editPrompt(${p.id}, '${category}')">
                        <i class="fas fa-edit"></i> تعديل
                    </button>
                    <button class="delete-btn" onclick="deletePrompt(${p.id}, '${category}')">
                        <i class="fas fa-trash"></i> حذف
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// تصفية البرومبتات
function filterPrompts(filter) {
    currentFilter = filter;
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    renderPrompts();
}

// تعديل برومبت
function editPrompt(id, category) {
    const prompt = prompts[category].find(p => p.id === id);
    if (prompt) {
        document.getElementById('editId').value = id;
        document.getElementById('promptName').value = prompt.name;
        document.getElementById('promptCategory').value = category;
        document.getElementById('promptText').value = prompt.text;
    }
}

// حذف برومبت
function deletePrompt(id, category) {
    if (confirm('هل أنت متأكد من حذف هذا البرومبت؟')) {
        prompts[category] = prompts[category].filter(p => p.id !== id);
        savePrompts();
        renderPrompts();
    }
}

// إعادة تعيين النموذج
function resetForm() {
    document.getElementById('editId').value = '';
    document.getElementById('promptName').value = '';
    document.getElementById('promptText').value = '';
}

// خروج
function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    window.location.href = 'admin-login.html';
}
