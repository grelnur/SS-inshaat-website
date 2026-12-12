import { h, render, Component } from './preact.module.js';
import htm from './htm.module.js';
const html = htm.bind(h);

const L10N = {
  az: {
    nAbout: 'Haqqımızda', nTeam: 'Komanda', nServ: 'Xidmətlər', nProj: 'Layihələr', nEst: 'Smeta', nCont: 'Əlaqə', cta: 'Bizimlə əlaqə',
    langLabel: 'Dil seçin', themeLabel: 'Açıq və ya qaranlıq rejim', progress: 'Tikinti irəliləyişi', scroll: 'Aşağı sürüşdürün',
    heroBtn1: 'Layihəni müzakirə et', heroBtn2: 'Layihələrimiz',
    stages: ['Layihə', 'Ərazi', 'Qazıntı', 'Təməl', 'Karkas', 'Divarlar', 'Dam', 'Fasad', 'Təhvil'],
    heads: [
      ['Arzunuz', 'çertyoja çevrilir.', 'İstəklərinizi dəqiq layihəyə çeviririk: hər metr, hər detal əvvəlcədən düşünülür.'],
      ['Doğru yer,', 'dəqiq ölçü.', 'Peşəkar geodeziya ölçmələri ilə bina tam yerinə oturur. Sürprizsiz, səhvsiz.'],
      ['Möhkəmlik', 'dərindən başlayır.', 'Təməl çuxuru layihə dərinliyinə qədər qazılır, çünki etibarlılıq görünməyən yerdə başlayır.'],
      ['Nəsillərə yetəcək', 'təməl.', 'Polad armatur, keyfiyyətli beton və hidroizolyasiya: binanız onilliklər boyu dayansın deyə.'],
      ['Hər mərtəbə', 'nəzarət altında.', 'Monolit karkas mərtəbə-mərtəbə ucalır, mühəndislərimiz hər addımı yerində yoxlayır.'],
      ['Divarlar ucalır,', 'eviniz görünür.', 'İstilik və səs izolyasiyası düşünülmüş keyfiyyətli hörgü: içəridə hər zaman rahatlıq.'],
      ['Başınızın üstündə', 'etibarlı dam.', 'Küləyə, yağışa və illərə davamlı dam sistemi: sizin rahatlığınız üçün.'],
      ['Gözəllik', 'detallardadır.', 'Zərif fasad, geniş pəncərələr və çiçəkli eyvanlar: hər baxışda qürur duyacağınız bina.'],
      ['Xoş gəldiniz,', 'evinizə.', 'Həyət abadlaşdırılır, son yoxlamadan sonra açarlar sizə təhvil verilir. Arzunuz artıq reallıqdır.']
    ],
    promises: [{ t: 'Müqavilə ilə qiymət', d: 'Razılaşdırılmış smeta yazılı şəkildə' }, { t: 'Yazılı zəmanət', d: 'Görülən işlərə [müddət] zəmanət' }, { t: 'Foto-hesabat', d: 'Obyektdən mütəmadi foto və video' }, { t: 'Təhlükəsiz sahə', d: 'Hər işçi qoruyucu vasitələrlə' }],
    aboutLbl: 'Haqqımızda', aboutH: ['Gələcəyi', 'birlikdə', 'inşa edirik.'],
    aboutP: 'SS İnşaat binaları etibarlı, uzunömürlü və gözəl tikən inşaat şirkətidir. Hər layihəyə sifarişçini dinləməklə başlayır, işin hər mərhələsini açıq və şəffaf aparırıq.',
    checks: [{ x: 'Sertifikatlı materiallar' }, { x: 'Dəqiq iş qrafiki' }, { x: 'Mühəndis nəzarəti' }, { x: 'Şəffaf smeta' }], aboutBtn: 'Bizimlə tanış olun →',
    photoAlt: 'SS İnşaat jiletli iki mühəndis tikinti meydançasını izləyir', photoT: 'Komandanın real fotosu', photoD: 'SS İnşaat gödəkçəli mühəndis və ustaların obyektdə çəkilmiş şəkli bura yerləşdiriləcək.',
    teamLbl: 'Komandamız', teamH: ['Sahədə hər gün', 'biz varıq.'],
    teamP: 'Mühəndislərimiz və ustalarımız işi kənardan izləmir: hər mərhələdə obyektdə olur, keyfiyyəti yerində yoxlayır və sizə hesabat verir.',
    stats: [{ v: '20', l: 'tamamlanmış layihə' }, { v: '15', l: 'il təcrübə' }, { v: '150+', l: 'mühəndis və usta' }, { v: '15 000 m²', l: 'tikilmiş sahə' }],
    certs: [{ x: '[Tikinti lisenziyası №]' }, { x: '[Sertifikat adı]' }, { x: '[Təhlükəsizlik sertifikatı]' }],
    servH: ['Tam dövrəli', 'tikinti.'], servP: 'Layihədən təhvilə qədər bütün işləri bir komanda, bir məsuliyyətlə görürük.',
    serv: [['Yaşayış binaları', 'Fərdi evlər, çoxmərtəbəli binalar və yaşayış kompleksləri.'], ['Kommersiya obyektləri', 'Ofislər, mağazalar, otellər və ictimai binalar.'], ['Layihələndirmə', 'Memarlıq və konstruktiv layihə, smeta hazırlanması.'], ['Təməl və karkas', 'Qazıntı, təməl, monolit və karkas işləri.'], ['Təmir və bərpa', 'Köhnə binaların yenilənməsi və əsaslı təmiri.'], ['Fasad və bəzək', 'Fasad örtüyü, daxili bəzək və açar təhvil işləri.']],
    procH: ['Necə', 'işləyirik.'], step: 'Addım',
    proc: [['Görüş', 'İstəklərinizi, büdcənizi və müddəti dinləyirik.'], ['Obyektə baxış', 'Mühəndisimiz sahəni yerində yoxlayır.'], ['Smeta və müqavilə', 'Qiymət və qrafik yazılı şəkildə razılaşdırılır.'], ['Tikinti', 'Hər mərhələ barədə sizə hesabat veririk.'], ['Təhvil', 'Birgə yoxlamadan sonra açarları təhvil veririk.']],
    projH: ['Seçilmiş', 'işlərimiz.'], projNote: 'Nümunə kartlar: öz layihə şəkilləriniz və adlarınızla əvəz edin.', projName: '[Layihə adı]', projMeta: '[Şəhər] · [İl]',
    f: { all: 'Hamısı', res: 'Yaşayış', com: 'Kommersiya', ren: 'Təmir' },
    estLbl: 'Smeta', estH: ['Layihənizi', 'planlaşdırın.'], estP: 'Bir neçə seçim edin, mütəxəssisimiz sizə ətraflı smeta hazırlasın.',
    estQ: 'Nə tikmək istəyirsiniz?', estArea: 'Sahə:', estFloors: 'Mərtəbə sayı', estYour: 'Sizin layihəniz', floorWord: 'mərtəbə', estInc: 'Smetaya daxildir:',
    estItems: [{ x: 'Obyektə baxış' }, { x: 'Material və iş xərclərinin ətraflı siyahısı' }, { x: 'Mərhələli iş qrafiki' }], estBtn: 'Bu məlumatla smeta istə →',
    types: { house: 'Fərdi ev', res: 'Yaşayış binası', com: 'Kommersiya', ren: 'Təmir' },
    typeNames: [{ x: 'Fərdi yaşayış evi' }, { x: 'Yaşayış binası' }, { x: 'Kommersiya obyekti' }, { x: 'Təmir və bərpa' }],
    planMsg: (ty, a, fl) => 'Smeta sorğusu: ' + ty + ', ' + a + ' m², ' + fl + ' mərtəbə.',
    faqH: ['Tez-tez verilən', 'suallar.'],
    faq: [['Tikinti nə qədər vaxt aparır?', 'Müddət layihənin həcmindən və mürəkkəbliyindən asılıdır. Dəqiq iş qrafikini obyektə baxışdan sonra hazırlayır və müqaviləyə daxil edirik.'], ['Qiymət sonradan dəyişə bilərmi?', 'Razılaşdırılmış smeta müqaviləyə yazılır. Əlavə işlər yalnız sizin yazılı razılığınızla aparılır.'], ['Hazır layihəm yoxdur, nə edim?', 'Problem deyil. Memarlıq və konstruktiv layihəni də biz hazırlaya bilərik.'], ['İşin gedişini necə izləyə bilərəm?', 'Sizə mütəmadi foto və video hesabat göndəririk, istədiyiniz vaxt obyektə baxış təşkil edirik.'], ['Zəmanət verirsinizmi?', 'Bəli, görülən işlərə yazılı zəmanət veririk. Müddəti müqavilədə göstərilir.']],
    contH: ['Gəlin', 'danışaq.'], contP: 'Layihəniz haqqında yazın, mütəxəssisimiz sizinlə əlaqə saxlayacaq.',
    ciL: { phone: 'Telefon', email: 'E-poçt', hours: 'İş saatları' }, callLbl: 'Zəng edin', topLbl: 'Yuxarı qayıt', cbTitle: 'Sizə zəng edək?', cbDesc: 'Nömrənizi qoyun, mütəxəssisimiz iş saatlarında sizə zəng etsin.', cbBtn: 'Zəng sifariş et', cbThanks: 'Təşəkkürlər! Tezliklə sizə zəng edəcəyik.', cbClose: 'Bağla', cbSubject: 'Saytdan zəng sifarişi', waText: 'Salam! Saytınızdan yazıram, tikinti layihəsi barədə məlumat almaq istəyirəm.', privacy: 'Adınız və telefon nömrəniz yalnız müraciətinizə cavab vermək üçün istifadə olunur.', sending: 'Göndərilir…', sendErrT: 'Müraciəti göndərmək alınmadı. Zəhmət olmasa bizə zəng edin və ya e-poçt yazın.', mailSubject: 'Saytdan yeni müraciət',
    thanksT: 'Təşəkkür edirik!', thanksD: 'Müraciətiniz qeydə alındı. Tezliklə sizinlə əlaqə saxlayacağıq.', newReq: 'Yeni müraciət',
    fName: 'Ad, soyad', fNamePh: 'Adınız', fPhone: 'Telefon', fType: 'Layihə növü', fMsg: 'Mesaj', fMsgPh: 'Sahə, ünvan, istəkləriniz...', fSend: 'Göndər →',
    copy: '© 2026 SS İnşaat. Bütün hüquqlar qorunur.'
  },
  en: {
    nAbout: 'About', nTeam: 'Team', nServ: 'Services', nProj: 'Projects', nEst: 'Estimate', nCont: 'Contact', cta: 'Contact us',
    langLabel: 'Choose language', themeLabel: 'Light or dark mode', progress: 'Construction progress', scroll: 'Scroll down',
    heroBtn1: 'Discuss your project', heroBtn2: 'Our projects',
    stages: ['Design', 'Site', 'Excavation', 'Foundation', 'Frame', 'Walls', 'Roof', 'Facade', 'Handover'],
    heads: [
      ['Your dream', 'becomes a blueprint.', 'We turn your wishes into a precise design, with every metre and every detail planned in advance.'],
      ['The right place,', 'exact measurements.', 'Professional surveying puts your building exactly where it belongs. No surprises, no mistakes.'],
      ['Strength starts', 'deep down.', 'The pit is dug to full design depth, because reliability begins where no one can see it.'],
      ['A foundation', 'for generations.', 'Steel rebar, quality concrete and waterproofing, so your building stands strong for decades.'],
      ['Every floor', 'under control.', 'The concrete frame rises floor by floor, and our engineers check every step on site.'],
      ['The walls rise,', 'your home appears.', 'Quality masonry with heat and sound insulation built in, for comfort all year round.'],
      ['A roof you', 'can rely on.', 'Built to withstand wind, rain and the years, for your peace of mind.'],
      ['Beauty is', 'in the details.', 'An elegant facade, large windows and flower-filled balconies: a building you will be proud of.'],
      ['Welcome', 'home.', 'The grounds are landscaped and, after the final inspection, the keys are yours. Your dream is now real.']
    ],
    promises: [{ t: 'Price in the contract', d: 'The agreed estimate in writing' }, { t: 'Written warranty', d: '[Period] warranty on all work' }, { t: 'Photo reports', d: 'Regular photos and videos from the site' }, { t: 'Safe site', d: 'Every worker in protective gear' }],
    aboutLbl: 'About us', aboutH: ['Building the', 'future', 'together.'],
    aboutP: 'SS İnşaat is a construction company that builds reliable, long-lasting and beautiful buildings. Every project starts by listening to the client, and every stage is run openly and transparently.',
    checks: [{ x: 'Certified materials' }, { x: 'Clear work schedule' }, { x: 'Engineering supervision' }, { x: 'Transparent estimate' }], aboutBtn: 'Get to know us →',
    photoAlt: 'Two SS İnşaat engineers in company vests overlooking a construction site', photoT: 'Real photo of the team', photoD: 'A photo of SS İnşaat engineers and builders on site, in company jackets, will go here.',
    teamLbl: 'Our team', teamH: ['On site,', 'every day.'],
    teamP: 'Our engineers and builders don’t watch from a distance: they are on site at every stage, check quality on the spot and report back to you.',
    stats: [{ v: '20', l: 'completed projects' }, { v: '15', l: 'years of experience' }, { v: '150+', l: 'engineers and builders' }, { v: '15,000 m²', l: 'built area' }],
    certs: [{ x: '[Construction licence No.]' }, { x: '[Certificate name]' }, { x: '[Safety certificate]' }],
    servH: ['Full-cycle', 'construction.'], servP: 'From design to handover, one team takes care of everything with one responsibility.',
    serv: [['Residential buildings', 'Private houses, apartment buildings and residential complexes.'], ['Commercial buildings', 'Offices, shops, hotels and public buildings.'], ['Design', 'Architectural and structural design, cost estimates.'], ['Foundation and frame', 'Excavation, foundations, monolithic and frame works.'], ['Renovation', 'Upgrading and major repair of existing buildings.'], ['Facade and finishing', 'Facade cladding, interior finishing and turnkey works.']],
    procH: ['How we', 'work.'], step: 'Step',
    proc: [['Meeting', 'We listen to your wishes, budget and timeline.'], ['Site visit', 'Our engineer inspects the site in person.'], ['Estimate and contract', 'Price and schedule are agreed in writing.'], ['Construction', 'We report to you at every stage.'], ['Handover', 'After a joint inspection, we hand over the keys.']],
    projH: ['Selected', 'projects.'], projNote: 'Sample cards: replace with your own project photos and names.', projName: '[Project name]', projMeta: '[City] · [Year]',
    f: { all: 'All', res: 'Residential', com: 'Commercial', ren: 'Renovation' },
    estLbl: 'Estimate', estH: ['Plan your', 'project.'], estP: 'Make a few choices and our specialist will prepare a detailed estimate for you.',
    estQ: 'What do you want to build?', estArea: 'Area:', estFloors: 'Number of floors', estYour: 'Your project', floorWord: 'floors', estInc: 'The estimate includes:',
    estItems: [{ x: 'Site visit' }, { x: 'Detailed list of material and labour costs' }, { x: 'Stage-by-stage schedule' }], estBtn: 'Request an estimate with these details →',
    types: { house: 'Private house', res: 'Apartment building', com: 'Commercial', ren: 'Renovation' },
    typeNames: [{ x: 'Private house' }, { x: 'Apartment building' }, { x: 'Commercial building' }, { x: 'Renovation' }],
    planMsg: (ty, a, fl) => 'Estimate request: ' + ty + ', ' + a + ' m², ' + fl + ' floors.',
    faqH: ['Frequently asked', 'questions.'],
    faq: [['How long does construction take?', 'It depends on the size and complexity of the project. We prepare an exact schedule after the site visit and include it in the contract.'], ['Can the price change later?', 'The agreed estimate is written into the contract. Extra work is done only with your written approval.'], ['I don’t have a design yet. What should I do?', 'No problem. We can prepare the architectural and structural design for you.'], ['How can I follow the progress?', 'We send you regular photo and video reports and arrange site visits whenever you like.'], ['Do you give a warranty?', 'Yes, we give a written warranty on our work. The period is stated in the contract.']],
    contH: ['Let’s', 'talk.'], contP: 'Tell us about your project and our specialist will get in touch.',
    ciL: { phone: 'Phone', email: 'Email', hours: 'Working hours' }, callLbl: 'Call us', topLbl: 'Back to top', cbTitle: 'Shall we call you?', cbDesc: 'Leave your number and our specialist will call you during working hours.', cbBtn: 'Request a call', cbThanks: 'Thank you! We will call you soon.', cbClose: 'Close', cbSubject: 'Call-back request from the website', waText: 'Hello! I’m writing from your website and would like information about a construction project.', privacy: 'We use your name and phone number only to respond to your request.', sending: 'Sending…', sendErrT: 'Your request could not be sent. Please call us or send an email.', mailSubject: 'New request from the website',
    thanksT: 'Thank you!', thanksD: 'Your request has been received. We will contact you soon.', newReq: 'New request',
    fName: 'Full name', fNamePh: 'Your name', fPhone: 'Phone', fType: 'Project type', fMsg: 'Message', fMsgPh: 'Area, address, your wishes...', fSend: 'Send →',
    copy: '© 2026 SS İnşaat. All rights reserved.'
  },
  ru: {
    nAbout: 'О нас', nTeam: 'Команда', nServ: 'Услуги', nProj: 'Проекты', nEst: 'Смета', nCont: 'Контакты', cta: 'Связаться',
    langLabel: 'Выберите язык', themeLabel: 'Светлая или тёмная тема', progress: 'Ход строительства', scroll: 'Прокрутите вниз',
    heroBtn1: 'Обсудить проект', heroBtn2: 'Наши проекты',
    stages: ['Проект', 'Участок', 'Котлован', 'Фундамент', 'Каркас', 'Стены', 'Кровля', 'Фасад', 'Сдача'],
    heads: [
      ['Ваша мечта', 'становится чертежом.', 'Превращаем ваши пожелания в точный проект: каждый метр и каждая деталь продуманы заранее.'],
      ['Правильное место,', 'точные размеры.', 'Профессиональная геодезия ставит здание точно на своё место. Без сюрпризов и ошибок.'],
      ['Прочность начинается', 'в глубине.', 'Котлован роется на полную проектную глубину: надёжность начинается там, где её не видно.'],
      ['Фундамент', 'на поколения.', 'Стальная арматура, качественный бетон и гидроизоляция, чтобы здание стояло десятилетиями.'],
      ['Каждый этаж', 'под контролем.', 'Монолитный каркас растёт этаж за этажом, наши инженеры проверяют каждый шаг на месте.'],
      ['Стены растут,', 'дом обретает облик.', 'Качественная кладка с продуманной тепло- и звукоизоляцией: уют в любое время года.'],
      ['Надёжная крыша', 'над головой.', 'Выдерживает ветер, дождь и годы, для вашего спокойствия.'],
      ['Красота', 'в деталях.', 'Элегантный фасад, большие окна и балконы в цветах: здание, которым вы будете гордиться.'],
      ['Добро пожаловать', 'домой.', 'Территория благоустроена, после приёмки ключи ваши. Мечта стала реальностью.']
    ],
    promises: [{ t: 'Цена по договору', d: 'Согласованная смета в письменном виде' }, { t: 'Письменная гарантия', d: 'Гарантия [срок] на все работы' }, { t: 'Фотоотчёты', d: 'Регулярные фото и видео с объекта' }, { t: 'Безопасность', d: 'Каждый рабочий в средствах защиты' }],
    aboutLbl: 'О нас', aboutH: ['Строим', 'будущее', 'вместе.'],
    aboutP: 'SS İnşaat — строительная компания, которая возводит надёжные, долговечные и красивые здания. Каждый проект начинаем с того, что слушаем заказчика, и ведём все этапы открыто и прозрачно.',
    checks: [{ x: 'Сертифицированные материалы' }, { x: 'Чёткий график работ' }, { x: 'Инженерный надзор' }, { x: 'Прозрачная смета' }], aboutBtn: 'Познакомиться с нами →',
    photoAlt: 'Два инженера SS İnşaat в фирменных жилетах осматривают стройплощадку', photoT: 'Реальное фото команды', photoD: 'Здесь будет фото инженеров и мастеров SS İnşaat на объекте в фирменной одежде.',
    teamLbl: 'Наша команда', teamH: ['На объекте', 'каждый день.'],
    teamP: 'Наши инженеры и мастера не наблюдают со стороны: они на объекте на каждом этапе, проверяют качество на месте и отчитываются перед вами.',
    stats: [{ v: '20', l: 'завершённых проектов' }, { v: '15', l: 'лет опыта' }, { v: '150+', l: 'инженеров и мастеров' }, { v: '15 000 м²', l: 'построенной площади' }],
    certs: [{ x: '[№ строительной лицензии]' }, { x: '[Название сертификата]' }, { x: '[Сертификат безопасности]' }],
    servH: ['Строительство', 'под ключ.'], servP: 'От проекта до сдачи все работы выполняет одна команда с единой ответственностью.',
    serv: [['Жилые здания', 'Частные дома, многоэтажные дома и жилые комплексы.'], ['Коммерческие объекты', 'Офисы, магазины, гостиницы и общественные здания.'], ['Проектирование', 'Архитектурный и конструктивный проект, составление сметы.'], ['Фундамент и каркас', 'Земляные работы, фундамент, монолитные и каркасные работы.'], ['Ремонт и реконструкция', 'Обновление и капитальный ремонт существующих зданий.'], ['Фасад и отделка', 'Облицовка фасада, внутренняя отделка и работы под ключ.']],
    procH: ['Как мы', 'работаем.'], step: 'Шаг',
    proc: [['Встреча', 'Узнаём ваши пожелания, бюджет и сроки.'], ['Осмотр объекта', 'Наш инженер осматривает участок на месте.'], ['Смета и договор', 'Цена и график согласуются письменно.'], ['Строительство', 'Отчитываемся перед вами о каждом этапе.'], ['Сдача', 'После совместной приёмки передаём ключи.']],
    projH: ['Избранные', 'проекты.'], projNote: 'Примерные карточки: замените своими фото и названиями проектов.', projName: '[Название проекта]', projMeta: '[Город] · [Год]',
    f: { all: 'Все', res: 'Жилые', com: 'Коммерческие', ren: 'Ремонт' },
    estLbl: 'Смета', estH: ['Спланируйте', 'проект.'], estP: 'Выберите несколько параметров, и наш специалист подготовит для вас подробную смету.',
    estQ: 'Что вы хотите построить?', estArea: 'Площадь:', estFloors: 'Количество этажей', estYour: 'Ваш проект', floorWord: 'эт.', estInc: 'В смету входит:',
    estItems: [{ x: 'Осмотр объекта' }, { x: 'Подробный расчёт материалов и работ' }, { x: 'Поэтапный график работ' }], estBtn: 'Запросить смету с этими данными →',
    types: { house: 'Частный дом', res: 'Жилой дом', com: 'Коммерческий', ren: 'Ремонт' },
    typeNames: [{ x: 'Частный дом' }, { x: 'Многоквартирный дом' }, { x: 'Коммерческий объект' }, { x: 'Ремонт и реконструкция' }],
    planMsg: (ty, a, fl) => 'Запрос сметы: ' + ty + ', ' + a + ' м², этажей: ' + fl + '.',
    faqH: ['Частые', 'вопросы.'],
    faq: [['Сколько длится строительство?', 'Срок зависит от объёма и сложности проекта. Точный график мы составляем после осмотра объекта и включаем в договор.'], ['Может ли цена измениться позже?', 'Согласованная смета прописывается в договоре. Дополнительные работы выполняются только с вашего письменного согласия.'], ['У меня нет готового проекта. Что делать?', 'Не проблема. Архитектурный и конструктивный проект мы можем подготовить сами.'], ['Как следить за ходом работ?', 'Мы регулярно отправляем фото- и видеоотчёты и организуем осмотр объекта в любое удобное время.'], ['Даёте ли вы гарантию?', 'Да, мы даём письменную гарантию на выполненные работы. Срок указывается в договоре.']],
    contH: ['Давайте', 'обсудим.'], contP: 'Расскажите о своём проекте, и наш специалист свяжется с вами.',
    ciL: { phone: 'Телефон', email: 'E-mail', hours: 'Часы работы' }, callLbl: 'Позвонить', topLbl: 'Наверх', cbTitle: 'Перезвонить вам?', cbDesc: 'Оставьте номер, и наш специалист позвонит вам в рабочее время.', cbBtn: 'Заказать звонок', cbThanks: 'Спасибо! Мы скоро вам позвоним.', cbClose: 'Закрыть', cbSubject: 'Заказ звонка с сайта', waText: 'Здравствуйте! Пишу с вашего сайта, хочу узнать подробнее о строительном проекте.', privacy: 'Ваше имя и номер телефона используются только для ответа на вашу заявку.', sending: 'Отправка…', sendErrT: 'Не удалось отправить заявку. Пожалуйста, позвоните нам или напишите на e-mail.', mailSubject: 'Новая заявка с сайта',
    thanksT: 'Спасибо!', thanksD: 'Ваша заявка принята. Мы скоро свяжемся с вами.', newReq: 'Новая заявка',
    fName: 'Имя и фамилия', fNamePh: 'Ваше имя', fPhone: 'Телефон', fType: 'Тип проекта', fMsg: 'Сообщение', fMsgPh: 'Площадь, адрес, пожелания...', fSend: 'Отправить →',
    copy: '© 2026 SS İnşaat. Все права защищены.'
  }
};
const THEMES = {
  light: { bg: '#FFFFFF', bg2: '#F6F7FA', bg3: '#FFF8E8', card: '#FFFFFF', line: '#E3E8F2', ink: '#13235B', mut: '#3B4775', gold: '#B57F0F', goldt: '#8A6508', hdr: 'rgba(255,255,255,.96)', btn: '#13235B', btnt: '#FFFFFF' },
  dark: { bg: '#0A1228', bg2: '#0F1A36', bg3: '#121C3B', card: '#16213F', line: '#26355F', ink: '#E9EDF8', mut: '#AEB8D6', gold: '#F4B942', goldt: '#F4B942', hdr: 'rgba(10,18,40,.94)', btn: '#F4B942', btnt: '#13235B' }
};
class SSApp extends Component {
  constructor(p) {
    super(p);
    this.state = { hdr: 68, p: 0, sent: false, filter: 'all', ptype: 'house', area: 180, floors: 2, faq: 0, msg: '', sending: false, err: false, showTop: false, cb: 'hidden', cbSending: false, cbErr: false, lang: 'az', theme: 'light', menu: false };
    this.track = null; this.raf = 0;
    this.onScroll = () => {
      if (this.raf) return;
      this.raf = requestAnimationFrame(() => {
        this.raf = 0;
        const hd = document.querySelector('header');
        const hh = hd ? Math.round(hd.getBoundingClientRect().height) : 68;
        if (hh !== this.state.hdr) this.setState({ hdr: hh });
        const el = this.track; if (!el) return;
        const r = el.getBoundingClientRect();
        const stage = el.firstElementChild ? el.firstElementChild.offsetHeight : 600;
        const span = Math.max(1, r.height - stage);
        this.target = Math.min(1, Math.max(0, (hh - r.top) / span));
        const past = r.bottom < hh + 40;
        if (past !== this.state.showTop) this.setState({ showTop: past });
        if (past && !this.cbArmed) {
          this.cbArmed = true;
          let skip = false;
          try { skip = localStorage.getItem('ss-cb') === 'done' || sessionStorage.getItem('ss-cb') === 'closed'; } catch (x) {}
          if (!skip) this.cbTimer = setTimeout(() => { if (this.state.cb === 'hidden') this.setState({ cb: 'open' }); }, 2500);
        }
        this.tick();
      });
    };
    this.cur = 0; this.target = 0; this.anim = 0;
    this.tick = () => {
      if (this.anim) return;
      const step = () => {
        const d = this.target - this.cur;
        this.cur = Math.abs(d) < 0.0006 ? this.target : this.cur + d * 0.14;
        this.setState({ p: this.cur });
        this.anim = this.cur === this.target ? 0 : requestAnimationFrame(step);
      };
      this.anim = requestAnimationFrame(step);
    };
  }
  componentDidMount() {
    try {
      const l = localStorage.getItem('ss-lang'), t = localStorage.getItem('ss-theme');
      const patch = {};
      if (l && L10N[l]) patch.lang = l;
      if (t === 'dark' || t === 'light') patch.theme = t;
      if (patch.lang || patch.theme) this.setState(patch);
    } catch (e) {}
    document.addEventListener('scroll', this.onScroll, { capture: true, passive: true });
    window.addEventListener('resize', this.onScroll);
    this.onScroll();
  }
  componentWillUnmount() {
    if (this.cbTimer) clearTimeout(this.cbTimer);
    document.removeEventListener('scroll', this.onScroll, { capture: true });
    window.removeEventListener('resize', this.onScroll);
    if (this.anim) cancelAnimationFrame(this.anim);
  }
  save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  renderVals() {
    const st = this.state, p = st.p, t = L10N[st.lang] || L10N.az, th = THEMES[st.theme];
    const seg = (a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
    const op = (x) => 'opacity:' + Math.max(0, Math.min(1, x)).toFixed(3);
    const sky = seg(0.89, 0.96), light = sky > 0.5;
    const i = Math.min(8, Math.floor(p * 9)), local = p * 9 - i;
    const tv = i === 0 ? Math.min(1, (1 - local) * 5) : (i === 8 ? Math.min(1, local * 5) : Math.min(1, local * 5, (1 - local) * 5));
    const accent = light ? '#B7790C' : '#F4B942';
    const gone = 1 - seg(0.89, 0.93);
    const pitH = 55 * seg(0.23, 0.31), concH = 55 * seg(0.36, 0.43);
    const wc = 207 * seg(0.56, 0.64), ww = 140 * seg(0.56, 0.62);
    const fl = (a, b) => { const v = seg(a, b); return op(v) + ';transform:translateY(' + ((1 - v) * 16).toFixed(1) + 'px)'; };
    const drive = (a, b, c, d, dx) => { const inn = seg(a, b), out = seg(c, d); return op(inn * (1 - out)) + ';transform:translateX(' + (((1 - inn) * dx) - out * dx).toFixed(1) + 'px)'; };
    const H = (x) => ({ a: x[0], b: x[1], c: x[2] || '' });
    const setLang = (l) => () => { this.save('ss-lang', l); this.setState({ lang: l, menu: false }); };
    const pick = '#F4B942';
    const allP = [
      { k: 'res', bg: 'linear-gradient(#0B1A4E,#33478F)', c: '#0A1435', h1: '120px', h2: '170px', h3: '90px' },
      { k: 'com', bg: 'linear-gradient(#2A3E86,#E4A24A)', c: '#13235B', h1: '90px', h2: '150px', h3: '130px' },
      { k: 'res', bg: 'linear-gradient(#8EC3F0,#FCEFD2)', c: '#F2C46B', h1: '70px', h2: '110px', h3: '70px' },
      { k: 'ren', bg: 'linear-gradient(#33478F,#8EC3F0)', c: '#F4B942', h1: '110px', h2: '80px', h3: '120px' },
      { k: 'com', bg: 'linear-gradient(#0B1A4E,#15275F)', c: '#F4B942', h1: '150px', h2: '120px', h3: '160px' },
      { k: 'ren', bg: 'linear-gradient(#FCEFD2,#E4A24A)', c: '#13235B', h1: '80px', h2: '130px', h3: '100px' }
    ];
    return {
      t,
      themeVars: Object.keys(th).map((k) => '--' + k + ':' + th[k]).join(';'),
      isDark: st.theme === 'dark', isLight: st.theme !== 'dark',
      toggleTheme: () => { const n = st.theme === 'dark' ? 'light' : 'dark'; this.save('ss-theme', n); this.setState({ theme: n }); },
      isAz: st.lang === 'az', isEn: st.lang === 'en', isRu: st.lang === 'ru', langCode: st.lang.toUpperCase(),
      menuOpen: st.menu, toggleMenu: () => this.setState({ menu: !st.menu }),
      setAz: setLang('az'), setEn: setLang('en'), setRu: setLang('ru'),
      azBg: st.lang === 'az' ? 'rgba(244,185,66,.22)' : 'transparent', enBg: st.lang === 'en' ? 'rgba(244,185,66,.22)' : 'transparent', ruBg: st.lang === 'ru' ? 'rgba(244,185,66,.22)' : 'transparent',
      setTrack: (el) => { this.track = el; }, hdr: st.hdr,
      pct: Math.round(p * 100),
      stageNo: String(i + 1).padStart(2, '0'), stageName: t.stages[i],
      hPre: t.heads[i][0], hEm: t.heads[i][1], sub: t.heads[i][2],
      ink: light ? '#13235B' : '#FFFFFF', accent,
      skyStyle: op(sky),
      textSt: 'opacity:' + Math.max(0, tv).toFixed(3) + ';transform:translateY(' + ((1 - Math.max(0, tv)) * 14).toFixed(1) + 'px)',
      gridSt: op(1 - seg(0.86, 0.94)),
      bpSt: op(1 - seg(0.09, 0.15)) + ';filter:drop-shadow(0 0 4px #4DA3FF)',
      dirtSt: op(seg(0.11, 0.16) * gone),
      stakeSt: op(seg(0.12, 0.17) * (1 - seg(0.23, 0.27))),
      excSt: drive(0.21, 0.25, 0.32, 0.35, 140),
      pileSt: op(seg(0.24, 0.3) * (1 - seg(0.45, 0.5))),
      pitH, pitSt: op(seg(0.22, 0.24) * gone),
      rebarSt: op(seg(0.33, 0.36) * (1 - seg(0.39, 0.42))),
      mixSt: drive(0.34, 0.37, 0.43, 0.46, -160),
      concH, concY: 495 - concH,
      plinthSt: op(seg(0.41, 0.44)),
      f1St: fl(0.45, 0.48), f2St: fl(0.48, 0.51), f3St: fl(0.51, 0.55),
      wcH: wc, wcY: 440 - wc, wwH: ww, wwY: 440 - ww,
      openSt: op(seg(0.62, 0.66)),
      scafSt: op(seg(0.56, 0.6) * (1 - seg(0.8, 0.84))),
      trussSt: 'stroke-dashoffset:' + (1 - seg(0.67, 0.72)).toFixed(3),
      roofSt: op(seg(0.72, 0.77)),
      renderSt: op(seg(0.78, 0.82)),
      winSt: op(seg(0.81, 0.85)),
      flowerSt: op(seg(0.85, 0.88)),
      craneSt: op(seg(0.43, 0.46) * (1 - seg(0.86, 0.9))),
      hookSt: 'transform:translateX(' + (300 + 380 * Math.sin(p * 40) ** 2).toFixed(1) + 'px)',
      hookY: 100 + 150 * Math.abs(Math.cos(p * 25)),
      h: { aboutH: H(t.aboutH), teamH: H(t.teamH), servH: H(t.servH), procH: H(t.procH), projH: H(t.projH), estH: H(t.estH), faqH: H(t.faqH), contH: H(t.contH) },
      hintStyle: op(1 - seg(0, 0.03)),
      stages: t.stages.map((n, k) => ({ name: n, color: k <= i ? accent : (light ? '#5A6690' : '#7F92C8') })),
      services: t.serv.map((x, k) => ({ n: String(k + 1), title: x[0], text: x[1] })),
      steps: t.proc.map((x, k) => ({ lbl: t.step + ' ' + (k + 1), t: x[0], d: x[1] })),
      filters: ['all', 'res', 'com', 'ren'].map((k) => ({ name: t.f[k], bg: k === st.filter ? pick : 'transparent', fg: k === st.filter ? '#13235B' : '#fff', pick: () => this.setState({ filter: k }) })),
      projects: allP.filter((x) => st.filter === 'all' || x.k === st.filter).map((x) => ({ ...x, cat: t.f[x.k] })),
      types: ['house', 'res', 'com', 'ren'].map((k) => ({ name: t.types[k], bg: k === st.ptype ? 'var(--ink)' : 'var(--card)', fg: k === st.ptype ? 'var(--bg)' : 'var(--ink)', pick: () => this.setState({ ptype: k }) })),
      ptypeName: t.types[st.ptype], area: st.area, floors: st.floors,
      setArea: (e) => this.setState({ area: Number(e.target.value) }),
      floorDown: () => this.setState({ floors: Math.max(1, st.floors - 1) }),
      floorUp: () => this.setState({ floors: Math.min(30, st.floors + 1) }),
      usePlan: () => this.setState({ sent: false, msg: t.planMsg(t.types[st.ptype], st.area, st.floors) }),
      msg: st.msg, setMsg: (e) => this.setState({ msg: e.target.value }),
      faqs: t.faq.map((x, k) => ({ q: x[0], a: x[1], open: st.faq === k, sign: st.faq === k ? '−' : '+', bg: st.faq === k ? '#F4B942' : (st.theme === 'dark' ? '#2A3A66' : '#EEF2F8'), toggle: () => this.setState({ faq: st.faq === k ? -1 : k }) })),
      contInfo: [
        { l: t.ciL.phone, items: [{ v: '+994 70 655 55 54', href: 'tel:+994706555554' }, { v: '+994 51 290 90 91', href: 'tel:+994512909091' }] },
        { l: t.ciL.email, items: [{ v: 's.hesenovssmmc@gmail.com', href: 'mailto:s.hesenovssmmc@gmail.com' }] },
        { l: t.ciL.hours, items: [{ v: '09:00 – 18:00' }] }
      ],
      waHref: 'https://wa.me/994706555554?text=' + encodeURIComponent(t.waText),
      showTop: st.showTop,
      goTop: () => { const se = document.scrollingElement; if (se && se.scrollTop > 0) window.scrollTo({ top: 0, behavior: 'smooth' }); else if (this.track && this.track.scrollIntoView) this.track.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
      cbOpen: st.cb !== 'hidden' && st.cb !== 'closed', cbDone: st.cb === 'done', cbForm: st.cb === 'open', cbErr: st.cbErr,
      cbLabel: st.cbSending ? t.sending : t.cbBtn, cbOp: st.cbSending ? '.6' : '1',
      cbClose: () => { try { sessionStorage.setItem('ss-cb', 'closed'); } catch (x) {} this.setState({ cb: 'closed' }); },
      cbSubmit: async (e) => {
        e.preventDefault();
        if (st.cbSending) return;
        const data = {};
        try { new FormData(e.target).forEach((val, key) => { data[key] = val; }); } catch (x) {}
        if (data._honey) return;
        delete data._honey;
        data._subject = t.cbSubject; data._template = 'table'; data._captcha = 'false';
        this.setState({ cbSending: true, cbErr: false });
        try {
          const res = await fetch('https://formsubmit.co/ajax/s.hesenovssmmc@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          const out = await res.json().catch(() => ({}));
          if (!res.ok || String(out.success) === 'false') throw new Error('send failed');
          try { localStorage.setItem('ss-cb', 'done'); } catch (x) {}
          this.setState({ cbSending: false, cb: 'done' });
          this.cbTimer = setTimeout(() => this.setState({ cb: 'closed' }), 6000);
        } catch (x) {
          this.setState({ cbSending: false, cbErr: true });
        }
      },
      sendErr: st.err, sendLabel: st.sending ? t.sending : t.fSend, sendOp: st.sending ? '.6' : '1',
      sent: st.sent, notSent: !st.sent,
      submit: async (e) => {
        e.preventDefault();
        if (st.sending) return;
        const data = {};
        try { new FormData(e.target).forEach((val, key) => { data[key] = val; }); } catch (x) {}
        if (data._honey) return;
        delete data._honey;
        data._subject = t.mailSubject; data._template = 'table'; data._captcha = 'false';
        this.setState({ sending: true, err: false });
        try {
          const res = await fetch('https://formsubmit.co/ajax/s.hesenovssmmc@gmail.com', { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(data) });
          const out = await res.json().catch(() => ({}));
          if (!res.ok || String(out.success) === 'false') throw new Error('send failed');
          this.setState({ sending: false, sent: true, msg: '' });
        } catch (x) {
          this.setState({ sending: false, err: true });
        }
      },
      reset: () => this.setState({ sent: false, err: false, msg: '' })
    };
  }
  componentDidUpdate() { document.documentElement.lang = this.state.lang; }
  render() {
    const v = this.renderVals();
    return html`<div class="root" style="font-family: Inter, system-ui, sans-serif; width: 100%; overflow-x: clip; ${v.themeVars}; color: var(--ink); background: var(--bg)">

<header style="position: sticky; top: 0; z-index: 20; background: var(--hdr); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line)">
<div class="nav" style="padding: 8px clamp(16px, 3vw, 40px); display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px 24px">

<nav class="hnav" style="display: flex; flex-wrap: wrap; gap: 8px 22px; font-size: 15px"><a href="#haqqimizda">${v.t.nAbout}</a><a href="#komanda">${v.t.nTeam}</a><a href="#xidmetler">${v.t.nServ}</a><a href="#layiheler">${v.t.nProj}</a><a href="#smeta">${v.t.nEst}</a><a href="#elaqe">${v.t.nCont}</a></nav>
<div class="hctl" style="margin-left: auto; display: flex; align-items: center; gap: 10px">
<div style="position: relative">
<button type="button" onClick=${v.toggleMenu} aria-haspopup="true" aria-expanded=${v.menuOpen} aria-label=${v.t.langLabel} style="min-height: 44px; display: flex; align-items: center; gap: 8px; padding: 8px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); color: var(--ink); font-weight: 700; cursor: pointer">
${v.isAz ? html`<svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#00B5E2"></rect><rect y="5.33" width="24" height="5.34" fill="#EF3340"></rect><rect y="10.66" width="24" height="5.34" fill="#509E2F"></rect><circle cx="11.2" cy="8" r="2.5" fill="#fff"></circle><circle cx="11.9" cy="8" r="2" fill="#EF3340"></circle><circle cx="14.3" cy="8" r=".9" fill="#fff"></circle></svg>` : null}
${v.isEn ? html`<svg width="24" height="16" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"></rect><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"></path><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"></path><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"></path><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="7"></path></svg>` : null}
${v.isRu ? html`<svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#fff"></rect><rect y="5.33" width="24" height="5.34" fill="#0039A6"></rect><rect y="10.66" width="24" height="5.34" fill="#D52B1E"></rect><rect width="24" height="16" fill="none" stroke="#D0D5DD" stroke-width=".6"></rect></svg>` : null}
<span>${v.langCode}</span><span aria-hidden="true" style="font-size: 11px">▾</span>
</button>
${v.menuOpen ? html`
<div role="menu" style="position: absolute; right: 0; top: calc(100% + 6px); min-width: 190px; background: var(--card); border: 1px solid var(--line); border-radius: 12px; box-shadow: 0 16px 40px rgba(0,0,0,.2); padding: 6px; z-index: 40">
<button type="button" role="menuitem" onClick=${v.setAz} style="width: 100%; min-height: 44px; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border: 0; border-radius: 8px; background: ${v.azBg}; color: var(--ink); font: inherit; font-weight: 600; cursor: pointer; text-align: left"><svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#00B5E2"></rect><rect y="5.33" width="24" height="5.34" fill="#EF3340"></rect><rect y="10.66" width="24" height="5.34" fill="#509E2F"></rect><circle cx="11.2" cy="8" r="2.5" fill="#fff"></circle><circle cx="11.9" cy="8" r="2" fill="#EF3340"></circle><circle cx="14.3" cy="8" r=".9" fill="#fff"></circle></svg>Azərbaycan</button>
<button type="button" role="menuitem" onClick=${v.setEn} style="width: 100%; min-height: 44px; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border: 0; border-radius: 8px; background: ${v.enBg}; color: var(--ink); font: inherit; font-weight: 600; cursor: pointer; text-align: left"><svg width="24" height="16" viewBox="0 0 60 40" aria-hidden="true"><rect width="60" height="40" fill="#012169"></rect><path d="M0 0L60 40M60 0L0 40" stroke="#fff" stroke-width="8"></path><path d="M0 0L60 40M60 0L0 40" stroke="#C8102E" stroke-width="3"></path><path d="M30 0V40M0 20H60" stroke="#fff" stroke-width="12"></path><path d="M30 0V40M0 20H60" stroke="#C8102E" stroke-width="7"></path></svg>English</button>
<button type="button" role="menuitem" onClick=${v.setRu} style="width: 100%; min-height: 44px; display: flex; align-items: center; gap: 10px; padding: 8px 10px; border: 0; border-radius: 8px; background: ${v.ruBg}; color: var(--ink); font: inherit; font-weight: 600; cursor: pointer; text-align: left"><svg width="24" height="16" viewBox="0 0 24 16" aria-hidden="true"><rect width="24" height="5.34" fill="#fff"></rect><rect y="5.33" width="24" height="5.34" fill="#0039A6"></rect><rect y="10.66" width="24" height="5.34" fill="#D52B1E"></rect><rect width="24" height="16" fill="none" stroke="#D0D5DD" stroke-width=".6"></rect></svg>Русский</button>
</div>
` : null}
</div>
<button type="button" onClick=${v.toggleTheme} aria-label=${v.t.themeLabel} style="width: 44px; height: 44px; border-radius: 10px; border: 1px solid var(--line); background: var(--card); color: var(--ink); display: flex; align-items: center; justify-content: center; cursor: pointer">
${v.isDark ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#F4B942" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"></circle><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"></path></svg>` : null}
${v.isLight ? html`<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#13235B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z"></path></svg>` : null}
</button>
<a class="btn hcta" href="#elaqe" style="background: var(--btn); color: var(--btnt); padding: 12px 18px; border-radius: 10px; font-weight: 700; font-size: 14px; min-height: 44px; display: inline-flex; align-items: center; text-decoration: none">${v.t.cta}</a>
<a class="hlogo" href="#top" aria-label="SS İnşaat" style="flex: none; background: #fff; border-radius: 10px; padding: 3px 8px"><img src="images/logo.png" alt="SS İnşaat" style="height: 46px; width: auto; display: block" /></a>
</div>
</div>
</header>

<section id="top" ref=${v.setTrack} style="position: relative; height: 4800px; background: #0B1A4E">
<div style="position: sticky; top: ${v.hdr}px; height: min(calc(100vh - ${v.hdr}px), 780px); min-height: 560px; overflow: hidden; background: #0B1A4E">
<div style="position: absolute; inset: 0; background: linear-gradient(#8EC3F0, #DCEBF7 55%, #FCEFD2); ${v.skyStyle}" aria-hidden="true"></div>
<div style="position: absolute; right: 12%; top: 14%; width: 110px; height: 110px; border-radius: 50%; background: #FFE28A; box-shadow: 0 0 80px 30px rgba(255,214,110,.6); ${v.skyStyle}" aria-hidden="true"></div>
<div style="position: absolute; inset: 0; background-image: linear-gradient(rgba(90,160,255,.13) 1px, transparent 1px), linear-gradient(90deg, rgba(90,160,255,.13) 1px, transparent 1px); background-size: 40px 40px; ${v.gridSt}" aria-hidden="true"></div>
<div style="position: absolute; left: 0; right: 0; bottom: 0; height: calc(min(100vw, 1000px) * 0.075 + 56px); background: linear-gradient(#6FA35A, #4F8541); ${v.skyStyle}" aria-hidden="true"></div>
<svg viewBox="0 0 800 500" style="position: absolute; right: 0; bottom: 56px; width: min(100%, 1000px); height: auto" aria-hidden="true">
<defs>
<linearGradient id="gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CFE3F6"></stop><stop offset="1" stop-color="#5E86B8"></stop></linearGradient>
<pattern id="brick" width="20" height="10" patternUnits="userSpaceOnUse"><rect width="20" height="10" fill="#B4583A"></rect><path d="M0 9.5 H20 M0 4.5 H20 M10 0 V4.5 M0 5 V9.5 M20 5 V9.5" stroke="#D9C2A8" stroke-width="1"></path></pattern>
<pattern id="rebar" width="16" height="11" patternUnits="userSpaceOnUse"><path d="M0 5 H16 M8 0 V11" stroke="#C0603F" stroke-width="1.6"></path></pattern>
<rect id="w" width="30" height="40"></rect>
<g id="wf"><rect x="-3" y="-3" width="36" height="46" fill="#FFFFFF"></rect><rect width="30" height="40" fill="url(#gl)"></rect><path d="M15 0V40M0 17H30" stroke="#FFFFFF" stroke-width="2.5"></path><rect x="-5" y="40" width="40" height="4" fill="#E2D6C2"></rect><rect x="-3" y="-8" width="36" height="5" fill="#E9DCC4"></rect></g>
<g id="fl"><circle cx="1" cy="47" r="3.4" fill="#E8476A"></circle><circle cx="7" cy="45" r="3.4" fill="#4F8541"></circle><circle cx="12" cy="47" r="3.4" fill="#F28AB0"></circle><circle cx="18" cy="45" r="3.4" fill="#E8476A"></circle><circle cx="23" cy="47" r="3.4" fill="#4F8541"></circle><circle cx="29" cy="45" r="3.4" fill="#F4B942"></circle><rect x="-3" y="49" width="36" height="7" rx="1.5" fill="#7A4E2A"></rect></g>
<g id="bush"><ellipse cx="0" cy="0" rx="24" ry="13" fill="#3F7A3A"></ellipse><ellipse cx="-6" cy="-4" rx="12" ry="7" fill="#4F8F45"></ellipse><circle cx="-10" cy="-2" r="2.4" fill="#F28AB0"></circle><circle cx="4" cy="-7" r="2.4" fill="#FFFFFF"></circle><circle cx="12" cy="-1" r="2.4" fill="#E8476A"></circle></g>
</defs>
<g style=${v.gridSt} stroke="#4DA3FF" stroke-width="1" opacity=".55"><line x1="0" y1="440" x2="800" y2="440"></line><line x1="450" y1="440" x2="80" y2="500"></line><line x1="450" y1="440" x2="290" y2="500"></line><line x1="450" y1="440" x2="610" y2="500"></line><line x1="450" y1="440" x2="800" y2="490"></line><line x1="0" y1="470" x2="800" y2="470"></line></g>
<rect x="0" y="440" width="800" height="60" fill="#9C7449" style=${v.dirtSt}></rect>
<g style=${v.skyStyle}><g class="drift" fill="#FFFFFF" opacity=".9"><ellipse cx="120" cy="70" rx="46" ry="14"></ellipse><ellipse cx="150" cy="60" rx="30" ry="14"></ellipse><ellipse cx="560" cy="48" rx="40" ry="12"></ellipse><ellipse cx="585" cy="40" rx="24" ry="11"></ellipse></g><path d="M210 110 q6 -6 12 0 q6 -6 12 0 M250 95 q5 -5 10 0 q5 -5 10 0 M640 120 q5 -5 10 0 q5 -5 10 0" stroke="#3B4775" stroke-width="2" fill="none"></path><ellipse cx="450" cy="444" rx="330" ry="9" fill="#000" opacity=".16"></ellipse></g>
<g style=${v.skyStyle}>
<polygon points="425,446 475,446 540,500 360,500" fill="#D9CBB0"></polygon>
<circle cx="55" cy="380" r="46" fill="#4F8541"></circle><circle cx="85" cy="404" r="32" fill="#5E9A4C"></circle><rect x="50" y="404" width="10" height="38" fill="#6B4A2B"></rect>
<circle cx="770" cy="384" r="40" fill="#4F8541"></circle><circle cx="745" cy="406" r="26" fill="#5E9A4C"></circle><rect x="765" y="404" width="10" height="38" fill="#6B4A2B"></rect>
<g stroke="#1F2F6B" stroke-width="3"><line x1="120" y1="442" x2="120" y2="370"></line><line x1="700" y1="442" x2="700" y2="370"></line></g><circle cx="120" cy="366" r="7" fill="#FFE28A"></circle><circle cx="700" cy="366" r="7" fill="#FFE28A"></circle>
</g>
<g style=${v.stakeSt}>
<path d="M150 432 H750" stroke="#FF7A1A" stroke-width="2" stroke-dasharray="8 5"></path>
<g fill="#E9DCC4"><rect x="147" y="424" width="6" height="20"></rect><rect x="257" y="424" width="6" height="20"></rect><rect x="447" y="424" width="6" height="20"></rect><rect x="637" y="424" width="6" height="20"></rect><rect x="747" y="424" width="6" height="20"></rect></g>
<g fill="#FF7A1A"><rect x="147" y="424" width="6" height="5"></rect><rect x="257" y="424" width="6" height="5"></rect><rect x="447" y="424" width="6" height="5"></rect><rect x="637" y="424" width="6" height="5"></rect><rect x="747" y="424" width="6" height="5"></rect></g>
<path d="M60 440 L75 402 L90 440 M75 402 V440" stroke="#E9DCC4" stroke-width="2.5" fill="none"></path><rect x="66" y="390" width="18" height="12" rx="2" fill="#F4B942"></rect>
</g>
<path d="M30 440 Q60 400 95 410 Q120 400 140 440 Z" fill="#7A5634" style=${v.pileSt}></path>
<rect x="150" y="440" width="600" height=${v.pitH} fill="#4A3320" style=${v.pitSt}></rect>
<rect x="152" y="442" width="596" height="52" fill="url(#rebar)" style=${v.rebarSt}></rect>
<rect x="150" y=${v.concY} width="600" height=${v.concH} fill="#A3ACBE" style=${v.pitSt}></rect>
<rect x="150" y="428" width="600" height="12" fill="#9AA3B5" style=${v.plinthSt}></rect>
<g style=${v.excSt}><rect x="640" y="424" width="96" height="16" rx="8" fill="#2A2F3A"></rect><circle cx="652" cy="432" r="5" fill="#5A6075"></circle><circle cx="724" cy="432" r="5" fill="#5A6075"></circle><rect x="650" y="394" width="78" height="30" rx="3" fill="#F4B942"></rect><rect x="694" y="366" width="32" height="30" rx="3" fill="#E8A72C"></rect><rect x="700" y="372" width="20" height="14" fill="#BFD9F2"></rect><path d="M660 400 L612 356 L586 420" stroke="#E8A72C" stroke-width="8" fill="none" stroke-linejoin="round"></path><path d="M576 416 L598 416 L594 434 L580 434 Z" fill="#5A6075"></path></g>
<g style=${v.mixSt}><rect x="30" y="398" width="34" height="32" rx="4" fill="#2F6DB5"></rect><rect x="38" y="404" width="20" height="12" fill="#BFD9F2"></rect><rect x="64" y="418" width="96" height="12" fill="#2A2F3A"></rect><ellipse cx="112" cy="404" rx="44" ry="20" fill="#E9EDF4" stroke="#9AA3B5" stroke-width="2"></ellipse><path d="M80 396 L92 416 M100 388 L114 420 M124 388 L136 418" stroke="#F4B942" stroke-width="4"></path><circle cx="48" cy="434" r="9" fill="#1F2533"></circle><circle cx="100" cy="434" r="9" fill="#1F2533"></circle><circle cx="140" cy="434" r="9" fill="#1F2533"></circle><path d="M156 404 L176 430" stroke="#9AA3B5" stroke-width="5"></path></g>
<g style=${v.bpSt} fill="none" stroke="#5AB0FF" stroke-width="2">
<rect x="160" y="300" width="100" height="140"></rect><rect x="640" y="300" width="100" height="140"></rect><rect x="260" y="230" width="380" height="210"></rect>
<path d="M245 230 L300 160 L600 160 L655 230 Z"></path><rect x="320" y="132" width="18" height="32"></rect><rect x="565" y="132" width="18" height="32"></rect>
<path d="M335 202 V180 L350 168 L365 180 V202 M535 202 V180 L550 168 L565 180 V202"></path>
<path d="M392 305 H508 M392 315 H508 M405 315 V440 M432 315 V440 M468 315 V440 M495 315 V440 M430 440 V398 A20 20 0 0 1 470 398 V440"></path>
<path d="M160 370 H740 M260 300 H640" stroke-dasharray="6 6" stroke-width="1.2"></path>
<use href="#w" x="285" y="245"></use><use href="#w" x="335" y="245"></use><use href="#w" x="545" y="245"></use><use href="#w" x="595" y="245"></use>
<use href="#w" x="285" y="315"></use><use href="#w" x="335" y="315"></use><use href="#w" x="545" y="315"></use><use href="#w" x="595" y="315"></use>
<use href="#w" x="285" y="380"></use><use href="#w" x="335" y="380"></use><use href="#w" x="545" y="380"></use><use href="#w" x="595" y="380"></use>
<use href="#w" x="180" y="315"></use><use href="#w" x="220" y="315"></use><use href="#w" x="650" y="315"></use><use href="#w" x="690" y="315"></use>
<use href="#w" x="180" y="380"></use><use href="#w" x="220" y="380"></use><use href="#w" x="650" y="380"></use><use href="#w" x="690" y="380"></use>
<rect x="430" y="240" width="40" height="50"></rect>
<path d="M160 118 H740 M160 111 V125 M740 111 V125 M772 160 V440 M765 160 H779 M765 440 H779" stroke-width="1.2"></path>
<text x="450" y="108" fill="#5AB0FF" stroke="none" font-size="13" text-anchor="middle" font-family="Inter">24.60 m</text>
<text x="779" y="300" fill="#5AB0FF" stroke="none" font-size="13" font-family="Inter" transform="rotate(-90 779 300)" text-anchor="middle">14.80 m</text>
<text x="160" y="80" fill="#8CC6FF" stroke="none" font-size="11" font-family="Inter" letter-spacing="1">LAYİHƏ № SS-2026 · FASAD A-A · M 1:100</text>
</g>
<rect x="260" y=${v.wcY} width="380" height=${v.wcH} fill="url(#brick)"></rect>
<rect x="160" y=${v.wwY} width="100" height=${v.wwH} fill="url(#brick)"></rect><rect x="640" y=${v.wwY} width="100" height=${v.wwH} fill="url(#brick)"></rect>
<g fill="#2A1E18" style=${v.openSt}>
<use href="#w" x="285" y="245"></use><use href="#w" x="335" y="245"></use><use href="#w" x="545" y="245"></use><use href="#w" x="595" y="245"></use>
<use href="#w" x="285" y="315"></use><use href="#w" x="335" y="315"></use><use href="#w" x="545" y="315"></use><use href="#w" x="595" y="315"></use>
<use href="#w" x="285" y="380"></use><use href="#w" x="335" y="380"></use><use href="#w" x="545" y="380"></use><use href="#w" x="595" y="380"></use>
<use href="#w" x="180" y="315"></use><use href="#w" x="220" y="315"></use><use href="#w" x="650" y="315"></use><use href="#w" x="690" y="315"></use>
<use href="#w" x="180" y="380"></use><use href="#w" x="220" y="380"></use><use href="#w" x="650" y="380"></use><use href="#w" x="690" y="380"></use>
<rect x="430" y="240" width="40" height="50"></rect><rect x="430" y="380" width="40" height="60"></rect>
</g>
<g fill="#B9C0CC">
<g style=${v.f1St}><rect x="260" y="370" width="8" height="70"></rect><rect x="316" y="370" width="8" height="70"></rect><rect x="372" y="370" width="8" height="70"></rect><rect x="428" y="370" width="8" height="70"></rect><rect x="464" y="370" width="8" height="70"></rect><rect x="520" y="370" width="8" height="70"></rect><rect x="576" y="370" width="8" height="70"></rect><rect x="632" y="370" width="8" height="70"></rect><rect x="160" y="370" width="8" height="70"></rect><rect x="206" y="370" width="8" height="70"></rect><rect x="686" y="370" width="8" height="70"></rect><rect x="732" y="370" width="8" height="70"></rect><rect x="156" y="364" width="588" height="7" fill="#9AA3B5"></rect></g>
<g style=${v.f2St}><rect x="260" y="302" width="8" height="62"></rect><rect x="316" y="302" width="8" height="62"></rect><rect x="372" y="302" width="8" height="62"></rect><rect x="428" y="302" width="8" height="62"></rect><rect x="464" y="302" width="8" height="62"></rect><rect x="520" y="302" width="8" height="62"></rect><rect x="576" y="302" width="8" height="62"></rect><rect x="632" y="302" width="8" height="62"></rect><rect x="160" y="302" width="8" height="62"></rect><rect x="206" y="302" width="8" height="62"></rect><rect x="686" y="302" width="8" height="62"></rect><rect x="732" y="302" width="8" height="62"></rect><rect x="156" y="296" width="588" height="7" fill="#9AA3B5"></rect></g>
<g style=${v.f3St}><rect x="260" y="232" width="8" height="64"></rect><rect x="316" y="232" width="8" height="64"></rect><rect x="372" y="232" width="8" height="64"></rect><rect x="428" y="232" width="8" height="64"></rect><rect x="464" y="232" width="8" height="64"></rect><rect x="520" y="232" width="8" height="64"></rect><rect x="576" y="232" width="8" height="64"></rect><rect x="632" y="232" width="8" height="64"></rect><rect x="252" y="225" width="396" height="8" fill="#9AA3B5"></rect></g>
</g>
<g style=${v.scafSt} stroke="#8A6A3A" stroke-width="2.5" fill="none"><path d="M152 440 V292 M206 440 V292 M254 440 V222 M310 440 V222 M366 440 V222 M422 440 V222 M478 440 V222 M534 440 V222 M590 440 V222 M646 440 V222 M694 440 V292 M748 440 V292"></path><path d="M152 405 H748 M152 335 H748 M254 265 H646" stroke="#C9A26A" stroke-width="5"></path><path d="M152 440 L206 405 M694 440 L748 405 M254 335 L310 265 M590 335 L646 265" stroke-width="1.5"></path></g>
<g fill="none" stroke="#D9982F" stroke-width="4.5" stroke-linejoin="round" stroke-dasharray="1" style=${v.trussSt}>
<path pathLength="1" d="M245 230 L300 160 L600 160 L655 230 Z"></path>
<path pathLength="1" d="M300 230 V160 M350 230 V160 M400 230 V160 M450 230 V160 M500 230 V160 M550 230 V160 M600 230 V160"></path>
<path pathLength="1" d="M260 230 L300 160 L350 230 L400 160 L450 230 L500 160 L550 230 L600 160 L640 230"></path>
</g>
<g style=${v.roofSt}>
<path d="M245 230 L300 160 L600 160 L655 230 Z" fill="#2B3A6B"></path>
<path d="M288 175 H612 M276 190 H624 M265 205 H635 M253 220 H647" stroke="#22305C" stroke-width="2"></path><rect x="296" y="157" width="308" height="5" rx="2" fill="#41528A"></rect>
<rect x="320" y="132" width="18" height="32" fill="#8C5A3C"></rect><rect x="316" y="127" width="26" height="6" fill="#6B4129"></rect><rect x="565" y="132" width="18" height="32" fill="#8C5A3C"></rect><rect x="561" y="127" width="26" height="6" fill="#6B4129"></rect>
<path d="M335 204 V180 L350 168 L365 180 V204 Z M535 204 V180 L550 168 L565 180 V204 Z" fill="#F3E3C3"></path><path d="M331 182 L350 165 L369 182 Z M531 182 L550 165 L569 182 Z" fill="#22305C"></path><rect x="343" y="185" width="14" height="15" fill="url(#gl)"></rect><rect x="543" y="185" width="14" height="15" fill="url(#gl)"></rect>
</g>

<g style=${v.renderSt}>
<rect x="160" y="300" width="100" height="140" fill="#EAD7B3"></rect><rect x="640" y="300" width="100" height="140" fill="#E0CBA3"></rect>
<rect x="156" y="284" width="108" height="5" fill="#FFFFFF"></rect><line x1="160" y1="294" x2="260" y2="294" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="3 5"></line><rect x="156" y="298" width="108" height="5" fill="#FFFFFF"></rect>
<rect x="636" y="284" width="108" height="5" fill="#FFFFFF"></rect><line x1="640" y1="294" x2="740" y2="294" stroke="#FFFFFF" stroke-width="10" stroke-dasharray="3 5"></line><rect x="636" y="298" width="108" height="5" fill="#FFFFFF"></rect>
<rect x="260" y="233" width="380" height="207" fill="#F3E3C3"></rect>
<rect x="260" y="233" width="14" height="192" fill="#E6D1A8"></rect><rect x="626" y="233" width="14" height="192" fill="#E6D1A8"></rect>
<rect x="250" y="225" width="400" height="8" fill="#FFFFFF"></rect><rect x="255" y="296" width="390" height="6" fill="#FFFFFF"></rect><rect x="156" y="366" width="588" height="6" fill="#FFFFFF"></rect>
<rect x="150" y="425" width="600" height="15" fill="#CFC3AE"></rect><path d="M150 432 H750" stroke="#BDB09A" stroke-width="1.5"></path>
</g>
<g style=${v.winSt}>
<use href="#wf" x="285" y="245"></use><use href="#wf" x="335" y="245"></use><use href="#wf" x="545" y="245"></use><use href="#wf" x="595" y="245"></use>
<use href="#wf" x="285" y="315"></use><use href="#wf" x="335" y="315"></use><use href="#wf" x="545" y="315"></use><use href="#wf" x="595" y="315"></use>
<use href="#wf" x="285" y="380"></use><use href="#wf" x="335" y="380"></use><use href="#wf" x="545" y="380"></use><use href="#wf" x="595" y="380"></use>
<use href="#wf" x="180" y="315"></use><use href="#wf" x="220" y="315"></use><use href="#wf" x="650" y="315"></use><use href="#wf" x="690" y="315"></use>
<use href="#wf" x="180" y="380"></use><use href="#wf" x="220" y="380"></use><use href="#wf" x="650" y="380"></use><use href="#wf" x="690" y="380"></use>
<rect x="426" y="236" width="48" height="56" fill="#FFFFFF"></rect><rect x="430" y="240" width="40" height="52" fill="url(#gl)"></rect><path d="M450 240 V292 M430 262 H470" stroke="#FFFFFF" stroke-width="2.5"></path>
<rect x="388" y="286" width="124" height="5" fill="#FFFFFF"></rect><line x1="392" y1="296" x2="508" y2="296" stroke="#FFFFFF" stroke-width="12" stroke-dasharray="3 5"></line><rect x="388" y="302" width="124" height="14" fill="#FFFFFF"></rect><rect x="392" y="316" width="116" height="3" fill="#E2D6C2"></rect>
<g fill="#FFFFFF"><rect x="401" y="319" width="9" height="106"></rect><rect x="428" y="319" width="9" height="106"></rect><rect x="463" y="319" width="9" height="106"></rect><rect x="490" y="319" width="9" height="106"></rect></g>
<g fill="#E9DCC4"><rect x="398" y="319" width="15" height="5"></rect><rect x="425" y="319" width="15" height="5"></rect><rect x="460" y="319" width="15" height="5"></rect><rect x="487" y="319" width="15" height="5"></rect><rect x="398" y="420" width="15" height="5"></rect><rect x="487" y="420" width="15" height="5"></rect></g>
<path d="M430 440 V398 A20 20 0 0 1 470 398 V440 Z" fill="#6B3F22"></path><path d="M450 380 V440 M434 410 H446 M454 410 H466" stroke="#4A2B16" stroke-width="2"></path><circle cx="446" cy="420" r="1.8" fill="#F4B942"></circle><circle cx="454" cy="420" r="1.8" fill="#F4B942"></circle>
<rect x="414" y="388" width="8" height="12" rx="2" fill="#F4B942"></rect><rect x="478" y="388" width="8" height="12" rx="2" fill="#F4B942"></rect>
<rect x="415" y="440" width="70" height="5" fill="#E2D6C2"></rect><rect x="405" y="445" width="90" height="5" fill="#D6C8B0"></rect>
</g>
<g style=${v.flowerSt}>
<use href="#fl" x="285" y="245"></use><use href="#fl" x="335" y="245"></use><use href="#fl" x="545" y="245"></use><use href="#fl" x="595" y="245"></use>
<use href="#fl" x="285" y="315"></use><use href="#fl" x="335" y="315"></use><use href="#fl" x="545" y="315"></use><use href="#fl" x="595" y="315"></use>
<use href="#fl" x="180" y="315"></use><use href="#fl" x="220" y="315"></use><use href="#fl" x="650" y="315"></use><use href="#fl" x="690" y="315"></use>
</g>
<g style=${v.craneSt}>
<g fill="none" stroke="#E8A72C" stroke-width="3"><rect x="759" y="64" width="12" height="376"></rect><path d="M759 90 L771 110 L759 130 L771 150 L759 170 L771 190 L759 210 L771 230 L759 250 L771 270 L759 290 L771 310 L759 330 L771 350 L759 370 L771 390 L759 410 L771 430"></path><path d="M240 64 H800 M240 72 H800 M765 30 L240 64 M765 30 L800 64"></path></g>
<rect x="774" y="62" width="22" height="20" fill="#5A6075"></rect><rect x="748" y="74" width="18" height="16" fill="#F4B942"></rect>
<g style=${v.hookSt}><line x1="0" y1="72" x2="0" y2=${v.hookY} stroke="#1F2533" stroke-width="1.5"></line><rect x="-14" y=${v.hookY} width="28" height="16" fill="#9AA3B5" stroke="#5A6075" stroke-width="1.5"></rect><rect x="-6" y="66" width="12" height="10" fill="#5A6075"></rect></g>
</g>
<g style=${v.skyStyle}>
<use href="#bush" x="185" y="436"></use><use href="#bush" x="235" y="436"></use><use href="#bush" x="292" y="436"></use><use href="#bush" x="350" y="436"></use><use href="#bush" x="550" y="436"></use><use href="#bush" x="608" y="436"></use><use href="#bush" x="665" y="436"></use><use href="#bush" x="715" y="436"></use>
</g>
</svg>
<div style="position: absolute; top: 20px; right: max(4vw, 16px); text-align: right; color: ${v.ink}">
<div style="font-size: 13px; font-weight: 700; opacity: .85">${v.t.progress}</div>
<div style="font-family: Inter, system-ui, sans-serif; font-size: 38px; font-weight: 800; line-height: 1; font-variant-numeric: tabular-nums; color: ${v.accent}">${v.pct}%</div>
</div>
<div style="position: relative; max-width: 1280px; margin: 0 auto; padding: clamp(28px,6vh,72px) 20px 0; color: ${v.ink}">
<div style="max-width: 520px">
<div style=${v.textSt}><div style="font-size: 13px; font-weight: 700; color: ${v.accent}">${v.stageNo} · ${v.stageName}</div>
<h1 class="serif" style="font-size: clamp(38px,5vw,66px); line-height: 1.04; margin: 14px 0 16px; font-weight: 800; text-wrap: balance">${v.hPre} <em style="color: ${v.accent}">${v.hEm}</em></h1>
<p style="font-size: 17px; line-height: 1.6; margin: 0 0 26px; opacity: .92; max-width: 440px">${v.sub}</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 12px">
<a class="btn" href="#elaqe" style="background: #F4B942; color: #13235B; padding: 14px 24px; border-radius: 10px; font-weight: 700; text-decoration: none">${v.t.heroBtn1}</a>
<a class="btn" href="#layiheler" style="border: 2px solid ${v.ink}; color: ${v.ink}; padding: 12px 22px; border-radius: 10px; font-weight: 700; text-decoration: none">${v.t.heroBtn2}</a>
</div>
</div>
</div>
<div style="position: absolute; left: 0; right: 0; bottom: 0; padding: 0 max(4vw,16px) 14px">
<div style="height: 3px; background: rgba(255,255,255,.25); border-radius: 2px; overflow: hidden"><div style="height: 100%; background: #F4B942; width: ${v.pct}%"></div></div>
<div class="tl" style="display: grid; grid-template-columns: repeat(9, minmax(0, 1fr)); gap: 6px; margin-top: 10px; font-size: 13px; font-weight: 700">
${v.stages.map((sg) => html`<span style="color: ${sg.color}; overflow: hidden; text-overflow: ellipsis; white-space: nowrap">${sg.name}</span>`)}
</div>
</div>
<div class="bob" style="position: absolute; left: 50%; bottom: 62px; transform: translateX(-50%); font-size: 13px; font-weight: 600; color: #fff; text-align: center; ${v.hintStyle}">${v.t.scroll}<br />↓</div>
</div>
</section>

<section style="background: #F4B942; color: #13235B; padding: 26px 20px">
<div style="max-width: 1280px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 18px 28px">
${v.t.promises.map((pr) => html`
<div style="display: flex; gap: 12px; align-items: center">
<div style="flex: none; width: 44px; height: 44px; border-radius: 50%; background: #13235B; color: #F4B942; display: flex; align-items: center; justify-content: center; font-weight: 800">✓</div>
<div><div style="font-weight: 800; font-size: 16px">${pr.t}</div><div style="font-size: 14px; color: #3B3A2A">${pr.d}</div></div>
</div>
`)}
</div>
</section>

<section id="haqqimizda" style="background: var(--bg2); padding: clamp(64px,9vw,120px) 20px">
<div class="rv" style="max-width: 1280px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 56px; align-items: center">
<div style="flex: 1 1 420px; min-width: 0; border-radius: 24px; overflow: hidden; background: linear-gradient(#0B1A4E, #2A3E86 70%, #E4A24A); height: 420px; position: relative">
<svg viewBox="0 0 420 420" preserveAspectRatio="xMidYMax slice" style="position: absolute; inset: 0; width: 100%; height: 100%" aria-hidden="true">
<g stroke="#F4B942" stroke-width="5" fill="none"><line x1="120" y1="420" x2="120" y2="70"></line><line x1="40" y1="78" x2="330" y2="78"></line><line x1="300" y1="78" x2="300" y2="150"></line></g><rect x="284" y="150" width="32" height="22" fill="#F4B942"></rect>
<g fill="#0A1435"><rect x="40" y="240" width="70" height="180"></rect><rect x="125" y="190" width="80" height="230"></rect><rect x="220" y="260" width="60" height="160"></rect><rect x="292" y="210" width="88" height="210"></rect></g>
<g fill="#F4B942"><rect x="55" y="260" width="10" height="12"></rect><rect x="85" y="290" width="10" height="12"></rect><rect x="140" y="215" width="10" height="12"></rect><rect x="180" y="245" width="10" height="12"></rect><rect x="160" y="300" width="10" height="12"></rect><rect x="235" y="285" width="10" height="12"></rect><rect x="310" y="235" width="10" height="12"></rect><rect x="350" y="270" width="10" height="12"></rect><rect x="330" y="320" width="10" height="12"></rect><rect x="55" y="330" width="10" height="12"></rect></g>
</svg>
</div>
<div style="flex: 1 1 420px; min-width: 0">
<div style="font-size: 13px; font-weight: 700; color: var(--goldt)">${v.t.aboutLbl}</div>
<h2 class="serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 12px 0 18px; font-weight: 800">${v.h.aboutH.a} <em style="color: var(--gold)">${v.h.aboutH.b}</em> ${v.h.aboutH.c}</h2>
<p style="font-size: 17px; line-height: 1.7; color: var(--mut); margin: 0 0 24px">${v.t.aboutP}</p>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px 20px; font-size: 15px; font-weight: 600; margin-bottom: 28px">
${v.t.checks.map((c) => html`<span>✓ ${c.x}</span>`)}
</div>
<a class="btn" href="#elaqe" style="display: inline-flex; background: var(--btn); color: var(--btnt); padding: 14px 24px; border-radius: 10px; font-weight: 700; text-decoration: none">${v.t.aboutBtn}</a>
</div>
</div>
</section>

<section id="komanda" style="background: #0B1A4E; color: #fff; padding: clamp(64px,9vw,120px) 20px; overflow: hidden">
<div style="max-width: 1280px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
<img class="rv" src="images/team.jpg" alt=${v.t.photoAlt} style="flex: 1 1 520px; min-width: 0; width: 100%; aspect-ratio: 1376 / 768; object-fit: cover; border-radius: 24px; display: block; box-shadow: 0 24px 60px rgba(0,0,0,.35)" />
<div class="rv" style="flex: 1 1 400px; min-width: 0">
<div style="font-size: 13px; font-weight: 700; color: #F4B942">${v.t.teamLbl}</div>
<h2 class="serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 12px 0 18px; font-weight: 800">${v.h.teamH.a} <em style="color: #F4B942">${v.h.teamH.b}</em></h2>
<p style="font-size: 17px; line-height: 1.7; color: #C9D4EE; margin: 0 0 28px">${v.t.teamP}</p>
<div style="display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; margin-bottom: 26px">
${v.t.stats.map((st) => html`
<div style="background: #15275F; border: 1px solid #2C4185; border-radius: 14px; padding: 16px 18px"><div class="serif" style="font-size: 32px; font-weight: 800; color: #F4B942">${st.v}</div><div style="font-size: 14px; color: #C9D4EE">${st.l}</div></div>
`)}
</div>
<div style="display: flex; flex-wrap: wrap; gap: 10px; font-size: 13px; font-weight: 600">
${v.t.certs.map((ce) => html`<span style="border: 1px dashed #7F92C8; border-radius: 8px; padding: 8px 12px">${ce.x}</span>`)}
</div>
</div>
</div>
</section>

<section id="xidmetler" style="background: var(--bg); padding: clamp(64px,9vw,120px) 20px">
<div style="max-width: 1280px; margin: 0 auto">
<div class="rv" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 16px; margin-bottom: 40px">
<h2 class="serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 0; font-weight: 800">${v.h.servH.a} <em style="color: var(--gold)">${v.h.servH.b}</em></h2>
<p style="margin: 0; max-width: 420px; color: var(--mut); line-height: 1.6">${v.t.servP}</p>
</div>
<div class="rv" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px">
${v.services.map((s) => html`
<div class="card" style="background: var(--card); border: 1px solid var(--line); border-radius: 18px; padding: 28px">
<div style="width: 48px; height: 48px; border-radius: 12px; background: #13235B; color: #F4B942; display: flex; align-items: center; justify-content: center; font-weight: 800">${s.n}</div>
<h3 class="serif" style="font-size: 22px; margin: 18px 0 8px">${s.title}</h3>
<p style="margin: 0; line-height: 1.6; color: var(--mut)">${s.text}</p>
</div>
`)}
</div>
</div>
</section>

<section style="background: var(--bg2); padding: clamp(64px,9vw,120px) 20px">
<div style="max-width: 1280px; margin: 0 auto">
<h2 class="rv serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 0 0 44px; font-weight: 800">${v.h.procH.a} <em style="color: var(--gold)">${v.h.procH.b}</em></h2>
<div class="rv" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px">
${v.steps.map((sp) => html`
<div style="border-top: 4px solid #F4B942; padding-top: 18px">
<div style="font-size: 13px; font-weight: 700; color: var(--goldt)">${sp.lbl}</div>
<h3 class="serif" style="font-size: 22px; margin: 8px 0 8px">${sp.t}</h3>
<p style="margin: 0; line-height: 1.6; color: var(--mut)">${sp.d}</p>
</div>
`)}
</div>
</div>
</section>

<section id="layiheler" style="background: #0B1A4E; color: #fff; padding: clamp(64px,9vw,120px) 20px">
<div style="max-width: 1280px; margin: 0 auto">
<div class="rv" style="display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 20px; margin-bottom: 36px">
<div><h2 class="serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 0 0 8px; font-weight: 800">${v.h.projH.a} <em style="color: #F4B942">${v.h.projH.b}</em></h2>
<p style="margin: 0; font-size: 13px; color: #AFC0E6">${v.t.projNote}</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 8px">
${v.filters.map((f) => html`<button type="button" onClick=${f.pick} style="min-height: 44px; padding: 10px 18px; border-radius: 999px; border: 1px solid #3C4F8E; background: ${f.bg}; color: ${f.fg}; font-weight: 700; cursor: pointer">${f.name}</button>`)}
</div>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px">
${v.projects.map((p) => html`
<div class="card" style="border-radius: 18px; overflow: hidden; background: #15275F; border: 1px solid #263A78">
<div style="height: 210px; position: relative; background: ${p.bg}; display: flex; align-items: flex-end; justify-content: center; gap: 8px; padding: 0 24px">
<div style="width: 64px; height: ${p.h1}; background: ${p.c}; border-radius: 4px 4px 0 0"></div><div style="width: 84px; height: ${p.h2}; background: ${p.c}; border-radius: 4px 4px 0 0"></div><div style="width: 56px; height: ${p.h3}; background: ${p.c}; border-radius: 4px 4px 0 0"></div>
<span style="position: absolute; top: 14px; left: 14px; background: #F4B942; color: #13235B; font-size: 13px; font-weight: 700; padding: 5px 11px; border-radius: 999px">${p.cat}</span>
</div>
<div style="padding: 20px 22px 24px"><h3 class="serif" style="font-size: 20px; margin: 0 0 4px">${v.t.projName}</h3><p style="margin: 0; color: #AFC0E6; font-size: 14px">${v.t.projMeta}</p></div>
</div>
`)}
</div>
</div>
</section>

<section id="smeta" style="padding: clamp(64px,9vw,120px) 20px; background: var(--bg3)">
<div style="max-width: 1280px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 40px; align-items: stretch">
<div class="rv" style="flex: 1 1 520px; min-width: 0">
<div style="font-size: 13px; font-weight: 700; color: var(--goldt)">${v.t.estLbl}</div>
<h2 class="serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 12px 0 14px; font-weight: 800">${v.h.estH.a} <em style="color: var(--gold)">${v.h.estH.b}</em></h2>
<p style="font-size: 17px; line-height: 1.6; color: var(--mut); margin: 0 0 28px">${v.t.estP}</p>
<div style="font-weight: 700; font-size: 14px; margin-bottom: 10px">${v.t.estQ}</div>
<div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 26px">
${v.types.map((ty) => html`<button type="button" onClick=${ty.pick} style="min-height: 44px; padding: 10px 16px; border-radius: 10px; border: 2px solid var(--ink); background: ${ty.bg}; color: ${ty.fg}; font-weight: 700; cursor: pointer">${ty.name}</button>`)}
</div>
<label style="display: block; font-weight: 700; font-size: 14px; margin-bottom: 26px">${v.t.estArea} <span style="color: var(--goldt)">${v.area} m²</span>
<input type="range" min="50" max="3000" step="10" value=${v.area} onInput=${v.setArea} style="display: block; width: 100%; margin-top: 10px; accent-color: #F4B942; height: 32px" /></label>
<div style="font-weight: 700; font-size: 14px; margin-bottom: 10px">${v.t.estFloors}</div>
<div style="display: flex; align-items: center; gap: 14px; margin-bottom: 8px">
<button type="button" onClick=${v.floorDown} aria-label="−" style="width: 44px; height: 44px; border-radius: 10px; border: 2px solid var(--ink); background: var(--card); font-size: 20px; font-weight: 800; color: var(--ink); cursor: pointer">−</button>
<span class="serif" style="font-size: 28px; font-weight: 800; min-width: 32px; text-align: center">${v.floors}</span>
<button type="button" onClick=${v.floorUp} aria-label="+" style="width: 44px; height: 44px; border-radius: 10px; border: 2px solid var(--ink); background: var(--card); font-size: 20px; font-weight: 800; color: var(--ink); cursor: pointer">+</button>
</div>
</div>
<div class="rv" style="flex: 1 1 360px; min-width: 0; background: #13235B; color: #fff; border-radius: 22px; padding: 32px; display: flex; flex-direction: column; border: 1px solid #2C4185">
<div style="font-size: 13px; font-weight: 700; color: #F4B942">${v.t.estYour}</div>
<div class="serif" style="font-size: 30px; font-weight: 800; margin: 8px 0 4px">${v.ptypeName}</div>
<div style="color: #C9D4EE; margin-bottom: 22px">${v.area} m² · ${v.floors} ${v.t.floorWord}</div>
<div style="font-weight: 700; margin-bottom: 10px">${v.t.estInc}</div>
<div style="display: grid; gap: 8px; color: #E4E9F6; margin-bottom: 26px">${v.t.estItems.map((ei) => html`<span>✓ ${ei.x}</span>`)}</div>
<a class="btn" href="#elaqe" onClick=${v.usePlan} style="margin-top: auto; text-align: center; background: #F4B942; color: #13235B; padding: 16px; border-radius: 999px; font-weight: 800; text-decoration: none">${v.t.estBtn}</a>
</div>
</div>
</section>

<section style="background: var(--bg); padding: clamp(64px,9vw,120px) 20px">
<div style="max-width: 860px; margin: 0 auto">
<h2 class="rv serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 0 0 32px; font-weight: 800; text-align: center">${v.h.faqH.a} <em style="color: var(--gold)">${v.h.faqH.b}</em></h2>
${v.faqs.map((q) => html`
<div style="border-bottom: 1px solid var(--line)">
<button type="button" onClick=${q.toggle} aria-expanded=${q.open} style="width: 100%; min-height: 64px; display: flex; justify-content: space-between; align-items: center; gap: 16px; background: none; border: 0; padding: 18px 0; text-align: left; font: inherit; font-size: 18px; font-weight: 700; color: var(--ink); cursor: pointer">${q.q}<span style="flex: none; width: 32px; height: 32px; border-radius: 50%; background: ${q.bg}; color: #13235B; display: flex; align-items: center; justify-content: center">${q.sign}</span></button>
${q.open ? html`<p style="margin: 0 0 20px; line-height: 1.7; color: var(--mut)">${q.a}</p>` : null}
</div>
`)}
</div>
</section>

<section id="elaqe" style="background: #0E1F57; color: #fff; padding: clamp(64px,9vw,120px) 20px; border-top: 1px solid #22356F">
<div class="rv" style="max-width: 1280px; margin: 0 auto; display: flex; flex-wrap: wrap; gap: 48px">
<div style="flex: 1 1 340px; min-width: 0">
<h2 class="serif" style="font-size: clamp(34px,4vw,52px); line-height: 1.06; margin: 0 0 16px; font-weight: 800">${v.h.contH.a} <em style="color: #F4B942">${v.h.contH.b}</em></h2>
<p style="font-size: 17px; line-height: 1.7; color: #C9D4EE; margin: 0 0 30px">${v.t.contP}</p>
<div style="display: grid; gap: 18px; font-size: 16px">
${v.contInfo.map((ci) => html`<div><div style="font-size: 13px; font-weight: 700; color: #F4B942; margin-bottom: 2px">${ci.l}</div>${ci.items.map((it) => html`<div><a href=${it.href} style="color: #FFFFFF; text-decoration: none; font-weight: 600; display: inline-block; padding: 3px 0">${it.v}</a></div>`)}</div>`)}
</div>
</div>
<div style="flex: 1 1 480px; min-width: 0; background: #15275F; border: 1px solid #2C4185; border-radius: 20px; padding: clamp(22px,4vw,36px)">
${v.sent ? html`
<div style="text-align: center; padding: 48px 10px">
<div class="serif" style="font-size: 30px; font-weight: 800; margin-bottom: 8px">${v.t.thanksT}</div>
<p style="margin: 0 0 22px; color: #C9D4EE">${v.t.thanksD}</p>
<button type="button" onClick=${v.reset} style="min-height: 44px; padding: 10px 20px; border-radius: 10px; border: 1px solid #F4B942; background: none; color: #F4B942; font-weight: 700; cursor: pointer">${v.t.newReq}</button>
</div>
` : null}
${v.notSent ? html`
<form onSubmit=${v.submit} style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px">
<input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position: absolute; left: -9999px; width: 1px; height: 1px" />
<label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; color: #C9D4EE">${v.t.fName}<input required name="Ad, soyad" autocomplete="name" placeholder=${v.t.fNamePh} style="padding: 13px 14px; border-radius: 10px; border: 1px solid #2C4185; background: #0E1F57; color: #fff" /></label>
<label style="display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; color: #C9D4EE">${v.t.fPhone}<input required type="tel" name="Telefon" autocomplete="tel" placeholder="+994" style="padding: 13px 14px; border-radius: 10px; border: 1px solid #2C4185; background: #0E1F57; color: #fff" /></label>
<label style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; color: #C9D4EE">${v.t.fType}<select name="Layihə növü" style="padding: 13px 14px; border-radius: 10px; border: 1px solid #2C4185; background: #0E1F57; color: #fff">${v.t.typeNames.map((o) => html`<option>${o.x}</option>`)}</select></label>
<label style="grid-column: 1 / -1; display: flex; flex-direction: column; gap: 6px; font-size: 13px; font-weight: 700; color: #C9D4EE">${v.t.fMsg}<textarea name="Mesaj" rows="4" placeholder=${v.t.fMsgPh} value=${v.msg} onInput=${v.setMsg} style="padding: 13px 14px; border-radius: 10px; border: 1px solid #2C4185; background: #0E1F57; color: #fff; resize: vertical"></textarea></label>
${v.sendErr ? html`<p role="alert" style="grid-column: 1 / -1; margin: 0; padding: 12px 14px; border-radius: 10px; background: rgba(232,71,106,.16); border: 1px solid #E8476A; color: #FFD5DE; line-height: 1.5">${v.t.sendErrT}</p>` : null}
<button class="btn" type="submit" style="grid-column: 1 / -1; min-height: 52px; border: 0; border-radius: 999px; background: #F4B942; color: #13235B; font-weight: 800; font-size: 16px; cursor: pointer; opacity: ${v.sendOp}">${v.sendLabel}</button>
<p style="grid-column: 1 / -1; margin: 0; font-size: 13px; line-height: 1.5; color: #AFC0E6; text-align: center">${v.t.privacy}</p>
</form>
` : null}
</div>
</div>
</section>

<footer style="background: #0B1A4E; color: #C9D4EE; padding: 48px 20px 28px">
<div style="max-width: 1280px; margin: 0 auto; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 24px">
<div style="background: #fff; border-radius: 14px; padding: 8px 16px"><img src="images/logo.png" alt="SS İnşaat" style="height: 60px; width: auto; display: block" /></div>
<nav style="display: flex; flex-wrap: wrap; gap: 10px 24px"><a href="#haqqimizda" style="color: #fff; text-decoration: none">${v.t.nAbout}</a><a href="#xidmetler" style="color: #fff; text-decoration: none">${v.t.nServ}</a><a href="#layiheler" style="color: #fff; text-decoration: none">${v.t.nProj}</a><a href="#elaqe" style="color: #fff; text-decoration: none">${v.t.nCont}</a></nav>
</div>
<p style="max-width: 1280px; margin: 28px auto 0; padding-top: 20px; border-top: 1px solid rgba(255,255,255,.14); font-size: 14px">${v.t.copy}</p>
</footer>

${v.cbOpen ? html`
<div class="cbcard" role="dialog" aria-label=${v.t.cbTitle} style="position: fixed; left: 18px; bottom: 18px; z-index: 35; width: min(340px, calc(100vw - 104px)); background: var(--card); color: var(--ink); border: 1px solid var(--line); border-radius: 18px; box-shadow: 0 22px 55px rgba(0,0,0,.32); padding: 20px 20px 18px">
<button type="button" onClick=${v.cbClose} aria-label=${v.t.cbClose} style="position: absolute; top: 6px; right: 6px; width: 44px; height: 44px; border: 0; background: none; color: var(--mut); font-size: 22px; line-height: 1; cursor: pointer">×</button>
<div style="display: flex; align-items: center; gap: 10px; margin-bottom: 6px; padding-right: 30px"><span style="flex: none; width: 36px; height: 36px; border-radius: 50%; background: #F4B942; display: flex; align-items: center; justify-content: center"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#13235B" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"></path></svg></span><div class="serif" style="font-size: 22px; font-weight: 800; line-height: 1.15">${v.t.cbTitle}</div></div>
${v.cbDone ? html`<p style="margin: 8px 0 2px; line-height: 1.55; color: var(--mut)">${v.t.cbThanks}</p>` : null}
${v.cbForm ? html`
<p style="margin: 0 0 12px; font-size: 14px; line-height: 1.5; color: var(--mut)">${v.t.cbDesc}</p>
<form onSubmit=${v.cbSubmit} style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 10px">
<input type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true" style="position: absolute; left: -9999px; width: 1px; height: 1px" />
<label style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; font-size: 13px; font-weight: 700">${v.t.fName}<input name="Ad" autocomplete="name" placeholder=${v.t.fNamePh} style="width: 100%; min-width: 0; padding: 11px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); color: var(--ink)" /></label>
<label style="display: grid; grid-template-columns: minmax(0, 1fr); gap: 4px; font-size: 13px; font-weight: 700">${v.t.fPhone}<input required type="tel" name="Telefon" autocomplete="tel" placeholder="+994" style="width: 100%; min-width: 0; padding: 11px 12px; border-radius: 10px; border: 1px solid var(--line); background: var(--bg); color: var(--ink)" /></label>
${v.cbErr ? html`<p role="alert" style="margin: 0; font-size: 13px; line-height: 1.45; color: #E8476A">${v.t.sendErrT}</p>` : null}
<button class="btn" type="submit" style="min-height: 48px; border: 0; border-radius: 999px; background: #F4B942; color: #13235B; font-weight: 800; font-size: 15px; cursor: pointer; opacity: ${v.cbOp}">${v.cbLabel}</button>
<p style="margin: 0; font-size: 13px; line-height: 1.4; color: var(--mut); text-align: center">${v.t.privacy}</p>
</form>
` : null}
</div>
` : null}

<div style="position: fixed; right: 18px; bottom: 18px; z-index: 30; display: flex; flex-direction: column; align-items: center; gap: 10px">
${v.showTop ? html`<button type="button" class="btn" onClick=${v.goTop} aria-label=${v.t.topLbl} style="width: 48px; height: 48px; border-radius: 50%; border: 2px solid #F4B942; background: #13235B; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 8px 20px rgba(0,0,0,.25)"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F4B942" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"></path></svg></button>` : null}
<a class="btn" href=${v.waHref} aria-label="WhatsApp" style="width: 56px; height: 56px; border-radius: 50%; background: #25D366; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px rgba(0,0,0,.25)"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 21l1.6-4.6A8.5 8.5 0 1112 20.5a8.4 8.4 0 01-4.3-1.2z"></path><path d="M9 9.5c.3 2 2 3.8 4.5 4.6l1.2-1.2 1.8.8-.4 1.6c-3.6.4-7.6-3-7.6-6.8l1.5-.6.8 1.8z" fill="#fff" stroke-width="1"></path></svg></a>
<a class="btn" href="tel:+994706555554" aria-label=${v.t.callLbl} style="width: 56px; height: 56px; border-radius: 50%; background: #F4B942; display: flex; align-items: center; justify-content: center; box-shadow: 0 8px 20px rgba(0,0,0,.25)"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#13235B" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M5 3h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 5a2 2 0 012-2z"></path></svg></a>
</div>

</div>`;
  }
}

render(html`<${SSApp} />`, document.getElementById('app'));
