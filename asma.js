/* DARAJA «99 имён Аллаха» — draft, visible to admins only. Daily deck: review → new names → mini-test; +5 when all three steps are done. */
(()=>{
const H=window.ASH,{esc,haptic,toast,sfx,save,render,sheetIn,getDay,today,addD}=H,S=H.S,li=H.li;
/* [arabic, ru reading, latin reading, ru, az, en, ru meaning, az meaning, en meaning] */
const N=[
['الرَّحْمٰنُ','ар-Рахман','ar-Rahman','Милостивый','Mərhəmətli','The Most Gracious','Его милость объемлет всё сущее в этом мире','Mərhəməti bu dünyada hər şeyi əhatə edir','His mercy embraces everything in this world'],
['الرَّحِيمُ','ар-Рахим','ar-Rahim','Милующий','Rəhmli','The Most Merciful','Особо милует верующих, особенно в Последней жизни','Möminlərə xüsusilə axirətdə rəhm edir','Especially merciful to the believers, above all in the Hereafter'],
['الْمَلِكُ','аль-Малик','al-Malik','Царь','Hökmdar','The King','Истинный Властелин всего, Его власть не кончается','Hər şeyin həqiqi Hökmdarı, hakimiyyəti sonsuzdur','The true Sovereign of all, His rule never ends'],
['الْقُدُّوسُ','аль-Куддус','al-Quddus','Пречистый','Müqəddəs','The Most Holy','Чист от любых недостатков и всего, что Ему не подобает','Hər nöqsandan və Ona yaraşmayan hər şeydən pakdır','Free of every flaw and of all that does not befit Him'],
['السَّلَامُ','ас-Салям','as-Salam','Мир, Дарующий мир','Salamat verən','The Source of Peace','Свободен от изъянов и дарует мир и безопасность','Nöqsansızdır, salamatlıq və əmin-amanlıq verir','Flawless, the giver of peace and safety'],
['الْمُؤْمِنُ','аль-Му’мин','al-Mu’min','Дарующий безопасность','Əmin edən','The Granter of Security','Даёт защиту и подтверждает истину','Qoruyur və həqiqəti təsdiq edir','Gives security and confirms the truth'],
['الْمُهَيْمِنُ','аль-Мухаймин','al-Muhaymin','Хранитель','Nəzarət edən','The Guardian','Всё под Его наблюдением и охраной','Hər şey Onun nəzarəti və himayəsindədir','Everything is under His watch and care'],
['الْعَزِيزُ','аль-Азиз','al-Aziz','Могущественный','Qüdrətli','The Almighty','Непобедим, никто не может одолеть Его','Məğlubedilməzdir, heç kim Ona qalib gələ bilməz','Invincible, none can overcome Him'],
['الْجَبَّارُ','аль-Джаббар','al-Jabbar','Всепокоряющий','Qəhr edən','The Compeller','Его воля исполняется; Он исправляет и восполняет','İradəsi yerinə yetir; O, düzəldir və tamamlayır','His will prevails; He mends and restores'],
['الْمُتَكَبِّرُ','аль-Мутакаббир','al-Mutakabbir','Превосходящий','Uca','The Supreme','Величие принадлежит только Ему','Əzəmət yalnız Ona məxsusdur','Greatness belongs to Him alone'],
['الْخَالِقُ','аль-Халик','al-Khaliq','Творец','Yaradan','The Creator','Сотворил всё из небытия','Hər şeyi yoxdan yaratdı','Created everything from nothing'],
['الْبَارِئُ','аль-Бари','al-Bari’','Создатель','Yoxdan var edən','The Maker','Создал творения без изъяна и в соразмерности','Məxluqları nöqsansız və ölçülü yaratdı','Made creation flawless and well-proportioned'],
['الْمُصَوِّرُ','аль-Мусаввир','al-Musawwir','Дающий облик','Surət verən','The Fashioner','Дал каждому творению его облик','Hər məxluqa öz surətini verdi','Gave every creature its form'],
['الْغَفَّارُ','аль-Гаффар','al-Ghaffar','Всепрощающий','Çox bağışlayan','The Ever-Forgiving','Прощает грехи снова и снова','Günahları təkrar-təkrar bağışlayır','Forgives sins again and again'],
['الْقَهَّارُ','аль-Каххар','al-Qahhar','Господствующий','Qalib gələn','The Subduer','Всё покорно Ему','Hər şey Ona boyun əyir','Everything submits to Him'],
['الْوَهَّابُ','аль-Ваххаб','al-Wahhab','Дарующий','Bəxş edən','The Bestower','Дарит без меры и без ответа','Ölçüsüz və əvəzsiz bəxş edir','Gives freely without measure'],
['الرَّزَّاقُ','ар-Раззак','ar-Razzaq','Наделяющий уделом','Ruzi verən','The Provider','Даёт пропитание всем творениям','Bütün məxluqlara ruzi verir','Provides for all creatures'],
['الْفَتَّاحُ','аль-Фаттах','al-Fattah','Открывающий','Açan','The Opener','Открывает двери милости и судит по истине','Rəhmət qapılarını açır və haqla hökm edir','Opens the doors of mercy and judges with truth'],
['الْعَلِيمُ','аль-Алим','al-Alim','Знающий','Bilən','The All-Knowing','Знает всё явное и скрытое','Aşkarı da, gizlini də bilir','Knows the open and the hidden'],
['الْقَابِضُ','аль-Кабид','al-Qabid','Сжимающий','Daraldan','The Withholder','Сокращает удел по Своей мудрости','Hikməti ilə ruzini daraldır','Restricts provision by His wisdom'],
['الْبَاسِطُ','аль-Басит','al-Basit','Расширяющий','Genişləndirən','The Extender','Расширяет удел, кому пожелает','İstədiyinə ruzini genişləndirir','Expands provision for whom He wills'],
['الْخَافِضُ','аль-Хафид','al-Khafid','Принижающий','Alçaldan','The Abaser','Принижает высокомерных','Təkəbbürlüləri alçaldır','Lowers the arrogant'],
['الرَّافِعُ','ар-Рафи','ar-Rafi’','Возвышающий','Yüksəldən','The Exalter','Возвышает верующих','Möminləri yüksəldir','Raises the believers'],
['الْمُعِزُّ','аль-Муизз','al-Mu’izz','Дающий величие','İzzət verən','The Honourer','Дарует честь и силу, кому пожелает','İstədiyinə izzət və güc verir','Gives honour and strength to whom He wills'],
['الْمُذِلُّ','аль-Музилль','al-Mudhill','Унижающий','Zəlil edən','The Humiliator','Унижает, кого пожелает, по справедливости','İstədiyini ədalətlə zəlil edir','Humbles whom He wills, with justice'],
['السَّمِيعُ','ас-Сами','as-Sami’','Слышащий','Eşidən','The All-Hearing','Слышит всё, даже тайный шёпот','Hər şeyi, hətta gizli pıçıltını eşidir','Hears everything, even a secret whisper'],
['الْبَصِيرُ','аль-Басир','al-Basir','Видящий','Görən','The All-Seeing','Видит всё, ничто не скрыто от Него','Hər şeyi görür, Ondan heç nə gizli deyil','Sees everything, nothing is hidden from Him'],
['الْحَكَمُ','аль-Хакам','al-Hakam','Судья','Hakim','The Judge','Его решение окончательно','Onun hökmü qətidir','His judgement is final'],
['الْعَدْلُ','аль-Адль','al-Adl','Справедливый','Ədalətli','The Just','Никого не притесняет','Heç kimə zülm etmir','Wrongs no one'],
['اللَّطِيفُ','аль-Латыф','al-Latif','Добрый, Проницательный','Lütfkar','The Subtle, the Kind','Знает тонкости всего и мягок к рабам','Hər şeyin incəliyini bilir, qullarına lütfkardır','Knows the finest details and is gentle to His servants'],
['الْخَبِيرُ','аль-Хабир','al-Khabir','Сведущий','Xəbərdar','The All-Aware','Ведает о сути всех дел','Bütün işlərin mahiyyətindən xəbərdardır','Aware of the essence of all things'],
['الْحَلِيمُ','аль-Халим','al-Halim','Выдержанный','Həlim','The Forbearing','Не спешит наказывать и даёт время на покаяние','Cəzalandırmağa tələsmir, tövbəyə vaxt verir','Does not hasten punishment, giving time to repent'],
['الْعَظِيمُ','аль-Азим','al-Azim','Великий','Əzəmətli','The Magnificent','Величие Его совершенно','Əzəməti kamildir','His greatness is perfect'],
['الْغَفُورُ','аль-Гафур','al-Ghafur','Прощающий','Bağışlayan','The All-Forgiving','Прощает даже большие грехи кающимся','Tövbə edənlərin böyük günahlarını da bağışlayır','Forgives even great sins of those who repent'],
['الشَّكُورُ','аш-Шакур','ash-Shakur','Благодарный','Qədirbilən','The Appreciative','Щедро вознаграждает даже малое добро','Az yaxşılığı da bol mükafatlandırır','Rewards even a small good deed generously'],
['الْعَلِيُّ','аль-Алий','al-Aliyy','Высочайший','Ən uca','The Most High','Выше всего по сути и достоинству','Zatı və şərəfi ilə hər şeydən ucadır','Above all in essence and rank'],
['الْكَبِيرُ','аль-Кабир','al-Kabir','Большой','Böyük','The Most Great','Больше и величественнее всего','Hər şeydən böyük və əzəmətlidir','Greater than everything'],
['الْحَفِيظُ','аль-Хафиз','al-Hafiz','Хранящий','Qoruyan','The Preserver','Хранит творения и их дела','Məxluqları və onların əməllərini qoruyur','Preserves creation and its deeds'],
['الْمُقِيتُ','аль-Мукит','al-Muqit','Питающий','Qida verən','The Sustainer','Даёт каждому творению то, чем оно живёт','Hər məxluqa yaşadığı qidanı verir','Gives each creature what sustains it'],
['الْحَسِيبُ','аль-Хасиб','al-Hasib','Достаточный','Kifayət edən','The Reckoner','Достаточен для уповающих и ведёт счёт делам','Təvəkkül edənə kifayətdir, əməlləri hesablayır','Sufficient for those who trust Him; He keeps account'],
['الْجَلِيلُ','аль-Джалиль','al-Jalil','Величественный','Cəlal sahibi','The Majestic','Обладатель величия и славы','Əzəmət və şan sahibidir','Possessor of majesty and glory'],
['الْكَرِيمُ','аль-Карим','al-Karim','Щедрый','Kərəmli','The Generous','Даёт больше, чем просят','İstəniləndən çox verir','Gives more than is asked'],
['الرَّقِيبُ','ар-Ракиб','ar-Raqib','Наблюдающий','Nəzarətçi','The Watchful','Следит за каждым делом','Hər əmələ nəzarət edir','Watches over every deed'],
['الْمُجِيبُ','аль-Муджиб','al-Mujib','Отвечающий','Duaları qəbul edən','The Responsive','Отвечает на мольбы просящих','Dua edənlərin dualarını qəbul edir','Answers the prayers of those who call'],
['الْوَاسِعُ','аль-Васи','al-Wasi’','Объемлющий','Geniş','The All-Encompassing','Его милость и знание объемлют всё','Rəhməti və elmi hər şeyi əhatə edir','His mercy and knowledge encompass all'],
['الْحَكِيمُ','аль-Хаким','al-Hakim','Мудрый','Hikmətli','The All-Wise','Во всём, что Он делает, — мудрость','Etdiyi hər şeydə hikmət var','There is wisdom in all He does'],
['الْوَدُودُ','аль-Вадуд','al-Wadud','Любящий','Sevən','The Loving','Любит Своих праведных рабов','Saleh qullarını sevir','Loves His righteous servants'],
['الْمَجِيدُ','аль-Маджи́д','al-Majíd','Славный','Şanlı','The Glorious','Велика Его слава и щедрость','Şanı və kərəmi böyükdür','Great in glory and generosity'],
['الْبَاعِثُ','аль-Баис','al-Ba’ith','Воскрешающий','Dirildən','The Resurrector','Воскресит всех в Судный день','Qiyamət günü hamını diriltəcək','Will raise all on the Day of Judgement'],
['الشَّهِيدُ','аш-Шахид','ash-Shahid','Свидетель','Şahid','The Witness','Свидетель всего, ничто не ускользает от Него','Hər şeyə şahiddir, heç nə Ondan qaçmır','Witness to all, nothing escapes Him'],
['الْحَقُّ','аль-Хакк','al-Haqq','Истина','Haqq','The Truth','Он — Истина, и Его слово истинно','O, Haqdır və sözü haqdır','He is the Truth and His word is true'],
['الْوَكِيلُ','аль-Вакиль','al-Wakil','Попечитель','Vəkil','The Trustee','На Него можно положиться во всём','Hər işdə Ona güvənmək olar','One can rely on Him in everything'],
['الْقَوِيُّ','аль-Кавий','al-Qawiyy','Сильный','Güclü','The Strong','Его сила совершенна','Gücü kamildir','His strength is perfect'],
['الْمَتِينُ','аль-Матин','al-Matin','Крепкий','Möhkəm','The Firm','Его сила не ослабевает','Gücü zəifləmir','His strength never weakens'],
['الْوَلِيُّ','аль-Валий','al-Waliyy','Покровитель','Himayədar','The Protecting Friend','Покровительствует верующим','Möminlərə himayədarlıq edir','Protects and befriends the believers'],
['الْحَمِيدُ','аль-Хамид','al-Hamid','Достохвальный','Həmdə layiq','The Praiseworthy','Достоин всякой хвалы','Hər cür həmdə layiqdir','Worthy of all praise'],
['الْمُحْصِي','аль-Мухси','al-Muhsi','Исчисляющий','Sayan','The Counter','Знает число всего','Hər şeyin sayını bilir','Knows the count of all things'],
['الْمُبْدِئُ','аль-Мубди','al-Mubdi’','Начинающий','Başlayan','The Originator','Начал творение впервые','Yaradılışı ilk dəfə başladı','Began creation the first time'],
['الْمُعِيدُ','аль-Муид','al-Mu’id','Возвращающий','Qaytaran','The Restorer','Вернёт творения к жизни после смерти','Məxluqları ölümdən sonra həyata qaytaracaq','Will restore creation to life after death'],
['الْمُحْيِي','аль-Мухйи','al-Muhyi','Оживляющий','Həyat verən','The Giver of Life','Даёт жизнь','Həyat verir','Gives life'],
['الْمُمِيتُ','аль-Мумит','al-Mumit','Умерщвляющий','Öldürən','The Bringer of Death','Даёт смерть, когда приходит срок','Əcəl gələndə ölüm verir','Brings death when the term comes'],
['الْحَيُّ','аль-Хайй','al-Hayy','Живой','Diri','The Ever-Living','Вечно Живой, не умирает','Əbədi Diridir, ölməz','Ever-Living, never dies'],
['الْقَيُّومُ','аль-Каййум','al-Qayyum','Вседержитель','Hər şeyi idarə edən','The Self-Subsisting','Существует Сам и держит всё сущее','Özü ilə qaimdir, hər şeyi idarə edir','Self-subsisting, sustaining all that exists'],
['الْوَاجِدُ','аль-Ваджид','al-Wajid','Находящий','Tapan','The Finder','У Него есть всё, Он ни в чём не нуждается','Hər şey Ondadır, heç nəyə ehtiyacı yoxdur','Has everything, lacks nothing'],
['الْمَاجِدُ','аль-Ма́джид','al-Májid','Благородный','Şərəfli','The Noble','Велик Своим благородством','Şərəfi böyükdür','Great in nobility'],
['الْوَاحِدُ','аль-Вахид','al-Wahid','Единственный','Tək','The One','Один, нет у Него сотоварищей','Təkdir, şəriki yoxdur','One, without partner'],
['الْأَحَدُ','аль-Ахад','al-Ahad','Единый','Yeganə','The Unique','Един и неделим, нет подобного Ему','Yeganədir, Ona bənzər yoxdur','Unique, none is like Him'],
['الصَّمَدُ','ас-Самад','as-Samad','Самодостаточный','Möhtac olmayan','The Eternal Refuge','Все нуждаются в Нём, а Он ни в ком','Hamı Ona möhtacdır, O isə heç kimə','All need Him and He needs none'],
['الْقَادِرُ','аль-Кадир','al-Qadir','Могущий','Qadir','The Able','Способен на всё','Hər şeyə qadirdir','Able to do all things'],
['الْمُقْتَدِرُ','аль-Муктадир','al-Muqtadir','Всемогущий','Hər şeyə qadir','The All-Powerful','Его могущество совершенно','Qüdrəti kamildir','His power is complete'],
['الْمُقَدِّمُ','аль-Мукаддим','al-Muqaddim','Приближающий','Önə çəkən','The Expediter','Выдвигает вперёд, кого пожелает','İstədiyini önə çəkir','Brings forward whom He wills'],
['الْمُؤَخِّرُ','аль-Муаххир','al-Mu’akhkhir','Отдаляющий','Geri qoyan','The Delayer','Отодвигает, кого пожелает','İstədiyini geri qoyur','Puts back whom He wills'],
['الْأَوَّلُ','аль-Авваль','al-Awwal','Первый','Əvvəl','The First','Был прежде всего, без начала','Hər şeydən əvvəl olub, başlanğıcı yoxdur','Before everything, without beginning'],
['الْآخِرُ','аль-Ахир','al-Akhir','Последний','Axır','The Last','Останется после всего, без конца','Hər şeydən sonra qalacaq, sonu yoxdur','Remains after everything, without end'],
['الظَّاهِرُ','аз-Захир','az-Zahir','Явный','Aşkar','The Manifest','Выше всего; Его знамения видны всюду','Hər şeydən ucadır, ayələri hər yerdə görünür','Above all; His signs are seen everywhere'],
['الْبَاطِنُ','аль-Батин','al-Batin','Скрытый','Gizli','The Hidden','Ближе всего и знает сокровенное','Hər şeydən yaxındır, gizlini bilir','Nearest of all and knows the hidden'],
['الْوَالِي','аль-Вали','al-Wali','Правитель','İdarə edən','The Governor','Управляет всеми делами творений','Məxluqların bütün işlərini idarə edir','Governs all affairs of creation'],
['الْمُتَعَالِي','аль-Мутаали','al-Muta’ali','Возвышенный','Ali','The Most Exalted','Возвышен над всем, что о Нём говорят неподобающего','Haqqında deyilən yaraşmayan hər şeydən ucadır','Exalted above all that is wrongly said of Him'],
['الْبَرُّ','аль-Барр','al-Barr','Благостный','Yaxşılıq edən','The Source of Goodness','Делает добро Своим рабам','Qullarına yaxşılıq edir','Does good to His servants'],
['التَّوَّابُ','ат-Тавваб','at-Tawwab','Принимающий покаяние','Tövbələri qəbul edən','The Accepter of Repentance','Снова и снова принимает покаяние','Tövbəni təkrar-təkrar qəbul edir','Accepts repentance again and again'],
['الْمُنْتَقِمُ','аль-Мунтаким','al-Muntaqim','Воздающий','İntiqam alan','The Avenger','Справедливо наказывает упорствующих в зле','Pislikdə israr edənləri ədalətlə cəzalandırır','Justly punishes those who persist in evil'],
['الْعَفُوُّ','аль-Афувв','al-Afuww','Снисходительный','Əfv edən','The Pardoner','Стирает грехи, будто их не было','Günahları heç olmamış kimi silir','Erases sins as if they never were'],
['الرَّءُوفُ','ар-Рауф','ar-Ra’uf','Сострадательный','Şəfqətli','The Most Kind','Его сострадание к рабам безгранично','Qullarına şəfqəti sonsuzdur','His compassion for His servants is boundless'],
['مَالِكُ الْمُلْكِ','Малик аль-Мульк','Malik al-Mulk','Владыка царства','Mülkün sahibi','Owner of Sovereignty','Всё царство принадлежит Ему','Bütün mülk Ona məxsusdur','All dominion belongs to Him'],
['ذُو الْجَلَالِ وَالْإِكْرَامِ','Зуль-Джаляли валь-Икрам','Dhul-Jalali wal-Ikram','Обладатель величия и щедрости','Cəlal və ikram sahibi','Lord of Majesty and Honour','Ему принадлежат величие и щедрость','Əzəmət və kərəm Ona məxsusdur','Majesty and generosity belong to Him'],
['الْمُقْسِطُ','аль-Муксит','al-Muqsit','Беспристрастный','Ədalət edən','The Equitable','Судит по справедливости','Ədalətlə hökm edir','Judges with fairness'],
['الْجَامِعُ','аль-Джами','al-Jami’','Собирающий','Toplayan','The Gatherer','Соберёт всех в Судный день','Qiyamət günü hamını toplayacaq','Will gather all on the Day of Judgement'],
['الْغَنِيُّ','аль-Ганий','al-Ghaniyy','Богатый','Zəngin','The Self-Sufficient','Ни в чём не нуждается','Heç nəyə ehtiyacı yoxdur','In need of nothing'],
['الْمُغْنِي','аль-Мугни','al-Mughni','Обогащающий','Zəngin edən','The Enricher','Даёт богатство, кому пожелает','İstədiyini zəngin edir','Enriches whom He wills'],
['الْمَانِعُ','аль-Мани','al-Mani’','Удерживающий','Mane olan','The Preventer','Удерживает то, что по Его мудрости не должно быть','Hikmətinə görə olmamalı olanı saxlayır','Withholds what by His wisdom should not be'],
['الضَّارُّ','ад-Дарр','ad-Darr','Посылающий испытание','Zərər verən','The Distresser','Посылает беду, кому пожелает, по мудрости','İstədiyinə hikmətlə bəla göndərir','Sends hardship by His wisdom'],
['النَّافِعُ','ан-Нафи','an-Nafi’','Дающий пользу','Fayda verən','The Benefactor','Польза приходит только от Него','Fayda yalnız Ondandır','All benefit comes only from Him'],
['النُّورُ','ан-Нур','an-Nur','Свет','Nur','The Light','Свет небес и земли','Göylərin və yerin nurudur','The Light of the heavens and the earth'],
['الْهَادِي','аль-Хади','al-Hadi','Ведущий прямым путём','Doğru yola yönəldən','The Guide','Ведёт к истине, кого пожелает','İstədiyini haqqa yönəldir','Guides to the truth whom He wills'],
['الْبَدِيعُ','аль-Бади','al-Badi’','Создатель без образца','Bənzərsiz yaradan','The Incomparable Originator','Создал небеса и землю без прежнего образца','Göyləri və yeri nümunəsiz yaratdı','Created the heavens and earth without precedent'],
['الْبَاقِي','аль-Баки','al-Baqi','Вечный','Baqi','The Everlasting','Вечен, тогда как всё исчезнет','Hər şey yox olsa da, O, əbədidir','Everlasting while all else perishes'],
['الْوَارِثُ','аль-Варис','al-Warith','Наследующий','Varis','The Inheritor','Останется, когда всё исчезнет, и всё вернётся к Нему','Hər şey yox olanda qalacaq, hər şey Ona qayıdacaq','Remains when all is gone, all returns to Him'],
['الرَّشِيدُ','ар-Рашид','ar-Rashid','Направляющий','Doğru yolu göstərən','The Guide to the Right Path','Направляет к верному пути','Doğru yola yönəldir','Directs to the right way'],
['الصَّبُورُ','ас-Сабур','as-Sabur','Терпеливый','Səbirli','The Patient','Не спешит наказывать ослушников','Asiləri cəzalandırmağa tələsmir','Does not hasten to punish the disobedient']];
const T={ru:{t:'99 имён Аллаха',all:'Все имена ›',lrn:'выучено',rev:'повторить',days:'дней подряд',today:'Сегодня',s1:'Повторение',s2:'Новые имена',s3:'Мини-тест',go:'Продолжить',start:'Начать день',doneD:'✓ На сегодня всё',pts:'+5 баллов, когда пройдены все 3 шага дня',grid:'Сетка 99',ser:'Серия',dn:'дн.',of:'из',know:'Запомнил →',show:'Показать смысл',tap:'нажмите, чтобы увидеть смысл',yes:'Помню',no:'Не помню',yesN:'Помню → через 3, 7, 30 дней · Не помню → завтра снова',qT:'Что означает это имя?',qN:'Какое имя означает «{t}»?',q:'Вопрос',qq:'вопросов',qA:'Послушайте и выберите имя',allT:'Все 99 имён (проверка)',allS:'Видно только админам. Нажмите 🔊, чтобы послушать, или строку — чтобы открыть имя.',res:'День выполнен',mash:'Машаллах!',err:'Ошибки',errN:'Завтра будут в повторении',ok:'Готово',st:'Статус',st0:'Учу',st1:'Выучено',nx:'Следующий повтор',inD:'через {n} дн.',now:'сегодня',mean:'Смысл',legend:['выучено','учу','повторить'],pause:'Сначала повторим выученное — новые имена после повторения',fin:'Знаток 99 имён',finS:'Вы выучили все 99 имён Аллаха',mnt:'Повтор по кругу: 9 имён в день',empty:'Нет имён на повторение',nw0:'Новых имён сегодня нет',locked:'Это имя ещё не открыто',dr:'Черновик · видно только админам'},
az:{t:'Allahın 99 adı',all:'Bütün adlar ›',lrn:'öyrənilib',rev:'təkrar',days:'gün ardıcıl',today:'Bu gün',s1:'Təkrar',s2:'Yeni adlar',s3:'Mini-test',go:'Davam et',start:'Günə başla',doneD:'✓ Bu günlük hamısı',pts:'Günün 3 addımı bitəndə +5 xal',grid:'99 xana',ser:'Seriya',dn:'gün',of:'/',know:'Yadda saxladım →',show:'Mənasını göstər',tap:'mənasını görmək üçün toxunun',yes:'Xatırlayıram',no:'Xatırlamıram',yesN:'Xatırlayıram → 3, 7, 30 gündən sonra · Xatırlamıram → sabah yenə',qT:'Bu adın mənası nədir?',qN:'Hansı ad «{t}» deməkdir?',q:'Sual',qq:'sual',qA:'Dinləyin və adı seçin',allT:'Bütün 99 ad (yoxlama)',allS:'Yalnız adminlər görür. Dinləmək üçün 🔊, adı açmaq üçün sətrə toxunun.',res:'Gün tamamlandı',mash:'Maşallah!',err:'Səhvlər',errN:'Sabah təkrarda olacaq',ok:'Hazır',st:'Status',st0:'Öyrənirəm',st1:'Öyrənilib',nx:'Növbəti təkrar',inD:'{n} gündən sonra',now:'bu gün',mean:'Mənası',legend:['öyrənilib','öyrənirəm','təkrar'],pause:'Əvvəlcə öyrəndiklərimizi təkrarlayaq — yeni adlar sonra',fin:'99 adın bilicisi',finS:'Allahın 99 adının hamısını öyrəndiniz',mnt:'Dairəvi təkrar: gündə 9 ad',empty:'Təkrar üçün ad yoxdur',nw0:'Bu gün yeni ad yoxdur',locked:'Bu ad hələ açılmayıb',dr:'Qaralama · yalnız adminlər görür'},
en:{t:'99 Names of Allah',all:'All names ›',lrn:'learned',rev:'to review',days:'day streak',today:'Today',s1:'Review',s2:'New names',s3:'Mini-test',go:'Continue',start:'Start the day',doneD:'✓ All done for today',pts:'+5 points when all 3 steps of the day are done',grid:'Grid 99',ser:'Streak',dn:'d',of:'of',know:'Got it →',show:'Show meaning',tap:'tap to see the meaning',yes:'I remember',no:'I forgot',yesN:'Remember → in 3, 7, 30 days · Forgot → again tomorrow',qT:'What does this name mean?',qN:'Which name means “{t}”?',q:'Question',qq:'questions',qA:'Listen and choose the name',allT:'All 99 names (review)',allS:'Admins only. Tap 🔊 to listen or a row to open the name.',res:'Day complete',mash:'MashaAllah!',err:'Mistakes',errN:'They will be in tomorrow’s review',ok:'Done',st:'Status',st0:'Learning',st1:'Learned',nx:'Next review',inD:'in {n} d',now:'today',mean:'Meaning',legend:['learned','learning','review'],pause:'Let’s review first — new names after the review',fin:'Knower of the 99 Names',finS:'You have learned all 99 Names of Allah',mnt:'Review in a cycle: 9 names a day',empty:'Nothing to review',nw0:'No new names today',locked:'This name is not open yet',dr:'Draft · admins only'}};
const L=()=>T[S().lang]||T.ru,ln=()=>li(),rd=i=>N[i][ln()===0?1:2],tr=i=>N[i][3+ln()],mn=i=>N[i][6+ln()];
const IV={2:3,3:7,4:30,5:30},NEW=5,CAP=15,MNT=9;
function st(){const s=S();if(!s.asm)s.asm={b:{},nx:0,str:0,last:'',cy:0,day:null};return s.asm}
const learned=()=>{const b=st().b;return Object.keys(b).filter(k=>b[k][0]>=2).length};
const dueList=()=>{const b=st().b,d=today();return Object.keys(b).map(Number).filter(k=>b[k][1]<=d).sort((x,y)=>{const bx=st().b[x][1],by=st().b[y][1];return bx<by?-1:bx>by?1:x-y})};
const mnt=()=>st().nx>=99&&learned()>=99;
function plan(){const a=st(),d=today();if(a.day&&a.day.d===d)return a.day;
  let rv,nw=[];if(mnt()){rv=[];for(let k=0;k<MNT;k++)rv.push((a.cy+k)%99)}
  else{const du=dueList();rv=du.slice(0,20);if(a.nx<99&&du.length<=CAP)for(let k=a.nx;k<Math.min(99,a.nx+NEW);k++)nw.push(k)}
  a.day={d,rv,nw,r:rv.length?0:1,n:nw.length?0:1,t:0,er:[],ok:0,qs:null};save();return a.day}
const dayDone=()=>{const p=st().day;return !!(p&&p.d===today()&&p.r&&p.n&&p.t)};
function card(){const a=st(),p=plan(),l=L(),n=learned(),du=dueList().length;
  const av=[0,1,2].map(k=>`<span class="krav asav" style="background:${['#1C3F94','#2F6BFF','#B8862A','#3A7D5C'][k]}">${N[k][0].replace(/[\u064B-\u0652\u0670]/g,'').replace(/^ال/,'')}</span>`).join('');
  return `<section class="card krc asc"><div class="hd"><h2 class="u-fs20px h2">${l.t}</h2><button class="krlk" data-a="asm">${l.all}</button></div>
  <button class="krst" data-a="asm"><span class="krsk">${av}<i>+96</i></span><span class="mut sm">${l.lrn}: ${n} ${l.of} 99</span></button>
  <div class="krgo"><button class="krgb" data-a="asgo" aria-label="${l.go}"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></button><button class="krgt" data-a="asgo"><b>${dayDone()?l.doneD:l.start}</b><small>${mnt()?l.mnt:`${l.s1} ${p.rv.length} · ${l.s2.toLowerCase()} ${p.nw.length} · ${l.s3.toLowerCase()}`}</small></button></div>
  <div class="krch"><button data-a="asm"><i>▦</i><span><b>${l.grid}</b><small>${n} / 99</small></span></button><button data-a="asm"><i>★</i><span><b>${l.ser}</b><small>🔥 ${a.str&&(a.last===today()||a.last===addD(today(),-1))?a.str:0} ${l.dn}</small></span></button></div>
  <p class="mut sm rqcn">${l.pts}${du>CAP?' · '+l.pause:''}<br><span style="color:var(--goldD)">${l.dr}</span></p></section>`}
let V=null,TM=0;
const arm=()=>{clearTimeout(TM);TM=setTimeout(()=>document.querySelectorAll('.asw [data-lk]').forEach(b=>{b.disabled=false;b.removeAttribute('data-lk')}),1500)};
const hd=(t)=>`<div class="krhd asw"><button class="zx" data-a="${V&&V.v!=='home'?(V.from==='all'?'asall':'asm'):'close'}" aria-label="back">${V&&V.v!=='home'?'‹':'✕'}</button><h2 class="h2">${t}</h2><span></span></div>`;
function home(){V={v:'home'};const a=st(),p=plan(),l=L(),n=learned(),b=a.b,d=today(),dn=dayDone();
  const stp=(k,lb,sub,on)=>`<button class="asst" data-a="asstep" data-v="${k}" ${on?'':'disabled'}><span class="asck ${p[k]?'ok':on?'cur':''}">${p[k]?'✓':{r:1,n:2,t:3}[k]}</span><span><b>${lb}</b><small class="mut">${sub}</small></span></button>`;
  const cur=!p.r?'r':!p.n?'n':!p.t?'t':'';
  let g='';for(let i=0;i<99;i++){const x=b[i],c=x?(x[0]>=2?'g':'c'):'',r=x&&x[1]<=d?' r':'';g+=`<button class="${c}${r}" data-a="asn" data-v="${i}">${i+1}</button>`}
  sheetIn(hd(l.t)+`<div class="asw">
  <div class="asstat"><div><b>${n}</b><small>${l.lrn}</small></div><div><b style="color:#E8A33A">${dueList().length}</b><small>${l.rev}</small></div><div><b>🔥${a.str&&(a.last===d||a.last===addD(d,-1))?a.str:0}</b><small>${l.days}</small></div></div>
  ${n>=99?`<div class="asfin"><div class="asmed">99</div><b>${l.fin}</b><small class="mut">${l.finS}</small></div>`:''}
  <div class="ascard"><p class="aslb">${l.today}</p>
  ${stp('r',l.s1,mnt()?l.mnt:p.rv.length?p.rv.length+' · '+p.rv.slice(0,3).map(rd).join(', '):l.empty,cur==='r')}
  ${stp('n',l.s2,p.nw.length?`${p.nw[0]+1}–${p.nw[p.nw.length-1]+1}`:(dueList().length>CAP?l.pause:l.nw0),cur==='n')}
  ${stp('t',l.s3,Math.min(mnt()?5:8,new Set([...p.nw,...p.rv,...Object.keys(b).map(Number)]).size||(mnt()?5:8))+' '+l.qq,cur==='t')}
  ${dn?`<p class="asok">${l.doneD} · +5</p>`:`<button class="btn" data-a="asstep" data-v="${cur}">${l.go}</button>`}</div>
  <div class="ascard"><div class="asg">${g}</div><p class="mut sm" style="margin:8px 0 0"><span style="color:var(--gold)">■</span> ${l.legend[0]} · <span style="color:#2F6BFF">■</span> ${l.legend[1]} · <span style="color:#E8A33A">□</span> ${l.legend[2]}</p></div>
  <p class="mut sm" style="text-align:center">${l.pts}</p>${H.adm&&H.adm()?`<button class="btn" data-a="asall" style="background:var(--card2);color:inherit;box-shadow:none;border:1px solid var(--bd)">${l.allT}</button>`:''}</div>`)}
const AUD=new Audio();AUD.preload='auto';function play(i){try{AUD.src='an99/'+String(i+1).padStart(2,'0')+(i===66?'a':'')+'.mp3';AUD.currentTime=0;AUD.play().catch(()=>{})}catch(_){}}
const pb=i=>`<span class="asplay" role="button" data-a="asplay" data-v="${i}" aria-label="play">🔊</span>`;
function name(i,sub){const l=L();return `<div class="asar">${N[i][0]}</div><div class="asrd">${esc(rd(i))}</div>${pb(i)}${sub||''}`}
function learn(){const p=plan(),l=L(),k=V.i,i=p.nw[k];if(i==null||p.n){home();return}
  sheetIn(hd(`${l.s2} · ${k+1}/${p.nw.length}`)+`<div class="asw"><div class="asfl back"><small class="mut">№${i+1}</small>${name(i,`<div class="astr">${esc(tr(i))}</div><p class="aslb" style="margin-top:14px">${l.mean}</p><p class="asmn">${esc(mn(i))}</p>`)}</div>
  <button class="btn" data-a="asknow" data-lk disabled>${l.know}</button></div>`);arm();play(i)}
function review(){const p=plan(),l=L(),k=V.i,i=p.rv[k],f=V.f;if(i==null||p.r){home();return}
  sheetIn(hd(`${l.s1} · ${k+1}/${p.rv.length}`)+`<div class="asw"><div role="button" class="asfl ${f?'back':''}" data-a="asflip">${name(i,f?`<div class="astr">${esc(tr(i))}</div><p class="asmn">${esc(mn(i))}</p>`:`<small class="asht">${l.tap}</small>`)}</div>
  ${f?`<div class="as2"><button class="asno" data-a="asans" data-v="0" data-lk disabled>${l.no}</button><button class="asyes" data-a="asans" data-v="1" data-lk disabled>${l.yes}</button></div><p class="mut sm" style="text-align:center">${l.yesN}</p>`:''}</div>`);if(f)arm();else play(i)}
/* pairs too close in meaning or sound to be fair as wrong answers for each other */
const CF=[[0,1],[10,11],[13,33],[32,36],[52,53],[54,76],[57,94],[93,97],[68,69],[65,66],[47,64],[67,87],[22,23],[21,24],[62,63]];
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function mkQ(){const p=plan(),b=st().b,need=mnt()?5:8;let pool=[...new Set([...p.nw,...p.rv])];
  const lr=shuf(Object.keys(b).map(Number).filter(k=>!pool.includes(k)));while(pool.length<need&&lr.length)pool.push(lr.pop());
  pool=shuf(pool).slice(0,need);return pool.map((i,k)=>{const ty=k%3;const same=x=>rd(x)===rd(i)||tr(x)===tr(i)||CF.some(([u,w])=>(i===u&&x===w)||(i===w&&x===u));
    const ds=shuf([...Array(99).keys()].filter(x=>x!==i&&!same(x))).slice(0,3);return {i,ty,o:shuf([i,...ds])}})}
function quiz(){const p=plan(),l=L();if(!(p.r&&p.n)||(p.t&&!(V.a!=null&&V.q))){home();return}if(!p.qs){p.qs=mkQ();p.qi=0;p.er=[];p.ok=0;save()}const fb=V.a!=null&&V.q,q=fb?V.q:p.qs[p.qi],qn=fb?V.n:p.qi;if(!q){finish();return}const a=fb?V.a:null;
  const opt=x=>{const c=a==null?'':x===q.i?' ok':x===a?' bad':'';return `<button class="asop${c}" data-a="asq" data-v="${x}" ${a!=null?'disabled':''}>${q.ty?`<b>${esc(rd(x))}</b>${q.ty===2?'':''}<small class="asara">${N[x][0]}</small>`:esc(tr(x))}${c===' ok'?' ✓':''}</button>`};
  sheetIn(hd(l.s3)+`<div class="asw"><div class="asqn"><span>${l.q} ${qn+1} ${l.of} ${p.qs.length}</span><span>✓ ${p.ok}</span></div><div class="asbar"><i style="width:${(qn+(a!=null?1:0))/p.qs.length*100}%"></i></div>
  <div class="ascard" style="text-align:center">${q.ty===2?`<p class="mut sm">${l.qA}</p><span class="asplay big" role="button" data-a="asplay" data-v="${q.i}">🔊</span>`:q.ty?`<div class="astr" style="font-size:20px">${esc(l.qN.replace('{t}',tr(q.i)))}</div>`:`<p class="mut sm">${l.qT}</p>${name(q.i)}`}</div>${q.o.map(opt).join('')}</div>`);if(q.ty===2&&a==null&&V.pl!==qn){V.pl=qn;play(q.i)}}
function finish(){const a=st(),p=plan(),l=L(),d=today();if(!p.t){p.t=1;
  if(p.r&&p.n){getDay(d).asm=1;a.str=a.last===addD(d,-1)?(a.str||0)+1:a.last===d?a.str:1;a.last=d;if(mnt())a.cy=(a.cy+MNT)%99;try{haptic('medium')}catch(_){}sfx('done');toast('✓ '+l.res+' · +5')}save()}
  V={v:'res'};const n=learned();
  sheetIn(hd(l.res)+`<div class="asw" style="text-align:center"><div class="asmed">${p.ok}/${p.qs.length}</div><h3 style="margin:6px 0 2px">${l.mash}</h3><p class="mut">${l.lrn}: ${n} ${l.of} 99 · 🔥 ${a.str||0}</p>
  ${p.er.length?`<div class="ascard" style="text-align:left"><p class="aslb">${l.err}</p>${p.er.map(i=>`<div class="aser"><span class="asara" style="font-size:22px">${N[i][0]}</span><span>${esc(rd(i))} — ${esc(tr(i))}</span></div>`).join('')}<p class="mut sm">${l.errN}</p></div>`:''}
  <button class="btn" data-a="asm">${l.ok}</button></div>`);render()}
function allL(){V={v:'all'};const l=L();sheetIn(hd(l.allT)+`<div class="asw"><p class="mut sm">${l.allS}</p>${N.map((n,i)=>`<div class="ascard aslr" role="button" data-a="asn" data-v="${i}"><b class="asno2">${i+1}</b><span class="aslt"><b>${esc(rd(i))}</b><small class="mut">${esc(tr(i))}</small></span><span class="asara" style="font-size:24px">${n[0]}</span>${pb(i)}</div>`).join('')}</div>`)}
function detail(i){const l=L(),x=st().b[i],ad=H.adm&&H.adm();V={v:'nm'};if(!x&&!ad){toast(l.locked);V={v:'home'};return}if(!x){sheetIn(hd(`№${i+1}`)+`<div class="asw"><div class="ascard" style="text-align:center">${name(i,`<div class="astr">${esc(tr(i))}</div>`)}</div><div class="ascard"><p class="aslb">${l.mean}</p><p class="asmn" style="text-align:left">${esc(mn(i))}</p></div><button class="btn" data-a="asall">${l.allT}</button></div>`);return}
  const nd=x[1]<=today()?l.now:l.inD.replace('{n}',Math.round((new Date(x[1])-new Date(today()))/864e5));
  sheetIn(hd(`№${i+1}`)+`<div class="asw"><div class="ascard" style="text-align:center">${name(i,`<div class="astr">${esc(tr(i))}</div>`)}</div><div class="ascard"><p class="aslb">${l.mean}</p><p class="asmn" style="text-align:left">${esc(mn(i))}</p></div>
  <div class="ascard"><div class="aser"><span>${l.st}</span><b style="color:var(--goldD)">${x[0]>=2?l.st1:l.st0}</b></div><div class="aser"><span>${l.nx}</span><b>${nd}</b></div></div></div>`)}
function step(k){const p=plan();if(k==='r'){if(!p.r){V={v:'rv',i:0,f:0};review()}}else if(k==='n'){if(p.r&&!p.n){V={v:'nw',i:0};learn()}}else if(k==='t'){if(p.r&&p.n&&!p.t){V={v:'q',a:null};quiz()}}else home()}
function next(){const p=plan();if(!p.r){step('r');return}if(!p.n){step('n');return}if(!p.t){step('t');return}home()}
function click(a,v,b){if(!a||a.slice(0,2)!=='as')return false;const p=plan(),A=st(),d=today();
  if(a==='asm'){home();return true}
  if(a==='asgo'){if(!document.querySelector('#sheetW:not([hidden]) .asw'))home();if(dayDone())home();else next();return true}
  if(a==='asstep'){step(v);return true}
  if(a==='asn'){const fr=V&&V.v==='all'?'all':'';detail(+v);if(V&&V.v==='nm'&&fr){V.from=fr;const z=document.querySelector('#sheetW .krhd .zx');if(z)z.dataset.a='asall'}return true}
  if(a==='asknow'){const i=p.nw[V.i];if(i==null||V.v!=='nw'){home();return true}A.b[i]=[1,addD(d,1)];A.nx=Math.max(A.nx,i+1);if(V.i+1<p.nw.length){V.i++;save();learn()}else{p.n=1;save();next()}return true}
  if(a==='asplay'){play(+v);return true}
  if(a==='asall'){allL();return true}
  if(a==='asflip'){if(!V.f){V.f=1;review()}return true}
  if(a==='asans'){if(V.v!=='rv'||p.rv[V.i]==null){home();return true}const i=p.rv[V.i],x=A.b[i]||[1,d];if(!mnt()){if(v==='1'){x[0]=Math.min(5,x[0]+1);x[1]=addD(d,IV[x[0]])}else{x[0]=1;x[1]=addD(d,1)}A.b[i]=x}
    if(V.i+1<p.rv.length){V.i++;V.f=0;save();review()}else{p.r=1;save();next()}return true}
  if(a==='asq'){if(V.v!=='q'||V.a!=null||!p.qs)return true;const q=p.qs[p.qi],x=+v;if(!q)return true;V.a=x;V.q=q;V.n=p.qi;if(x===q.i)p.ok++;else{p.er.push(q.i);if(!mnt()&&A.b[q.i])A.b[q.i]=[1,addD(d,1)]}p.qi++;save();quiz();
    const tk=V;setTimeout(()=>{if(V!==tk||V.v!=='q')return;V.a=null;V.q=null;quiz()},x===q.i?700:1400);return true}
  return false}
const css=document.createElement('style');css.textContent=`
.asav{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;color:#fff;font-family:"Sch",serif;font-size:13px;line-height:1;border:2px solid var(--card)}
.asw{padding:0 2px 10px}.asw .h2{flex:1;text-align:center}
.asstat{display:flex;text-align:center;background:var(--card2);border:1px solid var(--bd);border-radius:18px;padding:12px 4px;margin:6px 0 10px}.asstat div{flex:1}.asstat b{display:block;font-size:22px}.asstat small{font-size:12px;opacity:.7}
.ascard{background:var(--card2);border:1px solid var(--bd);border-radius:18px;padding:14px;margin-bottom:10px}
.aslb{font-size:12px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;color:var(--blue);margin:0 0 6px}
.asst{display:flex;gap:12px;align-items:center;width:100%;background:none;border:0;color:inherit;font:inherit;text-align:left;padding:8px 0}.asst span:last-child{display:flex;flex-direction:column}.asst:disabled{opacity:1}
.asck{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;background:var(--bd);flex:none}.asck.cur{background:var(--blue);color:#fff}.asck.ok{background:#2E9E62;color:#fff}
.asok{text-align:center;font-weight:700;color:#2E9E62;margin:10px 0 0}
.asg{display:grid;grid-template-columns:repeat(9,1fr);gap:4px}.asg button{aspect-ratio:1;border:0;border-radius:7px;background:var(--bd);color:inherit;opacity:.75;font:700 10px Inter,sans-serif;padding:0}
.asg .g{background:var(--gold);color:#3A2A00;opacity:1}.asg .c{background:var(--blue);color:#fff;opacity:1}.asg .r{box-shadow:inset 0 0 0 2px #E8A33A;opacity:1}
.asfl{display:block;width:100%;min-height:330px;border:0;border-radius:24px;padding:26px 16px;text-align:center;color:#fff;background:linear-gradient(160deg,#0E2A6B,#1C3F94);font:inherit;margin-bottom:12px}
.asfl.back{background:var(--card2);color:inherit;border:2px solid var(--gold)}
.asar,.asara{font-family:"Sch",serif;direction:rtl}.asar{font-size:52px;line-height:1.5;margin:18px 0 4px}
.asrd{font-size:21px;font-weight:800}.astr{font-size:18px;font-weight:700;color:var(--goldD);margin-top:6px}.asfl:not(.back) .astr{color:#F5D98A}
.asmn{font-size:14.5px;line-height:1.45;margin:4px 0 0}.asht{display:block;opacity:.7;margin-top:40px}
.as2{display:flex;gap:10px}.as2 button{flex:1;min-height:52px;border:0;border-radius:16px;font:700 16px Inter,sans-serif}.asno{background:#FDEEEE;color:#9B2C2C}.asyes{background:#EAF7F0;color:#1E6B42}
.asw button:disabled[data-lk]{opacity:.45}
.asqn{display:flex;justify-content:space-between;font-size:13px;opacity:.75;margin:4px 0 8px}.asbar{height:8px;border-radius:5px;background:var(--bd);overflow:hidden;margin-bottom:12px}.asbar i{display:block;height:100%;background:linear-gradient(90deg,var(--blue),var(--gold))}
.asop{display:flex;justify-content:space-between;align-items:center;gap:8px;width:100%;min-height:52px;margin-top:8px;padding:10px 14px;border-radius:16px;border:1.5px solid var(--bd);background:var(--card2);color:inherit;font:600 15px Inter,sans-serif;text-align:left}
.asop.ok{border-color:#2E9E62;background:rgba(46,158,98,.12)}.asop.bad{border-color:#D9534F;background:rgba(217,83,79,.12)}.asop .asara{font-size:20px;opacity:.7}
.asmed{width:96px;height:96px;border-radius:50%;margin:8px auto;background:radial-gradient(circle at 35% 30%,#FFF1C2,#E8C46A 60%,#B8862A);display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:800;color:#4A3500}
.asfin{text-align:center;margin-bottom:10px}.asfin b{display:block;font-size:18px}
.asplay{display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;border-radius:50%;background:rgba(47,107,255,.14);font-size:20px;margin-top:10px;cursor:pointer}.asfl:not(.back) .asplay{background:rgba(255,255,255,.16)}.asplay.big{width:72px;height:72px;font-size:32px}
.aslr{display:flex;align-items:center;gap:10px;padding:8px 12px;margin-bottom:6px;cursor:pointer}.aslr .asplay{margin:0;flex:none}.asno2{width:26px;opacity:.6;font-size:13px;flex:none}.aslt{flex:1;min-width:0;display:flex;flex-direction:column}
.asc .krsk .asav{width:40px!important;height:40px!important;margin-left:-10px;font-size:11px;overflow:hidden}.asc .krsk .asav:first-child{margin-left:0}.asc .krsk i{width:40px;height:40px;margin-left:-12px;font-size:12px}.asc .krst{gap:10px}
[data-theme=dark] .asno{background:rgba(217,83,79,.18);color:#FFA8A8}[data-theme=dark] .asyes{background:rgba(46,158,98,.2);color:#8FE3B4}
.aser{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:6px 0;font-size:14px}`;document.head.appendChild(css);
window.ASM={card,click,on:()=>true};render();
})();
