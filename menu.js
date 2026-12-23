/* مواد المنيو. عدّل الأسماء والأسعار هنا.
   [الرمز، عربي، English، السعر بالدينار أو null = عند الطلب، وصف عربي، English description]
   صورة كل مادة: photos/<الرمز>.jpg */
const MENU=[
{id:"hot",ar:"مشروبات ساخنة",en:"Hot drinks",items:[
  ["hot13","قهوة تركية","Turkish coffee",2000],
  ["hot14","قهوة عربية","Arabic coffee",2000],
  ["hot1","إسبريسو","Espresso",2000],
  ["hot2","إسبريسو دبل","Double espresso",3000],
  ["hot0","ريستريتو","Ristretto",2500],
  ["hot9","شاي عراقي","Iraqi tea",500],
  ["hot4","أمريكانو","Americano",3000],
  ["hot5","كورتادو","Cortado",3000],
  ["hot6","كابتشينو","Cappuccino",3500],
  ["hot7","كافيه لاتيه","Caffè latte",4000],
  ["hot8","كافيه موكا","Caffè mocha",4000],
  ["hot3","إسبريسو ماكياتو","Espresso macchiato",3000],
  ["hot10","شوكولاتة ساخنة","Hot chocolate",3000],
  ["hot11","شاي أعشاب","Herbal tea",2000],
  ["hot12","مشروب صحي","Healthy drink",2500]
]},
{id:"iced",ar:"قهوة باردة",en:"Iced coffee",items:[
  ["iced0","شاي مثلج","Iced tea",5000],
  ["iced1","أمريكانو مثلج","Iced americano",4000],
  ["iced2","لاتيه مثلج","Iced latte",4000],
  ["iced3","آيس سبانش لاتيه","Spanish latte",5000],
  ["iced4","كولد برو","Cold brew",4000],
  ["iced5","إسبريسو تونيك","Espresso tonic",5000],
  ["iced6","أفوغاتو","Affogato",5000],
  ["iced7","فرابوتشينو","Frappuccino",5000]
]},
{id:"cold",ar:"مشروبات باردة",en:"Cold drinks",items:[
  ["cold0","مياه معدنية","Mineral water",500],
  ["cold1","صودا","Soda water",1000],
  ["cold2","صودا ليمون","Lemon soda",1000],
  ["cold3","بيبسي","Pepsi",1000],
  ["cold4","بيبسي دايت","Diet Pepsi",1000],
  ["cold5","كوكا كولا","Coca-Cola",1000],
  ["cold6","كوكا كولا زيرو","Coca-Cola Zero",1000],
  ["cold7","سبرايت","Sprite",1000],
  ["cold8","سفن أب","7-Up",1000],
  ["cold9","فانتا","Fanta",1000],
  ["cold10","تايكر","Tiger",2500],
  ["cold11","ريد بول","Red Bull",3500],
  ["cold12","ريدبول مكسيكي","Mexican energy drink",4000]
]},
{id:"juice",ar:"عصائر طازجة",en:"Fresh juices",items:[
  ["juice0","عصير برتقال","Orange juice",5000],
  ["juice1","عصير جزر","Carrot juice",5000],
  ["juice2","عصير ليمون","Lemon juice",5000],
  ["juice3","عصير رمان","Pomegranate juice",5000],
  ["juice4","عصير أناناس","Pineapple juice",5000],
  ["juice5","عصير فراولة","Strawberry juice",5000],
  ["juice6","عصير تفاح","Apple juice",5000],
  ["juice7","نوتيلا بالموز","Nutella banana",5000],
  ["juice8","ليمون بالنعناع","Lemon mint",5000],
  ["juice9","فيرجن كولادا","Virgin colada",5000],
  ["juice10","كوكتيل فواكه","Fruit cocktail",6000],
  ["juice11","فيرجن موخيتو","Virgin mojito",4000]
]},
{id:"cocktail",ar:"كوكتيلات",en:"Cocktails",note:{ar:"مشروبات كحولية",en:"Contains alcohol"},items:[
  ["cocktail0","مارغريتا","Margarita",8000],
  ["cocktail1","سوربيه تيكيلا","Tequila sorbet",6000],
  ["cocktail3","بلو كاميكازي","Blue kamikaze",6000],
  ["cocktail4","سكس أون ذا بيتش","Sex on the beach",6000],
  ["cocktail5","ويسكي ساور","Whiskey sour",6000],
  ["cocktail6","جن تونك","Gin tonic",6000],
  ["cocktail7","فودكا إنرجي","Vodka energy",6000],
  ["cocktail8","فودكا كرانبيري","Vodka cranberry",6000],
  ["cocktail9","فودكا لايم","Vodka lime",6000],
  ["cocktail10","فودكا إسبريسو","Vodka espresso",6000],
  ["cocktail11","موهيتو","Mojito",4000],
  ["cocktail12","دراي مارتيني","Dry martini",6000],
  ["cocktail13","بينا كولادا","Piña colada",6000]
]},
{id:"wine",ar:"واين",en:"Wine",note:{ar:"مشروبات كحولية",en:"Contains alcohol"},items:[
  ["wine0","واين أبيض ربع","White wine, quarter",7000],
  ["wine1","واين أحمر ربع","Red wine, quarter",7000]
]},
{id:"shake",ar:"ميلك شيك",en:"Milkshakes",items:[
  ["shake0","ميلك شيك شوكولاتة","Chocolate milkshake",5000],
  ["shake1","ميلك شيك كراميل","Caramel milkshake",5000],
  ["shake2","ميلك شيك فراولة","Strawberry milkshake",5000],
  ["shake3","ميلك شيك فانيلا","Vanilla milkshake",5000],
  ["shake4","ميلك شيك فستق","Pistachio milkshake",5000],
  ["shake5","ميلك شيك سبيشل","Special milkshake",6000]
]},
{id:"smoothie",ar:"سموذي",en:"Smoothies",items:[
  ["smoothie0","سموذي توت أزرق","Blueberry smoothie",4500],
  ["smoothie1","سموذي فراولة","Strawberry smoothie",4500],
  ["smoothie2","سموذي خوخ","Peach smoothie",4500],
  ["smoothie3","سموذي مانجو","Mango smoothie",4500],
  ["smoothie4","سموذي برتقال","Orange smoothie",4500],
  ["smoothie5","سموذي توت أحمر","Red berries smoothie",4500],
  ["smoothie6","سموذي باشن فروت","Passion fruit smoothie",4500],
  ["smoothie7","سموذي سبيشل","Special smoothie",5000]
]},
{id:"dessert",ar:"حلويات ومعجنات",en:"Desserts & pastries",items:[
  ["dessert0","تشيز كيك سان سيباستيان","San Sebastian cheesecake",5000],
  ["dessert1","تشيز كيك توت أزرق","Blueberry cheesecake",5000],
  ["dessert2","تشيز كيك فراولة","Strawberry cheesecake",5000],
  ["dessert3","تشيز كيك فستق","Pistachio cheesecake",5000],
  ["dessert4","تشيز كيك لوتس","Lotus cheesecake",5000],
  ["dessert5","كيك ريد فيلفت","Red velvet cake",5000],
  ["dessert6","تيراميسو","Tiramisu",5000],
  ["dessert7","براونيز","Brownies",5000],
  ["dessert8","فوندان شوكولاتة","Chocolate fondant",5000],
  ["dessert9","كريب نوتيلا","Nutella crepe",4000],
  ["dessert10","كريب بستاشيو","Pistachio crepe",4500],
  ["dessert11","كريب لوتس","Lotus crepe",4500],
  ["dessert12","كريب فواكه","Fruit crepe",5500],
  ["dessert13","كريب مكسرات","Nuts crepe",6000],
  ["dessert14","كريب مشكل","Mixed crepe",6000],
  ["dessert15","وافل نوتيلا","Nutella waffle",4500],
  ["dessert16","وافل بستاشيو","Pistachio waffle",5000],
  ["dessert17","وافل لوتس","Lotus waffle",5000],
  ["dessert18","وافل فواكه","Fruit waffle",5500],
  ["dessert19","وافل مكسرات","Nuts waffle",6000],
  ["dessert20","بان كيك 8 قطع","Pancakes, 8 pieces",4000],
  ["dessert21","بان كيك 12 قطعة","Pancakes, 12 pieces",5000],
  ["dessert22","ماعون فواكه","Fruit platter",5000]
]},
{id:"ice",ar:"آيس كريم",en:"Ice cream",items:[
  ["ice0","فانيلا","Vanilla",4000],
  ["ice1","شوكولاتة","Chocolate",4000],
  ["ice2","كراميل","Caramel",4000],
  ["ice3","فراولة","Strawberry",4000],
  ["ice4","توت أزرق","Blueberry",4000],
  ["ice5","فستق","Pistachio",4000],
  ["ice6","قهوة","Coffee",4000]
]},
{id:"salad",ar:"مقبلات باردة وسلطات",en:"Cold appetizers & salads",items:[
  ["salad6","حمص باللحم","Hummus with meat",5000],
  ["salad0","حمص","Hummus",3000],
  ["salad2","سلطة سيزر","Caesar salad",6000],
  ["salad3","سلطة كول سلو","Coleslaw",6000],
  ["salad4","سلطة يونانية","Greek salad",5000],
  ["salad5","سلطة أفوكادو","Avocado salad",7000],
  ["salad1","فتوش","Fattoush",6000]
]},
{id:"crispy",ar:"مقرمشات ومقبلات",en:"Crispy & appetizers",items:[
  ["crispy0","ريزو باربكيو","Barbecue Rizo",6000],
  ["crispy1","ريزو كلاسيك","Classic Rizo",5500],
  ["crispy2","ريزو بالجبن","Cheese Rizo",6000],
  ["crispy3","حلقات البصل","Onion rings",5000],
  ["crispy4","أصابع موزاريلا","Mozzarella sticks",7000],
  ["crispy5","بطاطا مقلية كبير","French fries, large",3000],
  ["crispy7","بطاطا مقلية صغير","French fries, small",2000],
  ["crispy8","بطاطا بالجبن","Cheese fries",5000],
  ["crispy6","بطاطا ودجز","Potato wedges",4000]
]},
{id:"burger",ar:"برغر وسندويشات",en:"Burgers & sandwiches",items:[
  ["burger0","برغر لحم","Beef burger",5000],
  ["burger1","تشيز برغر","Cheeseburger",6000],
  ["burger2","برغر بالفطر","Mushroom burger",7000],
  ["burger3","تويستر","Twister",4500],
  ["burger4","صاج لحم","Beef saj",5000],
  ["burger5","صاج دجاج","Chicken saj",4000],
  ["burger6","بولو لحم","Beef polo",5000],
  ["burger7","بولو دجاج","Chicken polo",4000]
]},
{id:"shisha",ar:"أركيلة",en:"Shisha",items:[
  ["shisha0","تفاحتين","Two apples",5000],
  ["shisha1","علكة ونعناع","Gum & mint",5000],
  ["shisha2","علكة","Gum",5000],
  ["shisha3","علكة وبطيخ","Gum & melon",5000],
  ["shisha4","ليمون","Lemon",5000],
  ["shisha5","ليمون ونعناع","Lemon & mint",5000],
  ["shisha6","إنكليزي","English",5000],
  ["shisha7","بغدادي","Baghdadi",5000],
  ["shisha8","أركيلة بيت القهوة","Baet Alqahwa special",6000],
  ["shisha9","طبيعي","Natural",9000]
]}
];
