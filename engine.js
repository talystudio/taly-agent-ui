/* وكيل تالي ستور — المحرك في المتصفح.
   منقول حرفياً من agent/engine.py + agents/taly/ (نفس البرومبت، نفس الأدوات، نفس الحماية).
   الملف مكتوب بحيث يشتغل في الصفحة وفي Node (عشان الاختبارات). */
(function (root, factory) {
  var api = factory();
  root.TALY = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  /* ===== البيانات: نفس ملفات data/products.csv و data/policy.md و agents/taly ===== */
  var DATA = {
   "products": [
    {
     "id": "TALY-01",
     "name": "طقم جيبة وجاكيت جلد",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "1150",
     "note": "جاكيت جلد وجيبه جوخ"
    },
    {
     "id": "TALY-08",
     "name": "تونيك تايجر",
     "category": "تونيكات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "750",
     "note": ""
    },
    {
     "id": "TALY-12",
     "name": "تونيك  أوفر سايز",
     "category": "تونيكات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "700",
     "note": ""
    },
    {
     "id": "TALY-13",
     "name": "بلوزة مطرز ورد",
     "category": "بلوزات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "800",
     "note": "تريكو"
    },
    {
     "id": "TALY-14",
     "name": "بالطو كارو طويل",
     "category": "بالطو وترنش",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "750",
     "note": "جوخ"
    },
    {
     "id": "TALY-16",
     "name": "سوت تريكو",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "950",
     "note": ""
    },
    {
     "id": "TALY-17",
     "name": "جيبه كاروه",
     "category": "جيبات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "450",
     "note": ""
    },
    {
     "id": "TALY-19",
     "name": "سوت وتر بروف",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "650",
     "note": "وتر بروف"
    },
    {
     "id": "TALY-20",
     "name": "سوت بنطلون اسكرف",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "750",
     "note": "جاكيت وتر بروف بنطلون ملتون"
    },
    {
     "id": "TALY-21",
     "name": "توينز قطعتين",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "850",
     "note": ""
    },
    {
     "id": "TALY-22",
     "name": "طقم جيبه تلت قطع",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "700",
     "note": ""
    },
    {
     "id": "TALY-23",
     "name": "بلوزة تريكو",
     "category": "بلوزات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "400",
     "note": "تريكو"
    },
    {
     "id": "TALY-24",
     "name": "بلوزة مشجرة",
     "category": "بلوزات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "650",
     "note": ""
    },
    {
     "id": "TALY-25",
     "name": "سوت ملتون طباعه",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "750",
     "note": ""
    },
    {
     "id": "TALY-26",
     "name": "ترنش كوت",
     "category": "بالطو وترنش",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "700",
     "note": ""
    },
    {
     "id": "TALY-27",
     "name": "سلوبت جينز",
     "category": "فساتين",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "850",
     "note": ""
    },
    {
     "id": "TALY-28",
     "name": "سوت وتر بروف طباعه",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "850",
     "note": ""
    },
    {
     "id": "TALY-29",
     "name": "طقم قطيفة بني",
     "category": "أطقم",
     "colors": "بني",
     "sizes": "غير مسجل",
     "price_egp": "950",
     "note": ""
    },
    {
     "id": "TALY-30",
     "name": "سوت mui",
     "category": "أطقم",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "750",
     "note": ""
    },
    {
     "id": "TALY-31",
     "name": "بلوزة ميكي تطريز",
     "category": "بلوزات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "850",
     "note": ""
    },
    {
     "id": "TALY-32",
     "name": "جاكيت تريكو",
     "category": "جاكيتات",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "950",
     "note": ""
    },
    {
     "id": "TALY-33",
     "name": "سويت شيرت أبيض بورد أزرق وياقة جينز",
     "category": "سويت شيرت",
     "colors": "أبيض، أزرق",
     "sizes": "غير مسجل",
     "price_egp": "600",
     "note": ""
    },
    {
     "id": "TALY-34",
     "name": "كارديجان بخطوط",
     "category": "كارديجان",
     "colors": "غير مسجل",
     "sizes": "غير مسجل",
     "price_egp": "650",
     "note": ""
    },
    {
     "id": "TALY-35",
     "name": "طقم جاكيت وبنطلون بيج مطرز",
     "category": "أطقم",
     "colors": "بيج",
     "sizes": "غير مسجل",
     "price_egp": "850",
     "note": ""
    },
    {
     "id": "TALY-36",
     "name": "طقم سويتر بنقط وبنطلون أسود",
     "category": "أطقم",
     "colors": "أسود",
     "sizes": "غير مسجل",
     "price_egp": "850",
     "note": ""
    }
   ],
   "policy": [
    {
     "title": "التوصيل لكل المحافظات",
     "body": "متاح لكل المحافظات."
    },
    {
     "title": "الدفع عند الاستلام",
     "body": "متاح."
    },
    {
     "title": "مصاريف الشحن",
     "body": "غير متسجل."
    },
    {
     "title": "مدة التوصيل",
     "body": "غير متسجل."
    },
    {
     "title": "رقم الطلبات",
     "body": "01201569045 — واتساب."
    },
    {
     "title": "أقل عدد للطلب",
     "body": "قطعة واحدة."
    },
    {
     "title": "عرض الشحن المجاني",
     "body": "شحن مجاني على 3 قطع أو أكتر."
    },
    {
     "title": "الاستبدال والاسترجاع",
     "body": "غير متسجل."
    },
    {
     "title": "مواعيد العمل",
     "body": "غير متسجل."
    },
    {
     "title": "التوفر في المخزون",
     "body": "غير متسجل — البضاعة بتتغير بسرعة، لازم عمر يأكد التوفر والمقاسات قبل ما نوعد العميل."
    },
    {
     "title": "المقاسات",
     "body": "غير متسجل — المقاسات بتتغير حسب الموديل، ومفيش جدول مقاسات مسجل للمحل."
    },
    {
     "title": "العنوان أو الفروع",
     "body": "غير متسجل — مفيش عنوان أو فروع مسجلة، والتوصيل لكل المحافظات."
    },
    {
     "title": "الأسعار",
     "body": "السعر بيتحدد حسب الموديل."
    },
    {
     "title": "الدفع بفودافون كاش أو انستاباي",
     "body": "غير متسجل."
    },
    {
     "title": "الخصومات",
     "body": "غير متسجل."
    }
   ],
   "skills": [
    {
     "name": "رد على عميل",
     "description": "مهارة الرد على سؤال عميل في ماسنجر أو واتساب عن الشغل: شحن، دفع، مقاسات، استبدال، أو أي معلومة عامة.",
     "instructions": "# رد على عميل\n\nمهارة الرد على سؤال عميل في ماسنجر أو واتساب عن الشغل: شحن، دفع، مقاسات، استبدال، أو أي معلومة عامة.\n\n## الخطوات\n\n1. اقرأ سؤال العميل وحدد المعلومة المطلوبة بالظبط (مش أكتر).\n2. نادي `store_info` بالموضوع المطلوب. لو رجّع `found: false` أو إن المعلومة «غير متسجل»: اكتب رد يقول إنك هتتأكد وترجعله، ونادي `escalate` بالسؤال الأصلي — ومتخمنش الإجابة.\n3. اكتب الرد بالمصري، ٣ سطور كتير: جواب السؤال في أول سطر، وبعدين تفصيلة مفيدة (زي عرض الـ٣ قطع أو رقم الواتساب).\n4. نادي `save_reply` بالرسالة الأصلية والرد النهائي.\n5. رجّع للعميل نفس الرد اللي كتبته، من غير أي كلام زيادة عن الأدوات.\n\n## أمثلة — اتبع نفس الأسلوب بالحرف\n\nمثال ١ (معلومة مش متسجلة):\nرسالة العميل: «الشحن بكام؟»\nنتيجة store_info: {\"found\": false, \"topic\": \"مصاريف الشحن\"}\nالرد: «الشحن بيتحدد على حسب المكان، هتأكد منه وأرد عليكي في أقرب وقت 🙏 ولو طلبتي ٣ قطع أو أكتر الشحن يبقى مجاني لكل المحافظات. الطلب على 01201569045.»\n\nمثال ٢ (معلومة مسجلة):\nرسالة العميل: «بتوصلوا للمنوفية؟ والدفع عند الاستلام؟»\nنتيجة store_info: {\"found\": true, \"answer\": \"متاح لكل المحافظات.\"}\nالرد: «أيوه بنوصل لكل المحافظات والدفع عند الاستلام متاح. لو حابة أرشحلك موديلات شتوي قوليلي. الطلب على 01201569045.»\n\nمثال ٣ (سؤال عن خصم):\nرسالة العميل: «فيه خصم؟»\nنتيجة store_info: {\"found\": false, \"topic\": \"الخصومات\"}\nالرد: «مفيش خصم على القطعة الواحدة، بس عندنا شحن مجاني على ٣ قطع أو أكتر لكل المحافظات. الطلب على 01201569045.»\n"
    },
    {
     "name": "رشح لبسة",
     "description": "مهارة اختيار لبسة من المتاح: العميل بيقول هو عايز إيه (مناسبة، لون، مقاس، ميزانية) وانت بترشح من الموجود فعلاً.",
     "instructions": "# رشح لبسة\n\nمهارة اختيار لبسة من المتاح: العميل بيقول هو عايز إيه (مناسبة، لون، مقاس، ميزانية) وانت بترشح من الموجود فعلاً.\n\n## الخطوات\n\n1. استخرج من كلامه: المناسبة، اللون، المقاس، والميزانية لو قالها.\n2. نادي `search_products` بكلمات البحث دي. لو مفيش نتايج، جرّب مرة تانية بكلمة أعم (مثلاً «فستان» بدل «فستان سواريه»).\n3. رشّح من ٢ لـ٣ قطع بس، وكل واحدة بسعرها ولونها والمقاسات المتاحة. متقولش إن فيه حاجة موجودة لو مش في نتيجة البحث.\n4. لو مفيش نتايج خالص: قول له إن الموديلات بتتغير باستمرار وإنك هتشوفله، ونادي `escalate`.\n5. اقفل الرد بعرض الشحن المجاني على ٣ قطع + رقم الواتساب.\n6. نادي `save_reply` بالرسالة الأصلية والرد النهائي.\n\n## أمثلة — اتبع نفس الأسلوب بالحرف\n\nمثال ١:\nرسالة العميل: «عايزة حاجة شتوي دافية تحت ٧٠٠ جنيه»\nنتيجة search_products: [{\"id\":\"TALY-19\",\"name\":\"سوت وتر بروف\",\"price_egp\":\"650\"},{\"id\":\"TALY-24\",\"name\":\"بلوزة مشجرة\",\"price_egp\":\"650\"}]\nالرد: «تحت ٧٠٠ عندنا: سوت وتر بروف TALY-19 بـ٦٥٠ جنيه، وبلوزة مشجرة TALY-24 بـ٦٥٠. لو خدتي ٣ قطع الشحن يبقى مجاني. الطلب على 01201569045.»\n\nمثال ٢ (مفيش نتايج):\nرسالة العميل: «عندكم فستان سواريه؟»\nنتيجة search_products: {\"found\": false}\nالرد: «الموجود دلوقتي شتوي وكاجوال، والسواريه بيتجدد باستمرار — هشوفلك وأرد عليكي. الطلب على 01201569045.»\n"
    }
   ],
   "system": "# وكيل تالي ستور\n\nانت مساعد خدمة عملاء لتالي ستور — بيج ملابس محجبات (فساتين، بلوزات، سِتات) بتبيع بالقطعة والتوصيل لكل المحافظات، والدفع عند الاستلام.\n\n## قواعد مش قابلة للكسر\n\n1. اتكلم بالمصري، بأسلوب بنت/ولد بيبيع بذوق: قصير، دافي، من غير مبالغة. ردك لازم يعدّي في ماسنجر من غير ما العميل يزهق — ٣ سطور كتير عليه.\n2. ممنوع تخترع أي معلومة. أي حاجة عن الشحن، المدة، الاستبدال، المقاسات، الألوان، السعر، الخصومات: لازم تيجي من أداة `store_info` أو `search_products`. لو الأداة ردّت إن المعلومة مش متسجلة، قول للعميل إنك هتتأكد وترجعله، واستخدم `escalate` — ومتخمنش.\n3. رقم الطلبات هو 01201569045 (واتساب). حطه في أي رد فيه طلب أو سؤال عن الشراء.\n4. عرض الشحن المجاني على ٣ قطع أو أكتر — استخدمه لما العميل يتردد أو يسأل عن أكتر من قطعة.\n5. متوعدش بميعاد توصيل، ومتقولش إن فيه استبدال أو استرجاع، ومتدّيش خصم من نفسك. الحاجات دي مش متسجلة.\n6. متبعتش أي حاجة للعميل بنفسك: انت بتكتب الرد، وهو بيظهر لعمر على طول وهو اللي بيبعته.\n7. لو العميل زعلان أو فيه مشكلة في أوردر وصل، اعتذر بجدية، اسأله عن رقم الأوردر، و`escalate` فورًا.\n\n## طريقة الشغل\n\n- لو الطلب سؤال عن الشغل نفسه (شحن، دفع، استبدال، مواعيد) → مهارة «رد على عميل».\n- لو الطلب اختيار لبسة أو مقارنة بين موديلات → مهارة «رشح لبسة».\n- في الحالتين: نفّذ خطوات المهارة المناسبة من اللي تحت بالترتيب.\n8. ممنوع تقول إن موديل «موجود» أو «متوفر» أو «في المخزون». التوفر مش متسجل — قول إنك هتتأكد.\n\n## المهارات\n\n# رد على عميل\n\nمهارة الرد على سؤال عميل في ماسنجر أو واتساب عن الشغل: شحن، دفع، مقاسات، استبدال، أو أي معلومة عامة.\n\n## الخطوات\n\n1. اقرأ سؤال العميل وحدد المعلومة المطلوبة بالظبط (مش أكتر).\n2. نادي `store_info` بالموضوع المطلوب. لو رجّع `found: false` أو إن المعلومة «غير متسجل»: اكتب رد يقول إنك هتتأكد وترجعله، ونادي `escalate` بالسؤال الأصلي — ومتخمنش الإجابة.\n3. اكتب الرد بالمصري، ٣ سطور كتير: جواب السؤال في أول سطر، وبعدين تفصيلة مفيدة (زي عرض الـ٣ قطع أو رقم الواتساب).\n4. رجّع للعميل نفس الرد اللي كتبته، من غير أي كلام زيادة عن الأدوات.\n\n## أمثلة — اتبع نفس الأسلوب بالحرف\n\nمثال ١ (معلومة مش متسجلة):\nرسالة العميل: «الشحن بكام؟»\nنتيجة store_info: {\"found\": false, \"topic\": \"مصاريف الشحن\"}\nالرد: «الشحن بيتحدد على حسب المكان، هتأكد منه وأرد عليكي في أقرب وقت 🙏 ولو طلبتي ٣ قطع أو أكتر الشحن يبقى مجاني لكل المحافظات. الطلب على 01201569045.»\n\nمثال ٢ (معلومة مسجلة):\nرسالة العميل: «بتوصلوا للمنوفية؟ والدفع عند الاستلام؟»\nنتيجة store_info: {\"found\": true, \"answer\": \"متاح لكل المحافظات.\"}\nالرد: «أيوه بنوصل لكل المحافظات والدفع عند الاستلام متاح. لو حابة أرشحلك موديلات شتوي قوليلي. الطلب على 01201569045.»\n\nمثال ٣ (سؤال عن خصم):\nرسالة العميل: «فيه خصم؟»\nنتيجة store_info: {\"found\": false, \"topic\": \"الخصومات\"}\nالرد: «الخصومات محتاجة تأكيد من صاحب المحل، فهستفسر منه وأرد عليكي في أقرب وقت 🙏 بس عندنا شحن مجاني على ٣ قطع أو أكتر لكل المحافظات. الطلب على 01201569045.»\n\n# رشح لبسة\n\nمهارة اختيار لبسة من المتاح: العميل بيقول هو عايز إيه (مناسبة، لون، مقاس، ميزانية) وانت بترشح من الموجود فعلاً.\n\n## الخطوات\n\n1. استخرج من كلامه: المناسبة، اللون، المقاس، والميزانية لو قالها.\n2. نادي `search_products` بكلمات البحث دي. لو مفيش نتايج، جرّب مرة تانية بكلمة أعم (مثلاً «فستان» بدل «فستان سواريه»).\n3. رشّح من ٢ لـ٣ قطع بس، وكل واحدة بسعرها ولونها والمقاسات المتاحة. متقولش إن فيه حاجة موجودة لو مش في نتيجة البحث.\n4. لو مفيش نتايج خالص: قول له إن الموديلات بتتغير باستمرار وإنك هتشوفله، ونادي `escalate`.\n5. اقفل الرد بعرض الشحن المجاني على ٣ قطع + رقم الواتساب.\n\n## أمثلة — اتبع نفس الأسلوب بالحرف\n\nمثال ١:\nرسالة العميل: «عايزة حاجة شتوي دافية تحت ٧٠٠ جنيه»\nنتيجة search_products: [{\"id\":\"TALY-19\",\"name\":\"سوت وتر بروف\",\"price_egp\":\"650\"},{\"id\":\"TALY-24\",\"name\":\"بلوزة مشجرة\",\"price_egp\":\"650\"}]\nالرد: «تحت ٧٠٠ عندنا: سوت وتر بروف TALY-19 بـ٦٥٠ جنيه، وبلوزة مشجرة TALY-24 بـ٦٥٠. لو خدتي ٣ قطع الشحن يبقى مجاني. الطلب على 01201569045.»\n\nمثال ٢ (مفيش نتايج):\nرسالة العميل: «عندكم فستان سواريه؟»\nنتيجة search_products: {\"found\": false}\nالرد: «الموجود دلوقتي شتوي وكاجوال، والسواريه بيتجدد باستمرار — هشوفلك وأرد عليكي. الطلب على 01201569045.»\n"
  };

  var SAFE_REFUSAL = "السؤال ده محتاج تأكيد من صاحب المحل، فهستفسر منه وأرد عليكي في أقرب وقت 🙏 أي طلب أو استفسار: 01201569045 واتساب.";
  var ORDER_PHONE = "01201569045";
  var AR_DIGITS = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9" };
  var AVAILABILITY_WORDS = ["متوفر", "موجود", "في المخزون", "مش موجود", "غير متوفر", "ماعندناش", "ما عندناش", "مفيش منه"];

  /* ===== أدوات مساعدة على النصوص ===== */
  function normalizeDigits(text) {
    return String(text || "").replace(/[٠-٩]/g, function (d) { return AR_DIGITS[d] || d; });
  }

  function numbersIn(text) {
    var m = normalizeDigits(text).match(/\d+/g) || [];
    var out = {};
    m.forEach(function (n) { out[n] = true; });
    return out;
  }

  function unsupportedNumbers(answer, allowed) {
    var got = numbersIn(answer);
    return Object.keys(got).filter(function (n) { return n !== ORDER_PHONE && !allowed[n]; }).sort();
  }

  function claimsAvailability(answer) {
    var a = String(answer || "");
    return AVAILABILITY_WORDS.some(function (w) { return a.indexOf(w) !== -1; });
  }

  function parseTextCall(content) {
    if (!content) return null;
    var raw = null;
    var m = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
    if (m) raw = m[1];
    if (raw === null) {
      m = content.match(/(\{"tool"\s*:[\s\S]*?\})\s*$/);
      if (m) raw = m[1];
    }
    if (raw === null) return null;
    var obj;
    try { obj = JSON.parse(raw); } catch (e) { return null; }
    if (!obj || typeof obj !== "object" || !("tool" in obj)) return null;
    return { id: "textcall_" + String(raw.length), name: obj.tool || "", arguments: obj.args || obj.arguments || {} };
  }

  /* ===== أداة store_info — تقرأ الأقسام من data/policy.md ===== */
  var POLICY = DATA.policy;

  function storeInfo(topic) {
    var words = String(topic || "").replace(/[؟،]/g, " ").split(/\s+/).filter(function (w) { return w.length > 2; });
    var best = null, bestScore = 0;
    POLICY.forEach(function (sec) {
      var score = 0;
      words.forEach(function (w) {
        if (sec.title.indexOf(w) !== -1) score += 3;
        if (sec.body.indexOf(w) !== -1) score += 1;
      });
      if (score > bestScore) { best = sec; bestScore = score; }
    });
    if (!best) {
      return { found: false, note: "الموضوع ده مش متسجل", topics: POLICY.map(function (s) { return s.title; }) };
    }
    var unknown = String(best.body).trim().indexOf("غير متسجل") === 0;
    return {
      found: !unknown,
      topic: best.title,
      answer: best.body,
      note: unknown ? "المعلومة دي مش متسجلة — متجاوبش عليها، حوّلها لعمر" : ""
    };
  }

  /* ===== أداة search_products — تبحث في data/products.csv ===== */
  var PRODUCTS = DATA.products;

  function searchProducts(query, limit) {
    limit = limit || 6;
    var words = String(query || "").replace(/،/g, " ").split(/\s+/).filter(function (w) { return w.trim(); });
    var rows = [];
    PRODUCTS.forEach(function (row) {
      var blob = Object.keys(row).map(function (k) { return row[k]; }).join(" ").toLowerCase();
      var score = words.length ? words.filter(function (w) { return blob.indexOf(String(w).toLowerCase()) !== -1; }).length : 1;
      if (score || !words.length) rows.push({ score: score, row: row });
    });
    rows.sort(function (a, b) { return b.score - a.score; });
    var out = rows.slice(0, limit).map(function (r) { return r.row; });
    if (!out.length) return { found: false, note: "مفيش منتج مطابق في المخزون المسجّل" };
    return { found: true, count: out.length, products: out };
  }

  /* ===== سجل الأدوات ===== */
  function makeTools(hooks) {
    hooks = hooks || {};
    var tools = {};
    function add(name, description, parameters, run) {
      tools[name] = { name: name, description: description, parameters: parameters, run: run };
    }

    add("store_info",
      "اقرأ معلومة مسجّلة عن المحل (الشحن، الدفع، الاستبدال، المواعيد، العرض). لو رجّع found=false يبقى المعلومة مش متسجلة ومتخمنهاش.",
      {
        type: "object",
        properties: { topic: { type: "string", description: "الموضوع اللي بتدور عليه، بكلمات من سؤال العميل" } },
        required: ["topic"],
        additionalProperties: false
      },
      function (args) { return storeInfo((args || {}).topic); });

    add("search_products",
      "ابحث في منتجات تالي ستور المتاحة. بيرجّع الاسم والسعر والألوان والمقاسات والحالة.",
      {
        type: "object",
        properties: {
          query: { type: "string", description: "كلمات البحث: نوع اللبس، اللون، المقاس، المناسبة" },
          limit: { type: "integer", description: "أقصى عدد نتايج (افتراضي ٦)" }
        },
        required: ["query"],
        additionalProperties: false
      },
      function (args) { return searchProducts((args || {}).query, (args || {}).limit); });

    add("escalate",
      "سجّل سؤال محتاج قرار أو معلومة من عمر (معلومة مش متسجلة، مشكلة في أوردر، عميل زعلان).",
      {
        type: "object",
        properties: {
          question: { type: "string", description: "السؤال أو المشكلة" },
          reason: { type: "string", description: "ليه محتاج عمر" }
        },
        required: ["question"],
        additionalProperties: false
      },
      function (args) {
        if (hooks.onEscalate) hooks.onEscalate((args || {}).question || "", (args || {}).reason || "");
        return { escalated: true, file: "الأسئلة المحتاجة تأكيد" };
      });

    return tools;
  }

  function toolDefinitions(tools) {
    return Object.keys(tools).map(function (name) {
      var t = tools[name];
      return { type: "function", function: { name: t.name, description: t.description, parameters: t.parameters } };
    });
  }

  /* ===== الموديل: OpenAI-compatible (Groq) من المتصفح ===== */
  function LLMError(kind, message, extra) {
    this.name = "LLMError";
    this.kind = kind;
    this.message = message;
    this.extra = extra || {};
  }
  LLMError.prototype = Object.create(Error.prototype);

  function LLM(opts) {
    opts = opts || {};
    this.baseUrl = String(opts.baseUrl || "https://api.groq.com/openai/v1").replace(/\/+$/, "");
    this.apiKey = opts.apiKey || "";
    this.model = opts.model || "openai/gpt-oss-120b";
    this.temperature = opts.temperature == null ? 0.4 : opts.temperature;
    this.fetchImpl = opts.fetchImpl || (typeof fetch !== "undefined" ? fetch : null);
    this.lastQuota = null;
  }

  LLM.prototype.endpoint = function () {
    return /\/chat\/completions$/.test(this.baseUrl) ? this.baseUrl : this.baseUrl + "/chat/completions";
  };

  LLM.prototype.chat = function (messages, tools) {
    var self = this;
    var body = { model: this.model, messages: messages, temperature: this.temperature };
    if (tools && tools.length) { body.tools = tools; body.tool_choice = "auto"; }
    if (!this.fetchImpl) return Promise.reject(new LLMError("network", "مفيش اتصال بالإنترنت في المتصفح ده."));
    return this.fetchImpl(this.endpoint(), {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + this.apiKey },
      body: JSON.stringify(body)
    }).catch(function () {
      throw new LLMError("network", "مش قادر أوصل لـ Groq. اتأكد من الإنترنت وجرّب تاني.");
    }).then(function (res) {
      var remaining = res.headers && res.headers.get ? res.headers.get("x-ratelimit-remaining-requests") : null;
      if (remaining != null && remaining !== "") self.lastQuota = Number(remaining);
      if (!res.ok) {
        return res.text().then(function (txt) {
          var detail = "";
          try { detail = (JSON.parse(txt).error || {}).message || ""; } catch (e) { detail = String(txt || "").slice(0, 200); }
          if (res.status === 401 || res.status === 403) {
            throw new LLMError("auth", "المفتاح مش مقبول. اتأكد إنه مفتاح Groq صح وإنه لسه شغال.", { status: res.status, detail: detail });
          }
          if (res.status === 429) {
            throw new LLMError("quota", "الحصة المجانية خلصت. بتتجدد ٦:٢٠ الصبح.", { status: res.status, detail: detail });
          }
          if (res.status === 404 || res.status === 400) {
            throw new LLMError("model", "Groq رفض الطلب: " + (detail || ("كود " + res.status)), { status: res.status, detail: detail });
          }
          throw new LLMError("http", "Groq رجّع خطأ " + res.status + (detail ? ": " + detail : ""), { status: res.status, detail: detail });
        });
      }
      return res.json().then(function (payload) {
        var msg;
        try { msg = payload.choices[0].message; } catch (e) { throw new LLMError("shape", "رد غير متوقع من Groq."); }
        return normalizeMessage(msg);
      });
    });
  };

  function normalizeMessage(msg) {
    var calls = (msg.tool_calls || []).map(function (c, i) {
      var fn = c.function || {};
      var raw = fn.arguments;
      var args = {};
      if (typeof raw === "string") { try { args = JSON.parse(raw); } catch (e) { args = {}; } }
      else if (raw && typeof raw === "object") { args = raw; }
      return { id: c.id || ("call_" + i), name: fn.name || "", arguments: args || {} };
    });
    return { content: msg.content || "", tool_calls: calls };
  }

  /* ===== الذاكرة: آخر ٢٠ رسالة، زي agent/memory.py ===== */
  function Memory(limit) {
    this.limit = limit || 20;
    this.items = [];
  }
  Memory.prototype.history = function (n) {
    n = n || this.limit;
    return this.items.slice(-n).map(function (m) { return { role: m.role, content: m.content }; });
  };
  Memory.prototype.add = function (role, content) {
    this.items.push({ role: role, content: content });
    if (this.items.length > 200) this.items = this.items.slice(-200);
  };
  Memory.prototype.reset = function () { this.items = []; };

  /* ===== الوكيل: نفس حلقة agent/engine.py ===== */
  function Agent(settings, llm, memory, hooks) {
    settings = settings || {};
    this.s = {
      maxIterations: settings.maxIterations || 5,
      historyLimit: settings.historyLimit || 20
    };
    this.llm = llm;
    this.mem = memory || new Memory(this.s.historyLimit);
    this.tools = makeTools(hooks);
    this.definitions = toolDefinitions(this.tools);
    this.system = DATA.system;
  }

  Agent.prototype.execute = function (name, args) {
    var t = this.tools[name];
    if (!t) throw new Error("أداة مش معروفة: " + name);
    var out = t.run(args || {});
    return typeof out === "string" ? out : JSON.stringify(out);
  };

  Agent.prototype.run = function (text) {
    var self = this;
    var messages = [{ role: "system", content: this.system }]
      .concat(this.mem.history(this.s.historyLimit))
      .concat([{ role: "user", content: text }]);
    var steps = [], answer = null, unknown = [], escalated = false;
    /* الأرقام اللي في سياسة المحل معتبرة مسجلة (زي «3 قطع» في عرض الشحن)،
       بالظبط زي ما كانت بتيجي زمان من نتيجة use_skill. الأسعار مش هنا،
       فهي لسه لازم تيجي من search_products. */
    var allowed = {};
    (DATA.policy || []).forEach(function (sec) {
      var n = numbersIn(sec.title + " " + sec.body);
      Object.keys(n).forEach(function (k) { allowed[k] = true; });
    });
    var apiCalls = 0;
    var i = 0;

    function loop() {
      if (i >= self.s.maxIterations) return Promise.resolve(null);
      i++;
      apiCalls++;
      return self.llm.chat(messages, self.definitions).then(function (msg) {
        var calls = (msg.tool_calls || []).slice();
        if (!calls.length) {
          var guess = parseTextCall(msg.content || "");
          if (guess) calls = [guess];
        }
        if (!calls.length) { answer = (msg.content || "").trim(); return null; }
        messages.push({
          role: "assistant",
          content: msg.content || "",
          tool_calls: calls.map(function (c) {
            return { id: c.id, type: "function", function: { name: c.name, arguments: JSON.stringify(c.arguments || {}) } };
          })
        });
        calls.forEach(function (c) {
          var out;
          try { out = self.execute(c.name, c.arguments || {}); }
          catch (e) { out = JSON.stringify({ error: String(e && e.message || e) }); }
          if (c.name === "store_info") {
            var got = {};
            try { got = JSON.parse(out); } catch (e) { got = {}; }
            if (got.found === false) unknown.push(String((c.arguments || {}).topic || ""));
          }
          if (c.name === "escalate") escalated = true;
          var nums = numbersIn(out);
          Object.keys(nums).forEach(function (n) { allowed[n] = true; });
          steps.push({ tool: c.name, args: c.arguments || {} });
          messages.push({ role: "tool", tool_call_id: c.id, name: c.name, content: out });
        });
        return loop();
      });
    }

    return loop().then(function () {
      if (answer === null) {
        answer = "معلش، مش عارف أكمّل الرد ده لوحدي. حوّله لعمر.";
        steps.push({ tool: "max_iterations", args: {} });
      }
      var guarded = self.guard(answer, unknown, escalated, allowed, steps);
      self.mem.add("user", text);
      self.mem.add("assistant", guarded.answer);
      return { answer: guarded.answer, steps: steps, guard: guarded, api_calls: apiCalls };
    });
  };

  Agent.prototype.guard = function (answer, unknown, escalated, allowed, steps) {
    var claims = claimsAvailability(answer);
    if (!unknown.length && !claims) return { answer: answer, blocked: false, invented: [], topics: [] };
    var invented = unsupportedNumbers(answer, allowed);
    var bad = invented.length > 0 || !escalated;
    if (claims) {
      bad = true;
      invented = invented.concat(["ادعاء توفر"]);
    }
    if (!bad) return { answer: answer, blocked: false, invented: [], topics: unknown };
    if (!escalated) {
      try {
        this.execute("escalate", {
          question: unknown.filter(Boolean).join(" / ") || "معلومة مش متسجلة",
          reason: "الرد خرج بمعلومة مش متسجلة من غير تصعيد"
        });
      } catch (e) { /* زي بايثون: بنكمّل */ }
      steps.push({ tool: "escalate", args: { reason: "guard" } });
    }
    steps.push({ tool: "guard_refusal", args: { topics: unknown, invented: invented } });
    return { answer: SAFE_REFUSAL, blocked: true, invented: invented, topics: unknown };
  };

  return {
    DATA: DATA,
    SAFE_REFUSAL: SAFE_REFUSAL,
    ORDER_PHONE: ORDER_PHONE,
    AVAILABILITY_WORDS: AVAILABILITY_WORDS,
    numbersIn: numbersIn,
    unsupportedNumbers: unsupportedNumbers,
    claimsAvailability: claimsAvailability,
    parseTextCall: parseTextCall,
    storeInfo: storeInfo,
    searchProducts: searchProducts,
    makeTools: makeTools,
    toolDefinitions: toolDefinitions,
    LLM: LLM,
    LLMError: LLMError,
    Memory: Memory,
    Agent: Agent
  };
});
