// Translations. English is the text written in index.html; every element with data-i18n="key" is swapped from here.
// New text on the page: give it a data-i18n key and add that key to "uk" and "pl" (a missing key stays English).
const TRANSLATIONS = {
  uk: {
    "nav.motion": "Моушн-дизайн",
    "motion.eyebrow": "02 / Моушн-дизайн", "motion.title": "Реклама для мобільних ігор",
    "motion.note": "Рекламні ролики в After Effects і коротка примітка, як кожен зроблено.",
    "md.next": "ДИВИТИСЯ НАСТУПНЕ ВІДЕО", "md.how": "Як я це зробив",
    "md1.title": "Леді Баг: Color by Number", "md1.short": "Леді Баг: Color by Number",
    "md2.title": "Custom Club Online: карта Winter Way", "md2.short": "Custom Club Online: карта Winter Way",
    "md3.title": "LOL Surprise: Beauty Salon", "md3.short": "LOL Surprise: Beauty Salon",
    "md4.title": "Big 6: Hockey Manager", "md4.short": "Big 6: Hockey Manager",
    "md5.title": "Real Car Crash", "md5.short": "Real Car Crash",
    "md6.title": "CAS: інструкція у відео", "md6.short": "CAS: інструкція у відео",
    "md1.text": "Одна з моїх перших робіт. Після цього ролика мені запропонували посаду моушн-дизайнера.",
    "nav.about": "Про мене", "nav.skills": "Навички", "nav.results": "Результати", "nav.experience": "Досвід", "nav.contact": "Контакти",
    "hero.tag": "// ПРОФІЛЬ ЗАВАНТАЖЕНО · 10 РОКІВ У МОБІЛЬНИХ ІГРАХ",
    "hero.role": "Unity-розробник · VFX і анімація",
    "hero.sub": "Unity-розробник і VFX-артист. 50+ проєктів, серед них ігри за ліцензіями: Hello Kitty, Леді Баг, «Маша і Ведмідь», «Три Коти».",
    "hero.skills": "Мої навички", "hero.contact": "Зв’язатися",
    "hud.left": "БАЗА: УСТКА, ПОЛЬЩА<br>СТУДІЯ: PSV GAME STUDIO<br>РУШІЙ: UNITY",
    "hud.right": "VFX: ONLINE<br>АНІМАЦІЯ: ONLINE<br>СТАТУС: ВІДКРИТИЙ ДО ПРОПОЗИЦІЙ",
    "about.eyebrow": "01 / Про мене",
    "about.title": "Геймплей, який виглядає живим",
    "about.p1": "Десять років роблю мобільні ігри: пишу механіки в Unity і C#, а потім додаю ефекти, анімацію та «соковитість», від яких у гру приємно грати.",
    "about.p2": "Починав із Flash, з 2016 року працюю в Unity і віддалено в PSV Game Studio. За ці роки був програмістом, аніматором, VFX-артистом і моушн-дизайнером ігрових роликів.",
    "about.label": "REC · ПРОФІЛЬ 01",
    "f.k1": "Локація", "f.v1": "Устка, Польща (віддалено)",
    "f.k2": "Студія", "f.v2": "PSV Game Studio · 2016 — дотепер",
    "f.k3": "Фокус", "f.v3": "Unity, C#, VFX, анімація в Spine",
    "f.k4": "Освіта", "f.v4": "Комп’ютерна інженерія, Херсонський національний технічний університет",
    "f.k5": "Мови", "f.v5": "Українська (рідна) · російська (вільно) · польська (≈B1) · англійська (A2)",
    "skills.eyebrow": "03 / Навички", "skills.title": "Що я роблю",
    "s1.title": "Unity і код",
    "s1.a": "<b>Unity</b>, 10 років: геймплей, UI, збирання персонажів і сцен, готові префаби",
    "s1.b": "<b>C#</b>: механіки, керування персонажем, ігровий AI, кастомізація, магазин, кат-сцени (DOTween, Timeline)",
    "s1.c": "<b>Git</b> щодня: SourceTree, Fork, GitHub",
    "s2.title": "VFX",
    "s2.a": "<b>Particle System</b>, 10 років: вибухи, вогонь, магія, UI-ефекти, оптимізація під мобільні",
    "s2.b": "<b>Shader Graph</b>: ефекти матеріалів (URP, Built-in) з керуванням із коду",
    "s2.c": "<b>VFX Graph</b>: вивчаю",
    "s3.title": "Анімація",
    "s3.a": "<b>Spine</b>, 5 років: персонаж з PSD, риг, меші, фізика, інтеграція в Unity",
    "s3.b": "<b>Unity Animator</b>: стейт-машини, Blend Trees, Animation Events",
    "s3.c": "<b>After Effects</b>, 3 роки: рекламні ролики ігор, розкадровки для VFX",
    "s4.title": "Графіка і 3D",
    "s4.a": "<b>Photoshop</b>: дизайн UI, текстури для VFX, підготовка PSD для Spine",
    "s4.b": "<b>Blender</b>: моделювання, доопрацювання ригу, перенесення анімацій, експорт FBX",
    "s4.c": "<b>3ds Max</b>: моделювання, UV-розгортка, рендер секвенцій",
    "s4.d": "<b>Figma</b>: робота з макетами",
    "s5.title": "Звук",
    "s5.a": "<b>FL Studio</b>: SFX, музика, нарізка озвучки для ігор і роликів",
    "s6.title": "Роль у студії",
    "s6.a": "Основний VFX-спеціаліст студії: паки ефектів для різних команд",
    "s6.b": "Працюю самостійно і в команді, віддалено",
    "res.eyebrow": "04 / Результати", "res.title": "У цифрах",
    "res.s1": "років у мобільних іграх",
    "res.s2": "проєктів",
    "res.s3": "завантажень першої моєї гри на Unity, зробленої за 3 місяці з нуля",
    "res.s4": "дохід гри після ролика, який я спродюсував",
    "exp.eyebrow": "05 / Досвід", "exp.title": "Журнал місії",
    "e1.date": "2024 — ДОТЕПЕР", "e1.title": "Unity-розробник, VFX", "e1.text": "Знову Unity. Геймплей, UI та ефекти, а також паки ефектів, якими користуються інші команди студії.",
    "e2.date": "2021 — 2024", "e2.title": "Моушн-дизайнер рекламних роликів", "e2.text": "Рекламні ролики мобільних ігор в After Effects. Один із роликів підняв дохід гри у 2–3 рази.",
    "e3.date": "2016 — 2021", "e3.title": "Unity-програміст, аніматор, VFX", "e3.text": "«Три Коти: Скарби піратів», уся гра самостійно: 100+ рівнів, система кастомізації, магазин.",
    "e4.date": "2008 — 2016", "e4.title": "Фріланс", "e4.text": "Flash-анімація, банери, власні ігри.",
    "e5.date": "2006 — 2008", "e5.title": "Flash-розробник", "e5.text": "Початок шляху в розробці ігор.",
    "cta.eyebrow": "06 / Передача", "cta.title": "Зробімо щось разом",
    "cta.text": "Відкритий до ролей Unity і VFX у Польщі та віддалено.",
    "footer.end": "// КІНЕЦЬ ПЕРЕДАЧІ"
  },
  pl: {
    "nav.motion": "Motion design",
    "motion.eyebrow": "02 / Motion design", "motion.title": "Reklamy gier mobilnych",
    "motion.note": "Reklamy w After Effects i krótka notatka, jak powstał każdy z nich.",
    "md.next": "ODTWÓRZ NASTĘPNE WIDEO", "md.how": "Jak to zrobiłem",
    "md1.title": "Miraculous Biedronka: Color by Number", "md1.short": "Biedronka: Color by Number",
    "md2.title": "Custom Club Online: mapa Winter Way", "md2.short": "Custom Club Online: mapa Winter Way",
    "md3.title": "LOL Surprise: Beauty Salon", "md3.short": "LOL Surprise: Beauty Salon",
    "md4.title": "Big 6: Hockey Manager", "md4.short": "Big 6: Hockey Manager",
    "md5.title": "Real Car Crash", "md5.short": "Real Car Crash",
    "md6.title": "CAS: wideo-instrukcja", "md6.short": "CAS: wideo-instrukcja",
    "md1.text": "Jedna z moich pierwszych prac. Po tym filmie zaproponowano mi stanowisko motion designera.",
    "nav.about": "O mnie", "nav.skills": "Umiejętności", "nav.results": "Wyniki", "nav.experience": "Doświadczenie", "nav.contact": "Kontakt",
    "hero.tag": "// PROFIL WCZYTANY · 10 LAT W GRACH MOBILNYCH",
    "hero.role": "Unity Developer · VFX i animacja",
    "hero.sub": "Programista Unity i artysta VFX. Ponad 50 projektów, w tym gry na licencjach: Hello Kitty, Miraculous Biedronka i Czarny Kot, Masza i Niedźwiedź, Trzy Koty.",
    "hero.skills": "Moje umiejętności", "hero.contact": "Napisz do mnie",
    "hud.left": "BAZA: USTKA, PL<br>STUDIO: PSV GAME STUDIO<br>SILNIK: UNITY",
    "hud.right": "VFX: ONLINE<br>ANIMACJA: ONLINE<br>STATUS: OTWARTY NA OFERTY",
    "about.eyebrow": "01 / O mnie",
    "about.title": "Rozgrywka, która wygląda na żywą",
    "about.p1": "Od dziesięciu lat tworzę gry mobilne: piszę mechaniki w Unity i C#, a potem dodaję efekty, animację i szlif, dzięki którym w grę dobrze się gra.",
    "about.p2": "Zaczynałem od Flasha, od 2016 roku pracuję w Unity, zdalnie w PSV Game Studio. Przez te lata byłem programistą, animatorem, artystą VFX i motion designerem reklam gier.",
    "about.label": "REC · PROFIL 01",
    "f.k1": "Lokalizacja", "f.v1": "Ustka, Polska (zdalnie)",
    "f.k2": "Studio", "f.v2": "PSV Game Studio · 2016 — obecnie",
    "f.k3": "Specjalizacja", "f.v3": "Unity, C#, VFX, animacja w Spine",
    "f.k4": "Wykształcenie", "f.v4": "Inżynieria komputerowa, Chersoński Narodowy Uniwersytet Techniczny",
    "f.k5": "Języki", "f.v5": "ukraiński (ojczysty) · rosyjski (biegle) · polski (≈B1) · angielski (A2)",
    "skills.eyebrow": "03 / Umiejętności", "skills.title": "Co robię",
    "s1.title": "Unity i kod",
    "s1.a": "<b>Unity</b>, 10 lat: rozgrywka, UI, składanie postaci i scen, gotowe prefaby",
    "s1.b": "<b>C#</b>: mechaniki, sterowanie postacią, AI w grze, personalizacja, sklep, scenki (DOTween, Timeline)",
    "s1.c": "<b>Git</b> codziennie: SourceTree, Fork, GitHub",
    "s2.title": "VFX",
    "s2.a": "<b>Particle System</b>, 10 lat: wybuchy, ogień, magia, efekty UI, optymalizacja pod mobile",
    "s2.b": "<b>Shader Graph</b>: efekty materiałów (URP, Built-in) sterowane z kodu",
    "s2.c": "<b>VFX Graph</b>: w trakcie nauki",
    "s3.title": "Animacja",
    "s3.a": "<b>Spine</b>, 5 lat: postać z PSD, rig, mesze, fizyka, integracja z Unity",
    "s3.b": "<b>Unity Animator</b>: maszyny stanów, Blend Trees, Animation Events",
    "s3.c": "<b>After Effects</b>, 3 lata: reklamy gier, storyboardy do VFX",
    "s4.title": "Grafika i 3D",
    "s4.a": "<b>Photoshop</b>: projekty UI, tekstury do VFX, przygotowanie PSD do Spine",
    "s4.b": "<b>Blender</b>: modelowanie, poprawki riga, przenoszenie animacji, eksport FBX",
    "s4.c": "<b>3ds Max</b>: modelowanie, rozwijanie UV, renderowanie sekwencji",
    "s4.d": "<b>Figma</b>: praca z makietami",
    "s5.title": "Dźwięk",
    "s5.a": "<b>FL Studio</b>: SFX, muzyka, montaż głosów do gier i reklam",
    "s6.title": "Rola w studiu",
    "s6.a": "Główny specjalista VFX w studiu: paczki efektów dla różnych zespołów",
    "s6.b": "Pracuję samodzielnie i w zespole, zdalnie",
    "res.eyebrow": "04 / Wyniki", "res.title": "W liczbach",
    "res.s1": "lat w grach mobilnych",
    "res.s2": "projektów",
    "res.s3": "pobrań mojej pierwszej gry w Unity, zrobionej w 3 miesiące od zera",
    "res.s4": "przychodu gry po reklamie, którą wyprodukowałem",
    "exp.eyebrow": "05 / Doświadczenie", "exp.title": "Dziennik misji",
    "e1.date": "2024 — OBECNIE", "e1.title": "Unity Developer, VFX", "e1.text": "Powrót do Unity. Rozgrywka, UI i efekty oraz paczki efektów używane przez inne zespoły w studiu.",
    "e2.date": "2021 — 2024", "e2.title": "Motion designer reklam gier", "e2.text": "Reklamy gier mobilnych w After Effects. Jedna z nich zwiększyła przychód gry 2–3 razy.",
    "e3.date": "2016 — 2021", "e3.title": "Programista Unity, animator, VFX", "e3.text": "Trzy Koty: Skarby piratów, cała gra samodzielnie: 100+ poziomów, system personalizacji, sklep.",
    "e4.date": "2008 — 2016", "e4.title": "Freelance", "e4.text": "Animacja we Flashu, banery, własne gry.",
    "e5.date": "2006 — 2008", "e5.title": "Programista Flash", "e5.text": "Początek drogi w tworzeniu gier.",
    "cta.eyebrow": "06 / Transmisja", "cta.title": "Zróbmy coś razem",
    "cta.text": "Otwarty na role Unity i VFX w Polsce oraz zdalnie.",
    "footer.end": "// KONIEC TRANSMISJI"
  }
};

(() => {
  const nodes = [...document.querySelectorAll('[data-i18n]')];
  const english = nodes.map(el => el.innerHTML);
  const base = document.title;
  const titles = {
    en: base,
    uk: 'Denys Kitsa — Unity-розробник · VFX і анімація',
    pl: 'Denys Kitsa — Unity Developer · VFX i animacja'
  };
  const buttons = document.querySelectorAll('#lang button');
  function apply(lang) {
    if (!titles[lang]) lang = 'en';
    const dict = TRANSLATIONS[lang] || {};
    nodes.forEach((el, i) => { el.innerHTML = dict[el.dataset.i18n] ?? english[i]; });
    document.documentElement.lang = lang;
    document.title = titles[lang];
    buttons.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));
    try { localStorage.setItem('portfolio-lang', lang); } catch {}
  }
  buttons.forEach(b => b.addEventListener('click', () => apply(b.dataset.lang)));
  let saved = null;
  try { saved = localStorage.getItem('portfolio-lang'); } catch {}
  apply(saved || 'en');
})();
