// Original captions and playful date gate, preserved from the original project.
const CORRECT_DATES = ['23-8-2024', '23-08-2024'];
const normalStories = {
    1: "المقابلة الاولى بين زياد كارم و بين كاي بينك مان ,يساسين احمد في الباص رايحين العين السخنة",
    2: "المقابلة الاولى بين زياد كارم و بين كاي بينك مان ,يساسين احمد في الباص رايحين العين السخنة",
    3: "المقابلة الاولى بين زياد كارم و بين كاي بينك مان ,يساسين احمد في الباص رايحين العين السخنة",
    4: "لما قلعنا و جاهزين للبحر",
    5: "لما قلعنا و جاهزين للبحر",
    6: "بنجرب كاميرة الايفون 13",
    7: "بنجرب كاميرة اللايفون 13",
    8: "بنجرب كاميرة اللايفون 13",
    9: "بنجرب كامبرة اللايفون 13",
    10: "الصداقة في المصيف",
    11: "الصداقة في المصيف",
    12: "هيدين جيم :اول تجربة للكاميرةالديجيتال",
    13: "تصوير فاجر بلكاميرة الديجيتال",
    14: "تصوير فاجر بلكاميرة الديجيتال",
    15: "تصوير فاجر بلكاميرة الديجيتال",
    16: "Hidden Gem",
    17: "تصوير فاجر بلكاميرة الديجيتال",
    18: "فرق الطول الاستعراضي",
    19: "فرق الطول الاستعراضي",
    20: "فرق الطول الاستعراضي",
    21: "فرق الطول الاستعراضي",
    22: "فرق الطول الاستعراضي",
    23: "الصداقة القوية جداً",
    24: "الصداقة القوية جداً",
    25: "الصداقة القوية جداً",
    26: "الصداقة القوية جداً",
    27: "Hidden Gem",
    28: "بنحب بعض اوي",
    29: "بنحب بعض اوي",
    30: "بنحب بعض اوي",
    31: "كيفية لعب بلياردو على طريقة زياد كارم",
    32: "خروجة في وسط البلد احنا الالتنين بس",
    33: "خروجة في وسط البلد احنا الالتنين بس",
    34: "خروجة في وسط البلد احنا الالتنين بس ابيض واسود",
    35: "زياد و يسين و بيدو لما كننا بناكل سوشي في السطح",
    36: "زياد و يسين و بيدو لما كننا بناكل سوشي في السطح",
    37: "زياد و يسين و بيدو لما كننا بناكل سوشي في السطح",
    38: "زياد و يسين و بيدو لما كننا بناكل سوشي في السطح",
    39: "AURA ON POINT",
    40: "AURA ON POINT",
    41: "AURA ON POINT",
    42: "AURA ON POINT",
    43: "لما زياد كارم كان تعبان وروحنا اكلنا بلبن ",
    44: "لما زياد كمار كان تعبان وياسين جاله البيت عزمه على بيتزا",
    45: "يوم مميز جداً في معرض الكتاب مع علي و شادي",
    46: "صورة في اسانسير زياد كارم التعبان",
    47: "لما كنا في اسانسير وليد في رمضان و كلنا بيتزا من الزعيم مع بقية الشلة",
    48: "لما كنا في اسانسير وليد في رمضان و كلنا بيتزا من الزعيم مع بقية الشلة",
    49: "لما كنا في اسانسير وليد في رمضان و كلنا بيتزا من الزعيم مع بقية الشلة",
    50: "لما كنا في اسانسير وليد في رمضان و كلنا بيتزا من الزعيم مع بقية الشلة",
    51: "لما كنا في اسانسير وليد في رمضان و كلنا بيتزا من الزعيم مع بقية الشلة",
    52: "زياد كارم راح لياسين الكلية ة قدي معاه اليوم",
    53: "حمام كلية ياسين",
    54: "حمام كلية ياسين",
    55: "حمام كلية ياسين",
    56: "يوم جميل في الزمالك مع علي",
    57: "لما روحنا نتفرج على فيلم فينوم الأخير",
    58: "HIDDEN GEM",
    59: "Important Video Call"
};

const goofyStories = {
    1: "ياسين بياكل سندوتش في فاصل البحر",
    2: "تدريجة الشعر السيئة",
    3: "يخربيت الجمال وربنا",
    4: "Chill Guy",
    5: "Chill Guy",
    6: "جيم و عضلات وعنده يخت و جيبات",
    7: "زياد بياكل شيبسي",
    8: "التفكير العميق",
    9: "زياد بيشب شاي",
    10: "زياد عامل نفسه زعلان",
    11: "YVL",
    12: "زياد عامل نفسه سرسجي",
    13: "ياسين بيشرب سجاير في استارحة الكول سنتر",
    14: "تدريجة زياد كارم الجديدة",
    15: "زياد بيفلكس الطقم",
    16: "زياد بيفلكس الطقم",
    17: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    18: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    19: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    20: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    21: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    22: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    23: "ياسين في المستعمرة القناطر الخيرية الساعة 6 الصبح",
    24: "ياسين في القناطر الخيرية مستني النجرسكو من الحرمين",
    25: "ياسين في القناطر الخيرية مستني النجرسكو من الحرمين",
    26: "ياسين في القناطر الخيرية مستني النجرسكو من الحرمين",
    27: "إعادة إحياء فاشلة لصورة ياسين الايقونية",
    28: "إعادة إحياء فاشلة لصورة ياسين الايقونية",
    29: "اورا في شارع كلية زياد",
    30: "اورا في شارع كلية زياد",
    31: "اورا في شارع كلية زياد",
    32: "اورا في شارع كلية زياد",
    33: "اورا في شارع كلية زياد",
    34: "ياسين ظاظا",
    35: "ياسين ظاظا",
    36: "ياسين ظاظا",
    37: "ياسين في القناطر بيدي التحية",
    38: "ياسين في القناطر بيدي التحية",
    39: "ياسين في القناطر بيدي التحية",
    40: "ياسين في القناطر بيدي التحية",
    41: "ياسين في القناطر بيدي التحية",
    42: "ياسين في القناطر بيدي التحية",
    43: "ياسين في القناطر بيدي التحية",
    44: "ياسين في القناطر بيدي التحية",
    45: "الكارف فايب",
    46: "الكارف فايب",
    47: "الكارف فايب",
    48: "الكارف فايب",
    49: "Hidden Gem",
    50: "الكارف فايب",
    51: "ياسين في على عربية جد زياد كارم",
    52: "ياسين على عربية جد زياد كارم",
    53: "ياسين بيشرب هوت تشوكليت بلمرمشلو من بلبن",
    54: "ياسين بيشرب هوت تشوكليت بلمرمشلو من بلبن",
    55: "بيشرب سجارة في بلكونة زياد",
    56: "ياسين و سجارة فايب في السينما هول",
    57: "ياسين و سجارة فايب في السينما هول",
    58: "ياسين و سجارة فايب في السينما هول",
    59: "الكارف في السينما هول",
    60: "الكارف في السينما هول",
    61: "صورة مضحكة",
    62: "صورة مضحكة",
    63: "شيشة في وسط البلد",
    64: "شيشة في وسط البلد",
    65: "شيشة في وسط البلد",
    66: "شيشة في وسط البلد",
    67: "شيشة في وسط البلد",
    68: "شيشة في وسط البلد",
    69: "زياد اورا قدام باب شقته",
    70: "حد ينزل الجيم",
    71: "الصدمة",
    72: "سبونجبوب",
    73: "اصانصير",
    74: "Cooking",
    75: "Call while Cooking",
    76: "عضلات",
    77: "shhhhh",
    78: "عرق العضلات",
    79: "عذراً لا احدث النساء",
    80: "Vamp",
    81: "Hidden Gem",
    82: "قهوة خلال الشغل",
    83: "Hidden Sad Gem",
    84: "ايسكريم",
    85: "بتاع مسكر",
    86: "Hidden Gem",
    87: "النهاردة",
    88: "سايبر ايرا",
    89: "امتى شعري ييكبر",
    90: "Swag Boi",
    91: "The Real Chill Guy",
    92: "سندوتش"
};

// Verified against the repository's committed gallery file manifest.
const memories = [
  {
    "id": "goofy-1",
    "type": "goofy",
    "num": 1,
    "src": "assets/goofy/photo (1).jpg"
  },
  {
    "id": "goofy-2",
    "type": "goofy",
    "num": 2,
    "src": "assets/goofy/photo (2).jpg"
  },
  {
    "id": "goofy-3",
    "type": "goofy",
    "num": 3,
    "src": "assets/goofy/photo (3).jpg"
  },
  {
    "id": "goofy-4",
    "type": "goofy",
    "num": 4,
    "src": "assets/goofy/photo (4).jpg"
  },
  {
    "id": "goofy-5",
    "type": "goofy",
    "num": 5,
    "src": "assets/goofy/photo (5).jpg"
  },
  {
    "id": "goofy-6",
    "type": "goofy",
    "num": 6,
    "src": "assets/goofy/photo (6).jpg"
  },
  {
    "id": "goofy-7",
    "type": "goofy",
    "num": 7,
    "src": "assets/goofy/photo (7).jpg"
  },
  {
    "id": "goofy-8",
    "type": "goofy",
    "num": 8,
    "src": "assets/goofy/photo (8).jpg"
  },
  {
    "id": "goofy-9",
    "type": "goofy",
    "num": 9,
    "src": "assets/goofy/photo (9).jpg"
  },
  {
    "id": "goofy-10",
    "type": "goofy",
    "num": 10,
    "src": "assets/goofy/photo (10).jpg"
  },
  {
    "id": "goofy-11",
    "type": "goofy",
    "num": 11,
    "src": "assets/goofy/photo (11).jpg"
  },
  {
    "id": "goofy-12",
    "type": "goofy",
    "num": 12,
    "src": "assets/goofy/photo (12).jpg"
  },
  {
    "id": "goofy-13",
    "type": "goofy",
    "num": 13,
    "src": "assets/goofy/photo (13).jpg"
  },
  {
    "id": "goofy-14",
    "type": "goofy",
    "num": 14,
    "src": "assets/goofy/photo (14).jpg"
  },
  {
    "id": "goofy-15",
    "type": "goofy",
    "num": 15,
    "src": "assets/goofy/photo (15).jpg"
  },
  {
    "id": "goofy-16",
    "type": "goofy",
    "num": 16,
    "src": "assets/goofy/photo (16).jpg"
  },
  {
    "id": "goofy-17",
    "type": "goofy",
    "num": 17,
    "src": "assets/goofy/photo (17).jpg"
  },
  {
    "id": "goofy-18",
    "type": "goofy",
    "num": 18,
    "src": "assets/goofy/photo (18).jpg"
  },
  {
    "id": "goofy-19",
    "type": "goofy",
    "num": 19,
    "src": "assets/goofy/photo (19).jpg"
  },
  {
    "id": "goofy-20",
    "type": "goofy",
    "num": 20,
    "src": "assets/goofy/photo (20).jpg"
  },
  {
    "id": "goofy-21",
    "type": "goofy",
    "num": 21,
    "src": "assets/goofy/photo (21).jpg"
  },
  {
    "id": "goofy-22",
    "type": "goofy",
    "num": 22,
    "src": "assets/goofy/photo (22).jpg"
  },
  {
    "id": "goofy-23",
    "type": "goofy",
    "num": 23,
    "src": "assets/goofy/photo (23).jpg"
  },
  {
    "id": "goofy-24",
    "type": "goofy",
    "num": 24,
    "src": "assets/goofy/photo (24).jpg"
  },
  {
    "id": "goofy-25",
    "type": "goofy",
    "num": 25,
    "src": "assets/goofy/photo (25).jpg"
  },
  {
    "id": "goofy-26",
    "type": "goofy",
    "num": 26,
    "src": "assets/goofy/photo (26).jpg"
  },
  {
    "id": "goofy-27",
    "type": "goofy",
    "num": 27,
    "src": "assets/goofy/photo (27).jpg"
  },
  {
    "id": "goofy-28",
    "type": "goofy",
    "num": 28,
    "src": "assets/goofy/photo (28).jpg"
  },
  {
    "id": "goofy-29",
    "type": "goofy",
    "num": 29,
    "src": "assets/goofy/photo (29).jpg"
  },
  {
    "id": "goofy-30",
    "type": "goofy",
    "num": 30,
    "src": "assets/goofy/photo (30).jpg"
  },
  {
    "id": "goofy-31",
    "type": "goofy",
    "num": 31,
    "src": "assets/goofy/photo (31).jpg"
  },
  {
    "id": "goofy-32",
    "type": "goofy",
    "num": 32,
    "src": "assets/goofy/photo (32).jpg"
  },
  {
    "id": "goofy-33",
    "type": "goofy",
    "num": 33,
    "src": "assets/goofy/photo (33).jpg"
  },
  {
    "id": "goofy-34",
    "type": "goofy",
    "num": 34,
    "src": "assets/goofy/photo (34).jpg"
  },
  {
    "id": "goofy-35",
    "type": "goofy",
    "num": 35,
    "src": "assets/goofy/photo (35).jpg"
  },
  {
    "id": "goofy-36",
    "type": "goofy",
    "num": 36,
    "src": "assets/goofy/photo (36).jpg"
  },
  {
    "id": "goofy-37",
    "type": "goofy",
    "num": 37,
    "src": "assets/goofy/photo (37).jpg"
  },
  {
    "id": "goofy-38",
    "type": "goofy",
    "num": 38,
    "src": "assets/goofy/photo (38).jpg"
  },
  {
    "id": "goofy-39",
    "type": "goofy",
    "num": 39,
    "src": "assets/goofy/photo (39).jpg"
  },
  {
    "id": "goofy-40",
    "type": "goofy",
    "num": 40,
    "src": "assets/goofy/photo (40).jpg"
  },
  {
    "id": "goofy-41",
    "type": "goofy",
    "num": 41,
    "src": "assets/goofy/photo (41).jpg"
  },
  {
    "id": "goofy-42",
    "type": "goofy",
    "num": 42,
    "src": "assets/goofy/photo (42).jpg"
  },
  {
    "id": "goofy-43",
    "type": "goofy",
    "num": 43,
    "src": "assets/goofy/photo (43).jpg"
  },
  {
    "id": "goofy-44",
    "type": "goofy",
    "num": 44,
    "src": "assets/goofy/photo (44).jpg"
  },
  {
    "id": "goofy-45",
    "type": "goofy",
    "num": 45,
    "src": "assets/goofy/photo (45).jpg"
  },
  {
    "id": "goofy-46",
    "type": "goofy",
    "num": 46,
    "src": "assets/goofy/photo (46).jpg"
  },
  {
    "id": "goofy-47",
    "type": "goofy",
    "num": 47,
    "src": "assets/goofy/photo (47).jpg"
  },
  {
    "id": "goofy-48",
    "type": "goofy",
    "num": 48,
    "src": "assets/goofy/photo (48).jpg"
  },
  {
    "id": "goofy-49",
    "type": "goofy",
    "num": 49,
    "src": "assets/goofy/photo (49).jpg"
  },
  {
    "id": "goofy-50",
    "type": "goofy",
    "num": 50,
    "src": "assets/goofy/photo (50).jpg"
  },
  {
    "id": "goofy-51",
    "type": "goofy",
    "num": 51,
    "src": "assets/goofy/photo (51).jpg"
  },
  {
    "id": "goofy-52",
    "type": "goofy",
    "num": 52,
    "src": "assets/goofy/photo (52).jpg"
  },
  {
    "id": "goofy-53",
    "type": "goofy",
    "num": 53,
    "src": "assets/goofy/photo (53).jpg"
  },
  {
    "id": "goofy-54",
    "type": "goofy",
    "num": 54,
    "src": "assets/goofy/photo (54).jpg"
  },
  {
    "id": "goofy-55",
    "type": "goofy",
    "num": 55,
    "src": "assets/goofy/photo (55).jpg"
  },
  {
    "id": "goofy-56",
    "type": "goofy",
    "num": 56,
    "src": "assets/goofy/photo (56).jpg"
  },
  {
    "id": "goofy-57",
    "type": "goofy",
    "num": 57,
    "src": "assets/goofy/photo (57).jpg"
  },
  {
    "id": "goofy-58",
    "type": "goofy",
    "num": 58,
    "src": "assets/goofy/photo (58).jpg"
  },
  {
    "id": "goofy-59",
    "type": "goofy",
    "num": 59,
    "src": "assets/goofy/photo (59).jpg"
  },
  {
    "id": "goofy-60",
    "type": "goofy",
    "num": 60,
    "src": "assets/goofy/photo (60).jpg"
  },
  {
    "id": "goofy-61",
    "type": "goofy",
    "num": 61,
    "src": "assets/goofy/photo (61).jpg"
  },
  {
    "id": "goofy-62",
    "type": "goofy",
    "num": 62,
    "src": "assets/goofy/photo (62).jpg"
  },
  {
    "id": "goofy-63",
    "type": "goofy",
    "num": 63,
    "src": "assets/goofy/photo (63).jpg"
  },
  {
    "id": "goofy-64",
    "type": "goofy",
    "num": 64,
    "src": "assets/goofy/photo (64).jpg"
  },
  {
    "id": "goofy-65",
    "type": "goofy",
    "num": 65,
    "src": "assets/goofy/photo (65).jpg"
  },
  {
    "id": "goofy-66",
    "type": "goofy",
    "num": 66,
    "src": "assets/goofy/photo (66).jpg"
  },
  {
    "id": "goofy-67",
    "type": "goofy",
    "num": 67,
    "src": "assets/goofy/photo (67).jpg"
  },
  {
    "id": "goofy-68",
    "type": "goofy",
    "num": 68,
    "src": "assets/goofy/photo (68).jpg"
  },
  {
    "id": "goofy-69",
    "type": "goofy",
    "num": 69,
    "src": "assets/goofy/photo (69).jpg"
  },
  {
    "id": "goofy-70",
    "type": "goofy",
    "num": 70,
    "src": "assets/goofy/photo (70).jpg"
  },
  {
    "id": "goofy-71",
    "type": "goofy",
    "num": 71,
    "src": "assets/goofy/photo (71).jpg"
  },
  {
    "id": "goofy-72",
    "type": "goofy",
    "num": 72,
    "src": "assets/goofy/photo (72).jpg"
  },
  {
    "id": "goofy-73",
    "type": "goofy",
    "num": 73,
    "src": "assets/goofy/photo (73).jpg"
  },
  {
    "id": "goofy-74",
    "type": "goofy",
    "num": 74,
    "src": "assets/goofy/photo (74).jpg"
  },
  {
    "id": "goofy-75",
    "type": "goofy",
    "num": 75,
    "src": "assets/goofy/photo (75).jpg"
  },
  {
    "id": "goofy-76",
    "type": "goofy",
    "num": 76,
    "src": "assets/goofy/photo (76).jpg"
  },
  {
    "id": "goofy-77",
    "type": "goofy",
    "num": 77,
    "src": "assets/goofy/photo (77).jpg"
  },
  {
    "id": "goofy-78",
    "type": "goofy",
    "num": 78,
    "src": "assets/goofy/photo (78).jpg"
  },
  {
    "id": "goofy-79",
    "type": "goofy",
    "num": 79,
    "src": "assets/goofy/photo (79).jpg"
  },
  {
    "id": "goofy-80",
    "type": "goofy",
    "num": 80,
    "src": "assets/goofy/photo (80).jpg"
  },
  {
    "id": "goofy-81",
    "type": "goofy",
    "num": 81,
    "src": "assets/goofy/photo (81).jpg"
  },
  {
    "id": "goofy-82",
    "type": "goofy",
    "num": 82,
    "src": "assets/goofy/photo (82).jpg"
  },
  {
    "id": "goofy-83",
    "type": "goofy",
    "num": 83,
    "src": "assets/goofy/photo (83).jpg"
  },
  {
    "id": "goofy-84",
    "type": "goofy",
    "num": 84,
    "src": "assets/goofy/photo (84).jpg"
  },
  {
    "id": "goofy-85",
    "type": "goofy",
    "num": 85,
    "src": "assets/goofy/photo (85).jpg"
  },
  {
    "id": "goofy-86",
    "type": "goofy",
    "num": 86,
    "src": "assets/goofy/photo (86).jpg"
  },
  {
    "id": "goofy-87",
    "type": "goofy",
    "num": 87,
    "src": "assets/goofy/photo (87).jpg"
  },
  {
    "id": "goofy-88",
    "type": "goofy",
    "num": 88,
    "src": "assets/goofy/photo (88).jpg"
  },
  {
    "id": "goofy-89",
    "type": "goofy",
    "num": 89,
    "src": "assets/goofy/photo (89).jpg"
  },
  {
    "id": "goofy-90",
    "type": "goofy",
    "num": 90,
    "src": "assets/goofy/photo (90).jpg"
  },
  {
    "id": "goofy-91",
    "type": "goofy",
    "num": 91,
    "src": "assets/goofy/photo (91).jpg"
  },
  {
    "id": "goofy-92",
    "type": "goofy",
    "num": 92,
    "src": "assets/goofy/photo (92).jpg"
  },
  {
    "id": "goofy-93",
    "type": "goofy",
    "num": 93,
    "src": "assets/goofy/photo (93).jpg"
  },
  {
    "id": "goofy-94",
    "type": "goofy",
    "num": 94,
    "src": "assets/goofy/photo (94).jpg"
  },
  {
    "id": "goofy-95",
    "type": "goofy",
    "num": 95,
    "src": "assets/goofy/photo (95).jpg"
  },
  {
    "id": "normal-1",
    "type": "normal",
    "num": 1,
    "src": "assets/normal/photo (1).jpg"
  },
  {
    "id": "normal-2",
    "type": "normal",
    "num": 2,
    "src": "assets/normal/photo (2).jpg"
  },
  {
    "id": "normal-3",
    "type": "normal",
    "num": 3,
    "src": "assets/normal/photo (3).jpg"
  },
  {
    "id": "normal-4",
    "type": "normal",
    "num": 4,
    "src": "assets/normal/photo (4).jpg"
  },
  {
    "id": "normal-5",
    "type": "normal",
    "num": 5,
    "src": "assets/normal/photo (5).jpg"
  },
  {
    "id": "normal-6",
    "type": "normal",
    "num": 6,
    "src": "assets/normal/photo (6).jpg"
  },
  {
    "id": "normal-7",
    "type": "normal",
    "num": 7,
    "src": "assets/normal/photo (7).jpg"
  },
  {
    "id": "normal-8",
    "type": "normal",
    "num": 8,
    "src": "assets/normal/photo (8).jpg"
  },
  {
    "id": "normal-9",
    "type": "normal",
    "num": 9,
    "src": "assets/normal/photo (9).jpg"
  },
  {
    "id": "normal-10",
    "type": "normal",
    "num": 10,
    "src": "assets/normal/photo (10).jpg"
  },
  {
    "id": "normal-11",
    "type": "normal",
    "num": 11,
    "src": "assets/normal/photo (11).jpg"
  },
  {
    "id": "normal-12",
    "type": "normal",
    "num": 12,
    "src": "assets/normal/photo (12).jpg"
  },
  {
    "id": "normal-13",
    "type": "normal",
    "num": 13,
    "src": "assets/normal/photo (13).jpg"
  },
  {
    "id": "normal-14",
    "type": "normal",
    "num": 14,
    "src": "assets/normal/photo (14).jpg"
  },
  {
    "id": "normal-15",
    "type": "normal",
    "num": 15,
    "src": "assets/normal/photo (15).jpg"
  },
  {
    "id": "normal-16",
    "type": "normal",
    "num": 16,
    "src": "assets/normal/photo (16).jpg"
  },
  {
    "id": "normal-17",
    "type": "normal",
    "num": 17,
    "src": "assets/normal/photo (17).jpg"
  },
  {
    "id": "normal-18",
    "type": "normal",
    "num": 18,
    "src": "assets/normal/photo (18).jpg"
  },
  {
    "id": "normal-19",
    "type": "normal",
    "num": 19,
    "src": "assets/normal/photo (19).jpg"
  },
  {
    "id": "normal-20",
    "type": "normal",
    "num": 20,
    "src": "assets/normal/photo (20).jpg"
  },
  {
    "id": "normal-21",
    "type": "normal",
    "num": 21,
    "src": "assets/normal/photo (21).jpg"
  },
  {
    "id": "normal-22",
    "type": "normal",
    "num": 22,
    "src": "assets/normal/photo (22).jpg"
  },
  {
    "id": "normal-23",
    "type": "normal",
    "num": 23,
    "src": "assets/normal/photo (23).jpg"
  },
  {
    "id": "normal-24",
    "type": "normal",
    "num": 24,
    "src": "assets/normal/photo (24).jpg"
  },
  {
    "id": "normal-25",
    "type": "normal",
    "num": 25,
    "src": "assets/normal/photo (25).jpg"
  },
  {
    "id": "normal-26",
    "type": "normal",
    "num": 26,
    "src": "assets/normal/photo (26).jpg"
  },
  {
    "id": "normal-27",
    "type": "normal",
    "num": 27,
    "src": "assets/normal/photo (27).jpg"
  },
  {
    "id": "normal-28",
    "type": "normal",
    "num": 28,
    "src": "assets/normal/photo (28).jpg"
  },
  {
    "id": "normal-29",
    "type": "normal",
    "num": 29,
    "src": "assets/normal/photo (29).jpg"
  },
  {
    "id": "normal-30",
    "type": "normal",
    "num": 30,
    "src": "assets/normal/photo (30).jpg"
  },
  {
    "id": "normal-31",
    "type": "normal",
    "num": 31,
    "src": "assets/normal/photo (31).jpg"
  },
  {
    "id": "normal-32",
    "type": "normal",
    "num": 32,
    "src": "assets/normal/photo (32).jpg"
  },
  {
    "id": "normal-33",
    "type": "normal",
    "num": 33,
    "src": "assets/normal/photo (33).jpg"
  },
  {
    "id": "normal-34",
    "type": "normal",
    "num": 34,
    "src": "assets/normal/photo (34).jpg"
  },
  {
    "id": "normal-35",
    "type": "normal",
    "num": 35,
    "src": "assets/normal/photo (35).jpg"
  },
  {
    "id": "normal-36",
    "type": "normal",
    "num": 36,
    "src": "assets/normal/photo (36).jpg"
  },
  {
    "id": "normal-37",
    "type": "normal",
    "num": 37,
    "src": "assets/normal/photo (37).jpg"
  },
  {
    "id": "normal-38",
    "type": "normal",
    "num": 38,
    "src": "assets/normal/photo (38).jpg"
  },
  {
    "id": "normal-39",
    "type": "normal",
    "num": 39,
    "src": "assets/normal/photo (39).jpg"
  },
  {
    "id": "normal-40",
    "type": "normal",
    "num": 40,
    "src": "assets/normal/photo (40).jpg"
  },
  {
    "id": "normal-41",
    "type": "normal",
    "num": 41,
    "src": "assets/normal/photo (41).jpg"
  },
  {
    "id": "normal-42",
    "type": "normal",
    "num": 42,
    "src": "assets/normal/photo (42).jpg"
  },
  {
    "id": "normal-43",
    "type": "normal",
    "num": 43,
    "src": "assets/normal/photo (43).jpg"
  },
  {
    "id": "normal-44",
    "type": "normal",
    "num": 44,
    "src": "assets/normal/photo (44).jpg"
  },
  {
    "id": "normal-45",
    "type": "normal",
    "num": 45,
    "src": "assets/normal/photo (45).jpg"
  },
  {
    "id": "normal-46",
    "type": "normal",
    "num": 46,
    "src": "assets/normal/photo (46).jpg"
  },
  {
    "id": "normal-47",
    "type": "normal",
    "num": 47,
    "src": "assets/normal/photo (47).jpg"
  },
  {
    "id": "normal-48",
    "type": "normal",
    "num": 48,
    "src": "assets/normal/photo (48).jpg"
  },
  {
    "id": "normal-49",
    "type": "normal",
    "num": 49,
    "src": "assets/normal/photo (49).jpg"
  },
  {
    "id": "normal-50",
    "type": "normal",
    "num": 50,
    "src": "assets/normal/photo (50).jpg"
  },
  {
    "id": "normal-51",
    "type": "normal",
    "num": 51,
    "src": "assets/normal/photo (51).jpg"
  },
  {
    "id": "normal-52",
    "type": "normal",
    "num": 52,
    "src": "assets/normal/photo (52).jpg"
  },
  {
    "id": "normal-53",
    "type": "normal",
    "num": 53,
    "src": "assets/normal/photo (53).jpg"
  },
  {
    "id": "normal-54",
    "type": "normal",
    "num": 54,
    "src": "assets/normal/photo (54).jpg"
  },
  {
    "id": "normal-55",
    "type": "normal",
    "num": 55,
    "src": "assets/normal/photo (55).jpg"
  },
  {
    "id": "normal-56",
    "type": "normal",
    "num": 56,
    "src": "assets/normal/photo (56).jpg"
  },
  {
    "id": "normal-57",
    "type": "normal",
    "num": 57,
    "src": "assets/normal/photo (57).jpg"
  },
  {
    "id": "normal-58",
    "type": "normal",
    "num": 58,
    "src": "assets/normal/photo (58).jpg"
  },
  {
    "id": "normal-59",
    "type": "normal",
    "num": 59,
    "src": "assets/normal/photo (59).jpg"
  }
].map(m=> ({...m, caption:(m.type==='normal'?normalStories:goofyStories)[m.num] || (m.type==='normal'?'Memory Unlocked':'Certified Crash Out Moment')}));
