/* Presentation content. Items from project records are marked in the HTML; examples are labelled. */
var Q3=window.Q3={};
Q3.briefPts=['منتج: أعواد قطن طبيعية، ١٠٠ عود بطول ٧ سم.','هوية كاملة: اسم، شعار، ألوان، خط، نمط، أيقونات.','عبوة ورقية تبقى وتُعاد تعبئتها، وكيس تعبئة منفصل.','تطبيقات: قرطاسية، هدايا، ستاند عرض.','حملة إعلانية، فيديو، وملف InDesign تفاعلي.'];

Q3.plat=[
 {n:'Pinterest',u:'https://www.pinterest.com/search/pins/?q=cotton%20flower%20packaging',d:'لوحات مزاج سريعة: ألوان، ملمس، إحساس.',q:'cotton flower packaging'},
 {n:'Behance',u:'https://www.behance.net/search/projects?search=refillable%20packaging',d:'مشاريع كاملة: كيف بنى غيرنا الهوية خطوة بخطوة.',q:'refillable packaging'},
 {n:'Dribbble',u:'https://dribbble.com/search/cotton-logo',d:'شعارات وأيقونات: حلول الرمز والحرف.',q:'cotton logo'},
 {n:'Packaging of the World',u:'https://packagingoftheworld.com/?s=cotton',d:'أرشيف تغليف: آليات فتح وخامات حقيقية.',q:'cotton'},
 {n:'Freepik',u:'https://www.freepik.com/search?query=cotton%20boll',d:'صور ومراجع للشكل الطبيعي (تحققي من الترخيص).',q:'cotton boll'},
 {n:'Adobe Color',u:'https://color.adobe.com/explore',d:'استخراج لوحة ألوان من صورة مرجعية.',q:'Extract Theme'}
];
Q3.kw=[
 {h:'الشكل',ar:['زهرة القطن','لوزة القطن','بتلات خمس','شكل عضوي'],en:['cotton boll macro','five petal flower shape','organic soft shapes']},
 {h:'التغليف',ar:['تغليف قابل لإعادة التعبئة','علبة ورقية بغطاء','تغليف مستدام'],en:['refillable paper packaging','hinged lid paperboard box','cotton swab packaging design']},
 {h:'اللون والمزاج',ar:['ألوان هادئة','توتي وعاجي','نعومة'],en:['berry and ivory palette','soft pastel skincare branding','calm minimal cosmetic']},
 {h:'الخط والشعار',ar:['شعار عربي ناعم','دمج رمز مع حرف'],en:['arabic logotype soft curves','letter and symbol merge logo']}
];

Q3.pcomp=[
 ['الهدف','#F0CE83','ولّد صورة منتج واقعية لعبوة قُطنة المغلقة.'],
 ['السياق','#A9BBC0','مشروع جامعي لعلامة أعواد قطن. العبوة زهرة بخمس بتلات، بغطاء متصل.'],
 ['المراجع','#D9A6A8','الصورة ١ هي المرجع المعتمد، والصورة ٢ هي الداي لاين، والصورة ٣ هي دليل الهوية.'],
 ['وصف التصميم','#cfe0c3','كرتون مطفي بملمس ألياف، وإضاءة Softbox من أعلى اليسار، على خلفية رمادية سادة.'],
 ['القيود','#eab0b0','لا تُعد رسم الشعار ولا الباترن. الجدران سادة #783B50، ولا نصوص جديدة.'],
 ['المقاسات والمخرجات','#d4c6ec','دقة 4K، زاوية ثلاثة أرباع، والعبوة كاملة مع هامش فارغ.'],
 ['المراجعة','#f3cfa6','اعرض نسخة واحدة أولًا، وسأرسل ملاحظاتي قبل أي نسخة أخرى.']
];

/* her real prompt to Claude (Dec 2026), abridged */
Q3.brief5=[
 ['g','أريد تعديل قالب التغليف الحالي «Cloud Dispenser Box Dieline» ليصبح شكل الصندوق من الأعلى مستوحى بوضوح من زهرة القطن ذات الخمس بتلات، بدل الشكل الحالي الذي يشبه الغيمة.'],
 ['d','اجعل محيط الغطاء والقاعدة على شكل زهرة قطن بخمس بتلات مستديرة ومتناسقة. استخدم انحناءات ناعمة وطبيعية، دون زوايا حادة أو تعرجات مبالغ فيها. يجب أن يتطابق محيط الغطاء مع محيط القاعدة تمامًا عند الإغلاق.'],
 ['c','العبوة ليست مجرد صندوق للعرض: تفتح من الأعلى بغطاء متصل بمفصلة عملية، وتحتوي على أعواد الأذن مرتبة، وتتحول بعد نفاد الأعواد إلى منظم دائم، وتسمح بإعادة تعبئة الأعواد دون إتلاف الصندوق.'],
 ['r','ألوان الهوية: Deep Berry وCotton Rose وButter Yellow وMist Blue وWarm Ivory، والباترن الجديد المعتمد المستوحى من زهرة القطن، وأسلوب الرسوم والتفاصيل الزخرفية الموجودة في التصميم.'],
 ['k','لا تغيّر شعار قُطنة المعتمد أو مساراته. حافظ على طبقات القص والثني والطباعة منفصلة بأسمائها وألوانها التقنية. لا تفترض أن القالب القديم سيظل صالحًا بعد تغيير المحيط، وأعد حساب أبعاد الأجزاء المتصلة به.'],
 ['o','أريد منك تقديم: ١. منظور علوي للعبوة المغلقة. ٢. منظور للعبوة مفتوحة يوضح الغطاء والمفصلة. ٣. منظور داخلي. ٤. منظور يوضح تحولها إلى منظم. ٥. قالب Dieline مسطح ومحدّث قابل للتصنيع.'],
 ['v','لا تحذف القالب الأصلي ولا تستبدله. أنشئ نسخة جديدة، واعرض التصورات أولًا قبل اعتماد خطوط القص النهائية.']
];
Q3.b5keys={g:['الهدف','#F0CE83'],c:['السياق','#A9BBC0'],r:['المراجع','#D9A6A8'],d:['وصف التصميم','#cfe0c3'],k:['القيود','#eab0b0'],o:['المخرجات','#d4c6ec'],v:['المراجعة','#f3cfa6']};

Q3.tplAR=`الهدف: [ماذا تريدين بالضبط؟ جملة واحدة]
السياق: [المشروع، الجمهور، أين سيُستخدم الناتج]
المراجع المرفقة: الصورة ١ = [..]، الصورة ٢ = [..]، الصورة ٣ = [..]
وصف التصميم: [الشكل، الخامة، الألوان بأكواد HEX، الإضاءة، الزاوية]
القيود: لا تغيّر [الشعار/الباترن/النص]. لا تضف [..]. حافظ على [..]
المقاسات والمخرجات: [المقاس، الدقة، الصيغة، عدد النسخ]
المراجعة: اعرض نسخة واحدة أولًا، وانتظر ملاحظاتي قبل المتابعة.`;
Q3.tplEN=`[Goal] Premium photorealistic product photograph of [object] shown in the reference image.
[Keep] Same camera angle, shape, proportions and layout. Do not redesign, do not add or remove any element, no new text.
[Describe] [material + texture], [colors with HEX], [lighting direction], [mood].
[Exclude] No logo redraw, no pattern, no extra props.
[Output] [aspect ratio], whole object visible, generous empty margin, plain [grey] background.`;

Q3.logoSteps=[
 {t:'كتابة الاسم',tools:[['Type Tool','T']],d:'نكتب «قطنة» بخط العلامة. النص هنا «حيّ» وقابل للتعديل.'},
 {t:'اختيار الخط',tools:[['Character','Ctrl+T']],d:'نقارن شخصيات خطوط مختلفة. Readex Pro ناعم وحديث وودود، والدليل اعتمده وحده.'},
 {t:'تحويل إلى مسارات',tools:[['Create Outlines','Shift+Ctrl+O']],d:'Type › Create Outlines. الحروف صارت أشكالًا يمكن تعديل كل نقطة فيها.'},
 {t:'نقاط الارتكاز',tools:[['Direct Selection','A']],d:'تظهر نقاط الارتكاز والمقابض. العدد كبير، والتبسيط جزء من العمل.'},
 {t:'تعديل الانحناءات',tools:[['Direct Selection','A'],['Pen','P']],d:'نسحب نقطة مع مقابضها، فيتغير انحناء الحرف.'},
 {t:'رسم رمز القطن',tools:[['Pen','P'],['Curvature','Shift+`']],d:'نرسم لوزة القطن بمنحنيات قليلة: فصوص منتفخة، وأوراق كأس، ولمسات وردية.'},
 {t:'دمج الرمز والحروف',tools:[['Shape Builder','Shift+M']],d:'الزهرة تأخذ مكان حلقة التاء المربوطة، فتصبح جزءًا من الكلمة.'},
 {t:'التوازن والمسافات',tools:[['Smart Guides','Ctrl+U']],d:'النقاط الخمس توزع الثقل. المساحة الآمنة بارتفاع نقطة واحدة.'},
 {t:'المقارنة بالأصل',tools:[['Outline View','Ctrl+Y']],d:'مسارات الشعار المعتمد كما في ملف الهوية، في وضع المسارات.'},
 {t:'النسخ اللونية',tools:[['Recolor Artwork','Edit › Edit Colors']],d:'الأساسية، وعاجي على توتي، وعلى أصفر زبدي، والأحادية.'}
];
Q3.palette=[
 {n:'Warm Ivory',ar:'عاجي دافئ · أساسي',hex:'#F5EEE5',rgb:'245 / 238 / 229',cmyk:'3 / 4 / 8 / 0',p:55,dark:false},
 {n:'Deep Berry',ar:'توتي داكن · رئيسي',hex:'#783B50',rgb:'120 / 59 / 80',cmyk:'44 / 82 / 49 / 28',p:20,dark:true},
 {n:'Cotton Rose',ar:'وردي قطني · ثانوي',hex:'#D9A6A8',rgb:'217 / 166 / 168',cmyk:'13 / 38 / 24 / 0',p:15,dark:false},
 {n:'Mist Blue',ar:'أزرق ضبابي · مساعد',hex:'#A9BBC0',rgb:'169 / 187 / 192',cmyk:'34 / 18 / 20 / 0',p:7,dark:false},
 {n:'Butter Yellow',ar:'أصفر زبدي · إبراز',hex:'#F0CE83',rgb:'240 / 206 / 131',cmyk:'6 / 18 / 57 / 0',p:3,dark:false}
];
Q3.type=[
 {w:500,r:'العناوين · Medium 500',s:'نعومة تبدأ من التفاصيل',fs:34},
 {w:400,r:'العناوين الفرعية · Regular 400',s:'عناية يومية بلمسة طبيعية',fs:24},
 {w:300,r:'النصوص · Light 300',s:'أعواد قطن طبيعية بالكامل، في عبوة ورقية تُعاد تعبئتها وتبقى معك كل يوم.',fs:17},
 {w:600,r:'التفاصيل · SemiBold 600',s:'١٠٠٪ قطن طبيعي · ٢٠٠ عود · عبوة تُعاد تعبئتها',fs:16}
];
Q3.icons=[['swabs','أعواد الأذن'],['boll','زهرة القطن'],['nature','إلهام من الطبيعة'],['refill','إعادة التعبئة'],['reuse','عبوة قابلة لإعادة الاستخدام'],['care','عناية يومية']];
Q3.dims=[['البصمة بين أطراف البتلات','٩٤ مم'],['ارتفاع العبوة مغلقة','٧٤ مم'],['الارتفاع الداخلي','٧٢ مم'],['جدار الجسم (كرتون ٢ مم)','٢٨٦٫٦ × ٣٨'],['حافة الغطاء (كرتون ١ مم)','٣٠٦٫٨ × ٤٨'],['شريط الموجات','٣٠٦٫٨ × ٢٦'],['لسان اللصق لكل شريط','١٢ مم'],['الخلوص','١٫٢ مم']];
Q3.hots=[
 {x:12.8,y:17.8,t:'غطاء القاعدة',d:'لوحة مطبوعة أسفل العبوة بـ Pattern Dark، بشكل الزهرة نفسه.'},
 {x:37.4,y:18.5,t:'لوحة الأرضية',d:'كرتون ٢ مم من الداخل، تُلصق فوق ألسنة الجدار بعد طيها.'},
 {x:61.9,y:18.5,t:'لوحة الغطاء العلوية',d:'الوجه المطبوع، وفيها Bleed ٣ مم حول خط القص.'},
 {x:86.5,y:18.5,t:'اللوحة الداخلية للغطاء',d:'تُلصق فوق ألسنة حافة الغطاء من الداخل فتخفيها.'},
 {x:34.7,y:52,t:'جدار الجسم',d:'٢٨٦٫٦ × ٣٨ مم من كرتون ٢ مم، مع ١٢ مم لصق، والدرز في الخلف.'},
 {x:33.6,y:45.5,t:'الفتحة الأمامية',d:'٣٤ × ١٢ مم في منتصف الجدار لسحب العود.'},
 {x:66.5,y:49.5,t:'لسان اللصق',d:'١٢ مم إضافية تُلصق خلف بداية الشريط لإغلاق الحلقة.'},
 {x:86.1,y:49,t:'شريط الإغلاق',d:'١١٠ × ٣٥ مم بـ Pattern Dark، ويُثبَّت بزر ذهبي Ø ١٠ مم.'},
 {x:35.7,y:73.2,t:'حافة الغطاء',d:'٣٠٦٫٨ × ٤٨ مم من كرتون ١ مم مطبوع، وعليها تحزيز خفيف عند الوصلات.'},
 {x:24.5,y:65.5,t:'ألسنة الطي',d:'تنطوي للداخل على الخط الأزرق، وتُلصق عليها اللوحة الداخلية.'},
 {x:35.7,y:92.5,t:'شريط الموجات',d:'٣٠٦٫٨ × ٢٦ مم يلتف حول قاعدة الجسم من الخارج.'}
];
Q3.dieLayers=[['art','التصميم',null],['cut','قص','#e2002b'],['fold','طي','#0072ce'],['score','تحزيز','#00a3a3'],['bleed','Bleed','#e6007e'],['safe','آمنة','#00a651']];
Q3.cuts=[['psd_01.webp','Background'],['psd_02.webp','Surface'],['psd_05.webp','Light halo'],['psd_18.webp','Cotton'],['psd_25.webp','Product'],['psd_13.webp','Box cast shadow'],['psd_15.webp','Contact shadow'],['psd_06.webp','Softbox floor']];
Q3.groupsInfo={'Background':'الخلفية: لون Deep Berry مسطح، ثم «سطح فوتوغرافي» بشفافية ٨٦٪ يعطي ملمسًا.','Lighting':'الإضاءة: هالة خلف القطن، وسوفت بوكس على الأرض، وتعتيم Multiply في الأعلى يركّز العين.','Shadows':'الظلال منفصلة لكل نوع: Contact تحت الجسم مباشرة، وCast ممتد، وAmbient ناعم. كلها Multiply.','Cotton Flower':'لوزة القطن الأصلية، وفوقها طبقات مقصوصة (Clipping) تلوّنها وتظللها دون لمس الصورة.','Product':'العبوة المفتوحة، وفوقها Softbox بوضع Screen يضيء جانبها بالاتجاه نفسه.','Color Adjustments':'Warm Bounce بوضع Soft Light وشفافية ٩٪ يوحّد حرارة كل العناصر.'};
Q3.scenes=[
 {t:0,e:4.47,name:'لوزة القطن',d:'ماكرو للوزة قطن بضوء دافئ.',p:'Extreme macro shot of a single natural open cotton boll, backlit by warm golden light, very slow push-in, shallow depth of field, calm and pure mood, 16:9, no text, no logo.'},
 {t:4.47,e:8.93,name:'العبوة',d:'العبوة المغلقة على سطح بيج، وفرع قطن في الخلفية.',p:'A closed five-petal flower-shaped paperboard box with deep berry walls and a cream lid on a beige linen tabletop, a dried cotton branch softly blurred in the background, soft diagonal window light and shadows, slow push-in, premium product commercial, 16:9, no text, no logo.'},
 {t:8.93,e:13.4,name:'الفتح',d:'يد ترفع الغطاء المتصل فتظهر الأعواد.',p:'Close-up of a woman\'s hand lifting the hinged lid of a flower-shaped box, revealing neatly stacked bamboo cotton swabs inside, smooth natural motion, warm soft light, shallow depth of field, 16:9, no text, no logo.'},
 {t:13.4,e:17.87,name:'الاستخدام',d:'عبوتان، مغلقة ومفتوحة، ويد تلتقط عودًا.',p:'Two flower-shaped boxes on a beige surface, one closed and one open; a hand gently picks a single bamboo cotton swab from the open box, soft window light, slow camera drift, 16:9, no text, no logo.'},
 {t:17.87,e:23.04,name:'الختام',d:'العبوة من الأمام وحدها مع عودين، ليُحفظ الشكل.',p:'Hero product shot: a closed flower-shaped box, front view, on a beige surface with two bamboo cotton swabs beside it, very slow push-in, soft studio light, clean empty space for a logo, 16:9, no text.'}
];
Q3.sb=[[2.2,0],[6.7,1],[11.2,2],[15.6,3],[20.5,4]];
Q3.vo=`مِنْ قَلْبِ الطَّبِيعَةِ… تَبْدَأُ النُّعُومَة. (وقفة)
قُطْنٌ طَبِيعِيٌّ، فِي عُبْوَةٍ عَلَى شَكْلِ زَهْرَة.
افْتَحِيهَا كُلَّ يَوْم… وَاحْتَفِظِي بِهَا دَائِمًا. (وقفة)
وَعِنْدَمَا تَنْتَهِي الأَعْوَاد، جَدِّدِيهَا بِكِيسِ التَّعْبِئَة.
قُطْنَة… لِلنُّعُومَةِ شَكْلٌ آخَر.`;
Q3.voPrompt=`اكتب سيناريو لفيديو إعلاني مدته ٢٣ ثانية لعلامة «قُطنة» لأعواد القطن.
الرسالة: النعومة تبدأ من الطبيعة، والعبوة تبقى وتُعاد تعبئتها.
قسّمه إلى ٥ مشاهد في جدول: الوقت، المشهد، حركة الكاميرا، التعليق الصوتي، الصوت والموسيقى.
التعليق بالفصحى مع التشكيل، ولا يتجاوز ٤٥ كلمة، مع (وقفة) حيث يلزم.
ثم اكتب لكل مشهد برومت فيديو بالإنجليزية، لا يطلب أي شعار أو نص على الشاشة.`;
Q3.vox=[[0.5,3.6,'من قلب الطبيعة…'],[5.0,8.4,'قطن طبيعي، في عبوة زهرة'],[9.4,12.9,'افتحيها كل يوم…'],[13.9,17.4,'جدّديها بكيس التعبئة'],[18.4,22.4,'قُطنة… للنعومة شكل آخر']];
Q3.pages=[[1,'الرئيسية'],[2,'الموك أب'],[3,'الداي لاين'],[4,'الخامات'],[5,'التطبيقات'],[6,'الفيديو'],[7,'الاستدامة'],[8,'بوست إت'],[9,'ستاند العرض']];
Q3.links=['Qutna Nature.psd','Qutna.mp4','Die.pdf','Bloom_clean_v3.png','Boutique.png','Cinema.png','Materials.png','Minimal.png','PetalNote.png','Ritual.png','Photo16.png','magnific_qutna-approved-reference.png'];
Q3.fin=[['m_box_approved.webp','العبوة الزهرية','b2'],['ai_closed_v3.webp','العبوة المغلقة'],['m_pouch_34.webp','كيس التعبئة'],['m_bcards.webp','بطاقات العمل'],['m_envelope.webp','المغلف'],['m_thanks.webp','بطاقة الشكر'],['m_gift_women.webp','هدية نسائية'],['m_gift_men.webp','هدية رجالية'],['m_pop.webp','ستاند العرض','b2'],['ind_1.webp','البوستر'],['ind_8.webp','بوست إت'],['id_4.webp','نسخ الشعار']];
window.MAG3={"WD": {"id": "WD4a68vcXe", "tool": "text-to-image", "model": "Google Nano Banana Pro", "date": "2026-12-15", "p": "Turn this 3D render into a real premium commercial studio product photograph of the exact same object. Keep the exact same camera angle, framing, box shape, proportions, open lid position, printed artwork, wave stripes, colors and layout — do not redesign, do not add or remove any element, no text changes. Make it photographically real: printed matte paperboard with fine paper fiber texture and subtle satin sheen, crisp slightly rounded board edges with visible board thickness, soft studio softbox light from the upper left with gentle fill, natural soft shadows and ambient occlusion inside the box and under the lid, realistic hinge where the lid joins the base. The cotton swabs: identical natural bamboo sticks all the same length and thickness, neatly stacked, with soft fluffy fibrous white cotton tips. Plain seamless light grey studio background, soft contact shadow under the box."}, "UP": {"id": "UPqY6zlwny", "tool": "retouch", "model": "Google Nano Banana Pro", "date": "2026-12-15", "p": "The open box is generously filled about 85-90% full with many identical natural bamboo cotton swabs lying horizontally in neat, even layers that fill the whole flower-shaped interior right up to the curved inner walls, following the petal shape, not a rectangular block in the middle. All swabs are the same length and thickness, with soft smooth fluffy oval white cotton tips. Subtle natural variation in position and slight angles, a few swabs gently crossing, realistic soft contact shadows between swabs and against the inner walls, same soft studio light from the upper left. Photorealistic premium product photography."}, "BH": {"id": "Bhz4acXoQR", "tool": "text-to-image", "model": "Google Nano Banana Pro", "date": "2026-12-16", "p": "Premium commercial studio product photograph of ONLY the closed flower-shaped box shown on the left of the reference image, same three-quarter camera angle, same shape, same scalloped five-lobed outline, same proportions and closure. Real printed rigid paperboard box: the lid top is warm ivory with the same composition as the reference (logo area top right, cotton flower line drawing on the left, the yellow, pink and light blue waves at the bottom, thin golden yellow outline around the lid edge). Make the outer side walls plain solid deep berry (#783B50) with NO pattern, no flowers, no dots — completely plain matte berry paper. Realistic matte paper texture with soft satin sheen, crisp board edges with slight thickness, soft studio softbox light from the upper left, gentle realistic shading and contact shadow. Plain seamless light grey background. Photorealistic, high-end packaging photography, not a vector illustration."}, "lib": [{"t": "خلفية عاجية", "id": "rga6kvwxtc", "model": "GPT 2.6", "date": "2026-12-15", "p": "Empty seamless studio backdrop in warm ivory (#F5EEE5) paper sweep, soft diffused daylight from the upper left, very gentle gradient and subtle natural paper texture, soft floor-to-wall curve, no objects, no props, no text, premium photorealistic cosmetic advertising background, tall vertical composition"}, {"t": "خلفية توتي", "id": "9ZjMPj1NYZ", "model": "GPT 2.6", "date": "2026-12-15", "p": "Empty seamless studio backdrop in deep berry color (#783B50) matte paper sweep, soft diffused light from the upper left with a gentle lighter glow behind center, subtle paper texture, soft floor-to-wall curve, no objects, no props, no text, premium photorealistic cosmetic advertising background, tall vertical composition"}, {"t": "خلفية أزرق ضبابي", "id": "cp4WzPL0eP", "model": "GPT 2.6", "date": "2026-12-15", "p": "Empty minimalist photography studio backdrop, seamless curved paper sweep in soft mist blue (#A9BBC0), soft diffused studio key light from the upper left, gentle gradient falloff and subtle floor shadow, large clean empty space, no objects, no text, premium commercial product photography background, photorealistic, matte paper texture"}, {"t": "لوزة قطن", "id": "MBiVcZVDCm", "model": "GPT 2.6", "date": "2026-12-15", "p": "A single natural open cotton boll with fluffy white cotton and dry brown bracts, realistic macro product photography, isolated on a plain solid medium grey background, soft studio light from the upper left, sharp fine fiber detail, whole object visible with generous empty margin, no leaves, no shadow on the background, no text"}, {"t": "فرع قطن", "id": "4RxVPZg9Aa", "model": "Google Nano Banana 3", "date": "2026-12-15", "p": "A small cluster of three dried natural cotton bolls on a short dry brown twig, open bolls with fluffy white cotton and dry brown sepals, no green leaves, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic product photography, generous empty margin"}, {"t": "كومة قطن", "id": "w4bnUyo7EI", "model": "GPT 2.6", "date": "2026-12-15", "p": "A soft heap of fluffy white natural cotton balls and loose cotton tufts piled together, isolated on a plain flat mid-grey background, soft diffused studio light from the upper left, realistic fibrous texture, photorealistic macro product photography, no other objects, generous empty margin around the subject"}, {"t": "ألياف القطن", "id": "6AspNAniJO", "model": "GPT 2.6", "date": "2026-12-15", "p": "Thin wispy strands of pulled white cotton fibers floating, airy translucent cotton wisps, isolated on a plain flat dark charcoal background, soft studio light from the upper left, photorealistic macro photography, no other objects, generous empty margin"}, {"t": "منصة قطنية", "id": "LwCj1EFswO", "model": "GPT 2.6", "date": "2026-12-15", "p": "A single large soft fluffy cloud-like mass of pure white natural cotton fibers, shaped like a floating cushion platform with a slightly flattened top surface, isolated on a plain solid medium grey background, soft studio light from the upper left, realistic fine fiber detail, premium product photography, entire object visible with generous empty margin around it, no shadow on the background, no text"}, {"t": "عود ماكرو", "id": "aFMsvk8fSh", "model": "GPT 2.6", "date": "2026-12-15", "p": "Extreme macro close-up of a single bamboo cotton swab lying diagonally, natural light bamboo stick with fluffy white cotton tips on both ends, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic macro product photography, sharp fiber detail, generous empty margin"}, {"t": "أعواد متناثرة", "id": "huTjmkgvqL", "model": "GPT 2.6", "date": "2026-12-15", "p": "A few bamboo cotton swabs casually scattered and crossing each other, natural light bamboo sticks with fluffy white cotton tips, top-down view, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic product photography, generous empty margin"}, {"t": "يد تمسك عودًا", "id": "lJQ2sM0gv9", "model": "Google Nano Banana 3", "date": "2026-12-15", "p": "An elegant feminine hand with soft natural skin and short clean nude manicured nails gently holding a single bamboo cotton swab between thumb and index finger, wrist entering from the right edge of the frame, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic beauty product photography, no jewelry, generous empty margin"}, {"t": "يد تلتقط", "id": "N2LD9aI6D9", "model": "Google Nano Banana 3", "date": "2026-12-15", "p": "An elegant feminine hand with soft natural skin and short clean nude manicured nails reaching down from the top of the frame in a delicate pinching gesture, as if picking a small item from a box below, empty fingers, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic beauty photography, no jewelry, generous empty margin"}, {"t": "يدان بالقطن", "id": "iGle6uY3uK", "model": "Google Nano Banana 3", "date": "2026-12-15", "p": "Two elegant feminine hands with soft natural skin and short nude manicured nails gently cupped together palms up holding a soft fluffy cloud of white cotton, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic beauty photography, no jewelry, generous empty margin"}, {"t": "ساتان وردي", "id": "iGle6Ys3uK", "model": "GPT 2.6", "date": "2026-12-15", "p": "A flowing soft draped piece of silky matte satin fabric in cotton rose pink (#D9A6A8), elegant gentle folds and waves, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic product photography, no other objects, generous empty margin"}, {"t": "موسلين عاجي", "id": "lJQ2s9zgv9", "model": "GPT 2.6", "date": "2026-12-15", "p": "A soft loosely folded and draped warm ivory (#F5EEE5) cotton muslin fabric with natural gentle wrinkles, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic product photography, no other objects, generous empty margin"}, {"t": "شريط توتي", "id": "ksmKqCu16B", "model": "GPT 2.6", "date": "2026-12-15", "p": "A long flowing ribbon of matte satin-silk fabric in deep berry color (#783B50), floating in mid-air in a smooth elegant S-curve with soft folds, isolated on a plain solid light grey background, soft studio light from the upper left, realistic fabric texture, not glossy, entire ribbon visible with generous empty margin, no shadow on the background, no text"}, {"t": "منصة عرض", "id": "nVymz17YQD", "model": "GPT 2.6", "date": "2026-12-15", "p": "A low round cylindrical display podium in warm ivory (#F5EEE5) matte plaster, empty top, seen from slightly above at a three-quarter angle, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic product photography, no objects on it, generous empty margin"}, {"t": "منصتان", "id": "lJQ2sodgv9", "model": "GPT 2.6", "date": "2026-12-15", "p": "Two stacked round display podiums, a wider low one in cotton rose pink (#D9A6A8) with a smaller taller one in butter yellow (#F0CE83) on top, matte plaster finish, empty tops, slightly above three-quarter view, isolated on a plain flat mid-grey background, soft studio light from the upper left, photorealistic product photography, generous empty margin"}, {"t": "ظل نافذة", "id": "s7uZL8Hl8e", "model": "GPT 2.6", "date": "2026-12-15", "p": "Soft natural window light shadow pattern falling diagonally across a plain white wall, gentle blurred window frame shadows from the upper left, warm afternoon light, high-key, no objects, no plants, no leaves, photographic light overlay texture for compositing"}, {"t": "كيس التعبئة من المرجع", "id": "gOQg7GbSXO", "model": "GPT 2.6", "date": "2026-12-15", "p": "Product photograph of exactly the same Qutna refill pouch shown in the reference image (the stand-up refill pouch in the social post): warm ivory kraft-paper stand-up pouch with a deep berry and gold curved band at the bottom, hang hole at the top, the original Qutna logo and its printed Arabic text, and a clear window showing white cotton swabs with natural bamboo sticks. Keep the pouch shape, colors, layout and printed text exactly as in the reference, do not redesign or add anything, no recycling symbols. Front view, standing upright, isolated alone on a plain solid medium grey background, soft studio key light from the upper left, premium commercial product photography, photorealistic, whole pouch visible with generous empty margin, no shadow on the background"}]};

/* ===== v3 additions ===== */
Q3.toolbox=[
 ['البحث والمراجع',[
  ['Pinterest','https://www.pinterest.com','لوحات المزاج: ألوان، ملمس، إحساس.'],
  ['Behance','https://www.behance.net','مشاريع كاملة ومراحل عملها.'],
  ['Packaging of the World','https://packagingoftheworld.com','أرشيف تغليف: آليات فتح وخامات.'],
  ['Dribbble','https://dribbble.com','شعارات وأيقونات وحلول الرمز.']]],
 ['الذكاء الاصطناعي',[
  ['ChatGPT','https://chatgpt.com','أفكار وصياغة وصور مفاهيمية.'],
  ['Claude','https://claude.ai','تحليل، برومتات، داي لاين، تركيب الهوية.'],
  ['Magnific','https://www.magnific.com','صور واقعية، Retouch، إزالة خلفية، تكبير.']]],
 ['التصميم والهوية',[
  ['Illustrator','https://helpx.adobe.com/illustrator/user-guide.html','الشعار والأيقونات والنمط والداي لاين.'],
  ['Photoshop','https://helpx.adobe.com/photoshop/user-guide.html','دمج الصور والإضاءة والظلال والإعلان.'],
  ['InDesign','https://helpx.adobe.com/indesign/user-guide.html','ترتيب الصفحات والأزرار وPDF التفاعلي.'],
  ['Google Fonts','https://fonts.google.com/specimen/Readex+Pro','خط Readex Pro المجاني.'],
  ['Adobe Color','https://color.adobe.com','استخراج لوحة ألوان من صورة.']]],
 ['الفيديو والصوت',[
  ['Canva','https://www.canva.com','توليد مقاطع الفيديو والمونتاج.'],
  ['ElevenLabs','https://elevenlabs.io','التعليق الصوتي بالعربية.']]]
];
Q3.decisions=[
 ['المشكلة','عبوة الأعواد تُرمى بعد انتهاء محتواها','عبوة جميلة تبقى، وكيس تعبئة خفيف'],
 ['الجمهور','تهتم بروتين عناية يومي هادئ','ألوان هادئة، وخط ناعم، ومساحات فارغة'],
 ['الهدف','نعومة ونقاء وعناية يومية','زهرة القطن مصدر الشكل والنمط والشعار'],
 ['القيد','١٠٠ عود بطول ٧ سم','ارتفاع داخلي ٧٢ مم، وبصمة ≈ ٩٤ مم'],
 ['القيد','خط واحد هو Readex Pro','أربعة أوزان ثابتة فقط'],
 ['المخرجات','هوية، عبوة، حملة، فيديو، ملف تفاعلي','نظام بصري واحد يربط كل التطبيقات']
];
Q3.research=[
 {site:'Pinterest',col:'#E60023',q:'cotton flower packaging soft',cards:[
  {img:'s3/mb_boll.webp',k:1,w:'الشكل: لوزة القطن'},{ph:'علبة بلاستيك لامعة',c:'#7fa3c9',k:0,w:'بلاستيك: ضد القيم'},{img:'s3/mb_satin.webp',k:1,w:'الملمس'},{ph:'تصميم مزدحم بالألوان',c:'#e07a3f',k:0,w:'مزدحم'},
  {img:'s3/mb_cluster.webp',k:1,w:'فرع القطن'},{ph:'شعار علامة أخرى',c:'#444',k:0,w:'نسخ: ممنوع'},{img:'s3/mb_muslin.webp',k:1,w:'قماش ناعم'},{img:'s3/mb_wisps.webp',k:1,w:'النعومة'}]},
 {site:'Behance',col:'#1769FF',q:'refillable paper packaging',cards:[
  {ph:'علبة كرتون بغطاء متصل',c:'#b9a184',k:1,w:'آلية الفتح'},{ph:'نفس تكوين مشروع منشور',c:'#666',k:0,w:'تقليد'},{img:'s3/mb_swabs.webp',k:1,w:'المنتج'},{ph:'ألوان نيون',c:'#39d353',k:0,w:'خارج الهوية'},
  {ph:'كيس تعبئة ورقي',c:'#d8c3a5',k:1,w:'إعادة التعبئة'},{ph:'صندوق فاخر بمغناطيس',c:'#2b2b2b',k:0,w:'تكلفة عالية'},{img:'s3/mb_hand.webp',k:1,w:'الاستخدام'},{ph:'عبوة دائرية سادة',c:'#cdb7a0',k:0,w:'غير مميزة'}]},
 {site:'Packaging of the World',col:'#222',q:'cotton swab box',cards:[
  {ph:'غطاء بمفصل خلفي',c:'#9c7b63',k:1,w:'المفصل'},{ph:'عبوة بلاستيك شفافة',c:'#a8c6d6',k:0,w:'بلاستيك'},{ph:'شريط إغلاق بزر',c:'#783B50',k:1,w:'الإغلاق'},{ph:'علبة درج منزلقة',c:'#bfa78a',k:1,w:'بديل للمقارنة'},
  {ph:'رسومات كرتونية',c:'#f2a33a',k:0,w:'لا تناسب الجمهور'},{ph:'فتحة أمامية للسحب',c:'#c2a891',k:1,w:'سهولة السحب'},{ph:'تغليف مفرط بطبقات',c:'#555',k:0,w:'هدر'},{img:'pattern_tile_light.svg',k:1,w:'نقش زهري'}]}
];
Q3.evo=[
 {img:'m_drawer_old.webp',t:'علبة درج وأسطوانة',d:'في صفحة التغليف بدليل الهوية. مألوفة وسهلة، لكنها لا تحمل شخصية قُطنة، فلم تُعتمد.'},
 {svg:'cloud',t:'السحابة بأربعة فصوص',d:'شخصية أوضح وجدار منحني. لكنها لا ترتبط بالقطن مباشرة. (رسم توضيحي: صورتها غير محفوظة في المجلد)'},
 {img:'ai_open_cg.webp',t:'زهرة بخمس بتلات',d:'الغطاء والجسم زهريان، والداخل مساحة واحدة مفتوحة. رندر لاختبار الشكل والمفصل.'},
 {img:'ai_closed_cg.webp',t:'الرندر المغلق',d:'الشكل صحيح، لكن الصورة تبدو رسمًا مسطحًا، فلا تصلح للحملة.'},
 {img:'m_box_approved.webp',t:'المرجع المعتمد',d:'١٦ ديسمبر: جدران Pattern Dark، وغطاء عاجي بالشعار والموجات، وPattern Light داخل الغطاء.'},
 {img:'ai_closed_v3.webp',t:'الصورة الواقعية v3',d:'توليد في Magnific، ثم تركيب الشعار والباترن الأصليين.'},
 {img:'sc2_7.webp',t:'المنتج في الفيديو',d:'العبوة المفتوحة مع كيس التعبئة: الفكرة كاملة في لقطة واحدة.'}
];
Q3.scenes=[
 {t:0,e:5.2,name:'حقل القطن',d:'حقل قطن وقت الغروب، ولوزات في المقدمة.',p:'Golden-hour cotton field, open cotton bolls in the foreground, warm low sun in the background, slow forward dolly through the plants, shallow depth of field, calm natural mood, 16:9, no text, no logo.'},
 {t:5.2,e:10.37,name:'لوزة القطن',d:'لوزة قطن عن قرب بضوء الغروب.',p:'Extreme macro of a single open cotton boll backlit by warm sunset light, soft fibers glowing, very slow push-in, shallow depth of field, 16:9, no text, no logo.'},
 {t:10.37,e:14.4,name:'رأس العود',d:'رأس عود قطني عن قرب على خلفية توتية.',p:'Macro product shot of one bamboo cotton swab tip standing upright against a deep berry (#783B50) studio background, soft rim light, slow rotation, 16:9, no text, no logo.'},
 {t:14.4,e:19.57,name:'فتح العبوة',d:'يد تفك الزر وتفتح الغطاء.',p:'Close-up of a woman\'s hand unfastening a gold snap and lifting the hinged lid of a flower-shaped paperboard box with deep berry walls, soft daylight on a cream surface, smooth natural motion, 16:9, no text, no logo.'},
 {t:19.57,e:21.6,name:'الأعواد',d:'الأعواد مرتبة داخل العبوة.',p:'Top-down close-up of neatly stacked bamboo cotton swabs inside an open flower-shaped box with a cream interior, soft light, gentle camera glide, 16:9, no text, no logo.'},
 {t:21.6,e:24.73,name:'الترتيب',d:'يدان ترتبان الأعواد داخل العبوة.',p:'Two hands gently arranging bamboo cotton swabs inside an open flower-shaped box on a soft blue-grey surface, calm motion, soft daylight, 16:9, no text, no logo.'},
 {t:24.73,e:30.02,name:'الختام',d:'العبوة المفتوحة مع كيس التعبئة ولوزة قطن.',p:'Hero shot on a deep berry backdrop: an open flower-shaped box beside a cream refill pouch and a cotton branch, soft studio light, very slow push-in, clean space for the logo, 16:9, no text.'}
];
Q3.sb=Q3.scenes.map((s,i)=>[(s.t+s.e)/2,i]);
Q3.vo=`مِنْ حُقُولِ القُطْنِ… تَبْدَأُ الحِكَايَة. (وقفة)
لَمْسَةٌ نَاعِمَةٌ، مِنَ الطَّبِيعَةِ إِلَيْكِ.
أَعْوَادُ قُطْنٍ طَبِيعِيَّة، فِي عُبْوَةٍ عَلَى شَكْلِ زَهْرَة.
افْتَحِيهَا كُلَّ يَوْم، وَاحْتَفِظِي بِهَا دَائِمًا. (وقفة)
وَعِنْدَمَا تَنْتَهِي الأَعْوَاد… جَدِّدِيهَا بِكِيسِ التَّعْبِئَة.
قُطْنَة… لِلنُّعُومَةِ شَكْلٌ آخَر.`;
Q3.voPrompt=`اكتب سيناريو لفيديو إعلاني مدته ٣٠ ثانية لعلامة «قُطنة» لأعواد القطن.
الرسالة: النعومة تبدأ من الطبيعة، والعبوة تبقى وتُعاد تعبئتها.
قسّمه إلى ٧ مشاهد في جدول: الوقت، المشهد، حركة الكاميرا، التعليق الصوتي، الصوت والموسيقى.
التعليق بالفصحى مع التشكيل، ولا يتجاوز ٦٠ كلمة، مع (وقفة) حيث يلزم.
ثم اكتب لكل مشهد برومت فيديو بالإنجليزية، لا يطلب أي شعار أو نص على الشاشة.`;
Q3.vox=[[0.6,4.6,'من حقول القطن…'],[5.8,9.8,'لمسة ناعمة من الطبيعة'],[10.9,14,'أعواد قطن طبيعية'],[14.9,19.2,'افتحيها كل يوم…'],[22,24.5,'جدّديها بكيس التعبئة'],[25.3,29.6,'قُطنة… للنعومة شكل آخر']];
Q3.fin=[['m_box_approved.webp','العبوة الزهرية','b2'],['ai_closed_v3.webp','العبوة المغلقة'],['m_pouch_34.webp','كيس التعبئة'],['m_bcards.webp','بطاقات العمل'],['m_envelope.webp','المغلف'],['m_thanks.webp','بطاقة الشكر'],['m_gift_women.webp','هدية نسائية'],['m_gift_men.webp','هدية رجالية'],['m_pop.webp','ستاند العرض','b2'],['ind_1.webp','البوستر'],['sc2_7.webp','الفيديو'],['ind_8.webp','بوست إت'],['id_4.webp','نسخ الشعار']];
Q3.dls=[
 ['Qutna_FlowerBox_Dieline_DRAFT.pdf','dlA.webp','الداي لاين المصحح · PDF','صفحتان: الوجه الخارجي والداخلي. مثال تعليمي، وليس ملف إنتاج.'],
 ['Qutna_Dieline_Outside_DRAFT.svg','dlA.webp','الوجه الخارجي · SVG','قابل للفتح في Illustrator، والخطوط على طبقاتها.'],
 ['Qutna_Dieline_Inside_DRAFT.svg','dlB.webp','الوجه الداخلي · SVG','داخل الغطاء Pattern Light، وداخل القاعدة كريمي.'],
 ['Qutna_Logo.svg','logo.svg','شعار قُطنة · SVG','مسارات الشعار المعتمد.'],
 ['Qutna_Pattern_Dark_Tile.svg','pattern_tile_dark.svg','بلاطة Pattern Dark','٦٠٠×٦٠٠ للتكرار.'],
 ['Qutna_Pattern_Light_Tile.svg','pattern_tile_light.svg','بلاطة Pattern Light','٦٠٠×٦٠٠ للتكرار.'],
 ['Qutna_Prompt_Templates.txt','ai_open_v2.webp','قوالب البرومت','قوالب عربية وإنجليزية مع أمثلة قُطنة الفعلية.']
];
Q3.pcompWhy=['جملة واحدة: ماذا نريد بالضبط؟','لماذا ولمن؟ يمنع النتائج العامة.','نرفق ونسمّي كل صورة بوظيفتها.','الخامة والضوء والزاوية والألوان بأكواد HEX.','ما لا يجوز تغييره: أهم جزء في الهوية.','المقاس والدقة والصيغة وعدد النسخ.','نطلب معاينة واحدة، ونحسّن على مراحل.'];
