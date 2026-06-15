/* =========================================================================
   Efendi Turkish Cafe — landing logic
   Vanilla JS only. No frameworks, no libraries.
   Responsibilities: RU/KG language switch, menu rendering, lightbox,
   booking form -> WhatsApp, mobile nav, scroll fade-in.
   ========================================================================= */

'use strict';

/* -------------------------------------------------------------------------
   1) UI STRINGS (static copy). Russian default, Kyrgyz toggle.
   Keys map to [data-i18n] / [data-i18n-ph] attributes in index.html.
   ------------------------------------------------------------------------- */
const I18N = {
  ru: {
    'meta.title': 'Efendi | Turkish Cafe — Бишкек, Дордой Плаза',
    'meta.titleMenu': 'Меню — Efendi | Turkish Cafe, Бишкек',
    'meta.desc': 'Efendi — турецкая кухня в Бишкеке. Открытая кухня, турецкие завтраки до 14:00, кебабы, стейки. Дордой Плаза, 4 этаж. Бронь стола в один клик.',

    'nav.about': 'О нас',
    'nav.breakfast': 'Завтраки',
    'nav.menu': 'Меню',
    'nav.gallery': 'Атмосфера',
    'nav.vip': 'VIP-кабинка',
    'nav.booking': 'Бронь',
    'nav.contacts': 'Контакты',

    'hero.slogan': 'Турция ближе, чем ты думаешь',
    'hero.sub': 'Турецкая кухня · открытая кухня · Дордой Плаза, 4 этаж',
    'hero.book': 'Забронировать стол',
    'hero.wa': 'Написать в WhatsApp',
    'hero.route': 'Маршрут / 2GIS',

    'trust.cook': 'Готовим при вас — открытая кухня',
    'trust.fresh': 'Всё самое свежее, каждый день',
    'trust.breakfast': 'Турецкие завтраки до 14:00',

    'about.title': 'О ресторане',
    'about.text': 'Efendi — это вкус настоящей Турции в сердце Бишкека. Открытая кухня, запах углей и блюда, приготовленные при вас. Мы готовим по турецким традициям и встречаем каждого гостя как дорогого друга.',

    'bf.kicker': 'до 14:00',
    'bf.title': 'Турецкие завтраки',
    'bf.text': 'Большой турецкий завтрак с сырами, оливками, выпечкой и горячими блюдами. Подаём каждый день до 14:00 — на одного, на двоих или на компанию.',
    'bf.cta': 'Забронировать на завтрак',

    'menu.title': 'Меню',
    'menu.sub': 'Более 90 блюд турецкой кухни. Цены в сомах.',
    'menu.teaserSub': 'Кебабы, стейки, турецкие завтраки и десерты — попробуйте всё.',
    'menu.viewAll': 'Смотреть всё меню',
    'menu.back': 'На главную',
    'menu.bookCta': 'Забронировать стол',
    'menu.drinksNote': 'Цены на напитки уточняйте у официанта.',
    'menu.photoNote': 'Фото блюд — пример подачи.',
    'menu.loading': 'Загрузка меню…',
    'price.onRequest': 'Цена по запросу',
    'teaser.from': 'от',

    'gallery.title': 'Атмосфера',
    'gallery.sub': 'Интерьер, открытая кухня и подача блюд.',

    'vip.title': 'VIP-кабинка',
    'vip.text': 'Отдельная кабинка для приватного ужина — для семьи, друзей или деловой встречи. Уютно, тихо и по-турецки гостеприимно. Бронируйте заранее.',
    'vip.cta': 'Забронировать VIP',

    'booking.title': 'Бронирование стола',
    'booking.sub': 'Заполните форму — заявка откроется в WhatsApp одним сообщением.',
    'booking.name': 'Имя',
    'booking.phone': 'Телефон',
    'booking.date': 'Дата',
    'booking.time': 'Время',
    'booking.guests': 'Кол-во гостей',
    'booking.comment': 'Комментарий',
    'booking.namePh': 'Ваше имя',
    'booking.phonePh': 'Номер телефона',
    'booking.guestsPh': 'Количество гостей',
    'booking.commentPh': 'Комментарий (необязательно)',
    'booking.submit': 'Отправить в WhatsApp',
    'booking.hint': 'Нажимая кнопку, вы откроете WhatsApp с готовым сообщением.',

    'contacts.title': 'Контакты и локация',
    'contacts.addrLabel': 'Адрес',
    'contacts.addr': 'ТРЦ Дордой Плаза, 4 этаж, ул. Ибраимова 115, Бишкек',
    'contacts.hoursLabel': 'Часы работы',
    'contacts.hours': 'Ежедневно 10:00 — 22:00',
    'contacts.phoneLabel': 'Телефон / WhatsApp',
    'contacts.instaLabel': 'Instagram',
    'contacts.gis': 'Открыть в 2GIS',
    'contacts.gmaps': 'Google Maps',
    'contacts.wa': 'WhatsApp',

    'footer.rights': '© 2026 Efendi Turkish Cafe. Все права защищены.',
    'footer.tag': 'Турецкая кухня в Бишкеке',

    'ph.soon': 'Фото скоро',
    'menu.cat': 'Категории',
  },

  kg: {
    'meta.title': 'Efendi | Turkish Cafe — Бишкек, Дордой Плаза',
    'meta.titleMenu': 'Меню — Efendi | Turkish Cafe, Бишкек',
    'meta.desc': 'Efendi — Бишкектеги түрк ашканасы. Ачык ашкана, түрк таңкы тамактары 14:00гө чейин, кебабдар, стейктер. Дордой Плаза, 4 кабат. Столду бир баскычта брондоо.',

    'nav.about': 'Биз жөнүндө',
    'nav.breakfast': 'Завтрактар',
    'nav.menu': 'Меню',
    'nav.gallery': 'Атмосфера',
    'nav.vip': 'VIP-кабинка',
    'nav.booking': 'Брондоо',
    'nav.contacts': 'Байланыш',

    'hero.slogan': 'Түркия ойлогонуңдан жакын',
    'hero.sub': 'Түрк ашканасы · ачык ашкана · Дордой Плаза, 4 кабат',
    'hero.book': 'Стол брондоо',
    'hero.wa': 'WhatsAppка жазуу',
    'hero.route': 'Маршрут / 2GIS',

    'trust.cook': 'Көз алдыңызда даярдайбыз — ачык ашкана',
    'trust.fresh': 'Күн сайын эң жаңысы',
    'trust.breakfast': 'Түрк таңкы тамактары 14:00гө чейин',

    'about.title': 'Ресторан жөнүндө',
    'about.text': 'Efendi — Бишкектин жүрөгүндөгү чыныгы Түркиянын даамы. Ачык ашкана, көмүрдүн жыты жана көз алдыңызда даярдалган тамактар. Биз түрк салттары боюнча даярдап, ар бир конокту кадырлуу досубуздай тосуп алабыз.',

    'bf.kicker': '14:00гө чейин',
    'bf.title': 'Түрк таңкы тамактары',
    'bf.text': 'Сырлар, зайтун, токоч жана ысык тамактар менен чоң түрк таңкы тамагы. Күн сайын 14:00гө чейин — бир кишиге, экөөгө же чоң компанияга.',
    'bf.cta': 'Завтракка брондоо',

    'menu.title': 'Меню',
    'menu.sub': 'Түрк ашканасынын 90дан ашык тамагы. Баасы сом менен.',
    'menu.teaserSub': 'Кебабдар, стейктер, түрк завтрактары жана десерттер — баарын татып көрүңүз.',
    'menu.viewAll': 'Бардык менюну көрүү',
    'menu.back': 'Башкы бетке',
    'menu.bookCta': 'Стол брондоо',
    'menu.drinksNote': 'Суусундуктардын баасын официанттан сураңыз.',
    'menu.photoNote': 'Тамактардын сүрөтү — берүүнүн үлгүсү.',
    'menu.loading': 'Меню жүктөлүүдө…',
    'price.onRequest': 'Баасы суроо боюнча',
    'teaser.from': 'баштап',

    'gallery.title': 'Атмосфера',
    'gallery.sub': 'Интерьер, ачык ашкана жана тамактардын берилиши.',

    'vip.title': 'VIP-кабинка',
    'vip.text': 'Жеке кечки тамак үчүн өзүнчө кабинка — үй-бүлө, достор же иш жолугушуу үчүн. Жайлуу, тынч жана түркчө меймандос. Алдын ала брондоңуз.',
    'vip.cta': 'VIP брондоо',

    'booking.title': 'Стол брондоо',
    'booking.sub': 'Форманы толтуруңуз — арыз WhatsAppта бир билдирүү менен ачылат.',
    'booking.name': 'Аты',
    'booking.phone': 'Телефон',
    'booking.date': 'Күнү',
    'booking.time': 'Убактысы',
    'booking.guests': 'Конок саны',
    'booking.comment': 'Комментарий',
    'booking.namePh': 'Атыңыз',
    'booking.phonePh': 'Телефон номери',
    'booking.guestsPh': 'Конок саны',
    'booking.commentPh': 'Комментарий (милдеттүү эмес)',
    'booking.submit': 'WhatsAppка жөнөтүү',
    'booking.hint': 'Баскычты бассаңыз, даяр билдирүү менен WhatsApp ачылат.',

    'contacts.title': 'Байланыш жана жайгашуу',
    'contacts.addrLabel': 'Дарек',
    'contacts.addr': 'Дордой Плаза СОБ, 4 кабат, Ибраимова көч. 115, Бишкек',
    'contacts.hoursLabel': 'Иш убактысы',
    'contacts.hours': 'Күн сайын 10:00 — 22:00',
    'contacts.phoneLabel': 'Телефон / WhatsApp',
    'contacts.instaLabel': 'Instagram',
    'contacts.gis': '2GISте ачуу',
    'contacts.gmaps': 'Google Maps',
    'contacts.wa': 'WhatsApp',

    'footer.rights': '© 2026 Efendi Turkish Cafe. Бардык укуктар корголгон.',
    'footer.tag': 'Бишкектеги түрк ашканасы',

    'ph.soon': 'Сүрөт жакында',
    'menu.cat': 'Категориялар',
  },
};

/* -------------------------------------------------------------------------
   2) MENU DATA — read from the @efendi_kg story menu (15 апреля).
   Each item: r = name (RU), k = name (KG), p = price (сом, "" => «—»),
   w = portion/weight, d/dk = short ingredient line RU/KG.
   `img` on a category is a hero thumbnail cropped from the screenshots.
   NOTE: prices/composition are taken verbatim from the menu screenshots —
   do not invent. Verify with the client before publishing if anything changed.
   ------------------------------------------------------------------------- */
const MENU = [
  {
    id: 'breakfast', img: 'images/menu-breakfast.jpg',
    t: { r: 'Завтраки', k: 'Завтрактар' },
    items: [
      { r: 'Турецкий завтрак на тарелке', k: 'Табакта түрк таңкы тамагы', p: '600', w: '', d: 'Ассорти турецкого завтрака на одного', dk: 'Бир кишиге түрк таңкы тамагы' },
      { r: 'Турецкий завтрак на 2 персоны', k: 'Түрк таңкы тамактары (2 кишиге)', p: '1600', w: '', d: '', dk: '' },
      { r: 'Турецкий завтрак на 4 персоны', k: 'Түрк таңкы тамактары (4 кишиге)', p: '2900', w: '', d: '', dk: '' },
      { r: 'Менемен', k: 'Менемен', p: '440', w: '250 г', d: 'Яйцо, помидор, красный и зелёный перец', dk: 'Жумуртка, помидор, кызыл-жашыл калемпир' },
      { r: 'Яйцо с суджуком', k: 'Суджук менен жумуртка', p: '460', w: '250 г', d: 'Яйцо и турецкая колбаса', dk: 'Жумуртка жана түрк колбасасы' },
      { r: 'Омлет с колбасой', k: 'Колбаса менен омлет', p: '390', w: '240 г', d: 'Яйцо, колбаса, микс салат', dk: 'Жумуртка, колбаса, салат топтому' },
      { r: 'Омлет с сыром', k: 'Сүр быштак менен омлет', p: '340', w: '240 г', d: 'Яйцо, сыр, микс салат', dk: 'Жумуртка, сыр, көк өсүмдүктөр' },
      { r: 'Бёрек с сыром', k: 'Бөрек сүр быштак менен', p: '380', w: '220 г', d: 'Хрустящие роллы с турецким сыром', dk: 'Түрк сыр быштак менен бөрек' },
      { r: 'Сырники', k: 'Сырники', p: '340', w: '270 г', d: 'Крем, гранат, фисташки', dk: 'Крем, анар, мисте' },
      { r: 'Блины с джемом', k: 'Куймак кыям менен', p: '280', w: '210 г', d: 'Сметана и джем', dk: 'Каймак жана кыям' },
      { r: 'Блины с творогом', k: 'Куймак быштак менен', p: '280', w: '230 г', d: 'Творог', dk: 'Быштак' },
      { r: 'Блины с шоколадом', k: 'Куймак шоколад менен', p: '280', w: '220 г', d: 'Шоколад', dk: 'Шоколад' },
    ],
  },
  {
    id: 'mezze', img: '',
    t: { r: 'Холодные закуски · мезе', k: 'Муздак жеңил тамактар' },
    items: [
      { r: 'Хумус', k: 'Хумус', p: '330', w: '150 г', d: 'Нут, тмин, специи, оливковое масло', dk: 'Кой буурчак, зире, татымалдар, зайтун майы' },
      { r: 'Мутабаль', k: 'Мутабаль', p: '310', w: '150 г', d: 'Баклажан, тахини, гранат, кедровый орех', dk: 'Баклажан, тахин, анар, кедр жаңгагы' },
      { r: 'Атом', k: 'Атом', p: '310', w: '150 г', d: 'Айран, баклажан, чеснок', dk: 'Айран, баклажан, сарымсак' },
      { r: 'Хайдари', k: 'Хайдари', p: '310', w: '150 г', d: 'Айран, чеснок, мята, оливковое масло', dk: 'Айран, сарымсак, жалбыз, зайтун майы' },
      { r: 'Эзме', k: 'Эзме', p: '310', w: '150 г', d: 'Томаты, огурцы, острый перец, зелень', dk: 'Томат, бадыраң, болгар калемпири, көк' },
      { r: 'Сюзме', k: 'Сүзмө', p: '290', w: '150 г', d: 'Процеженный йогурт', dk: 'Сүзмө' },
      { r: 'Соленья', k: 'Туздалган азыктар', p: '310', w: '150 г', d: 'Ассорти солений', dk: 'Туздалган азыктардын ассортиси' },
      { r: 'Туршу бибер', k: 'Туршу бибер', p: '150', w: '50 г', d: 'Маринованный перец', dk: 'Маринадталган калемпир' },
      { r: 'Мангал салат', k: 'Мангал салат', p: '330', w: '150 г', d: 'Жареные баклажаны в томатном соусе', dk: 'Томат соусундагы куурулган баклажан' },
      { r: 'Овощная нарезка', k: 'Тууралган жашылчалар', p: '610', w: '500 г', d: 'Помидор, огурцы, перец, сулугуни', dk: 'Помидор, бадыраң, калемпир, сулугуни' },
    ],
  },
  {
    id: 'salad', img: 'images/menu-salad.jpg',
    t: { r: 'Салаты', k: 'Салаттар' },
    items: [
      { r: 'Руккола с креветками', k: 'Руккола креветка менен', p: '960', w: '250 г', d: 'Авокадо, черри, кедровые орешки, бальзамик', dk: 'Авокадо, черри, кедр жаңгагы, бальзамик' },
      { r: 'Буррата с томатами', k: 'Буррата томат менен', p: '960', w: '580 г', d: 'Руккола, орехи, оливковое масло', dk: 'Руккола, жаңгактар, зайтун майы' },
      { r: 'Салат с жареным сулугуни и виноградом', k: 'Куурулган сулугуни жана жүзүм менен', p: '940', w: '390 г', d: 'Руккола, маракуйя, апельсин, мёд', dk: 'Руккола, маракуйя, апельсин, бал' },
      { r: 'Салат с козьим сыром', k: 'Эчки сүтүнөн быштак менен салат', p: '940', w: '250 г', d: 'Микс салат, кукуруза, гранат, грецкий орех', dk: 'Микс салат, жүгөрү, анар, грек жаңгагы' },
      { r: 'Салат «Уста Семга»', k: 'Уста Семга салат', p: '930', w: '250 г', d: 'Сёмга, айсберг, огурцы, апельсин', dk: 'Семга, айсберг салаты, бадыраң, апельсин' },
      { r: 'Авокадо салат', k: 'Авокадо салат', p: '790', w: '250 г', d: 'Авокадо, вяленые томаты, гранат, кукуруза', dk: 'Авокадо, кургатылган помидор, анар, жүгөрү' },
      { r: 'Салат с тунцом', k: 'Тон балык менен салат', p: '730', w: '250 г', d: 'Микс салат, тунец, черри, кукуруза', dk: 'Микс салат, тон балык, черри, жүгөрү' },
      { r: 'Цезарь классический', k: 'Цезарь классикалык', p: '720', w: '250 г', d: 'Куриное филе, айсберг, пармезан, гренки', dk: 'Тооктун эти, айсберг, пармезан, гренки' },
      { r: 'Хрустящие баклажаны', k: 'Кытырак баклажан', p: '720', w: '390 г', d: 'Баклажан, страчелла, кисло-сладкий соус', dk: 'Баклажан, страчелла, кычкыл-таттуу соус' },
      { r: 'Греческий салат', k: 'Грек салаты', p: '650', w: '250 г', d: 'Помидор, огурцы, фета, красный лук', dk: 'Помидор, бадыраң, фета, кызыл пияз' },
      { r: 'Уста салат', k: 'Уста салат', p: '610', w: '250 г', d: 'Помидор, огурцы, орехи, гранат', dk: 'Помидор, бадыраң, жаңгактар, анар' },
      { r: 'Чобан салат', k: 'Чобан салат', p: '510', w: '250 г', d: 'Помидор, огурцы, перец, лимонный соус', dk: 'Помидор, бадыраң, калемпир, лимон соусу' },
    ],
  },
  {
    id: 'soup', img: 'images/menu-soup.jpg',
    t: { r: 'Супы', k: 'Сорполор' },
    items: [
      { r: 'Хашлама', k: 'Хашлама', p: '760', w: '815 г', d: 'Бараний бульон, баранина, картошка, морковь', dk: 'Койдун сорпосу, козу, картошка, сабиз' },
      { r: 'Келле пача', k: 'Келле пача', p: '340 / 440', w: '0.5 / 1 пор', d: '', dk: '' },
      { r: 'Куриный суп', k: 'Тоок этинен сорпо', p: '260 / 340', w: '0.5 / 1 пор', d: '', dk: '' },
      { r: 'Чечевичный суп', k: 'Жазмык сорпо', p: '260 / 340', w: '0.5 / 1 пор', d: '', dk: '' },
    ],
  },
  {
    id: 'kebab', img: 'images/menu-kebab.jpg',
    t: { r: 'Кебабы', k: 'Кебабдар' },
    items: [
      { r: 'Микс кебаб', k: 'Микс кебаб', p: '1190', w: '380 г', d: 'Ассорти мяса, помидор, перец, рис, лаваш', dk: 'Эт түрлөрү, помидор, калемпир, куруч, лаваш' },
      { r: 'Кузу пирзола', k: 'Кузу пирзола', p: '1120', w: '350 г', d: 'Бараньи отбивные', dk: 'Кой эти кабырга' },
      { r: 'Фырын бейти', k: 'Фырын бейти', p: '910', w: '350 г', d: 'Баклажаны, мёд, кашар, баранина, перец', dk: 'Баклажан, бал, кашар, кой эти, калемпир' },
      { r: 'Чоп шиш', k: 'Чоп шиш', p: '890', w: '330 г', d: 'Мясо, чобан салат, красный лук, перец', dk: 'Эт, чобан салаты, кызыл пияз, калемпир' },
      { r: 'Кузу шиш', k: 'Кузу шиш', p: '870', w: '350 г', d: 'Шашлык из баранины', dk: 'Кой этинен шиш кебаб' },
      { r: 'Уста кебаб', k: 'Уста кебаб', p: '850', w: '350 г', d: 'Фарш, сулугуни, лаваш, томат, сюзме', dk: 'Фарш, сыр сулугуни, лаваш, томат, сүзмө' },
      { r: 'Крылышки', k: 'Канаттар', p: '810', w: '350 г', d: 'Куриные крылышки на мангале', dk: 'Мангалда бышкан тооктун канаттары' },
      { r: 'Бейти кебаб', k: 'Бейти кебаб', p: '810', w: '350 г', d: 'Фарш, лаваш, томат, перец, рис, сюзме', dk: 'Фарш, лаваш, томат, калемпир, куруч, сүзмө' },
      { r: 'Тавук шиш', k: 'Тавук шиш', p: '790', w: '350 г', d: 'Шашлык из курицы', dk: 'Тоок этинен шиш кебаб' },
      { r: 'Тавук чоп шиш', k: 'Тавук чоп шиш', p: '790', w: '330 г', d: 'Курица, чобан салат, лук, перец', dk: 'Тоок, чобан салат, пияз, калемпир' },
      { r: 'Бёбрек шиш', k: 'Бөбрөк шиш', p: '740', w: '350 г', d: 'Почки на мангале', dk: 'Мангалдагы бөбрөк' },
      { r: 'Адана кебаб', k: 'Адана кебаб', p: '720', w: '350 г', d: 'Острый кебаб', dk: 'Ачуу кебаб' },
      { r: 'Урфа кебаб', k: 'Урфа кебаб', p: '720', w: '350 г', d: 'Не острый кебаб', dk: 'Ачуу эмес кебаб' },
      { r: 'Тавук адана', k: 'Тавук адана', p: '720', w: '350 г', d: 'Куриная адана', dk: 'Тоок этинен адана' },
    ],
  },
  {
    id: 'kofte', img: '',
    t: { r: 'Котлеты · кёфте', k: 'Котлеттер · кёфте' },
    items: [
      { r: 'Кашарлы кёфте', k: 'Кашарлы кёфте', p: '810', w: '350 г', d: 'Турецкие котлеты с сыром на гриле', dk: 'Грилде бышкан сыр кошулган түрк котлети' },
      { r: 'Уста кёфте', k: 'Уста кёфте', p: '810', w: '350 г', d: 'Котлеты из ягнёнка и мраморной говядины', dk: 'Козу эти жана уй этинен котлет' },
      { r: 'Касап кёфте', k: 'Касап кёфте', p: '780', w: '350 г', d: 'Баранина, специи, рис', dk: 'Кой эти, татымалдар, куруч' },
      { r: 'Искендер кёфте', k: 'Искендер кёфте', p: '780', w: '350 г', d: 'Котлеты, лепёшка, томатный соус, сюзме', dk: 'Кёфте, токоч, томат соус, сүзмө' },
    ],
  },
  {
    id: 'steak', img: 'images/menu-steak.jpg',
    t: { r: 'Стейки', k: 'Стейктер' },
    items: [
      { r: 'Томагавк', k: 'Томагавк', p: '2900', w: '900 г', d: 'Сочный стейк, соусы', dk: 'Ширелүү стейк, соустар' },
      { r: 'Рибай стейк', k: 'Рибай стейк', p: '1850', w: '350 г', d: 'Мраморная говядина, овощи, соус', dk: 'Мрамор уй этинен стейк, жашылчалар, соус' },
      { r: 'Даллас', k: 'Даллас', p: '1790', w: '450 г', d: 'Стейк из мраморной говядины, овощи, соус', dk: 'Мрамор уй этинен ширелүү стейк, жашылча, соус' },
      { r: 'Ти-бон', k: 'Ти-бон', p: '1760', w: '450 г', d: 'Говяжий стейк на косточке, овощи, соус', dk: 'Сөөктүү уй этинен стейк, жашылча, соус' },
      { r: 'Локум стейк', k: 'Локум стейк', p: '1690', w: '300 г', d: 'Нежный говяжий стейк, картофельное пюре', dk: 'Жумшак уй этинен стейк, картошка пюреси' },
    ],
  },
  {
    id: 'fish', img: '',
    t: { r: 'Рыба на гриле', k: 'Грилде бышкан балык' },
    items: [
      { r: 'Сёмга на гриле', k: 'Семга балыгы', p: '1670', w: '610 г', d: 'Помидоры черри, гранат, специи', dk: 'Черри помидору, анар, татымалдар' },
      { r: 'Сёмга-шишкебек', k: 'Семга этинен шишкебек', p: '940', w: '370 г', d: 'Сёмга, микс салат, черри', dk: 'Семга, салат аралашмасы, черри' },
      { r: 'Сибас на гриле', k: 'Сибас балыгы', p: '1320', w: '610 г', d: 'Помидоры черри, гранат, специи', dk: 'Черри помидору, анар, татымалдар' },
    ],
  },
  {
    id: 'doner', img: 'images/menu-doner.jpg',
    t: { r: 'Донер', k: 'Донер' },
    items: [
      { r: 'Чекертме Искендер', k: 'Чекертме Искендер', p: '940', w: '310 г', d: 'Картофель пай, мясо, перец, томатный соус, масло', dk: 'Картошка пан, эт, калемпир, томат соус, каймак майы' },
      { r: 'Бейти донер', k: 'Бейти донер', p: '910', w: '250 г', d: 'Донер, лаваш, томат, перец, рис, сюзме', dk: 'Донер, лаваш, томат, калемпир, куруч, сүзмө' },
      { r: 'Искендер', k: 'Искендер', p: '790 / 920', w: '150 / 180 г', d: 'Донер, лепёшка, томатный соус, сюзме', dk: 'Донер, токоч, томат соус, сүзмө' },
      { r: 'Эт соте', k: 'Эт соте', p: '790', w: '400 г', d: 'Баранина, перец, чеснок, помидоры, сыр', dk: 'Кой эти, калемпир, сарымсак, помидор, сыр' },
      { r: 'Донер с рисом', k: 'Донер куруч менен', p: '780 / 910', w: '150 / 180 г', d: 'Донер, лаваш, картофель по-деревенски, соус', dk: 'Донер, лаваш, куурулган картошка, соус' },
    ],
  },
  {
    id: 'burger', img: 'images/menu-burger.jpg',
    t: { r: 'Бургеры и дурум', k: 'Бургерлер жана дурум' },
    items: [
      { r: 'Уста Шеф Бургер', k: 'Уста Шеф Бургер', p: '810', w: '300 г', d: 'Копчёная говядина, чеддер, жареный лук, шеф-соус', dk: 'Копчёный уй эти, чеддер, куурулган пияз, шеф соус' },
      { r: 'Адана дурум', k: 'Адана дурум', p: '710', w: '', d: 'Острый дурум с фри', dk: 'Фри менен ачуу дурум' },
      { r: 'Чизбургер с курицей', k: 'Чизбургер ток эти менен', p: '670', w: '300 г', d: 'Куриная котлета, чеддер, овощи', dk: 'Тоок котлет, чеддер сыры, жашылча' },
      { r: 'Чизбургер с телятиной', k: 'Чизбургер торпок эти менен', p: '670', w: '300 г', d: 'Котлета из телятины, чеддер, овощи', dk: 'Торпок эт котлет, чеддер сыры, жашылча' },
      { r: 'Бургер с курицей', k: 'Бургер ток эти менен', p: '650', w: '300 г', d: 'Куриная котлета, овощи, соус, фри', dk: 'Тоок котлет, жашылча, соус, фри' },
      { r: 'Бургер с телятиной', k: 'Бургер торпок эти менен', p: '650', w: '300 г', d: 'Котлета из телятины, овощи, соус', dk: 'Торпок эт котлет, жашылча, соус' },
      { r: 'Мини бургер', k: 'Мини бургер', p: '650', w: '300 г', d: 'Говядина, курица, донер, фри', dk: 'Уй эти, тоок, донер эти, фри' },
      { r: 'Хот-дог', k: 'Хот-дог', p: '650', w: '320 г', d: 'Сосиска «Мурас», омлет, соус, фри', dk: 'Сосиска «Мурас», омлет, соус, фри' },
      { r: 'Донер бургер', k: 'Донер бургер', p: '590', w: '300 г', d: 'Донер, помидор, чеддер, соус', dk: 'Донер, помидор, чеддер сыры, соус' },
      { r: 'Лаваш донер', k: 'Лаваш донер', p: '570', w: '300 г', d: 'Донер, лаваш, лук, картофель фри, соус', dk: 'Донер, лаваш, пияз, куурулган картошка, соус' },
      { r: 'Томбик донер', k: 'Томбик донер', p: '570', w: '300 г', d: 'Донер, булочка, картофель фри, соус', dk: 'Донер, булочка, куурулган картошка, соус' },
    ],
  },
  {
    id: 'pizza', img: 'images/menu-pizza.jpg',
    t: { r: 'Пиццы', k: 'Пиццалар' },
    items: [
      { r: 'Пепперони', k: 'Пепперони', p: '790', w: '480 г', d: 'Тесто, колбаса', dk: 'Камыр, колбаса' },
      { r: 'Уста пицца', k: 'Уста пицца', p: '790', w: '480 г', d: 'Сыр, тесто, черри', dk: 'Сыр быштак, камыр, черри' },
      { r: 'Пицца с сосисками', k: 'Сосиска менен пицца', p: '790', w: '480 г', d: 'Сосиски, сыр, соус для пиццы', dk: 'Сосиска, сыр, пицца үчүн соус' },
      { r: 'Пицца куриная', k: 'Тоок этинен пицца', p: '740', w: '480 г', d: 'Курица, сыр, тесто', dk: 'Тоок эти, сыр быштак, камыр' },
      { r: 'Маргарита', k: 'Маргарита', p: '710', w: '480 г', d: 'Тесто, сыр, зелень', dk: 'Камыр, сыр, көк чөптөр' },
    ],
  },
  {
    id: 'bakery', img: 'images/menu-bakery.jpg',
    t: { r: 'Выпечка · пиде', k: 'Токоч түрлөрү' },
    items: [
      { r: 'Пиде с мясом', k: 'Пиде эт менен', p: '690', w: '270 г', d: 'Рубленое мясо на воздушном тесте', dk: 'Жумшак камырдагы майда тууралган эт' },
      { r: 'Пиде ассорти', k: 'Пиде ассорти', p: '690', w: '280 г', d: 'Мясо, фарш, сыр на воздушном тесте', dk: 'Эт, фарш, жумшак камырдагы сыр быштак' },
      { r: 'Пиде с фаршем', k: 'Пиде фарш менен', p: '610', w: '270 г', d: 'Говяжий фарш на воздушном тесте', dk: 'Жумшак камырдагы уйдун фаршы' },
      { r: 'Пиде с сыром', k: 'Пиде сыр быштак менен', p: '590', w: '250 г', d: 'Турецкий сыр на воздушном тесте', dk: 'Жумшак камырдагы түрк сыр быштак' },
      { r: 'Лахмаджун', k: 'Лахмаджун', p: '370 / 540', w: '180 / 260 г', d: 'Тонкое тесто с телятиной, бараниной и зеленью', dk: 'Жука камыр, торпок эт, кой эти жана көк' },
      { r: 'Лаваш', k: 'Лаваш', p: '210', w: '180 г', d: 'Раздувное тесто', dk: 'Көпкөк камыр' },
    ],
  },
  {
    id: 'sides', img: '',
    t: { r: 'Гарниры', k: 'Гарнирлер' },
    items: [
      { r: 'Овощи на гриле', k: 'Грилде бышкан жашылчалар', p: '310', w: '250 г', d: '', dk: '' },
      { r: 'Фри', k: 'Фри', p: '260', w: '180 г', d: 'Картофель со специями', dk: 'Татымалдар менен картошка' },
      { r: 'Рис', k: 'Куруч', p: '210', w: '200 г', d: 'Рис, вермишель, растительное масло', dk: 'Куруч, вермишель, өсүмдүк майы' },
    ],
  },
  {
    id: 'dessert', img: 'images/menu-dessert.jpg',
    t: { r: 'Десерты', k: 'Десерттер' },
    items: [
      { r: 'Фруктовая нарезка', k: 'Фруктовая нарезка', p: '2100', w: '1 кг', d: 'Сезонные фрукты (возможны изменения)', dk: 'Сезондук жемиштер (өзгөрүшү мүмкүн)' },
      { r: 'Молочная пахлава', k: 'Сүттүү пахлава', p: '430', w: '150 г', d: 'Молоко, шоколад, тонкое тесто', dk: 'Сүт, шоколад, жука камыр' },
      { r: 'Хауч', k: 'Хауч', p: '390', w: '120 г', d: 'Тонкое тесто, мороженое, фисташки', dk: 'Жука камыр, балмуз, мисте' },
      { r: 'Бюль-Бюль', k: 'Бюль-Бюль', p: '340', w: '140 г', d: 'Пахлава с фисташками', dk: 'Мисте менен пахлава' },
    ],
  },
  {
    // Drinks are NOT on the screenshots — Turkish standards added per brief.
    // Prices intentionally «—»: do not invent. Client to fill in.
    id: 'drinks', img: '',
    t: { r: 'Напитки', k: 'Суусундуктар' },
    note: 'menu.drinksNote',
    items: [
      { r: 'Турецкий чай', k: 'Түрк чайы', p: '', w: '', d: '', dk: '' },
      { r: 'Турецкий кофе', k: 'Түрк кофеси', p: '', w: '', d: '', dk: '' },
      { r: 'Салеп', k: 'Салеп', p: '', w: '', d: '', dk: '' },
      { r: 'Айран', k: 'Айран', p: '', w: '', d: '', dk: '' },
      { r: 'Шалгам', k: 'Шалгам', p: '', w: '', d: '', dk: '' },
      { r: 'Домашний лимонад', k: 'Үй лимонады', p: '', w: '', d: '', dk: '' },
      { r: 'Свежевыжатый сок', k: 'Жаңы сыгылган ширелер', p: '', w: '', d: '', dk: '' },
      { r: 'Эспрессо', k: 'Эспрессо', p: '', w: '', d: '', dk: '' },
      { r: 'Капучино', k: 'Капучино', p: '', w: '', d: '', dk: '' },
      { r: 'Латте', k: 'Латте', p: '', w: '', d: '', dk: '' },
    ],
  },
];

/* -------------------------------------------------------------------------
   3) STATE + helpers
   ------------------------------------------------------------------------- */
const WA_NUMBER = '996503531212';
let lang = localStorage.getItem('efendi_lang') || 'ru';
const t = (key) => (I18N[lang] && I18N[lang][key]) || (I18N.ru[key]) || key;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* -------------------------------------------------------------------------
   2b) DATA LAYER — read venue + menu from Supabase, fall back to MENU.

   Normalized shape used by all render functions (same for DB and fallback):
     state.cats = [{ id, name, name_ky, img, items: [
       { id, name, name_ky, desc, desc_ky, weight, price, photo } ] }]
   `price` is a number, a range-string ("340 / 440"), or null (=> «по запросу»).
   ------------------------------------------------------------------------- */
const state = { venue: null, cats: [], gallery: [], source: 'loading' };

// Efendi venue id — used by the standalone gallery query (kept independent of the
// menu fetch so a gallery problem can never make the menu fall back).
const VENUE_ID = '982eebde-a430-4464-9eda-93a5a7d81107';

// Single shared Supabase client (memoized). One instance avoids the "Multiple
// GoTrueClient instances" warning; persistSession:false skips auth storage we
// never use (anon, read-only). Returns null if config/lib is unavailable.
let _supa = null;
function getDB() {
  if (_supa) return _supa;
  const cfg = window.EFENDI_CONFIG || {};
  const hasKey = cfg.SUPABASE_ANON_KEY && cfg.SUPABASE_ANON_KEY !== 'PASTE_ANON_KEY_HERE';
  if (!cfg.SUPABASE_URL || !hasKey) return null;
  if (!(window.supabase && typeof window.supabase.createClient === 'function')) return null;
  _supa = window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return _supa;
}

// Russian category names that lead the landing teaser (matched against DB names).
// Each teaser card prefers the category's first item that HAS a photo, so when an
// owner uploads a dish photo in the admin panel the teaser updates automatically.
const TEASER_CATEGORIES = ['Завтраки', 'Кебабы', 'Стейки', 'Десерты'];
const TEASER_COUNT = 4;

const pickName = (it) => (lang === 'kg' ? (it.name_ky || it.name) : it.name) || '';
const pickDesc = (it) => (lang === 'kg' ? (it.desc_ky || it.desc) : it.desc) || '';
const pickCat  = (c)  => (lang === 'kg' ? (c.name_ky || c.name) : c.name) || '';

// Price cell HTML. null/'' => "Цена по запросу" / "Баасы суроо боюнча".
function priceHTML(price) {
  if (price === null || price === undefined || price === '') {
    return `<span class="mcard__price mcard__price--req">${esc(t('price.onRequest'))}</span>`;
  }
  return `<span class="mcard__price">${esc(String(price))} <span class="mcard__cur">сом</span></span>`;
}

// Map a Supabase venues row (with nested categories/items) to state.cats.
function normalizeFromDB(v) {
  return (v.menu_categories || [])
    .slice()
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((c) => ({
      id: 'cat-' + c.id, name: c.name, name_ky: c.name_ky, img: null,
      items: (c.menu_items || [])
        .filter((i) => i.is_available !== false)
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((i) => ({
          id: i.id, name: i.name, name_ky: i.name_ky,
          desc: i.description || null, desc_ky: i.description_ky || null,
          weight: i.weight || null,
          price: (i.price === null || i.price === undefined) ? null : i.price,
          photo: i.photo_url || null,
        })),
    }))
    .filter((c) => c.items.length > 0);
}

// Built-in MENU -> same shape. Keeps the cropped category image as a photo
// source so the teaser still shows real imagery when running offline.
function normalizeFromMENU() {
  const num = (p) => (p === '' || p == null) ? null : (/^\d+$/.test(p) ? Number(p) : p);
  return MENU.map((c) => ({
    id: 'cat-' + c.id, name: c.t.r, name_ky: c.t.k, img: c.img || null,
    items: c.items.map((it) => ({
      id: null, name: it.r, name_ky: it.k,
      desc: it.d || null, desc_ky: it.dk || null,
      weight: it.w || null, price: num(it.p), photo: null,
    })),
  }));
}

function useFallback(reason) {
  console.warn('[Efendi] Menu fallback (built-in MENU): ' + reason);
  state.cats = normalizeFromMENU();
  state.source = 'fallback';
  render();
}

async function loadData() {
  showLoading();
  const cfg = window.EFENDI_CONFIG || {};
  const hasKey = cfg.SUPABASE_ANON_KEY && cfg.SUPABASE_ANON_KEY !== 'PASTE_ANON_KEY_HERE';
  const hasLib = window.supabase && typeof window.supabase.createClient === 'function';
  if (!cfg.SUPABASE_URL || !hasKey) return useFallback('config.js missing URL/anon key');
  if (!hasLib) return useFallback('supabase-js library not loaded');

  try {
    const db = getDB();
    const { data, error } = await db
      .from('venues')
      .select(
        'id,name,slug,logo_url,primary_color,accent_color,address,phone,whatsapp,working_hours,instagram,default_language,' +
        'menu_categories(id,name,name_ky,sort_order,' +
        'menu_items(id,category_id,name,name_ky,description,description_ky,weight,price,photo_url,is_available,sort_order))'
      )
      .eq('slug', cfg.VENUE_SLUG)
      .single();

    if (error) throw error;
    if (!data) throw new Error('venue "' + cfg.VENUE_SLUG + '" not found');

    const cats = normalizeFromDB(data);
    if (!cats.length) throw new Error('no categories/items returned');

    state.venue = data;
    state.cats = cats;
    state.source = 'db';
    applyVenueInfo(data);
    // applyVenueTheme(data); // OFF by design — see note in applyVenueTheme().
    render();
  } catch (e) {
    useFallback((e && e.message) || 'fetch failed');
  }
}

/* Атмосфера gallery — a SEPARATE query (not embedded in the menu fetch) so a
   gallery error stays contained: the menu is never affected. Empty table or a
   failed fetch => leave the existing placeholder tiles untouched. */
async function loadGallery() {
  const db = getDB();
  if (!db) return; // no config/lib -> placeholders stay (menu path already warned)

  try {
    const { data, error } = await db
      .from('gallery_images')
      .select('id,image_url,caption,sort_order,is_hero')
      .eq('venue_id', VENUE_ID)
      .order('sort_order', { ascending: true });
    if (error) throw error;
    state.gallery = (data || []).filter((g) => g.image_url);
    renderGallery();
  } catch (e) {
    // Contained: do NOT touch the menu. Keep the placeholder tiles.
    console.warn('[Efendi] Gallery fetch failed — keeping placeholders.', (e && e.message) || e);
  }
}

/* Render the Атмосфера grid from state.gallery. Empty => keep the placeholders. */
function renderGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid || !state.gallery.length) return; // no photos yet -> leave placeholders intact
  grid.innerHTML = state.gallery.map((g) => {
    const cap = g.caption ? esc(g.caption) : '';
    return `<figure class="g-tile">
        <img class="gallery-photo" src="${esc(g.image_url)}" alt="${cap}" data-caption="${cap}" loading="lazy">
      </figure>`;
  }).join('');
}

/* Static photo slots (О ресторане / Завтраки / VIP). Preload the named file and
   only overlay it once it actually loads — a missing file leaves the placeholder
   visible with no broken-image icon. Not wired to the DB. */
function initStaticPhotos() {
  document.querySelectorAll('[data-static-photo]').forEach((fig) => {
    const url = fig.getAttribute('data-static-photo');
    if (!url) return;
    const probe = new Image();
    probe.onload = () => {
      const img = document.createElement('img');
      img.src = url;
      img.alt = fig.getAttribute('data-static-alt') || '';
      img.className = 'ph__photo';
      img.loading = 'lazy';
      fig.appendChild(img);
      fig.classList.add('ph--filled');
    };
    probe.src = url; // 404 => onload never fires => placeholder stays
  });
}

/* Wire simple venue text fields from the DB; HTML stays as the fallback when a
   field is empty/unavailable. WhatsApp/booking links use the WA_NUMBER constant
   and are intentionally NOT driven by the DB, so they can never break. */
function applyVenueInfo(v) {
  if (!v) return;
  if (v.address) document.querySelectorAll('[data-venue="address"]').forEach((el) => { el.textContent = v.address; });
  if (v.phone) {
    const tel = 'tel:' + String(v.phone).replace(/[^\d+]/g, '');
    document.querySelectorAll('[data-venue="phone"]').forEach((a) => { a.textContent = v.phone; if (a.tagName === 'A') a.setAttribute('href', tel); });
  }
  if (v.instagram) {
    const handle = String(v.instagram).replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/$/, '');
    const url = 'https://instagram.com/' + handle;
    document.querySelectorAll('[data-venue="instagram"]').forEach((a) => { a.textContent = '@' + handle; if (a.tagName === 'A') a.setAttribute('href', url); });
    document.querySelectorAll('[data-venue="instagram-href"]').forEach((a) => a.setAttribute('href', url));
  }
  // working_hours (jsonb: per-day open/close/closed) — NOT parsed in v1.
  // Static "10:00 — 22:00" (contacts.hours i18n) stays. To wire per-day hours
  // later: read v.working_hours here and write into [data-venue="hours"] after
  // confirming the exact JSON shape.
}

/* OFF by design. The current CSS palette is intentional; only enable after
   confirming the DB primary_color/accent_color equal #6B1F2A / #C9962E, or the
   look may break. Not called anywhere yet. */
function applyVenueTheme(v) {
  if (!v) return;
  if (v.primary_color) document.documentElement.style.setProperty('--maroon', v.primary_color);
  if (v.accent_color) document.documentElement.style.setProperty('--gold', v.accent_color);
}

function showLoading() {
  const html = `<div class="menu-loading"><span class="spinner" aria-hidden="true"></span><span>${esc(t('menu.loading'))}</span></div>`;
  const root = document.getElementById('menuRoot');
  const teaser = document.getElementById('menuTeaser');
  if (root) root.innerHTML = html;
  if (teaser) teaser.innerHTML = html;
}

// Single dispatcher: render whatever the current page has, from state.cats.
function render() {
  if (!state.cats.length) { showLoading(); return; }
  renderMenu();
  renderTeaser();
  renderGallery();    // no-op until gallery photos load; never wipes placeholders
  injectLogos();      // fill [data-logo="mark"] placeholders inside freshly rendered cards
  observeReveals();
}

/* -------------------------------------------------------------------------
   LOGO — inline SVG wordmark "Efendi" (Playfair) with a minimalist Turkish
   çay-glass accent. Crisp at any size, recolors via CSS variables.
   // The client can later supply an official hi-res logo to swap in here.
   ------------------------------------------------------------------------- */
const GLASS = (cls) => `
  <g class="${cls}" fill="none" stroke="currentColor" stroke-width="2.2"
     stroke-linecap="round" stroke-linejoin="round">
    <path d="M16,9 q-2,-2 0,-4 q2,-2 0,-4" opacity="0.85"/>
    <path d="M21,9 q-2,-2 0,-4 q2,-2 0,-4" opacity="0.85"/>
    <path d="M26,9 q-2,-2 0,-4 q2,-2 0,-4" opacity="0.85"/>
    <path d="M9,13 C10,29 15,35 19,37 L19,45 C15,46 14,47 14,49 L30,49
             C30,47 29,46 25,45 L25,37 C29,35 34,29 35,13 Z"
          fill="currentColor" fill-opacity="0.12"/>
    <path d="M12,52 H32"/>
  </g>`;

function logoMarkup(variant) {
  if (variant === 'mark') {
    return `<svg viewBox="0 0 44 56" role="img" aria-label="Efendi" class="logo logo--mark">
      ${GLASS('logo__glass')}</svg>`;
  }
  if (variant === 'hero') {
    return `<svg viewBox="0 0 360 230" role="img" aria-label="Efendi Turkish Cafe" class="logo logo--hero">
      <g transform="translate(158,8) scale(1.05)">${GLASS('logo__glass')}</g>
      <text x="180" y="158" text-anchor="middle" class="logo__word">Efendi</text>
      <text x="180" y="196" text-anchor="middle" class="logo__sub">TURKISH CAFE</text>
    </svg>`;
  }
  // 'lockup' (default) — glass beside the wordmark, for nav + footer
  return `<svg viewBox="0 0 210 56" role="img" aria-label="Efendi Turkish Cafe" class="logo logo--lockup">
    <g transform="translate(2,2)">${GLASS('logo__glass')}</g>
    <text x="58" y="40" class="logo__word">Efendi</text>
  </svg>`;
}

function injectLogos() {
  document.querySelectorAll('[data-logo]').forEach((el) => {
    el.innerHTML = logoMarkup(el.getAttribute('data-logo'));
  });
}

/* -------------------------------------------------------------------------
   4) Apply language to all static [data-i18n] nodes + placeholders + meta
   ------------------------------------------------------------------------- */
function applyLang(next) {
  lang = next;
  localStorage.setItem('efendi_lang', lang);
  document.documentElement.lang = lang === 'kg' ? 'ky' : 'ru';

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-ph')));
  });

  // <title> (per page) + meta description
  document.title = t(document.body.dataset.page === 'menu' ? 'meta.titleMenu' : 'meta.title');
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute('content', t('meta.desc'));

  // toggle button active state
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.lang === lang);
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });

  // DB-driven venue fields re-applied so they survive a language toggle
  // (overrides the i18n fallback text where the DB has a value).
  applyVenueInfo(state.venue);

  render();
}

/* -------------------------------------------------------------------------
   4b) Dish card — shared by the full menu grid and the landing teaser.
   `photoSrc` lets the teaser fall back to a category image; menu cards pass
   only the item photo (=> muted placeholder when empty).
   ------------------------------------------------------------------------- */
function cardMedia(photoSrc, alt) {
  if (photoSrc) {
    return `<div class="mcard__media"><img class="mcard__img" src="${esc(photoSrc)}" alt="${esc(alt)}" loading="lazy"></div>`;
  }
  return `<div class="mcard__media"><span class="mcard__ph" data-logo="mark" aria-hidden="true"></span></div>`;
}

function cardHTML(it, ci, ii) {
  const w = it.weight ? `<span class="mcard__w">${esc(it.weight)}</span>` : '<span class="mcard__w"></span>';
  // data-c/data-i let the tap handler find the item in state.cats for the detail view.
  const idAttr = (ci !== undefined) ? ` data-c="${ci}" data-i="${ii}" tabindex="0" role="button"` : '';
  return `<article class="mcard"${idAttr}>
      ${cardMedia(it.photo, pickName(it))}
      <div class="mcard__body">
        <h4 class="mcard__name">${esc(pickName(it))}</h4>
        <div class="mcard__meta">${w}${priceHTML(it.price)}</div>
      </div>
    </article>`;
}

/* Landing teaser: one card per TEASER_CATEGORIES, preferring the first item
   that has a photo (so admin-panel photo uploads flow through automatically),
   backfilled from other categories up to TEASER_COUNT. Each links to its
   category on menu.html. Photo falls back to the category image (fallback mode). */
function renderTeaser() {
  const wrap = document.getElementById('menuTeaser');
  if (!wrap) return;

  const chosen = [];
  const used = new Set();
  const take = (c) => {
    if (!c || used.has(c.id) || !c.items.length) return;
    const item = c.items.find((i) => i.photo) || c.items[0];
    chosen.push({ c, item });
    used.add(c.id);
  };
  TEASER_CATEGORIES.forEach((nm) => take(state.cats.find((c) => c.name === nm)));
  for (const c of state.cats) { if (chosen.length >= TEASER_COUNT) break; take(c); }

  wrap.innerHTML = chosen.slice(0, TEASER_COUNT).map(({ c, item }) => {
    const photo = item.photo || c.img || null;
    return `<a class="mcard mcard--link" href="menu.html#${c.id}">
        ${cardMedia(photo, pickName(item))}
        <div class="mcard__body">
          <span class="mcard__kicker">${esc(pickCat(c))}</span>
          <h4 class="mcard__name">${esc(pickName(item))}</h4>
          <div class="mcard__meta"><span class="mcard__w"></span>${priceHTML(item.price)}</div>
        </div>
      </a>`;
  }).join('');
}

/* -------------------------------------------------------------------------
   5) Full menu (sticky category chips + a card grid per category) — menu.html
   ------------------------------------------------------------------------- */
function renderMenu() {
  const nav = document.getElementById('menuNav');
  const root = document.getElementById('menuRoot');
  if (!nav || !root) return;

  nav.innerHTML = state.cats.map((c) =>
    `<a class="chip" href="#${c.id}">${esc(pickCat(c))}</a>`
  ).join('');

  root.innerHTML = state.cats.map((c, ci) => `
    <section class="menu-cat reveal" id="${c.id}">
      <h3 class="menu-cat__title">${esc(pickCat(c))}</h3>
      <div class="menu-grid">${c.items.map((it, ii) => cardHTML(it, ci, ii)).join('')}</div>
    </section>`).join('');
}

/* -------------------------------------------------------------------------
   6) Booking form -> WhatsApp deep link (no backend)
   ------------------------------------------------------------------------- */
function initBooking() {
  const form = document.getElementById('bookingForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = (id) => (document.getElementById(id).value || '').trim();
    const name = v('bk-name'), phone = v('bk-phone'), date = v('bk-date'),
          time = v('bk-time'), guests = v('bk-guests'), comment = v('bk-comment');

    const L = {
      ru: { hi: 'Здравствуйте! Хочу забронировать стол в Efendi.', name: 'Имя', phone: 'Телефон', date: 'Дата', time: 'Время', guests: 'Гостей', comment: 'Комментарий' },
      kg: { hi: 'Салам! Efendi кафесинен стол брондогум келет.', name: 'Аты', phone: 'Телефон', date: 'Күнү', time: 'Убактысы', guests: 'Конок саны', comment: 'Комментарий' },
    }[lang];

    let msg = L.hi + '\n';
    if (name) msg += `\n${L.name}: ${name}`;
    if (phone) msg += `\n${L.phone}: ${phone}`;
    if (date) msg += `\n${L.date}: ${date}`;
    if (time) msg += `\n${L.time}: ${time}`;
    if (guests) msg += `\n${L.guests}: ${guests}`;
    if (comment) msg += `\n${L.comment}: ${comment}`;

    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
}

/* -------------------------------------------------------------------------
   7) Gallery lightbox (vanilla)
   ------------------------------------------------------------------------- */
function initLightbox() {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  if (!lb || !lbImg) return;
  const lbPh = document.getElementById('lightboxPh');
  const lbName = document.getElementById('lightboxName');
  const lbMeta = document.getElementById('lightboxMeta');
  const lbWeight = document.getElementById('lightboxWeight');
  const lbPrice = document.getElementById('lightboxPrice');
  const lbDesc = document.getElementById('lightboxDesc');
  const lbCap = document.getElementById('lightboxCap');

  const show = (el, html) => { if (!el) return; el.innerHTML = html || ''; el.style.display = html ? '' : 'none'; };

  // Photo mode (gallery): full uncropped image + optional caption, no panel chrome.
  function openPhoto(src, caption) {
    if (!src) return;
    lb.classList.add('is-photo'); lb.classList.remove('is-detail');
    lbImg.src = src; lbImg.alt = caption || ''; lbImg.style.display = '';
    if (lbPh) lbPh.style.display = 'none';
    show(lbName, ''); show(lbWeight, ''); show(lbPrice, ''); show(lbDesc, ''); if (lbMeta) lbMeta.style.display = 'none';
    show(lbCap, caption ? esc(caption) : '');
    reveal();
  }

  // Detail mode (dish card): photo OR placeholder + name + weight + price + desc.
  // Uses the same pickName/pickDesc/priceHTML as the cards (RU/KG + null price).
  function openDetail(it) {
    lb.classList.add('is-detail'); lb.classList.remove('is-photo');
    if (it.photo) { lbImg.src = it.photo; lbImg.alt = pickName(it); lbImg.style.display = ''; if (lbPh) lbPh.style.display = 'none'; }
    else { lbImg.removeAttribute('src'); lbImg.style.display = 'none'; if (lbPh) lbPh.style.display = ''; }
    show(lbName, esc(pickName(it)));
    const w = it.weight ? esc(it.weight) : '';
    show(lbWeight, w);
    show(lbPrice, priceHTML(it.price));
    if (lbMeta) lbMeta.style.display = (w || it.price !== undefined) ? '' : 'none';
    const d = pickDesc(it);                // '' when empty in both languages
    show(lbDesc, d ? esc(d) : '');         // omit the line entirely when empty
    show(lbCap, '');
    reveal();
  }

  function reveal() { lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); }
  const close = () => {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true');
    lbImg.removeAttribute('src');
  };

  // Gallery placeholder tiles carry data-lightbox="" (no real image) -> no-op.
  document.querySelectorAll('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => openPhoto(el.getAttribute('data-lightbox')));
  });

  // Delegated taps:
  //  - .gallery-photo  -> photo mode
  //  - .mcard (menu page, has data-c, NOT inside <a>) -> dish detail
  //  Teaser cards are <a> with no data-c, so they navigate (skipped here).
  const openFromTarget = (target) => {
    if (!target || !target.closest) return false;
    const gp = target.closest('.gallery-photo');
    if (gp) { openPhoto(gp.getAttribute('src'), gp.getAttribute('data-caption')); return true; }
    const card = target.closest('.mcard');
    if (card && card.dataset.c !== undefined && !card.closest('a')) {
      const cat = state.cats[+card.dataset.c];
      const it = cat && cat.items[+card.dataset.i];
      if (it) { openDetail(it); return true; }
    }
    return false;
  };
  document.addEventListener('click', (e) => { openFromTarget(e.target); });
  // Keyboard a11y: Enter/Space on a focused dish card opens the detail.
  document.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar')) {
      const card = e.target.closest && e.target.closest('.mcard[data-c]');
      if (card) { e.preventDefault(); openFromTarget(card); }
    }
    if (e.key === 'Escape') close();
  });

  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lightbox__close') || e.target.closest('.lightbox__close')) close(); });
}

/* -------------------------------------------------------------------------
   8) Mobile nav toggle
   ------------------------------------------------------------------------- */
function initNav() {
  const btn = document.getElementById('navToggle');
  const menu = document.getElementById('navMenu');
  if (!btn || !menu) return;
  const setOpen = (open) => {
    menu.classList.toggle('is-open', open);
    btn.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };
  btn.addEventListener('click', () => setOpen(!menu.classList.contains('is-open')));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
}

/* -------------------------------------------------------------------------
   9) Fade-in on scroll (soft reveal, no heavy animation)
   ------------------------------------------------------------------------- */
let revealObserver;
function observeReveals() {
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); revealObserver.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
  }
  document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => revealObserver.observe(el));
}

/* -------------------------------------------------------------------------
   10) Boot
   ------------------------------------------------------------------------- */
document.addEventListener('DOMContentLoaded', () => {
  injectLogos();
  document.querySelectorAll('.lang-btn').forEach((b) =>
    b.addEventListener('click', () => applyLang(b.dataset.lang))
  );
  applyLang(lang);     // static text + loading placeholder (state.cats still empty)
  initBooking();
  initLightbox();
  initNav();
  initStaticPhotos();  // overlay images/about-1|breakfast|vip-1.jpg if those files exist
  observeReveals();
  // set min date on booking date field to today
  const d = document.getElementById('bk-date');
  if (d) d.min = new Date().toISOString().split('T')[0];

  loadData();          // fetch menu+venue from Supabase, then render (or fall back to MENU)
  loadGallery();       // separate, isolated fetch for the Атмосфера gallery
});
