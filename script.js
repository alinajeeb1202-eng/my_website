/**
 * برومبتات الشيخ - تصميم إعلانات المأتم
 * Interactive JavaScript
 */

// البيانات الافتراضية
const defaultPrompts = {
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

// تحميل البرومبتات من localStorage أو استخدام الافتراضي
function loadPrompts() {
    const stored = localStorage.getItem('sheikhPrompts');
    if (stored) {
        return JSON.parse(stored);
    }
    // حفظ الافتراضي عند第一次
    localStorage.setItem('sheikhPrompts', JSON.stringify(defaultPrompts));
    return defaultPrompts;
}

// عرض البرومبتات في الصفحة
function renderPromptsToPage() {
    const prompts = loadPrompts();
    
    // عرض المواليد
    const birthsGrid = document.querySelector('#births .cards-grid');
    if (birthsGrid) {
        birthsGrid.innerHTML = prompts.births.map(p => `
            <div class="card">
                <h3 class="card-title">${p.name}</h3>
                <button class="copy-btn" data-prompt="${p.text}">
                    <i class="fas fa-copy"></i>
                    <span>نسخ البرومبت</span>
                </button>
            </div>
        `).join('');
    }
    
    // عرض الوفيات
    const deathsGrid = document.querySelector('#deaths .cards-grid');
    if (deathsGrid) {
        deathsGrid.innerHTML = prompts.deaths.map(p => `
            <div class="card">
                <h3 class="card-title">${p.name}</h3>
                <button class="copy-btn" data-prompt="${p.text}">
                    <i class="fas fa-copy"></i>
                    <span>نسخ البرومبت</span>
                </button>
            </div>
        `).join('');
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // تحميل البرومبتات من localStorage
    renderPromptsToPage();
    
    // DOM Elements
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    const copyBtns = document.querySelectorAll('.copy-btn');
    const toast = document.getElementById('toast');
    const whatsappBtn = document.querySelector('.whatsapp-btn');

    // Tab Switching
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Hide all tab contents
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Show selected tab content
            document.getElementById(tabId).classList.add('active');
        });
    });

    // Copy to Clipboard Function
    copyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const prompt = this.getAttribute('data-prompt');
            const originalText = this.innerHTML;
            
            // Copy to clipboard
            copyToClipboard(prompt)
                .then(() => {
                    // Show success feedback
                    showToast();
                    
                    // Change button text temporarily
                    this.innerHTML = '<i class="fas fa-check"></i><span>تم النسخ!</span>';
                    this.style.background = '#25D366';
                    
                    // Reset button after 2 seconds
                    setTimeout(() => {
                        this.innerHTML = originalText;
                        this.style.background = '';
                    }, 2000);
                })
                .catch(err => {
                    console.error('Failed to copy: ', err);
                    // Fallback: select text in textarea
                    showToast();
                });
        });
    });

    // Copy to Clipboard Helper Function
    function copyToClipboard(text) {
        // Try modern Clipboard API first
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text);
        }
        
        // Fallback for older browsers
        return new Promise((resolve, reject) => {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.left = '-9999px';
            document.body.appendChild(textarea);
            textarea.select();
            
            try {
                document.execCommand('copy');
                document.body.removeChild(textarea);
                resolve();
            } catch (err) {
                document.body.removeChild(textarea);
                reject(err);
            }
        });
    }

    // Show Toast Notification
    function showToast() {
        toast.classList.add('show');
        
        // Hide after 2 seconds
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }

    // WhatsApp Button Analytics (optional tracking)
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', function() {
            console.log('WhatsApp button clicked');
        });
    }

    // Smooth Scroll for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Card Animation on Scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });

    // Add keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
            const activeElement = document.activeElement;
            if (activeElement.classList.contains('tab-btn')) {
                activeElement.click();
            } else if (activeElement.classList.contains('copy-btn')) {
                activeElement.click();
            }
        }
    });

    // Console welcome message
    console.log('%cبرومبتات الشيخ', 'font-size: 24px; font-weight: bold; color: #1a5f2a;');
    console.log('%cصمم إعلانك بذكاء الاصطناعي', 'font-size: 14px; color: #333;');
});
