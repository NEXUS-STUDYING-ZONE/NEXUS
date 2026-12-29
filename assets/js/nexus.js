;
        if (window.pdfjsLib) {
            try {
                pdfjsLib.GlobalWorkerOptions.workerSrc = "assets/js/pdf-worker.js"
            } catch (e) {}
        }

;
(() => {
            let curView = 'home';
            const $ = s => document.querySelector(s),
                $$ = s => [...document.querySelectorAll(s)],
                KEY = 'nexa.site.v1';
            const AR = {
                'Body': 'النص',
                'Title': 'العنوان',
                'Pinned': 'المثبّتة',
                'All notes': 'كل الملاحظات',
                'New note': 'ملاحظة جديدة',
                'note': 'ملاحظة',
                'notes': 'ملاحظات',
                'Capture Every Idea': 'دوّن كل فكرة',
                'Plan your week and never miss a task.': 'خطّط لأسبوعك ولا تفوّت أي مهمة.',
                'No notes yet. Tap + to write your first note.': 'لا توجد ملاحظات بعد. اضغط + لكتابة أول ملاحظة.',
                'Untitled': 'بدون عنوان',
                'No additional text': 'لا يوجد نص إضافي',
                'Save': 'حفظ',
                'Pin': 'تثبيت',
                'Unpin': 'إلغاء التثبيت',
                'Bold': 'غامق',
                'Italic': 'مائل',
                'Underline': 'تسطير',
                'Smaller': 'أصغر',
                'Larger': 'أكبر',
                'Add plan': 'إضافة موعد',
                'Edit plan': 'تعديل الموعد',
                'Day': 'اليوم',
                'Time': 'الوقت',
                'Colour': 'اللون',
                'No plans': 'لا توجد مواعيد',
                'Plan saved': 'تم حفظ الموعد',
                'Invalid time': 'وقت غير صالح',
                'Link a task': 'اربط بمهمة',
                'Link a note': 'اربط بملاحظة',
                'Pick from My Notes': 'اختر من ملاحظاتي',
                'Open note': 'فتح الملاحظة',
                'No time': 'بدون وقت',
                'Clear time': 'مسح الوقت',
                'Save plan': 'حفظ الموعد',
                'Saved': 'تم الحفظ',
                'Notes & Timetable': 'الملاحظات والجدول',
                'Notes': 'الملاحظات',
                'Timetable': 'الجدول',
                'Capture ideas and plan your week.': 'دوّن أفكارك وخطّط لأسبوعك.',
                'Font': 'الخط',
                'Size': 'الحجم',
                'Style': 'النمط',
                'Align': 'المحاذاة',
                'Text colour': 'لون النص',
                'Paper colour': 'لون الورقة',
                'Note title': 'عنوان الملاحظة',
                'Write your note here…': 'اكتب ملاحظتك هنا…',
                'Save note': 'حفظ الملاحظة',
                'Update note': 'تحديث الملاحظة',
                'Note saved': 'تم حفظ الملاحظة',
                'Download note': 'تحميل الملاحظة',
                'Short break can’t be longer than 10 minutes': 'الاستراحة القصيرة لا تزيد عن 10 دقائق',
                'Long break must be at least 11 minutes': 'الاستراحة الطويلة لا تقل عن 11 دقيقة',
                'Time is locked during a session — reset or skip to change it': 'الوقت مقفل أثناء الجلسة — أعد الضبط أو تخطَّ لتغييره',
                'Something went wrong': 'حدث خطأ ما',
                'Note downloaded': 'تم تحميل الملاحظة',
                'Unlink task': 'إلغاء ربط المهمة',
                'Task': 'مهمة',
                'Note deleted': 'تم حذف الملاحظة',
                'Delete this note?': 'حذف هذه الملاحظة؟',
                'Write something first': 'اكتب شيئًا أولًا',
                'No notes yet. Write your first note above.': 'لا توجد ملاحظات بعد. اكتب أول ملاحظة من الأعلى.',
                'Edit': 'تعديل',
                'Task or event…': 'مهمة أو موعد…',
                'Pick from My Tasks': 'اختر من مهامي',
                'Repeat every week': 'تكرار كل أسبوع',
                'Add to timetable': 'إضافة للجدول',
                'This week': 'هذا الأسبوع',
                'All day': 'طوال اليوم',
                'Enable notifications': 'تفعيل الإشعارات',
                'Notifications': 'الإشعارات',
                'Clear all': 'مسح الكل',
                'No notifications yet': 'لا توجد إشعارات بعد',
                'Added to timetable': 'تمت الإضافة للجدول',
                'Removed': 'تم الحذف',
                'Remove this repeating task?': 'حذف هذه المهمة المتكررة؟',
                'Easy': 'سهلة',
                'Hard': 'صعبة',
                'Sorted from easiest to hardest': 'مرتبة من الأسهل إلى الأصعب',
                'Your Books & PDFs': 'كتبك وملفات PDF',
                'Small Steps, Big Wins': 'خطوات صغيرة، إنجازات كبيرة',
                'Plan Your Week': 'خطّط لأسبوعك',
                'Home': 'الرئيسية',
                'My Tasks': 'مهامي',
                'Library': 'المكتبة',
                'Achievements': 'الإنجازات',
                'Settings': 'الإعدادات',
                'Profile': 'الملف الشخصي',
                'How you appear in NEXUS': 'طريقة ظهورك في NEXUS',
                'Preferences': 'التفضيلات',
                'Language and appearance': 'اللغة والمظهر',
                'Effects and volume': 'المؤثرات ومستوى الصوت',
                'Start over with default settings': 'ابدأ من جديد بالإعدادات الافتراضية',
                'Pending tasks': 'مهام قيد الإنجاز',
                'Plans today': 'مواعيد اليوم',
                'Library files': 'ملفات المكتبة',
                'Light Mode': 'الوضع الفاتح',
                'Dream': 'احلم',
                'Plan': 'خطّط',
                'Achieve': 'حقّق',
                'Your smart companion for a brighter future': 'رفيقك الذكي نحو مستقبل أكثر إشراقًا',
                'Explore More': 'استكشف المزيد',
                'Your Progress': 'تقدّمك',
                'Study Today': 'مذاكرة اليوم',
                'Day Streak': 'أيام متتالية',
                'Today’s Tasks': 'مهام اليوم',
                'See All': 'عرض الكل',
                'Great Job!': 'أحسنت!',
                'Task completed successfully': 'تم إنجاز المهمة بنجاح',
                'Keep Going': 'واصل',
                'Upcoming': 'القادم',
                'Track Your Progress': 'تابع تقدّمك',
                'Add': 'إضافة',
                'All': 'الكل',
                'Active': 'نشطة',
                'Done': 'منجزة',
                'Add a new task…': 'أضف مهمة جديدة…',
                'Search anything...  (Ctrl + K)': 'ابحث عن أي شيء...  (Ctrl + K)',
                'Name': 'الاسم',
                'Language': 'اللغة',
                'Sound effects': 'المؤثرات الصوتية',
                'Volume': 'مستوى الصوت',
                'Reset demo data': 'إعادة ضبط البيانات التجريبية',
                'Reset': 'إعادة ضبط',
                'High': 'عالية',
                'Medium': 'متوسطة',
                'Low': 'منخفضة',
                'Review Electromagnetism': 'مراجعة الكهرومغناطيسية',
                'Solve 20 Physics Questions': 'حل 20 سؤال فيزياء',
                'Complete Project Draft': 'إكمال مسودة المشروع',
                'Watch Concept Video': 'مشاهدة فيديو المفهوم',
                'Project Review': 'مراجعة المشروع',
                'Math Quiz': 'اختبار الرياضيات',
                'Physics Lab': 'معمل الفيزياء',
                'Achievement unlocked': 'إنجاز جديد',
                'Opening': 'جارٍ فتح',
                'Nothing found': 'لا توجد نتائج',
                'All subjects': 'كل المواد',
                'Physics': 'الفيزياء',
                'Math': 'الرياضيات',
                'Chemistry': 'الكيمياء',
                'Biology': 'الأحياء',
                'Arabic': 'العربية',
                'English': 'الإنجليزية',
                'Task added': 'تمت إضافة المهمة',
                'Data reset': 'تمت إعادة الضبط',
                'Book title': 'عنوان الكتاب',
                'New subject': 'مادة جديدة',
                'Choose file': 'اختر ملفًا',
                'Add book': 'إضافة كتاب',
                'Your library is empty. Add your first book above.': 'مكتبتك فارغة. أضف أول كتاب من الأعلى.',
                'No file attached': 'لا يوجد ملف مرفق',
                'Book added': 'تمت إضافة الكتاب',
                'Couldn’t store the file': 'تعذّر حفظ الملف',
                'Add 3 books': 'أضف 3 كتب',
                'Soon': 'قريبًا',
                'About': 'حول',
                'Chat': 'الدردشة',
                'About NEXUS': 'عن نيكسوس',
                'Think Beyond': 'فكّر أبعد',
                'NEXUS is your personal study workspace: keep your books, tasks and notes, plan your week and stay focused, all in one calm place.': 'نيكسوس هو مساحتك الدراسية الشخصية: رتّب كتبك ومهامك وملاحظاتك، وخطّط لأسبوعك وحافظ على تركيزك في مكان واحد هادئ.',
                'Upload your PDF books, read them on this device and write on the pages with a pen, highlighter, text, sticky notes and shapes.': 'ارفع كتبك بصيغة PDF واقرأها على هذا الجهاز، واكتب على صفحاتها بالقلم والتظليل والنصوص والملصقات والأشكال.',
                'Add tasks by difficulty, easiest first, tick them off and watch your progress grow.': 'أضف مهامك حسب الصعوبة من الأسهل للأصعب، وأنجزها وشاهد تقدّمك ينمو.',
                'Write and pin notes, format your text and keep every idea organised and easy to find.': 'دوّن ملاحظاتك وثبّتها ونسّق نصوصك وأبقِ كل فكرة منظّمة وسهلة الوصول.',
                'Plan your week with colour-coded sessions, link them to your tasks and get a reminder when it is time.': 'خطّط لأسبوعك بحصص ملوّنة، واربطها بمهامك، واحصل على تذكير عند حلول موعدها.',
                'Focus and break sessions with soft sounds, calm backgrounds and a screen that stays awake while the timer runs.': 'جلسات تركيز واستراحة بأصوات هادئة وخلفيات مريحة، وتبقى الشاشة مضاءة طوال عمل المؤقت.',
                'Could not load the board. Check your connection and reload.': 'تعذّر تحميل السبورة. تحقق من الاتصال ثم أعد تحميل الصفحة.',
                'A smart whiteboard to draw, write and present: pens, highlighter, shapes, text, sticky notes, stickers, images and a laser pointer, with many pages you can save as a PDF.': 'سبورة ذكية للرسم والكتابة والعرض: أقلام وهايلايتر وأشكال ونصوص وملاحظات لاصقة وملصقات وصور ومؤشر ليزر، مع صفحات كثيرة يمكنك حفظها كملف PDF.',
                'Draw, explain and present on a smart whiteboard.': 'ارسم واشرح وقدّم على سبورة ذكية.',
                'Your data stays with you': 'بياناتك تبقى معك',
                'Books, notes and settings are saved on this device only and are never uploaded. Clearing your browser data will remove them.': 'تُحفظ الكتب والملاحظات والإعدادات على هذا الجهاز فقط ولا تُرفع إلى أي مكان. مسح بيانات المتصفح سيحذفها.',
                'Designed & developed by': 'تصميم وتطوير',
                'Reset settings': 'إعادة ضبط الإعدادات',
                'Your profile': 'ملفك الشخصي',
                'Tap the name to edit it': 'اضغط على الاسم لتعديله',
                'Change photo': 'تغيير الصورة',
                'Appearance': 'المظهر',
                'Light or dark, your choice': 'فاتح أو داكن، اختيارك',
                'Light': 'فاتح',
                'Dark': 'داكن',
                'Choose the language of the app': 'اختر لغة التطبيق',
                'Clicks, timers and alerts': 'النقرات والمؤقتات والتنبيهات',
                'How loud sounds play': 'مدى علوّ الأصوات',
                'Restore the original language, theme and sound': 'استعادة اللغة والمظهر والصوت الأصلية',
                'My songs': 'أغنياتي',
                'Remove song': 'حذف الأغنية',
                'Settings reset': 'تمت إعادة ضبط الإعدادات',
                'Cancel': 'إلغاء',
                'Delete': 'حذف',
                'Cover colour': 'لون الغلاف',
                'Auto': 'تلقائي',
                'Custom colour': 'لون مخصص',
                'Delete subject': 'حذف القسم',
                'None': 'بدون',
                'Please choose a subject': 'اختر القسم أولاً',
                'Cover from file': 'غلاف من محتوى الملف',
                'Creating cover…': 'جارٍ إنشاء الغلاف…',
                'Couldn’t create the cover': 'تعذّر إنشاء الغلاف',
                'Cover reset to colour': 'عاد الغلاف إلى اللون',
                'At least one subject must remain': 'لا يمكن حذف آخر قسم',
                'Uncategorized': 'غير مصنّف',
                'Delete this subject?': 'حذف هذا القسم؟',
                'Its books will move to “All”.': 'ستظهر كتبه ضمن «الكل» فقط.',
                'Saving…': 'جارٍ الحفظ…',
                'Choose PDF': 'اختر ملف PDF',
                'Please choose a PDF file': 'من فضلك اختر ملف PDF أولًا',
                'Only valid PDF files are supported': 'يُسمح بملفات PDF الصحيحة فقط',
                'Theme': 'الثيم',
                'Match device theme': 'مطابقة ثيم الجهاز',
                'Following device theme': 'يتبع ثيم الجهاز الآن',
                'Open': 'فتح',
                'Book added (kept until you close this page)': 'تمت إضافة الكتاب (يبقى حتى تغلق الصفحة)',
                'YOUR PERSONAL WORKSPACE': 'مساحتك الشخصية',
                'Small steps every day. Big progress over time.': 'خطوات صغيرة كل يوم، وتقدّم كبير مع الوقت.',
                'Badges and milestones that celebrate your progress. We’re putting the finishing touches on it.': 'شارات وإنجازات تحتفي بتقدّمك. نضع اللمسات الأخيرة عليها الآن.'
            };
            Object.assign(AR, {
                'Big': 'حلم',
                'Dream.': 'كبير.',
                'Hide names': 'إخفاء الأسماء',
                'Profile picture': 'صورة المستخدم',
                'Upload photo': 'رفع صورة',
                'Remove': 'إزالة',
                'Dark mode': 'الوضع الداكن',
                'Photo updated': 'تم تحديث الصورة',
                'Change username': 'تغيير اسم المستخدم',
                'Enter your password to confirm the change': 'أدخل كلمة المرور لتأكيد التغيير',
                'Password': 'كلمة المرور',
                'Confirm': 'تأكيد',
                'Wrong password': 'كلمة المرور غير صحيحة',
                'This username is already taken': 'اسم المستخدم مستخدم بالفعل',
                'Username updated': 'تم تحديث اسم المستخدم',
                'Username is too short': 'اسم المستخدم قصير جدًا',
                'Something went wrong, try again': 'حدث خطأ، حاول مرة أخرى',
                'Cannot reach the server': 'تعذر الاتصال بالخادم',
                'Crop photo': 'اقتصاص الصورة',
                'Zoom': 'التكبير',
                'Drag to reposition, scroll or pinch to zoom': 'اسحب لتحريك الصورة، وكبّر بالعجلة أو بإصبعين',
                'Photo removed': 'تمت إزالة الصورة',
                'Please choose an image file': 'اختر ملف صورة صالحًا',
                'Big.': 'بلا حدود.',
                'Learn more, explore further, and build the future you imagine.': 'تعلّم أكثر، واستكشف أبعد، وابنِ المستقبل الذي تتخيّله.',
                'Personal Workspace': 'مساحة شخصية',
                'DESIGNED & DEVELOPED BY': 'تصميم وتطوير',
                'THINK BEYOND': 'فكّر أبعد',
                'Big Dream.<br>Learn More.': 'حلم كبير.<br>تعلّم أكثر.',
                'Explore what you can become <b>↗</b>': 'اكتشف ما يمكنك أن تصبح <b>↗</b>',
                'Main': 'الرئيسية',
                'Developer credit': 'حقوق المطوّر',
                'Light mode': 'الوضع الفاتح',
                'Book title': 'عنوان الكتاب',
                'Subject': 'المادة',
                'Auto': 'تلقائي',
                'Custom colour': 'لون مخصص',
                'New task': 'مهمة جديدة',
                'Difficulty': 'الصعوبة',
                'Delete': 'حذف',
                'Previous week': 'الأسبوع السابق',
                'Next week': 'الأسبوع التالي',
                'Name': 'الاسم',
                'Language': 'اللغة',
                'Sound effects': 'المؤثرات الصوتية',
                'Volume': 'مستوى الصوت',
                'Big Dream. Learn More. — NEXUS': 'حلم كبير. تعلّم أكثر. — نيكسوس',
                'Your books and PDFs, always within reach.': 'كتبك وملفات PDF دائمًا في متناول يدك.',
                'Capture ideas before they slip away.': 'دوّن أفكارك قبل أن تضيع.',
                'The story behind NEXUS.': 'القصة وراء نيكسوس.',
                'Make NEXUS feel like yours.': 'اجعل نيكسوس يشبهك.',
                'YOUR PERSONAL WORKSPACE': 'مساحتك الشخصية',
                'Hide': 'إخفاء',
                'None': 'بدون',
                'Title background': 'خلفية العنوان',
                'Export annotated PDF': 'تصدير PDF بالتعليقات',
                'Note': 'ملاحظة',
                'Unpin': 'إلغاء التثبيت',
                'Pin': 'تثبيت',
                'Close': 'إغلاق',
                'Search': 'بحث'
            });
            Object.assign(AR, {
                'Student': 'طالب',
                'No tasks yet. Add your first task above.': 'لا توجد مهام بعد. أضف أول مهمة من الأعلى.',
                'Storage is full. Recent changes may not be saved.': 'مساحة التخزين ممتلئة. قد لا تُحفظ آخر التغييرات.'
            });
            const seed = () => ({
                tasks: [],
                books: [],
                subjects: ['Arabic', 'English', 'Physics', 'Chemistry', 'Biology'],
                name: '',
                lang: 'en',
                theme: (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
                sound: true,
                vol: 60,
                nid: 1
            });
            let S;
            try {
                S = JSON.parse(localStorage.getItem(KEY) || 'null')
            } catch (e) {}
            if (!S || !S.tasks) S = seed();
            if (!S.themeUser) S.theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            S.books = S.books || [];
            S.subjects = S.subjects || ['Arabic', 'English', 'Physics', 'Chemistry', 'Biology'];
            if (JSON.stringify(S.subjects) === JSON.stringify(['Physics', 'Math', 'Chemistry', 'Biology']) && !S.books.some(b => b.s === 'Math')) S.subjects = ['Arabic', 'English', 'Physics', 'Chemistry', 'Biology'];
            try {
                localStorage.removeItem('dsb.board.v1')
            } catch (e) {} ['board', 'progress', 'streak', 'studyMin', 'sims', 'added', 'last', 'un'].forEach(k => delete S[k]);
            let saveWarned = 0;
            let notifHook = null;
            const save = () => {
                try {
                    localStorage.setItem(KEY, JSON.stringify(S));
                    queueSync();
                    if (notifHook) notifHook();
                    return true
                } catch (e) {
                    if (Date.now() - saveWarned > 2e4) {
                        saveWarned = Date.now();
                        toast('⚠️ ' + tr('Storage is full. Recent changes may not be saved.'))
                    }
                    return false
                }
            };
            const syncProfile = () => {
                const n = (S.name || '').trim() || tr('Student');
                $('#uname').textContent = n;
                $('#sideName').textContent = n;
                ['#av', '#sideAv', '#avPrev'].forEach(q => {
                    const e = $(q);
                    if (!e) return;
                    if (S.avatar) {
                        e.textContent = '';
                        e.style.backgroundImage = 'url("' + S.avatar + '")';
                        e.classList.add('has-img')
                    } else {
                        e.textContent = n[0].toUpperCase();
                        e.style.backgroundImage = '';
                        e.classList.remove('has-img')
                    }
                });
                const dl = $('#avDel');
                if (dl) dl.hidden = !S.avatar;
            };
            const done = s => s.tasks.filter(x => x.d).length,
                tr = k => S.lang === 'ar' && AR[k] || k;
            let ac;
            const tone = (f, t, d, ty = 'sine', g = .25) => {
                const o = ac.createOscillator(),
                    a = ac.createGain();
                o.type = ty;
                o.frequency.value = f;
                const v = g * S.vol / 100,
                    n = ac.currentTime + t;
                a.gain.setValueAtTime(0, n);
                a.gain.linearRampToValueAtTime(v, n + .015);
                a.gain.exponentialRampToValueAtTime(.0001, n + d);
                o.connect(a).connect(ac.destination);
                o.start(n);
                o.stop(n + d + .05)
            };
            const play = s => {
                if (!S.sound || !S.vol) return;
                try {
                    ac = ac || new(window.AudioContext || window.webkitAudioContext)();
                    if (ac.state === 'suspended') ac.resume();
                    s.forEach(([f, t, d, ty]) => tone(f, t, d, ty))
                } catch (e) {}
            };
            const SFX = {
                done: () => play([
                    [659, 0, .28],
                    [784, .09, .28],
                    [1047, .18, .5],
                    [1319, .18, .5, 'triangle']
                ]),
                tap: () => play([
                    [880, 0, .08, 'triangle']
                ]),
                add: () => play([
                    [523, 0, .14],
                    [784, .08, .22]
                ]),
                unlock: () => play([
                    [523, 0, .2],
                    [659, .1, .2],
                    [784, .2, .2],
                    [1047, .3, .2],
                    [1568, .42, .6, 'triangle']
                ]),
                undo: () => play([
                    [440, 0, .12, 'triangle']
                ])
            };

            function toast(m) {
                const e = $('#toast');
                e.textContent = m;
                e.classList.add('on');
                clearTimeout(toast.t);
                toast.t = setTimeout(() => e.classList.remove('on'), 2200)
            }
            window.NXTR = tr;
            window.NXTOAST = toast;
            const fx = $('#fx'),
                fc = fx.getContext('2d');
            let ps = [],
                raf = 0;

            function confetti(el) {
                if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
                const r = el.getBoundingClientRect(),
                    dp = devicePixelRatio || 1;
                fx.width = innerWidth * dp;
                fx.height = innerHeight * dp;
                const cols = ['#5fc2a4', '#f6c453', '#ef6f6c', '#6aa7e0', '#b78be0', '#ff9a4d'];
                for (let i = 0; i < 70; i++) ps.push({
                    x: r.left + r.width / 2,
                    y: r.top + r.height / 2,
                    vx: (Math.random() - .5) * 11,
                    vy: -Math.random() * 11 - 3,
                    w: 5 + Math.random() * 5,
                    h: 3 + Math.random() * 4,
                    c: cols[i % 6],
                    a: Math.random() * 6,
                    va: (Math.random() - .5) * .4,
                    l: 1
                });
                cancelAnimationFrame(raf);
                const step = () => {
                    fc.setTransform(dp, 0, 0, dp, 0, 0);
                    fc.clearRect(0, 0, innerWidth, innerHeight);
                    ps = ps.filter(p => p.l > 0);
                    for (const p of ps) {
                        p.x += p.vx;
                        p.y += p.vy;
                        p.vy += .35;
                        p.vx *= .99;
                        p.a += p.va;
                        p.l -= .012;
                        fc.save();
                        fc.globalAlpha = Math.max(p.l, 0);
                        fc.translate(p.x, p.y);
                        fc.rotate(p.a);
                        fc.fillStyle = p.c;
                        fc.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
                        fc.restore()
                    }
                    if (ps.length) raf = requestAnimationFrame(step)
                };
                step()
            }
            const ic = (n, c = '') => `<svg class="i ${c}"><use href="#i-${n}"/></svg>`;
            const esc = s => String(s).replace(/[&<>"']/g, c => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#39;'
            } [c]));
            const fmt = n => n > 1e6 ? (n / 1e6).toFixed(1) + ' MB' : Math.max(1, Math.round(n / 1e3)) + ' KB';
            const PAL = [
                    ['#2e6fa5', '#6fb5d6'],
                    ['#c4503f', '#f08a6b'],
                    ['#1f8f7c', '#5fd0b0'],
                    ['#c2892f', '#f2c15f'],
                    ['#7a56b8', '#b08ce8'],
                    ['#4c8f3a', '#93cf71'],
                    ['#b04a7a', '#ec8fb4'],
                    ['#3c4fb0', '#7f93ee'],
                    ['#d0602a', '#f59d5e'],
                    ['#2f7f94', '#7fd0dc']
                ];

            function taskRow(x, full) {
                return `<div class="task ${x.d?'done':''}" data-id="${x.id}">${full?`<span class="tgrip" role="button" tabindex="0" aria-label="${tr('Drag to reorder')}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="6" r="1.6"/><circle cx="15" cy="6" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18" r="1.6"/><circle cx="15" cy="18" r="1.6"/></svg></span>`:''}<button class="chk" role="checkbox" aria-checked="${!!x.d}" aria-label="${esc(tr(x.t))}">${ic('ck')}</button>${x.v&&!full?ic('play'):''}${x.no?`<span class="tno">#${x.no}</span>`:''}<span class="t">${esc(tr(x.t))}</span><span class="pill ${x.p}">${tr(DIFF[x.p]||x.p)}</span>${full?`<button class="x" data-del="${x.id}" aria-label="${tr('Delete')}">${ic('x')}</button>`:''}</div>`
            }
            const ORD = {
                    Low: 0,
                    Medium: 1,
                    High: 2
                },
                DIFF = {
                    Low: 'Easy',
                    Medium: 'Medium',
                    High: 'Hard'
                };
            const tSort = (a, b) => S.tMan ? ((a.o == null ? 1e9 : a.o) - (b.o == null ? 1e9 : b.o)) || (a.id - b.id) : (ORD[a.p] - ORD[b.p]) || (a.id - b.id);
            let flt = 'all',
                subj = 'All',
                qv = '';
            const mq = t => !qv || t.toLowerCase().includes(qv) || tr(t).includes(qv);

            function render() {
                const fcn = {
                    all: S.tasks.length,
                    act: S.tasks.filter(x => !x.d).length,
                    done: S.tasks.filter(x => x.d).length
                };
                $$('#flt .chip').forEach(c => {
                    c.removeAttribute('data-t');
                    c.innerHTML = tr({
                        all: 'All',
                        act: 'Active',
                        done: 'Done'
                    }[c.dataset.f]) + ' <b class="chip-n">' + fcn[c.dataset.f] + '</b>'
                });
                $('#allTasks').innerHTML = S.tasks.slice().sort(tSort).filter(x => mq(x.t) && (flt === 'all' || (flt === 'act' && !x.d) || (flt === 'done' && !!x.d))).map(x => taskRow(x, 1)).join('') || `<p style="color:var(--muted)">${tr(S.tasks.length?'Nothing found':'No tasks yet. Add your first task above.')}</p>`;
                {
                    const hn = $('#tkHint'),
                        rb = $('#tkReset');
                    if (hn) hn.textContent = tr(S.tMan ? 'Your own order · drag the handle to rearrange' : 'Sorted from easiest to hardest · drag the handle to rearrange');
                    if (rb) rb.hidden = !S.tMan;
                    const tot = S.tasks.length,
                        dn = S.tasks.filter(x => x.d).length,
                        pc = tot ? Math.round(dn / tot * 100) : 0,
                        r = $('#tkSum');
                    if (r) {
                        r.style.setProperty('--p', pc);
                        $('#tkPct').textContent = pc + '%';
                        $('#tkActiveN').textContent = tot - dn;
                        $('#tkDoneN').textContent = dn;
                        $('#tkTxt').textContent = dn + ' / ' + tot + ' ' + tr('Tasks completed');
                        $('#tkBar').style.width = pc + '%'
                    }
                }
                const cnt = s => S.books.filter(b => s === 'All' || b.s === s).length;
                $('#subj').innerHTML = ['All', ...S.subjects].map(s => {
                    const label = esc(s === 'All' ? tr('All subjects') : tr(s)) + ' (' + cnt(s) + ')';
                    if (s === 'All' || S.subjects.length < 2) return `<button class="chip ${s===subj?'on':''}" data-s="${esc(s)}">${label}</button>`;
                    return `<span class="chip chip-has ${s===subj?'on':''}" role="button" tabindex="0" data-s="${esc(s)}"><span class="chip-t">${label}</span><button type="button" class="chip-del" data-sdel="${esc(s)}" title="${tr('Delete subject')}" aria-label="${tr('Delete subject')}">×</button></span>`
                }).join('');
                S.books.forEach((x, i) => {
                    if (x.c == null) x.c = i ? (S.books[i - 1].c + 1) % PAL.length : 0
                });
                const bk = S.books.filter(b => (subj === 'All' || b.s === subj) && (!qv || b.t.toLowerCase().includes(qv)));
                const grouped = subj === 'All';
                if (grouped) {
                    const rank = b => {
                        const i = S.subjects.indexOf(b.s);
                        return i >= 0 ? i : b.s ? S.subjects.length : S.subjects.length + 1
                    };
                    bk.sort((a, b) => rank(a) - rank(b) || String(a.s || '').localeCompare(String(b.s || '')))
                }
                let lastSec = null;
                $('#lib').innerHTML = bk.map(b => {
                    const sec = b.s || 'Uncategorized',
                        head = grouped && sec !== lastSec ? `<h3 class="lib-sec"><span>${esc(tr(sec))}</span><small>${bk.filter(x => (x.s || 'Uncategorized') === sec).length}</small></h3>` : '';
                    lastSec = sec;
                    const c = coverGrad(b),
                        ci = coverImg(b);
                    return head + `<div class="book"><button class="cover${ci.c}" data-open="${b.id}" style="--c1:${c[0]};--c2:${c[1]}${ci.s}" aria-label="${esc(b.t)}"><span class="bt">${esc(b.t)}</span><span class="bs">${esc(tr(b.s||'Uncategorized'))}</span></button><div class="bm"><span>${b.ty?esc(b.ty)+' · '+fmt(b.size):'—'}</span><button class="rc-btn" data-recolor="${b.id}" title="${tr('Cover colour')}" aria-label="${tr('Cover colour')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.8-.4-1.1-.3-.4-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H17a4 4 0 0 0 4-4c0-4.4-4-8.5-9-8.5z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/></svg></button>${b.fn?`<button class="rc-btn${b.ci?' on':''}" data-covfile="${b.id}" title="${tr('Cover from file')}" aria-label="${tr('Cover from file')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="9" cy="9" r="1.6"/><path d="m4 17 5-5 4 4 3-3 4 4"/></svg></button>`:''}${b.fn?`<button class="open-btn" data-open="${b.id}">${tr('Open')}</button>`:''}<button class="x" data-bdel="${b.id}" aria-label="${tr('Delete')}">${ic('x')}</button></div></div>`
                }).join('') || `<p class="empty">${tr('Your library is empty. Add your first book above.')}</p>`;
                {
                    const bs = $('#bs'),
                        cur = bs.value;
                    bs.innerHTML = `<option value="">${tr('None')}</option>` + S.subjects.map(s => `<option value="${esc(s)}">${esc(tr(s))}</option>`).join('') + `<option value="__new">➕ ${tr('New subject')}</option>`;
                    if ([...bs.options].some(o => o.value === cur)) bs.value = cur
                }
                $('#themeSw').setAttribute('aria-checked', S.theme === 'dark');
                $('#themeSw2').setAttribute('aria-checked', S.theme === 'dark');
                $('#sndSw').setAttribute('aria-checked', S.sound);
                {
                    const tl = tr('Dark mode');
                    ['#themeSw', '#themeSw2'].forEach(q => {
                        const b = $(q);
                        if (b) {
                            b.setAttribute('aria-label', tl);
                            b.title = tl
                        }
                    })
                }
                renderNotes();
                renderTT();
                updateDot();
                permUI();
                renderHome();
            }

            function lang() {
                const ar = S.lang === 'ar';
                document.documentElement.lang = S.lang;
                document.documentElement.dir = ar ? 'rtl' : 'ltr';
                $$('[data-t]').forEach(e => {
                    if (!e.dataset.en) e.dataset.en = e.textContent;
                    e.textContent = ar ? (AR[e.dataset.en] || e.dataset.en) : e.dataset.en
                });
                $$('[data-h]').forEach(e => {
                    if (!e.dataset.en) e.dataset.en = e.innerHTML;
                    e.innerHTML = ar ? (AR[e.dataset.en] || e.dataset.en) : e.dataset.en
                });
                $$('[aria-label],[title]').forEach(e => {
                    if (e.closest('#nexa-pdf-reader')) return;
                    for (const a of ['aria-label', 'title']) {
                        const v = e.getAttribute(a);
                        if (v == null) continue;
                        const k = a === 'title' ? 'enTitle' : 'enAria';
                        let en = e.dataset[k];
                        if (en == null || (v !== en && v !== (AR[en] || en))) en = e.dataset[k] = v;
                        e.setAttribute(a, ar ? (AR[en] || en) : en)
                    }
                });
                $$('[data-ph]').forEach(e => e.placeholder = tr(e.dataset.ph));
                $$('.flip').forEach(e => e.style.transform = ar ? 'scaleX(-1)' : '');
                $('#langSel').value = S.lang;
                dispatchEvent(new CustomEvent('nexa:lang', {
                    detail: S.lang
                }))
            }

            function theme() {
                const l = S.theme === 'light';
                document.documentElement.dataset.theme = l ? 'light' : 'dark';
                window.nxThemeColor && nxThemeColor()
            }
            function resetPinchZoom() {
                if (!window.visualViewport || window.visualViewport.scale <= 1.01) return;
                const vp = document.querySelector('meta[name="viewport"]');
                if (!vp) return;
                const base = vp.getAttribute('content');
                vp.setAttribute('content', base + ',maximum-scale=1,user-scalable=no');
                requestAnimationFrame(() => {
                    requestAnimationFrame(() => vp.setAttribute('content', base));
                });
            }
            function route() {
                resetPinchZoom();
                if (document.body.classList.contains('nm-open')) closeNote();
                const v = (location.hash.replace('#/', '') || 'home');
                const id = $('#v-' + v) ? v : 'home';
                curView = id;
                document.body.dataset.view = id;
                $$('.view').forEach(e => e.classList.toggle('on', e.id === 'v-' + id));
                $$('#nav a[data-v]').forEach(a => a.classList.toggle('on', a.dataset.v === id));
                if (window.NXLAZY) NXLAZY.section(id);
                if (id === 'smartboard' && window.NXGN) {
                    const h = $('#gnBoardHost');
                    NXGN.mountBoard(h).catch(() => {
                        h.innerHTML = '<div class="gn-boot">' + tr('Could not load the board. Check your connection and reload.') + '</div>'
                    })
                }
                const m = $('.main');
                if (m) m.scrollTop = 0;
            }
            let sdrag = null,
                sdragAt = 0;
            const subjChips = () => [...$('#subj').querySelectorAll('.chip-has')];
            document.addEventListener('pointerdown', e => {
                const c = e.target.closest && e.target.closest('#subj .chip-has');
                if (!c || e.target.closest('.chip-del') || (e.pointerType === 'mouse' && e.button !== 0)) return;
                sdrag = {
                    id: e.pointerId,
                    el: c,
                    name: c.dataset.s,
                    x: e.clientX,
                    y: e.clientY,
                    on: false
                };
            });
            document.addEventListener('pointermove', e => {
                if (!sdrag || e.pointerId !== sdrag.id) return;
                if (!sdrag.on) {
                    if (Math.hypot(e.clientX - sdrag.x, e.clientY - sdrag.y) < 8) return;
                    sdrag.on = true;
                    sdrag.el.classList.add('sdragging');
                    try {
                        SFX.tap()
                    } catch (x) {}
                }
                const under = document.elementFromPoint(e.clientX, e.clientY),
                    t = under && under.closest && under.closest('#subj .chip-has');
                if (!t || t === sdrag.el) return;
                const kids = subjChips(),
                    from = kids.indexOf(sdrag.el),
                    to = kids.indexOf(t);
                if (from < 0 || to < 0) return;
                if (from < to) t.after(sdrag.el);
                else t.before(sdrag.el);
            });
            const sdragEnd = e => {
                if (!sdrag || e.pointerId !== sdrag.id) return;
                const d = sdrag;
                sdrag = null;
                if (!d.on) return;
                d.el.classList.remove('sdragging');
                sdragAt = Date.now();
                const order = subjChips().map(x => x.dataset.s);
                if (order.length === S.subjects.length && order.every(x => S.subjects.includes(x))) {
                    S.subjects = order;
                    save();
                    render()
                }
            };
            window.NXSORT = (box, sel, skip, done) => {
                let d = null;
                const end = e => {
                    if (!d || e.pointerId !== d.id) return;
                    const c = d;
                    d = null;
                    clearTimeout(c.timer);
                    removeEventListener('pointermove', move);
                    removeEventListener('pointerup', end);
                    removeEventListener('pointercancel', end);
                    if (!c.on) return;
                    c.el.classList.remove('nx-drag');
                    sdragAt = Date.now();
                    done()
                };
                const start = () => {
                    d.on = true;
                    d.el.classList.add('nx-drag');
                    d.el.style.animation = 'none';
                    try {
                        SFX.tap()
                    } catch (x) {}
                };
                const move = e => {
                    if (!d || e.pointerId !== d.id) return;
                    if (!d.on) {
                        if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < 8) return;
                        if (d.touch) {
                            clearTimeout(d.timer);
                            d.timer = 0;
                            d.x = d.y = -1e6;
                            return
                        }
                        start()
                    }
                    const under = document.elementFromPoint(e.clientX, e.clientY),
                        t = under && under.closest(sel);
                    if (!t || t === d.el || !box.contains(t)) return;
                    if (d.el.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_FOLLOWING) t.after(d.el);
                    else t.before(d.el)
                };
                box.addEventListener('pointerdown', e => {
                    const el = e.target.closest(sel);
                    if (d || !el || e.button !== 0 || (skip && e.target.closest(skip))) return;
                    d = {
                        id: e.pointerId,
                        el,
                        x: e.clientX,
                        y: e.clientY,
                        touch: e.pointerType !== 'mouse',
                        on: false,
                        timer: 0
                    };
                    if (d.touch) d.timer = setTimeout(start, 350);
                    addEventListener('pointermove', move);
                    addEventListener('pointerup', end);
                    addEventListener('pointercancel', end)
                });
                box.addEventListener('touchmove', e => {
                    if (d && d.on) e.preventDefault()
                }, {
                    passive: false
                });
                box.addEventListener('contextmenu', e => {
                    if (d && d.touch) e.preventDefault()
                })
            };
            document.addEventListener('pointerup', sdragEnd);
            document.addEventListener('pointercancel', sdragEnd);
            document.addEventListener('click', e => {
                if (Date.now() - sdragAt < 350) {
                    e.stopPropagation();
                    e.preventDefault()
                }
            }, true);
            addEventListener('hashchange', route);
            document.addEventListener('click', e => {
                const c = e.target.closest('.chk');
                if (c) {
                    const id = +c.closest('.task').dataset.id,
                        x = S.tasks.find(t => t.id === id);
                    x.d = x.d ? 0 : 1;
                    if (x.d) {
                        SFX.done();
                        confetti(c);
                        toast('✅ ' + tr('Task completed successfully'))
                    } else {
                        SFX.undo()
                    }
                    save();
                    render();
                    return
                }
                const del = e.target.closest('[data-del]');
                if (del) {
                    const tid = +del.dataset.del,
                        tk = S.tasks.find(t => t.id === tid);
                    if (!tk) return;
                    confirmDlg({
                        title: tr('Delete this task?'),
                        msg: tk.t,
                        ok: tr('Delete'),
                        danger: true
                    }).then(ok => {
                        if (!ok) return;
                        S.tasks = S.tasks.filter(t => t.id !== tid);
                        SFX.tap();
                        save();
                        render()
                    });
                    return
                }
                const f = e.target.closest('#flt .chip');
                if (f) {
                    flt = f.dataset.f;
                    $$('#flt .chip').forEach(b => b.classList.toggle('on', b === f));
                    SFX.tap();
                    render();
                    return
                }
                const cf = e.target.closest('[data-covfile]');
                if (cf) {
                    e.stopPropagation();
                    const bk = S.books.find(x => x.id === +cf.dataset.covfile);
                    if (!bk) return;
                    if (bk.ci) {
                        delete bk.ci;
                        save();
                        render();
                        toast(tr('Cover reset to colour'));
                        return
                    }
                    toast(tr('Creating cover…'));
                    (async () => {
                        try {
                            const file = await NXSTORE.get(bk.id);
                            if (!file) throw new Error('missing');
                            bk.ci = await window.NXLIB.cover(file);
                            save();
                            render()
                        } catch (x) {
                            console.warn(x);
                            toast(tr('Couldn’t create the cover'))
                        }
                    })();
                    return
                }
                const sd = e.target.closest('[data-sdel]');
                if (sd) {
                    const name = sd.dataset.sdel;
                    if (S.subjects.length < 2) {
                        toast(tr('At least one subject must remain'));
                        return
                    }
                    confirmDlg({
                        title: tr('Delete this subject?'),
                        msg: tr('Its books will move to “All”.'),
                        ok: tr('Delete'),
                        danger: true
                    }).then(ok => {
                        if (!ok) return;
                        S.subjects = S.subjects.filter(x => x !== name);
                        S.books.forEach(b => {
                            if (b.s === name) b.s = ''
                        });
                        if (subj === name) subj = 'All';
                        SFX.tap();
                        save();
                        render()
                    });
                    return
                }
                const s = e.target.closest('#subj .chip');
                if (s) {
                    subj = s.dataset.s;
                    SFX.tap();
                    render();
                    return
                }
                const bd = e.target.closest('[data-bdel]');
                if (bd) {
                    const id = +bd.dataset.bdel,
                        bk = S.books.find(x => x.id === id);
                    if (!bk) return;
                    const ar = S.lang === 'ar';
                    confirmDlg({
                        title: ar ? 'حذف هذا الكتاب؟' : 'Delete this book?',
                        msg: ar ? 'سيُحذف «' + bk.t + '» وكل تعليقاته من هذا الجهاز.' : '“' + bk.t + '” and its annotations will be removed from this device.',
                        ok: tr('Delete'),
                        danger: true
                    }).then(ok => {
                        if (ok) delBook(id)
                    });
                    return
                }

                if (e.target.closest('#themeSw,#themeSw2')) {
                    S.theme = S.theme === 'light' ? 'dark' : 'light';
                    S.themeUser = true;
                    theme();
                    SFX.tap();
                    save();
                    render()
                }
                if (e.target.closest('#sndSw')) {
                    S.sound = !S.sound;
                    save();
                    render();
                    if (S.sound) SFX.tap()
                }
                if (e.target.closest('#reset')) {
                    const ar = S.lang === 'ar';
                    confirmDlg({
                        title: ar ? 'إعادة ضبط الإعدادات؟' : 'Reset settings?',
                        msg: ar ? 'ستعود اللغة والثيم والصوت إلى الوضع الافتراضي. لن يتأثر اسمك ومهامك وكتبك وتعليقاتك.' : 'Your language, theme and sound will go back to their defaults. Your name, tasks, books and annotations will not be touched.',
                        ok: tr('Reset'),
                        danger: true
                    }).then(ok => {
                        if (!ok) return;
                        const d = seed();
                        S.lang = d.lang;
                        S.sound = d.sound;
                        S.vol = d.vol;
                        S.themeUser = false;
                        S.theme = d.theme;
                        save();
                        theme();
                        lang();
                        render();
                        $('#nameIn').value = S.name;
                        $('#vol').value = S.vol;
                        syncProfile();
                        toast(tr('Settings reset'))
                    })
                }
                if (e.target.closest('#bell')) {
                    toggleNP()
                }
            });
            $('#addF').onsubmit = e => {
                e.preventDefault();
                const t = $('#tin').value.trim();
                if (!t) return;
                S.tasks.push({
                    id: S.nid++,
                    no: S.tasks.reduce((m, x) => Math.max(m, x.no || 0), 0) + 1,
                    t,
                    p: $('#tpr').value,
                    d: 0,
                    o: S.tMan ? S.tasks.reduce((m, x) => Math.max(m, x.o == null ? -1 : x.o), -1) + 1 : undefined
                });
                $('#tin').value = '';
                SFX.add();
                toast(tr('Task added'));
                save();
                render();
            };
            const tOrderCommit = ids => {
                const full = S.tasks.slice().sort(tSort),
                    vis = new Set(ids),
                    slots = [];
                full.forEach((t, i) => {
                    if (vis.has(t.id)) slots.push(i)
                });
                if (full.filter(t => vis.has(t.id)).map(t => t.id).join() === ids.join()) return;
                const map = new Map(S.tasks.map(t => [t.id, t]));
                slots.forEach((p, i) => {
                    full[p] = map.get(ids[i])
                });
                full.forEach((t, i) => {
                    t.o = i;
                    t.no = i + 1
                });
                S.tMan = true;
                save();
                render()
            };
            let tdrag = null;
            document.addEventListener('pointerdown', e => {
                const g = e.target.closest && e.target.closest('.tgrip');
                if (!g || (e.pointerType === 'mouse' && e.button !== 0)) return;
                const row = g.closest('.task'),
                    list = row && row.parentElement;
                if (!row || !list) return;
                e.preventDefault();
                const r = row.getBoundingClientRect(),
                    ph = document.createElement('div');
                ph.className = 'task-ph';
                ph.style.height = r.height + 'px';
                row.after(ph);
                row.classList.add('dragging');
                row.style.cssText = 'position:fixed;left:' + r.left + 'px;top:' + r.top + 'px;width:' + r.width + 'px;z-index:60;pointer-events:none;transition:none';
                document.body.appendChild(row);
                tdrag = {
                    id: e.pointerId,
                    row,
                    ph,
                    list,
                    off: e.clientY - r.top,
                    y: e.clientY,
                    raf: 0
                };
                try {
                    g.setPointerCapture(e.pointerId)
                } catch (x) {}
                SFX.tap();
                const loop = () => {
                    if (!tdrag) return;
                    const sc = $('.main');
                    if (sc) {
                        const b = sc.getBoundingClientRect();
                        if (tdrag.y < b.top + 70) sc.scrollTop -= 14;
                        else if (tdrag.y > b.bottom - 70) sc.scrollTop += 14
                    }
                    tdrag.row.style.top = (tdrag.y - tdrag.off) + 'px';
                    const sib = Array.from(tdrag.list.children).filter(c => c !== tdrag.row && c !== tdrag.ph && c.classList.contains('task'));
                    const nx = sib.find(c => {
                        const q = c.getBoundingClientRect();
                        return q.top + q.height / 2 > tdrag.y
                    });
                    if (nx) {
                        if (tdrag.ph.nextElementSibling !== nx) tdrag.list.insertBefore(tdrag.ph, nx)
                    } else if (tdrag.list.lastElementChild !== tdrag.ph) tdrag.list.appendChild(tdrag.ph);
                    tdrag.raf = requestAnimationFrame(loop)
                };
                tdrag.raf = requestAnimationFrame(loop)
            });
            document.addEventListener('pointermove', e => {
                if (tdrag && e.pointerId === tdrag.id) tdrag.y = e.clientY
            });
            const tdragEnd = e => {
                if (!tdrag || e.pointerId !== tdrag.id) return;
                const d = tdrag;
                tdrag = null;
                cancelAnimationFrame(d.raf);
                d.row.classList.remove('dragging');
                d.row.removeAttribute('style');
                d.ph.replaceWith(d.row);
                const ids = Array.from(d.list.children).filter(c => c.classList.contains('task')).map(c => +c.dataset.id);
                tOrderCommit(ids)
            };
            document.addEventListener('pointerup', tdragEnd);
            document.addEventListener('pointercancel', tdragEnd);
            document.addEventListener('keydown', e => {
                const g = e.target.closest && e.target.closest('.tgrip');
                if (!g || (e.key !== 'ArrowUp' && e.key !== 'ArrowDown')) return;
                e.preventDefault();
                const list = g.closest('.task').parentElement,
                    ids = Array.from(list.querySelectorAll(':scope > .task')).map(c => +c.dataset.id),
                    id = +g.closest('.task').dataset.id,
                    i = ids.indexOf(id),
                    j = i + (e.key === 'ArrowUp' ? -1 : 1);
                if (j < 0 || j >= ids.length) return;
                ids.splice(i, 1);
                ids.splice(j, 0, id);
                tOrderCommit(ids);
                const ng = document.querySelector('#allTasks .task[data-id="' + id + '"] .tgrip');
                if (ng) ng.focus()
            });
            $('#tkReset').onclick = () => {
                S.tasks.forEach(t => {
                    delete t.o
                });
                S.tMan = false;
                S.tasks.slice().sort(tSort).forEach((t, i) => {
                    t.no = i + 1
                });
                SFX.tap();
                save();
                render()
            };
            document.addEventListener('click', e => {
                const u = e.target.closest && e.target.closest('a.user');
                if (!u) return;
                let n = 0;
                const tryFocus = () => {
                    const v = $('#v-settings'),
                        inp = $('#nameIn');
                    if (!v || !inp || !v.classList.contains('on') || v.classList.contains('nx-loading')) {
                        if (++n < 30) setTimeout(tryFocus, 120);
                        return
                    }
                    try {
                        inp.scrollIntoView({
                            block: 'center',
                            behavior: 'smooth'
                        })
                    } catch (x) {}
                    inp.focus({
                        preventScroll: true
                    });
                    if (inp.select) inp.select();
                    const f = inp.closest('.fld');
                    if (f) {
                        f.classList.remove('nx-hl');
                        void f.offsetWidth;
                        f.classList.add('nx-hl');
                        setTimeout(() => f.classList.remove('nx-hl'), 3000)
                    }
                };
                setTimeout(tryFocus, 200)
            });
            const acct = () => window.NXAuth && NXAuth.session && NXAuth.profile ? NXAuth : null;
            const askPassword = newName => new Promise(resolve => {
                const A = acct();
                const root = document.createElement('div');
                root.className = 'nx-crop';
                root.setAttribute('role', 'dialog');
                root.setAttribute('aria-modal', 'true');
                root.innerHTML = '<form class="nx-crop-card nx-pw" novalidate><div class="nx-crop-hd"><b></b></div><p class="nx-pw-t"></p><input class="nx-pw-i" type="password" autocomplete="current-password" enterkeyhint="done"><p class="nx-pw-e" role="alert"></p><div class="nx-crop-ft"><button type="button" class="btn ghost" data-a="cancel"></button><button type="submit" class="btn" data-a="ok"></button></div></form>';
                root.querySelector('.nx-crop-hd b').textContent = tr('Change username');
                root.querySelector('.nx-pw-t').textContent = tr('Enter your password to confirm the change');
                const inp = root.querySelector('input'),
                    err = root.querySelector('.nx-pw-e'),
                    ok = root.querySelector('[data-a="ok"]'),
                    cn = root.querySelector('[data-a="cancel"]');
                inp.placeholder = tr('Password');
                inp.setAttribute('aria-label', tr('Password'));
                cn.textContent = tr('Cancel');
                ok.textContent = tr('Confirm');
                const prevOverflow = document.body.style.overflow;
                document.body.style.overflow = 'hidden';
                document.body.appendChild(root);
                requestAnimationFrame(() => root.classList.add('in'));
                let closed = false;
                const finish = v => {
                    if (closed) return;
                    closed = true;
                    document.removeEventListener('keydown', onKey, true);
                    document.body.style.overflow = prevOverflow;
                    root.classList.remove('in');
                    setTimeout(() => root.remove(), 220);
                    resolve(v)
                };
                const onKey = e => {
                    if (e.key === 'Escape') {
                        e.preventDefault();
                        e.stopPropagation();
                        finish(false)
                    }
                };
                document.addEventListener('keydown', onKey, true);
                cn.onclick = () => finish(false);
                root.addEventListener('pointerdown', e => {
                    if (e.target === root) finish(false)
                });
                root.querySelector('form').onsubmit = async e => {
                    e.preventDefault();
                    if (!inp.value) {
                        err.textContent = tr('Wrong password');
                        inp.focus();
                        return
                    }
                    err.textContent = '';
                    ok.disabled = cn.disabled = true;
                    try {
                        await A.changeName(newName, inp.value);
                        finish(true)
                    } catch (x) {
                        ok.disabled = cn.disabled = false;
                        const c = x && x.code;
                        err.textContent = tr(c === 'wrong' ? 'Wrong password' : c === 'taken' ? 'This username is already taken' : c === 'net' ? 'Cannot reach the server' : 'Something went wrong, try again');
                        if (c === 'wrong') {
                            inp.value = '';
                            inp.focus()
                        }
                    }
                };
                setTimeout(() => inp.focus({
                    preventScroll: true
                }), 240)
            });
            const commitName = async () => {
                const A = acct();
                if (!A) return;
                const inp = $('#nameIn'),
                    v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 24),
                    cur = A.profile.name;
                if (v === cur) {
                    inp.value = cur;
                    return
                }
                if (v.length < 2) {
                    inp.value = cur;
                    toast(tr('Username is too short'));
                    return
                }
                let ok = false;
                if (A.needsPassword()) ok = await askPassword(v);
                else {
                    try {
                        await A.changeName(v, '');
                        ok = true
                    } catch (x) {
                        toast(tr(x && x.code === 'taken' ? 'This username is already taken' : 'Something went wrong, try again'))
                    }
                }
                inp.value = ok ? v : cur;
                if (ok) {
                    S.name = v;
                    save();
                    syncProfile();
                    SFX.add();
                    toast(tr('Username updated'))
                }
            };
            $('#nameIn').oninput = e => {
                if (acct()) return;
                S.name = e.target.value.slice(0, 24);
                syncProfile();
                save()
            };
            $('#nameIn').onchange = commitName;
            $('#nameIn').onkeydown = e => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    e.target.blur()
                }
            };
            {
                const openCropper = file => new Promise(resolve => {
                    const url = URL.createObjectURL(file),
                        im = new Image();
                    im.onerror = () => {
                        URL.revokeObjectURL(url);
                        resolve(null)
                    };
                    im.onload = () => {
                        const W = im.naturalWidth,
                            H = im.naturalHeight,
                            M = 22,
                            MAXZ = 5;
                        const root = document.createElement('div');
                        root.className = 'nx-crop';
                        root.setAttribute('role', 'dialog');
                        root.setAttribute('aria-modal', 'true');
                        root.setAttribute('aria-label', tr('Crop photo'));
                        root.innerHTML = '<div class="nx-crop-card"><div class="nx-crop-hd"><b></b><button type="button" class="nx-crop-x" aria-label="' + tr('Cancel') + '"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="nx-crop-stage"><img alt="" draggable="false"><div class="nx-crop-mask"></div></div><div class="nx-crop-zoom"><button type="button" data-z="-1" aria-label="-">−</button><input type="range" min="0" max="100" step="0.5" value="0" aria-label="' + tr('Zoom') + '"><button type="button" data-z="1" aria-label="+">+</button></div><p class="nx-crop-hint"></p><div class="nx-crop-ft"><button type="button" class="btn ghost" data-a="cancel"></button><button type="button" class="btn" data-a="save"></button></div></div>';
                        root.querySelector('.nx-crop-hd b').textContent = tr('Crop photo');
                        root.querySelector('.nx-crop-hint').textContent = tr('Drag to reposition, scroll or pinch to zoom');
                        root.querySelector('[data-a="cancel"]').textContent = tr('Cancel');
                        root.querySelector('[data-a="save"]').textContent = tr('Save');
                        const stage = root.querySelector('.nx-crop-stage'),
                            img = root.querySelector('img'),
                            mask = root.querySelector('.nx-crop-mask'),
                            rng = root.querySelector('input');
                        img.src = url;
                        let SZ = 0,
                            C = 0,
                            minS = 1,
                            sc = 1,
                            tx = 0,
                            ty = 0,
                            closed = false;
                        const ptrs = new Map();
                        let last = null;
                        const clamp = () => {
                            const mx = Math.max(0, (W * sc - C) / 2),
                                my = Math.max(0, (H * sc - C) / 2);
                            tx = Math.min(mx, Math.max(-mx, tx));
                            ty = Math.min(my, Math.max(-my, ty))
                        };
                        const paint = () => {
                            img.style.width = W * sc + 'px';
                            img.style.height = H * sc + 'px';
                            img.style.transform = 'translate(-50%,-50%) translate(' + tx + 'px,' + ty + 'px)';
                            const v = (sc / minS - 1) / (MAXZ - 1) * 100;
                            rng.value = v;
                            rng.style.setProperty('--p', v + '%')
                        };
                        const zoomTo = (ns, px, py) => {
                            ns = Math.min(minS * MAXZ, Math.max(minS, ns));
                            const k = ns / sc;
                            tx = px - (px - tx) * k;
                            ty = py - (py - ty) * k;
                            sc = ns;
                            clamp();
                            paint()
                        };
                        const layout = keep => {
                            const vw = window.innerWidth,
                                vh = window.visualViewport ? window.visualViewport.height : window.innerHeight,
                                land = vw > vh && vh < 560;
                            SZ = land ? Math.max(150, Math.min(340, vh - 56)) : Math.max(150, Math.min(340, vw - 68, vh - 270));
                            C = SZ - M * 2;
                            stage.style.width = stage.style.height = SZ + 'px';
                            mask.style.left = mask.style.top = M + 'px';
                            mask.style.width = mask.style.height = C + 'px';
                            const prev = minS;
                            minS = C / Math.min(W, H);
                            sc = keep ? Math.max(minS, sc / prev * minS) : minS;
                            if (!keep) {
                                tx = 0;
                                ty = 0
                            }
                            clamp();
                            paint()
                        };
                        const prevOverflow = document.body.style.overflow;
                        document.body.style.overflow = 'hidden';
                        document.body.appendChild(root);
                        layout(false);
                        requestAnimationFrame(() => root.classList.add('in'));
                        const finish = out => {
                            if (closed) return;
                            closed = true;
                            window.removeEventListener('resize', onResize);
                            document.removeEventListener('keydown', onKey, true);
                            document.body.style.overflow = prevOverflow;
                            root.classList.remove('in');
                            setTimeout(() => root.remove(), 220);
                            URL.revokeObjectURL(url);
                            resolve(out)
                        };
                        const commit = () => {
                            try {
                                const N = 256,
                                    c = document.createElement('canvas');
                                c.width = c.height = N;
                                const x = c.getContext('2d'),
                                    sw = C / sc,
                                    sx = W / 2 + (-C / 2 - tx) / sc,
                                    sy = H / 2 + (-C / 2 - ty) / sc;
                                x.fillStyle = '#fff';
                                x.fillRect(0, 0, N, N);
                                x.imageSmoothingQuality = 'high';
                                x.drawImage(im, sx, sy, sw, sw, 0, 0, N, N);
                                finish(c.toDataURL('image/jpeg', .88))
                            } catch (err) {
                                finish(null)
                            }
                        };
                        const onResize = () => layout(true);
                        const onKey = e => {
                            if (e.key === 'Escape') {
                                e.preventDefault();
                                e.stopPropagation();
                                finish(null)
                            } else if (e.key === 'Enter' && !(e.target && e.target.closest && e.target.closest('button'))) {
                                e.preventDefault();
                                commit()
                            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') {
                                if (e.target === rng) return;
                                e.preventDefault();
                                tx += e.key === 'ArrowLeft' ? 10 : e.key === 'ArrowRight' ? -10 : 0;
                                ty += e.key === 'ArrowUp' ? 10 : e.key === 'ArrowDown' ? -10 : 0;
                                clamp();
                                paint()
                            } else if (e.key === '+' || e.key === '=') {
                                zoomTo(sc * 1.1, 0, 0)
                            } else if (e.key === '-') {
                                zoomTo(sc / 1.1, 0, 0)
                            }
                        };
                        window.addEventListener('resize', onResize);
                        document.addEventListener('keydown', onKey, true);
                        const rel = e => {
                            const r = stage.getBoundingClientRect();
                            return [e.clientX - r.left - SZ / 2, e.clientY - r.top - SZ / 2]
                        };
                        stage.addEventListener('pointerdown', e => {
                            stage.setPointerCapture(e.pointerId);
                            ptrs.set(e.pointerId, [e.clientX, e.clientY]);
                            stage.classList.add('drag');
                            last = null
                        });
                        stage.addEventListener('pointermove', e => {
                            if (!ptrs.has(e.pointerId)) return;
                            const old = ptrs.get(e.pointerId);
                            ptrs.set(e.pointerId, [e.clientX, e.clientY]);
                            if (ptrs.size === 2) {
                                const a = [...ptrs.values()],
                                    d = Math.hypot(a[0][0] - a[1][0], a[0][1] - a[1][1]);
                                if (last) {
                                    const r = stage.getBoundingClientRect(),
                                        cx = (a[0][0] + a[1][0]) / 2 - r.left - SZ / 2,
                                        cy = (a[0][1] + a[1][1]) / 2 - r.top - SZ / 2;
                                    zoomTo(sc * d / last, cx, cy)
                                }
                                last = d
                            } else if (ptrs.size === 1) {
                                tx += e.clientX - old[0];
                                ty += e.clientY - old[1];
                                clamp();
                                paint()
                            }
                        });
                        const up = e => {
                            ptrs.delete(e.pointerId);
                            last = null;
                            if (!ptrs.size) stage.classList.remove('drag')
                        };
                        stage.addEventListener('pointerup', up);
                        stage.addEventListener('pointercancel', up);
                        stage.addEventListener('wheel', e => {
                            e.preventDefault();
                            const [px, py] = rel(e);
                            zoomTo(sc * Math.exp(-e.deltaY * .0016), px, py)
                        }, {
                            passive: false
                        });
                        rng.addEventListener('input', () => {
                            zoomTo(minS * (1 + (MAXZ - 1) * rng.value / 100), 0, 0)
                        });
                        root.querySelectorAll('[data-z]').forEach(b => b.addEventListener('click', () => zoomTo(sc * (+b.dataset.z > 0 ? 1.2 : 1 / 1.2), 0, 0)));
                        root.querySelector('[data-a="save"]').addEventListener('click', commit);
                        root.querySelector('[data-a="cancel"]').addEventListener('click', () => finish(null));
                        root.querySelector('.nx-crop-x').addEventListener('click', () => finish(null));
                        root.addEventListener('pointerdown', e => {
                            if (e.target === root) finish(null)
                        });
                        root.querySelector('[data-a="save"]').focus()
                    };
                    im.src = url
                });
                const af = $('#avFile');
                if (af) af.onchange = async e => {
                    const f = e.target.files && e.target.files[0];
                    e.target.value = '';
                    if (!f) return;
                    if (!/^image\//.test(f.type)) {
                        toast(tr('Please choose an image file'));
                        return
                    }
                    const out = await openCropper(f);
                    if (out === null) return;
                    if (!out) {
                        toast(tr('Please choose an image file'));
                        return
                    }
                    S.avatar = out;
                    save();
                    syncProfile();
                    SFX.add();
                    toast(tr('Photo updated'))
                };
                const ad = $('#avDel');
                if (ad) ad.onclick = () => {
                    delete S.avatar;
                    save();
                    syncProfile();
                    SFX.tap();
                    toast(tr('Photo removed'))
                }
            }
            try {
                matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
                    if (!S.themeUser) {
                        S.theme = e.matches ? 'dark' : 'light';
                        theme();
                        save();
                        render()
                    }
                })
            } catch (x) {}
            $('#langSel').onchange = e => {
                S.lang = e.target.value;
                lang();
                render();
                save()
            };
            $('#vol').oninput = e => {
                S.vol = +e.target.value;
                save()
            };
            $('#vol').onchange = () => SFX.tap();
            window.NEXA_MEM = window.NEXA_MEM || new Map();
            const NXSTORE = window.NXSTORE = (() => {
                const CH = 64 * 1024 * 1024,
                    MEM = window.NEXA_MEM;
                let dbp = null;
                const open = () => new Promise((ok, no) => {
                    const r = indexedDB.open('nexa-lib', 1);
                    r.onupgradeneeded = () => r.result.createObjectStore('f');
                    r.onsuccess = () => ok(r.result);
                    r.onerror = () => no(r.error);
                    r.onblocked = () => no(new Error('IndexedDB blocked'))
                });
                const db = () => dbp || (dbp = Promise.race([open(), new Promise((_, no) => setTimeout(() => no(new Error('Browser storage did not respond')), 20000))]).catch(e => {
                    dbp = null;
                    throw e
                }));
                const tx = (d, mode, fn) => new Promise((ok, no) => {
                    let res, t;
                    try {
                        t = d.transaction('f', mode);
                        const r = fn(t.objectStore('f'));
                        if (r && 'onsuccess' in r) r.onsuccess = () => {
                            res = r.result
                        }
                    } catch (e) {
                        return no(e)
                    }
                    t.oncomplete = () => ok(res);
                    t.onerror = t.onabort = () => no(t.error || new Error('Storage write aborted'))
                });
                async function del(k) {
                    MEM.delete(k);
                    try {
                        const d = await db();
                        const v = await tx(d, 'readonly', s => s.get(k)).catch(() => null);
                        await tx(d, 'readwrite', s => {
                            if (v && v.nx)
                                for (let i = 0; i < v.n; i++) s.delete(k + ':' + i);
                            s.delete(k)
                        })
                    } catch (e) {}
                }
                async function put(k, f, onProg) {
                    MEM.set(k, f);
                    try {
                        navigator.storage && navigator.storage.persist && navigator.storage.persist()
                    } catch (e) {}
                    try {
                        if (navigator.storage && navigator.storage.estimate) {
                            const e = await navigator.storage.estimate();
                            if (e && e.quota && e.quota - (e.usage || 0) < f.size * 1.02) throw new Error('Not enough free storage')
                        }
                    } catch (e) {
                        if (/free storage/.test(e.message)) throw e
                    }
                    const d = await db();
                    await del(k);
                    MEM.set(k, f);
                    try {
                        if (f.size <= CH) {
                            await tx(d, 'readwrite', s => s.put(f, k));
                            onProg && onProg(1);
                            return
                        }
                        const n = Math.ceil(f.size / CH);
                        for (let i = 0; i < n; i++) {
                            await tx(d, 'readwrite', s => s.put(f.slice(i * CH, Math.min(f.size, (i + 1) * CH), f.type || 'application/pdf'), k + ':' + i));
                            onProg && onProg((i + 1) / n)
                        }
                        await tx(d, 'readwrite', s => s.put({
                            nx: 2,
                            n,
                            size: f.size,
                            type: f.type || 'application/pdf',
                            name: f.name,
                            lm: f.lastModified || 0
                        }, k))
                    } catch (e) {
                        const keep = MEM.get(k);
                        await del(k);
                        MEM.set(k, keep);
                        throw e
                    }
                }
                async function get(k, onProg) {
                    if (MEM.has(k)) {
                        onProg && onProg(1);
                        return MEM.get(k)
                    }
                    const d = await db(),
                        v = await tx(d, 'readonly', s => s.get(k));
                    if (!v || v instanceof Blob || !v.nx) {
                        onProg && onProg(1);
                        return v
                    }
                    const parts = [];
                    for (let i = 0; i < v.n; i++) {
                        const c = await tx(d, 'readonly', s => s.get(k + ':' + i));
                        if (!c) throw new Error('Missing stored part');
                        parts.push(c);
                        onProg && onProg((i + 1) / v.n)
                    }
                    return new File(parts, v.name || 'book.pdf', {
                        type: v.type || 'application/pdf',
                        lastModified: v.lm || 0
                    })
                }
                return {
                    put,
                    get,
                    del,
                    raw: {
                        put: (k, v) => db().then(d => tx(d, 'readwrite', st => st.put(v, k))),
                        get: k => db().then(d => tx(d, 'readonly', st => st.get(k))),
                        del: k => db().then(d => tx(d, 'readwrite', st => st.delete(k)))
                    }
                }
            })();
            const idbPut = (k, v, p) => NXSTORE.put(k, v, p);
            const idbDel = k => NXSTORE.del(k);
            function delBook(id) {
                S.books = S.books.filter(b => b.id !== id);
                idbDel(id);
                NXSTORE.raw.del('ann:' + id).catch(() => {});
                try {
                    localStorage.removeItem('nexa.pdf.ann.v3.' + id)
                } catch (x) {}
                SFX.tap();
                save();
                render()
            }
            $('#bs').onchange = e => {
                $('#bsn').hidden = e.target.value !== '__new'
            };
            const isPdf = async f => {
                if (!f) return false;
                if (!(/\.pdf$/i.test(f.name) || f.type === 'application/pdf')) return false;
                try {
                    const h = new Uint8Array(await f.slice(0, 1024).arrayBuffer());
                    for (let i = 0; i < h.length - 4; i++)
                        if (h[i] === 37 && h[i + 1] === 80 && h[i + 2] === 68 && h[i + 3] === 70 && h[i + 4] === 45) return true
                } catch (x) {}
                return false
            };
            $('#bf').onchange = async e => {
                const f = e.target.files[0];
                if (f && !(await isPdf(f))) {
                    e.target.value = '';
                    toast(tr('Only valid PDF files are supported'));
                    return
                }
                if (f && !$('#bt').value) $('#bt').value = f.name.replace(/\.[^.]+$/, '')
            };
            const hx = h => [1, 3, 5].map(i => parseInt(String(h).slice(i, i + 2), 16) || 0);
            const mixc = (a, b, k) => {
                const A = hx(a),
                    B = hx(b);
                return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('')
            };
            const lumc = h => {
                const [r, g, b] = hx(h);
                return (.299 * r + .587 * g + .114 * b) / 255
            };

            function coverImg(b) {
                if (b.ci && /^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/.test(b.ci)) return {
                    c: ' img',
                    s: ";background-image:url('" + b.ci + "')"
                };
                return {
                    c: '',
                    s: ''
                }
            }

            function coverGrad(b) {
                if (b.cc && /^#[0-9a-f]{6}$/i.test(b.cc)) {
                    let base = b.cc;
                    if (lumc(base) > .6) base = mixc(base, '#000000', .4);
                    return [base, mixc(base, '#ffffff', .36)]
                }
                return PAL[b.c % PAL.length]
            }

            function paintPick(box, cur, onPick) {
                box.innerHTML = '';
                const mk = (cls, c, title) => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'cp-chip' + cls;
                    if (c) b.style.background = c;
                    b.title = title;
                    return b
                };
                const auto = mk(cur ? ' auto' : ' auto on', null, tr('Auto'));
                auto.onclick = () => onPick(null, false);
                box.appendChild(auto);
                ['#c4503f', '#2e6fa5', '#111827', '#1f8f7c', '#c2892f'].forEach(c => {
                    const b = mk(cur && cur.toLowerCase() === c ? ' on' : '', c, c);
                    b.onclick = () => onPick(c, false);
                    box.appendChild(b)
                });
                const inp = document.createElement('input');
                inp.type = 'color';
                inp.className = 'cp-input';
                inp.value = cur && /^#[0-9a-f]{6}$/i.test(cur) ? cur : '#2e6fa5';
                inp.title = tr('Custom colour');
                inp.oninput = () => {
                    box.querySelectorAll('.cp-chip.on').forEach(x => x.classList.remove('on'));
                    onPick(inp.value, true)
                };
                box.appendChild(inp)
            }

            function confirmDlg(o) {
                return new Promise(res => {
                    const prev = document.activeElement,
                        m = document.createElement('div');
                    m.className = 'nx-modal';
                    m.innerHTML = '<div class="nx-dlg" role="alertdialog" aria-modal="true"><h3></h3><p></p><div class="nx-act"><button type="button" class="btn ghost" data-r="0"></button><button type="button" class="btn" data-r="1"></button></div></div>';
                    m.querySelector('h3').textContent = o.title;
                    m.querySelector('p').textContent = o.msg;
                    const [bc, bo] = m.querySelectorAll('button');
                    bc.textContent = o.cancel || tr('Cancel');
                    bo.textContent = o.ok || 'OK';
                    if (o.danger) bo.classList.add('danger');
                    const done = v => {
                        document.removeEventListener('keydown', kd, true);
                        m.classList.add('out');
                        setTimeout(() => {
                            m.remove();
                            try {
                                prev && prev.focus && prev.focus()
                            } catch (e) {}
                        }, 150);
                        res(v)
                    };
                    const kd = e => {
                        if (e.key === 'Escape') {
                            e.preventDefault();
                            e.stopPropagation();
                            done(false)
                        }
                    };
                    m.addEventListener('click', e => {
                        if (e.target === m) done(false);
                        const b = e.target.closest('button[data-r]');
                        if (b) done(b.dataset.r === '1')
                    });
                    document.addEventListener('keydown', kd, true);
                    document.body.appendChild(m);
                    bc.focus()
                })
            }
            window.NX_confirm = confirmDlg;
            window.__coverPick = null;
            const recolorPop = document.createElement('div');
            recolorPop.className = 'recolor-pop';
            recolorPop.hidden = true;
            document.body.appendChild(recolorPop);
            let recolorId = null;
            const closePop = () => {
                recolorPop.hidden = true;
                recolorId = null
            };
            $('#lib').addEventListener('click', e => {
                const bt = e.target.closest('[data-recolor]');
                if (!bt) return;
                e.stopPropagation();
                const id = +bt.dataset.recolor;
                if (recolorId === id && !recolorPop.hidden) {
                    closePop();
                    return
                }
                const b = S.books.find(x => x.id === id);
                if (!b) return;
                recolorId = id;
                paintPick(recolorPop, b.cc || null, (c, live) => {
                    b.cc = c || undefined;
                    save();
                    render();
                    if (!live) closePop()
                });
                recolorPop.hidden = false;
                const r = bt.getBoundingClientRect(),
                    w = recolorPop.offsetWidth,
                    h = recolorPop.offsetHeight;
                recolorPop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
                recolorPop.style.top = (r.bottom + h + 12 > innerHeight ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px'
            });
            $('#subj').addEventListener('keydown', e => {
                const c = e.target.closest('.chip-has');
                if (c && c === e.target && (e.key === 'Enter' || e.key === ' ')) {
                    e.preventDefault();
                    c.click()
                }
            });
            window.__coverFile = false;
            $('#cpFile').onclick = e => {
                e.stopPropagation();
                window.__coverFile = !window.__coverFile;
                e.currentTarget.classList.toggle('on', window.__coverFile);
                e.currentTarget.setAttribute('aria-pressed', window.__coverFile)
            };
            $('#cpPick').onclick = e => {
                e.stopPropagation();
                closePop();
                if (window.NexaColor) NexaColor.open($('#cpIn'))
            };
            $('#cpIn').addEventListener('input', e => {
                const c = e.target.value;
                window.__coverPick = c;
                const b = $('#cpPick');
                b.style.background = c;
                b.classList.add('has')
            });
            document.addEventListener('click', e => {
                if (!recolorPop.hidden && !recolorPop.contains(e.target) && !e.target.closest('[data-recolor]') && !e.target.closest('#cpPick')) closePop()
            });
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape') closePop()
            });
            let adding = false;
            $('#bkF').onsubmit = async e => {
                e.preventDefault();
                if (adding) return;
                adding = true;
                const sb = $('#bkF button[type=submit]');
                sb.disabled = true;
                try {
                    await addBookRun()
                } finally {
                    adding = false;
                    sb.disabled = false
                }
            };
            NXSORT($('#lib'), '.book', '.x,.rc-btn,.open-btn', () => {
                const ids = [...$('#lib').querySelectorAll('.book .cover')].map(c => +c.dataset.open),
                    shown = new Set(ids),
                    byId = new Map(S.books.map(b => [b.id, b]));
                let i = 0;
                S.books = S.books.map(b => shown.has(b.id) ? byId.get(ids[i++]) : b);
                save();
                render()
            });
            $('#bs').addEventListener('change', () => $('#bs').classList.remove('need'));
            const addBookRun = async () => {
                const t = $('#bt').value.trim();
                let s = $('#bs').value;
                if (!t) return;
                if (s === '') {
                    $('#bs').classList.add('need');
                    $('#bs').focus();
                    toast(tr('Please choose a subject'));
                    return
                }
                {
                    const f0 = $('#bf').files[0];
                    if (!f0) {
                        toast(tr('Please choose a PDF file'));
                        return
                    }
                    if (!(await isPdf(f0))) {
                        toast(tr('Only valid PDF files are supported'));
                        return
                    }
                }
                if (s === '__new') {
                    s = $('#bsn').value.trim();
                    if (!s) return;
                    if (!S.subjects.includes(s)) S.subjects.push(s)
                }
                const f = $('#bf').files[0],
                    b = {
                        id: S.nid++,
                        t,
                        s,
                        fn: f ? f.name : '',
                        ty: 'PDF',
                        cc: window.__coverPick || undefined,
                        size: f ? f.size : 0
                    };
                const bprog = (p, txt) => {
                    const l = $('#bkF button[type=submit]').firstElementChild;
                    if (l) l.textContent = tr(txt || 'Saving…') + ' ' + Math.round(p * 100) + '%'
                };
                if (f) bprog(0, 'Preparing…');
                if (window.__coverFile && f) {
                    try {
                        b.ci = await window.NXLIB.cover(f)
                    } catch (x) {
                        console.warn(x)
                    }
                }
                let mem = false;
                if (f) {
                    let ok = true;
                    {
                        const sb = $('#bkF button[type=submit]'),
                            lb = sb.firstElementChild;
                        sb.disabled = true;
                        bprog(0);
                        try {
                            await idbPut(b.id, f, p => bprog(p))
                        } catch (x) {
                            console.warn('store failed', x);
                            mem = NEXA_MEM.has(b.id);
                            ok = mem
                        }
                        sb.disabled = false;
                        if (lb) lb.textContent = tr('Add book')
                    }
                    if (!ok) {
                        toast(tr('Couldn’t store the file'));
                        b.fn = '';
                        b.ty = '';
                        b.size = 0
                    }
                }
                S.books.push(b);
                $('#bt').value = '';
                $('#bf').value = '';
                $('#bsn').value = '';
                $('#bsn').hidden = true;
                SFX.add();
                if (!(f && !b.fn)) toast(tr(mem ? 'Book added (kept until you close this page)' : 'Book added'));
                save();
                subj = s;
                render();
                const chip = $$('#subj .chip').find(c => c.dataset.s === s);
                if (chip) chip.scrollIntoView({
                    block: 'nearest',
                    inline: 'nearest'
                });
                $('#bs').value = s;
                window.__coverFile = false;
                $('#cpFile').classList.remove('on');
                $('#cpFile').setAttribute('aria-pressed', 'false');
                window.__coverPick = null;
                $('#cpPick').style.background = '';
                $('#cpPick').classList.remove('has');
                closePop();
                setTimeout(() => {
                    const o = document.querySelector('[data-open="' + b.id + '"]');
                    if (o) {
                        o.closest('.book').classList.add('fresh');
                        o.scrollIntoView({
                            block: 'nearest',
                            behavior: 'smooth'
                        })
                    }
                }, 60)
            };
            S.notes = S.notes || [];
            S.tt = S.tt || [];
            {
                let mx = S.tasks.reduce((m, x) => Math.max(m, x.no || 0), 0);
                S.tasks.slice().sort((a, b) => a.id - b.id).forEach(x => {
                    if (!x.no) x.no = ++mx
                })
            }
            S.notif = S.notif || [];
            S.nfired = S.nfired || {};
            const isAr = () => S.lang === 'ar',
                loc = () => isAr() ? 'ar-EG' : 'en';
            const cl = (c, d) => /^#[0-9a-f]{6}$/i.test(c) ? c : d;
            const FONTS = [
                ['Alexandria', "Alexandria,Manrope,sans-serif"],
                ['Manrope', "Manrope,Alexandria,sans-serif"],
                ['Cairo', "Cairo,Alexandria,sans-serif"],
                ['Amiri', "Amiri,Georgia,serif"],
                ['Playfair Display', "'Playfair Display',Georgia,serif"],
                ['Caveat', "Caveat,'Comic Sans MS',cursive"],
                ['Space Mono', "'Space Mono',ui-monospace,monospace"],
                ['تجوال · Tajawal', "Tajawal,Cairo,sans-serif"],
                ['المراعي · Almarai', "Almarai,Cairo,sans-serif"],
                ['نسخ · Noto Naskh', "'Noto Naskh Arabic',Amiri,serif"],
                ['كوفي · Reem Kufi', "'Reem Kufi',Cairo,sans-serif"],
                ['المسيري · El Messiri', "'El Messiri',Cairo,sans-serif"],
                ['لطيف · Lateef', "Lateef,Amiri,serif"],
                ['شهرزاد · Scheherazade', "'Scheherazade New',Amiri,serif"],
                ['رقعة · Aref Ruqaa', "'Aref Ruqaa',Amiri,serif"],
                ['تشانغا · Changa', "Changa,Cairo,sans-serif"],
                ['ليمونادا · Lemonada', "Lemonada,Cairo,sans-serif"],
                ['هرمتان · Harmattan', "Harmattan,Cairo,sans-serif"],
                ['ماركازي · Markazi', "'Markazi Text',Amiri,serif"],
                ['نوتو كوفي · Noto Kufi', "'Noto Kufi Arabic',Cairo,sans-serif"],
                ['رقاص · Rakkas', "Rakkas,Cairo,sans-serif"],
                ['مادة · Mada', "Mada,Cairo,sans-serif"],
                ['ريدكس · Readex', "'Readex Pro',Cairo,sans-serif"]
            ];
            const TBG = ['', '#ef4444', '#2563eb', '#000000', '#ffffff', '#fde68a'];
            const INK = ['#ef4444', '#2563eb', '#000000', '#ffffff', '#16a34a'];
            const INK_DEF = '#1c3a33',
                PAPER_DEF = '#fff3b0';
            const PAPER = ['#ef4444', '#2563eb', '#000000', '#ffffff', '#fff3b0'];
            const TTC = ['#5fc2a4', '#6aa7e0', '#f6c453', '#ef8a8a', '#b78be0', '#ff9a4d', '#4fc3dc', '#f48fb1', '#8bc34a', '#9aa7b2'];

            function swatches(box, list, cur, onPick) {
                box.innerHTML = '';
                list.forEach(c => {
                    const b = document.createElement('button');
                    b.type = 'button';
                    b.className = 'nt-dot' + ((cur || '').toLowerCase() === c ? ' on' : '') + (c === '' ? ' none' : '');
                    b.style.setProperty('--c', c || 'transparent');
                    b.setAttribute('aria-label', c || tr('None'));
                    b.onclick = () => {
                        onPick(c, false);
                        SFX.tap()
                    };
                    box.appendChild(b)
                });
                const i = document.createElement('input');
                i.type = 'color';
                i.className = 'nt-col';
                i.value = cl(cur, '#888888');
                i.setAttribute('aria-label', tr('Custom colour'));
                i.oninput = () => {
                    box.querySelectorAll('.nt-dot.on').forEach(x => x.classList.remove('on'));
                    onPick(i.value, true)
                };
                box.appendChild(i)
            }
            function closeSys(go) {
                try {
                    const tag = 'nexa-' + ((go && (go.k || 'x')) || 'x') + '-' + ((go && go.id) || (go && go.tasks ? 'tasks' : 'd'));
                    navigator.serviceWorker.getRegistration().then(r => r && r.getNotifications({
                        tag
                    }).then(l => l.forEach(n => n.close()))).catch(() => {})
                } catch (e) {}
            }

            function taskBanner(msg, go, nid) {
                let box = document.getElementById('nx-banners');
                if (!box) {
                    box = document.createElement('div');
                    box.id = 'nx-banners';
                    box.setAttribute('role', 'region');
                    box.setAttribute('aria-live', 'polite');
                    document.body.appendChild(box)
                }
                const b = document.createElement('div');
                b.className = 'nx-banner';
                if (nid != null) b.dataset.nid = String(nid);
                const t = document.createElement('span');
                t.className = 'nx-b-t';
                t.textContent = msg;
                const x = document.createElement('button');
                x.type = 'button';
                x.className = 'nx-b-x';
                x.innerHTML = ic('x');
                x.setAttribute('aria-label', tr('Hide'));
                x.title = tr('Hide');
                let moved = false;
                const dismiss = () => {
                    if (b.dataset.gone) return;
                    b.dataset.gone = '1';
                    b.style.pointerEvents = 'none';
                    b.style.transition = 'opacity .18s, transform .18s';
                    b.style.opacity = '0';
                    if (!b.style.transform) b.style.transform = 'translateY(-8px)';
                    setTimeout(() => b.remove(), 190);
                    closeSys(go)
                };
                x.onclick = e => {
                    e.stopPropagation();
                    dismiss()
                };
                b.addEventListener('pointerdown', e => {
                    if (e.target.closest('.nx-b-x') || (e.pointerType === 'mouse' && e.button !== 0)) return;
                    const sx = e.clientX,
                        sy = e.clientY;
                    let dx = 0,
                        dy = 0;
                    moved = false;
                    const mv = ev => {
                        dx = ev.clientX - sx;
                        dy = ev.clientY - sy;
                        if (Math.abs(dx) > 8 || Math.abs(dy) > 8) moved = true;
                        if (!moved) return;
                        b.style.transition = 'none';
                        b.style.transform = `translate(${dx}px, ${Math.min(0, dy)}px)`;
                        b.style.opacity = String(Math.max(.25, 1 - Math.abs(dx) / 260 - Math.max(0, -dy) / 140))
                    };
                    const up = () => {
                        window.removeEventListener('pointermove', mv);
                        window.removeEventListener('pointerup', up);
                        window.removeEventListener('pointercancel', up);
                        if (Math.abs(dx) > 90 || dy < -45) dismiss();
                        else {
                            b.style.transition = 'opacity .18s, transform .18s';
                            b.style.transform = '';
                            b.style.opacity = '';
                            setTimeout(() => {
                                moved = false
                            }, 0)
                        }
                    };
                    window.addEventListener('pointermove', mv);
                    window.addEventListener('pointerup', up);
                    window.addEventListener('pointercancel', up)
                });
                if (go) {
                    t.style.cursor = 'pointer';
                    t.setAttribute('role', 'button');
                    t.tabIndex = 0;
                    t.onclick = () => {
                        if (moved) return;
                        goNotif(go);
                        dismiss()
                    };
                    t.onkeydown = e => {
                        if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            t.click()
                        }
                    }
                }
                b.append(t, x);
                box.appendChild(b)
            }
            function bigToast(t) {
                let e = document.getElementById('nx-save-toast');
                if (!e) {
                    e = document.createElement('div');
                    e.id = 'nx-save-toast';
                    e.setAttribute('role', 'status');
                    e.setAttribute('aria-live', 'polite');
                    document.body.appendChild(e)
                }
                e.textContent = t;
                e.classList.remove('on');
                void e.offsetWidth;
                e.classList.add('on');
                clearTimeout(bigToast.t);
                bigToast.t = setTimeout(() => e.classList.remove('on'), 2600)
            }

            const ne = {
                id: null,
                tc: INK_DEF,
                pc: PAPER_DEF,
                font: 0,
                size: 18,
                b: 0,
                i: 0,
                u: 0,
                al: 'start',
                pin: 0,
                T: null,
                tgt: 'b'
            };
            const defT = n => ({
                font: n.font | 0,
                size: Math.min(60, Math.round((n.size || 18) * 1.45)),
                b: 1,
                i: 0,
                u: 0,
                al: n.al || 'start',
                tc: n.tc || INK_DEF,
                bg: ''
            });
            const tOf = n => Object.assign(defT(n), n.T || {});
            const cur = () => ne.tgt === 't' ? ne.T : ne;
            const nxEpoch = () => window.NXCLOCK ? NXCLOCK.now() : Date.now();
            const fmtD = ts => {
                const clk = window.NXCLOCK,
                    d = clk ? clk.date(ts) : new Date(ts),
                    n = clk ? clk.date() : new Date();
                return d.toDateString() === n.toDateString() ? d.toLocaleTimeString(loc(), {
                    hour: '2-digit',
                    minute: '2-digit'
                }) : d.toLocaleDateString(loc(), {
                    day: 'numeric',
                    month: 'short',
                    year: d.getFullYear() === n.getFullYear() ? undefined : 'numeric'
                })
            };
            const RTLRX = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/,
                LTRRX = /[A-Za-z\u00C0-\u024F\u0370-\u052F]/;
            const textRtl = t => {
                t = String(t || '');
                for (const ch of t) {
                    if (RTLRX.test(ch)) return true;
                    if (LTRRX.test(ch)) return false
                }
                return document.documentElement.dir === 'rtl'
            };
            const physAl = (al, t) => al === 'left' || al === 'right' || al === 'center' ? al : (al === 'end' ? (textRtl(t) ? 'left' : 'right') : (textRtl(t) ? 'right' : 'left'));
            const tbg = o => o && o.bg ? `background:${cl(o.bg,'transparent')};padding:4px 10px;border-radius:10px;` : '';
            const tx = (o, t) => `color:${cl(o.tc,'#1c3a33')};font-family:${(FONTS[o.font]||FONTS[0])[1]};text-align:${['left','right','center'].includes(o.al)?o.al:physAl(o.al,t)};font-weight:${o.b?700:400};font-style:${o.i?'italic':'normal'};text-decoration:${o.u?'underline':'none'}`;

            function noteCard(n) {
                const body = (n.body || '').trim().split('\n').filter(Boolean).slice(0, 6).join('\n');
                return `<article class="nn-card" tabindex="0" role="button" data-nid="${n.id}" style="background:${cl(n.pc,'#fff3b0')};${tx(n,n.body)}">${n.pin?`<svg class="i nn-pinned"><use href="#i-pin"/></svg>`:''}<h3 dir="auto" style="${tx(tOf(n),n.title)};${tbg(tOf(n))}">${esc(n.title||tr('Untitled'))}</h3><p class="nn-pv" dir="auto">${esc(body)||`<i>${tr('No additional text')}</i>`}</p><small>${fmtD(n.ts)}</small><button type="button" class="nn-dl" data-dl="${n.id}" aria-label="${tr('Download note')}" title="${tr('Download note')}"><svg class="i" viewBox="0 0 24 24"><path d="M12 4v10M7.5 10 12 14.5 16.5 10M5 19h14"/></svg></button></article>`
            }

            function renderNotes() {
                const g = $('#nnGrid');
                if (!g) return;
                const all = S.notes.filter(n => !qv || (n.title + ' ' + n.body).toLowerCase().includes(qv)).slice().sort((a, b) => b.ts - a.ts);
                const pins = all.filter(n => n.pin),
                    rest = all.filter(n => !n.pin);
                $('#nnPin').innerHTML = pins.map(noteCard).join('');
                $('#nnPinLbl').hidden = !pins.length;
                $('#nnAllLbl').hidden = !pins.length || !rest.length;
                g.innerHTML = rest.map(noteCard).join('') || (pins.length ? '' : `<div class="nn-empty"><span>📝</span><p>${tr('No notes yet. Tap + to write your first note.')}</p></div>`);
                const c = S.notes.length;
                $('#nnCount').textContent = c + ' ' + tr(c === 1 ? 'note' : 'notes')
            }
            const fab = document.createElement('button');
            fab.type = 'button';
            fab.className = 'nn-fab';
            fab.id = 'nnNew';
            fab.setAttribute('aria-label', 'New note');
            fab.innerHTML = '<svg class="i"><use href="#i-plus"/></svg>';
            document.body.appendChild(fab);
            const nm = document.createElement('div');
            nm.className = 'nm';
            nm.hidden = true;
            nm.id = 'nm';
            nm.innerHTML = `<div class="nm-card" id="nmCard" role="dialog" aria-modal="true" aria-label="Note">
 <div class="nm-top"><button type="button" class="nm-b nm-back" id="nmBack" aria-label="Back"><svg class="i flip"><use href="#i-cl"/></svg></button><span class="nm-date" id="nmDate"></span><span class="nm-sp"></span><button type="button" class="nm-b" id="nmPin" aria-pressed="false"><svg class="i"><use href="#i-pin"/></svg></button><button type="button" class="nm-b" id="nmDl" aria-label="Download note"><svg class="i" viewBox="0 0 24 24"><path d="M12 4v10M7.5 10 12 14.5 16.5 10M5 19h14"/></svg></button><button type="button" class="nm-b" id="nmDel" aria-label="Delete"><svg class="i"><use href="#i-trash"/></svg></button><button type="button" class="nm-ok" id="nmOk"><svg class="i"><use href="#i-ck"/></svg><span id="nmOkL">Save</span></button></div>
 <div class="nm-body" id="nmBody"><input id="nTitle" maxlength="80" dir="auto"><textarea id="nBody" dir="auto"></textarea></div>
 <div class="nm-pop" id="nmPop" hidden></div>
 <div class="nm-tools" id="nmTools">
  <span class="nm-tgtlab" id="nTgtLab" aria-live="polite"></span>
  <button type="button" class="nm-t nm-font" id="nFontBtn" data-pop="font" aria-label="Font"><span class="nm-fa" id="nFontA">Aa</span><span class="nm-fn" id="nFontN"></span><svg class="i nm-fc" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></svg></button>
  <span class="nm-g"><button type="button" class="nm-t" id="nSm"><b>A</b><small>−</small></button><b class="nm-sz" id="nSizeV">18</b><button type="button" class="nm-t" id="nSp"><b>A</b><small>+</small></button></span>
  <span class="nm-g"><button type="button" class="nm-t" id="nB"><b>B</b></button><button type="button" class="nm-t" id="nI"><i>I</i></button><button type="button" class="nm-t" id="nU"><u>U</u></button></span>
  <span class="nm-g"><button type="button" class="nm-t" data-al="left">⇤</button><button type="button" class="nm-t" data-al="center">≡</button><button type="button" class="nm-t" data-al="right">⇥</button></span>
  <span class="nm-g"><button type="button" class="nm-t nm-c" id="nTxtBtn" data-pop="tc"><b>A</b><i></i></button><button type="button" class="nm-t nm-c" id="nPapBtn" data-pop="pc"><span class="nm-pap"></span></button><button type="button" class="nm-t nm-c" id="nTbgBtn" data-pop="tb" aria-label="Title background" title="Title background"><b style="font-size:13px">T</b><span class="nm-pap nm-tbgdot"></span></button></span>
 </div></div>`;
            document.body.appendChild(nm);
            let nmT = 0,
                nmPopK = '';

            function nmApply() {
                const c = $('#nmCard'),
                    f = FONTS[ne.font] || FONTS[0];
                c.style.background = ne.pc;
                c.style.color = ne.tc;
                {
                    const sl = bg => lumc(cl(bg, '#fff3b0')) > .5 ? ['#0b4fd1', '#6aa5ff'] : ['#ffe14d', '#ffc400'],
                        sb = sl(ne.pc),
                        st2 = sl(ne.T.bg || ne.pc);
                    c.style.setProperty('--nm-sel-fg', sb[0]);
                    c.style.setProperty('--nm-sel-glow', sb[1]);
                    c.style.setProperty('--nm-selt-fg', st2[0]);
                    c.style.setProperty('--nm-selt-glow', st2[1])
                }
                const t = $('#nBody'),
                    h = $('#nTitle'),
                    C = cur();
                t.style.cssText = `${tx(ne,t.value)};font-size:${ne.size}px;color:${cl(ne.tc,'#1c3a33')}!important;-webkit-text-fill-color:${cl(ne.tc,'#1c3a33')};caret-color:${cl(ne.tc,'#1c3a33')}`;
                h.style.cssText = `${tx(ne.T,h.value)};font-size:${ne.T.size}px;background:${ne.T.bg?cl(ne.T.bg,'transparent'):'transparent'};${ne.T.bg?'padding:8px 12px;border-radius:12px;':''}color:${cl(ne.T.tc,'#1c3a33')}!important;-webkit-text-fill-color:${cl(ne.T.tc,'#1c3a33')};caret-color:${cl(ne.T.tc,'#1c3a33')}`;
                $('#nSizeV').textContent = C.size;
                {
                    const fo = FONTS[C.font] || FONTS[0],
                        parts = fo[0].split('·'),
                        fa = $('#nFontA');
                    fa.style.fontFamily = fo[1];
                    $('#nFontN').textContent = (parts[1] || parts[0]).trim();
                    $('#nFontBtn').setAttribute('aria-label', tr('Font') + ': ' + fo[0])
                }
                $('#nB').setAttribute('aria-pressed', !!C.b);
                $('#nI').setAttribute('aria-pressed', !!C.i);
                $('#nU').setAttribute('aria-pressed', !!C.u);
                $$('#nmTools [data-al]').forEach(b => b.setAttribute('aria-pressed', b.dataset.al === physAl(C.al, ne.tgt === 't' ? $('#nTitle').value : $('#nBody').value)));
                $('#nTgtLab').textContent = tr(ne.tgt === 't' ? 'Title' : 'Body');
                $('#nmBody').dataset.tgt = ne.tgt;
                $('#nTgtLab').dataset.tgt = ne.tgt;
                $('#nmPin').setAttribute('aria-pressed', !!ne.pin);
                $('#nmPin').setAttribute('aria-label', tr(ne.pin ? 'Unpin' : 'Pin'));
                $('#nTxtBtn i').style.background = C.tc;
                $('#nPapBtn .nm-pap').style.background = ne.pc;
                {
                    const tb = $('#nTbgBtn');
                    if (tb) {
                        tb.querySelector('.nm-tbgdot').style.background = ne.T.bg || 'transparent';
                        tb.setAttribute('aria-label', tr('Title background'));
                        tb.title = tr('Title background')
                    }
                }
                $('#nTitle').placeholder = tr('Note title');
                $('#nBody').placeholder = tr('Write your note here…');
                $('#nmOkL').textContent = tr('Save')
            }

            function nmCommit() {
                clearTimeout(nmT);
                const t = $('#nTitle').value,
                    b = $('#nBody').value;
                let n = ne.id && S.notes.find(x => x.id === ne.id);
                if (!n) {
                    if (!t.trim() && !b.trim()) return false;
                    n = {
                        id: S.nid++
                    };
                    S.notes.push(n);
                    ne.id = n.id
                }
                Object.assign(n, {
                    title: t,
                    body: b,
                    tc: ne.tc,
                    pc: ne.pc,
                    font: ne.font,
                    size: ne.size,
                    b: ne.b,
                    i: ne.i,
                    u: ne.u,
                    al: ne.al,
                    T: {
                        ...ne.T
                    },
                    pin: ne.pin ? 1 : 0,
                    ts: nxEpoch()
                });
                save();
                renderNotes();
                return true
            }
            const nmSched = () => {
                clearTimeout(nmT);
                nmT = setTimeout(nmCommit, 350)
            };

            function nmCustom(k, btn) {
                const p = $('#nmPop');
                p.hidden = true;
                p.classList.remove('fonts');
                nmPopK = '';
                {
                    const ae = document.activeElement;
                    if (ae && (ae.id === 'nTitle' || ae.id === 'nBody')) ae.blur()
                }
                let inp = $('#nmColIn');
                if (!inp) {
                    inp = document.createElement('input');
                    inp.type = 'color';
                    inp.id = 'nmColIn';
                    inp.tabIndex = -1;
                    inp.setAttribute('aria-hidden', 'true');
                    document.body.appendChild(inp)
                }
                const r = btn.getBoundingClientRect(),
                    o = k === 'tc' ? cur() : ne;
                inp.style.cssText = `position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;opacity:0;pointer-events:none;border:0;padding:0`;
                inp.value = cl(o[k], '#000000');
                inp.oninput = () => {
                    o[k] = inp.value;
                    nmApply();
                    nmSched()
                };
                if (window.NexaColor) NexaColor.open(inp)
            }

            function nmPop(k) {
                const p = $('#nmPop');
                if (!k || nmPopK === k) {
                    p.hidden = true;
                    p.classList.remove('fonts');
                    nmPopK = '';
                    return
                }
                nmPopK = k;
                p.hidden = false;
                p.classList.toggle('fonts', k === 'font');
                if (k === 'font') {
                    const mkF = () => {
                        p.innerHTML = '';
                        FONTS.forEach((f, i) => {
                            const b = document.createElement('button'),
                                parts = f[0].split('·');
                            b.type = 'button';
                            b.className = 'nm-fo' + (cur().font === i ? ' on' : '');
                            b.innerHTML = `<span class="nm-fs" style="font-family:${f[1]}">أبجد Abc</span><small>${esc(parts[parts.length-1].trim())}</small>`;
                            b.onclick = () => {
                                cur().font = i;
                                nmApply();
                                nmSched();
                                SFX.tap();
                                mkF()
                            };
                            p.appendChild(b)
                        });
                        const on = p.querySelector('.on');
                        if (on) on.scrollIntoView({
                            block: 'nearest'
                        })
                    };
                    mkF();
                    return
                }
                const mk = () => {
                    const o = k === 'tc' ? cur() : k === 'tb' ? ne.T : ne;
                    swatches(p, k === 'tc' ? INK : k === 'tb' ? TBG : PAPER, o[k === 'tb' ? 'bg' : k] || '', (c, live) => {
                        o[k === 'tb' ? 'bg' : k] = c;
                        nmApply();
                        nmSched();
                        if (!live) mk()
                    })
                };
                mk()
            }

            function openNote(id) {
                const n = id != null ? S.notes.find(x => x.id === id) : null;
                if (n) {
                    Object.assign(ne, {
                        id: n.id,
                        tc: n.tc,
                        pc: n.pc,
                        font: n.font | 0,
                        size: n.size || 18,
                        b: n.b,
                        i: n.i,
                        u: n.u,
                        al: n.al || 'start',
                        pin: n.pin || 0,
                        tgt: 'b'
                    });
                    ne.T = tOf(n)
                } else {
                    const last = S.notes.slice().sort((a, b) => b.ts - a.ts)[0];
                    Object.assign(ne, {
                        id: null,
                        tc: INK_DEF,
                        pc: last ? last.pc : PAPER_DEF,
                        font: last ? last.font | 0 : 0,
                        size: 18,
                        b: 0,
                        i: 0,
                        u: 0,
                        al: 'start',
                        pin: 0
                    });
                    if (last && last.tc) ne.tc = last.tc;
                    ne.tgt = 'b';
                    ne.T = last ? tOf(last) : defT(ne)
                }
                $('#nTitle').value = n ? n.title : '';
                $('#nBody').value = n ? n.body : '';
                $('#nmDate').textContent = n ? fmtD(n.ts) : fmtD(nxEpoch());
                $('#nmDel').hidden = !n;
                nmPop('');
                nmApply();
                nm.hidden = false;
                document.body.classList.add('nm-open');
                requestAnimationFrame(() => nm.classList.add('in'));
                if (!n) setTimeout(() => $('#nTitle').focus(), 60);
                SFX.tap()
            }

            function closeNote() {
                if (nm.hidden) return;
                const had = nmCommit();
                setTimeout(renderTT);
                const n = ne.id && S.notes.find(x => x.id === ne.id);
                if (n && !n.title.trim() && !n.body.trim()) {
                    S.notes = S.notes.filter(x => x.id !== n.id);
                    save();
                    renderNotes()
                }
                nm.classList.remove('in');
                document.body.classList.remove('nm-open');
                setTimeout(() => {
                    nm.hidden = true
                }, 180);
                nmPop('');
                if (had && (n && (n.title.trim() || n.body.trim()))) {
                    bigToast('✓ ' + tr('Note saved'));
                    SFX.add()
                }
            }
            fab.onclick = () => openNote(null);
            const cardClick = e => {
                const d = e.target.closest('[data-dl]');
                if (d) {
                    e.stopPropagation();
                    const n = S.notes.find(x => x.id === +d.dataset.dl);
                    if (n) downloadNote(n);
                    return
                }
                const c = e.target.closest('[data-nid]');
                if (c) openNote(+c.dataset.nid)
            };
            $('#nnPin').addEventListener('click', cardClick);
            $('#nnGrid').addEventListener('click', cardClick);
            [$('#nnPin'), $('#nnGrid')].forEach(g => g.addEventListener('keydown', e => {
                if (e.target.closest('[data-dl]')) return;
                if (e.key === 'Enter' || e.key === ' ') {
                    const c = e.target.closest('[data-nid]');
                    if (c) {
                        e.preventDefault();
                        openNote(+c.dataset.nid)
                    }
                }
            }));
            $('#nmBack').onclick = $('#nmOk').onclick = closeNote;
            nm.addEventListener('click', e => {
                if (e.target === nm) closeNote()
            });
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape' && !nm.hidden) {
                    closeNote()
                }
            });
            $('#nTitle').oninput = $('#nBody').oninput = () => {
                nmApply();
                nmSched();
                keepCaret()
            };
            $('#nTitle').addEventListener('focus', () => {
                ne.tgt = 't';
                nmPop('');
                nmApply()
            });
            $('#nBody').addEventListener('focus', () => {
                ne.tgt = 'b';
                nmPop('');
                nmApply()
            });
            ['#nmTools', '#nmPop'].forEach(q => $(q).addEventListener('mousedown', e => {
                if (!e.target.closest('input')) e.preventDefault()
            }));
            ['#nmTools', '#nmPop'].forEach(q => $(q).addEventListener('click', () => {
                const a = document.activeElement;
                if (a && (a.id === 'nTitle' || a.id === 'nBody')) a.blur()
            }, true));
            $('#nSm').onclick = () => {
                const c = cur();
                c.size = Math.max(12, c.size - 2);
                nmApply();
                nmSched()
            };
            $('#nSp').onclick = () => {
                const c = cur();
                c.size = Math.min(ne.tgt === 't' ? 60 : 44, c.size + 2);
                nmApply();
                nmSched()
            };
            $('#nB').onclick = () => {
                const c = cur();
                c.b = c.b ? 0 : 1;
                nmApply();
                nmSched()
            };
            $('#nI').onclick = () => {
                const c = cur();
                c.i = c.i ? 0 : 1;
                nmApply();
                nmSched()
            };
            $('#nU').onclick = () => {
                const c = cur();
                c.u = c.u ? 0 : 1;
                nmApply();
                nmSched()
            };
            $$('#nmTools [data-al]').forEach(b => b.onclick = () => {
                cur().al = b.dataset.al;
                nmApply();
                nmSched()
            });
            $$('#nmTools [data-pop]').forEach(b => b.onclick = () => {
                if (b.dataset.pop === 'tc' || b.dataset.pop === 'pc') {
                    nmCustom(b.dataset.pop, b);
                    return
                }
                nmPop(b.dataset.pop);
                if (nmPopK) {
                    const ae = document.activeElement;
                    if (ae && (ae.id === 'nTitle' || ae.id === 'nBody')) ae.blur()
                }
            });
            $('#nmPin').onclick = () => {
                ne.pin = ne.pin ? 0 : 1;
                nmApply();
                nmSched();
                SFX.tap()
            };
            $('#nmDel').onclick = () => {
                const id = ne.id;
                if (!id) return;
                confirmDlg({
                    title: tr('Delete this note?'),
                    msg: '',
                    ok: tr('Delete'),
                    danger: true
                }).then(ok => {
                    if (!ok) return;
                    S.notes = S.notes.filter(x => x.id !== id);
                    ne.id = null;
                    save();
                    renderNotes();
                    renderTT();
                    nm.classList.remove('in');
                    document.body.classList.remove('nm-open');
                    setTimeout(() => {
                        nm.hidden = true
                    }, 180);
                    bigToast('🗑 ' + tr('Note deleted'));
                    SFX.tap()
                })
            };

            async function noteToPng(n) {
                const W = 1080,
                    K = 2,
                    T = tOf(n),
                    fam = o => (FONTS[o.font] || FONTS[0])[1],
                    fstr = (o, px) => `${o.i?'italic ':''}${o.b?700:400} ${px}px ${fam(o)}`;
                try {
                    await Promise.all([document.fonts.load(fstr(T, 40)), document.fonts.load(fstr(n, 32))])
                } catch (x) {}
                const g = document.createElement('canvas').getContext('2d');
                const wrap = (text, o, px, maxW) => {
                    g.font = fstr(o, px);
                    const out = [];
                    String(text || '').split('\n').forEach(par => {
                        if (!par.trim()) {
                            out.push({
                                s: '',
                                rtl: false
                            });
                            return
                        }
                        const rtl = textRtl(par);
                        g.direction = rtl ? 'rtl' : 'ltr';
                        let line = '';
                        const push = () => {
                            if (line) out.push({
                                s: line,
                                rtl
                            });
                            line = ''
                        };
                        par.split(' ').forEach(w => {
                            let t = line ? line + ' ' + w : w;
                            if (g.measureText(t).width <= maxW) {
                                line = t;
                                return
                            }
                            push();
                            while (g.measureText(w).width > maxW && w.length > 1) {
                                let k = w.length - 1;
                                while (k > 1 && g.measureText(w.slice(0, k)).width > maxW) k--;
                                out.push({
                                    s: w.slice(0, k),
                                    rtl
                                });
                                w = w.slice(k)
                            }
                            line = w
                        });
                        push()
                    });
                    return out
                };
                const P = 52,
                    CW = W - P * 2,
                    R = 30 * K,
                    M = 70,
                    TOP = 96,
                    BOT = 60,
                    PADX = 12 * K,
                    PADY = 8 * K,
                    tpx = T.size * K,
                    bpx = n.size * K || 36,
                    tw = CW - (T.bg ? PADX * 2 : 0),
                    tl = (n.title || '').trim() ? wrap(n.title, T, tpx, tw) : [],
                    bl = (n.body || '').trim() ? wrap(n.body, n, bpx, CW) : [],
                    tlh = tpx * 1.3,
                    blh = bpx * 1.75,
                    tbH = tl.length ? tl.length * tlh + (T.bg ? PADY * 2 : 0) : 0,
                    H = Math.max(560, Math.round(TOP + tbH + (tbH ? 14 : 0) + bl.length * blh + BOT));
                const cv = document.createElement('canvas');
                cv.width = W + M * 2;
                cv.height = H + M * 2;
                const c = cv.getContext('2d');
                const rr = (x, y, w, h, r) => {
                    c.beginPath();
                    if (c.roundRect) c.roundRect(x, y, w, h, r);
                    else c.rect(x, y, w, h)
                };
                const paper = cl(n.pc, '#fff3b0');
                c.save();
                c.shadowColor = 'rgba(0,0,0,.32)';
                c.shadowBlur = 76;
                c.shadowOffsetY = 30;
                c.fillStyle = paper;
                rr(M, M, W, H, R);
                c.fill();
                c.restore();
                c.save();
                rr(M, M, W, H, R);
                c.clip();
                c.translate(M, M);
                c.fillStyle = paper;
                c.fillRect(0, 0, W, H);
                c.textBaseline = 'middle';
                const dRtl = document.documentElement.dir === 'rtl';
                c.font = `700 24px Manrope,Alexandria,sans-serif`;
                c.fillStyle = cl(n.tc, '#1c3a33');
                c.globalAlpha = .6;
                c.direction = dRtl ? 'rtl' : 'ltr';
                c.textAlign = dRtl ? 'right' : 'left';
                c.fillText(fmtD(n.ts || nxEpoch()), dRtl ? W - 44 : 44, 50);
                c.globalAlpha = 1;
                const draw = (lines, o, px, lh, top, left, width) => {
                    c.font = fstr(o, px);
                    c.fillStyle = cl(o.tc, '#1c3a33');
                    lines.forEach((ln, i) => {
                        if (!ln.s) return;
                        c.direction = ln.rtl ? 'rtl' : 'ltr';
                        const al = ['left', 'right', 'center'].includes(o.al) ? o.al : physAl(o.al, ln.s),
                            x = al === 'left' ? left : al === 'right' ? left + width : left + width / 2,
                            y = top + i * lh + lh / 2;
                        c.textAlign = al;
                        c.fillText(ln.s, x, y);
                        if (o.u) {
                            const w = c.measureText(ln.s).width,
                                x0 = al === 'left' ? x : al === 'right' ? x - w : x - w / 2;
                            c.fillRect(x0, y + px * .42, w, Math.max(2, px / 15))
                        }
                    })
                };
                let y = TOP;
                if (tl.length) {
                    if (T.bg) {
                        c.fillStyle = cl(T.bg, 'transparent');
                        rr(P, y, CW, tbH, 12 * K);
                        c.fill()
                    }
                    draw(tl, T, tpx, tlh, y + (T.bg ? PADY : 0), P + (T.bg ? PADX : 0), tw);
                    y += tbH + 14
                }
                draw(bl, n, bpx, blh, y, P, CW);
                c.restore();
                c.save();
                c.lineWidth = 2;
                c.strokeStyle = 'rgba(0,0,0,.07)';
                rr(M + 1, M + 1, W - 2, H - 2, R - 1);
                c.stroke();
                c.restore();
                return new Promise(ok => cv.toBlob(ok, 'image/png'))
            }
            async function downloadNote(n) {
                try {
                    const blob = await noteToPng(n);
                    if (!blob) throw 0;
                    const name = ((n.title || '').trim().slice(0, 40).replace(/[\\/:*?"<>|\n]+/g, ' ').trim() || 'note') + '.png',
                        a = document.createElement('a');
                    a.href = URL.createObjectURL(blob);
                    a.download = name;
                    document.body.appendChild(a);
                    a.click();
                    a.remove();
                    setTimeout(() => URL.revokeObjectURL(a.href), 4e4);
                    bigToast('✓ ' + tr('Note downloaded'));
                    SFX.add()
                } catch (e) {
                    toast(tr('Something went wrong'))
                }
            }
            $('#nmDl').onclick = () => {
                nmCommit();
                const live = {
                    title: $('#nTitle').value,
                    body: $('#nBody').value,
                    tc: ne.tc,
                    pc: ne.pc,
                    font: ne.font,
                    size: ne.size,
                    b: ne.b,
                    i: ne.i,
                    u: ne.u,
                    al: ne.al,
                    T: {
                        ...ne.T
                    },
                    ts: (ne.id && (S.notes.find(x => x.id === ne.id) || {}).ts) || nxEpoch()
                };
                downloadNote(live)
            };

            function caretLine(ta) {
                const cs = getComputedStyle(ta),
                    m = document.createElement('div');
                ['fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'textAlign', 'direction', 'paddingTop', 'paddingBottom', 'paddingLeft', 'paddingRight', 'wordBreak', 'overflowWrap', 'tabSize'].forEach(k => m.style[k] = cs[k]);
                m.style.cssText += ';position:absolute;visibility:hidden;left:-9999px;top:0;white-space:pre-wrap;box-sizing:border-box;width:' + ta.clientWidth + 'px';
                m.textContent = ta.value.slice(0, ta.selectionEnd);
                const sp = document.createElement('span');
                sp.textContent = '\u200b';
                m.appendChild(sp);
                document.body.appendChild(m);
                const y = sp.offsetTop,
                    lh = parseFloat(cs.lineHeight) || 28;
                m.remove();
                return {
                    y,
                    lh
                }
            }

            function keepCaret() {
                const ta = $('#nBody');
                if (nm.hidden || document.activeElement !== ta) return;
                const {
                    y,
                    lh
                } = caretLine(ta), top = ta.scrollTop, vis = ta.clientHeight;
                if (y < top) ta.scrollTop = Math.max(0, y - lh * .5);
                else if (y + lh * 1.6 > top + vis) ta.scrollTop = y + lh * 1.6 - vis
            }
            document.addEventListener('selectionchange', () => {
                if (document.activeElement === $('#nBody')) requestAnimationFrame(keepCaret)
            });
            if (window.visualViewport) {
                const vv = window.visualViewport,
                    root = document.documentElement;
                let rf = 0;
                const fit = () => {
                    cancelAnimationFrame(rf);
                    rf = requestAnimationFrame(() => {
                        const open = window.innerHeight - vv.height > 110;
                        root.classList.toggle('kb-open', open);
                        root.style.setProperty('--vvh', vv.height + 'px');
                        root.style.setProperty('--vvt', vv.offsetTop + 'px');
                        if (!open) return;
                        const a = document.activeElement;
                        if (a === $('#nBody')) setTimeout(keepCaret, 60);
                        else if (a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.closest('.sheet,.nm')) setTimeout(() => a.scrollIntoView({
                            block: 'center',
                            behavior: 'smooth'
                        }), 80)
                    })
                };
                vv.addEventListener('resize', fit);
                vv.addEventListener('scroll', fit);
                document.addEventListener('focusin', e => {
                    if (e.target.closest && e.target.closest('.sheet,.nm')) setTimeout(fit, 250)
                })
            }

            const nxNow = () => window.NXCLOCK ? NXCLOCK.date() : new Date(),
                nxMs = () => window.NXCLOCK ? NXCLOCK.now() : Date.now();
            const ymd = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            const wkStart = () => 6;
            let wk = 0,
                ttSel = -1,
                ttc = TTC[0],
                ttEd = {
                    id: null,
                    day: 0
                };

            function weekDays(off) {
                const t = nxNow();
                t.setHours(0, 0, 0, 0);
                const st = new Date(t);
                st.setDate(t.getDate() - ((t.getDay() - wkStart() + 7) % 7) + off * 7);
                return Array.from({
                    length: 7
                }, (_, k) => {
                    const d = new Date(st);
                    d.setDate(st.getDate() + k);
                    return d
                })
            }
            const dayName = (d, w = 'long') => d.toLocaleDateString(loc(), {
                weekday: w
            });
            const ttFor = d => {
                const k = ymd(d),
                    w = d.getDay();
                return S.tt.filter(e => e.rep ? (e.day === w && (!e.from || e.from <= k)) : e.date === k).sort((a, b) => (a.time || '~').localeCompare(b.time || '~'))
            };
            const selIdx = () => {
                if (ttSel >= 0 && ttSel < 7) return ttSel;
                const td = ymd(nxNow()),
                    i = weekDays(wk).findIndex(d => ymd(d) === td);
                return i >= 0 ? i : 0
            };

            function ttChip(e) {
                const tk = e.task && S.tasks.find(x => x.id === e.task),
                    no = tk ? tk.no : e.tno;
                return no ? ` <i class="tno">#${no}</i>` : ''
            }

            function findNote(id) {
                return id ? S.notes.find(x => x.id === id) : null
            }

            function noteName(n) {
                return (n.title.trim() || n.body.trim().split('\n')[0] || tr('Untitled')).slice(0, 80)
            }

            function noteChip(e) {
                const n = findNote(e.note);
                return n ? `<button type="button" class="tt-nt" data-tnote="${n.id}" title="${tr('Open note')}" aria-label="${tr('Open note')}: ${esc(noteName(n))}">📝 <span dir="auto">${esc(noteName(n))}</span></button>` : ''
            }

            function entryHTML(e, k) {
                const dn = !!(e.done && e.done[k]);
                return `<div class="tt-e ${dn?'done':''}" style="--c:${cl(e.c,'#5fc2a4')}" data-tedit="${e.id}" role="button" tabindex="0"><span class="tt-tm">${e.time?esc(e.time):'<svg class="i"><use href="#i-cal"/></svg>'}</span><div class="tt-m"><span dir="auto">${esc(e.t)}${ttChip(e)}</span><small>${e.time?'':tr('All day')}${e.rep?(e.time?'':' · ')+'↻':''}</small>${noteChip(e)}</div><button type="button" class="tt-ck" data-tck="${e.id}" data-k="${k}" role="checkbox" aria-checked="${dn}" aria-label="${esc(e.t)}">${ic('ck')}</button></div>`
            }

            function renderTT() {
                const g = $('#ttGrid');
                if (!g) return;
                const days = weekDays(wk),
                    td = ymd(nxNow()),
                    si = selIdx();
                $('#wkLbl').textContent = days[0].toLocaleDateString(loc(), {
                    day: 'numeric',
                    month: 'short'
                }) + ' – ' + days[6].toLocaleDateString(loc(), {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                });
                $('#ttStrip').innerHTML = days.map((d, i) => {
                    const n = ttFor(d).length;
                    return `<button type="button" class="tt-sp ${i===si?'on':''} ${ymd(d)===td?'today':''}" data-sel="${i}"><small>${dayName(d,'short')}</small><b>${d.getDate()}</b><i>${'•'.repeat(Math.min(n,3))||'&nbsp;'}</i></button>`
                }).join('');
                g.innerHTML = days.map((d, i) => {
                    const k = ymd(d),
                        items = ttFor(d).filter(e => !qv || e.t.toLowerCase().includes(qv));
                    return `<div class="tt-day ${k===td?'today':''} ${i===si?'sel':''}"><div class="tt-h"><div><b>${dayName(d)}</b><small>${d.toLocaleDateString(loc(),{day:'numeric',month:'short'})}</small></div><button type="button" class="tt-add" data-tadd="${d.getDay()}" aria-label="${tr('Add plan')}">${ic('plus')}</button></div><div class="tt-list">${items.map(e=>entryHTML(e,k)).join('')||`<button type="button" class="tt-empty" data-tadd="${d.getDay()}">${tr('No plans')}</button>`}</div></div>`
                }).join('')
            }
            $('#wkPrev').onclick = () => {
                wk--;
                ttSel = -1;
                renderTT()
            };
            $('#wkNext').onclick = () => {
                wk++;
                ttSel = -1;
                renderTT()
            };
            $('#wkToday').onclick = () => {
                wk = 0;
                ttSel = -1;
                renderTT()
            };
            $('#ttStrip').addEventListener('click', e => {
                const b = e.target.closest('[data-sel]');
                if (b) {
                    ttSel = +b.dataset.sel;
                    SFX.tap();
                    renderTT()
                }
            });
            const sh = document.createElement('div');
            sh.className = 'sheet';
            sh.hidden = true;
            sh.id = 'ttSheet';
            sh.innerHTML = `<form class="sheet-card" id="ttF" role="dialog" aria-modal="true"><div class="sheet-h"><h2 id="ttSheetT">Add plan</h2><button type="button" class="x" id="ttX" aria-label="Close">${ic('x')}</button></div>
 <label class="sh-f"><span>${'Title'}</span><span class="tt-tw"><input id="ttT" required maxlength="200" autocomplete="off" dir="auto"><button type="button" class="tt-no" id="ttNo" hidden></button></span></label>
 <label class="sh-f"><select id="ttLink" aria-label="Link a task"></select></label>
 <label class="sh-f"><select id="ttNote" aria-label="Link a note"></select></label>
 <div class="sh-f"><span id="ttDayL">Day</span><div class="sh-days" id="ttDays"></div></div>
 <div class="sh-f tt-box"><span id="ttTimeL">Time</span><div class="tt-time" dir="ltr"><span class="tp"><input id="ttH" inputmode="numeric" maxlength="2" placeholder="--" autocomplete="off" enterkeyhint="next" aria-label="Hour"><b>:</b><input id="ttM" inputmode="numeric" maxlength="2" placeholder="--" autocomplete="off" aria-label="Minute"></span><span class="tp-seg" id="ttSeg" role="group"><button type="button" data-ap="am">AM</button><button type="button" data-ap="pm">PM</button></span><span class="tt-sw" id="ttSw"></span><select id="ttAP" hidden><option value=""></option><option value="am"></option><option value="pm"></option></select><input id="ttTime" type="hidden"><button type="button" class="x" id="ttNoTime" aria-label="Clear time">${ic('x')}</button></div></div>
  <div class="tt-prev" id="ttPrev" aria-hidden="true"><span class="tt-pt"></span><b class="tt-ptm"></b></div>
 <label class="nt-chk"><input type="checkbox" id="ttRep" checked><span id="ttRepL">Repeat every week</span></label>
 <div class="sheet-act"><button class="btn" type="submit"><span id="ttSaveL">Save plan</span></button><button class="btn ghost" type="button" id="ttDel" hidden><span id="ttDelL">Delete</span></button></div></form>`;
            document.body.appendChild(sh);


            const tIn = $('#ttTime'),
                tH = $('#ttH'),
                tM = $('#ttM'),
                tA = $('#ttAP'),
                vDesc = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'),
                p2 = n => String(n).padStart(2, '0'),
                dg = x => String(x).replace(/[\u0660-\u0669]/g, d => d.charCodeAt(0) - 1632).replace(/[\u06F0-\u06F9]/g, d => d.charCodeAt(0) - 1776).replace(/\D/g, '').slice(0, 2);

            function fmt12(v) {
                const m = /^(\d{1,2}):(\d{2})$/.exec(v || '');
                if (!m) return '';
                const h = +m[1];
                return (h % 12 || 12) + ':' + m[2] + ' ' + (S.lang === 'ar' ? (h >= 12 ? '\u0645' : '\u0635') : (h >= 12 ? 'PM' : 'AM'))
            }

            function ttPrevUpd() {
                const b = $('#ttPrev');
                if (!b) return;
                b.style.setProperty('--c', ttc);
                b.querySelector('.tt-pt').textContent = ($('#ttT') && $('#ttT').value.trim()) || (S.lang === 'ar' ? '\u0639\u0646\u0648\u0627\u0646 \u0627\u0644\u062e\u0637\u0629' : 'Plan title');
                b.querySelector('.tt-ptm').textContent = fmt12(vDesc.get.call(tIn))
            }

            function tpSync() {
                $('#ttSeg').querySelectorAll('button').forEach(b => b.classList.toggle('on', !!tA.value && b.dataset.ap === tA.value));
                ttPrevUpd()
            }

            function tpFill() {
                const ar = S.lang === 'ar',
                    sg = $('#ttSeg').querySelectorAll('button');
                tH.setAttribute('aria-label', ar ? '\u0627\u0644\u0633\u0627\u0639\u0629' : 'Hour');
                tM.setAttribute('aria-label', ar ? '\u0627\u0644\u062f\u0642\u064a\u0642\u0629' : 'Minute');
                sg[0].textContent = ar ? '\u0635' : 'AM';
                sg[1].textContent = ar ? '\u0645' : 'PM';
                tpSync()
            }

            function tpShow(v) {
                const m = /^(\d{1,2}):(\d{2})$/.exec(v || '');
                if (!m) {
                    tH.value = tM.value = tA.value = '';
                    tpSync();
                    return
                }
                const h = +m[1];
                tH.value = String(h % 12 || 12);
                tM.value = p2(+m[2]);
                tA.value = h >= 12 ? 'pm' : 'am';
                tpSync()
            }

            function tpRead(norm) {
                const hs = tH.value,
                    ms = tM.value;
                if (!hs && !ms) {
                    vDesc.set.call(tIn, '');
                    tpSync();
                    return
                }
                const now = nxNow();
                let h = hs === '' ? (now.getHours() % 12 || 12) : Math.min(+hs, 23),
                    ap = tA.value;
                if (hs !== '') {
                    if (h > 12) {
                        h -= 12;
                        ap = 'pm'
                    } else if (h === 0) {
                        h = 12;
                        ap = 'am'
                    }
                }
                const m = ms === '' ? 0 : Math.min(+ms, 59);
                if (!ap) ap = now.getHours() >= 12 ? 'pm' : 'am';
                tA.value = ap;
                if (norm) {
                    tH.value = String(h);
                    tM.value = p2(m)
                }
                vDesc.set.call(tIn, p2((h % 12) + (ap === 'pm' ? 12 : 0)) + ':' + p2(m));
                tpSync()
            }
            Object.defineProperty(tIn, 'value', {
                configurable: true,
                get() {
                    return vDesc.get.call(this)
                },
                set(v) {
                    vDesc.set.call(this, v);
                    tpShow(v)
                }
            });
            tH.addEventListener('input', () => {
                tH.value = dg(tH.value);
                if (+tH.value > 23) {
                    tH.value = '';
                    toast(tr('Invalid time'));
                    tpRead(false);
                    return
                }
                const n = tH.value;
                if (n.length === 2 || (n.length === 1 && +n >= 3)) {
                    tpRead(true);
                    tM.focus()
                } else tpRead(false)
            });
            tM.addEventListener('input', () => {
                tM.value = dg(tM.value);
                if (+tM.value > 59) {
                    tM.value = '';
                    toast(tr('Invalid time'));
                    tpRead(false);
                    return
                }
                tpRead(tM.value.length === 2)
            });
            tM.addEventListener('keydown', e => {
                if (e.key === 'Backspace' && !tM.value) tH.focus()
            });
            [tH, tM].forEach(el => {
                el.addEventListener('blur', () => tpRead(true));
                el.addEventListener('focus', () => setTimeout(() => {
                    try {
                        el.select()
                    } catch (x) {}
                }, 0))
            });
            $('#ttSeg').addEventListener('click', e => {
                const b = e.target.closest('button[data-ap]');
                if (!b) return;
                tA.value = b.dataset.ap;
                tpRead(true);
                SFX.tap()
            });
            $('#ttT').addEventListener('input', ttPrevUpd);
            tpFill();

            function ttLabels() {
                tpFill();
                $('#ttSheetT').textContent = tr(ttEd.id ? 'Edit plan' : 'Add plan');
                $('#ttT').placeholder = tr('Task or event…');
                $('#ttSaveL').textContent = tr('Save plan');
                $('#ttDelL').textContent = tr('Delete');
                $('#ttDayL').textContent = tr('Day');
                $('#ttTimeL').textContent = tr('Time');
                $('#ttRepL').textContent = tr('Repeat every week');
                $('#ttNoTime').setAttribute('aria-label', tr('Clear time'));
                $('#ttX').setAttribute('aria-label', tr('Cancel'));
                $('#ttT').closest('label').firstElementChild.textContent = tr('Title')
            }

            function paintDays() {
                $('#ttDays').innerHTML = weekDays(0).map(d => `<button type="button" class="sh-d ${d.getDay()===ttEd.day?'on':''}" data-day="${d.getDay()}">${dayName(d,'short')}</button>`).join('')
            }

            function paintTtSw() {
                const box = $('#ttSw');
                box.innerHTML = '';
                const i = document.createElement('input');
                i.type = 'color';
                i.className = 'nt-col tt-col';
                i.value = cl(ttc, TTC[0]);
                i.setAttribute('aria-label', tr('Custom colour'));
                i.title = tr('Custom colour');
                i.oninput = () => {
                    ttc = i.value;
                    ttPrevUpd()
                };
                box.append(i);
                ttPrevUpd()
            }

            function paintTtNo() {
                const b = $('#ttNo');
                if (!b) return;
                const tk = ttEd.task && S.tasks.find(x => x.id === ttEd.task),
                    no = tk ? tk.no : ttEd.tno;
                b.hidden = !no;
                if (no) {
                    b.textContent = '#' + no + ' ×';
                    b.title = tr('Unlink task');
                    b.setAttribute('aria-label', tr('Unlink task') + ' #' + no)
                }
            }

            function openTT(id, day) {
                const e = id != null ? S.tt.find(x => x.id === id) : null;
                ttEd = {
                    id: e ? e.id : null,
                    day: e ? e.day : (day != null ? day : weekDays(wk)[selIdx()].getDay()),
                    task: e && e.task || 0,
                    tno: e && e.tno || 0,
                    note: e && findNote(e.note) ? e.note : 0
                };
                $('#ttT').value = e ? e.t : '';
                $('#ttTime').value = e ? e.time || '' : '';
                $('#ttRep').checked = e ? !!e.rep : true;
                ttc = e ? cl(e.c, TTC[0]) : ttc;
                $('#ttDel').hidden = !e;
                $('#ttLink').innerHTML = `<option value="">${tr('Pick from My Tasks')}</option>` + S.tasks.filter(x => !x.d).map(x => `<option value="${x.id}">${esc(tr(x.t))}</option>`).join('');
                $('#ttLink').parentElement.hidden = false;
                $('#ttNote').innerHTML = `<option value="0">${tr('Pick from My Notes')}</option>` + S.notes.slice().sort((a, b) => b.ts - a.ts).map(n => `<option value="${n.id}">${esc(noteName(n))}</option>`).join('');
                $('#ttNote').value = String(ttEd.note);
                $('#ttNote').setAttribute('aria-label', tr('Link a note'));
                ttLabels();
                paintTtNo();
                paintDays();
                paintTtSw();
                sh.hidden = false;
                document.body.classList.add('nm-open');
                requestAnimationFrame(() => sh.classList.add('in'));
                setTimeout(() => $('#ttT').focus(), 80)
            }

            function closeTT() {
                sh.classList.remove('in');
                document.body.classList.remove('nm-open');
                setTimeout(() => {
                    sh.hidden = true
                }, 160)
            }
            $('#ttNew').onclick = () => openTT(null);
            $('#ttX').onclick = closeTT;
            sh.addEventListener('click', e => {
                if (e.target === sh) closeTT()
            });
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape' && !sh.hidden) closeTT()
            });
            $('#ttDays').addEventListener('click', e => {
                const b = e.target.closest('[data-day]');
                if (b) {
                    ttEd.day = +b.dataset.day;
                    paintDays();
                    SFX.tap()
                }
            });
            $('#ttLink').onchange = e => {
                const t = S.tasks.find(x => x.id === +e.target.value);
                if (t) {
                    $('#ttT').value = tr(t.t);
                    ttEd.task = t.id;
                    ttEd.tno = t.no || 0;
                    paintTtNo()
                }
                e.target.value = ''
            };
            $('#ttNote').onchange = e => {
                const n = findNote(+e.target.value);
                ttEd.note = n ? n.id : 0;
                if (n) $('#ttT').value = noteName(n)
            };
            $('#ttNo').onclick = () => {
                ttEd.task = 0;
                ttEd.tno = 0;
                paintTtNo();
                SFX.tap()
            };
            $('#ttNoTime').onclick = () => {
                $('#ttTime').value = ''
            };
            function renotify(en) {
                const mine = k => /^[bt]:/.test(k) && k.endsWith(':' + en.id);
                Object.keys(S.nfired).forEach(k => {
                    if (mine(k)) delete S.nfired[k]
                });
                try {
                    swGet('fired').then(f => {
                        if (!f) return;
                        let ch = 0;
                        Object.keys(f).forEach(k => {
                            if (mine(k)) {
                                delete f[k];
                                ch = 1
                            }
                        });
                        if (ch) swPut('fired', f)
                    }).catch(() => {})
                } catch (x) {}
                if (!en.time) return;
                const now = nxNow(),
                    k = ymd(now),
                    on = en.rep ? en.day === now.getDay() : en.date === k,
                    [h, m] = en.time.split(':').map(Number);
                if (on && now.getHours() * 60 + now.getMinutes() >= h * 60 + m) {
                    S.nfired['t:' + k + ':' + en.id] = 1;
                    S.nfired['b:' + k + ':' + en.id] = 1
                }
            }
            const dateFor = (day, rep) => {
                const t0 = nxNow();
                t0.setHours(0, 0, 0, 0);
                let d = weekDays(wk).find(x => x.getDay() === day);
                if (!rep && d < t0) {
                    d = new Date(t0);
                    while (d.getDay() !== day) d.setDate(d.getDate() + 1)
                }
                return d
            };
            $('#ttF').onsubmit = ev => {
                ev.preventDefault();
                const t = $('#ttT').value.trim();
                if (!t) return;
                const rep = $('#ttRep').checked,
                    day = ttEd.day,
                    d = dateFor(day, rep);
                let en = ttEd.id && S.tt.find(x => x.id === ttEd.id);
                let timeMoved = false;
                if (en) {
                    const chg = en.day !== day || en.rep !== rep;
                    timeMoved = chg || (en.time || '') !== ($('#ttTime').value || '');
                    Object.assign(en, {
                        t,
                        day,
                        time: $('#ttTime').value,
                        rep,
                        c: ttc,
                        task: ttEd.task || 0,
                        tno: ttEd.tno || 0,
                        note: ttEd.note || 0
                    });
                    if (chg) {
                        en.date = ymd(d);
                        en.from = ymd(d)
                    }
                } else S.tt.push(en = {
                    id: S.nid++,
                    t,
                    day,
                    time: $('#ttTime').value,
                    rep,
                    date: ymd(d),
                    from: ymd(d),
                    c: ttc,
                    task: ttEd.task || 0,
                    tno: ttEd.tno || 0,
                    note: ttEd.note || 0,
                    done: {}
                });
                if (timeMoved) renotify(en);
                const todayK = ymd(nxNow());
                if (ymd(d) === todayK || (rep && day === nxNow().getDay())) S.nfired['d:' + todayK] = 1;
                const ws = weekDays(0)[0];
                wk = Math.floor(Math.round((d - ws) / 864e5) / 7);
                ttSel = weekDays(wk).findIndex(x => ymd(x) === ymd(d));
                SFX.add();
                bigToast('✓ ' + tr('Plan saved'));
                save();
                closeTT();
                renderTT();
                try {
                    if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission().then(permUI).catch(() => {})
                } catch (x) {}
                checkSchedule()
            };
            $('#ttDel').onclick = () => {
                const id = ttEd.id,
                    en = S.tt.find(x => x.id === id);
                if (!en) return;
                const go = () => {
                    S.tt = S.tt.filter(x => x.id !== id);
                    SFX.tap();
                    bigToast(tr('Removed'));
                    save();
                    closeTT();
                    renderTT()
                };
                confirmDlg({
                    title: tr(en.rep ? 'Remove this repeating task?' : 'Remove this scheduled task?'),
                    msg: en.t,
                    ok: tr('Delete'),
                    danger: true
                }).then(ok => {
                    if (ok) go()
                })
            };
            $('#ttGrid').addEventListener('click', e => {
                const c = e.target.closest('[data-tck]');
                if (c) {
                    e.stopPropagation();
                    const en = S.tt.find(x => x.id === +c.dataset.tck);
                    if (!en) return;
                    en.done = en.done || {};
                    const k = c.dataset.k;
                    if (en.done[k]) {
                        delete en.done[k];
                        SFX.undo()
                    } else {
                        en.done[k] = 1;
                        SFX.done();
                        confetti(c)
                    }
                    save();
                    renderTT();
                    return
                }
                const nt = e.target.closest('[data-tnote]');
                if (nt) {
                    openNote(+nt.dataset.tnote);
                    return
                }
                const a = e.target.closest('[data-tadd]');
                if (a) {
                    openTT(null, +a.dataset.tadd);
                    return
                }
                const ed = e.target.closest('[data-tedit]');
                if (ed) openTT(+ed.dataset.tedit)
            });
            $('#ttGrid').addEventListener('keydown', e => {
                if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-tedit]')) {
                    e.preventDefault();
                    openTT(+e.target.dataset.tedit)
                }
            });

            const np = document.createElement('div');
            np.className = 'np';
            np.hidden = true;
            document.body.appendChild(np);

            function updateDot() {
                const d = $('#dot');
                if (d) d.style.display = S.notif.some(n => !n.read) ? '' : 'none'
            }

            function renderNP() {
                const L = S.notif.slice().reverse();
                np.innerHTML = `<div class="np-h"><b>${tr('Notifications')}</b><button type="button" class="np-clr" ${L.length?'':'hidden'}>${tr('Clear all')}</button></div>` + (L.length ? L.map(n => `<div class="np-i go ${n.read?'':'new'}" data-nid2="${n.id}" role="button" tabindex="0"><span>${esc(n.msg)}</span><small>${new Date(n.ts).toLocaleString(loc(),{weekday:'short',hour:'2-digit',minute:'2-digit'})}</small></div>`).join('') : `<p class="np-e">${tr('No notifications yet')}</p>`)
            }

            function toggleNP() {
                if (!np.hidden) {
                    np.hidden = true;
                    return
                }
                S.notif.forEach(n => n.read = 1);
                save();
                updateDot();
                renderNP();
                np.hidden = false;
                const r = $('#bell').getBoundingClientRect(),
                    w = np.offsetWidth;
                np.style.top = (r.bottom + 8) + 'px';
                np.style.left = Math.max(8, Math.min(innerWidth - w - 8, isAr() ? r.left : r.right - w)) + 'px'
            }
            document.addEventListener('click', e => {
                if (e.target.closest('.np-clr')) {
                    S.notif = [];
                    save();
                    renderNP();
                    updateDot();
                    return
                }
                if (!np.hidden && !np.contains(e.target) && !e.target.closest('#bell')) np.hidden = true
            });
            document.addEventListener('keydown', e => {
                if (e.key === 'Escape') np.hidden = true
            });
            function goNotif(go) {
                if (go && go.tasks) {
                    np.hidden = true;
                    location.hash = '#/tasks';
                    return
                }
                try {
                    const k = (go && go.k) || ymd(nxNow()),
                        d = new Date(k + 'T00:00:00');
                    if (!isNaN(d)) {
                        const ws = weekDays(0)[0];
                        wk = Math.floor(Math.round((d - ws) / 864e5) / 7);
                        ttSel = weekDays(wk).findIndex(x => ymd(x) === k)
                    }
                    renderTT()
                } catch (x) {}
                np.hidden = true;
                if (location.hash !== '#/timetable') location.hash = '#/timetable';
                else route();
                const id = go && go.id;
                setTimeout(() => {
                    let el = id != null ? document.querySelector('#ttGrid [data-tedit="' + id + '"]') : null;
                    if (el && el.offsetParent === null) el = null;
                    if (!el) el = document.querySelector('#ttGrid .tt-day.sel') || document.querySelector('#ttGrid .tt-day.today');
                    if (!el) return;
                    try {
                        el.scrollIntoView({
                            block: 'center',
                            behavior: 'smooth'
                        })
                    } catch (x) {}
                    el.classList.remove('nx-hl');
                    void el.offsetWidth;
                    el.classList.add('nx-hl');
                    setTimeout(() => el.classList.remove('nx-hl'), 3800)
                }, 280)
            }
            document.addEventListener('click', e => {
                const ni = e.target.closest && e.target.closest('.np-i[data-nid2]');
                if (!ni) return;
                const n = S.notif.find(x => String(x.id) === ni.dataset.nid2);
                goNotif(n && n.go)
            });
            document.addEventListener('keydown', e => {
                if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('.np-i[data-nid2]')) {
                    e.preventDefault();
                    e.target.click()
                }
            });

            function fireN(msg, go, urgent) {
                const nid = nxMs() + Math.random();
                S.notif.push({
                    id: nid,
                    ts: nxMs(),
                    msg,
                    read: 0,
                    go: go || null
                });
                if (S.notif.length > 30) S.notif.shift();
                updateDot();
                if (!np.hidden) {
                    S.notif.forEach(n => n.read = 1);
                    renderNP()
                }
                taskBanner('🔔 ' + msg, go, nid);
                SFX.unlock();
                sysNotify(msg, go, urgent)
            }
            async function sysNotify(msg, go, urgent) {
                if (!('Notification' in window) || Notification.permission !== 'granted') return;
                const ico = new URL('assets/img/nexus-notif-192.png?v=8', location.href).href;
                const bdg = new URL('assets/img/nexus-badge-96.png?v=8', location.href).href;
                const o = {
                    body: msg,
                    tag: 'nexa-' + ((go && (go.k || 'x')) || 'x') + '-' + ((go && go.id) || (go && go.tasks ? 'tasks' : 'd')),
                    icon: ico,
                    badge: bdg,
                    lang: S.lang,
                    dir: isAr() ? 'rtl' : 'ltr',
                    vibrate: [200, 100, 200],
                    renotify: true,
                    requireInteraction: !!urgent,
                    data: {
                        go: go || null
                    }
                };
                let reg = null;
                try {
                    if (navigator.serviceWorker) reg = await Promise.race([
                        navigator.serviceWorker.ready,
                        new Promise((_, no) => setTimeout(() => no(new Error('sw timeout')), 3000))
                    ])
                } catch (x) {
                    reg = null
                }
                if (reg && reg.showNotification) {
                    try {
                        await reg.showNotification('NEXUS', o);
                        return
                    } catch (x) {
                        console.warn('Service worker notification failed', x)
                    }
                }
                try {
                    const nt = new Notification('NEXUS', o);
                    nt.onclick = () => {
                        try {
                            window.focus()
                        } catch (x) {}
                        goNotif(go);
                        try {
                            nt.close()
                        } catch (x) {}
                    }
                } catch (x) {}
            }

            function permUI() {
                const b = $('#permBox');
                if (!b) return;
                const has = 'Notification' in window,
                    p = has ? Notification.permission : 'none',
                    ar = isAr();
                $('#permTxt').textContent = !has ? (ar ? '🔔 ستظهر التذكيرات داخل نيكسوس (أيقونة الجرس) أثناء فتح التطبيق.' : '🔔 Reminders appear inside NEXUS (bell icon) while the app is open.') :
                    p === 'granted' ? (pushUrl() ? (ar ? '🔔 الإشعارات مفعّلة — ستصلك تذكيرات مهامك حتى لو كان الموقع مغلقاً.' : '🔔 Notifications are on — reminders reach you even when the site is closed.') : (ar ? '🔔 الإشعارات مفعّلة. للتنبيه والتطبيق مغلق ثبّت نيكسوس على الشاشة الرئيسية، وقد يتأخر التنبيه أحياناً حسب إعدادات الهاتف.' : '🔔 Notifications are on. To be reminded while the app is closed, install NEXUS to your home screen; alerts may arrive late depending on your phone’s settings.')) :
                    p === 'denied' ? (ar ? 'إشعارات المتصفح محظورة. ستظل التذكيرات تظهر داخل نيكسوس (أيقونة الجرس).' : 'Browser notifications are blocked. Reminders will still appear inside NEXUS (bell icon).') :
                    (ar ? 'فعّل الإشعارات ليصلك تذكير في يوم كل مهمة مجدولة.' : 'Turn on notifications to get a reminder on the day of each scheduled task.');
                $('#permBtn').hidden = !(has && p === 'default');
                b.hidden = has && p === 'granted' ? false : false
            }
            $('#permBtn').onclick = () => {
                try {
                    Notification.requestPermission().then(permUI).catch(permUI)
                } catch (x) {
                    permUI()
                }
            };

            const NOTIF_WORDS = 5;
            const shortW = (t, n = NOTIF_WORDS) => {
                const w = String(t || '').trim().split(/\s+/).filter(Boolean);
                let o = w.slice(0, n).join(' ');
                if (o.length > 42) o = o.slice(0, 41).trim() + '…';
                else if (w.length > n) o += '…';
                return o
            };
            const ttLbl = e => {
                const tk = e.task && S.tasks.find(x => x.id === e.task),
                    no = tk ? tk.no : e.tno;
                return shortW(e.t) + (no ? ' · #' + no : '')
            };

            const pendMsg = n => isAr() ? `📝 لسه عندك ${n} ${n>2&&n<11?'مهام':'مهمة'} ما اكتملتش` : `📝 ${n} task${n>1?'s':''} still to finish today`;
            const schedMsg = items => items.length === 1 ? (isAr() ? '📌 لديك مهمة مجدولة اليوم: ' : '📌 Scheduled today: ') + ttLbl(items[0]) + (items[0].time ? ' · ' + items[0].time : '') : (isAr() ? `📌 لديك ${items.length} مهام مجدولة اليوم` : `📌 You have ${items.length} scheduled tasks today`);
            let reconciling = false;

            function notifRefresh() {
                if (reconciling || !S.notif.length) return;
                reconciling = true;
                try {
                    let ch = false;
                    const next = [];
                    S.notif.forEach(n => {
                        const go = n.go;
                        let drop = false,
                            msg = n.msg,
                            ngo = go;
                        if (go && go.tasks) {
                            const pend = S.tasks.filter(x => !x.d).length;
                            if (!pend) drop = true;
                            else msg = pendMsg(pend)
                        } else if (go && go.k) {
                            const d = new Date(go.k + 'T00:00:00');
                            if (!isNaN(d)) {
                                const open = ttFor(d).filter(e => {
                                    if (e.done && e.done[go.k]) return false;
                                    const tk = e.task && S.tasks.find(x => x.id === e.task);
                                    return !(tk && tk.d)
                                });
                                if (go.id != null) {
                                    if (!open.some(e => e.id === go.id)) drop = true
                                } else if (!open.length) drop = true;
                                else {
                                    msg = schedMsg(open);
                                    if (open.length === 1) ngo = {
                                        k: go.k,
                                        id: open[0].id
                                    }
                                }
                            }
                        }
                        const bn = document.querySelector('.nx-banner[data-nid="' + n.id + '"]');
                        if (drop) {
                            ch = true;
                            if (bn) {
                                const bx = bn.querySelector('.nx-b-x');
                                if (bx) bx.click()
                            }
                            closeSys(go);
                            return
                        }
                        if (msg !== n.msg || ngo !== go) {
                            n.msg = msg;
                            n.go = ngo;
                            ch = true;
                            const bt = bn && bn.querySelector('.nx-b-t');
                            if (bt) bt.textContent = '🔔 ' + msg
                        }
                        next.push(n)
                    });
                    if (ch) {
                        S.notif = next;
                        try {
                            localStorage.setItem(KEY, JSON.stringify(S));
                            queueSync()
                        } catch (e) {}
                        updateDot();
                        if (!np.hidden) renderNP()
                    }
                } finally {
                    reconciling = false
                }
            }
            notifHook = notifRefresh;
            notifRefresh();

            function checkSchedule() {
                const now = nxNow(),
                    k = ymd(now),
                    items = ttFor(now).filter(e => !(e.done && e.done[k])),
                    ar = isAr();
                let ch = 0;
                if (items.length && !S.nfired['d:' + k]) {
                    S.nfired['d:' + k] = 1;
                    ch = 1;
                    fireN(items.length === 1 ? (ar ? '📌 لديك مهمة مجدولة اليوم: ' : '📌 Scheduled today: ') + ttLbl(items[0]) + (items[0].time ? ' · ' + items[0].time : '') : (ar ? `📌 لديك ${items.length} مهام مجدولة اليوم` : `📌 You have ${items.length} scheduled tasks today`), {
                        k: k,
                        id: items.length === 1 ? items[0].id : null
                    })
                } {
                    const pend = S.tasks.filter(x => !x.d).length;
                    if (pend && now.getHours() >= 18 && !S.nfired['p:' + k]) {
                        S.nfired['p:' + k] = 1;
                        ch = 1;
                        fireN(ar ? `📝 لسه عندك ${pend} ${pend>2&&pend<11?'مهام':'مهمة'} ما اكتملتش` : `📝 ${pend} task${pend>1?'s':''} still to finish today`, {
                            tasks: 1
                        })
                    }
                }
                const mins = now.getHours() * 60 + now.getMinutes();
                items.forEach(e => {
                    if (!e.time) return;
                    const [h, m] = e.time.split(':').map(Number), due = h * 60 + m, bk = 'b:' + k + ':' + e.id, key = 't:' + k + ':' + e.id;
                    if (!S.nfired[bk] && !S.nfired[key] && mins >= due - 10 && mins < due) {
                        S.nfired[bk] = 1;
                        ch = 1;
                        fireN((ar ? `🔜 بعد ${due-mins} دقيقة: ` : `🔜 In ${due-mins} min: `) + ttLbl(e), {
                            k: k,
                            id: e.id
                        })
                    }
                    if (!S.nfired[key] && mins >= due) {
                        S.nfired[key] = 1;
                        ch = 1;
                        const late = mins - due;
                        if (late <= 720) fireN((late > 30 ? (ar ? '⏰ فاتك موعد: ' : '⏰ Missed: ') : (ar ? '⏰ حان موعد: ' : '⏰ Time for: ')) + ttLbl(e), {
                            k: k,
                            id: e.id
                        }, true)
                    }
                });
                const cut = ymd(new Date(nxMs() - 14 * 864e5));
                Object.keys(S.nfired).forEach(key => {
                    if (key.slice(2, 12) < cut) {
                        delete S.nfired[key];
                        ch = 1
                    }
                });
                if (ch) save()
            }
            const SWDB = () => new Promise((ok, no) => {
                try {
                    const q = indexedDB.open('nexa-sw', 1);
                    q.onupgradeneeded = () => q.result.createObjectStore('kv');
                    q.onsuccess = () => ok(q.result);
                    q.onerror = () => no(q.error)
                } catch (e) {
                    no(e)
                }
            });
            const swGet = async k => {
                try {
                    const d = await SWDB();
                    return await new Promise(ok => {
                        const q = d.transaction('kv').objectStore('kv').get(k);
                        q.onsuccess = () => ok(q.result);
                        q.onerror = () => ok()
                    })
                } catch (e) {}
            };
            const swPut = async (k, v) => {
                try {
                    const d = await SWDB();
                    return await new Promise(ok => {
                        const t = d.transaction('kv', 'readwrite');
                        t.objectStore('kv').put(v, k);
                        t.oncomplete = ok;
                        t.onerror = ok
                    })
                } catch (e) {}
            };

            function pushUrl() {
                return String(window.NEXA_PUSH_URL || '').trim().replace(/\/+$/, '')
            }
            const b64dec = x => {
                x = String(x).replace(/-/g, '+').replace(/_/g, '/');
                x += '='.repeat((4 - x.length % 4) % 4);
                return Uint8Array.from(atob(x), c => c.charCodeAt(0))
            };
            let pushSub = null,
                pushH = '';
            try {
                pushH = localStorage.getItem('nexa.push.h') || ''
            } catch (e) {}
            async function pushEnsure(reg) {
                const base = pushUrl();
                if (!base || !reg || !reg.pushManager || !('Notification' in window) || Notification.permission !== 'granted') return null;
                try {
                    const r = await fetch(base + '/vapid', {
                        cache: 'no-store'
                    });
                    if (!r.ok) return null;
                    const key = b64dec((await r.json()).key);
                    let sub = await reg.pushManager.getSubscription();
                    if (sub) {
                        const cur = sub.options && sub.options.applicationServerKey ? new Uint8Array(sub.options.applicationServerKey) : null;
                        if (!cur || cur.length !== key.length || cur.some((v, i) => v !== key[i])) {
                            await sub.unsubscribe().catch(() => {});
                            sub = null;
                            pushH = ''
                        }
                    }
                    if (!sub) {
                        sub = await reg.pushManager.subscribe({
                            userVisibleOnly: true,
                            applicationServerKey: key
                        });
                        pushH = ''
                    }
                    return pushSub = sub
                } catch (e) {
                    return null
                }
            }
            async function pushSend(items) {
                const base = pushUrl();
                if (!base || !pushSub || !items) return;
                const body = JSON.stringify({
                    sub: pushSub.toJSON(),
                    items,
                    lang: S.lang
                });
                let h = 5381;
                const keyStr = JSON.stringify({
                    e: pushSub.endpoint,
                    items,
                    lang: S.lang
                });
                for (let i = 0; i < keyStr.length; i++) h = ((h << 5) + h + keyStr.charCodeAt(i)) | 0;
                h = String(h);
                if (h === pushH) return;
                try {
                    const r = await fetch(base + '/sync', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'text/plain'
                        },
                        body
                    });
                    if (r.ok) {
                        pushH = h;
                        try {
                            localStorage.setItem('nexa.push.h', h)
                        } catch (e) {}
                    }
                } catch (e) {}
            }
            let lastSched = null,
                syncT;

            function queueSync() {
                clearTimeout(syncT);
                syncT = setTimeout(schedSync, 1200)
            }
            async function schedSync() {
                try {
                    const ar = isAr(),
                        items = [],
                        pend = S.tasks.filter(x => !x.d).length;
                    for (let n = 0; n < 14; n++) {
                        const d = nxNow();
                        d.setDate(d.getDate() + n);
                        const k = ymd(d),
                            at = (h, m) => window.NXCLOCK ? NXCLOCK.epoch(d.getFullYear(), d.getMonth(), d.getDate(), h, m) : new Date(d.getFullYear(), d.getMonth(), d.getDate(), h, m).getTime(),
                            its = ttFor(d).filter(e => !(e.done && e.done[k]));
                        if (its.length && !S.nfired['d:' + k]) items.push({
                            key: 'd:' + k,
                            ts: at(8, 0),
                            win: 12 * 36e5,
                            tag: 'nexa-' + k + '-' + (its.length === 1 ? its[0].id : 'd'),
                            go: {
                                k,
                                id: its.length === 1 ? its[0].id : null
                            },
                            msg: its.length === 1 ? (ar ? '📌 لديك مهمة مجدولة اليوم: ' : '📌 Scheduled today: ') + ttLbl(its[0]) + (its[0].time ? ' · ' + its[0].time : '') : (ar ? `📌 لديك ${its.length} مهام مجدولة اليوم` : `📌 You have ${its.length} scheduled tasks today`)
                        });
                        its.forEach(e => {
                            if (!e.time || S.nfired['t:' + k + ':' + e.id]) return;
                            const [h, m] = e.time.split(':').map(Number);
                            if (!S.nfired['b:' + k + ':' + e.id]) items.push({
                                key: 'b:' + k + ':' + e.id,
                                ts: at(h, m) - 10 * 6e4,
                                win: 10 * 6e4,
                                tag: 'nexa-' + k + '-' + e.id,
                                go: {
                                    k,
                                    id: e.id
                                },
                                msg: (ar ? '🔜 بعد 10 دقائق: ' : '🔜 In 10 min: ') + ttLbl(e)
                            });
                            items.push({
                                key: 't:' + k + ':' + e.id,
                                ts: at(h, m),
                                win: 720 * 6e4,
                                ri: 1,
                                tag: 'nexa-' + k + '-' + e.id,
                                go: {
                                    k,
                                    id: e.id
                                },
                                msg: (ar ? '⏰ حان موعد: ' : '⏰ Time for: ') + ttLbl(e),
                                msg2: (ar ? '⏰ فاتك موعد: ' : '⏰ Missed: ') + ttLbl(e)
                            })
                        });
                        if (pend && !S.nfired['p:' + k]) items.push({
                            key: 'p:' + k,
                            ts: at(18, 0),
                            win: 4 * 36e5,
                            tag: 'nexa-' + k + '-tasks',
                            go: {
                                tasks: 1
                            },
                            msg: ar ? `📝 لسه عندك ${pend} ${pend>2&&pend<11?'مهام':'مهمة'} ما اكتملتش` : `📝 ${pend} task${pend>1?'s':''} still to finish today`
                        })
                    }
                    armNext(items);
                    await swPut('sched', {
                        items,
                        lang: S.lang,
                        at: nxMs(),
                        off: window.NXCLOCK ? NXCLOCK.off() : 0
                    });
                    lastSched = items;
                    pushSend(items)
                } catch (e) {}
            }
            let nextT;

            function armNext(items) {
                clearTimeout(nextT);
                const n = nxMs(),
                    f = items.map(x => x.ts).filter(t => t > n);
                if (!f.length) return;
                nextT = setTimeout(() => {
                    checkSchedule();
                    queueSync()
                }, Math.min(Math.min(...f) - n + 400, 2e9))
            }
            async function setupBG() {
                try {
                    if (!('serviceWorker' in navigator) || !/^https?:$/.test(location.protocol)) return;
                    const reg = await navigator.serviceWorker.register('nexus-worker.js', { updateViaCache: 'none' });
                    await navigator.serviceWorker.ready;
                    try {
                        navigator.storage && navigator.storage.persist && navigator.storage.persist()
                    } catch (e) {}
                    await schedSync();
                    if ('Notification' in window && Notification.permission === 'granted' && 'periodicSync' in reg) {
                        try {
                            const tags = reg.periodicSync.getTags ? await reg.periodicSync.getTags() : [];
                            if (!tags.includes('nexa-check')) await reg.periodicSync.register('nexa-check', {
                                minInterval: 15 * 6e4
                            })
                        } catch (e) {}
                    }
                    if (await pushEnsure(reg) && lastSched) pushSend(lastSched)
                } catch (e) {}
            }
            if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
                navigator.serviceWorker.addEventListener('message', e => {
                    if (e.data && e.data.type === 'go') goNotif(e.data.go)
                });
                try {
                    navigator.permissions.query({
                        name: 'notifications'
                    }).then(p => {
                        p.onchange = setupBG
                    })
                } catch (e) {}
                (async () => {
                    const f = await swGet('fired');
                    if (f) {
                        Object.assign(S.nfired, f);
                        save()
                    }
                    setupBG()
                })()
            }
            const freeRot = () => {
                try {
                    if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock()
                } catch (e) {}
            };
            freeRot();
            document.addEventListener('fullscreenchange', freeRot);
            setInterval(checkSchedule, 30000);
            addEventListener('focus', checkSchedule);
            addEventListener('pageshow', checkSchedule);
            addEventListener('online', () => {
                checkSchedule();
                setupBG()
            });
            setInterval(() => {
                if (curView === 'home') renderHome()
            }, 15000);
            addEventListener('nexa:clock', () => {
                renderHome();
                renderTT();
                checkSchedule();
                queueSync()
            });
            queueSync();
            let bgAt = 0;
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) return;
                checkSchedule();
                if (Date.now() - bgAt > 6e4) {
                    bgAt = Date.now();
                    setupBG()
                }
            });
            setTimeout(checkSchedule, 1200);
            addEventListener('nexa:lang', () => {
                if (!nm.hidden) nmApply();
                if (!sh.hidden) {
                    ttLabels();
                    paintDays()
                }
            });
            (function bannerArt() {
                const MAP = {
                    tasks: '#/tasks',
                    timetable: '#/timetable',
                    library: '#/library',
                    notes: '#/notes',
                    smartboard: '#/smartboard',
                    calculator: '#/calculator',
                    focus: '#/focus'
                };
                const EXTRA = {
                    about: "<svg viewBox=\"0 0 220 200\" aria-hidden=\"true\"><defs><linearGradient id=\"aeG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#ffe08a\"/><stop offset=\"1\" stop-color=\"#e2902a\"/></linearGradient><radialGradient id=\"aeH\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient><filter id=\"aeS\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"170%\"><feDropShadow dx=\"0\" dy=\"9\" stdDeviation=\"7\" flood-color=\"#14606a\" flood-opacity=\".4\"/></filter></defs>\n<circle cx=\"110\" cy=\"100\" r=\"98\" fill=\"url(#aeH)\"/><circle cx=\"110\" cy=\"100\" r=\"92\" fill=\"none\" stroke=\"#f0b45f\" stroke-opacity=\".5\" stroke-width=\"2\" stroke-dasharray=\"3 8\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"100\" r=\"78\" fill=\"#f0b45f\" fill-opacity=\".14\"/>\n<g filter=\"url(#aeS)\"><circle cx=\"110\" cy=\"100\" r=\"62\" fill=\"url(#aeG)\"/></g><circle cx=\"110\" cy=\"100\" r=\"62\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"53\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".28\" stroke-width=\"1.5\"/>\n<g filter=\"url(#aeS)\"><path d=\"M110 64v44\" stroke=\"#fff\" stroke-width=\"19\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"136\" r=\"11\" fill=\"#fff\"/></g><path d=\"M111.5 66v44\" stroke=\"#a4620f\" stroke-opacity=\".22\" stroke-width=\"19\" stroke-linecap=\"round\" transform=\"translate(0 3)\"/>\n<path d=\"M68 70a50 50 0 0 1 62-26\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<circle cx=\"186\" cy=\"150\" r=\"9\" fill=\"#6aa7e0\" stroke=\"#fff\" stroke-width=\"2.5\"/><circle cx=\"30\" cy=\"112\" r=\"7\" fill=\"#5fc2a4\" stroke=\"#fff\" stroke-width=\"2.5\"/>\n<g fill=\"#fff\"><path d=\"M190 100l2.6 7.4 7.4 2.6-7.4 2.6-2.6 7.4-2.6-7.4-7.4-2.6 7.4-2.6z\"/><path d=\"M26 56l2 5.6 5.6 2-5.6 2-2 5.6-2-5.6-5.6-2 5.6-2z\" opacity=\".9\"/><circle cx=\"40\" cy=\"152\" r=\"3\"/><circle cx=\"168\" cy=\"30\" r=\"2.4\" opacity=\".9\"/></g></svg>",
                    settings: "<svg viewBox=\"0 0 220 200\" aria-hidden=\"true\"><defs><linearGradient id=\"seG\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#5fe0c6\"/><stop offset=\"1\" stop-color=\"#12857f\"/></linearGradient><radialGradient id=\"seH\" cx=\".5\" cy=\".5\" r=\".5\"><stop offset=\"0\" stop-color=\"#fff\" stop-opacity=\".9\"/><stop offset=\"1\" stop-color=\"#fff\" stop-opacity=\"0\"/></radialGradient><filter id=\"seS\" x=\"-30%\" y=\"-30%\" width=\"170%\" height=\"170%\"><feDropShadow dx=\"0\" dy=\"9\" stdDeviation=\"7\" flood-color=\"#14606a\" flood-opacity=\".4\"/></filter></defs>\n<circle cx=\"110\" cy=\"100\" r=\"98\" fill=\"url(#seH)\"/><circle cx=\"110\" cy=\"100\" r=\"92\" fill=\"none\" stroke=\"#2fb3a8\" stroke-opacity=\".5\" stroke-width=\"2\" stroke-dasharray=\"3 8\" stroke-linecap=\"round\"/><circle cx=\"110\" cy=\"100\" r=\"78\" fill=\"#2fb3a8\" fill-opacity=\".14\"/>\n<g filter=\"url(#seS)\"><circle cx=\"110\" cy=\"100\" r=\"62\" fill=\"url(#seG)\"/></g><circle cx=\"110\" cy=\"100\" r=\"62\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"3\"/><circle cx=\"110\" cy=\"100\" r=\"53\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".28\" stroke-width=\"1.5\"/>\n<g filter=\"url(#seS)\"><path d=\"M141.0 88.6 L151.2 91.8 L151.2 108.2 L141.0 111.4 L140.0 113.8 L144.9 123.3 L133.3 134.9 L123.8 130.0 L121.4 131.0 L118.2 141.2 L101.8 141.2 L98.6 131.0 L96.2 130.0 L86.7 134.9 L75.1 123.3 L80.0 113.8 L79.0 111.4 L68.8 108.2 L68.8 91.8 L79.0 88.6 L80.0 86.2 L75.1 76.7 L86.7 65.1 L96.2 70.0 L98.6 69.0 L101.8 58.8 L118.2 58.8 L121.4 69.0 L123.8 70.0 L133.3 65.1 L144.9 76.7 L140.0 86.2Z M124 100 a14 14 0 1 0 -28 0 a14 14 0 1 0 28 0Z\" fill=\"#fff\" fill-rule=\"evenodd\"/></g>\n<path d=\"M68 70a50 50 0 0 1 62-26\" fill=\"none\" stroke=\"#fff\" stroke-opacity=\".7\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n<g filter=\"url(#seS)\"><path d=\"M194.8 38.0 L198.7 39.1 L198.7 44.9 L194.8 46.0 L194.4 46.8 L196.5 50.3 L192.3 54.5 L188.8 52.4 L188.0 52.8 L186.9 56.7 L181.1 56.7 L180.0 52.8 L179.2 52.4 L175.7 54.5 L171.5 50.3 L173.6 46.8 L173.2 46.0 L169.3 44.9 L169.3 39.1 L173.2 38.0 L173.6 37.2 L171.5 33.7 L175.7 29.5 L179.2 31.6 L180.0 31.2 L181.1 27.3 L186.9 27.3 L188.0 31.2 L188.8 31.6 L192.3 29.5 L196.5 33.7 L194.4 37.2Z M189 42 a5 5 0 1 0 -10 0 a5 5 0 1 0 10 0Z\" fill=\"#f6c453\" stroke=\"#fff\" stroke-width=\"2\" fill-rule=\"evenodd\"/></g><circle cx=\"34\" cy=\"132\" r=\"8\" fill=\"#6aa7e0\" stroke=\"#fff\" stroke-width=\"2.5\"/>\n<g fill=\"#fff\"><path d=\"M190 100l2.6 7.4 7.4 2.6-7.4 2.6-2.6 7.4-2.6-7.4-7.4-2.6 7.4-2.6z\"/><path d=\"M26 56l2 5.6 5.6 2-5.6 2-2 5.6-2-5.6-5.6-2 5.6-2z\" opacity=\".9\"/><circle cx=\"40\" cy=\"152\" r=\"3\"/><circle cx=\"168\" cy=\"30\" r=\"2.4\" opacity=\".9\"/></g></svg>"
                };
                const SUB = {
                    library: 'Your books and PDFs, always within reach.',
                    notes: 'Capture ideas before they slip away.',
                    about: 'The story behind NEXUS.',
                    settings: 'Make NEXUS feel like yours.'
                };
                const uniq = (html, id) => {
                    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]);
                    let o = html;
                    ids.forEach(i => {
                        o = o.split('id="' + i + '"').join('id="' + i + '-bn-' + id + '"').split('url(#' + i + ')').join('url(#' + i + '-bn-' + id + ')').split('href="#' + i + '"').join('href="#' + i + '-bn-' + id + '"')
                    });
                    o = o.replace('class="art"', 'class="banner-art"');
                    if (o.indexOf('class="banner-art"') < 0) o = o.replace('<svg ', '<svg class="banner-art" ');
                    return o
                };
                for (const id of ['tasks', 'timetable', 'library', 'notes', 'smartboard', 'calculator', 'focus', 'about', 'settings']) {
                    const sec = document.getElementById('v-' + id);
                    if (!sec) continue;
                    let ban = sec.querySelector('.section-banner');
                    if (!ban) {
                        const h = sec.querySelector('h1.pg');
                        if (!h) continue;
                        ban = document.createElement('div');
                        ban.className = 'section-banner';
                        const copy = document.createElement('div');
                        copy.className = 'banner-copy';
                        const ey = document.createElement('span');
                        ey.className = 'eyebrow';
                        ey.setAttribute('data-t', '');
                        ey.textContent = 'YOUR PERSONAL WORKSPACE';
                        copy.appendChild(ey);
                        copy.appendChild(h);
                        if (SUB[id]) {
                            const p = document.createElement('p');
                            p.setAttribute('data-t', '');
                            p.textContent = SUB[id];
                            copy.appendChild(p)
                        }
                        ban.appendChild(copy);
                        sec.insertBefore(ban, sec.firstChild)
                    }
                    if (ban.querySelector('.banner-art-wrap')) continue;
                    let svg = null;
                    if (MAP[id]) {
                        const src = document.querySelector('#v-home a.fc[href="' + MAP[id] + '"] svg.art');
                        if (src) svg = src.outerHTML
                    } else svg = EXTRA[id];
                    if (!svg) continue;
                    const w = document.createElement('div');
                    w.className = 'banner-art-wrap';
                    w.setAttribute('aria-hidden', 'true');
                    w.innerHTML = uniq(svg, id);
                    ban.classList.add('has-art');
                    ban.appendChild(w)
                }
            })();
            Object.assign(AR, {
                'Calculator': 'الآلة الحاسبة',
                'Drag to reorder': 'اسحب لإعادة الترتيب',
                'Delete this task?': 'حذف هذه المهمة؟',
                'Remove this scheduled task?': 'إزالة هذه المهمة المجدولة؟',
                'Your own order · drag the handle to rearrange': 'ترتيبك الخاص · اسحب المقبض لإعادة الترتيب',
                'Sorted from easiest to hardest · drag the handle to rearrange': 'مرتبة من الأسهل للأصعب · اسحب المقبض لإعادة الترتيب',
                'Reset order': 'استعادة الترتيب الأصلي',
                'Type with your keyboard': 'اكتب بلوحة المفاتيح',
                'SHIFT and ALPHA unlock more functions': 'SHIFT وALPHA تفتحان دوال أكثر',
                'Landscape view for a bigger screen': 'العرض الأفقي لشاشة أكبر',
                'Your progress': 'تقدمك',
                'Tasks completed': 'مهام مكتملة',
                '7 tools in one place': '٧ أدوات في مكان واحد',
                'Saved on your device': 'محفوظ على جهازك',
                'Arabic & English': 'العربية والإنجليزية',
                'A full scientific calculator for your study sessions, with a landscape view and an expanded mode.': 'آلة حاسبة علمية كاملة لحصصك الدراسية، مع عرض أفقي ووضع موسّع.',
                'Scientific Calculator': 'الآلة الحاسبة العلمية',
                'Landscape view': 'عرض أفقي',
                'Portrait view': 'عرض رأسي',
                'Full screen': 'ملء الشاشة',
                'Exit full screen': 'الخروج من ملء الشاشة',
                'Solve, Calculate, Check': 'احسب وحلّ وتحقق',
                'A full scientific calculator for your study sessions.': 'آلة حاسبة علمية كاملة لحصصك الدراسية.',
                'Smart Board': 'السبورة الذكية',
                'Draw, Explain, Present': 'ارسم واشرح وقدّم',
                'Draw, explain and present on a smart whiteboard. We’re putting the finishing touches on it.': 'ارسم واشرح وقدّم على سبورة ذكية. نضع اللمسات الأخيرة عليها.'
            });
            (() => {
                const A = {
                    'Focus Timer': 'مؤقت المذاكرة',
                    'Study with focus': 'ذاكر بتركيز',
                    'Focus': 'تركيز',
                    'Short break': 'استراحة قصيرة',
                    'Long break': 'استراحة طويلة',
                    'Start': 'ابدأ',
                    'Pause': 'إيقاف مؤقت',
                    'Reset': 'إعادة',
                    'Skip': 'تخطي',
                    'Music': 'الموسيقى',
                    'Off': 'إيقاف',
                    'Lofi chill': 'لو-فاي هادئ',
                    'Deep space': 'فضاء عميق',
                    'Rain': 'مطر',
                    'Ocean waves': 'أمواج البحر',
                    'Fireplace': 'مدفأة',
                    'My music': 'موسيقاي',
                    'Add songs': 'إضافة أغاني',
                    'YouTube': 'يوتيوب',
                    'Search YouTube': 'ابحث في يوتيوب',
                    'Search YouTube or paste a link': 'ابحث في يوتيوب أو الصق رابط',
                    'Search a song, or paste a YouTube link to play it': 'ابحث عن أغنية، أو الصق لينك يوتيوب وهيشتغل على طول',
                    'Now playing': 'بيشتغل دلوقتي',
                    'Results': 'النتايج',
                    'Searching…': 'جاري البحث…',
                    'Type a few words to search.': 'اكتب كلمة أو كلمتين للبحث.',
                    'No results. Try other words.': 'ما فيش نتايج. جرّب كلمات تانية.',
                    'Could not find a video or playlist in that link.': 'مش لاقي فيديو أو قائمة تشغيل في الرابط ده.',
                    'Search is not ready yet. The site owner needs to set it up. Links still work.': 'البحث لسه مش جاهز، لازم يتضبط الأول. الروابط شغّالة عادي.',
                    'Search is not available right now. Try again later.': 'البحث مش شغال دلوقتي. جرّب بعدين.',
                    'This video cannot be played here. Try another one.': 'الفيديو ده مش هيشتغل هنا. جرّب فيديو تاني.',
                    'YouTube could not load. Check your connection.': 'يوتيوب مش راضي يحمّل. اتأكد من النت.',
                    'Repeat': 'تكرار',
                    'Auto-start next': 'ابدأ التالي تلقائيًا',
                    'min': 'دقيقة',
                    'Sessions today': 'جلسات اليوم',
                    'Focus time': 'وقت التركيز',
                    'Session': 'جلسة',
                    'Time is up! Take a break.': 'انتهى الوقت! خذ استراحة.',
                    'Break is over. Back to focus!': 'انتهت الاستراحة. نرجع للتركيز!',
                    'No songs yet. Add files from your device.': 'لسه مفيش أغاني. أضف ملفات من جهازك.',
                    'Volume': 'الصوت',
                    'Sound': 'الصوت',
                    'Tap a sound to preview it for 3 seconds. It plays while the timer runs.': 'اضغط على صوت لمعاينته ٣ ثوانٍ، ويشتغل مع المؤقت ويتوقف معه.',
                    'Background': 'الخلفية',
                    'Digital timer': 'تايمر رقمي',
                    'Ring timer': 'تايمر دائري',
                    'Stay in the zone with a calm timer, soft sounds and a view you love.': 'ركّز بهدوء مع مؤقت وأصوات هادئة وخلفية تحبها.'
                };
                for (const k in A)
                    if (!AR[k]) AR[k] = A[k];
                const FK = 'nexa.focus.v1',
                    D = Object.assign({
                        f: 30,
                        skin: 'ring',
                        s: 5,
                        l: 15,
                        auto: 0,
                        vol: 60,
                        rep: 0,
                        day: '',
                        n: 0,
                        min: 0,
                        done: 0
                    }, (() => {
                        try {
                            return JSON.parse(localStorage.getItem(FK)) || {}
                        } catch (e) {
                            return {}
                        }
                    })()),
                    save2 = () => {
                        try {
                            localStorage.setItem(FK, JSON.stringify(window.__nxRoomSnap ? Object.assign({}, D, window.__nxRoomSnap) : D))
                        } catch (e) {}
                    };
                const ST = $('#fxStage'),
                    T0 = document.title,
                    PRE = {
                        f: [15, 25, 30, 45, 60],
                        s: [3, 5, 10],
                        l: [15, 20, 30, 45]
                    };
                const LIM = {
                        f: [1, 360],
                        s: [1, 10],
                        l: [11, 360]
                    },
                    clampM = (m, v) => Math.max(LIM[m][0], Math.min(LIM[m][1], Math.round(+v) || D[m]));
                ['f', 's', 'l'].forEach(m => {
                    D[m] = clampM(m, D[m])
                });
                let lockT = 0;
                const lockHint = () => {
                    const n = Date.now();
                    if (n - lockT < 3000) return;
                    lockT = n;
                    toast(tr('Time is locked during a session — reset or skip to change it'))
                };
                if (D.day !== ymd(new Date())) {
                    D.day = ymd(new Date());
                    D.n = 0;
                    D.min = 0
                }
                let wantSound = false,
                    pausedBySound = false;
                let fm = 'f',
                    rem = D.f * 60,
                    end = 0,
                    run = false,
                    act = false,
                    tk;
                const len = m => D[m] * 60,
                    left = () => run ? Math.max(0, Math.ceil((end - Date.now()) / 1000)) : rem;

                const SK = () => D.skin === 'digits' ? 'digits' : 'ring';
                const SKI = {
                    toDigits: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6.5" width="7.2" height="11" rx="2.6"/><rect x="13.8" y="6.5" width="7.2" height="11" rx="2.6"/></svg>',
                    toRing: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke-width="2.6"/></svg>'
                };

                function fxTime(txt) {
                    const T = $('#fxT');
                    if (SK() === 'digits') return fxDigits(txt);
                    if (T._c) {
                        T._c = null;
                        T.textContent = txt;
                        return
                    }
                    if (T.textContent !== txt) T.textContent = txt
                }

                function fxDigits(txt) {
                    const T = $('#fxT'),
                        chars = txt.split(''),
                        rm = matchMedia('(prefers-reduced-motion: reduce)').matches,
                        pv = s => {
                            const p = s.split(':');
                            return +p[0] * 60 + +p[1]
                        };
                    if (!T._c || T._c.length !== chars.length) {
                        T.innerHTML = '';
                        T._c = chars.map(ch => {
                            const c = document.createElement('span');
                            if (ch === ':') {
                                c.className = 'cl';
                                c.textContent = ':'
                            } else {
                                c.className = 'dg';
                                const i = document.createElement('i');
                                i.textContent = ch;
                                c.appendChild(i)
                            }
                            c._ch = ch;
                            T.appendChild(c);
                            return c
                        });
                        T._v = pv(txt);
                        return
                    }
                    const nv = pv(txt),
                        dir = nv > T._v ? 1 : -1;
                    T._v = nv;
                    chars.forEach((ch, k) => {
                        const c = T._c[k];
                        if (ch === ':' || c._ch === ch) return;
                        c._ch = ch;
                        const old = c.lastElementChild,
                            n = document.createElement('i');
                        n.textContent = ch;
                        c.appendChild(n);
                        while (c.children.length > 3) c.firstElementChild.remove();
                        if (rm) {
                            old && old.remove();
                            return
                        }
                        const d = run ? 340 : 460,
                            ez = 'cubic-bezier(.2,.85,.25,1)',
                            f = dir > 0 ? ['70%', '-70%'] : ['-70%', '70%'];
                        n.animate([{
                            transform: `translateY(${f[0]})`,
                            opacity: 0,
                            filter: 'blur(6px)'
                        }, {
                            transform: 'none',
                            opacity: 1,
                            filter: 'blur(0)'
                        }], {
                            duration: d,
                            easing: ez,
                            fill: 'backwards'
                        });
                        if (old) {
                            const a = old.animate([{
                                transform: 'none',
                                opacity: 1,
                                filter: 'blur(0)'
                            }, {
                                transform: `translateY(${f[1]})`,
                                opacity: 0,
                                filter: 'blur(6px)'
                            }], {
                                duration: d,
                                easing: ez,
                                fill: 'forwards'
                            });
                            a.onfinish = () => old.remove()
                        }
                    })
                }

                function render() {
                    if (dlReady) {
                        RING.classList.toggle('locked', !!act);
                        RING.classList.toggle('adj', SK() === 'digits' && !act && rem >= len(fm))
                    }
                    ST.classList.toggle('fx-act', act);
                    ST.classList.toggle('fx-run', run);
                    ST.classList.toggle('fx-l3', Math.floor(left() / 60) >= 100);
                    const C = 2 * Math.PI * 118,
                        r = left(),
                        tot = len(fm),
                        mm = String(Math.floor(r / 60)).padStart(2, '0'),
                        ss = String(r % 60).padStart(2, '0'),
                        p = $('#fxPrg');
                    fxTime(mm + ':' + ss);
                    p.style.strokeDasharray = C;
                    p.style.strokeDashoffset = C * (1 - r / tot);
                    $('#fxL').textContent = tr(fm === 'f' ? 'Focus' : fm === 's' ? 'Short break' : 'Long break') + (fm === 'f' ? ' · ' + tr('Session') + ' ' + (D.done % 4 + 1) : '');
                    $('#fxGo').textContent = run ? tr('Pause') : tr('Start');
                    document.title = run ? mm + ':' + ss + ' · NEXUS' : T0;
                    document.querySelectorAll('#fxTabs button').forEach(b => b.classList.toggle('on', b.dataset.m === fm));
                    $('#fxPre').innerHTML = PRE[fm].map(v => `<button type="button" data-v="${v}" class="${v===D[fm]?'on':''}" ${act?'disabled':''}>${v}</button>`).join('');
                    const mi = $('#fxMin');
                    mi.min = LIM[fm][0];
                    mi.max = LIM[fm][1];
                    if (document.activeElement !== mi) mi.value = D[fm];
                    mi.disabled = act;
                    $('#fxAuto').checked = !!D.auto;
                    $('#fxStat').textContent = tr('Sessions today') + ': ' + D.n + ' · ' + tr('Focus time') + ': ' + D.min + ' ' + tr('min');
                    dialSync();
                    window.__nxAwake && window.__nxAwake(run);
                    window.NXFocus && NXFocus._r && NXFocus._r()
                }
                function mode(m) {
                    pausedBySound = false;
                    clearInterval(tk);
                    run = false;
                    act = false;
                    fm = m;
                    rem = len(m);
                    render();
                    soundSync()
                }

                function pause() {
                    rem = left();
                    run = false;
                    clearInterval(tk);
                    render();
                    soundHold()
                }

                function start() {
                    pausedBySound = false;
                    if (run) return pause();
                    if (rem <= 0) rem = len(fm);
                    end = Date.now() + rem * 1000;
                    run = true;
                    act = true;
                    clearInterval(tk);
                    tk = setInterval(tick, 250);
                    try {
                        if (AC && AC.state === 'suspended') AC.resume()
                    } catch (e) {}
                    render();
                    soundSync()
                }

                function tick() {
                    Date.now() >= end ? done() : render()
                }

                function chime() {
                    try {
                        const c = ac();
                        [659, 784, 1047].forEach((f, i) => tone(f, c.currentTime + i * .28, 1.6, 'sine', .25, c.destination, .01))
                    } catch (e) {}
                }

                function shake() {
                    const r = ST.querySelector('.fx-ring');
                    if (!r) return;
                    r.classList.remove('fx-shake');
                    void r.offsetWidth;
                    r.classList.add('fx-shake');
                    setTimeout(() => r.classList.remove('fx-shake'), 1500);
                    try {
                        navigator.vibrate && navigator.vibrate([200, 100, 200, 100, 300])
                    } catch (e) {}
                }

                function done() {
                    clearInterval(tk);
                    run = false;
                    chime();
                    shake();
                    const wasF = fm === 'f';
                    if (wasF) {
                        D.done++;
                        D.n++;
                        D.min += D.f;
                        save2()
                    }
                    fireN(wasF ? '🎯 ' + tr('Time is up! Take a break.') : '⏰ ' + tr('Break is over. Back to focus!'), null, true);
                    mode(wasF ? (D.done % 4 === 0 ? 'l' : 's') : 'f');
                    if (D.auto) start()
                }
                document.addEventListener('click', e => {
                    const t = e.target;
                    if (t.closest('#fxTabs button')) mode(t.closest('#fxTabs button').dataset.m)
                });
                $('#fxGo').onclick = start;
                const DEF = {
                    f: 30,
                    s: 5,
                    l: 15
                };
                $('#fxReset').onclick = () => {
                    D[fm] = DEF[fm];
                    save2();
                    mode(fm)
                };
                $('#fxSkip').onclick = () => {
                    if (fm === 'f') {
                        mode('s')
                    } else mode('f')
                };
                $('#fxPre').onclick = e => {
                    const b = e.target.closest('button');
                    if (!b || act) return;
                    D[fm] = +b.dataset.v;
                    rem = len(fm);
                    save2();
                    render()
                };
                $('#fxMin').onchange = e => {
                    if (act) {
                        e.target.value = D[fm];
                        return lockHint()
                    }
                    const raw = Math.round(+e.target.value) || D[fm];
                    if (fm === 's' && raw > 10) toast(tr('Short break can’t be longer than 10 minutes'));
                    if (fm === 'l' && raw < 11) toast(tr('Long break must be at least 11 minutes'));
                    D[fm] = clampM(fm, raw);
                    e.target.value = D[fm];
                    rem = len(fm);
                    save2();
                    render()
                };
                $('#fxAuto').onchange = e => {
                    D.auto = e.target.checked ? 1 : 0;
                    save2()
                };
                addEventListener('nexa:lang', () => {
                    render();
                    renderSt()
                });
                var dlReady = false,
                    HIT = null;
                const RING = ST.querySelector('.fx-ring'),
                    SV = RING.querySelector('svg'),
                    NS = 'http://www.w3.org/2000/svg',
                    mkE = (t, a) => {
                        const e = document.createElementNS(NS, t);
                        for (const k in a) e.setAttribute(k, a[k]);
                        return e
                    };
                const tkG = mkE('g', {
                    class: 'fx-ticks'
                });
                for (let i = 0; i < 60; i++) {
                    const a = i / 60 * 6.2832,
                        mj = i % 5 === 0,
                        r1 = mj ? 124 : 127,
                        r2 = mj ? 133 : 131;
                    tkG.append(mkE('line', {
                        x1: 130 + Math.cos(a) * r1,
                        y1: 130 + Math.sin(a) * r1,
                        x2: 130 + Math.cos(a) * r2,
                        y2: 130 + Math.sin(a) * r2,
                        class: mj ? 'mj' : ''
                    }))
                }
                const kH = mkE('circle', {
                        r: 11,
                        class: 'fx-kh'
                    }),
                    kN = mkE('circle', {
                        r: 5.5,
                        class: 'fx-kn'
                    }),
                    kC = mkE('circle', {
                        r: 2,
                        class: 'fx-kc'
                    });
                SV.append(tkG, kH, kN, kC);
                const dh = document.createElement('small');
                dh.className = 'fx-dh';
                RING.append(dh);
                HIT = document.createElement('i');
                HIT.className = 'fx-kh-hit';
                RING.append(HIT);
                const dhT = () => {
                    const ar = document.documentElement.lang === 'ar';
                    dh.textContent = SK() === 'digits' ? (ar ? 'مرّر أو اسحب لضبط الوقت' : 'SCROLL OR SWIPE TO SET') : (ar ? 'اسحب لضبط الوقت' : 'DRAG TO SET')
                };
                dhT();
                addEventListener('nexa:lang', dhT);
                try {
                    if (localStorage.getItem('nexa.fx.dh')) RING.classList.add('used')
                } catch (e) {}
                RING.setAttribute('role', 'slider');
                RING.setAttribute('tabindex', '0');
                RING.setAttribute('aria-valuemin', '1');
                RING.setAttribute('aria-valuemax', '360');
                RING.setAttribute('aria-orientation', 'circular');
                RING.setAttribute('aria-label', 'Timer minutes');

                function dialSync() {
                    if (!dlReady) return;
                    const tot = Math.max(1, len(fm)),
                        r = left(),
                        full = !run && r >= tot,
                        f = Math.max(.002, Math.min(1, r / tot)),
                        kf = full ? ((D[fm] % 60) || 60) / 60 : f,
                        a = kf * 6.2832,
                        x = 130 + 118 * Math.cos(a),
                        y = 130 + 118 * Math.sin(a);
                    [kH, kN, kC].forEach(n => {
                        n.setAttribute('cx', x);
                        n.setAttribute('cy', y)
                    });
                    if (HIT) {
                        HIT.style.left = (130 + 118 * Math.sin(a)) / 260 * 100 + '%';
                        HIT.style.top = (130 - 118 * Math.cos(a)) / 260 * 100 + '%'
                    }
                    const on = Math.round(kf * 60);
                    for (let i = 0; i < 60; i++) tkG.children[i].classList.toggle('on', i < on);
                    const vn = full ? D[fm] : Math.max(1, Math.ceil(r / 60));
                    RING.setAttribute('aria-valuemin', LIM[fm][0]);
                    RING.setAttribute('aria-valuemax', LIM[fm][1]);
                    RING.setAttribute('aria-valuenow', vn);
                    RING.setAttribute('aria-valuetext', vn + ' min')
                }
                let dr = null,
                    lt = 0,
                    lw = 0;
                const popT = () => {
                        const t = $('#fxT');
                        t.classList.remove('pop');
                        void t.offsetWidth;
                        t.classList.add('pop')
                    },
                    tickFx = () => {
                        const n = Date.now();
                        if (n - lt < 40) return;
                        lt = n;
                        try {
                            navigator.vibrate && navigator.vibrate(4)
                        } catch (e) {}
                        try {
                            if (S.sound) {
                                const c = ac();
                                tone(2200, c.currentTime, .025, 'sine', .035, c.destination, .002)
                            }
                        } catch (e) {}
                    },
                    used = () => {
                        if (!RING.classList.contains('used')) {
                            RING.classList.add('used');
                            try {
                                localStorage.setItem('nexa.fx.dh', '1')
                            } catch (e) {}
                        }
                    },
                    setMin = m => {
                        m = clampM(fm, m);
                        if (m === D[fm] || act || rem < len(fm)) return false;
                        D[fm] = m;
                        rem = len(fm);
                        render();
                        popT();
                        tickFx();
                        return true
                    },
                    angOf = e => {
                        const r = RING.getBoundingClientRect();
                        return Math.atan2(e.clientX - (r.left + r.width / 2), -(e.clientY - (r.top + r.height / 2))) * 180 / Math.PI
                    };
                RING.addEventListener('pointerdown', e => {
                    if (!act) return;
                    if (dr) dEnd();
                    lockHint();
                    e.stopImmediatePropagation()
                }, true);
                RING.addEventListener('pointermove', e => {
                    if (!act) return;
                    if (dr) dEnd();
                    e.stopImmediatePropagation()
                }, true);
                RING.addEventListener('pointerdown', e => {
                    if (e.button > 0 || act || SK() === 'digits') return;
                    if (e.pointerType === 'touch' && !(e.target.closest && e.target.closest('.fx-kh-hit'))) return;
                    try {
                        RING.setPointerCapture(e.pointerId)
                    } catch (x) {}
                    const full = !run && rem >= len(fm);
                    dr = {
                        a: angOf(e),
                        full,
                        acc: D[fm] * 6,
                        f: left() / Math.max(1, len(fm))
                    };
                    RING.classList.add('dragging');
                    used()
                });
                RING.addEventListener('pointermove', e => {
                    if (!dr) return;
                    if (act) return dEnd();
                    const a = angOf(e);
                    let dl = a - dr.a;
                    if (dl > 180) dl -= 360;
                    if (dl < -180) dl += 360;
                    dr.a = a;
                    if (dr.full) {
                        dr.acc = Math.max(LIM[fm][0] * 6, Math.min(LIM[fm][1] * 6, dr.acc + dl));
                        setMin(dr.acc / 6)
                    } else {
                        dr.f = Math.max(.004, Math.min(1, dr.f + dl / 360));
                        const nr = Math.max(1, Math.round(len(fm) * dr.f));
                        if (nr !== left()) {
                            rem = nr;
                            if (run) end = Date.now() + nr * 1000;
                            render();
                            tickFx()
                        }
                    }
                });
                const dEnd = () => {
                    if (!dr) return;
                    dr = null;
                    RING.classList.remove('dragging');
                    save2()
                };
                RING.addEventListener('pointerup', dEnd);
                RING.addEventListener('pointercancel', dEnd);
                RING.addEventListener('wheel', e => {
                    if (act || rem < len(fm) || SK() === 'digits') return;
                    if (!ST.classList.contains('max') && document.activeElement !== RING) return;
                    e.preventDefault();
                    const n = Date.now();
                    if (n - lw < 35) return;
                    lw = n;
                    used();
                    if (setMin(D[fm] + (e.deltaY < 0 ? 1 : -1) * (e.shiftKey ? 5 : 1))) save2()
                }, {
                    passive: false
                });
                RING.addEventListener('keydown', e => {
                    if (act || rem < len(fm)) return;
                    const k = {
                        ArrowRight: 1,
                        ArrowUp: 1,
                        ArrowLeft: -1,
                        ArrowDown: -1,
                        PageUp: 5,
                        PageDown: -5
                    } [e.key];
                    if (k) {
                        e.preventDefault();
                        used();
                        if (setMin(D[fm] + k)) save2()
                    } else if (e.key === 'Home') {
                        e.preventDefault();
                        setMin(1)
                    } else if (e.key === 'End') {
                        e.preventDefault();
                        setMin(60)
                    }
                });
                dlReady = true;

                {
                    const can = () => SK() === 'digits' && !act && rem >= len(fm),
                        onNum = e => e.target.closest && e.target.closest('#fxT'),
                        WHEEL_PX = 120,
                        DRAG_PX = 38,
                        MIN_GAP = 80;
                    let acc = 0,
                        at = 0,
                        ls = 0,
                        gd = null;
                    RING.addEventListener('wheel', e => {
                        if (SK() !== 'digits' || !onNum(e) || !can()) return;
                        e.preventDefault();
                        const n = Date.now(),
                            raw = e.deltaY || e.deltaX,
                            d = e.deltaMode ? Math.sign(raw) * WHEEL_PX : raw;
                        if (n - at > 600) acc = 0;
                        at = n;
                        acc += d;
                        const s = Math.trunc(acc / WHEEL_PX);
                        if (!s) return;
                        acc -= s * WHEEL_PX;
                        if (n - ls < MIN_GAP) return;
                        ls = n;
                        used();
                        if (setMin(D[fm] + Math.max(-3, Math.min(3, -s)) * (e.shiftKey ? 5 : 1))) save2()
                    }, {
                        passive: false
                    });
                    const gEnd = () => {
                        if (!gd) return;
                        gd = null;
                        RING.classList.remove('dgdrag');
                        save2()
                    };
                    RING.addEventListener('pointerdown', e => {
                        if (SK() !== 'digits' || e.button > 0 || !onNum(e) || !can()) return;
                        gd = {
                            y: e.clientY,
                            base: D[fm]
                        };
                        try {
                            RING.setPointerCapture(e.pointerId)
                        } catch (x) {}
                        RING.classList.add('dgdrag');
                        used()
                    });
                    RING.addEventListener('pointermove', e => {
                        if (!gd) return;
                        if (!can()) return gEnd();
                        const dy = gd.y - e.clientY,
                            a = Math.abs(dy);
                        setMin(gd.base + Math.sign(dy) * Math.round(a / DRAG_PX + Math.pow(a / 280, 2) * 3))
                    });
                    RING.addEventListener('pointerup', gEnd);
                    RING.addEventListener('pointercancel', gEnd);

                    const skinUI = reset => {
                        const dg = SK() === 'digits',
                            b = $('#fxSkin'),
                            lb = tr(dg ? 'Ring timer' : 'Digital timer');
                        ST.dataset.skin = dg ? 'digits' : 'ring';
                        b.innerHTML = dg ? SKI.toRing : SKI.toDigits;
                        b.setAttribute('aria-label', lb);
                        b.title = lb;
                        RING.setAttribute('aria-orientation', dg ? 'vertical' : 'circular');
                        dhT();
                        if (reset) {
                            const T = $('#fxT');
                            T._c = null;
                            T._v = undefined;
                            T.textContent = ''
                        }
                    };
                    $('#fxSkin').onclick = () => {
                        D.skin = SK() === 'digits' ? 'ring' : 'digits';
                        save2();
                        skinUI(true);
                        render();
                        RING.classList.remove('fx-skin-in');
                        void RING.offsetWidth;
                        RING.classList.add('fx-skin-in')
                    };
                    addEventListener('nexa:lang', () => skinUI(false));
                    skinUI(true);
                    render()
                }
                const FS_EXP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
                    FS_CMP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
                const fsSet = on => {
                        ST.classList.toggle('max', on);
                        document.body.classList.toggle('fx-max', on);
                        $('#fxFs').innerHTML = on ? FS_CMP : FS_EXP
                    },
                    fsOf = () => document.fullscreenElement || document.webkitFullscreenElement,
                    exitFS = () => {
                        try {
                            const f = document.exitFullscreen || document.webkitExitFullscreen;
                            if (fsOf() === ST) f.call(document)
                        } catch (e) {}
                    };
                $('#fxFs').onclick = () => {
                    const on = !ST.classList.contains('max');
                    fsSet(on);
                    if (!on) return exitFS();
                    try {
                        const r = (ST.requestFullscreen || ST.webkitRequestFullscreen).call(ST);
                        if (r && r.catch) r.catch(() => {})
                    } catch (e) {}
                };
                const fsChg = () => {
                    if (fsOf() !== ST && ST.classList.contains('max')) fsSet(false)
                };
                document.addEventListener('fullscreenchange', fsChg);
                document.addEventListener('webkitfullscreenchange', fsChg);
                addEventListener('keydown', e => {
                    if (e.key === 'Escape' && ST.classList.contains('max')) fsSet(false)
                });
                addEventListener('hashchange', () => {
                    if (location.hash !== '#/focus') {
                        fsSet(false);
                        exitFS()
                    }
                });
                let AC, MG, NB, bus, st, nodes = [],
                    aud = null,
                    pl = [],
                    pi = 0,
                    cur = 'off',
                    pvT = 0,
                    playing = null;
                const ac = () => {
                    if (!AC) {
                        AC = new(window.AudioContext || window.webkitAudioContext)();
                        MG = AC.createGain();
                        const cp = AC.createDynamicsCompressor();
                        cp.threshold.value = -18;
                        cp.knee.value = 24;
                        cp.ratio.value = 3.5;
                        cp.attack.value = .008;
                        cp.release.value = .3;
                        const lp = AC.createBiquadFilter();
                        lp.type = 'lowpass';
                        lp.frequency.value = 12000;
                        MG.connect(cp);
                        cp.connect(lp);
                        lp.connect(AC.destination);
                        NB = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate);
                        const d = NB.getChannelData(0);
                        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
                    }
                    if (AC.state === 'suspended') AC.resume();
                    MG.gain.value = D.vol / 100 * .9;
                    return AC
                };

                const tone = (f, t, d, ty, v, dst, att = .02) => {
                    const o = AC.createOscillator(),
                        g = AC.createGain();
                    o.type = ty;
                    o.frequency.value = f;
                    g.gain.setValueAtTime(0, t);
                    g.gain.linearRampToValueAtTime(v, t + att);
                    g.gain.exponentialRampToValueAtTime(.0001, t + d);
                    o.connect(g);
                    g.connect(dst);
                    o.start(t);
                    o.stop(t + d + .05)
                };

                const bs = (f, t, d, v, dst) => {
                    const o = AC.createOscillator(),
                        g = AC.createGain(),
                        lp = AC.createBiquadFilter();
                    o.type = 'triangle';
                    o.frequency.value = f;
                    lp.type = 'lowpass';
                    lp.frequency.value = 380;
                    g.gain.setValueAtTime(.0001, t);
                    g.gain.linearRampToValueAtTime(v, t + .02);
                    g.gain.setTargetAtTime(.0001, t + .05, d / 3.5);
                    o.connect(lp);
                    lp.connect(g);
                    g.connect(dst);
                    o.start(t);
                    o.stop(t + d * 1.4 + .2)
                };

                const fdb = () => new Promise((ok, no) => {
                    const q = indexedDB.open('nexa-focus', 1);
                    q.onupgradeneeded = () => q.result.createObjectStore('t', {
                        keyPath: 'id',
                        autoIncrement: true
                    });
                    q.onsuccess = () => ok(q.result);
                    q.onerror = () => no(q.error)
                });
                const fx = async (mode, fn) => {
                    try {
                        const d = await fdb();
                        return await new Promise(ok => {
                            const t = d.transaction('t', mode),
                                r = fn(t.objectStore('t'));
                            t.oncomplete = () => ok(r && r.result);
                            t.onerror = () => ok([])
                        })
                    } catch (e) {
                        return []
                    }
                };
                const loadList = async () => {
                    pl = (await fx('readonly', o => o.getAll())) || [];
                    renderList()
                };

                function renderList() {
                    const L = $('#fxList'), eq = '<b class="fx-eq" aria-hidden="true"><u></u><u></u><u></u></b>';
                    L.innerHTML = pl.length ? pl.map((x, i) => {
                        const on = cur === 'mine' && i === pi;
                        return `<div class="${on ? 'on' : ''}"><span class="fx-n" data-i="${i}" role="button" tabindex="0" aria-label="${esc(x.name)}"><em>${i + 1}</em>${eq}</span><span class="fx-t" data-i="${i}">${esc(x.name)}</span><button type="button" class="fx-rm" data-d="${x.id}" title="${tr('Remove song')}" aria-label="${tr('Remove song')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg></button></div>`
                    }).join('') : `<p class="fx-empty"><i><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg></i>${tr('No songs yet. Add files from your device.')}</p>`;
                    $('#fxNm').textContent = pl[pi] ? pl[pi].name : '—';
                    $('#fxCnt').textContent = pl.length;
                    $('#fxPos').textContent = pl.length ? (pi + 1) + ' / ' + pl.length : '';
                    $('#fxMine').classList.toggle('empty', !pl.length)
                }

                function play(i) {
                    if (!pl.length) return;
                    pi = (i + pl.length) % pl.length;
                    if (!aud) {
                        aud = new Audio();
                        aud.addEventListener('ended', () => play(pi + 1));
                        aud.addEventListener('play', () => { ppI(false); onSoundPlay(aud) });
                        aud.addEventListener('pause', () => { ppI(true); onSoundPause(aud) });
                        aud.addEventListener('error', soundFailed)
                    }
                    if (aud.src) URL.revokeObjectURL(aud.src);
                    aud.src = URL.createObjectURL(pl[pi].blob);
                    window.NXFocus && NXFocus._t && NXFocus._t(pl[pi]);
                    aud.volume = D.vol / 100;
                    aud.loop = !!D.rep;
                    wantSound = true;
                    aud.play().catch(() => {});
                    pv3();
                    renderList()
                }
                function pv3() {
                    clearTimeout(pvT);
                    if (!run) pvT = setTimeout(() => {
                        if (!run) stopAll()
                    }, 3000)
                }
                $('#fxFile').onchange = async e => {
                    for (const f of e.target.files) await fx('readwrite', o => o.add({
                        name: f.name.replace(/\.[^.]+$/, ''),
                        blob: f
                    }));
                    e.target.value = '';
                    await loadList();
                    if (cur === 'mine' && (!aud || aud.paused)) play(pi)
                };
                $('#fxList').onkeydown = e => {
                    const s = e.target.closest('[data-i]');
                    if (s && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); play(+s.dataset.i) }
                };
                $('#fxList').onclick = async e => {
                    const s = e.target.closest('[data-i]'),
                        d = e.target.closest('[data-d]');
                    if (s) play(+s.dataset.i);
                    if (d) {
                        await fx('readwrite', o => o.delete(+d.dataset.d));
                        wantSound = false;
                        if (aud) aud.pause();
                        pi = 0;
                        await loadList()
                    }
                };
                $('#fxPp').onclick = () => {
                    if (!aud || !aud.src) return play(pi);
                    if (aud.paused) {
                        wantSound = true;
                        aud.play().catch(() => {});
                        pv3()
                    } else aud.pause()
                };
                const rpUI = () => {
                    const b = $('#fxRp');
                    b.classList.toggle('on', !!D.rep);
                    b.setAttribute('aria-pressed', String(!!D.rep));
                    b.title = tr('Repeat');
                    b.setAttribute('aria-label', tr('Repeat'))
                };
                $('#fxRp').onclick = () => {
                    D.rep = D.rep ? 0 : 1;
                    save2();
                    if (aud) aud.loop = !!D.rep;
                    rpUI()
                };
                rpUI();
                addEventListener('nexa:lang', rpUI);
                $('#fxPv').onclick = () => play(pi - 1);
                $('#fxNx').onclick = () => play(pi + 1);

                const IC = {
                    off: '<circle cx="12" cy="12" r="8.5"/><path d="m6.5 6.5 11 11"/>',
                    lofi: '<path d="M4.5 10h11v4.2a4.3 4.3 0 0 1-4.3 4.3H8.8a4.3 4.3 0 0 1-4.3-4.3V10z"/><path d="M15.5 11.2h1.3a2.4 2.4 0 0 1 0 4.8h-1.3"/><path d="M8 3.8c-.7 1 .7 1.6 0 2.7M12 3.8c-.7 1 .7 1.6 0 2.7"/>',
                    space: '<path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/><path d="M17.5 3.5v3M16 5h3"/>',
                    rain: '<path d="M7 15a4 4 0 0 1-.6-7.96A5.5 5.5 0 0 1 17 8a3.5 3.5 0 0 1 .5 7"/><path d="m9 18-1 2.5M13 18l-1 2.5M17 18l-1 2.5"/>',
                    ocean: '<path d="M2.5 9c2 0 2-1.6 4-1.6S8.5 9 10.5 9s2-1.6 4-1.6S16.5 9 18.5 9s2-1.6 3-1.6"/><path d="M2.5 13.5c2 0 2-1.6 4-1.6s2 1.6 4 1.6 2-1.6 4-1.6 2 1.6 4 1.6 2-1.6 3-1.6"/><path d="M2.5 18c2 0 2-1.6 4-1.6s2 1.6 4 1.6 2-1.6 4-1.6 2 1.6 4 1.6 2-1.6 3-1.6"/>',
                    fire: '<path d="M12 3c.5 3.2 4.5 5 4.5 9.5a4.5 4.5 0 0 1-9 0c0-2 1-3 2-4 .2 1.2.8 2 1.6 2.3C11 8.5 10.8 5.5 12 3z"/><path d="M10.2 17.2a1.9 1.9 0 0 0 3.6 0c0-1.2-1.2-1.8-1.8-3-.6 1.2-1.8 1.8-1.8 3z"/>',
                    mine: '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/>',
                    yt: '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor" stroke="none"/>'
                };
                const IC_PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z" fill="currentColor" stroke="none"/></svg>',
                    IC_PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13" stroke-width="3"/></svg>',
                    ppI = p => {
                        $('#fxList') && $('#fxList').classList.toggle('paused', p);
                        $('#fxPp').innerHTML = p ? IC_PLAY : IC_PAUSE
                    };
                ppI(true);

                let ytP = null,
                    ytRdy = null,
                    ytOn = false,
                    ytApiP = null,
                    ytQ = [],
                    ytI = -1,
                    ytCur = null,
                    ytList = false;
                const ytCache = new Map();
                const ytNote = t => {
                    const n = $('#fxYn');
                    n.textContent = t || '';
                    n.hidden = !t
                };
                const ytParse = s => {
                    let u;
                    try {
                        u = new URL(String(s).trim())
                    } catch (e) {
                        return null
                    }
                    if (!/^https?:$/.test(u.protocol)) return null;
                    const h = u.hostname.replace(/^(www|m|music)\./, ''),
                        p = u.pathname.split('/').filter(Boolean);
                    let v = '';
                    if (h === 'youtu.be') v = p[0] || '';
                    else if (h === 'youtube.com' || h === 'youtube-nocookie.com') v = p[0] === 'watch' ? u.searchParams.get('v') || '' : ['shorts', 'embed', 'live'].includes(p[0]) ? p[1] || '' : '';
                    else return null;
                    if (/^[\w-]{11}$/.test(v)) return { id: v };
                    const l = u.searchParams.get('list') || '';
                    return /^[\w-]{10,64}$/.test(l) ? { list: l } : null
                };
                const ytApi = () => ytApiP || (ytApiP = new Promise((ok, no) => {
                    if (window.YT && YT.Player) return ok();
                    const prev = window.onYouTubeIframeAPIReady;
                    window.onYouTubeIframeAPIReady = () => {
                        if (prev) prev();
                        ok()
                    };
                    const s = document.createElement('script');
                    s.src = 'https://www.youtube.com/iframe_api';
                    s.onerror = () => {
                        ytApiP = null;
                        no(new Error('youtube'))
                    };
                    document.head.appendChild(s)
                }));
                const ytQOrder = ['tiny', 'small', 'medium', 'large', 'hd720', 'hd1080', 'highres'];
                const ytLow = () => {
                    if (!ytOn || !ytP || !ytP.setPlaybackQuality) return;
                    try {
                        const lv = (ytP.getAvailableQualityLevels && ytP.getAvailableQualityLevels()) || [];
                        let low = 'tiny';
                        if (lv.length) low = lv.reduce((a, b) => (ytQOrder.indexOf(b) !== -1 && (ytQOrder.indexOf(a) === -1 || ytQOrder.indexOf(b) < ytQOrder.indexOf(a)) ? b : a));
                        ytP.setPlaybackQuality(low)
                    } catch (e) {}
                };
                const ytEv = e => {
                    if (e.data === 1) {
                        ytP.setVolume(100);
                        ytLow();
                        ytMetaFill();
                        onSoundPlay({ pause: ytStop })
                    } else if (e.data === 2) {
                        if (wantSound) timerStopFromSound()
                    } else if (e.data === 0) {
                        if (ytList) return;
                        if (ytQ.length > 1) ytSkip(1);
                        else if (D.rep) {
                            ytP.seekTo(0, true);
                            ytP.playVideo()
                        }
                    }
                };
                const ytErr = () => {
                    ytNote(tr('This video cannot be played here. Try another one.'));
                    if (!ytList && ytQ.length > 1) ytSkip(1);
                    else soundFailed()
                };
                const ytEnsure = x => {
                    if (ytP) return ytRdy;
                    ytRdy = new Promise(ok => {
                        const vars = { playsinline: 1, rel: 0, autoplay: 1, origin: location.origin },
                            o = {
                                width: 120,
                                height: 68,
                                playerVars: vars,
                                events: {
                                    onReady: () => {
                                        ytOn = true;
                                        ytP.setVolume(100);
                                        ytLow();
                                        ok()
                                    },
                                    onStateChange: ytEv,
                                    onError: ytErr
                                }
                            };
                        if (x.id) o.videoId = x.id;
                        else {
                            vars.listType = 'playlist';
                            vars.list = x.list
                        }
                        ytP = new YT.Player('fxYv', o)
                    });
                    return ytRdy
                };
                const ytLoad = async x => {
                    $('#fxYw').hidden = false;
                    try {
                        await ytApi()
                    } catch (e) {
                        ytNote(tr('YouTube could not load. Check your connection.'));
                        return
                    }
                    if (cur !== 'yt') return;
                    wantSound = true;
                    if (!ytP) {
                        ytEnsure(x);
                        return
                    }
                    await ytRdy;
                    if (cur !== 'yt') return;
                    if (x.id) ytP.loadVideoById(x.id);
                    else ytP.loadPlaylist({ listType: 'playlist', list: x.list, index: 0 });
                    ytP.setVolume(100);
                    ytLow()
                };
                function ytStop() {
                    if (ytOn) try {
                        ytP.pauseVideo()
                    } catch (e) {}
                }
                function ytSkip(d) {
                    if (!ytOn) return;
                    wantSound = true;
                    if (ytList) return d > 0 ? ytP.nextVideo() : ytP.previousVideo();
                    if (ytQ.length > 1) {
                        ytI = (ytI + d + ytQ.length) % ytQ.length;
                        ytCur = ytQ[ytI];
                        ytRender();
                        return ytLoad(ytCur)
                    }
                    ytP.seekTo(0, true);
                    ytP.playVideo()
                }
                function ytRender() {
                    $('#fxYr').innerHTML = ytQ.map((x, i) => `<button type="button" class="fx-yi${ytCur === x ? ' on' : ''}" data-y="${i}">${x.thumbnail ? `<img src="${esc(x.thumbnail)}" alt="" loading="lazy">` : ''}<span>${esc(x.title)}</span></button>`).join('');
                    ytNow();
                    $('#fxYhd').hidden = !ytQ.length
                }
                const ytVidOf = x => x && (x.id || x.mv) || '';
                const ytShort = t => {
                    const a = Array.from(String(t || '').replace(/\s+/g, ' ').trim());
                    return a.length > 40 ? a.slice(0, 39).join('').trimEnd() + '…' : a.join('')
                };
                function ytNow() {
                    const x = ytCur || {},
                        vid = ytVidOf(x),
                        src = x.thumbnail || (vid ? 'https://i.ytimg.com/vi/' + vid + '/mqdefault.jpg' : ''),
                        im = $('#fxYth');
                    $('#fxYNm').textContent = ytShort(x.title || x.mt) || (x.list ? tr('Playlist') : '');
                    if (src) {
                        if (im.dataset.src !== src) {
                            im.dataset.src = src;
                            im.src = src
                        }
                        im.hidden = false
                    } else {
                        im.hidden = true;
                        im.removeAttribute('src');
                        delete im.dataset.src
                    }
                }
                function ytMetaFill() {
                    if (!ytOn || !ytCur) return;
                    try {
                        const d = ytP.getVideoData ? ytP.getVideoData() : null;
                        if (!d) return;
                        ytCur.mt = d.title || ytCur.mt || '';
                        ytCur.mv = d.video_id || ytCur.mv || '';
                        ytNow()
                    } catch (e) {}
                }
                $('#fxYth').onerror = () => {
                    $('#fxYth').hidden = true
                };
                function ytPick(i) {
                    if (!ytQ[i]) return;
                    ytI = i;
                    ytCur = ytQ[i];
                    ytList = false;
                    ytNote('');
                    ytRender();
                    ytGo()
                }
                function ytGo() {
                    if (cur !== 'yt') return setSt('yt');
                    stopAll();
                    startSt('yt');
                    if (!run) {
                        clearTimeout(pvT);
                        pvT = setTimeout(() => {
                            if (!run) stopAll()
                        }, 3000)
                    }
                    renderSt()
                }
                const ytFind = async q => {
                    const k = q.toLowerCase();
                    if (ytCache.has(k)) return ytCache.get(k);
                    const cfg = window.NX_CHAT || {};
                    if (!cfg.SUPABASE_URL || !cfg.SUPABASE_ANON_KEY) throw Object.assign(new Error('config'), { code: 'not_configured' });
                    const ac = new AbortController(),
                        tm = setTimeout(() => ac.abort(), 15000);
                    let r;
                    try {
                        r = await fetch(cfg.SUPABASE_URL.replace(/\/+$/, '') + '/functions/v1/youtube-search', {
                            method: 'POST',
                            signal: ac.signal,
                            headers: {
                                'content-type': 'application/json',
                                apikey: cfg.SUPABASE_ANON_KEY,
                                authorization: 'Bearer ' + cfg.SUPABASE_ANON_KEY
                            },
                            body: JSON.stringify({ q })
                        })
                    } finally {
                        clearTimeout(tm)
                    }
                    const j = await r.json().catch(() => ({}));
                    if (!r.ok) throw Object.assign(new Error('search'), { code: j.error || '' });
                    const list = Array.isArray(j.results) ? j.results.slice(0, 10) : [];
                    if (ytCache.size > 30) ytCache.clear();
                    ytCache.set(k, list);
                    return list
                };
                const ytIsLink = s => /^(https?:\/\/|www\.)/i.test(s) || /(^|[\/.])(youtube\.com|youtu\.be|youtube-nocookie\.com)(?=[\/?#]|$)/i.test(s);
                const ytPlayLink = q => {
                    const x = ytParse(/^https?:\/\//i.test(q) ? q : 'https://' + q);
                    if (!x) return ytNote(tr('Could not find a video or playlist in that link.'));
                    $('#fxYq').value = '';
                    ytQf();
                    ytQ = [];
                    ytI = -1;
                    ytCur = x;
                    ytList = !!x.list;
                    ytRender();
                    ytNote('');
                    ytGo()
                };
                const ytQf = () => $('#fxYq').classList.toggle('has-v', !!$('#fxYq').value);
                $('#fxYq').addEventListener('input', ytQf);
                $('#fxYq').addEventListener('search', ytQf);
                $('#fxYf').onsubmit = async e => {
                    e.preventDefault();
                    const q = $('#fxYq').value.trim().replace(/\s+/g, ' ');
                    if (!q) return ytNote(tr('Type a few words to search.'));
                    if (ytIsLink(q)) return ytPlayLink(q);
                    ytNote(tr('Searching…'));
                    ytQ = [];
                    ytRender();
                    try {
                        ytQ = await ytFind(q);
                        ytRender();
                        ytNote(ytQ.length ? '' : tr('No results. Try other words.'))
                    } catch (err) {
                        ytNote(tr(err.code === 'not_configured' ? 'Search is not ready yet. The site owner needs to set it up. Links still work.' : 'Search is not available right now. Try again later.'))
                    }
                };
                $('#fxYr').onclick = e => {
                    const b = e.target.closest('[data-y]');
                    if (b) ytPick(+b.dataset.y)
                };

                function stopAll() {
                    wantSound = false;
                    clearInterval(st);
                    clearTimeout(pvT);
                    playing = null;
                    held = false;
                    const b = bus,
                        ns = nodes;
                    nodes = [];
                    bus = null;
                    if (b && AC) {
                        try {
                            b.gain.cancelScheduledValues(AC.currentTime);
                            b.gain.setTargetAtTime(0, AC.currentTime, .025)
                        } catch (e) {}
                        setTimeout(() => {
                            ns.forEach(n => {
                                try {
                                    n.stop()
                                } catch (e) {}
                            });
                            try {
                                b.disconnect()
                            } catch (e) {}
                        }, 180)
                    }
                    if (aud) aud.pause();
                    ytStop();
                    if (typeof saStop === 'function') saStop()
                }

                const SND_OGG = (window.NXPRE && typeof NXPRE.oggOk === 'boolean') ? NXPRE.oggOk : (() => {
                    try {
                        return !!new Audio().canPlayType('audio/ogg; codecs="opus"');
                    } catch (e) {
                        return false;
                    }
                })();
                const SND_SRC = {
                    lofi: SND_OGG ? 'assets/audio/calm-lofi.ogg' : 'assets/audio/calm-lofi.mp3',
                    rain: SND_OGG ? 'assets/audio/soft-rain.ogg' : 'assets/audio/soft-rain.mp3',
                    space: 'assets/audio/deep-space.mp3',
                    ocean: SND_OGG ? 'assets/audio/ocean-waves.ogg' : 'assets/audio/ocean-waves.mp3',
                    fire: SND_OGG ? 'assets/audio/warm-fireplace.ogg' : 'assets/audio/warm-fireplace.mp3'
                };
                let sa = null;
                const saStop = () => {
                    if (sa) {
                        try { sa.pause() } catch (e) {}
                    }
                };
                function saPlay(id) {
                    if (!sa) {
                        sa = new Audio();
                        sa.preload = 'none';
                        sa.addEventListener('pause', () => onSoundPause(sa));
                        sa.addEventListener('play', () => onSoundPlay(sa));
                        sa.addEventListener('error', () => {
                            console.warn('Sound source failed to load:', sa.src);
                            soundFailed()
                        })
                    }
                    sa.loop = true;
                    sa.volume = D.vol / 100;
                    sa.src = id === 'shared' ? ((window.NXFocus && NXFocus._sharedUrl) || '') : ((window.NXPRE && NXPRE.url[id]) || SND_SRC[id]);
                    wantSound = true;
                    sa.play().catch(() => {})
                }

                function startSt(id) {
                    stopAll();
                    if (SND_SRC[id] || id === 'shared') {
                        playing = id;
                        saPlay(id)
                    } else if (id === 'mine') {
                        playing = id;
                        loadList().then(() => play(pi))
                    } else if (id === 'yt') {
                        if (ytCur) {
                            playing = id;
                            ytLoad(ytCur)
                        }
                    }
                }
                let held = false;
                const timerStopFromSound = () => {
                    wantSound = false;
                    if (run) {
                        pause();
                        pausedBySound = true
                    } else held = true;
                    renderSt()
                };
                const onSoundPlay = el => {
                    if (pausedBySound) {
                        pausedBySound = false;
                        start();
                        return
                    }
                    if (!run && !wantSound) {
                        try { el.pause() } catch (e) {}
                    }
                };
                const onSoundPause = el => {
                    if (!wantSound || !el.paused || el.ended) return;
                    timerStopFromSound()
                };
                const soundFailed = () => {
                    if (wantSound) timerStopFromSound()
                };

                function soundSync() {
                    if (run) {
                        if (cur === 'off') {
                            if (playing) stopAll()
                        } else if (held && playing === cur) soundResume();
                        else if (playing !== cur) startSt(cur)
                    } else stopAll();
                    renderSt()
                }
                function soundHold() {
                    clearTimeout(pvT);
                    wantSound = false;
                    pausedBySound = false;
                    if (playing) {
                        saStop();
                        if (aud) aud.pause();
                        ytStop();
                        held = true
                    }
                    renderSt()
                }

                function soundResume() {
                    held = false;
                    wantSound = true;
                    if (cur === 'mine') {
                        if (aud) aud.play().catch(() => {})
                    } else if (cur === 'yt') {
                        if (ytOn) ytP.playVideo()
                    } else if (sa) sa.play().catch(() => {})
                }

                function setSt(id) {
                    pausedBySound = false;
                    cur = id;
                    if (run) soundSync();
                    else {
                        stopAll();
                        if (id !== 'off') {
                            startSt(id);
                            pvT = setTimeout(() => {
                                if (!run) stopAll()
                            }, 3000)
                        }
                    }
                    renderSt()
                }

                function renderSt() {
                    $('#fxSt').innerHTML = [
                        ['off', 'Off'],
                        ['lofi', 'Lofi chill'],
                        ['space', 'Deep space'],
                        ['rain', 'Rain'],
                        ['ocean', 'Ocean waves'],
                        ['fire', 'Fireplace'],
                        ['mine', 'My music'],
                        ['yt', 'YouTube']
                    ].map(([k, l]) => `<button type="button" data-s="${k}" class="${k===cur?'on':''}" aria-pressed="${k===cur}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg><span>${tr(l)}</span></button>`).join('');
                    $('#fxMine').hidden = cur !== 'mine';
                    $('#fxYt').hidden = cur !== 'yt';
                    if (cur === 'yt') ytRender();
                    $('#fxMb').classList.toggle('live', cur !== 'off');
                    if (cur === 'mine') renderList();
                    window.NXFocus && NXFocus._r && NXFocus._r()
                }
                window.NXFocus = Object.assign(window.NXFocus || {}, {
                    get: () => ({
                        fm,
                        f: D.f,
                        s: D.s,
                        l: D.l,
                        run,
                        act,
                        end: run ? end : 0,
                        rem: run ? left() : rem,
                        skin: SK(),
                        snd: cur,
                        auto: D.auto ? 1 : 0
                    }),
                    set: (s, off) => {
                        ['f', 's', 'l'].forEach(m => {
                            if (s[m]) D[m] = clampM(m, s[m])
                        });
                        D.auto = s.auto ? 1 : 0;
                        const sk = $('#fxSkin');
                        if (s.skin && s.skin !== SK() && sk.onclick) sk.onclick.call(sk);
                        clearInterval(tk);
                        pausedBySound = false;
                        fm = s.fm;
                        if (s.run) {
                            end = s.end - off;
                            rem = Math.max(0, Math.ceil((end - Date.now()) / 1000));
                            run = true;
                            act = true;
                            tk = setInterval(tick, 250);
                            try {
                                if (AC && AC.state === 'suspended') AC.resume()
                            } catch (e) {}
                        } else {
                            run = false;
                            act = !!s.act;
                            rem = s.rem
                        }
                        const urlChanged = s.snd === 'shared' && NXFocus._sharedUrl !== s.url;
                        NXFocus._sharedUrl = s.url || '';
                        cur = s.snd === 'yt' || (s.snd === 'shared' && !s.url) ? 'off' : (s.snd || 'off');
                        render();
                        if (urlChanged && run) {
                            stopAll();
                            startSt('shared');
                            renderSt()
                        } else soundSync()
                    },
                    act: {
                        toggle: () => start(),
                        reset: () => $('#fxReset').onclick(),
                        skip: () => $('#fxSkip').onclick(),
                        mode: m => mode(m),
                        len: v => {
                            if (act) return false;
                            D[fm] = clampM(fm, v);
                            rem = len(fm);
                            save2();
                            render();
                            return true
                        },
                        skin: () => {
                            const b = $('#fxSkin');
                            if (b.onclick) b.onclick.call(b)
                        },
                        snd: id => setSt(id),
                        auto: v => {
                            D.auto = v ? 1 : 0;
                            save2();
                            render()
                        }
                    },
                    snap: () => ({
                        f: D.f,
                        s: D.s,
                        l: D.l,
                        skin: SK(),
                        auto: D.auto ? 1 : 0,
                        cur
                    }),
                    enter: sn => {
                        window.__nxRoomSnap = {
                            f: sn.f,
                            s: sn.s,
                            l: sn.l,
                            skin: sn.skin,
                            auto: sn.auto
                        }
                    },
                    leave: sn => {
                        delete window.__nxRoomSnap;
                        D.f = sn.f;
                        D.s = sn.s;
                        D.l = sn.l;
                        D.auto = sn.auto;
                        const sk = $('#fxSkin');
                        if (sn.skin !== SK() && sk.onclick) sk.onclick.call(sk);
                        clearInterval(tk);
                        run = false;
                        act = false;
                        fm = 'f';
                        rem = len('f');
                        NXFocus._sharedUrl = '';
                        stopAll();
                        cur = sn.cur === 'shared' ? 'off' : sn.cur;
                        held = false;
                        save2();
                        render();
                        renderSt()
                    }
                });
                $('#fxSt').onclick = e => {
                    const b = e.target.closest('[data-s]');
                    if (b) setSt(b.dataset.s)
                };
                D.vol = 100;
                $('#fxMb').onclick = () => {
                    const m = $('#fxMusic');
                    m.hidden = !m.hidden;
                    $('#fxMb').setAttribute('aria-expanded', String(!m.hidden));
                    if (!m.hidden) {
                        dispatchEvent(new CustomEvent('nexa:fxmenu', {
                            detail: 'music'
                        }));
                        renderSt()
                    }
                };
                addEventListener('nexa:fxmenu', e => {
                    if (e.detail === 'music') return;
                    const m = $('#fxMusic');
                    if (m.hidden) return;
                    m.hidden = true;
                    $('#fxMb').setAttribute('aria-expanded', 'false')
                });
                $('#fxMx').onclick = () => {
                    $('#fxMusic').hidden = true;
                    $('#fxMb').setAttribute('aria-expanded', 'false')
                };
                {
                    const cv = $('#fxBg'),
                        g = cv.getContext('2d'),
                        RM = matchMedia('(prefers-reduced-motion:reduce)').matches,
                        rnd = Math.random,
                        mix = (a, b, t) => a + (b - a) * t,
                        mk = (w, h) => {
                            const c = document.createElement('canvas');
                            c.width = w;
                            c.height = h;
                            return c
                        };
                    const hs = (x, y, s) => {
                            let h = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(s, 1274126177);
                            h = Math.imul(h ^ h >>> 13, 1274126177);
                            return ((h ^ h >>> 16) >>> 0) / 4294967295
                        },
                        sm = t => t * t * (3 - 2 * t),
                        vn = (x, y, s) => {
                            const xi = Math.floor(x),
                                yi = Math.floor(y),
                                xf = sm(x - xi),
                                yf = sm(y - yi);
                            return mix(mix(hs(xi, yi, s), hs(xi + 1, yi, s), xf), mix(hs(xi, yi + 1, s), hs(xi + 1, yi + 1, s), xf), yf)
                        },
                        fbm = (x, y, s) => {
                            let a = .5,
                                f = 1,
                                r = 0;
                            for (let i = 0; i < 4; i++) {
                                r += a * vn(x * f, y * f, s + i);
                                f *= 2;
                                a *= .5
                            }
                            return r
                        };

                    function neb(seed, band, pal, gal) {
                        const w = 512,
                            h = 288,
                            c = mk(w, h),
                            x = c.getContext('2d'),
                            im = x.createImageData(w, h),
                            d = im.data;
                        for (let py = 0; py < h; py++)
                            for (let px = 0; px < w; px++) {
                                const u = px / w,
                                    v = py / h,
                                    n = fbm(u * 3.2, v * 3.2, seed),
                                    m = fbm(u * 6 + 9, v * 6 + 4, seed + 7),
                                    cl = Math.max(0, n - .46) * 2.2,
                                    p = pal(m);
                                let r = cl * p[0],
                                    gg = cl * p[1],
                                    b = cl * p[2];
                                if (band) {
                                    const t = (v - .5) + (u - .5) * .55,
                                        bi = Math.exp(-t * t / .02) * (.3 + .7 * m) * Math.max(0, 1 - Math.max(0, fbm(u * 9, v * 9, seed + 3) - .48) * 3.2);
                                    r += bi * 120;
                                    gg += bi * 135;
                                    b += bi * 185
                                }
                                const i = (py * w + px) * 4;
                                d[i] = Math.min(255, r * .45);
                                d[i + 1] = Math.min(255, gg * .45);
                                d[i + 2] = Math.min(255, b * .45);
                                d[i + 3] = 255
                            }
                        x.putImageData(im, 0, 0);
                        x.globalCompositeOperation = 'lighter';
                        for (let k = 0; k < (gal || 0); k++) {
                            x.save();
                            x.translate(rnd() * w, rnd() * h);
                            x.rotate(rnd() * 3);
                            x.scale(1, .35 + rnd() * .3);
                            const q = x.createRadialGradient(0, 0, 0, 0, 0, 10 + rnd() * 10);
                            q.addColorStop(0, 'rgba(255,240,220,.9)');
                            q.addColorStop(.25, 'rgba(190,200,255,.35)');
                            q.addColorStop(1, 'rgba(150,170,255,0)');
                            x.fillStyle = q;
                            x.fillRect(-24, -24, 48, 48);
                            x.restore()
                        }
                        return c
                    }
                    let W = 0,
                        H = 0,
                        Dp = 1,
                        Q = 1,
                        ft = 0,
                        fn = 0,
                        cm = null,
                        sat = null,
                        nextC = 8,
                        nextS = 12,
                        ast = [],
                        stars = [],
                        bok = [],
                        sh = null,
                        A, B, B2, C, spr, vig, grp, T = 0,
                        last = 0,
                        raf = 0,
                        pp = 0;

                    function size() {
                        const r = cv.getBoundingClientRect();
                        Dp = Math.max(.6, Math.min(devicePixelRatio || 1, 2, Math.sqrt(8.3e6 / Math.max(1, r.width * r.height))) * Q);
                        W = r.width | 0;
                        H = r.height | 0;
                        if (!W || !H) return false;
                        cv.width = W * Dp;
                        cv.height = H * Dp;
                        g.setTransform(Dp, 0, 0, Dp, 0, 0);
                        g.imageSmoothingQuality = 'high';
                        if (!A) {
                            A = neb(11, 1, () => [60, 45, 130], 5);
                            B = neb(29, 0, m => [mix(25, 150, m), mix(120, 35, m), mix(135, 75, m)], 0);
                            B2 = neb(47, 0, m => [mix(25, 150, m), mix(120, 35, m), mix(135, 75, m)], 0);
                            C = neb(63, 0, m => [mix(150, 60, m), mix(70, 150, m), mix(180, 200, m)], 0);
                            spr = mk(64, 64);
                            const s = spr.getContext('2d'),
                                q = s.createRadialGradient(32, 32, 0, 32, 32, 32);
                            q.addColorStop(0, 'rgba(255,255,255,1)');
                            q.addColorStop(.2, 'rgba(255,255,255,.3)');
                            q.addColorStop(1, 'rgba(255,255,255,0)');
                            s.fillStyle = q;
                            s.fillRect(0, 0, 64, 64);
                            const gc = mk(128, 128),
                                gx = gc.getContext('2d'),
                                im = gx.createImageData(128, 128);
                            for (let i = 0; i < im.data.length; i += 4) {
                                const k = rnd() * 255;
                                im.data[i] = im.data[i + 1] = im.data[i + 2] = k;
                                im.data[i + 3] = rnd() * 28
                            }
                            gx.putImageData(im, 0, 0);
                            grp = g.createPattern(gc, 'repeat')
                        }
                        stars = Array.from({
                            length: Math.round(W * H / 1400)
                        }, () => {
                            const z = rnd(),
                                d = z < .6 ? .25 : z < .9 ? .55 : 1;
                            return {
                                x: rnd() * W,
                                y: rnd() * H,
                                d,
                                r: d > .9 ? 1.3 : d > .5 ? .9 : .6,
                                a: .2 + d * .6 * (.5 + rnd() * .5),
                                v: d * 2.2,
                                f: .3 + rnd() * 1.4,
                                p: rnd() * 6.28,
                                big: z > .985,
                                c: z > .9 ? '#cfe0ff' : z > .8 ? '#ffe9c8' : '#fff'
                            }
                        });
                        bok = Array.from({
                            length: 14
                        }, () => ({
                            x: rnd() * W,
                            y: rnd() * H,
                            r: 8 + rnd() * 26,
                            a: .015 + rnd() * .03,
                            vx: -(1 + rnd() * 4),
                            vy: (rnd() - .5) * 2
                        }));
                        ast = Array.from({
                            length: 6
                        }, () => ({
                            x: rnd() * W,
                            y: rnd() * H,
                            r: 5 + rnd() * 24,
                            vx: -(5 + rnd() * 16) * (rnd() < .2 ? -1 : 1),
                            vy: (rnd() - .5) * 4,
                            rot: rnd() * 6.28,
                            w: (rnd() - .5) * .15,
                            pts: Array.from({
                                length: 9
                            }, () => .65 + rnd() * .5)
                        }));
                        vig = mk(W, H);
                        const v = vig.getContext('2d'),
                            vq = v.createRadialGradient(W / 2, H * .5, Math.min(W, H) * .3, W / 2, H * .5, Math.max(W, H) * .75);
                        vq.addColorStop(0, 'rgba(0,0,0,0)');
                        vq.addColorStop(1, 'rgba(0,0,0,.88)');
                        v.fillStyle = vq;
                        v.fillRect(0, 0, W, H);
                        return true
                    }

                    const SCN = {};
                    const sceneState = (k) => {
                        const key = W + 'x' + H;
                        if (!SCN[k] || SCN[k].key !== key) SCN[k] = {
                            key,
                            t: 0
                        };
                        return SCN[k]
                    };
                    const imgPt = (u, v) => {
                        const ia = 16 / 9,
                            ca = W / H;
                        let sw, sh;
                        if (ca > ia) {
                            sw = W;
                            sh = W / ia
                        } else {
                            sh = H;
                            sw = H * ia
                        }
                        return [(W - sw) / 2 + u * sw, (H - sh) * .48 + v * sh]
                    };
                    const mkMotes = (n, o) => Array.from({
                        length: n
                    }, () => ({
                        x: rnd() * W,
                        y: o.y0 !== undefined ? H * (o.y0 + rnd() * (o.y1 - o.y0)) : rnd() * H,
                        r: o.r[0] + rnd() * (o.r[1] - o.r[0]),
                        vx: o.vx[0] + rnd() * (o.vx[1] - o.vx[0]),
                        vy: o.vy[0] + rnd() * (o.vy[1] - o.vy[0]),
                        a: o.a[0] + rnd() * (o.a[1] - o.a[0]),
                        p: rnd() * 6.283,
                        f: .3 + rnd() * .9
                    }));
                    const tints = {};
                    const tint = col => {
                        if (!col) return spr;
                        if (!tints[col]) {
                            const c = mk(64, 64),
                                x = c.getContext('2d'),
                                q = x.createRadialGradient(32, 32, 0, 32, 32, 32);
                            q.addColorStop(0, `rgba(${col},1)`);
                            q.addColorStop(.25, `rgba(${col},.32)`);
                            q.addColorStop(1, `rgba(${col},0)`);
                            x.fillStyle = q;
                            x.fillRect(0, 0, 64, 64);
                            tints[col] = c
                        }
                        return tints[col]
                    };
                    const twinkle = (st, n, topFrac, col) => {
                        if (!st.tw) st.tw = Array.from({
                            length: n
                        }, () => ({
                            x: rnd() * W,
                            y: rnd() * H * topFrac,
                            r: .6 + rnd() * 1.4,
                            f: .5 + rnd() * 2,
                            p: rnd() * 6.283,
                            big: rnd() < .12
                        }));
                        g.fillStyle = `rgb(${col||'225,240,255'})`;
                        for (const t of st.tw) {
                            const a = .25 + .6 * (.5 + .5 * Math.sin(T * t.f + t.p));
                            g.globalAlpha = a;
                            g.fillRect(t.x, t.y, t.r, t.r);
                            if (t.big) {
                                g.globalAlpha = a * .45;
                                g.fillRect(t.x - 7, t.y + t.r / 2 - .3, 14 + t.r, .6);
                                g.fillRect(t.x + t.r / 2 - .3, t.y - 7, .6, 14 + t.r)
                            }
                        }
                    };
                    const glints = (st, n, x0, y0, x1, y1, col) => {
                        if (!st.gl) st.gl = Array.from({
                            length: n
                        }, () => ({
                            x: W * (x0 + rnd() * (x1 - x0)),
                            y: H * (y0 + rnd() * (y1 - y0)),
                            f: .25 + rnd() * .8,
                            p: rnd() * 6.283,
                            s: 4 + rnd() * 7
                        }));
                        g.fillStyle = `rgb(${col})`;
                        for (const t of st.gl) {
                            const v = Math.max(0, Math.sin(T * t.f + t.p)) ** 6;
                            if (v < .02) continue;
                            g.globalAlpha = .75 * v;
                            g.fillRect(t.x - t.s, t.y - .4, t.s * 2, .8);
                            g.fillRect(t.x - .4, t.y - t.s, .8, t.s * 2);
                            g.globalAlpha = .5 * v;
                            g.drawImage(tint(col), t.x - t.s, t.y - t.s, t.s * 2, t.s * 2)
                        }
                    };
                    const drawMotes = (arr, dt, col, wob) => {
                        const SP = tint(col);
                        for (const m of arr) {
                            m.x += (m.vx + Math.sin(T * .4 + m.p) * wob) * dt;
                            m.y += m.vy * dt;
                            if (m.x < -10) m.x = W + 10;
                            if (m.x > W + 10) m.x = -10;
                            if (m.y < -10) m.y = H + 10;
                            if (m.y > H + 10) m.y = -10;
                            g.globalAlpha = m.a * (.55 + .45 * Math.sin(T * m.f + m.p));
                            g.drawImage(SP, m.x - m.r, m.y - m.r, 2 * m.r, 2 * m.r)
                        }
                    };
                    const mist = (st, dt, n, yA, yB, col, al, sp) => {
                        if (!st.mist) st.mist = Array.from({
                            length: n
                        }, (_, i) => ({
                            x: rnd() * W,
                            y: H * (yA + rnd() * (yB - yA)),
                            w: W * (.35 + rnd() * .35),
                            h: H * (.05 + rnd() * .07),
                            v: sp * (.5 + rnd()),
                            a: al * (.6 + rnd() * .6),
                            p: rnd() * 6.283
                        }));
                        for (const m of st.mist) {
                            m.x += m.v * dt;
                            if (m.x - m.w > W) m.x = -m.w;
                            g.save();
                            g.translate(m.x, m.y);
                            g.scale(m.w, m.h);
                            const q = g.createRadialGradient(0, 0, 0, 0, 0, 1);
                            q.addColorStop(0, `rgba(${col},${m.a*(.7+.3*Math.sin(T*.12+m.p))})`);
                            q.addColorStop(1, `rgba(${col},0)`);
                            g.fillStyle = q;
                            g.globalAlpha = 1;
                            g.fillRect(-1, -1, 2, 2);
                            g.restore()
                        }
                    };
                    let auSpr = null;
                    const auSprite = () => {
                        if (auSpr) return auSpr;
                        auSpr = mk(4, 256);
                        const a = auSpr.getContext('2d'),
                            q = a.createLinearGradient(0, 0, 0, 256);
                        q.addColorStop(0, 'rgba(130,120,255,0)');
                        q.addColorStop(.3, 'rgba(120,140,255,.55)');
                        q.addColorStop(.62, 'rgba(70,240,215,.85)');
                        q.addColorStop(.85, 'rgba(60,255,190,.35)');
                        q.addColorStop(1, 'rgba(60,255,190,0)');
                        a.fillStyle = q;
                        a.fillRect(0, 0, 4, 256);
                        return auSpr
                    };
                    const rays = (ox, oy, n, spread, base, col, al, len) => {
                        g.save();
                        g.translate(ox, oy);
                        for (let i = 0; i < n; i++) {
                            g.save();
                            g.rotate(base + (i - (n - 1) / 2) * spread + Math.sin(T * .06 + i) * .04);
                            const rg = g.createLinearGradient(0, 0, len, 0);
                            rg.addColorStop(0, `rgba(${col},${al})`);
                            rg.addColorStop(1, `rgba(${col},0)`);
                            g.globalAlpha = .35 + .65 * Math.sin(T * .16 + i * 1.7) ** 2;
                            g.fillStyle = rg;
                            g.beginPath();
                            g.moveTo(0, 0);
                            g.lineTo(len, -len * .05);
                            g.lineTo(len, len * .05);
                            g.closePath();
                            g.fill();
                            g.restore()
                        }
                        g.restore()
                    };
                    const DEFP = {
                        lum: .4,
                        avg: [190, 200, 225],
                        accent: [255, 230, 190],
                        glow: null
                    };
                    const SCENES = {
                        aurora(dt, e) {
                            const st = sceneState('aurora');
                            if (!st.snow) st.snow = mkMotes(Math.round(W * H / 24000), {
                                r: [2, 5],
                                vx: [-6, 6],
                                vy: [10, 26],
                                a: [.15, .4]
                            });
                            g.globalCompositeOperation = 'lighter';
                            twinkle(st, Math.round(W * H / 9000), .62, '215,240,255');
                            const sp = auSprite(),
                                [, by] = imgPt(0, .33),
                                n = Math.ceil(W / 14),
                                cw = W / n;
                            for (let i = 0; i < n; i++) {
                                const w1 = Math.sin(T * .22 + i * .21),
                                    w2 = Math.sin(T * .13 + i * .07 + 1.7),
                                    h = H * (.20 + .13 * (.5 + .5 * w1) * (.6 + .4 * w2)),
                                    top = by + H * .1 - h * .72 + Math.sin(T * .17 + i * .05) * H * .03,
                                    al = (.075 + .09 * (.5 + .5 * Math.sin(T * .35 + i * .31))) * (.8 + .5 * e);
                                g.globalAlpha = al;
                                g.drawImage(sp, i * cw + Math.sin(T * .2 + i * .2) * 7, top, cw * 1.6, h)
                            }
                            const [, hy] = imgPt(0, .8),
                                hg = g.createLinearGradient(0, hy - H * .16, 0, hy + H * .02);
                            hg.addColorStop(0, 'rgba(60,220,200,0)');
                            hg.addColorStop(1, `rgba(60,220,200,${.07+.05*Math.sin(T*.25)})`);
                            g.globalAlpha = 1;
                            g.fillStyle = hg;
                            g.fillRect(0, hy - H * .16, W, H * .18);
                            glints(st, 14, .05, .72, .95, .9, '170,255,235');
                            drawMotes(st.snow, dt, '200,235,255', 6)
                        },
                        sunset(dt, e) {
                            const st = sceneState('sunset');
                            if (!st.dust) st.dust = mkMotes(Math.round(W * H / 26000), {
                                r: [3, 8],
                                vx: [2, 9],
                                vy: [-9, -2],
                                a: [.1, .32],
                                y0: .25,
                                y1: 1
                            });
                            g.globalCompositeOperation = 'lighter';
                            const [sx, sy] = imgPt(.62, .715),
                                R = Math.max(W, H) * (.16 + .012 * Math.sin(T * .5)),
                                q = g.createRadialGradient(sx, sy, 0, sx, sy, R);
                            q.addColorStop(0, `rgba(255,236,190,${.38+.22*e})`);
                            q.addColorStop(.35, `rgba(255,190,120,${.16+.1*e})`);
                            q.addColorStop(1, 'rgba(255,150,90,0)');
                            g.globalAlpha = 1;
                            g.fillStyle = q;
                            g.fillRect(0, 0, W, H);
                            rays(sx, sy, 7, .2, -Math.PI / 2, '255,215,150', .1, Math.max(W, H) * 1.1);
                            const fx = W / 2 - sx,
                                fy = H / 2 - sy;
                            [.5, .95, 1.5].forEach((k, i) => {
                                const sz = Math.max(W, H) * (.03 + i * .015);
                                g.globalAlpha = (.07 + .03 * Math.sin(T * .3 + i)) * (i === 1 ? 1.4 : 1);
                                g.drawImage(tint(i === 1 ? '255,170,140' : '255,225,170'), sx + fx * k - sz, sy + fy * k - sz, sz * 2, sz * 2)
                            });
                            mist(st, dt, 5, .45, .72, '255,200,150', .1, 6);
                            drawMotes(st.dust, dt, '255,215,150', 8);
                            g.globalCompositeOperation = 'source-over';
                            if (!RM) {
                                st.nb = (st.nb === undefined ? 4 + rnd() * 6 : st.nb) - dt;
                                if (!st.birds && st.nb <= 0) {
                                    const dir = rnd() < .5 ? 1 : -1,
                                        y = H * (.28 + rnd() * .22),
                                        sz = Math.max(5, H * .011);
                                    st.birds = {
                                        dir,
                                        sz,
                                        v: dir * (W * .035 + rnd() * W * .015),
                                        list: Array.from({
                                            length: 4 + (rnd() * 4 | 0)
                                        }, (_, i) => ({
                                            x: (dir > 0 ? -40 : W + 40) - dir * i * sz * 3.2 - dir * rnd() * sz,
                                            y: y + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * sz * 1.6 + rnd() * sz,
                                            p: rnd() * 6.283
                                        }))
                                    };
                                    st.nb = 22 + rnd() * 25
                                }
                                if (st.birds) {
                                    const B = st.birds;
                                    g.strokeStyle = 'rgba(48,20,52,.75)';
                                    g.lineWidth = Math.max(1, B.sz * .22);
                                    g.lineCap = 'round';
                                    g.globalAlpha = 1;
                                    let alive = false;
                                    for (const b of B.list) {
                                        b.x += B.v * dt;
                                        b.y += Math.sin(T * .6 + b.p) * dt * 3;
                                        const fl = Math.sin(T * 6 + b.p) * .8;
                                        g.beginPath();
                                        g.moveTo(b.x - B.sz, b.y - fl * B.sz * .6);
                                        g.quadraticCurveTo(b.x - B.sz * .4, b.y - B.sz * .45 * (1 + fl * .5), b.x, b.y);
                                        g.quadraticCurveTo(b.x + B.sz * .4, b.y - B.sz * .45 * (1 + fl * .5), b.x + B.sz, b.y - fl * B.sz * .6);
                                        g.stroke();
                                        if (b.x > -80 && b.x < W + 80) alive = true
                                    }
                                    if (!alive) st.birds = null
                                }
                            }
                        },
                        dawn(dt, e) {
                            const st = sceneState('dawn');
                            if (!st.dust) {
                                st.dust = mkMotes(Math.round(W * H / 30000), {
                                    r: [3, 7],
                                    vx: [-3, 3],
                                    vy: [-7, -1],
                                    a: [.08, .24],
                                    y0: .3,
                                    y1: 1
                                });
                                st.fly = mkMotes(8, {
                                    r: [3, 6],
                                    vx: [-5, 5],
                                    vy: [-4, 4],
                                    a: [.2, .5],
                                    y0: .55,
                                    y1: .95
                                })
                            }
                            g.globalCompositeOperation = 'lighter';
                            const [hx, hy] = imgPt(.5, .78);
                            rays(hx, hy, 9, .16, -Math.PI / 2, '255,225,185', .07, Math.max(W, H) * 1.0);
                            mist(st, dt, 6, .5, .85, '200,225,255', .1, 4);
                            const q = g.createLinearGradient(0, H * .5, 0, H);
                            q.addColorStop(0, 'rgba(255,205,170,0)');
                            q.addColorStop(1, `rgba(255,205,170,${.05+.04*Math.sin(T*.15)+.04*e})`);
                            g.globalAlpha = 1;
                            g.fillStyle = q;
                            g.fillRect(0, H * .5, W, H * .5);
                            glints(st, 16, .03, .72, .97, .97, '255,240,210');
                            drawMotes(st.dust, dt, '255,235,205', 5);
                            drawMotes(st.fly, dt, '255,240,170', 14)
                        },
                        custom(dt, e) {
                            const P = cv.__prof || DEFP;
                            let st = sceneState('custom');
                            if (st.prof !== P) {
                                st = SCN.custom = {
                                    key: W + 'x' + H,
                                    t: 0,
                                    prof: P
                                }
                            }
                            const dark = P.lum < .36,
                                bright = P.lum > .6,
                                acc = P.accent.join(','),
                                lite = P.avg.map(v => Math.min(255, Math.round(v * 1.25 + 45))).join(',');
                            if (!st.dust) {
                                st.dust = mkMotes(Math.round(W * H / (bright ? 30000 : 36000)), {
                                    r: [3, 8],
                                    vx: [-4, 6],
                                    vy: bright ? [-8, -2] : [-5, 2],
                                    a: [.08, .26]
                                });
                                st.fly = dark || !bright ? mkMotes(9, {
                                    r: [3, 6],
                                    vx: [-5, 5],
                                    vy: [-4, 4],
                                    a: [.2, .5]
                                }) : []
                            }
                            g.globalCompositeOperation = 'lighter';
                            if (P.glow) {
                                const [gx, gy] = imgPt(P.glow.u, P.glow.v),
                                    gr = Math.max(W, H) * (.1 + .12 * P.glow.s),
                                    k = (.1 + .22 * P.glow.s) * (.85 + .15 * Math.sin(T * .5)) * (.8 + .4 * e),
                                    q = g.createRadialGradient(gx, gy, 0, gx, gy, gr);
                                q.addColorStop(0, `rgba(${acc},${k})`);
                                q.addColorStop(1, `rgba(${acc},0)`);
                                g.globalAlpha = 1;
                                g.fillStyle = q;
                                g.fillRect(0, 0, W, H);
                                if (bright) rays(gx, gy, 5, .22, Math.PI / 2 + (gx < W / 2 ? -.35 : .35), acc, .06, Math.max(W, H))
                            } else if (bright) rays(W * .5, -H * .1, 6, .2, Math.PI / 2, '255,250,235', .05, Math.max(W, H) * 1.2);
                            if (dark) twinkle(st, Math.round(W * H / 11000), .65, '230,240,255');
                            mist(st, dt, 4, .45, .9, lite, dark ? .05 : .08, 5);
                            drawMotes(st.dust, dt, bright ? '255,250,235' : acc, 5);
                            if (st.fly.length) drawMotes(st.fly, dt, acc, 14)
                        }
                    };

                    function frame(dt) {
                        T += dt;
                        const FULL = cv.dataset.mode !== 'img';
                        const tg = fm === 'f' ? 1 - left() / Math.max(1, len(fm)) : 1;
                        pp = dt ? pp + (tg - pp) * Math.min(1, dt * .8) : tg;
                        const e = Math.pow(pp, 1.4),
                            c = [mix(110, 255, e), mix(150, 165, e), mix(220, 90, e)].map(Math.round).join(',');
                        g.globalAlpha = 1;
                        g.globalCompositeOperation = 'source-over';
                        if (FULL) {
                            g.fillStyle = '#01020a';
                            g.fillRect(0, 0, W, H)
                        } else g.clearRect(0, 0, W, H);
                        if (!FULL && cv.dataset.scene !== 'space') {
                            g.save();
                            (SCENES[cv.dataset.scene] || SCENES.custom)(dt, e);
                            g.restore();
                            g.globalCompositeOperation = 'source-over';
                            g.globalAlpha = 1;
                            return
                        }
                        g.save();
                        g.translate(W / 2, H / 2);
                        g.rotate(Math.sin(T * .017) * .012);
                        const z = 1.04 + .03 * Math.sin(T * .04);
                        g.scale(z, z);
                        g.translate(-W / 2, -H / 2);
                        g.globalCompositeOperation = 'lighter';
                        if (FULL) {
                            g.globalAlpha = .85 + .1 * Math.sin(T * .07);
                            g.drawImage(A, -W * .06 + Math.sin(T * .03) * W * .03, -H * .06 + Math.cos(T * .025) * H * .02, W * 1.12, H * 1.12);
                            const cf = .5 + .5 * Math.sin(T * .06),
                                bx0 = -W * .12 + Math.sin(T * .045 + 2) * W * .05,
                                by0 = -H * .12 + Math.cos(T * .035 + 1) * H * .04;
                            g.globalAlpha = .75 * (1 - cf);
                            g.drawImage(B, bx0, by0, W * 1.25, H * 1.25);
                            g.globalAlpha = .75 * cf;
                            g.drawImage(B2, bx0 + W * .02, by0 - H * .015, W * 1.25, H * 1.25);
                            g.save();
                            g.translate(W * .5, H * .5);
                            g.rotate(T * .004);
                            g.globalAlpha = .4 + .2 * Math.sin(T * .09 + 1);
                            g.drawImage(C, -W * .8, -H * .8, W * 1.6, H * 1.6);
                            g.restore();
                            const ox = Math.sin(T * .03) * W * .02;
                            for (const s of stars) {
                                s.x -= dt * s.v;
                                if (s.x < 0) s.x += W;
                                const X = s.x + ox * s.d * 3;
                                g.globalAlpha = s.a * (.7 + .3 * Math.sin(T * s.f + s.p));
                                g.fillStyle = s.c;
                                g.fillRect(X, s.y, s.r, s.r);
                                if (s.big) {
                                    g.globalAlpha = .35 * (.7 + .3 * Math.sin(T * s.f));
                                    const k = s.r * 20;
                                    g.drawImage(spr, X - k / 2, s.y - k / 2, k, k);
                                    g.globalAlpha = .12;
                                    g.fillRect(X - 30, s.y, 60, .6)
                                }
                            }
                            const sx = W * .78,
                                sy = H * .28,
                                q = g.createRadialGradient(sx, sy, 0, sx, sy, W * (.2 + .25 * e));
                            q.addColorStop(0, `rgba(${c},${.12+.4*e})`);
                            q.addColorStop(1, `rgba(${c},0)`);
                            g.globalAlpha = 1;
                            g.fillStyle = q;
                            g.fillRect(0, 0, W, H);
                            g.fillStyle = `rgba(255,250,240,${.7+.3*e})`;
                            g.beginPath();
                            g.arc(sx, sy, 1.2 + 1.2 * e, 0, 6.283);
                            g.fill();
                            const ls = g.createLinearGradient(sx - W * .3, 0, sx + W * .3, 0);
                            ls.addColorStop(0, `rgba(${c},0)`);
                            ls.addColorStop(.5, `rgba(${c},${.12+.3*e})`);
                            ls.addColorStop(1, `rgba(${c},0)`);
                            g.fillStyle = ls;
                            g.fillRect(sx - W * .3, sy - .5, W * .6, 1);
                            const bx = W * .2,
                                by = H * .64,
                                ba = .35 + .35 * Math.sin(T * .8),
                                rg = g.createRadialGradient(bx, by, 0, bx, by, 16);
                            rg.addColorStop(0, `rgba(255,90,70,${ba*.6})`);
                            rg.addColorStop(1, 'rgba(255,90,70,0)');
                            g.fillStyle = rg;
                            g.fillRect(bx - 16, by - 16, 32, 32);
                            g.fillStyle = `rgba(255,110,90,${ba})`;
                            g.fillRect(bx - .7, by - .7, 1.4, 1.4);
                            for (const b of bok) {
                                b.x += b.vx * dt;
                                b.y += b.vy * dt;
                                if (b.x < -b.r) b.x = W + b.r;
                                if (b.y < -b.r) b.y = H + b.r;
                                if (b.y > H + b.r) b.y = -b.r;
                                g.globalAlpha = b.a;
                                g.drawImage(spr, b.x - b.r, b.y - b.r, 2 * b.r, 2 * b.r)
                            }
                        }
                        g.globalCompositeOperation = 'source-over';
                        for (const a of ast) {
                            a.x += a.vx * dt;
                            a.y += a.vy * dt;
                            a.rot += a.w * dt;
                            if (a.x < -60) a.x = W + 60;
                            if (a.x > W + 60) a.x = -60;
                            if (a.y < -60) a.y = H + 60;
                            if (a.y > H + 60) a.y = -60;
                            g.save();
                            g.translate(a.x, a.y);
                            g.rotate(a.rot);
                            g.beginPath();
                            a.pts.forEach((k, i) => {
                                const t = i / 9 * 6.283,
                                    X = Math.cos(t) * a.r * k,
                                    Y = Math.sin(t) * a.r * k;
                                i ? g.lineTo(X, Y) : g.moveTo(X, Y)
                            });
                            g.closePath();
                            g.globalAlpha = 1;
                            g.fillStyle = '#02030a';
                            g.fill();
                            g.lineWidth = 1;
                            g.strokeStyle = `rgba(${c},${.12+.3*e})`;
                            g.stroke();
                            g.restore()
                        }
                        g.globalCompositeOperation = 'lighter';
                        if (!RM) {
                            nextC -= dt;
                            if (!cm && nextC <= 0) {
                                const dir = rnd() < .5 ? 1 : -1,
                                    sp = 45 + rnd() * 30;
                                cm = {
                                    x: dir > 0 ? -80 : W + 80,
                                    y: H * (.1 + rnd() * .5),
                                    vx: dir * sp,
                                    vy: sp * (.15 + rnd() * .2)
                                };
                                nextC = 25 + rnd() * 25
                            }
                            nextS -= dt;
                            if (!sat && nextS <= 0) {
                                const dir = rnd() < .5 ? 1 : -1;
                                sat = {
                                    x: dir > 0 ? -20 : W + 20,
                                    y: H * (.15 + rnd() * .6),
                                    vx: dir * (14 + rnd() * 8),
                                    vy: (rnd() - .5) * 3,
                                    t: 0
                                };
                                nextS = 18 + rnd() * 25
                            }
                        }
                        if (cm) {
                            cm.x += cm.vx * dt;
                            cm.y += cm.vy * dt;
                            const L = Math.hypot(cm.vx, cm.vy),
                                ux = cm.vx / L,
                                uy = cm.vy / L,
                                tl = W * .22,
                                tq = g.createLinearGradient(cm.x, cm.y, cm.x - ux * tl, cm.y - uy * tl);
                            tq.addColorStop(0, 'rgba(200,225,255,.55)');
                            tq.addColorStop(.3, 'rgba(120,170,255,.18)');
                            tq.addColorStop(1, 'rgba(120,170,255,0)');
                            g.globalAlpha = 1;
                            g.strokeStyle = tq;
                            g.lineWidth = 3;
                            g.lineCap = 'round';
                            g.beginPath();
                            g.moveTo(cm.x, cm.y);
                            g.lineTo(cm.x - ux * tl, cm.y - uy * tl);
                            g.stroke();
                            g.lineWidth = 1;
                            g.strokeStyle = 'rgba(255,240,220,.25)';
                            g.beginPath();
                            g.moveTo(cm.x, cm.y);
                            g.lineTo(cm.x - ux * tl * .5 - uy * 6, cm.y - uy * tl * .5 + ux * 6);
                            g.stroke();
                            g.globalAlpha = .9;
                            g.drawImage(spr, cm.x - 14, cm.y - 14, 28, 28);
                            g.fillStyle = '#fff';
                            g.fillRect(cm.x - 1, cm.y - 1, 2, 2);
                            if (cm.x < -W * .4 || cm.x > W * 1.4 || cm.y > H * 1.2) cm = null
                        }
                        if (sat) {
                            sat.x += sat.vx * dt;
                            sat.y += sat.vy * dt;
                            sat.t += dt;
                            const on = Math.sin(sat.t * 2.4) > .2 ? 1 : .15;
                            g.globalAlpha = .7 * on;
                            g.fillStyle = '#ff6a5a';
                            g.fillRect(sat.x - .8, sat.y - .8, 1.6, 1.6);
                            g.globalAlpha = .25 * on;
                            g.drawImage(spr, sat.x - 8, sat.y - 8, 16, 16);
                            if (sat.x < -40 || sat.x > W + 40) sat = null
                        }
                        if (!RM && !sh && rnd() < dt * .015) sh = {
                            x: W * (.3 + rnd() * .6),
                            y: H * rnd() * .5,
                            vx: -(260 + rnd() * 120),
                            vy: 90 + rnd() * 50,
                            l: 0
                        };
                        if (sh) {
                            sh.l += dt;
                            sh.x += sh.vx * dt;
                            sh.y += sh.vy * dt;
                            const a = Math.sin(Math.min(1, sh.l / 2.2) * Math.PI) * .5,
                                tq = g.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * .25, sh.y - sh.vy * .25);
                            tq.addColorStop(0, `rgba(220,230,255,${a})`);
                            tq.addColorStop(1, 'rgba(220,230,255,0)');
                            g.globalAlpha = 1;
                            g.strokeStyle = tq;
                            g.lineWidth = 1.2;
                            g.beginPath();
                            g.moveTo(sh.x, sh.y);
                            g.lineTo(sh.x - sh.vx * .25, sh.y - sh.vy * .25);
                            g.stroke();
                            if (sh.l > 2.2) sh = null
                        }
                        g.restore();
                        g.globalCompositeOperation = 'source-over';
                        g.globalAlpha = 1;
                        if (FULL) {
                            g.drawImage(vig, 0, 0);
                            g.globalAlpha = .5;
                            g.save();
                            g.translate(-(rnd() * 128 | 0), -(rnd() * 128 | 0));
                            g.fillStyle = grp;
                            g.fillRect(0, 0, W + 128, H + 128);
                            g.restore();
                            g.globalAlpha = 1
                        }
                    }

                    function loop(ts) {
                        raf = 0;
                        if (document.hidden || !cv.offsetParent) return;
                        const dt = Math.min(.05, (ts - last) / 1000 || 0);
                        last = ts;
                        if (!W && !size()) return;
                        if (dt) {
                            ft += dt;
                            if (++fn >= 120) {
                                if (ft / fn > .03 && Q > .6) {
                                    Q *= .8;
                                    size()
                                }
                                ft = 0;
                                fn = 0
                            }
                        }
                        frame(RM ? 0 : dt);
                        if (!RM) raf = requestAnimationFrame(loop)
                    }
                    const go = () => {
                        cancelAnimationFrame(raf);
                        if (size()) {
                            last = performance.now();
                            frame(0);
                            raf = requestAnimationFrame(loop)
                        }
                    };
                    cv.__go = go;
                    let rsT = 0;
                    new ResizeObserver(() => {
                        if (!cv.width) {
                            go();
                            return
                        }
                        clearTimeout(rsT);
                        rsT = setTimeout(go, 160)
                    }).observe(cv);
                    addEventListener('hashchange', () => setTimeout(go, 60));
                    document.addEventListener('visibilitychange', go)
                }
                render();
                renderSt()
            })();
            {
                const T = {
                    'Today’s Tasks': 'مهام اليوم',
                    'View All': 'عرض الكل',
                    'Completed': 'مكتملة',
                    'Today': 'اليوم',
                    'Your library is empty. Add your first book above.': 'مكتبتك فاضية. أضف أول كتاب.',
                    'No tasks yet. Add your first task above.': 'مفيش مهام لسه. أضف أول مهمة.'
                };
                for (const k in T)
                    if (!AR[k]) AR[k] = T[k]
            }

            function renderHome() {
                const B = $('#hmLib'),
                    K = $('#hmTasks');
                if (!B || !K) return;
                B.innerHTML = S.books.slice().sort((a, b) => b.id - a.id).slice(0, 4).map(b => {
                    const c = coverGrad(b),
                        ci = coverImg(b);
                    return `<div class="hm-b"><button class="cover${ci.c}" data-hopen="${b.id}" style="--c1:${c[0]};--c2:${c[1]}${ci.s}" aria-label="${esc(b.t)}"><span class="bt">${esc(b.t)}</span><span class="bs">${esc(tr(b.s||'Uncategorized'))}</span></button><b class="hm-bn" title="${esc(b.t)}">${esc(b.t)}</b><span class="hm-chip">${esc(b.ty||'PDF')}</span></div>`
                }).join('') || `<p class="hm-empty">${tr('Your library is empty. Add your first book above.')}</p>`;
                const ts = S.tasks.slice().sort((a, b) => (!!a.d - !!b.d) || tSort(a, b)).slice(0, 4);
                K.innerHTML = ts.map(x => `<div class="hm-t ${x.d?'done':''}"><button class="hm-chk" data-hid="${x.id}" role="checkbox" aria-checked="${!!x.d}" aria-label="${esc(tr(x.t))}">${ic('ck')}</button><span class="hm-tt"><b>${esc(tr(x.t))}</b><small>${tr(DIFF[x.p]||x.p)}</small></span>${x.d?`<span class="hm-ok">${tr('Completed')}</span>`:`<span class="hm-when"><svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>${tr('Today')}</span>`}</div>`).join('') || `<p class="hm-empty">${tr('No tasks yet. Add your first task above.')}</p>`;
                const n = (S.name || '').trim() || tr('Student'),
                    ar = S.lang === 'ar';
                $('#hmKeep').innerHTML = `<span class="em">🏆</span><span><b>${ar?'كمّل يا ':'Keep going, '}<span class="nx-uname">${esc(n)}</span>!</b><small>${ar?'أنت بتبلي كويس!':'You’re doing great!'}</small></span>`
                const hn = nxNow(),
                    hk = ymd(hn),
                    sv = (id, v) => {
                        const e = document.getElementById(id);
                        if (e && e.textContent !== String(v)) e.textContent = v
                    };
                sv('hmClock', hn.toLocaleTimeString(loc(), {
                    hour: '2-digit',
                    minute: '2-digit'
                }));
                sv('hmDate', hn.toLocaleDateString(loc(), {
                    weekday: 'long',
                    day: 'numeric',
                    month: 'long'
                }));
                sv('hmPend', S.tasks.filter(x => !x.d).length);
                sv('hmPlans', ttFor(hn).filter(e => !(e.done && e.done[hk])).length);
                sv('hmBooks', S.books.length)
            }
            $('#hmTasks').addEventListener('click', e => {
                const c = e.target.closest('[data-hid]');
                if (!c) return;
                const x = S.tasks.find(t => t.id === +c.dataset.hid);
                if (!x) return;
                x.d = x.d ? 0 : 1;
                if (x.d) {
                    SFX.done();
                    confetti(c);
                    toast('✅ ' + tr('Task completed successfully'))
                } else SFX.undo();
                save();
                render()
            });
            $('#hmLib').addEventListener('click', e => {
                const c = e.target.closest('[data-hopen]');
                if (!c) return;
                const sel = '#lib .cover[data-open="' + c.dataset.hopen + '"]';
                let t = $(sel);
                if (!t) {
                    subj = 'All';
                    qv = '';
                    render();
                    t = $(sel)
                }
                if (t) t.click()
            });
            theme();
            lang();
            $('#nameIn').value = S.name;
            syncProfile();
            $('#vol').value = S.vol;
            render();
            route();
        })();

;
(() => {
    const r = document.getElementById('nexa-pdf-reader');
    if (r) document.body.appendChild(r);
})();

;
        (() => {
            const $ = s => document.querySelector(s),
                $$ = s => [...document.querySelectorAll(s)];
            const reader = $('#nexa-pdf-reader'),
                scroller = $('#nr-pages');
            if (!reader || !scroller) return;
            const isAr = () => document.documentElement.lang === 'ar';
            const L = (e, a) => isAr() ? a : e;
            const LS = {
                get(k, d) {
                    try {
                        const v = JSON.parse(localStorage.getItem(k));
                        return v == null ? d : v
                    } catch (e) {
                        return d
                    }
                },
                set(k, v) {
                    try {
                        localStorage.setItem(k, JSON.stringify(v));
                        return true
                    } catch (e) {
                        return false
                    }
                }
            };

            function askPw(wrong) {
                return new Promise(res => {
                    const m = document.createElement('div');
                    m.className = 'nx-modal';
                    m.innerHTML = '<form class="nx-dlg" role="alertdialog" aria-modal="true"><h3></h3><p></p><input type="password" autocomplete="off" style="width:100%;box-sizing:border-box;margin:10px 0;padding:10px 12px;border-radius:10px;border:1px solid var(--line,#cfd8d4);font:inherit;background:var(--card,#fff);color:var(--text,#1c2b26)"><div class="nx-act"><button type="button" class="btn ghost"></button><button type="submit" class="btn"></button></div></form>';
                    const f = m.firstChild,
                        i = m.querySelector('input'),
                        [bc, bo] = m.querySelectorAll('button');
                    m.querySelector('h3').textContent = L('Password required', 'كلمة المرور مطلوبة');
                    m.querySelector('p').textContent = wrong ? L('Wrong password. Try again:', 'كلمة المرور غير صحيحة. حاول مرة أخرى:') : L('This PDF is password-protected. Enter the password:', 'هذا الملف محمي بكلمة مرور. أدخلها:');
                    i.setAttribute('aria-label', L('Password', 'كلمة المرور'));
                    bc.textContent = L('Cancel', 'إلغاء');
                    bo.textContent = L('Open', 'فتح');
                    const done = v => {
                        m.remove();
                        res(v)
                    };
                    bc.onclick = () => done(null);
                    f.onsubmit = e => {
                        e.preventDefault();
                        done(i.value || null)
                    };
                    m.addEventListener('keydown', e => {
                        if (e.key === 'Escape') {
                            e.preventDefault();
                            e.stopPropagation();
                            done(null)
                        }
                    });
                    document.body.appendChild(m);
                    i.focus()
                })
            }
            const NX_PDF_WORKER = 'assets/js/pdf-worker.js';
            let workerP = null,
                srcP = null;

            function readWorkerSrc() {
                return srcP || (srcP = (async () => {
                    try {
                        const r = await fetch(NX_PDF_WORKER);
                        if (r.ok) {
                            const t = await r.text();
                            if (t && t.indexOf('WorkerMessageHandler') > -1) return t
                        }
                    } catch (e) {}
                    return ''
                })())
            }

            function injectFake(src) {
                return new Promise(res => {
                    if (window.pdfjsWorker) {
                        res();
                        return
                    }
                    const sc = document.createElement('script');
                    if (src) {
                        sc.textContent = src;
                        document.head.appendChild(sc);
                        res()
                    } else {
                        sc.src = NX_PDF_WORKER;
                        sc.onload = sc.onerror = () => res();
                        document.head.appendChild(sc)
                    }
                })
            }

            function makeWorker(forceMain) {
                return (async () => {
                    const lib = window.pdfjsLib,
                        src = await readWorkerSrc();
                    if (!forceMain) {
                        if (src && typeof Worker !== 'undefined') {
                            let w = null;
                            try {
                                w = new Worker(URL.createObjectURL(new Blob([src], {
                                    type: 'text/javascript'
                                })));
                                const ok = await new Promise(res => {
                                    let done = false;
                                    w.onerror = () => {
                                        if (!done) {
                                            done = true;
                                            res(false)
                                        }
                                    };
                                    setTimeout(() => {
                                        if (!done) {
                                            done = true;
                                            res(true)
                                        }
                                    }, 400)
                                });
                                if (ok) return new lib.PDFWorker({
                                    port: w
                                })
                            } catch (e) {}
                            try {
                                w && w.terminate()
                            } catch (e) {}
                        } else if (!src) {
                            let w = null;
                            try {
                                w = new lib.PDFWorker();
                                await Promise.race([w.promise, new Promise((_, no) => setTimeout(() => no(new Error('worker timeout')), 5000))]);
                                return w
                            } catch (e) {
                                try {
                                    w && w.destroy()
                                } catch (x) {}
                            }
                        }
                    }
                    await injectFake(src);
                    return new lib.PDFWorker()
                })()
            }

            function getWorker() {
                return workerP || (workerP = makeWorker(false))
            }

            function useMainThread() {
                const old = workerP;
                workerP = makeWorker(true);
                if (old) old.then(w => {
                    try {
                        w.destroy()
                    } catch (e) {}
                }, () => {});
                return workerP
            }
            setTimeout(() => {
                if (window.pdfjsLib) getWorker()
            }, 300);
            async function readAll(f, cb) {
                const out = new Uint8Array(f.size),
                    step = 32 << 20;
                for (let o = 0; o < f.size; o += step) {
                    out.set(new Uint8Array(await f.slice(o, Math.min(f.size, o + step)).arrayBuffer()), o);
                    cb && cb(Math.min(1, (o + step) / f.size))
                }
                return out
            }

            function canAlloc(n) {
                try {
                    const t = new ArrayBuffer(n);
                    return !!t
                } catch (e) {
                    return false
                }
            }
            function guarded(task, onFrac) {
                return new Promise((res, no) => {
                    let t = 0;
                    const arm = () => {
                        clearTimeout(t);
                        t = setTimeout(() => {
                            const e = new Error('PDF engine stalled');
                            e.stalled = true;
                            no(e)
                        }, 10000)
                    };
                    arm();
                    task.onProgress = q => {
                        arm();
                        if (q && q.total) onFrac(q.loaded / q.total)
                    };
                    task.onPassword = (cb, reason) => {
                        clearTimeout(t);
                        askPw(reason === 2).then(p => {
                            arm();
                            if (p) cb(p);
                            else task.destroy()
                        })
                    };
                    task.promise.then(d => {
                        clearTimeout(t);
                        res(d)
                    }, e => {
                        clearTimeout(t);
                        no(e)
                    })
                })
            }
            async function openPdfDoc(f, onProg) {
                const prog = (p, l) => {
                    try {
                        onProg && onProg(p, l)
                    } catch (e) {}
                };
                if (window.NXLAZY) await NXLAZY.pdf().catch(() => {});
                const lib = window.pdfjsLib;
                if (!lib) throw new Error('PDF engine unavailable');
                prog(0, L('Starting PDF engine…', 'جارٍ تشغيل محرك PDF…'));
                let worker = await getWorker();
                prog(.08);
                const modes = f.size <= 4e6 ? ['full', 'range'] : f.size <= 1.9e9 && canAlloc(f.size) ? ['range', 'full'] : ['range'];
                const errs = [];
                let mainTried = false;
                for (let mi = 0; mi < modes.length; mi++) {
                    const mode = modes[mi];
                    let task = null,
                        doc = null;
                    try {
                        if (mode === 'full') {
                            prog(.1, L('Reading file…', 'جارٍ قراءة الملف…'));
                            const data = await readAll(f, fr => prog(.1 + .4 * fr));
                            task = lib.getDocument({
                                data,
                                isEvalSupported: false,
                                worker
                            });
                            doc = await guarded(task, fr => prog(.5 + .45 * fr, L('Reading document structure…', 'جارٍ قراءة بنية المستند…')))
                        } else {
                            const init = new Uint8Array(await f.slice(0, Math.min(f.size, 1 << 16)).arrayBuffer()),
                                tr = new lib.PDFDataRangeTransport(f.size, init);
                            let got = 0;
                            prog(.12, L('Reading document structure…', 'جارٍ قراءة بنية المستند…'));
                            tr.requestDataRange = (b, e) => {
                                f.slice(b, e).arrayBuffer().then(buf => {
                                    got += buf.byteLength;
                                    prog(.12 + .8 * (1 - Math.exp(-got / 6e6)));
                                    tr.onDataRange(b, new Uint8Array(buf))
                                }, () => {
                                    try {
                                        task && task.destroy()
                                    } catch (x) {}
                                })
                            };
                            task = lib.getDocument({
                                range: tr,
                                length: f.size,
                                disableStream: true,
                                disableAutoFetch: true,
                                rangeChunkSize: 1 << 20,
                                isEvalSupported: false,
                                worker
                            });
                            doc = await guarded(task, () => {})
                        }
                        let t2 = 0;
                        await Promise.race([doc.getPage(1), new Promise((_, no) => {
                            t2 = setTimeout(() => {
                                const e = new Error('PDF engine stalled');
                                e.stalled = true;
                                no(e)
                            }, 15000)
                        })]);
                        clearTimeout(t2);
                        return doc
                    } catch (err) {
                        console.warn('PDF open (' + mode + ') failed', err);
                        errs.push(mode + ': ' + ((err && err.message) || err));
                        try {
                            doc && doc.destroy()
                        } catch (x) {}
                        try {
                            task && task.destroy()
                        } catch (x) {}
                        if (err && err.name === 'PasswordException') throw err;
                        if (err && err.stalled && !mainTried) {
                            mainTried = true;
                            prog(.08, L('Switching to compatibility mode…', 'جارٍ التبديل إلى وضع التوافق…'));
                            worker = await useMainThread();
                            mi--
                        }
                    }
                }
                const e = new Error(errs.join(' | '));
                e.name = 'OpenError';
                throw e
            }
            function openProgress() {
                scroller.replaceChildren();
                const w = document.createElement('div');
                w.className = 'nx-open';
                w.innerHTML = '<div class="nx-op-t"></div><div class="nx-op-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div><div class="nx-op-row"><span class="nx-op-st"></span><b class="nx-op-p">0%</b></div><div class="nx-op-note" hidden></div>';
                scroller.appendChild(w);
                const bar = w.querySelector('.nx-op-bar'),
                    fill = bar.firstChild,
                    pc = w.querySelector('.nx-op-p'),
                    st = w.querySelector('.nx-op-st'),
                    nt = w.querySelector('.nx-op-note');
                w.querySelector('.nx-op-t').textContent = $('#nr-title').textContent;
                let cur = 0,
                    last = Date.now();
                const wd = setInterval(() => {
                    if (!w.isConnected) {
                        clearInterval(wd);
                        return
                    }
                    if (Date.now() - last > 15000) {
                        nt.hidden = false;
                        nt.textContent = L('Large files can take a little while — still working…', 'الملفات الكبيرة قد تستغرق بعض الوقت — ما زال العمل جاريًا…')
                    }
                }, 2000);
                const api = {
                    set(p, label) {
                        if (!w.isConnected) return;
                        p = Math.max(cur, Math.min(100, p));
                        if (p !== cur || label) {
                            last = Date.now();
                            nt.hidden = true
                        }
                        cur = p;
                        fill.style.width = p + '%';
                        const r = Math.floor(p);
                        pc.textContent = r + '%';
                        bar.setAttribute('aria-valuenow', r);
                        if (label) st.textContent = label
                    }
                };
                api.set(0, L('Reading from storage…', 'جارٍ القراءة من التخزين…'));
                return api
            }
            function showMsg(t) {
                scroller.replaceChildren();
                const m = document.createElement('p');
                m.className = 'pdf-msg';
                m.textContent = t;
                scroller.appendChild(m)
            }
            async function getFile(id, cb) {
                return window.NXSTORE.get(id, cb)
            }
            let file = null,
                fileId = null,
                pdfDoc = null,
                closing = false,
                openTok = 0;

            async function openLibraryBook(id) {
                const meta = (LS.get('nexa.site.v1', {}).books || []).find(x => x.id === id);
                if (!meta || !meta.fn) return;
                if (window.NXGN && NXGN.active()) NXGN.closePdf();
                const kept = window.NXTABS ? NXTABS.get(id) : null;
                reader.classList.remove('nx-failed');
                if (!kept) reader.classList.remove('gn-mode');
                reader.classList.add('open');
                if (!kept) reader.classList.add('nx-loading');
                reader.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
                document.body.style.overflow = 'hidden';
                $('#nr-title').textContent = meta.t || meta.fn;
                fileId = null;
                pdfDoc = null;
                const myTok = ++openTok;
                const P = kept ? { set() {} } : openProgress();
                reader.focus({
                    preventScroll: true
                });
                window.nxThemeColor && nxThemeColor(getComputedStyle(reader).backgroundColor);
                try {
                    const f = kept ? kept.file : await getFile(id, fr => P.set(fr * 30, L('Reading from storage…', 'جارٍ القراءة من التخزين…')));
                    if (!f) {
                        const e = new Error('Missing file');
                        e.missing = true;
                        throw e
                    }
                    if (myTok !== openTok) return;
                    P.set(32);
                    file = f;
                    fileId = String(id);
                    const doc = kept ? kept.doc : await openPdfDoc(f, (p, l) => P.set(35 + p * 55, l));
                    if (myTok !== openTok) {
                        try {
                            doc.destroy()
                        } catch (e) {}
                        return
                    }
                    pdfDoc = doc;
                    P.set(95, L('Preparing pages…', 'جارٍ تجهيز الصفحات…'));
                    if (!window.NXGN) throw new Error('Reader engine unavailable');
                    const pos = LS.get('nexa.pdf.pos.v1', {})[fileId];
                    reader.classList.add('gn-mode');
                    await NXGN.mountPdf($('#nr-gn'), {
                        doc: pdfDoc,
                        file,
                        fileId,
                        title: meta.t || meta.fn,
                        startPage: (pos && pos.page) || 1,
                        onBack: closeReader,
                        onProgress: fr => P.set(95 + fr * 5, L('Preparing pages…', 'جارٍ تجهيز الصفحات…'))
                    });
                    if (myTok !== openTok) {
                        NXGN.closePdf();
                        return
                    }
                    reader.classList.remove('nx-loading')
                } catch (err) {
                    if (myTok !== openTok) return;
                    console.error(err);
                    reader.classList.remove('nx-loading', 'gn-mode');
                    reader.classList.add('nx-failed');
                    showMsg(err && err.missing ? L('This file is no longer available on this device.', 'لم يعد هذا الملف متاحًا على هذا الجهاز.') : err && /fake worker|WorkerMessageHandler/.test(err.message || '') ? L('The PDF engine file (assets/js/pdf-worker.js) could not be loaded. Make sure it is uploaded next to the other files.', 'تعذّر تحميل ملف محرك PDF (assets/js/pdf-worker.js). تأكد من رفعه مع بقية الملفات.') : err && err.name === 'PasswordException' ? L('This document is password-protected.', 'هذا المستند محمي بكلمة مرور.') : L('Could not open this document. It may be corrupted or too large for this device.', 'تعذّر فتح هذا المستند. قد يكون تالفًا أو كبيرًا جدًا على هذا الجهاز.'))
                }
            }

            async function closeReader() {
                if (closing || !reader.classList.contains('open')) return;
                closing = true;
                let page = 1;
                if (window.NXGN && NXGN.active()) {
                    try {
                        page = NXGN.closePdf()
                    } catch (e) {}
                }
                try {
                    if (fileId != null) {
                        const allp = LS.get('nexa.pdf.pos.v1', {});
                        allp[fileId] = Object.assign({}, allp[fileId], {
                            page
                        });
                        LS.set('nexa.pdf.pos.v1', allp)
                    }
                } catch (e) {}
                reader.classList.add('closing');
                setTimeout(() => {
                    reader.classList.remove('open', 'closing', 'nx-loading', 'nx-failed', 'gn-mode');
                    document.body.style.overflow = '';
                    window.nxThemeColor && nxThemeColor();
                    try {
                        pdfDoc && pdfDoc.destroy()
                    } catch (e) {}
                    pdfDoc = null;
                    file = null;
                    fileId = null;
                    closing = false
                }, 230)
            }
            window.NXLIB = {
                async cover(f) {
                    const doc = await openPdfDoc(f);
                    try {
                        const pg = await doc.getPage(1),
                            v1 = pg.getViewport({
                                scale: 1
                            }),
                            vp = pg.getViewport({
                                scale: 260 / v1.width
                            }),
                            cv = document.createElement('canvas');
                        cv.width = Math.round(vp.width);
                        cv.height = Math.round(vp.height);
                        const x = cv.getContext('2d');
                        x.fillStyle = '#fff';
                        x.fillRect(0, 0, cv.width, cv.height);
                        await pg.render({
                            canvasContext: x,
                            viewport: vp
                        }).promise;
                        try {
                            pg.cleanup()
                        } catch (e) {}
                        const u = cv.toDataURL('image/jpeg', .72);
                        cv.width = 0;
                        cv.height = 0;
                        return u
                    } finally {
                        try {
                            doc.destroy()
                        } catch (e) {}
                    }
                }
            };
            $('#nr-close').onclick = closeReader;
            $('#nr-download').onclick = () => {
                if (!file) return;
                const u = URL.createObjectURL(file),
                    a = document.createElement('a');
                a.href = u;
                a.download = file.name || 'document.pdf';
                a.click();
                setTimeout(() => URL.revokeObjectURL(u), 4000)
            };

      $('#lib').addEventListener('click', e => {
                const b = e.target.closest('[data-open]');
                if (!b) return;
                e.preventDefault();
                openLibraryBook(+b.dataset.open)
            });

            new MutationObserver(() => {
                reader.dataset.theme = document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
            }).observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['data-theme']
            });
            window.addEventListener('pagehide', () => {
                if (window.NXGN && NXGN.active()) {
                    try {
                        NXGN.closePdf()
                    } catch (e) {}
                }
            });
        })();

;
        (() => {
            const root = document.getElementById('nexa-opening');
            if (!root) return;
            const SESSION_KEY = 'nexa.opening.session.v1';
            const ENTERED_KEY = 'nexa.welcome.entered.v1';
            const PROFILE_KEY = 'nexa.site.v1';
            const PHOTO_KEY = 'nexa-profile-photo-v1';
            const getStore = (kind) => {
                try {
                    return kind === 'session' ? window.sessionStorage : window.localStorage;
                } catch (_) {
                    return null;
                }
            };
            const sessionStore = getStore('session');
            const localStore = getStore('local');
            const safeGet = (store, key) => {
                try {
                    return store ? store.getItem(key) : null;
                } catch (_) {
                    return null;
                }
            };
            const safeSet = (store, key, value) => {
                try {
                    if (store) store.setItem(key, value);
                } catch (_) {}
            };

            safeSet(sessionStore, SESSION_KEY, '1');

            let profile = {};
            try {
                profile = JSON.parse(safeGet(localStore, PROFILE_KEY) || 'null') || {};
            } catch (_) {
                profile = {};
            }
            const name = String(profile.name || '').trim().slice(0, 24) || (profile.lang === 'ar' ? 'طالب' : 'Student');
            const isArabic = profile.lang === 'ar';
            const isReturning = safeGet(localStore, ENTERED_KEY) === '1';
            const $ = (id) => document.getElementById(id);
            const greeting = $('nexa-welcome-greeting');
            const nameNode = $('nexa-welcome-name');
            const kicker = $('nexa-welcome-kicker');
            const message = $('nexa-welcome-message');
            const chip = $('nexa-welcome-chip');
            const enterLabel = $('nexa-welcome-enter-label');
            const welcome = $('nexa-welcome');
            const photo = $('nexa-welcome-photo');
            const fallback = $('nexa-welcome-fallback');
            const enterButton = $('nexa-welcome-enter');

            if (isArabic) {}

            nameNode.textContent = name;
            fallback.textContent = (name[0] || 'N').toLocaleUpperCase();
            if (isArabic) {
                root.setAttribute('dir', 'rtl');
                kicker.textContent = isReturning ? 'مساحتك جاهزة' : 'بداية فصل جديد';
                greeting.textContent = isReturning ? 'أهلًا بعودتك،' : 'أهلًا بك في NEXUS،';
                message.textContent = isReturning ? 'مساحتك في انتظارك. أكمل رحلتك وتقدّمك من حيث توقفت.' : 'مساحتك للتعلّم والاستكشاف والتفكير خارج الحدود.';
                chip.textContent = 'مساحتك التعليمية';
                enterLabel.textContent = 'ابدأ رحلتك';
                enterButton.querySelector('svg').style.transform = 'scaleX(-1)';
            } else {
                root.setAttribute('dir', 'ltr');
                kicker.textContent = isReturning ? 'YOUR SPACE IS READY' : 'A NEW CHAPTER';
                greeting.textContent = isReturning ? 'Welcome back,' : 'Welcome to NEXUS,';
                message.textContent = isReturning ? 'Your space is ready. Pick up where you left off and keep moving forward.' : 'Your space to learn, explore, and think beyond.';
                chip.textContent = 'YOUR PERSONAL SPACE';
                enterLabel.textContent = 'Explore NEXUS';
            }

            const photoSrc = profile.avatar || safeGet(localStore, PHOTO_KEY);
            if (photoSrc) {
                photo.hidden = false;
                fallback.hidden = true;
                photo.addEventListener('error', () => {
                    photo.hidden = true;
                    fallback.hidden = false;
                }, {
                    once: true
                });
                photo.src = photoSrc;
            } else {
                photo.hidden = true;
                fallback.hidden = false;
            }

            const reducedMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
            let welcomeTimer = window.setTimeout(() => {
                root.classList.remove('is-playing');
                root.classList.add('is-welcome');
                welcome.setAttribute('aria-hidden', 'false');
                window.setTimeout(() => enterButton.focus({
                    preventScroll: true
                }), reducedMotion ? 0 : 700);
            }, reducedMotion ? 60 : 2480);

            const finishOpening = () => {
                safeSet(localStore, ENTERED_KEY, '1');
                safeSet(sessionStore, SESSION_KEY, '1');
                root.classList.add('is-leaving');
                root.setAttribute('aria-hidden', 'true');
                window.setTimeout(() => root.remove(), reducedMotion ? 30 : 760);
            };

            enterButton.addEventListener('click', () => {
                window.clearTimeout(welcomeTimer);
                finishOpening();
            });

            (() => {
                const c = document.getElementById('nexa-opening-fx');
                if (!c || !c.getContext) return;
                const aur = root.querySelector('.opening-aurora');
                const x = c.getContext('2d');
                const D = Math.min(window.devicePixelRatio || 1, 2);
                let W = 0,
                    H = 0,
                    P = [],
                    S = [],
                    R = [],
                    star = null,
                    nextStar = 1400;
                const ptr = {
                    mx: 0,
                    my: 0,
                    x: -999,
                    y: -999,
                    px: -999,
                    py: -999,
                    on: false,
                    down: false,
                    sx: 0,
                    sy: 0
                };
                const rnd = (a, b) => a + Math.random() * (b - a);
                const mk = () => {
                    const a = rnd(0, 6.283),
                        s = rnd(.15, .55);
                    return {
                        x: rnd(0, W),
                        y: rnd(0, H),
                        bx: Math.cos(a) * s,
                        by: Math.sin(a) * s - .05,
                        vx: 0,
                        vy: 0,
                        r: rnd(.7, 2.3),
                        b: Math.random() < .3,
                        t: rnd(0, 6.28)
                    };
                };
                const size = () => {
                    W = c.clientWidth;
                    H = c.clientHeight;
                    c.width = W * D;
                    c.height = H * D;
                    x.setTransform(D, 0, 0, D, 0, 0);
                    const n = Math.round(Math.min(300, Math.max(92, W * H / 4750)));
                    P = Array.from({
                        length: n
                    }, () => {
                        const p = mk();
                        p.vx = p.bx;
                        p.vy = p.by;
                        return p;
                    });
                };
                const spark = (px, py, n, power) => {
                    for (let i = 0; i < n; i++) {
                        const a = rnd(0, 6.283),
                            s = rnd(.6, 1) * power;
                        S.push({
                            x: px,
                            y: py,
                            vx: Math.cos(a) * s,
                            vy: Math.sin(a) * s,
                            l: 1,
                            d: rnd(.012, .026),
                            r: rnd(1, 2.6),
                            b: Math.random() < .35
                        });
                    }
                };
                const pos = (e) => {
                    const r = c.getBoundingClientRect();
                    return [e.clientX - r.left, e.clientY - r.top];
                };
                const move = (e) => {
                    const [px, py] = pos(e);
                    const dx = ptr.on ? px - ptr.x : 0,
                        dy = ptr.on ? py - ptr.y : 0;
                    ptr.mx = ptr.mx * .4 + dx * .6;
                    ptr.my = ptr.my * .4 + dy * .6;
                    if (ptr.on) {
                        const sp = Math.hypot(dx, dy);
                        if (sp > 6) spark(px, py, Math.min(3, 1 + (sp / 25 | 0)), .7);
                    }
                    ptr.x = px;
                    ptr.y = py;
                    ptr.on = true;
                };
                const draw = (move, dt) => {
                    x.clearRect(0, 0, W, H);
                    if (aur && ptr.on) {
                        ptr.sx += ((ptr.x / W - .5) * -60 - ptr.sx) * .06;
                        ptr.sy += ((ptr.y / H - .5) * -60 - ptr.sy) * .06;
                        aur.style.transform = `translate3d(${ptr.sx.toFixed(1)}px,${ptr.sy.toFixed(1)}px,0)`;
                    }
                    const RAD = ptr.down ? 280 : 190;
                    ptr.mx *= .9;
                    ptr.my *= .9;
                    for (const p of P) {
                        if (move) {
                            if (ptr.on) {
                                const dx = p.x - ptr.x,
                                    dy = p.y - ptr.y,
                                    d2 = dx * dx + dy * dy;
                                if (d2 < RAD * RAD && d2 > 1) {
                                    const d = Math.sqrt(d2),
                                        f = (1 - d / RAD);
                                    if (ptr.down) {
                                        p.vx += (-dx / d) * f * .9 + (-dy / d) * f * .35;
                                        p.vy += (-dy / d) * f * .9 + (dx / d) * f * .35;
                                    } else {
                                        p.vx += (dx / d) * f * .8 + ptr.mx * f * .16;
                                        p.vy += (dy / d) * f * .8 + ptr.my * f * .16;
                                    }
                                }
                            }
                            p.vx += (p.bx - p.vx) * .035;
                            p.vy += (p.by - p.vy) * .035;
                            const m = Math.hypot(p.vx, p.vy);
                            if (m > 7) {
                                p.vx *= 7 / m;
                                p.vy *= 7 / m;
                            }
                            p.x += p.vx;
                            p.y += p.vy;
                            p.t += .025;
                            if (p.x < -12) p.x = W + 12;
                            if (p.x > W + 12) p.x = -12;
                            if (p.y < -12) p.y = H + 12;
                            if (p.y > H + 12) p.y = -12;
                        }
                        const a = .38 + .32 * Math.sin(p.t),
                            col = p.b ? '165,201,255' : '115,225,209',
                            g = 1 + Math.min(1.2, Math.hypot(p.vx, p.vy) * .25);
                        x.beginPath();
                        x.arc(p.x, p.y, p.r * g, 0, 6.283);
                        x.fillStyle = `rgba(${col},${a})`;
                        x.shadowColor = `rgba(${col},.9)`;
                        x.shadowBlur = 9;
                        x.fill();
                    }
                    x.shadowBlur = 0;
                    for (let i = 0; i < P.length; i++)
                        for (let j = i + 1; j < P.length; j++) {
                            const dx = P[i].x - P[j].x,
                                dy = P[i].y - P[j].y,
                                d = dx * dx + dy * dy;
                            if (d < 11000) {
                                x.strokeStyle = `rgba(140,231,216,${(1 - d / 11000) * .24})`;
                                x.lineWidth = 1;
                                x.beginPath();
                                x.moveTo(P[i].x, P[i].y);
                                x.lineTo(P[j].x, P[j].y);
                                x.stroke();
                            }
                        }
                    if (ptr.on) {
                        for (const p of P) {
                            const dx = p.x - ptr.x,
                                dy = p.y - ptr.y,
                                d = dx * dx + dy * dy;
                            if (d < 22000) {
                                x.strokeStyle = `rgba(190,255,244,${(1 - d / 22000) * (ptr.down ? .7 : .5)})`;
                                x.lineWidth = 1.2;
                                x.beginPath();
                                x.moveTo(ptr.x, ptr.y);
                                x.lineTo(p.x, p.y);
                                x.stroke();
                            }
                        }
                        const gr = x.createRadialGradient(ptr.x, ptr.y, 0, ptr.x, ptr.y, ptr.down ? 150 : 100);
                        gr.addColorStop(0, ptr.down ? 'rgba(165,255,238,.34)' : 'rgba(140,231,216,.2)');
                        gr.addColorStop(1, 'rgba(140,231,216,0)');
                        x.fillStyle = gr;
                        x.beginPath();
                        x.arc(ptr.x, ptr.y, ptr.down ? 150 : 100, 0, 6.283);
                        x.fill();
                        x.beginPath();
                        x.arc(ptr.x, ptr.y, ptr.down ? 5 : 3.2, 0, 6.283);
                        x.fillStyle = 'rgba(230,255,250,.9)';
                        x.fill();
                    }
                    for (let i = S.length - 1; i >= 0; i--) {
                        const s = S[i];
                        s.x += s.vx;
                        s.y += s.vy;
                        s.vx *= .96;
                        s.vy *= .96;
                        s.l -= s.d;
                        if (s.l <= 0) {
                            S.splice(i, 1);
                            continue;
                        }
                        x.beginPath();
                        x.arc(s.x, s.y, s.r * s.l + .3, 0, 6.283);
                        x.fillStyle = s.b ? `rgba(165,201,255,${s.l * .9})` : `rgba(190,255,244,${s.l * .9})`;
                        x.fill();
                    }
                    for (let i = R.length - 1; i >= 0; i--) {
                        const r = R[i];
                        r.r += 5.5;
                        r.a *= .955;
                        if (r.a < .02) {
                            R.splice(i, 1);
                            continue;
                        }
                        x.beginPath();
                        x.arc(r.x, r.y, r.r, 0, 6.283);
                        x.strokeStyle = `rgba(165,245,230,${r.a})`;
                        x.lineWidth = 2;
                        x.stroke();
                    }
                    nextStar -= dt;
                    if (nextStar <= 0 && !star) {
                        const fromLeft = Math.random() < .5;
                        star = {
                            x: fromLeft ? rnd(0, W * .5) : rnd(W * .5, W),
                            y: rnd(0, H * .4),
                            vx: (fromLeft ? 1 : -1) * rnd(9, 14),
                            vy: rnd(3.5, 6),
                            l: 1
                        };
                        nextStar = rnd(2200, 5200);
                    }
                    if (star) {
                        star.x += star.vx;
                        star.y += star.vy;
                        star.l -= .018;
                        if (star.l <= 0 || star.x < -80 || star.x > W + 80 || star.y > H + 80) star = null;
                        else {
                            const g2 = x.createLinearGradient(star.x, star.y, star.x - star.vx * 9, star.y - star.vy * 9);
                            g2.addColorStop(0, `rgba(235,255,250,${star.l})`);
                            g2.addColorStop(1, 'rgba(140,231,216,0)');
                            x.strokeStyle = g2;
                            x.lineWidth = 2;
                            x.lineCap = 'round';
                            x.beginPath();
                            x.moveTo(star.x, star.y);
                            x.lineTo(star.x - star.vx * 9, star.y - star.vy * 9);
                            x.stroke();
                        }
                    }
                };
                size();
                window.addEventListener('resize', size);
                if (reducedMotion) {
                    draw(false, 0);
                    return;
                }
                let last = performance.now();
                const loop = (now) => {
                    if (!root.isConnected) {
                        window.removeEventListener('resize', size);
                        return;
                    }
                    const dt = Math.min(64, now - last);
                    last = now;
                    if (!document.hidden) draw(true, dt);
                    requestAnimationFrame(loop);
                };
                requestAnimationFrame(loop);
            })();
        })();

;
        (() => {
            const K = 'nexa.side.mini.v3',
                b = document.body,
                side = document.querySelector('.side');
            if (!side) return;
            const mq = matchMedia('(min-width:901px)'),
                rtl = () => document.documentElement.dir === 'rtl',
                MIN = 76,
                MAX = 214;
            const fsBtn = document.getElementById('fsBtn'),
                fsEl = () => (document.fullscreenElement || document.webkitFullscreenElement) === document.documentElement;
            const labels = () => {
                if (fsBtn) {
                    const a = rtl(),
                        on = !!fsEl(),
                        t = a ? (on ? 'الخروج من ملء الشاشة' : 'ملء الشاشة') : (on ? 'Exit full screen' : 'Full screen');
                    fsBtn.title = t;
                    fsBtn.setAttribute('aria-label', t);
                    b.classList.toggle('is-fs', on)
                }
            };
            labels();
            new MutationObserver(labels).observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['dir', 'lang']
            });
            let mini = false;
            try {
                mini = localStorage.getItem(K) === '1'
            } catch (e) {}
            const setMini = (m, persist) => {
                mini = m;
                b.classList.toggle('side-collapsed', m);
                if (persist) {
                    try {
                        localStorage.setItem(K, m ? '1' : '0')
                    } catch (e) {}
                }
            };
            if (mini) setMini(true, false);
            let st = null,
                swallow = false;
            side.addEventListener('pointerdown', e => {
                if (!mq.matches || (e.pointerType === 'mouse' && e.button !== 0)) return;
                const w0 = mini ? MIN : MAX;
                st = {
                    id: e.pointerId,
                    x: e.clientX,
                    y: e.clientY,
                    drag: false,
                    w0,
                    w: w0,
                    last: e.clientX,
                    v: 0
                }
            });
            addEventListener('pointermove', e => {
                if (!st || e.pointerId !== st.id) return;
                const s = rtl() ? -1 : 1,
                    dx = (e.clientX - st.x) * s,
                    dy = e.clientY - st.y;
                if (!st.drag) {
                    if (Math.abs(dx) < 8 || Math.abs(dx) < Math.abs(dy) * 1.2) {
                        if (Math.abs(dy) > 16 && Math.abs(dy) > Math.abs(dx)) st = null;
                        return
                    }
                    st.drag = true;
                    try {
                        side.setPointerCapture(e.pointerId)
                    } catch (_) {}
                    b.classList.add('side-dragging')
                }
                st.v = (e.clientX - st.last) * s;
                st.last = e.clientX;
                st.w = Math.max(MIN, Math.min(MAX, st.w0 + dx));
                b.style.setProperty('--sw', st.w + 'px');
                b.classList.toggle('side-collapsed', st.w < 150)
            });
            const end = e => {
                if (!st || e.pointerId !== st.id) return;
                const d = st;
                st = null;
                if (!d.drag) return;
                swallow = true;
                setTimeout(() => {
                    swallow = false
                }, 80);
                const expand = d.v > 6 ? true : d.v < -6 ? false : d.w > (MIN + MAX) / 2;
                setMini(!expand, true);
                b.style.removeProperty('--sw');
                b.classList.remove('side-dragging')
            };
            addEventListener('pointerup', end);
            addEventListener('pointercancel', end);
            addEventListener('click', e => {
                if (swallow) {
                    e.stopPropagation();
                    e.preventDefault()
                }
            }, true);
            if (fsBtn) {
                const de = document.documentElement;
                if (!(de.requestFullscreen || de.webkitRequestFullscreen)) fsBtn.style.display = 'none';
                fsBtn.addEventListener('click', () => {
                    try {
                        if (fsEl())(document.exitFullscreen || document.webkitExitFullscreen).call(document);
                        else(de.requestFullscreen || de.webkitRequestFullscreen).call(de)
                    } catch (_) {}
                });
                document.addEventListener('fullscreenchange', labels);
                document.addEventListener('webkitfullscreenchange', labels)
            }
        })();

;
(() => {
            const st = document.getElementById('fxStage'),
                btn = document.getElementById('fxBgPickerBtn'),
                cv = document.getElementById('fxBg');
            if (!st || !btn) return;
            const IMG = {
                    dawn: "assets/img/scene-dawn.webp",
                    space: "assets/img/scene-starfield.webp",
                    aurora: "assets/img/scene-aurora.webp",
                    sunset: "assets/img/scene-sunset.webp"
                },
                KEY = 'nexa.focus.background.v3',
                IDX = 'fxbg:index',
                MAX = 8,
                ar = () => document.documentElement.lang === 'ar',
                T = (e, a) => ar() ? a : e;
            const OPT = {
                cine: ['Deep space', 'فضاء عميق', 'Animated · drifting nebulae', 'متحرك · سدم تتحرك ببطء'],
                dawn: ['Dawn', 'الفجر', 'Still · 4K sky', 'ثابتة · سماء 4K'],
                space: ['Starfield', 'حقل النجوم', 'Still · deep sky', 'ثابتة · سماء عميقة'],
                aurora: ['Aurora', 'الشفق القطبي', 'Still · northern lights', 'ثابتة · الأضواء الشمالية'],
                sunset: ['Sunset', 'الغروب', 'Still · warm horizon', 'ثابتة · أفق دافئ']
            };
            let customs = [],
                mode = 'cine',
                items = [];
            const bk = id => id === 'legacy' ? 'fxbg' : 'fxbg:' + id,
                isC = m => typeof m === 'string' && m.indexOf('c:') === 0,
                urlOf = m => {
                    if (isC(m)) {
                        const c = customs.find(x => x.id === m.slice(2));
                        return c && c.url
                    }
                    return IMG[m]
                };
            const CK = '<svg class="ck" viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
                TRASH = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12.2a1.8 1.8 0 0 0 1.8 1.6h6.4a1.8 1.8 0 0 0 1.8-1.6L18 7M9 7V4.8A.8.8 0 0 1 9.8 4h4.4a.8.8 0 0 1 .8.8V7"/></svg>';
            const menu = document.createElement('div');
            menu.className = 'fx-menu';
            menu.hidden = true;
            menu.setAttribute('role', 'menu');
            st.appendChild(menu);
            const label = () => {
                btn.setAttribute('aria-label', T('Background', 'الخلفية'));
                btn.title = T('Background', 'الخلفية')
            };
            const radio = (k, title, sub, u, cls) => '<button type="button" role="menuitemradio" aria-checked="' + (k === mode) + '" data-w="' + k + '"><i class="fx-th' + (cls || '') + '"' + (u ? ' style=\'background-image:url("' + u + '")\'' : '') + '></i><span><b>' + title + '</b><small>' + sub + '</small></span>' + CK + '</button>';

            function build() {
                let h = '<div class="fx-menu-h">' + T('Background', 'الخلفية') + '<button type="button" class="fx-menu-x" data-a="close" aria-label="' + T('Close', 'إغلاق') + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></button></div>';
                ['cine', 'dawn', 'space', 'aurora', 'sunset'].forEach(k => {
                    const o = OPT[k];
                    h += radio(k, ar() ? o[1] : o[0], ar() ? o[3] : o[2], IMG[k], k === 'cine' ? ' cine' : '')
                });
                if (customs.length) {
                    h += '<div class="fx-menu-h fx-menu-h2">' + T('My images', 'صوري') + '</div>';
                    customs.forEach((c, i) => {
                        const dl = T('Delete image', 'حذف الصورة');
                        h += '<div class="fx-row">' + radio('c:' + c.id, T('My image ', 'صورتي ') + (i + 1), T('Imported', 'مستوردة'), c.url) + '<button type="button" class="fx-del" data-x="' + c.id + '" aria-label="' + dl + '" title="' + dl + '">' + TRASH + '</button></div>'
                    })
                }
                const full = customs.length >= MAX;
                h += '<hr><button type="button" role="menuitem" data-a="imp"' + (full ? ' aria-disabled="true"' : '') + '><i class="fx-th">＋</i><span><b>' + T('Import image…', 'استيراد صورة…') + '</b><small>' + (full ? T('Limit reached', 'وصلت للحد الأقصى') : T('Saved on this device', 'تتحفظ على الجهاز')) + '</small></span></button><input class="fx-bg-file" type="file" accept="image/*" multiple>';
                menu.innerHTML = h;
                items = [...menu.querySelectorAll('button:not(.fx-menu-x)')]
            }

            function place() {
                const s = st.getBoundingClientRect(),
                    b = btn.getBoundingClientRect(),
                    w = Math.min(310, s.width - 24);
                menu.style.width = w + 'px';
                menu.style.top = (b.bottom - s.top + 10) + 'px';
                menu.style.left = Math.max(12, Math.min(b.right - s.left - w, s.width - w - 12)) + 'px'
            }

            function open() {
                dispatchEvent(new CustomEvent('nexa:fxmenu', {
                    detail: 'bg'
                }));
                build();
                place();
                menu.hidden = false;
                btn.setAttribute('aria-expanded', 'true');
                (menu.querySelector('[aria-checked="true"]') || items[0]).focus()
            }

            function close(f) {
                menu.hidden = true;
                btn.setAttribute('aria-expanded', 'false');
                if (f) btn.focus()
            }

            function profile(u) {
                const im = new Image();
                im.onload = () => {
                    try {
                        const w = 48,
                            h = 27,
                            c = document.createElement('canvas');
                        c.width = w;
                        c.height = h;
                        const x = c.getContext('2d', {
                                willReadFrequently: true
                            }),
                            iw = im.naturalWidth,
                            ih = im.naturalHeight,
                            ia = 16 / 9;
                        let sw = iw,
                            sh = ih,
                            sx = 0,
                            sy = 0;
                        if (iw / ih > ia) {
                            sw = ih * ia;
                            sx = (iw - sw) / 2
                        } else {
                            sh = iw / ia;
                            sy = (ih - sh) * .48
                        }
                        x.drawImage(im, sx, sy, sw, sh, 0, 0, w, h);
                        const d = x.getImageData(0, 0, w, h).data,
                            px = [];
                        let L = 0,
                            R = 0,
                            G = 0,
                            B = 0;
                        for (let i = 0; i < d.length; i += 4) {
                            const l = (.2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]) / 255;
                            px.push({
                                i: i / 4,
                                l,
                                r: d[i],
                                g: d[i + 1],
                                b: d[i + 2]
                            });
                            L += l;
                            R += d[i];
                            G += d[i + 1];
                            B += d[i + 2]
                        }
                        const n = px.length,
                            lum = L / n,
                            top = px.slice().sort((a, b) => b.l - a.l).slice(0, Math.ceil(n * .08));
                        let ar = 0,
                            ag = 0,
                            ab = 0,
                            gu = 0,
                            gv = 0,
                            gw = 0;
                        top.forEach(p => {
                            ar += p.r;
                            ag += p.g;
                            ab += p.b;
                            const wgt = p.l ** 3;
                            gu += (p.i % w + .5) / w * wgt;
                            gv += (Math.floor(p.i / w) + .5) / h * wgt;
                            gw += wgt
                        });
                        const t = top.length || 1,
                            s = Math.max(0, Math.min(1, (top[0].l - lum) * 1.6));
                        cv.__prof = {
                            lum,
                            avg: [R, G, B].map(v => Math.round(v / n)),
                            accent: [ar, ag, ab].map(v => Math.min(255, Math.round(v / t * 1.1 + 12))),
                            glow: s > .12 && gw ? {
                                u: gu / gw,
                                v: gv / gw,
                                s
                            } : null
                        };
                        const ac = cv.__prof.accent;
                        st.style.setProperty('--fx-digit', 'rgb(' + ac.map(v => Math.round(v * .22 + 255 * .78)).join(',') + ')');
                        st.style.setProperty('--fx-glow', 'rgba(' + ac.join(',') + ',.55)')
                    } catch (e) {}
                };
                im.src = u
            }

            function apply(m, nosave) {
                if (isC(m) && !urlOf(m)) m = 'cine';
                mode = m;
                const u = urlOf(m);
                st.style.removeProperty('--fx-digit');
                st.style.removeProperty('--fx-glow');
                st.dataset.bg = isC(m) ? 'custom' : m;
                cv.dataset.mode = m === 'cine' ? 'cine' : 'img';
                cv.dataset.scene = isC(m) ? 'custom' : m;
                cv.__prof = null;
                if (isC(m) && u) profile(u);
                if (u) st.style.setProperty('--fx-bg-image', 'url("' + new URL(u, document.baseURI).href + '")');
                if (!nosave) try {
                    localStorage.setItem(KEY, m)
                } catch (e) {}
                if (cv.__go) cv.__go();
                window.NXFocus && NXFocus._r && NXFocus._r()
            }
            window.NXFocusBg = {
                get: () => mode,
                isCustom: () => isC(mode),
                set: (m, save) => apply(m, !save),
                blob: async () => {
                    const u = isC(mode) && urlOf(mode);
                    if (!u) return null;
                    return (await fetch(u)).blob()
                },
                setUrl: u => {
                    mode = 'remote';
                    st.style.removeProperty('--fx-digit');
                    st.style.removeProperty('--fx-glow');
                    st.dataset.bg = 'custom';
                    cv.dataset.mode = 'img';
                    cv.dataset.scene = 'custom';
                    cv.__prof = null;
                    profile(u);
                    st.style.setProperty('--fx-bg-image', 'url("' + u + '")');
                    if (cv.__go) cv.__go()
                },
                restore: () => {
                    let m = 'cine';
                    try {
                        m = localStorage.getItem(KEY) || 'cine'
                    } catch (e) {}
                    apply(m, true)
                }
            };
            async function shrink(f) {
                let src, w, h;
                try {
                    src = await createImageBitmap(f);
                    w = src.width;
                    h = src.height
                } catch (e) {
                    src = await new Promise((ok, no) => {
                        const im = new Image();
                        im.onload = () => ok(im);
                        im.onerror = no;
                        im.src = URL.createObjectURL(f)
                    });
                    w = src.naturalWidth;
                    h = src.naturalHeight
                }
                const k = Math.min(1, 3840 / Math.max(w, h)),
                    c = document.createElement('canvas');
                c.width = Math.round(w * k);
                c.height = Math.round(h * k);
                c.getContext('2d').drawImage(src, 0, 0, c.width, c.height);
                const bl = await new Promise(r => c.toBlob(r, 'image/webp', .9));
                if (!bl) throw new Error('encode');
                return bl
            }
            async function removeImg(id) {
                const c = customs.find(x => x.id === id);
                if (!c) return;
                customs.splice(customs.indexOf(c), 1);
                if (mode === 'c:' + id) apply('cine');
                try {
                    URL.revokeObjectURL(c.url)
                } catch (e) {}
                try {
                    await NXSTORE.raw.del(bk(id));
                    await NXSTORE.raw.put(IDX, customs.map(x => x.id))
                } catch (e) {}
                build();
                place();
                (menu.querySelector('.fx-del') || menu.querySelector('[aria-checked="true"]') || items[0]).focus()
            }
            btn.onclick = () => menu.hidden ? open() : close();
            document.addEventListener('pointerdown', e => {
                if (!menu.hidden && !menu.contains(e.target) && !btn.contains(e.target)) close()
            });
            menu.addEventListener('keydown', e => {
                const i = items.indexOf(document.activeElement);
                if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    items[(i + 1) % items.length].focus()
                } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    items[(i - 1 + items.length) % items.length].focus()
                } else if (e.key === 'Escape') {
                    e.preventDefault();
                    e.stopPropagation();
                    close(1)
                } else if (e.key === 'Tab') close()
            });
            menu.addEventListener('click', e => {
                const x = e.target.closest('.fx-del');
                if (x) {
                    removeImg(x.dataset.x);
                    return
                }
                const b = e.target.closest('button');
                if (!b) return;
                if (b.dataset.a === 'close') {
                    close(1);
                    return
                }
                if (b.dataset.w) {
                    apply(b.dataset.w);
                    close(1)
                } else if (b.dataset.a === 'imp' && b.getAttribute('aria-disabled') !== 'true') menu.querySelector('.fx-bg-file').click()
            });
            menu.addEventListener('change', async e => {
                if (!e.target.matches('.fx-bg-file')) return;
                const files = [...e.target.files].slice(0, MAX - customs.length);
                let last = null;
                for (const f of files) {
                    try {
                        const bl = await shrink(f),
                            id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
                        await NXSTORE.raw.put(bk(id), bl);
                        customs.push({
                            id,
                            url: URL.createObjectURL(bl)
                        });
                        await NXSTORE.raw.put(IDX, customs.map(x => x.id));
                        last = id
                    } catch (x) {}
                }
                if (last) apply('c:' + last);
                build();
                place();
                (menu.querySelector('[aria-checked="true"]') || items[0]).focus()
            });
            addEventListener('resize', () => {
                if (!menu.hidden) place()
            });
            addEventListener('nexa:fxmenu', e => {
                if (e.detail !== 'bg' && !menu.hidden) close()
            });
            addEventListener('nexa:lang', () => {
                label();
                if (!menu.hidden) {
                    build();
                    place()
                }
            });
            let want = 'cine';
            try {
                want = localStorage.getItem(KEY) || 'cine'
            } catch (e) {}
            if (want === 'custom') want = 'c:legacy';
            label();
            apply(isC(want) ? 'cine' : want);
            (async () => {
                try {
                    let ids = await NXSTORE.raw.get(IDX);
                    if (!Array.isArray(ids)) {
                        ids = [];
                        if (await NXSTORE.raw.get('fxbg')) {
                            ids = ['legacy'];
                            await NXSTORE.raw.put(IDX, ids)
                        }
                    }
                    for (const id of ids) {
                        const bl = await NXSTORE.raw.get(bk(id));
                        if (bl) customs.push({
                            id,
                            url: URL.createObjectURL(bl)
                        })
                    }
                    if (isC(want)) apply(want)
                } catch (e) {}
            })();
        })();

;
        (() => {
            const MP4 = 'data:video/mp4;base64,AAAAIGZ0eXBpc29tAAACAGlzb21pc28yYXZjMW1wNDEAAAM2bW9vdgAAAGxtdmhkAAAAAAAAAAAAAAAAAAAD6AAAB9AAAQAAAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAmB0cmFrAAAAXHRraGQAAAADAAAAAAAAAAAAAAABAAAAAAAAB9AAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAABAAAAAAEAAAABAAAAAAAAkZWR0cwAAABxlbHN0AAAAAAAAAAEAAAfQAAAAAAABAAAAAAHYbWRpYQAAACBtZGhkAAAAAAAAAAAAAAAAAABAAAAAgABVxAAAAAAALWhkbHIAAAAAAAAAAHZpZGUAAAAAAAAAAAAAAABWaWRlb0hhbmRsZXIAAAABg21pbmYAAAAUdm1oZAAAAAEAAAAAAAAAAAAAACRkaW5mAAAAHGRyZWYAAAAAAAAAAQAAAAx1cmwgAAAAAQAAAUNzdGJsAAAAu3N0c2QAAAAAAAAAAQAAAKthdmMxAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAEAAQABIAAAASAAAAAAAAAABFUxhdmM2MC4zMS4xMDIgbGlieDI2NAAAAAAAAAAAAAAAGP//AAAAMWF2Y0MBQsAK/+EAGGdCwAqmERCbARAAAAMAEAAAAwBA8SJhGAEABmjIQgOSyAAAABBwYXNwAAAAAQAAAAEAAAAUYnRydAAAAAAAAAq0AAAKtAAAABhzdHRzAAAAAAAAAAEAAAAEAAAgAAAAABRzdHNzAAAAAAAAAAEAAAABAAAAHHN0c2MAAAAAAAAAAQAAAAEAAAAEAAAAAQAAACRzdHN6AAAAAAAAAAAAAAAEAAACjQAAAAoAAAALAAAACwAAABRzdGNvAAAAAAAAAAEAAANmAAAAYnVkdGEAAABabWV0YQAAAAAAAAAhaGRscgAAAAAAAAAAbWRpcmFwcGwAAAAAAAAAAAAAAAAtaWxzdAAAACWpdG9vAAAAHWRhdGEAAAABAAAAAExhdmY2MC4xNi4xMDAAAAAIZnJlZQAAArVtZGF0AAACbwYF//9r3EXpvebZSLeWLNgg2SPu73gyNjQgLSBjb3JlIDE2NCByMzEwOCAzMWUxOWY5IC0gSC4yNjQvTVBFRy00IEFWQyBjb2RlYyAtIENvcHlsZWZ0IDIwMDMtMjAyMyAtIGh0dHA6Ly93d3cudmlkZW9sYW4ub3JnL3gyNjQuaHRtbCAtIG9wdGlvbnM6IGNhYmFjPTAgcmVmPTE2IGRlYmxvY2s9MTowOjAgYW5hbHlzZT0weDE6MHgxMzEgbWU9dW1oIHN1Ym1lPTEwIHBzeT0xIHBzeV9yZD0xLjAwOjAuMDAgbWl4ZWRfcmVmPTEgbWVfcmFuZ2U9MjQgY2hyb21hX21lPTEgdHJlbGxpcz0yIDh4OGRjdD0wIGNxbT0wIGRlYWR6b25lPTIxLDExIGZhc3RfcHNraXA9MSBjaHJvbWFfcXBfb2Zmc2V0PS0yIHRocmVhZHM9MSBsb29rYWhlYWRfdGhyZWFkcz0xIHNsaWNlZF90aHJlYWRzPTAgbnI9MCBkZWNpbWF0ZT0xIGludGVybGFjZWQ9MCBibHVyYXlfY29tcGF0PTAgY29uc3RyYWluZWRfaW50cmE9MCBiZnJhbWVzPTAgd2VpZ2h0cD0wIGtleWludD00IGtleWludF9taW49MSBzY2VuZWN1dD00MCBpbnRyYV9yZWZyZXNoPTAgcmNfbG9va2FoZWFkPTQgcmM9Y3JmIG1idHJlZT0xIGNyZj00MC4wIHFjb21wPTAuNjAgcXBtaW49MCBxcG1heD02OSBxcHN0ZXA9NCBpcF9yYXRpbz0xLjQwIGFxPTE6MS4wMACAAAAAFmWIggKeTFAAEge+++uuuuuuuuuuuvAAAAAGQZocBTwjAAAAB0GaKgFPCMAAAAAHQZo7AS8IwA==',
                WEBM = 'data:video/webm;base64,GkXfo59ChoEBQveBAULygQRC84EIQoKEd2VibUKHgQJChYECGFOAZwEAAAAAAAIxEU2bdLpNu4tTq4QVSalmU6yBoU27i1OrhBZUrmtTrIHYTbuMU6uEElTDZ1OsggEeTbuMU6uEHFO7a1OsggIb7AEAAAAAAABZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVSalmsirXsYMPQkBNgI1MYXZmNjAuMTYuMTAwV0GNTGF2ZjYwLjE2LjEwMESJiECfQAAAAAAAFlSua8GuAQAAAAAAADjXgQFzxYhIqMh2MtBGnJyBACK1nIN1bmSIgQCGhVZfVlA4g4EBI+ODhB3NZQDgibCBQLqBQJqBAhJUw2f8c3OgY8CAZ8iaRaOHRU5DT0RFUkSHjUxhdmY2MC4xNi4xMDBzc9ZjwItjxYhIqMh2MtBGnGfIoUWjh0VOQ09ERVJEh5RMYXZjNjAuMzEuMTAyIGxpYnZweGfIoUWjiERVUkFUSU9ORIeTMDA6MDA6MDIuMDAwMDAwMDAwAB9DtnX354EAo6qBAACA8AIAnQEqQABAAABHCIWFiIWEiAICAAZwPEJgCrIg9zAA/v+rUICjloEB9ADRAQABEBAAGAAYWC/0AAiOgACjloED6ADRAQABEBAAGAAYWC/0AAiOgACjloEF3ADRAQABEBAAGAAYWC/0AAiOgAAcU7trkbuPs4EAt4r3gQHxggGf8IED';
            let want = false,
                lock = null,
                asking = false,
                failed = !('wakeLock' in navigator),
                vid = null,
                stopT = 0;

            function video() {
                if (vid) return vid;
                vid = document.createElement('video');
                vid.setAttribute('playsinline', '');
                vid.setAttribute('webkit-playsinline', '');
                vid.setAttribute('muted', '');
                vid.setAttribute('aria-hidden', 'true');
                vid.setAttribute('tabindex', '-1');
                vid.muted = true;
                vid.loop = true;
                vid.defaultMuted = true;
                vid.disableRemotePlayback = true;
                vid.style.cssText = 'position:fixed;left:0;bottom:0;width:2px;height:2px;opacity:.02;pointer-events:none;z-index:-1';
                for (const [u, ty] of [
                        [MP4, 'video/mp4'],
                        [WEBM, 'video/webm']
                    ]) {
                    const s = document.createElement('source');
                    s.src = u;
                    s.type = ty;
                    vid.appendChild(s)
                }
                document.body.appendChild(vid);
                return vid
            }

            function vidOn() {
                clearTimeout(stopT);
                const v = video();
                if (v.paused) {
                    const p = v.play();
                    if (p && p.catch) p.catch(() => {})
                }
            }

            function vidOff() {
                clearTimeout(stopT);
                stopT = setTimeout(() => {
                    if (vid && !want) vid.pause()
                }, 2500)
            }

            function lockOn() {
                if (failed || lock || asking || document.hidden) return;
                asking = true;
                navigator.wakeLock.request('screen').then(l => {
                    asking = false;
                    if (!want) {
                        l.release().catch(() => {});
                        return
                    }
                    lock = l;
                    l.addEventListener('release', () => {
                        if (lock === l) lock = null
                    })
                }).catch(() => {
                    asking = false;
                    failed = true;
                    if (want) vidOn()
                })
            }

            function lockOff() {
                if (!lock) return;
                const l = lock;
                lock = null;
                l.release().catch(() => {})
            }

            function sync() {
                if (want) {
                    lockOn();
                    if (failed) vidOn()
                } else {
                    lockOff();
                    vidOff()
                }
            }
            window.__nxAwake = on => {
                want = !!on;
                sync()
            };
            document.addEventListener('visibilitychange', () => {
                if (want && !document.hidden) {
                    lock = null;
                    sync();
                    if (vid && vid.paused && failed) vidOn()
                }
            });
            setInterval(() => {
                if (!want || document.hidden) return;
                if (!failed && !lock) lockOn();
                if (failed && vid && vid.paused) vidOn()
            }, 4000);
            addEventListener('pagehide', () => {
                want = false;
                lockOff()
            })
        })();


;
(() => {
    const strip = document.getElementById('ttStrip');
    const grid = document.getElementById('ttGrid');
    if (!strip || !grid || document.getElementById('ttDayBtn')) return;
    const wrap = document.createElement('div');
    wrap.className = 'tt-dd';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'tt-dd-btn';
    btn.id = 'ttDayBtn';
    btn.setAttribute('aria-haspopup', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = '<span class="tt-dd-t"><b></b><small></small></span><svg class="i"><use href="#i-cr"/></svg>';
    strip.parentNode.insertBefore(wrap, strip);
    wrap.appendChild(btn);
    wrap.appendChild(strip);
    const label = () => {
        const h = grid.querySelector('.tt-day.sel .tt-h') || grid.querySelector('.tt-day.today .tt-h') || grid.querySelector('.tt-day .tt-h');
        if (!h) return;
        const b = h.querySelector('b'),
            s = h.querySelector('small');
        btn.querySelector('b').textContent = b ? b.textContent : '';
        btn.querySelector('small').textContent = s ? s.textContent : '';
    };
    const setOpen = o => {
        wrap.classList.toggle('open', o);
        btn.setAttribute('aria-expanded', String(o))
    };
    btn.addEventListener('click', e => {
        e.stopPropagation();
        setOpen(!wrap.classList.contains('open'))
    });
    strip.addEventListener('click', e => {
        if (e.target.closest('[data-sel]')) setOpen(false)
    });
    document.addEventListener('click', e => {
        if (!wrap.contains(e.target)) setOpen(false)
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') setOpen(false)
    });
    new MutationObserver(label).observe(grid, {
        childList: true
    });
    label();
})();

;
(() => {
    const nav = document.getElementById('nav');
    if (!nav) return;
    const center = () => {
        const a = nav.querySelector('a.on, a.active, a[aria-current="page"]');
        if (!a) return;
        const n = nav.getBoundingClientRect(),
            r = a.getBoundingClientRect();
        const h = nav.scrollWidth > nav.clientWidth + 1,
            v = nav.scrollHeight > nav.clientHeight + 1;
        const dx = (r.left - n.left) - (n.width - r.width) / 2;
        const dy = (r.top - n.top) - (n.height - r.height) / 2;
        nav.scrollTo({
            left: nav.scrollLeft + (h ? dx : 0),
            top: nav.scrollTop + (v ? dy : 0),
            behavior: 'smooth'
        });
    };
    new MutationObserver(center).observe(nav, {
        subtree: true,
        attributes: true,
        attributeFilter: ['class', 'aria-current']
    });
    addEventListener('resize', center);
    addEventListener('orientationchange', () => setTimeout(center, 250));
    setTimeout(center, 300);
})();
