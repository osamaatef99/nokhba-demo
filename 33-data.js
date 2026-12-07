/* ============================================================
   Al Nokhba Pharmacies — demo site data
   ------------------------------------------------------------
   BRAND NAME LIVES HERE ONLY. Change brand.ar / brand.en and
   the whole site (header, footer, titles, meta, assistant)
   follows. Everything else below is sample content.
   ============================================================ */
window.SITE = {
  brand: {
    ar: 'صيدليات النخبة',
    en: 'Al Nokhba Pharmacies'
  },
  brandShort: { ar: 'النخبة', en: 'Al Nokhba' },
  tagline: {
    ar: 'رعاية دوائية قريبة منك',
    en: 'Pharmacy care, close to you'
  },
  /* Site language pair, used by the language switch */
  langs: { ar: 'العربية', en: 'English' },

  /* -------- Contact (sample) -------- */
  contact: {
    phone: '+966 55 000 0000',
    phoneNote: { ar: 'رقم تجريبي غير فعّال', en: 'Sample number, not active' },
    email: 'hello@example.com',
    emailNote: { ar: 'بريد تجريبي', en: 'Sample address' },
    hoursNote: { ar: 'أوقات العمل تختلف حسب الفرع', en: 'Opening hours vary by branch' }
  },

  delivery: {
    fee: 12, freeOver: 99,
    ar: 'توصيل داخل المدينة: ١٢ ر.س، ومجاني للطلبات فوق ٩٩ ر.س. التوصيل خلال ٦٠–٩٠ دقيقة.',
    en: 'Same-city delivery: SAR 12, free over SAR 99. Delivered within 60–90 minutes.'
  },

  /* -------- Branches (fictional) -------- */
  branches: [
    {
      id: 'olaya', slug: 'branch-olaya',
      name: { ar: 'فرع العليا', en: 'Olaya Branch' },
      city: { ar: 'الرياض', en: 'Riyadh' },
      district: { ar: 'حي العليا', en: 'Olaya District' },
      address: { ar: 'طريق الملك فهد، حي العليا، الرياض', en: 'King Fahd Road, Olaya District, Riyadh' },
      lat: 24.6944, lng: 46.6857,
      phone: '+966 55 000 0001',
      hours: [[9, 24], [9, 24], [9, 24], [9, 24], [9, 24], [14, 24], [9, 24]],
      tags: { ar: ['صرف وصفات', 'قياس الضغط والسكر'], en: ['Prescriptions', 'BP & glucose checks'] },
      photo: 'cat-med.webp'
    },
    {
      id: 'yasmin', slug: 'branch-yasmin',
      name: { ar: 'فرع الياسمين', en: 'Al Yasmin Branch' },
      city: { ar: 'الرياض', en: 'Riyadh' },
      district: { ar: 'حي الياسمين', en: 'Al Yasmin District' },
      address: { ar: 'شارع أنس بن مالك، حي الياسمين، الرياض', en: 'Anas bin Malik Street, Al Yasmin District, Riyadh' },
      lat: 24.8295, lng: 46.6444,
      phone: '+966 55 000 0002',
      hours: [[0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24], [0, 24]],
      tags: { ar: ['مفتوح ٢٤ ساعة', 'توصيل سريع'], en: ['Open 24 hours', 'Fast delivery'] },
      photo: 'cat-personal.webp'
    },
    {
      id: 'shati', slug: 'branch-shati',
      name: { ar: 'فرع الشاطئ', en: 'Al Shati Branch' },
      city: { ar: 'جدة', en: 'Jeddah' },
      district: { ar: 'حي الشاطئ', en: 'Al Shati District' },
      address: { ar: 'شارع الأمير سلطان، حي الشاطئ، جدة', en: 'Prince Sultan Street, Al Shati District, Jeddah' },
      lat: 21.6422, lng: 39.1053,
      phone: '+966 55 000 0003',
      hours: [[9, 23], [9, 23], [9, 23], [9, 23], [9, 23], [16, 23], [9, 23]],
      tags: { ar: ['عناية بالبشرة', 'عطور'], en: ['Skin care', 'Perfumes'] },
      photo: 'cat-skin.webp'
    },
    {
      id: 'rawda', slug: 'branch-rawda',
      name: { ar: 'فرع الروضة', en: 'Al Rawdah Branch' },
      city: { ar: 'جدة', en: 'Jeddah' },
      district: { ar: 'حي الروضة', en: 'Al Rawdah District' },
      address: { ar: 'شارع صاري، حي الروضة، جدة', en: 'Sari Street, Al Rawdah District, Jeddah' },
      lat: 21.5695, lng: 39.1547,
      phone: '+966 55 000 0004',
      hours: [[10, 26], [10, 26], [10, 26], [10, 26], [10, 26], [14, 26], [10, 26]],
      tags: { ar: ['أم وطفل', 'صرف وصفات'], en: ['Mum & baby', 'Prescriptions'] },
      photo: 'cat-mom.webp'
    }
  ],

  /* -------- Categories -------- */
  cats: [
    { id: 'med', ar: 'أدوية', en: 'Medicines', icon: 'pill', photo: 'cat-med.webp' },
    { id: 'skin', ar: 'العناية بالبشرة', en: 'Skin care', icon: 'drop', photo: 'cat-skin.webp' },
    { id: 'hair', ar: 'العناية بالشعر', en: 'Hair care', icon: 'hair', photo: 'cat-hair.webp' },
    { id: 'mom', ar: 'الأم والطفل', en: 'Mum & baby', icon: 'baby', photo: 'cat-mom.webp' },
    { id: 'women', ar: 'العناية بالمرأة', en: "Women's care", icon: 'flower', photo: 'cat-women.webp' },
    { id: 'men', ar: 'صحة الرجل', en: "Men's health", icon: 'men', photo: 'cat-men.webp' },
    { id: 'vit', ar: 'الفيتامينات', en: 'Vitamins', icon: 'leaf', photo: 'cat-vitamins.webp' },
    { id: 'personal', ar: 'العناية الشخصية', en: 'Personal care', icon: 'bottle', photo: 'cat-personal.webp' },
    { id: 'oral', ar: 'الفم والأسنان', en: 'Oral & dental', icon: 'tooth', photo: 'cat-oral.webp' },
    { id: 'perfume', ar: 'العطور', en: 'Perfumes', icon: 'spray', photo: 'cat-perfumes.webp' }
  ],

  /* -------- Products: [category, Arabic name, English name, size, price, old price] -------- */
  productsRaw: [
    ['med', 'بنادول أدفانس ٥٠٠ مجم', 'Panadol Advance 500 mg', '24 أقراص / 24 tabs', 12.50, 0],
    ['med', 'بانادول إكسترا ٥٠٠ مجم', 'Panadol Extra 500 mg', '24 أقراص / 24 tabs', 14.00, 0],
    ['med', 'أدفيل ٤٠٠ مجم', 'Advil 400 mg', '20 كبسولة / 20 caps', 18.75, 0],
    ['med', 'فولتارين ٥٠ مجم', 'Voltaren 50 mg', '20 قرص / 20 tabs', 24.00, 0],
    ['med', 'أوجمنتين ١ جم', 'Augmentin 1 g', '14 قرص / 14 tabs', 46.50, 0],
    ['med', 'زيثروماكس ٥٠٠ مجم', 'Zithromax 500 mg', '3 أقراص / 3 tabs', 38.00, 0],
    ['med', 'كلاريتين ١٠ مجم', 'Claritin 10 mg', '10 أقراص / 10 tabs', 21.00, 0],
    ['med', 'زيرتك ١٠ مجم', 'Zyrtec 10 mg', '10 أقراص / 10 tabs', 19.50, 0],
    ['med', 'نيكسيوم ٤٠ مجم', 'Nexium 40 mg', '14 قرص / 14 tabs', 44.00, 0],
    ['med', 'لوسك ٢٠ مجم', 'Losec 20 mg', '14 كبسولة / 14 caps', 32.50, 0],
    ['med', 'بوسكوبان ١٠ مجم', 'Buscopan 10 mg', '20 قرص / 20 tabs', 16.00, 0],
    ['med', 'موتيليوم ١٠ مجم', 'Motilium 10 mg', '30 قرص / 30 tabs', 22.00, 0],
    ['med', 'فنتولين بخاخ', 'Ventolin Inhaler', '100 mcg', 19.00, 0],
    ['med', 'أوتريفين بخاخ للأنف', 'Otrivin Nasal Spray', '10 ml', 17.50, 0],
    ['med', 'ريفانين قطرة', 'Visine Eye Drops', '15 ml', 14.00, 0],
    ['med', 'بيتادين مطهر', 'Betadine Antiseptic', '30 ml', 13.00, 0],
    ['med', 'فوسيكورت كريم', 'Fucicort Cream', '20 g', 28.00, 0],
    ['med', 'بيبانثين كريم', 'Bepanthen Cream', '30 g', 26.50, 0],
    ['med', 'زوفيراكس كريم', 'Zovirax Cream', '10 g', 31.00, 0],
    ['med', 'كلاريتين شراب للأطفال', 'Claritin Syrup for kids', '100 ml', 23.00, 0],
    ['med', 'أدول شراب للأطفال', 'Adol Syrup for kids', '100 ml', 15.50, 0],
    ['med', 'بروفين شراب للأطفال', 'Brufen Syrup for kids', '100 ml', 17.00, 0],
    ['med', 'أموكسيل ٢٥٠ شراب', 'Amoxil 250 Syrup', '100 ml', 24.50, 0],
    ['med', 'أسبرين ٨١ مجم', 'Aspirin 81 mg', '30 قرص / 30 tabs', 9.50, 0],

    ['skin', 'سيرافي مرطب للوجه', 'CeraVe Facial Moisturiser', '52 ml', 62.00, 74.00],
    ['skin', 'لاروش بوزيه إيفاكلار', 'La Roche-Posay Effaclar', '40 ml', 89.00, 0],
    ['skin', 'نيتروجينا هيدرو بوست', 'Neutrogena Hydro Boost', '50 ml', 58.00, 0],
    ['skin', 'فيتشي مينيرال ٨٩ واقي شمس', 'Vichy Capital Soleil SPF 50', '50 ml', 96.00, 112.00],
    ['skin', 'أفين واقي شمس ٥٠', 'Avène Sunscreen SPF 50', '50 ml', 84.00, 0],
    ['skin', 'يوسيرين غسول لطيف', 'Eucerin Gentle Cleanser', '200 ml', 55.00, 0],
    ['skin', 'بيوديرما سينسيبيو H2O', 'Bioderma Sensibio H2O', '250 ml', 68.00, 0],
    ['skin', 'سيباميد كريم مرطب', 'Sebamed Moisturising Cream', '75 ml', 47.00, 0],
    ['skin', 'دوكراي إكسترا جنتل', 'Ducray Extra-Gentle Shampoo', '200 ml', 52.00, 0],
    ['skin', 'نيفيا سوفت كريم', 'Nivea Soft Cream', '75 ml', 21.00, 0],
    ['skin', 'سودو كريم للالتهابات', 'Sudocrem Antiseptic Cream', '60 g', 27.00, 0],
    ['skin', 'بيبانثين مرهم للشفايف', 'Bepanthen Lip Balm', '7.5 g', 19.00, 0],

    ['hair', 'هيد آند شولدرز شامبو', 'Head & Shoulders Shampoo', '400 ml', 29.00, 0],
    ['hair', 'بانتين شامبو للشعر الجاف', 'Pantene Dry Hair Shampoo', '400 ml', 26.50, 31.00],
    ['hair', 'جونسون بلسم للأطفال', 'Johnson\'s Baby Conditioner', '300 ml', 18.00, 0],
    ['hair', 'أو جي إكس زيت الأرغان', "OGX Argan Oil Shampoo", '385 ml', 42.00, 0],
    ['hair', 'كادوس زيت اللحية', 'Cadeus Beard Oil', '30 ml', 35.00, 0],
    ['hair', 'زيت جوز الهند للشعر', 'Pure Coconut Hair Oil', '200 ml', 22.00, 0],
    ['hair', 'روفيدا مينوكسيديل ٥٪', 'Rogaine Minoxidil 5%', '60 ml', 118.00, 0],
    ['hair', 'فيتابيوتيكس للشعر', 'Vitabiotics Hairfollic', '30 كبسولة / 30 caps', 96.00, 0],

    ['mom', 'بامبرز بامبرز مقاس ٣', 'Pampers Baby-Dry Size 3', '58 حفاضة / 58 pcs', 59.00, 68.00],
    ['mom', 'هوجيز مقاس ٤', 'Huggies Size 4', '54 حفاضة / 54 pcs', 55.00, 0],
    ['mom', 'سيميلاك جولد ١', 'Similac Gold 1', '400 g', 74.00, 0],
    ['mom', 'نيدو حليب أطفال ١', 'Nido 1 Growing Up Milk', '400 g', 39.00, 0],
    ['mom', 'بيجون زجاجة رضاعة', 'Pigeon Feeding Bottle', '240 ml', 46.00, 0],
    ['mom', 'فيليبس أفنت رضاعة', 'Philips Avent Bottle', '260 ml', 52.00, 0],
    ['mom', 'تشيكو لهاية سيليكون', 'Chicco Silicone Soother', '0–6 أشهر / 0–6 m', 24.00, 0],
    ['mom', 'موستيلا كريم تغيير الحفاض', 'Mustela Nappy Cream', '50 ml', 49.00, 0],
    ['mom', 'بيبي جوي مناديل مبللة', 'BabyJoy Wet Wipes', '72 منديل / 72 pcs', 12.00, 0],
    ['mom', 'سيسمد مقياس حرارة رقمي', 'Digital Baby Thermometer', '1 قطعة / 1 pc', 33.00, 0],
    ['mom', 'كريم سودو للأطفال', 'Sudocrem for Babies', '125 g', 42.00, 0],
    ['mom', 'شامبو أطفال بلا دموع', 'Tear-Free Baby Shampoo', '300 ml', 21.00, 0],

    ['women', 'فيميلاك بروبيوتيك', 'Femalac Probiotic', '30 كبسولة / 30 caps', 89.00, 0],
    ['women', 'فوليك أسيد ٤٠٠ ميكروجرام', 'Folic Acid 400 mcg', '90 قرص / 90 tabs', 22.00, 0],
    ['women', 'حديد فيروجلوبين', 'Feroglobin Iron', '30 كبسولة / 30 caps', 63.00, 0],
    ['women', 'أوميجا ٣ للسيدات', "Women's Omega 3", '60 كبسولة / 60 caps', 78.00, 92.00],
    ['women', 'كريم تفتيح للمناطق الحساسة', 'Intimate Lightening Cream', '50 ml', 45.00, 0],
    ['women', 'غسول نسائي لطيف', 'Gentle Feminine Wash', '250 ml', 32.00, 0],
    ['women', 'كالسيوم مع فيتامين د', 'Calcium + Vitamin D', '60 قرص / 60 tabs', 48.00, 0],
    ['women', 'جهاز اختبار الحمل', 'Pregnancy Test Kit', '2 اختبار / 2 tests', 27.00, 0],

    ['men', 'فياجرا ٥٠ مجم', 'Viagra 50 mg', '4 أقراص / 4 tabs', 128.00, 0],
    ['men', 'سياليس ٢٠ مجم', 'Cialis 20 mg', '4 أقراص / 4 tabs', 142.00, 0],
    ['men', 'زينك للرجال', 'Zinc for Men', '60 قرص / 60 tabs', 41.00, 0],
    ['men', 'بروستاكير للبروستاتا', 'Prostacare', '30 كبسولة / 30 caps', 86.00, 0],
    ['men', 'جل حلاقة للبشرة الحساسة', 'Sensitive Shave Gel', '200 ml', 24.00, 0],
    ['men', 'مزيل عرق رول أون', 'Roll-On Deodorant', '50 ml', 16.00, 0],
    ['men', 'مكمل طاقة قبل التمرين', 'Pre-Workout Energy', '300 g', 95.00, 0],
    ['men', 'واي بروتين', 'Whey Protein', '900 g', 189.00, 219.00],

    ['vit', 'سنتروم للرجال', 'Centrum Men', '60 قرص / 60 tabs', 89.00, 0],
    ['vit', 'سنتروم للسيدات', 'Centrum Women', '60 قرص / 60 tabs', 89.00, 0],
    ['vit', 'فيتامين د ٥٠٠٠ وحدة', 'Vitamin D3 5000 IU', '60 كبسولة / 60 caps', 54.00, 0],
    ['vit', 'فيتامين سي ١٠٠٠ مجم', 'Vitamin C 1000 mg', '60 قرص / 60 tabs', 38.00, 0],
    ['vit', 'أوميجا ٣ مركز', 'Omega 3 Concentrate', '90 كبسولة / 90 caps', 96.00, 0],
    ['vit', 'ملتي فيتامين للأطفال', 'Kids Multivitamin Gummies', '60 قطعة / 60 pcs', 62.00, 0],
    ['vit', 'حديد مع فيتامين سي', 'Iron + Vitamin C', '30 قرص / 30 tabs', 44.00, 0],
    ['vit', 'ماغنيسيوم للاسترخاء', 'Magnesium Relax', '60 كبسولة / 60 caps', 58.00, 0],
    ['vit', 'بروبيوتيك ١٠ مليار', 'Probiotic 10 Billion', '30 كبسولة / 30 caps', 74.00, 0],
    ['vit', 'كولاجين بحري', 'Marine Collagen', '30 كيس / 30 sachets', 132.00, 149.00],
    ['vit', 'زنك ٥٠ مجم', 'Zinc 50 mg', '60 قرص / 60 tabs', 33.00, 0],
    ['vit', 'بيوتين للشعر والأظافر', 'Biotin for Hair & Nails', '60 قرص / 60 tabs', 49.00, 0],

    ['personal', 'ديتول غسول اليدين', 'Dettol Hand Wash', '500 ml', 18.00, 0],
    ['personal', 'لايف بوي صابون سائل', 'Lifebuoy Liquid Soap', '500 ml', 15.00, 0],
    ['personal', 'ريكسونا مزيل عرق', 'Rexona Deodorant', '150 ml', 19.00, 0],
    ['personal', 'فازلين جل مرطب', 'Vaseline Intensive Care', '200 ml', 23.00, 0],
    ['personal', 'كريم مرطب لليدين', 'Hand Repair Cream', '75 ml', 17.00, 0],
    ['personal', 'مناديل ورقية', 'Facial Tissues', '150 منديل / 150 sheets', 9.00, 0],
    ['personal', 'كمامة طبية', 'Medical Face Masks', '50 قطعة / 50 pcs', 22.00, 0],
    ['personal', 'معقم يدين ٧٠٪', 'Hand Sanitiser 70%', '500 ml', 21.00, 0],
    ['personal', 'شاش طبي معقم', 'Sterile Gauze Pads', '10 قطع / 10 pcs', 8.00, 0],
    ['personal', 'لاصق طبي مقاوم للماء', 'Waterproof Plasters', '20 قطعة / 20 pcs', 12.00, 0],
    ['personal', 'كمادة حرارية', 'Heat Patch', '3 قطع / 3 pcs', 19.00, 0],
    ['personal', 'قفازات طبية', 'Nitrile Gloves', '100 قطعة / 100 pcs', 34.00, 0],

    ['oral', 'أورال بي فرشاة أسنان', 'Oral-B Toothbrush', '2 قطعة / 2 pcs', 24.00, 0],
    ['oral', 'كولجيت معجون أسنان', 'Colgate Toothpaste', '100 ml', 13.00, 0],
    ['oral', 'سينسوداين معجون حساس', 'Sensodyne Sensitive', '100 ml', 27.00, 0],
    ['oral', 'ليسترين غسول فم', 'Listerine Mouthwash', '500 ml', 32.00, 0],
    ['oral', 'خيط أسنان', 'Dental Floss', '50 م / 50 m', 11.00, 0],
    ['oral', 'فرشاة أسنان للأطفال', 'Kids Toothbrush', '1 قطعة / 1 pc', 14.00, 0],
    ['oral', 'جل تخفيف ألم الأسنان', 'Toothache Relief Gel', '10 g', 21.00, 0],
    ['oral', 'أطقم أسنان لاصق', 'Denture Adhesive', '40 g', 36.00, 0],

    ['perfume', 'عطر مسك أبيض', 'White Musk Eau de Parfum', '50 ml', 145.00, 0],
    ['perfume', 'عطر عود كمبودي', 'Cambodi Oud Eau de Parfum', '50 ml', 265.00, 0],
    ['perfume', 'عطر روز جولد', 'Rose Gold Eau de Parfum', '75 ml', 189.00, 0],
    ['perfume', 'بخاخ جسم فانيليا', 'Vanilla Body Mist', '250 ml', 62.00, 0],
    ['perfume', 'عطر بخور للجسم', 'Bakhoor Body Spray', '200 ml', 78.00, 0],
    ['perfume', 'معطر جو للسيارة', 'Car Air Freshener', '1 قطعة / 1 pc', 25.00, 0]
  ],

  /* -------- Sample offers: [productId, discountPercent, badge ar, badge en] -------- */
  offersRaw: [
    [26, 20, 'عرض الأسبوع', 'Deal of the week'],
    [44, 15, 'عرض العائلة', 'Family offer'],
    [71, 10, 'خصم فيتامينات', 'Vitamins deal'],
    [3, 25, 'خصم سريع', 'Quick deal'],
    [55, 18, 'عرض الأم والطفل', 'Mum & baby offer'],
    [110, 12, 'عرض العطور', 'Fragrance offer']
  ],

  /* -------- Services -------- */
  services: [
    { ar: 'صرف الوصفات الطبية', en: 'Prescription dispensing', photo: 'svc-pharm.webp',
      dar: 'نستلم وصفتك ورقياً أو عبر تطبيق صحتي، ونجهّزها خلال دقائق.', den: 'Send your prescription on paper or through the Sehhaty app and we prepare it in minutes.' },
    { ar: 'استشارة الصيدلي', en: 'Pharmacist consultation', photo: 'svc-chat.webp',
      dar: 'اسأل عن الجرعة والتداخل الدوائي وطريقة الاستخدام قبل ما تشتري.', den: 'Ask about dosage, interactions and how to use a medicine before you buy.' },
    { ar: 'قياس الضغط والسكر', en: 'Blood pressure & glucose checks', photo: 'svc-bp.webp',
      dar: 'قياس مجاني في الفرع مع تسجيل النتيجة لمتابعتها.', den: 'Free in-branch checks with your readings recorded for follow-up.' },
    { ar: 'التوصيل للمنزل', en: 'Home delivery', photo: 'svc-delivery.webp',
      dar: 'توصيل داخل المدينة خلال ٦٠–٩٠ دقيقة، ومجاني فوق ٩٩ ر.س.', den: 'Same-city delivery in 60–90 minutes, free over SAR 99.' },
    { ar: 'تذكير بالجرعات', en: 'Dose reminders', photo: 'svc-remind.webp',
      dar: 'نتابع معك مواعيد الجرعات للأدوية التي تُؤخذ بانتظام.', den: 'We help you keep regular dosing schedules on track.' },
    { ar: 'متابعة الأمراض المزمنة', en: 'Chronic condition follow-up', photo: 'svc-track.webp',
      dar: 'ملف دوائي بسيط لكل عميل لمتابعة الأدوية المتكررة.', den: 'A simple medication record for repeat prescriptions.' }
  ],

  /* -------- FAQ -------- */
  faq: [
    { q: { ar: 'هل الأصناف والأسعار حقيقية؟', en: 'Are the items and prices real?' },
      a: { ar: 'لا. هذا موقع عرض (ديمو) بهوية محايدة. الأصناف والأسعار والصور كلها نماذج للعرض فقط، وليست مخزون أي صيدلية ولا أسعارها. الموقع الفعلي يُبنى ببيانات العميل.', en: 'No. This is a neutral demo site. Items, prices and images are display samples only — not any pharmacy\'s stock or prices. A live site is built with the client\'s own data.' } },
    { q: { ar: 'كيف أطلب؟', en: 'How do I order?' },
      a: { ar: 'أضف الأصناف إلى قائمة الطلب، اختر الفرع، ثم أرسل القائمة. في النسخة الفعلية تُفتح محادثة واتساب مع الفرع. في هذه النسخة التجريبية يظهر تنبيه فقط ولا تُفتح أي محادثة.', en: 'Add items to the request list, choose a branch, then send. In a live site this opens a WhatsApp chat with the branch. In this demo only a notice appears and no chat opens.' } },
    { q: { ar: 'هل توصلون خارج المدينة؟', en: 'Do you deliver outside the city?' },
      a: { ar: 'التوصيل داخل نفس المدينة فقط في هذه النسخة. التوصيل بين المدن يحتاج شركة شحن ويُحدد عند الطلب.', en: 'Same-city delivery only in this version. Inter-city delivery needs a courier and is arranged per order.' } },
    { q: { ar: 'هل تقبلون الوصفات الإلكترونية؟', en: 'Do you accept e-prescriptions?' },
      a: { ar: 'نعم، عبر تطبيق صحتي أو بصورة واضحة للوصفة على واتساب الفرع.', en: 'Yes — through the Sehhaty app, or a clear photo of the prescription on the branch WhatsApp.' } },
    { q: { ar: 'هل يمكن إرجاع دواء؟', en: 'Can I return a medicine?' },
      a: { ar: 'الأدوية لا تُرجع بعد الخروج من الصيدلية إلا إذا كانت تالفة أو خطأ في الصرف، حسب أنظمة الهيئة العامة للغذاء والدواء. المستحضرات غير الدوائية تُرجع خلال ٧ أيام بشرط عدم الفتح.', en: 'Medicines cannot be returned once they leave the pharmacy unless damaged or dispensed in error, per SFDA rules. Non-medicinal products can be returned within 7 days if unopened.' } },
    { q: { ar: 'هل توجد خدمة ٢٤ ساعة؟', en: 'Is there a 24-hour branch?' },
      a: { ar: 'نعم، فرع الياسمين في الرياض مفتوح ٢٤ ساعة طوال الأسبوع.', en: 'Yes — the Al Yasmin branch in Riyadh is open 24 hours, seven days a week.' } },
    { q: { ar: 'كيف أعرف إن الفرع مفتوح الآن؟', en: 'How do I know if a branch is open now?' },
      a: { ar: 'حالة الفتح محسوبة مباشرة بتوقيت الرياض من مواعيد الفرع، وتظهر على صفحة كل فرع وفي المساعد.', en: 'Open status is computed live in Riyadh time from each branch\'s hours, shown on every branch page and in the assistant.' } },
    { q: { ar: 'هل يمكنني التحدث مع صيدلي؟', en: 'Can I talk to a pharmacist?' },
      a: { ar: 'نعم، زر «اسأل الصيدلي» في الصفحة الرئيسية يفتح المساعد، والأسئلة الطبية الشخصية تُحوّل للصيدلي في الفرع.', en: 'Yes — the “Ask the pharmacist” button on the home page opens the assistant; personal medical questions are handed to a branch pharmacist.' } }
  ],

  /* -------- UI strings -------- */
  ui: {
    ar: {
      nav: { home: 'الرئيسية', shop: 'التسوق', offers: 'العروض', branches: 'الفروع', services: 'الخدمات', about: 'من نحن', contact: 'تواصل معنا', faq: 'الأسئلة الشائعة', tools: 'أدوات صحية', privacy: 'الخصوصية' },
      open: 'مفتوح الآن', closed: 'مغلق الآن', closesAt: 'يقفل', opensAt: 'يفتح',
      order: 'اطلب عبر واتساب', orderList: 'قائمة الطلب', addToList: 'أضف للطلب', added: 'تمت الإضافة',
      sampleBadge: 'نموذج', sampleNote: 'بيانات وأسعار نموذجية للعرض فقط',
      search: 'ابحث عن صنف أو قسم', allCats: 'كل الأقسام', results: 'نتيجة', noResults: 'لا يوجد صنف مطابق',
      sar: 'ر.س', was: 'كان', off: 'خصم', today: 'اليوم', weekdays: ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'],
      viewBranch: 'صفحة الفرع', map: 'الخريطة', address: 'العنوان', phone: 'الهاتف', hours: 'المواعيد',
      cartEmpty: 'قائمتك فاضية', cartSend: 'إرسال القائمة', cartBranch: 'الفرع', cartName: 'الاسم (اختياري)', cartQty: 'الكمية',
      cartTotal: 'الإجمالي التقديري', cartNote: 'الأسعار تقديرية، والفرع يؤكد السعر والتوفر.',
      noticeTitle: 'طلب واتساب (نسخة تجريبية)', noticeBody: 'هذه نسخة عرض محايدة: الزر لا يفتح محادثة واتساب ولا يوجد رقم فعّال. في الموقع الفعلي تُفتح محادثة الفرع مع قائمة الطلب نفسها.',
      noticeClose: 'فهمت',
      langSwitch: 'English',
      assistant: 'مساعد النخبة', assistantIntro: 'أهلاً. أقدر أساعدك في مواعيد الفروع، الأصناف وأسعارها، التوصيل، وطريقة الطلب. تحب تسأل عن إيه؟',
      assistantChips: ['مفتوح الآن؟', 'المواعيد', 'التوصيل', 'ابحث عن صنف', 'كلّم الصيدلي'],
      assistantPlaceholder: 'اكتب سؤالك…', assistantSend: 'إرسال',
      assistantFallback: 'مش متأكد من الإجابة. تقدر تسأل عن الفروع ومواعيدها، الأصناف وأسعارها، التوصيل، أو الطلب. للأسئلة الطبية الشخصية كلّم الصيدلي في الفرع.',
      assistantPharm: 'الأسئلة الطبية الشخصية تحتاج صيدلي. في النسخة الفعلية يفتح الزر واتساب الفرع؛ هنا النسخة تجريبية.',
      footerSample: 'موقع عرض محايد بهوية قابلة للتغيير. كل الأصناف والأسعار والفروع نماذج للعرض فقط.',
      rights: 'كل الحقوق محفوظة', builtNote: 'قالب موقع صيدلية — عرض تجريبي',
      readMore: 'اقرأ المزيد', backHome: 'الرجوع للرئيسية', notFound: 'الصفحة غير موجودة',
      open24: 'مفتوح ٢٤ ساعة', statusNote: 'حالة الفتح محسوبة بتوقيت الرياض.',
      freeOver: 'توصيل مجاني فوق', delivery: 'التوصيل',
      sections: 'الأقسام', featured: 'أصناف مختارة', offersTitle: 'عروض نموذجية', branchesTitle: 'فروعنا',
      bmi: 'مؤشر كتلة الجسم', bmiHint: 'الطول بالسنتيمتر والوزن بالكيلو', height: 'الطول', weight: 'الوزن', calc: 'احسب',
      water: 'احتياج الماء اليومي', waterHint: 'تقدير تقريبي حسب الوزن والنشاط', activity: 'النشاط', low: 'قليل', mid: 'متوسط', high: 'عالي',
      toolsNote: 'الحاسبات لأغراض التوعية فقط ولا تُغني عن استشارة مختص.',
      contactTitle: 'تواصل معنا', message: 'رسالتك', send: 'إرسال', name: 'الاسم'
    },
    en: {
      nav: { home: 'Home', shop: 'Shop', offers: 'Offers', branches: 'Branches', services: 'Services', about: 'About', contact: 'Contact', faq: 'FAQ', tools: 'Health tools', privacy: 'Privacy' },
      open: 'Open now', closed: 'Closed now', closesAt: 'closes', opensAt: 'opens',
      order: 'Order on WhatsApp', orderList: 'Request list', addToList: 'Add to list', added: 'Added',
      sampleBadge: 'Sample', sampleNote: 'Sample items and prices for display only',
      search: 'Search an item or section', allCats: 'All sections', results: 'results', noResults: 'No matching item',
      sar: 'SAR', was: 'was', off: 'off', today: 'Today', weekdays: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      viewBranch: 'Branch page', map: 'Map', address: 'Address', phone: 'Phone', hours: 'Hours',
      cartEmpty: 'Your list is empty', cartSend: 'Send list', cartBranch: 'Branch', cartName: 'Name (optional)', cartQty: 'Qty',
      cartTotal: 'Estimated total', cartNote: 'Prices are estimates; the branch confirms price and availability.',
      noticeTitle: 'WhatsApp order (demo)', noticeBody: 'This is a neutral demo: the button does not open a WhatsApp chat and no number is active. On a live site it opens the branch chat with this same request list.',
      noticeClose: 'Got it',
      langSwitch: 'العربية',
      assistant: 'Nokhba Assistant', assistantIntro: 'Hi. I can help with branch hours, items and prices, delivery, and how to order. What would you like to ask?',
      assistantChips: ['Open now?', 'Hours', 'Delivery', 'Find an item', 'Talk to the pharmacist'],
      assistantPlaceholder: 'Type your question…', assistantSend: 'Send',
      assistantFallback: 'I am not sure about that one. You can ask about branches and hours, items and prices, delivery, or ordering. For personal medical questions, talk to the branch pharmacist.',
      assistantPharm: 'Personal medical questions need a pharmacist. On a live site this opens the branch WhatsApp; here it is a demo.',
      footerSample: 'Neutral demo site with a renameable brand. All items, prices and branches are display samples only.',
      rights: 'All rights reserved', builtNote: 'Pharmacy website template — demo',
      readMore: 'Read more', backHome: 'Back to home', notFound: 'Page not found',
      open24: 'Open 24 hours', statusNote: 'Open status is computed in Riyadh time.',
      freeOver: 'Free delivery over', delivery: 'Delivery',
      sections: 'Sections', featured: 'Selected items', offersTitle: 'Sample offers', branchesTitle: 'Our branches',
      bmi: 'Body mass index', bmiHint: 'Height in cm, weight in kg', height: 'Height', weight: 'Weight', calc: 'Calculate',
      water: 'Daily water need', waterHint: 'Rough estimate by weight and activity', activity: 'Activity', low: 'Low', mid: 'Moderate', high: 'High',
      toolsNote: 'Calculators are for general awareness only and do not replace professional advice.',
      contactTitle: 'Contact us', message: 'Your message', send: 'Send', name: 'Name'
    }
  }
};
