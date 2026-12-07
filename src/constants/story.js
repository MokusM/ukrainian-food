import { language } from '@/utils/language'

const texts = {
  uk: {
    intro: {
      title: 'Шість страв — шість країв',
      text: 'Український стіл не однаковий. Борщ у кожному краї варять по-своєму, сало на Закарпатті обсипають паприкою, а деруни найкраще знають на Поліссі. Тут шість страв і краї, з якими їх найчастіше пов’язують. А кутя — для всієї країни: з неї починається Святвечір.',
    },
    chapters: {
      borshch: {
        lead: 'Борщ варять у кожній українській родині — і в кожній по-своєму.',
        text: [
          'Основа одна: буряк, капуста, картопля й засмажка. А далі — як заведено вдома: хтось кладе квасолю, хтось гриби чи чорнослив, хтось заправляє салом, товченим із часником.',
          'На Полтавщині борщ варять на курячому чи гусячому бульйоні й часто подають із галушками.',
        ],
        serve: 'Зі сметаною, кропом і пампушками, натертими часником. Кажуть, найсмачніший він на другий день.',
        mark: { value: '2022', caption: 'культуру приготування українського борщу внесено до списку нематеріальної спадщини ЮНЕСКО' },
        pieces: ['beet-half', 'garlic-bulb', 'pampushka'],
      },
      varenyky: {
        lead: 'Вареники ліплять усією родиною: один розкачує тісто, другий кладе начинку, третій защипує.',
        text: [
          'Начинка буває яка завгодно — картопля, сир, капуста, гриби. А влітку, коли достигають вишні, — вареники з вишнями, солодкі й кислі водночас.',
          'Черкащина — Шевченків край і край вишневих садків. А в Черкасах вареникові навіть поставили пам’ятник.',
        ],
        serve: 'З вишень виймають кісточки й дають стекти соку, а цукор кладуть уже на тарілку, інакше сік прорве шов. Подають зі сметаною.',
        mark: { value: '1847', caption: '«Садок вишневий коло хати» — Шевченко пише ці рядки в казематі, згадуючи рідний край' },
        pieces: ['cherries-branch', 'varenyk', 'cherry-half'],
      },
      deruny: {
        lead: 'Деруни — страва з того, що завжди є під рукою: картопля, цибуля й сіль.',
        text: [
          'Назва — від слова «дерти»: картоплю дерли, тобто терли на тертці, віджимали й одразу смажили, поки не потемніла.',
          'Полісся, і Житомирщина зокрема, — картопляний край: на піщаних ґрунтах картопля родить добре.',
        ],
        serve: 'Гарячими, просто з пательні: зі сметаною, шкварками чи грибною підливою.',
        mark: { value: 'Коростень', caption: 'місто на Житомирщині, де щороку проводять свято деруна' },
        pieces: ['potato-half', 'onion-half', 'cracklings'],
      },
      holubtsi: {
        lead: 'Голубці — капустяне листя з начинкою, тушковане повільно, аж поки не стане м’яким.',
        text: [
          'Начинка залежить від дня: у будні — рис чи пшоно з м’ясом, у піст — гречка, пшоно, гриби або терта картопля.',
          'У Галичині голубці часто загортають у листя квашеної капусти — так вони виходять з кислинкою.',
        ],
        serve: 'Зі сметаною або томатною підливою зверху.',
        mark: { value: '12', caption: 'страв на Святвечір — і пісні голубці серед них' },
        pieces: ['cabbage-leaf', 'carrot-slice', 'tomato-half'],
      },
      kutia: {
        lead: 'Кутя — головна страва Святвечора. З неї починають вечерю, щойно на небі зійде перша зірка.',
        text: [
          'Варять її з пшениці, а заправляють розтертим маком, медом, горіхами й родзинками.',
          'Кутю ставлять на покуть — почесне місце під образами, поруч із дідухом.',
        ],
        serve: 'Охолодженою, у глибокій мисці посеред столу.',
        mark: { value: '1', caption: 'перша з дванадцяти пісних страв святвечірньої вечері' },
        pieces: ['wheat', 'walnut-kernel', 'honey-spoon'],
      },
      salo: {
        lead: 'Сало — закуска, з якої починається застілля.',
        text: [
          'Його солять із часником, коптять, варять у лушпинні цибулі, перекручують із часником на намазку — у кожному краї свій спосіб.',
          'На Закарпатті сало щедро обсипають меленою червоною паприкою — звичка від угорських сусідів.',
        ],
        serve: 'Тонкими скибками на житньому хлібі, із часником, зеленою цибулею й гострим перцем.',
        mark: { value: 'Солонина', caption: 'так сало називають на заході України' },
        pieces: ['rye-bread', 'chili', 'garlic-clove-wide'],
      },
    },
    feast: {
      title: 'Як накривають застілля',
      text: 'У застілля свій порядок: стіл заставляють закусками ще до гостей, а далі несуть перше, гаряче й наостанок солодке.',
      steps: [
        { name: 'Закуска', dishes: ['salo'], text: 'Сало з житнім хлібом, часником і цибулею, соління. Стіл уже накритий, коли сідають гості.' },
        { name: 'Перше', dishes: ['borshch'], text: 'Борщ у глибоких мисках і пампушки — одна тарілка на всіх.' },
        { name: 'Гаряче', dishes: ['holubtsi', 'deruny'], text: 'Голубці з печі й деруни просто з пательні.' },
        { name: 'Солодке', dishes: ['varenyky'], text: 'Вареники з вишнями, сметаною й цукром.' },
      ],
      eve: {
        title: 'А на Святвечір — інакше',
        text: 'Дванадцять пісних страв, без м’яса й молока, і перша серед них — кутя.',
        dish: 'kutia',
      },
    },
    atlas: {
      title: 'Мапа застілля',
      text: 'Кожна страва вишита ниткою свого кольору на своєму краї. Кутю вишито по всій мапі — Святвечір святкують усюди.',
      everywhere: 'уся Україна',
    },
    finale: {
      title: ['Шість страв.', 'Одне застілля.'],
      back: 'Повернутися до столу',
      note: 'Застілля — концепт промо-сайту української кухні. Фото страв згенеровано.',
      credit: { text: 'Межі областей на мапі: © учасники OpenStreetMap, geoBoundaries (ODbL)', href: 'https://www.openstreetmap.org/copyright' },
    },
  },
  en: {
    intro: {
      title: 'Six dishes, six regions',
      text: 'No two Ukrainian tables are alike. Every region makes borshch its own way, Transcarpathia dusts its salo with paprika, and nobody knows deruny like Polissia. Here are six dishes and the regions they’re most often tied to. Kutia belongs to the whole country: Christmas Eve begins with it.',
    },
    chapters: {
      borshch: {
        lead: 'Every Ukrainian family makes borshch, and every family makes it differently.',
        text: [
          'The base never changes: beets, cabbage, potatoes and onion sautéed with carrot. The rest is up to the household: some add beans, others mushrooms or prunes, others stir in salo pounded with garlic.',
          'In the Poltava region, borshch is simmered in chicken or goose broth and often served with halushky dumplings.',
        ],
        serve: 'With sour cream, dill and pampushky, little buns rubbed with garlic. They say it tastes best the next day.',
        mark: { value: '2022', caption: 'UNESCO adds the culture of Ukrainian borshch cooking to its list of intangible cultural heritage' },
        pieces: ['beet-half', 'garlic-bulb', 'pampushka'],
      },
      varenyky: {
        lead: 'Making varenyky is a family job: one person rolls the dough, another spoons in the filling, a third pinches them shut.',
        text: [
          'The filling can be almost anything: potato, farmer’s cheese, cabbage, mushrooms. But in summer, when the cherries ripen, it’s cherry varenyky, sweet and tart at once.',
          'The Cherkasy region is the homeland of Taras Shevchenko, Ukraine’s national poet, and a land of cherry orchards. The city of Cherkasy even has a monument to the varenyk.',
        ],
        serve: 'The cherries are pitted and left to drain, and the sugar is added only on the plate, or the juice would burst the seam. Served with sour cream.',
        mark: { value: '1847', caption: '“A cherry orchard by the house”: Shevchenko writes these lines in a prison cell, remembering home' },
        pieces: ['cherries-branch', 'varenyk', 'cherry-half'],
      },
      deruny: {
        lead: 'Deruny, or potato pancakes, are made from what’s always on hand: potatoes, onion and salt.',
        text: [
          'The name comes from the verb “derty,” to grate: potatoes were grated, squeezed dry and fried right away, before they could darken.',
          'Polissia, and the Zhytomyr region in particular, is potato country: potatoes grow well in its sandy soil.',
        ],
        serve: 'Hot from the pan, with sour cream, cracklings or mushroom gravy.',
        mark: { value: 'Korosten', caption: 'a city in the Zhytomyr region that holds a deruny festival every year' },
        pieces: ['potato-half', 'onion-half', 'cracklings'],
      },
      holubtsi: {
        lead: 'Holubtsi are cabbage rolls: stuffed cabbage leaves, stewed low and slow until they’re tender.',
        text: [
          'The filling depends on the day: rice or millet with meat on ordinary days, and buckwheat, millet, mushrooms or grated potato during a fast.',
          'In Galicia, in western Ukraine, holubtsi are often rolled in sauerkraut leaves, which gives them a tangy edge.',
        ],
        serve: 'Topped with sour cream or tomato sauce.',
        mark: { value: '12', caption: 'dishes on Christmas Eve, meatless holubtsi among them' },
        pieces: ['cabbage-leaf', 'carrot-slice', 'tomato-half'],
      },
      kutia: {
        lead: 'Kutia is the heart of Christmas Eve. Supper begins with it as soon as the first star comes out.',
        text: [
          'It’s made from wheat berries, dressed with ground poppy seeds, honey, walnuts and raisins.',
          'Kutia is set in the pokut, the place of honor beneath the icons, next to the didukh, a sheaf of wheat.',
        ],
        serve: 'Chilled, in a deep bowl in the middle of the table.',
        mark: { value: '1', caption: 'the first of the twelve meatless dishes of the Christmas Eve supper' },
        pieces: ['wheat', 'walnut-kernel', 'honey-spoon'],
      },
      salo: {
        lead: 'Salo, cured pork fat, is the first bite of every feast.',
        text: [
          'It’s salted with garlic, smoked, boiled in onion skins or ground with garlic into a spread: every region has its own way.',
          'In Transcarpathia, salo gets a generous coat of ground red paprika, a habit borrowed from Hungarian neighbors.',
        ],
        serve: 'In thin slices on rye bread, with garlic, green onions and hot peppers.',
        mark: { value: 'Solonyna', caption: 'what salo is called in western Ukraine' },
        pieces: ['rye-bread', 'chili', 'garlic-clove-wide'],
      },
    },
    feast: {
      title: 'How a feast is served',
      text: 'A feast has its own order: the table is covered with appetizers before the guests arrive, then come the first course, the hot dishes and, last of all, dessert.',
      steps: [
        { name: 'Appetizers', dishes: ['salo'], text: 'Salo with rye bread, garlic and onion, plus pickles. The table is already set when the guests sit down.' },
        { name: 'First course', dishes: ['borshch'], text: 'Borshch in deep bowls, with a shared plate of pampushky.' },
        { name: 'Hot dishes', dishes: ['holubtsi', 'deruny'], text: 'Holubtsi from the oven and deruny straight from the pan.' },
        { name: 'Dessert', dishes: ['varenyky'], text: 'Cherry varenyky with sour cream and sugar.' },
      ],
      eve: {
        title: 'Christmas Eve is different',
        text: 'Twelve dishes with no meat or dairy, and kutia comes first.',
        dish: 'kutia',
      },
    },
    atlas: {
      title: 'Map of the feast',
      text: 'Each dish is stitched in its own color over its home region. Kutia is stitched across the whole map: Christmas Eve is celebrated everywhere.',
      everywhere: 'all of Ukraine',
    },
    finale: {
      title: ['Six dishes.', 'One feast.'],
      back: 'Back to the table',
      note: 'A concept promo site for Ukrainian cuisine. The dish photos are AI-generated.',
      credit: { text: 'Region borders on the map: © OpenStreetMap contributors, geoBoundaries (ODbL)', href: 'https://www.openstreetmap.org/copyright' },
    },
  },
}

export const { intro, chapters, feast, atlas, finale } = texts[language]
