// lorin-i18n.js
// Lorin Flora explicit bilingual localization.

(function () {
  if (window.LorinI18n) return;

  const LANG_STORAGE_KEY = 'lorin_lang';

  const translations = {
    ar: {
      lang_code: 'ar',
      dir: 'rtl',
      lang_name: 'العربية',
      switch_lang_label: 'English',
      switch_lang_aria: 'التبديل إلى الإنجليزية',
      
      // Header
      nav_menu: 'القائمة',
      nav_search: 'بحث',
      nav_home: 'الرئيسية',
      nav_account: 'حسابي',
      nav_cart: 'السلة',
      nav_track_order: 'تتبع الطلب',
      nav_close_menu: 'إغلاق القائمة',
      nav_banner_happy_birthday: 'عيد ميلاد سعيد',
      nav_banner_i_love_you: 'أحبك',
      nav_banner_plants: 'النباتات',
      nav_banner_perfumes: 'العطور',
      nav_banner_watches: 'الساعات',
      nav_menu_categories: 'التصنيفات الرئيسية',
      nav_menu_subcategories: 'التصنيفات الفرعية',
      nav_menu_highlights: 'مختارات المتجر',
      nav_menu_helpful: 'روابط مفيدة',
      nav_menu_featured: 'اختيار مميز',
      nav_menu_featured_product: 'منتج مميز',
      nav_menu_occasions: 'المناسبات',
      nav_menu_no_categories: 'لا تتوفر تصنيفات حالياً.',
      nav_menu_no_highlights: 'لا تتوفر مجموعات مختارة حالياً.',
      nav_menu_load_error: 'تعذر تحميل روابط المتجر حالياً.',
      search_products_placeholder: 'ابحث عن الزهور والهدايا...',
      store_title: 'Lorin | زهور وهدايا تُقدّم بمحبة',
      home_primary_categories_title: 'هدايا لكل لحظة',
      home_subcategories_title: 'تسوق حسب التصنيف',
      home_no_primary_categories: 'لا توجد تصنيفات رئيسية حالياً.',
      home_no_subcategories: 'لا توجد تصنيفات إضافية حالياً.',
      home_no_product_sections: 'لا توجد أقسام منتجات متاحة حالياً.',
      home_search_no_results: 'لم نعثر على منتجات تطابق بحثك.',
      home_choose_gifts: 'اختر هديتك',
      home_promo_indicators_aria: 'اختيار الشريحة الترويجية',
      home_promo_slide_aria: 'عرض الشريحة',
      home_promo_video_aria: 'فيديو ترويجي من Lorin',
      home_promo_image_aria: 'صورة ترويجية من Lorin',
      home_promo_birthday_heading: 'اكتشف الهدية المثالية لعيد الميلاد!',
      home_promo_gift_now: 'أهدِ الآن',
      home_section_best_sellers: 'الأكثر مبيعاً',
      home_section_something_precious: 'اختيارات مميزة',
      home_section_order_by_occasion: 'تسوق حسب المناسبة',
      home_product_favorite_toggle: 'تبديل المفضلة',
      home_product_previous_image: 'الصورة السابقة للمنتج',
      home_product_next_image: 'الصورة التالية للمنتج',
      home_product_show_image: 'عرض الصورة {index} من {total}',
      home_category_happy_birthday: 'عيد ميلاد سعيد',
      home_category_i_love_you: 'أحبك',
      home_category_get_well_soon: 'أطيب التمنيات بالشفاء',
      home_category_new_born: 'مولود جديد',
      home_category_graduation: 'التخرج',
      home_category_anniversary: 'ذكرى سنوية',
      home_category_wedding: 'زفاف',
      home_category_housewarming: 'منزل جديد',
      home_category_thank_you: 'شكراً لك',
      home_category_cake: 'كعك',
      home_category_hand_bouquets: 'باقات يد',
      home_category_flowers_in_vases: 'زهور في مزهريات',
      home_category_plants: 'نباتات',
      home_category_chocolates: 'شوكولاتة',
      home_category_perfumes: 'عطور',
      home_category_jewellery: 'مجوهرات',
      home_category_arabian_sweets: 'حلويات عربية',
      home_category_watches: 'ساعات',
      home_category_skincare_cosmetics: 'العناية بالبشرة ومستحضرات التجميل',
      home_category_mens_gifting: 'هدايا رجالية',
      home_category_womens_gifting: 'هدايا نسائية',
      home_category_all_flowers: 'جميع الزهور',
      home_category_view_all: 'عرض الكل',
      home_product_pastel_grace_flower_vase: 'مزهرية أناقة الباستيل',
      home_product_lorin_jumilia_romance_box: 'صندوق لورين جوميليا الرومانسي',
      home_product_eternal_love_heart_box: 'صندوق قلب الحب الأبدي مع الأوركيد',
      home_product_enchanting_flower_garden_bowl: 'وعاء حديقة الزهور الساحر',
      home_product_classic_romance_rose_basket: 'سلة ورود كلاسيكية بطابع رومانسي',
      home_product_red_roses_glass_bowl_vase: 'مزهرية زجاجية بالورود الحمراء',
      home_product_lorin_double_chocolate_cake: 'كعكة لورين بالشوكولاتة المزدوجة',
      home_product_100_red_roses_bouquet: 'باقة من 100 وردة حمراء',
      checkout_title: 'إتمام الطلب | Lorin',
      cart_title: 'سلة المشتريات | Lorin',
      category_label: 'التصنيف',
      footer_explore: 'اكتشف Lorin',
      footer_about: 'تعرف علينا',
      footer_customer_service: 'خدمة العملاء',
      footer_intro: 'متجر Lorin للزهور والهدايا الفاخرة، مع توصيل أنيق في الأردن.',
      footer_quick_links: 'روابط سريعة',
      footer_privacy: 'سياسة الخصوصية',
      footer_terms: 'الشروط والأحكام',
      footer_home: 'الرئيسية',
      footer_bouquets: 'الباقات المنسقة',
      footer_gifts: 'هدايا الزهور الطبيعية',
      footer_categories: 'تصفح التصنيفات',
      footer_careers: 'الوظائف',
      footer_contact: 'تواصل معنا',
      footer_faq: 'الأسئلة الشائعة',
      footer_social: 'تابعنا على وسائل التواصل',
      header_cart_empty: 'سلة مشترياتك فارغة حالياً.',
      header_cart_continue: 'متابعة التسوق',
      card_preview_to: 'إلى',
      card_preview_from: 'من',
      card_preview_link_attached: 'تم إرفاق رابط',
      card_preview_no_design: 'لم يتم اختيار تصميم البطاقة',
      card_preview_message_placeholder: 'ستظهر رسالتك هنا',
      card_editor_open: 'تخصيص بطاقة الإهداء',
      country_name: 'الأردن',
      currency_code: 'د.أ',

      // Auth Flow
      auth_title_login_signup: 'تسجيل الدخول أو إنشاء حساب',
      auth_subtitle_login_signup: 'اعثر على الهدية المثالية لمناسبتك الخاصة',
      auth_email_label: 'البريد الإلكتروني',
      auth_email_placeholder: 'أدخل بريدك الإلكتروني',
      auth_continue: 'متابعة',
      auth_or: 'أو',
      auth_google: 'المتابعة باستخدام Google',
      auth_apple: 'المتابعة باستخدام Apple',
      auth_terms_prefix: 'بالمتابعة، أنت توافق على ',
      auth_privacy_policy: 'سياسة الخصوصية',
      auth_terms_and: ' و ',
      auth_terms_conditions: 'الشروط والأحكام',
      auth_recaptcha_notice: 'هذه الصفحة محمية بموجب reCAPTCHA وتخضع لسياسة خصوصية Google وشروط الخدمة.',
      auth_forgot_password: 'نسيت كلمة المرور؟',
      auth_reset_sent_msg: 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح. يرجى مراجعة صندوق الوارد.',
      auth_email_exists_notice: 'هذا البريد مسجل مسبقاً، يرجى إدخال كلمة المرور للمتابعة',
      search_country: 'ابحث عن الدولة أو الرمز...',
      legal_privacy_title: 'سياسة الخصوصية',
      legal_terms_title: 'الشروط والأحكام',
      reset_pwd_title: 'إعادة تعيين كلمة المرور',
      reset_pwd_subtitle: 'أدخل كلمة المرور الجديدة لحسابك في Lorin',
      reset_pwd_new_label: 'كلمة المرور الجديدة',
      reset_pwd_confirm_label: 'تأكيد كلمة المرور',
      reset_pwd_match_err: 'كلمتا المرور غير متطابقتين',
      reset_pwd_success_title: 'تم تحديث كلمة المرور بنجاح!',
      reset_pwd_success_desc: 'يمكنك الآن متابعة التسوق أو إتمام طلبك بأمان.',
      btn_continue_to_checkout: 'المتابعة إلى إتمام الطلب',
      btn_back_to_home: 'العودة إلى المتجر',

      // Sign Up Step 2
      auth_signup_title: 'إنشاء حساب جديد',
      auth_signup_subtitle: 'أدخل اسمك وأنشئ كلمة مرور آمنة',
      auth_fullname_label: 'الاسم الكامل',
      auth_fullname_placeholder: 'يرجى إدخال اسمك الكامل',
      auth_password_label: 'كلمة المرور',
      auth_password_placeholder: 'أدخل كلمة المرور',
      auth_pwd_rule_title: 'يجب أن تحتوي كلمة المرور على:',
      auth_pwd_rule_lower: 'حرف صغير (a-z)',
      auth_pwd_rule_upper: 'حرف كبير (A-Z)',
      auth_pwd_rule_min: '8 أحرف على الأقل',
      auth_back: 'رجوع',

      // Phone Step 3
      auth_phone_title: 'أخيراً، رقم هاتفك',
      auth_phone_subtitle: 'سنرسل رمزاً لمرة واحدة لتأكيد رقم هاتفك',
      auth_phone_label: 'رقم الهاتف',
      auth_phone_placeholder: '7XXXXXXXX',

      // OTP Step 4
      auth_otp_title: 'تأكيد رقم الهاتف',
      auth_otp_subtitle: 'أرسلنا رمز التحقق عبر رسالة SMS إلى:',
      auth_change: 'تغيير',
      auth_verify: 'تأكيد',
      auth_resend_timer: 'طلب رمز جديد خلال',
      auth_resend_action: 'إعادة إرسال الرمز الآن',

      // Verification Success Step 5
      auth_success_title: 'تم التحقق بنجاح',
      auth_success_subtitle: 'تم تأكيد رقم هاتفك بنجاح وربطه بحسابك.',
      auth_done: 'تم',
      auth_login_tab: 'تسجيل دخول',
      auth_enter_pwd_prompt: 'أدخل كلمة المرور لحسابك المسجل',

      // Account Dropdown
      account_greeting_prefix: 'مرحباً،',
      account_guest: 'ضيفنا الكريم',
      menu_profile: 'عرض / تعديل الملف الشخصي',
      menu_orders: 'طلباتي',
      menu_subscriptions: 'اشتراكاتي',
      menu_notifications: 'الإشعارات',
      menu_addresses: 'عناويني',
      menu_favourite: 'المفضلة',
      menu_signout: 'تسجيل الخروج',

      // Checkout Stepper
      step_delivery: 'تفاصيل التوصيل',
      step_payment: 'الدفع وتأكيد الطلب',
      step_confirmed: 'تم تأكيد طلبك',
      confirmation_heading: 'تم تأكيد طلبك',
      confirmation_intro: 'شكراً لاختيارك Lorin. تم استلام طلبك بنجاح.',
      confirmation_order_number: 'رقم الطلب',
      confirmation_copy: 'نسخ الرقم',
      confirmation_copied: 'تم نسخ رقم الطلب.',
      confirmation_copy_failed: 'تعذر نسخ الرقم. يرجى نسخه يدوياً.',
      confirmation_email_sent: 'تم إرسال رسالة تأكيد الطلب بكامل التفاصيل إلى بريدك الإلكتروني.',
      confirmation_email_pending: 'تم تأكيد طلبك، لكن تعذر التحقق من إرسال البريد الإلكتروني. يرجى التحقق من بريدك أو التواصل معنا.',
      confirmation_track: 'تتبع طلبك',

      // Step 1: Delivery Details
      collect_address_title: 'تنسيق العنوان مع المستلم',
      collect_address_desc: 'سنتواصل مع المستلم بكل لطف لتنسيق عنوان التوصيل، وقد يتغير الموعد إذا تعذر الوصول إليه.',
      recipient_details_title: 'معلومات المستلم',
      recipient_name_label: 'اسم المستلم الكامل',
      recipient_name_placeholder: 'أدخل اسم المستلم',
      recipient_phone_label: 'رقم هاتف المستلم',
      recipient_phone_placeholder: '7XXXXXXXX',
      context_gift_self_notice: 'بما أن هذا الطلب لك شخصياً، سنحتاج عنوان التوصيل الكامل أدناه لتأكيد الموعد.',
      
      recipient_address_title: 'عنوان التوصيل',
      recipient_address_desc: 'حدد موقع التوصيل على الخريطة لمساعدتنا على الوصول بالموعد الدقيق',
      btn_add_map_location: 'تحديد الموقع على الخريطة',
      map_pin_instruction: 'انقر على الخريطة أو اسحب المؤشر لتحديد موقع التوصيل بدقة',
      map_search_label: 'ابحث عن موقع التوصيل',
      map_search_results: 'نتائج البحث عن الموقع',
      map_search_placeholder: 'ابحث عن عنوان أو مكان...',
      map_search_button: 'بحث',
      map_open_link: 'فتح الموقع المحدد في خرائط Google',
      map_searching: 'جارٍ البحث عن الموقع...',
      map_search_empty: 'لم يتم العثور على نتائج.',
      map_search_error: 'تعذر البحث عن الموقع. حاول مرة أخرى.',
      map_location_selected: 'تم تحديد الموقع',
      order_email_failed: 'تم إرسال الطلب، لكن تعذر إرسال إشعار البريد الإلكتروني إلى المتجر.',
      btn_use_current_location: 'موقعي الحالي',
      area_label: 'المنطقة',
      area_placeholder: 'اختر المنطقة / الحي',
      full_address_label: 'العنوان التفصيلي (الشارع، رقم البناية، المعلم)',
      full_address_placeholder: 'اكتب اسم الشارع، رقم البناية، والشقة أو أي تفاصيل مميزة...',

      delivery_time_title: 'تاريخ ووقت التوصيل',
      express_delivery: 'توصيل سريع',
      express_delivery_sub: 'توصيل سريع خلال 120 دقيقة',
      sameday_delivery: 'توصيل بنفس اليوم',
      choose_datetime: 'تحديد موعد مخصص',
      express_banner_text: 'أدخل عنوان المستلم وسنضمن وصول هديتك الفاخرة خلال 120 دقيقة!',
      express_banner_link: 'تعرف أكثر على التوصيل السريع',
      express_delivery_toast: 'نوصل باقات Lorin المنسقة طازجة خلال ساعتين في عمّان.',

      secret_identity_title: 'إخفاء هويتي عن المستلم (مفاجأة)',
      secret_identity_desc: 'عند تفعيل هذا الخيار، لن نشارك أي معلومات شخصية عنك مع المستلم وسيبقى اسمك سراً.',

      // Step 2: Payment & Review
      payment_options_title: 'خيارات الدفع المتاحة',
      pay_apple: 'Apple Pay',
      pay_google: 'Google Pay',
      pay_card: 'بطاقة ائتمان / بطاقة بنكية (Visa / MasterCard)',
      pay_cliq: 'تحويل فوري عبر CliQ (الأردن)',
      pay_cod: 'الدفع عند الاستلام (نقداً)',
      promo_available_label: 'عروض وخصومات متاحة',
      promo_placeholder: 'أدخل كود الخصم',
      promo_apply: 'تطبيق',
      promo_remove: 'إلغاء',
      deliver_to_title: 'بيانات التوصيل المختارة',
      btn_edit: 'تعديل',
      delivery_team_note_title: 'إضافة ملاحظة لفريق التوصيل',
      delivery_team_note_placeholder: 'اكتب أي ملاحظة خاصة بفريق التوصيل (مثال: عدم رن الجرس، ترك الطلب عند الباب، الاتصال قبل الوصول)...',

      // Order Summary
      order_summary_title: 'ملخص الطلب',
      subtotal: 'المجموع الفرعي',
      delivery_charges: 'رسوم التوصيل',
      delivery_free: 'مجاناً',
      delivery_disclaimer: 'يرجى العلم بأن بعض المناطق البعيدة أو التوصيل السريع الفوري قد يترتب عليها رسوم توصيل إضافية.',
      discount: 'الخصم',
      total: 'المجموع الكلي',
      qty_label: 'الكمية',
      cart_empty: 'سلة المشتريات فارغة!',
      photo_stick_title: 'صورة إضافية مرفقة',
      card_extra_title: 'بطاقة إهداء',

      // Action Buttons
      btn_proceed_to_payment: 'المتابعة إلى الدفع',
      btn_place_order: 'تأكيد وإرسال الطلب',
      btn_buy_with_apple: 'الشراء عبر Apple Pay',
      btn_proceed_to_checkout: 'إتمام الطلب وتعبئة البيانات',
      loading_wait: 'جاري المعالجة...',

      // Messages & Validations
      msg_fill_required: 'يرجى تعبئة الحقول المطلوبة للمتابعة.',
      msg_invalid_phone: 'يرجى إدخال رقم هاتف أردني صحيح (يبدأ بـ 7 ويتكون من 8 خانات).',
      msg_select_area: 'يرجى اختيار المنطقة.',
      msg_order_success: 'تم تأكيد طلبك بنجاح! شكرًا لاختيارك Lorin.',
      msg_auth_required_checkout: 'يرجى تسجيل الدخول أو إنشاء حساب لمتابعة طلبك وحفظ بياناتك بأمان.',
      msg_signed_out: 'تم تسجيل الخروج بنجاح.',
      currency_name_JOD: 'دينار أردني',
      currency_name_USD: 'دولار أمريكي',
      currency_switch_aria: 'العملة',
      currency_unit_JOD: 'د.أ',
      currency_unit_USD: 'دولار',
      checkout_currency_note: 'تُعرض المبالغ بالدولار الأمريكي للاطلاع فقط (1 دينار = 1.41 دولار). تتم معالجة الطلب وتأكيده بالدينار الأردني.',
      category_price_under_fmt: 'أقل من {price}',
      category_price_between_fmt: 'من {from} إلى {to}',
      category_price_over_fmt: 'أكثر من {price}',
      account_orders_empty: 'لم تقم بأي طلبات بعد.',
      account_order_label: 'طلب',
      account_order_address_fallback: 'عنوان التوصيل',
      account_order_completed: 'مكتمل',
      checkout_promo_percent_applied: 'تم تطبيق خصم 10% بنجاح.',
      checkout_promo_fixed_applied: 'تم تطبيق خصم {amount} بنجاح.',
      checkout_promo_invalid: 'عذراً، كود الخصم غير صالح.',

      // Order tracking
      tracker_title: 'تتبع طلبك',
      tracker_back: 'العودة إلى المتجر',
      tracker_access_heading: 'تتبع طلبك',
      tracker_access_message: 'يمكنك تتبع طلبك مباشرةً من زر «تتبع طلبك» في صفحة تأكيد الطلب أو رابط رسالة التأكيد الإلكترونية.',
      tracker_return_to_store: 'العودة إلى المتجر',
      tracker_order_number: 'رقم الطلب',
      tracker_refresh: 'تحديث الحالة',
      tracker_refreshing: 'جارٍ التحديث...',
      tracker_progress: 'مراحل طلبك',
      tracker_item_summary: 'ملخص الطلب',
      tracker_delivery: 'التوصيل',
      tracker_area: 'المنطقة',
      tracker_address: 'العنوان',
      tracker_date_time: 'موعد التوصيل',
      tracker_total: 'الإجمالي',
      tracker_quantity: 'الكمية',
      tracker_gift_card: 'بطاقة الإهداء',
      tracker_photo_title: 'باقتك جاهزة',
      tracker_support: 'الدعم عبر واتساب',
      tracker_load_error: 'تعذر تحميل حالة الطلب الآن. يرجى المحاولة مرة أخرى.',
      tracker_config_error: 'خدمة التتبع غير متاحة حالياً. يرجى التواصل مع المتجر.',
      tracker_fallback_notice: 'نعرض نسخة محفوظة من الطلب إلى أن تتوفر بيانات التتبع المباشرة.',
      tracker_loading: 'جارٍ تحميل تفاصيل طلبك...',
      tracker_step_confirmed: 'تم تأكيد الطلب',
      tracker_step_preparing: 'يجري تجهيز باقتك',
      tracker_step_out_for_delivery: 'خرجت الباقة للتوصيل',
      tracker_step_delivered: 'تم التوصيل',
      tracker_step_confirmed_desc: 'استلمنا طلبك',
      tracker_step_preparing_desc: 'يجري تنسيق باقتك بعناية',
      tracker_step_out_for_delivery_desc: 'باقتك في طريقها إليك',
      tracker_step_delivered_desc: 'وصلت هديتك',
      tracker_placeholder_item: 'منتج',
      tracker_date_unknown: 'سيتم تأكيده قريباً',
      tracker_no_items: 'تفاصيل المنتجات غير متاحة.',
      tracker_no_address: 'سيتم تنسيق العنوان مع المستلم',
      tracker_photo_preview_alt: 'معاينة صورة الباقة',
      tracker_close_preview: 'إغلاق المعاينة',
      tracker_page_actions: 'إجراءات الصفحة',

      product_tab_description: 'الوصف',
      product_customize_title: 'تخصيص طلبك',
      product_delivery_notice: 'لست بحاجة إلى معرفة العنوان؛ سيتولى فريقنا التنسيق مع المستلم.',
      product_add_to_cart: 'أضف إلى السلة',
      product_favorite_toggle: 'تبديل المفضلة',
      product_zoom_image: 'تكبير صورة المنتج',
      product_close_zoom: 'إغلاق تكبير الصورة',
      product_image_dialog: 'عرض صورة المنتج',
      product_payment_methods: 'طرق الدفع المتاحة',
      product_missing_id: 'لم يُحدَّد المنتج المطلوب.',
      product_not_found: 'هذا المنتج غير متاح حالياً.',
      product_load_error: 'تعذر تحميل تفاصيل المنتج. يرجى المحاولة لاحقاً.',
      product_no_description: 'لا يتوفر وصف لهذا المنتج حالياً.',
      product_bundle_add: 'أضف المنتجين إلى السلة مقابل',
      product_upsell_empty: 'لا توجد منتجات مقترحة حالياً.',
      product_upsell_error: 'عذراً، حدث خطأ.',
      product_upsell_add: 'أضف',
      product_modal_title: 'قد يعجبك أيضاً',
      product_modal_added: 'تمت إضافة المنتجات إلى سلتك',
      product_modal_subtotal: 'المجموع الفرعي للسلة',
      product_modal_make_perfect: 'أكمل هديتك',
      product_modal_continue: 'متابعة التسوق',
      product_modal_view_cart: 'عرض السلة',
      product_fbt_heading: 'يختار عملاؤنا هذه المنتجات معاً',
      product_search_empty: 'لم نعثر على منتجات تطابق بحثك.',
      product_custom_included: 'مشمول',
      category_all: 'الكل',
      category_count_suffix: 'منتجات',
      category_empty_results: 'لا توجد منتجات مطابقة لهذا التصنيف.',
      category_price_title: 'السعر',
      category_price_under_25: 'أقل من 25 د.أ',
      category_price_25_50: 'من 25 إلى 50 د.أ',
      category_price_over_50: 'أكثر من 50 د.أ',
      cart_count_one: 'منتج واحد',
      cart_count_many: 'منتجات',
      cart_empty_heading: 'سلة مشترياتك فارغة',
      cart_empty_description: 'تصفح الزهور والهدايا واختر ما يعبّر عن مشاعرك.',
      cart_continue_shopping: 'متابعة التسوق',
      cart_addons_note: 'تُحفظ الإضافات الآن، وسيتم تطبيقها عند إضافة منتج إلى سلتك.',
      cart_promo_available: 'عروض متاحة',
      cart_promo_apply: 'تطبيق',
      cart_promo_placeholder: 'أدخل رمز الخصم',
      cart_promo_aria: 'رمز الخصم',
      cart_promo_enter_error: 'يرجى إدخال رمز الخصم.',
      cart_promo_applied: 'تم تطبيق رمز الخصم {code}.',
      cart_promo_saved: 'تم حفظ الرمز {code} وسيتم التحقق منه عند إتمام الطلب.',
      cart_promo_active: 'رمز الخصم فعال: {code}',
      cart_promo_have_code: 'هل لديك رمز خصم؟',
      cart_promo_remove: 'إزالة',
      cart_promo_applied_short: 'تم التطبيق',
      cart_storage_error: 'تعذر حفظ التغييرات. قد تكون مساحة تخزين المتصفح ممتلئة أو محظورة.',
      cart_summary_title: 'ملخص الطلب',
      cart_delivery_label: 'توصيل لورين',
      cart_remove_item: 'إزالة',
      cart_remove_item_aria: 'إزالة المنتج',
      cart_decrease_quantity: 'تقليل الكمية',
      cart_increase_quantity: 'زيادة الكمية',
      cart_each: 'للقطعة',
      cart_photo_title: 'إضافة صورة تذكارية',
      cart_photo_subtitle: 'اجعل هذه الهدية ذكرى لا تُنسى',
      cart_photo_description: 'ارفع صورة لطبعها وإضافتها إلى هديتك.',
      cart_photo_label: 'صورة',
      cart_photo_select_prompt: 'اضغط لاختيار صورة',
      cart_photo_cancel: 'إلغاء',
      cart_photo_add: 'إضافة صورة',
      cart_photo_added: 'تمت إضافة الصورة',
      cart_photo_change: 'تغيير الصورة',
      cart_photo_remove: 'إزالة الصورة',
      cart_photo_remove_aria: 'إزالة الصورة',
      cart_photo_modal_title: 'إضافة صورة إلى الهدية',
      cart_photo_prompt: 'اختر صورة لإضافتها إلى تنسيقك',
      cart_photo_hint: 'الصيغ المدعومة JPG وPNG وWEBP وGIF، بحد أقصى 8 ميغابايت.',
      cart_photo_upload_save: 'رفع الصورة وحفظها',
      cart_photo_uploading: 'جارٍ رفع الصورة…',
      cart_photo_try_again: 'حاول مجدداً',
      cart_photo_type_error: 'اختر صورة بصيغة JPG أو PNG أو WEBP أو GIF.',
      cart_photo_size_error: 'حجم الصورة أكبر من 8 ميغابايت. اختر صورة أصغر.',
      cart_photo_service_error: 'خدمة رفع الصور غير متاحة حالياً. يرجى تحديث الصفحة والمحاولة مجدداً.',
      cart_photo_server_error: 'لم يسمح الخادم برفع الصورة. يرجى التواصل مع لورين.',
      cart_photo_network_error: 'حدثت مشكلة في الاتصال أثناء رفع الصورة. تحقق من اتصالك وحاول مجدداً.',
      cart_photo_upload_error: 'تعذر رفع الصورة. يرجى المحاولة مجدداً.',
      cart_photo_added_toast: 'تمت إضافة الصورة',
      cart_photo_removed_toast: 'تمت إزالة الصورة',
      cart_card_title: 'اختر تصميم بطاقة الإهداء',
      cart_card_modal_title: 'بطاقة إهداء ورسالة',
      cart_card_select: 'اختر بطاقتك',
      cart_card_add_message: 'أضف رسالة',
      cart_card_to: 'إلى:',
      cart_card_recipient_placeholder: 'اسم المستلم (اختياري)',
      cart_card_message_placeholder: 'اكتب رسالتك هنا',
      cart_card_counter: 'حرفاً | أسطر متبقية',
      cart_card_counter_format: '{chars} حرفاً | {lines} أسطر متبقية',
      cart_card_not_sure: 'لا تعرف ماذا تكتب؟',
      cart_card_try_suggestion: 'جرّب رسالة مقترحة',
      cart_card_from: 'من:',
      cart_card_optional: '(اختياري)',
      cart_card_preview_title: 'معاينة البطاقة والرسالة',
      cart_card_hide_preview: 'إخفاء المعاينة',
      cart_card_preview_button: 'معاينة',
      cart_card_save_continue: 'حفظ ومتابعة',
      cart_card_suggested_title: 'رسائل مقترحة',
      cart_card_back: 'رجوع',
      cart_card_select_message: 'اختر رسالة لإضافتها إلى البطاقة',
      cart_card_message_language: 'لغة الرسالة',
      cart_card_signature: 'التوقيع',
      cart_card_handwritten: 'بخط اليد',
      cart_card_text_input: 'كتابة نصية',
      cart_card_draw_signature: 'ارسم توقيعك داخل الإطار',
      cart_card_type_signature: 'اكتب توقيعك',
      cart_card_signature_placeholder: 'أدخل نص التوقيع...',
      cart_card_clear: 'مسح',
      cart_card_confirm: 'تأكيد',
      cart_card_add_video_photo: 'إضافة فيديو أو صورة',
      cart_card_how_it_works: 'كيف تعمل هذه الميزة؟',
      cart_card_paste_link: 'أضف رابطاً لفيديو أو صورة من الإنترنت',
      cart_card_qr_added: 'سيُضاف رمز QR إلى رسالة البطاقة',
      cart_card_no_extra_cost: 'دون أي تكلفة إضافية',
      cart_card_link: 'الرابط',
      cart_card_design_word: 'بطاقة',
      cart_card_link_placeholder: 'الصق الرابط هنا',
      cart_card_add_link: 'إضافة الرابط',
      cart_card_invalid_link: 'يرجى إدخال رابط صالح يبدأ بـ https://',
      cart_card_http_only: 'الروابط المسموح بها تبدأ بـ http أو https.',
      cart_card_link_attached_toast: 'تم إرفاق الرابط لرمز QR.',
      cart_card_details_cleared: 'تم مسح تفاصيل البطاقة.',
      cart_card_saved: 'تم حفظ البطاقة.',
      cart_card_personalize: 'تخصيص البطاقة',
      cart_card_link_attached: 'الرابط مرفق',
      cart_card_view: 'عرض',
      cart_card_edit: 'تعديل',
      cart_card_remove: 'إزالة',
      cart_card_link_removed: 'تمت إزالة رابط البطاقة',
      cart_card_no_designs: 'لم تتم إضافة تصاميم للبطاقات بعد.',
      cart_card_add_signature: 'إضافة توقيع',
      cart_card_edit_signature: 'تعديل التوقيع',
      cart_card_attach_link: 'إرفاق رابط',
      cart_card_edit_link: 'تعديل الرابط',
      cart_card_suggestions_empty: 'لا توجد رسائل في هذه الفئة.',
      cart_card_preview_message: 'ستظهر رسالتك هنا',
      cart_card_preview_design: 'معاينة تصميم البطاقة',
      cart_card_language_en: 'الإنجليزية',
      cart_card_language_ar: 'العربية',
      cart_summary_subtotal: 'المجموع الفرعي',
      cart_summary_discount: 'الخصم',
      cart_summary_delivery: 'التوصيل',
      cart_summary_total: 'الإجمالي',
      cart_summary_checkout: 'إتمام الطلب',
      cart_finishing_title: 'أضف لمسة أخيرة',
      cart_finishing_previous: 'السابق',
      cart_finishing_next: 'التالي',
      cart_finishing_quantity_decrease: 'تقليل الكمية',
      cart_finishing_quantity_increase: 'زيادة الكمية',
      finishing_recommended: 'مقترحاتنا',
      finishing_chocolates: 'الشوكولاتة',
      finishing_drinks: 'المشروبات',
      finishing_balloons: 'بالونات المناسبات',
      finishing_cakes: 'الكعكات',
      finishing_best_picks: 'اختياراتنا المميزة',
      finishing_added: 'تمت الإضافة',
      finishing_added_toast: 'تمت إضافة {name}.',
      checkout_map_close: 'إغلاق',
      checkout_map_confirm: 'تأكيد هذا الموقع',
      checkout_map_confirmed: 'تم تأكيد موقع التوصيل.',
      checkout_map_address: 'عنوان التوصيل',
      checkout_map_add_location: 'إضافة موقع على الخريطة',
      checkout_map_change_location: 'تغيير الموقع على الخريطة',
      checkout_map_search_hint: 'ابحث عن عنوان أو مكان',
      checkout_map_search_button: 'بحث',
      checkout_map_drag_hint: 'حرّك الخريطة لتحديد موقع التوصيل بدقة.',
      checkout_phone_invalid: 'يرجى إدخال رقم هاتف أردني صحيح (يبدأ بـ 7 ويتكون من 8 أرقام).',
      checkout_area_required: 'يرجى اختيار منطقة التوصيل.',
      checkout_order_copy_success: 'تم نسخ رقم الطلب.',
      checkout_order_copy_error: 'تعذر نسخ رقم الطلب.',
      checkout_order_placed: 'تم تأكيد طلبك بنجاح. شكراً لاختيارك لورين.',
      checkout_order_email_failed: 'تم تسجيل الطلب، لكن تعذر إرسال إشعار المتجر عبر البريد الإلكتروني.',
      checkout_photo_attached: 'صورة إضافية مرفقة',
      checkout_gift_card: 'بطاقة إهداء',
      suggested_general: 'عام',
      suggested_graduation: 'التخرج',
      suggested_get_well: 'أطيب التمنيات بالشفاء',
      suggested_new_baby: 'مولود جديد',
      suggested_birthday: 'عيد الميلاد',

      // Admin order management
      admin_title: 'إدارة الطلبات | Lorin',
      admin_lock: 'قفل / تسجيل الخروج',
      admin_orders: 'الطلبات',
      admin_subtitle: 'راجع الطلبات الجديدة وحدّث مراحلها وأضف صورة الباقة بعد تجهيزها.',
      admin_search_placeholder: 'ابحث برقم الطلب أو باسم العميل أو المستلم',
      admin_refresh: 'تحديث الطلبات',
      admin_login_title: 'إدارة الطلبات',
      admin_login_copy: 'سجّل الدخول باستخدام حساب المشرف المعتمد.',
      admin_email: 'البريد الإلكتروني للمشرف',
      admin_password: 'كلمة المرور',
      admin_sign_in: 'تسجيل الدخول',
      admin_auth_note: 'تتم حماية البيانات عبر مصادقة Supabase وسياسات صلاحيات المشرف.',
      admin_status_confirmed: 'تم تأكيد الطلب',
      admin_status_preparing: 'يجري تجهيز الباقة',
      admin_status_out_for_delivery: 'خرجت للتوصيل',
      admin_status_delivered: 'تم التوصيل',
      admin_customer_recipient: 'العميل / المستلم',
      admin_delivery_address: 'منطقة التوصيل والعنوان',
      admin_delivery_schedule: 'موعد التوصيل',
      admin_total: 'الإجمالي',
      admin_order_status: 'حالة الطلب',
      admin_prepared_photo: 'صورة الباقة بعد تجهيزها',
      admin_photo_hint: 'JPG أو PNG أو WebP؛ بحد أقصى 10 ميغابايت',
      admin_upload_photo: 'رفع الصورة',
      admin_save_status: 'حفظ الحالة',
      admin_open_photo: 'فتح الصورة المحفوظة',
      admin_empty_search: 'لا توجد طلبات تطابق بحثك.',
      admin_empty_orders: 'لا توجد طلبات بعد.',
      admin_loading: 'جارٍ تحميل الطلبات…',
      admin_loaded: 'تم تحميل الطلبات.',
      admin_uploaded: 'تم رفع صورة الطلب.',
      admin_load_failed: 'تعذر تحميل الطلبات',
      admin_restore_failed: 'تعذر استعادة جلسة المشرف',
      admin_signin_failed: 'تعذر تسجيل الدخول',
      admin_saving_status: 'جارٍ حفظ الحالة…',
      admin_status_saved: 'تم حفظ حالة الطلب.',
      admin_save_failed: 'تعذر حفظ حالة الطلب',
      admin_choose_image: 'يرجى اختيار صورة قبل الرفع.',
      admin_image_type_error: 'اختر صورة JPG أو PNG أو WebP بحجم لا يتجاوز 10 ميغابايت.',
      admin_uploading: 'جارٍ رفع الصورة…',
      admin_photo_saved: 'تم حفظ صورة الطلب',
      admin_upload_failed: 'تعذر رفع الصورة',
      admin_orders_one: 'طلب تم تحميله.',
      admin_orders_many: 'طلبات تم تحميلها.'
    },

    en: {
      lang_code: 'en',
      dir: 'ltr',
      lang_name: 'English',
      switch_lang_label: 'العربية',
      switch_lang_aria: 'Switch to Arabic',

      // Header
      nav_menu: 'Menu',
      nav_search: 'Search',
      nav_home: 'Home',
      nav_account: 'Account',
      nav_cart: 'Cart',
      nav_track_order: 'Track order',
      nav_close_menu: 'Close menu',
      nav_banner_happy_birthday: 'Happy Birthday',
      nav_banner_i_love_you: 'I Love You',
      nav_banner_plants: 'Plants',
      nav_banner_perfumes: 'Perfumes',
      nav_banner_watches: 'Watches',
      nav_menu_categories: 'Main categories',
      nav_menu_subcategories: 'Subcategories',
      nav_menu_highlights: 'Curated highlights',
      nav_menu_helpful: 'Helpful links',
      nav_menu_featured: 'Featured',
      nav_menu_featured_product: 'Featured product',
      nav_menu_occasions: 'Occasions',
      nav_menu_no_categories: 'No categories are available right now.',
      nav_menu_no_highlights: 'No curated collections are available right now.',
      nav_menu_load_error: 'Store navigation is temporarily unavailable.',
      search_products_placeholder: 'Search flowers and gifts...',
      store_title: 'Lorin | Flowers and gifts, thoughtfully delivered',
      home_primary_categories_title: 'Gifts for Every Moment',
      home_subcategories_title: 'Order by Category',
      home_no_primary_categories: 'No main categories are available right now.',
      home_no_subcategories: 'No additional categories are available right now.',
      home_no_product_sections: 'No product sections are available right now.',
      home_search_no_results: 'No products match your search.',
      home_choose_gifts: 'Choose Gifts Now',
      home_promo_indicators_aria: 'Choose a promotional slide',
      home_promo_slide_aria: 'Show slide',
      home_promo_video_aria: 'Lorin promotional video',
      home_promo_image_aria: 'Lorin promotional image',
      home_promo_birthday_heading: 'Discover the Perfect Birthday Gift!',
      home_promo_gift_now: 'Gift Now',
      home_section_best_sellers: 'Best Sellers',
      home_section_something_precious: 'Something Precious',
      home_section_order_by_occasion: 'Order By Occasion',
      home_product_favorite_toggle: 'Toggle favorite',
      home_product_previous_image: 'Previous product image',
      home_product_next_image: 'Next product image',
      home_product_show_image: 'Show image {index} of {total}',
      home_category_happy_birthday: 'Happy Birthday',
      home_category_i_love_you: 'I Love You',
      home_category_get_well_soon: 'Get Well Soon',
      home_category_new_born: 'New Born',
      home_category_graduation: 'Graduation',
      home_category_anniversary: 'Anniversary',
      home_category_wedding: 'Wedding',
      home_category_housewarming: 'Housewarming',
      home_category_thank_you: 'Thank You',
      home_category_cake: 'cake',
      home_category_hand_bouquets: 'Hand Bouquets',
      home_category_flowers_in_vases: 'Flowers in Vases',
      home_category_plants: 'Plants',
      home_category_chocolates: 'Chocolates',
      home_category_perfumes: 'Perfumes',
      home_category_jewellery: 'Jewellery',
      home_category_arabian_sweets: 'Arabian Sweets',
      home_category_watches: 'Watches',
      home_category_skincare_cosmetics: 'Skincare & Cosmetics',
      home_category_mens_gifting: "Men's gifting",
      home_category_womens_gifting: "Women's Gifting",
      home_category_all_flowers: 'All Flowers',
      home_category_view_all: 'View All',
      home_product_pastel_grace_flower_vase: 'Pastel Grace Flower Vase',
      home_product_lorin_jumilia_romance_box: 'Lorin Jumilia Romance Box',
      home_product_eternal_love_heart_box: 'Eternal Love Heart Box with Orchids',
      home_product_enchanting_flower_garden_bowl: 'Enchanting Flower Garden Bowl',
      home_product_classic_romance_rose_basket: 'Classic Romance Rose Basket',
      home_product_red_roses_glass_bowl_vase: 'Red Roses Glass Bowl Vase',
      home_product_lorin_double_chocolate_cake: 'Lorin Double Chocolate Cake',
      home_product_100_red_roses_bouquet: '100 Red Roses Bouquet',
      checkout_title: 'Checkout | Lorin',
      cart_title: 'Your cart | Lorin',
      category_label: 'Category',
      footer_explore: 'Explore Lorin',
      footer_about: 'About Lorin',
      footer_customer_service: 'Customer service',
      footer_intro: 'Lorin brings you thoughtfully arranged flowers and refined gifts, delivered across Jordan.',
      footer_quick_links: 'Quick links',
      footer_privacy: 'Privacy policy',
      footer_terms: 'Terms & conditions',
      footer_home: 'Home',
      footer_bouquets: 'Curated bouquets',
      footer_gifts: 'Fresh-flower gifts',
      footer_categories: 'Browse categories',
      footer_careers: 'Careers',
      footer_contact: 'Contact us',
      footer_faq: 'Frequently asked questions',
      footer_social: 'Follow us',
      header_cart_empty: 'Your cart is currently empty.',
      header_cart_continue: 'Continue Shopping',
      card_preview_to: 'To',
      card_preview_from: 'From',
      card_preview_link_attached: 'Link attached',
      card_preview_no_design: 'No card design selected',
      card_preview_message_placeholder: 'Your message will appear here',
      card_editor_open: 'Personalize your gift card',
      country_name: 'Jordan',
      currency_code: 'JOD',

      // Auth Flow
      auth_title_login_signup: 'Login or Create Account',
      auth_subtitle_login_signup: 'Find the perfect gift for your special occasion',
      auth_email_label: 'Email address',
      auth_email_placeholder: 'Enter your email address',
      auth_continue: 'CONTINUE',
      auth_or: 'or',
      auth_google: 'CONTINUE WITH GOOGLE',
      auth_apple: 'CONTINUE WITH APPLE',
      auth_terms_prefix: 'By proceeding, you agree to our ',
      auth_privacy_policy: 'Privacy policy',
      auth_terms_and: ' and ',
      auth_terms_conditions: 'Terms & Conditions',
      auth_recaptcha_notice: 'This page is protected by reCAPTCHA and is subject to the Google Privacy policy and Terms of Service.',
      auth_forgot_password: 'Forgot Password?',
      auth_reset_sent_msg: 'A password reset link has been sent to your email. Please check your inbox.',
      auth_email_exists_notice: 'This email is already registered. Please enter your password to continue.',
      search_country: 'Search country or code...',
      legal_privacy_title: 'Privacy Policy',
      legal_terms_title: 'Terms & Conditions',
      reset_pwd_title: 'Reset Your Password',
      reset_pwd_subtitle: 'Enter a new password for your Lorin account',
      reset_pwd_new_label: 'New Password',
      reset_pwd_confirm_label: 'Confirm Password',
      reset_pwd_match_err: 'Passwords do not match',
      reset_pwd_success_title: 'Password Updated Successfully!',
      reset_pwd_success_desc: 'You can now proceed to checkout or continue shopping securely.',
      btn_continue_to_checkout: 'Continue to Checkout',
      btn_back_to_home: 'Back to Store',

      // Sign Up Step 2
      auth_signup_title: 'Sign up',
      auth_signup_subtitle: 'Enter your Name and Create a Password',
      auth_fullname_label: 'Full Name',
      auth_fullname_placeholder: 'Please add your full name',
      auth_password_label: 'Password',
      auth_password_placeholder: 'Enter your password',
      auth_pwd_rule_title: 'Your password must contain:',
      auth_pwd_rule_lower: 'Lower case letter (a-z)',
      auth_pwd_rule_upper: 'Upper case letter (A-Z)',
      auth_pwd_rule_min: 'Minimum of 8 characters',
      auth_back: 'Back',

      // Phone Step 3
      auth_phone_title: 'Lastly, Your Phone Number',
      auth_phone_subtitle: 'We will send a one time code to verify your phone number',
      auth_phone_label: 'Phone Number',
      auth_phone_placeholder: '7XXXXXXXX',

      // OTP Step 4
      auth_otp_title: 'Verify Your Phone Number',
      auth_otp_subtitle: 'We sent a verification code via SMS to:',
      auth_change: 'CHANGE',
      auth_verify: 'VERIFY',
      auth_resend_timer: 'Request a new code in',
      auth_resend_action: 'Resend code now',

      // Verification Success Step 5
      auth_success_title: 'Verification Successful',
      auth_success_subtitle: 'Your Phone Number is now verified.',
      auth_done: 'DONE',
      auth_login_tab: 'Sign In',
      auth_enter_pwd_prompt: 'Enter password for your registered account',

      // Account Dropdown
      account_greeting_prefix: 'Hi',
      account_guest: 'Guest',
      menu_profile: 'View/Edit My Profile',
      menu_orders: 'My Orders',
      menu_subscriptions: 'My Subscriptions',
      menu_notifications: 'Notifications',
      menu_addresses: 'My Addresses',
      menu_favourite: 'Favourite',
      menu_signout: 'Sign Out',

      // Checkout Stepper
      step_delivery: 'Delivery Details',
      step_payment: 'Payment & Order Confirmation',
      step_confirmed: 'Order Confirmed',
      confirmation_heading: 'Your order is confirmed',
      confirmation_intro: 'Thank you for choosing Lorin. We have received your order.',
      confirmation_order_number: 'Order number',
      confirmation_copy: 'Copy number',
      confirmation_copied: 'Order number copied.',
      confirmation_copy_failed: 'Could not copy the number. Please copy it manually.',
      confirmation_email_sent: 'An order confirmation email with full details has been sent to your email address.',
      confirmation_email_pending: 'Your order is confirmed, but we could not confirm the confirmation email delivery. Please check your inbox or contact us.',
      confirmation_track: 'Track Your Order',

      // Step 1: Delivery Details
      collect_address_title: 'Arrange delivery with the recipient',
      collect_address_desc: 'Our team will discreetly coordinate the address with the recipient. Delivery timing may shift if we cannot reach them.',
      recipient_details_title: 'Recipient Details',
      recipient_name_label: 'Recipient Name',
      recipient_name_placeholder: "Enter Recipient's Name",
      recipient_phone_label: 'Recipient Phone',
      recipient_phone_placeholder: '7XXXXXXXX',
      context_gift_self_notice: "Since this gift is for you, we'll need your complete delivery details. Please add your address below.",

      recipient_address_title: 'Recipient Address',
      recipient_address_desc: 'Add map location to help us deliver on time',
      btn_add_map_location: 'ADD MAP LOCATION',
      map_pin_instruction: 'Click on the map or drag the pin to set the exact delivery location',
      map_search_label: 'Search for a delivery location',
      map_search_results: 'Location search results',
      map_search_placeholder: 'Search for an address or place...',
      map_search_button: 'Search',
      map_open_link: 'Open selected location in Google Maps',
      map_searching: 'Searching for the location...',
      map_search_empty: 'No locations found.',
      map_search_error: 'Unable to search for this location. Please try again.',
      map_location_selected: 'Location selected',
      order_email_failed: 'The order was placed, but the store email notification could not be sent.',
      btn_use_current_location: 'Current Location',
      area_label: 'Area',
      area_placeholder: 'Select Area',
      full_address_label: 'Full Address',
      full_address_placeholder: 'Street name, building number, apartment, landmark...',

      delivery_time_title: 'Delivery Date & Time',
      express_delivery: 'Express Delivery',
      express_delivery_sub: 'Hand-delivered within 120 minutes',
      sameday_delivery: 'Same-Day Delivery',
      choose_datetime: 'Choose a Date & Time',
      express_banner_text: "Share the recipient's address and we'll deliver your gift within 120 minutes.",
      express_banner_link: 'Discover express delivery',
      express_delivery_toast: 'Lorin arrangements are freshly delivered within two hours in Amman.',

      secret_identity_title: 'Keep my identity a secret',
      secret_identity_desc: 'By checking this box, we will not share any of your personal details with the recipient',

      // Step 2: Payment & Review
      payment_options_title: 'Payment Options',
      pay_apple: 'Apple pay',
      pay_google: 'Google Pay',
      pay_card: 'Credit Card',
      pay_cliq: 'CliQ / Instant Transfer',
      pay_cod: 'Cash on Delivery',
      promo_available_label: 'Promotions Available',
      promo_placeholder: 'Add a promo code',
      promo_apply: 'Apply',
      promo_remove: 'Remove',
      deliver_to_title: 'Deliver To',
      btn_edit: 'EDIT',
      delivery_team_note_title: 'Add a note for the delivery team',
      delivery_team_note_placeholder: 'Add any specific notes for our couriers (e.g. please do not ring bell, leave at front desk)...',

      // Order Summary
      order_summary_title: 'Order Summary',
      subtotal: 'Subtotal',
      delivery_charges: 'Delivery charges',
      delivery_free: 'Free',
      delivery_disclaimer: 'Please note that specific regions and express delivery may incur extra delivery fees.',
      discount: 'Discount',
      total: 'Total',
      qty_label: 'Qty',
      cart_empty: 'Your cart is empty!',
      photo_stick_title: 'Photo Stick-In attached',
      card_extra_title: 'Greeting Card',

      // Action Buttons
      btn_proceed_to_payment: 'Continue to payment',
      btn_place_order: 'Confirm and place order',
      btn_buy_with_apple: 'Buy with Apple Pay',
      btn_proceed_to_checkout: 'Continue to checkout',
      loading_wait: 'Preparing your order…',

      // Messages & Validations
      msg_fill_required: 'Please fill in all required fields to continue.',
      msg_invalid_phone: 'Please enter a valid Jordanian phone number (starts with 7 and has 8 digits).',
      msg_select_area: 'Please select a delivery area.',
      msg_order_success: 'Your order has been confirmed successfully! Thank you for choosing Lorin.',
      msg_auth_required_checkout: 'Please sign in or create an account to proceed with your order securely.',
      msg_signed_out: 'Signed out successfully.',
      currency_name_JOD: 'Jordanian Dinar',
      currency_name_USD: 'US Dollar',
      currency_switch_aria: 'Currency',
      currency_unit_JOD: 'JOD',
      currency_unit_USD: 'USD',
      checkout_currency_note: 'Amounts are shown in US dollars for reference only (1 JOD = 1.41 USD). Your order is processed and confirmed in Jordanian Dinars.',
      category_price_under_fmt: 'Under {price}',
      category_price_between_fmt: '{from} to {to}',
      category_price_over_fmt: 'Over {price}',
      account_orders_empty: 'You have not placed any orders yet.',
      account_order_label: 'Order',
      account_order_address_fallback: 'Delivery address',
      account_order_completed: 'Completed',
      checkout_promo_percent_applied: '10% discount applied successfully.',
      checkout_promo_fixed_applied: '{amount} discount applied successfully.',
      checkout_promo_invalid: 'Sorry, this discount code is not valid.',

      // Order tracking
      tracker_title: 'Track your order',
      tracker_back: 'Back to store',
      tracker_access_heading: 'Track your order',
      tracker_access_message: 'Open your order’s tracking page using the “Track Your Order” button on the confirmation page or the link in your confirmation email.',
      tracker_return_to_store: 'Return to store',
      tracker_order_number: 'Order number',
      tracker_refresh: 'Refresh status',
      tracker_refreshing: 'Refreshing…',
      tracker_progress: 'Your order’s journey',
      tracker_item_summary: 'Order summary',
      tracker_delivery: 'Delivery',
      tracker_area: 'Area',
      tracker_address: 'Address',
      tracker_date_time: 'Delivery date & time',
      tracker_total: 'Total',
      tracker_quantity: 'Qty',
      tracker_gift_card: 'Your gift card',
      tracker_photo_title: 'Your arrangement is ready',
      tracker_support: 'WhatsApp support',
      tracker_load_error: 'We couldn’t load your order status. Please try again.',
      tracker_config_error: 'Order tracking is temporarily unavailable. Please contact the store.',
      tracker_fallback_notice: 'Showing your saved order summary while live tracking is unavailable.',
      tracker_loading: 'Loading your order details…',
      tracker_step_confirmed: 'Order confirmed',
      tracker_step_preparing: 'Being arranged with care',
      tracker_step_out_for_delivery: 'Out for delivery',
      tracker_step_delivered: 'Delivered',
      tracker_step_confirmed_desc: 'We’ve received your order',
      tracker_step_preparing_desc: 'Your arrangement is being prepared',
      tracker_step_out_for_delivery_desc: 'Your gift is on its way',
      tracker_step_delivered_desc: 'Your gift has arrived',
      tracker_placeholder_item: 'Product',
      tracker_date_unknown: 'To be confirmed',
      tracker_no_items: 'Product details are not available.',
      tracker_no_address: 'The delivery address will be arranged with the recipient',
      tracker_photo_preview_alt: 'Arrangement photo preview',
      tracker_close_preview: 'Close preview',
      tracker_page_actions: 'Page actions',

      product_tab_description: 'Description',
      product_customize_title: 'Customize Your Order',
      product_delivery_notice: 'You do not need to know the address; our team will coordinate directly with the recipient.',
      product_add_to_cart: 'Add to Cart',
      product_favorite_toggle: 'Toggle favorite',
      product_zoom_image: 'Zoom product image',
      product_close_zoom: 'Close image zoom',
      product_image_dialog: 'Product image',
      product_payment_methods: 'Available payment methods',
      product_missing_id: 'The requested product was not specified.',
      product_not_found: 'This product is currently unavailable.',
      product_load_error: 'Could not load product details. Please try again later.',
      product_no_description: 'A description is not available for this product yet.',
      product_bundle_add: 'Add both items to cart for',
      product_upsell_empty: 'There are no recommended products right now.',
      product_upsell_error: 'Sorry, something went wrong.',
      product_upsell_add: 'Add',
      product_modal_title: 'You may also like',
      product_modal_added: 'Items added to your cart',
      product_modal_subtotal: 'Cart Subtotal',
      product_modal_make_perfect: 'Make it perfect',
      product_modal_continue: 'Continue shopping',
      product_modal_view_cart: 'View cart',
      product_fbt_heading: 'Often bought together',
      product_search_empty: 'No products matched your search.',
      product_custom_included: 'Included',
      category_all: 'All',
      category_count_suffix: 'Products',
      category_empty_results: 'No products match this category.',
      category_price_title: 'Price',
      category_price_under_25: 'Under JOD 25',
      category_price_25_50: 'JOD 25 to 50',
      category_price_over_50: 'Over JOD 50',
      cart_count_one: 'item',
      cart_count_many: 'items',
      cart_empty_heading: 'Your cart is empty',
      cart_empty_description: 'Explore our flowers and gifts and find something meaningful.',
      cart_continue_shopping: 'Continue shopping',
      cart_addons_note: 'Gift add-ons are saved now and applied once you add a product to your cart.',
      cart_promo_available: 'Promotions available',
      cart_promo_apply: 'Apply',
      cart_promo_placeholder: 'Add a promo code',
      cart_promo_aria: 'Promo code',
      cart_promo_enter_error: 'Please enter a promo code.',
      cart_promo_applied: 'Promo code {code} applied.',
      cart_promo_saved: 'Code {code} saved. It will be verified at checkout.',
      cart_promo_active: 'Promo Active: {code}',
      cart_promo_have_code: 'Have a promo code?',
      cart_promo_remove: 'Remove',
      cart_promo_applied_short: 'Applied',
      cart_storage_error: 'Could not save your changes. Browser storage may be full or blocked.',
      cart_summary_title: 'Order Summary',
      cart_delivery_label: 'Lorin Delivery',
      cart_remove_item: 'Remove',
      cart_remove_item_aria: 'Remove item',
      cart_decrease_quantity: 'Decrease quantity',
      cart_increase_quantity: 'Increase quantity',
      cart_each: 'each',
      cart_photo_title: 'Add a Photo Keepsake',
      cart_photo_subtitle: 'Make this gift unforgettable',
      cart_photo_description: 'Upload a photo to be printed and placed with your gift.',
      cart_photo_label: 'Photo',
      cart_photo_select_prompt: 'Tap to choose a photo',
      cart_photo_cancel: 'Cancel',
      cart_photo_add: 'Add a Photo',
      cart_photo_added: 'Photo added',
      cart_photo_change: 'Change photo',
      cart_photo_remove: 'Remove photo',
      cart_photo_remove_aria: 'Remove photo',
      cart_photo_modal_title: 'Add a photo to your gift',
      cart_photo_prompt: 'Choose a photo to include with your arrangement',
      cart_photo_hint: 'JPG, PNG, WEBP or GIF; up to 8 MB.',
      cart_photo_upload_save: 'Upload & Save',
      cart_photo_uploading: 'Uploading…',
      cart_photo_try_again: 'Try again',
      cart_photo_type_error: 'Please choose a JPG, PNG, WEBP or GIF image.',
      cart_photo_size_error: 'This photo is larger than 8 MB. Please choose a smaller one.',
      cart_photo_service_error: 'Photo upload is unavailable right now. Please refresh and try again.',
      cart_photo_server_error: 'The server did not permit the upload. Please contact Lorin.',
      cart_photo_network_error: 'A network problem interrupted the upload. Check your connection and try again.',
      cart_photo_upload_error: 'Could not upload your photo. Please try again.',
      cart_photo_added_toast: 'Photo added',
      cart_photo_removed_toast: 'Photo removed',
      cart_card_title: 'Choose Your Card Design',
      cart_card_modal_title: 'Gift Card & Message',
      cart_card_select: 'Select Your Card',
      cart_card_add_message: 'Add a Message',
      cart_card_to: 'To:',
      cart_card_recipient_placeholder: 'Recipient’s Name (Optional)',
      cart_card_message_placeholder: 'Type your message here',
      cart_card_counter: 'Characters | lines remaining',
      cart_card_counter_format: '{chars} Characters | {lines} lines remaining',
      cart_card_not_sure: 'Not sure what to say?',
      cart_card_try_suggestion: 'Try a suggested message',
      cart_card_from: 'From:',
      cart_card_optional: '(Optional)',
      cart_card_preview_title: 'Card & Message Preview',
      cart_card_hide_preview: 'Hide Preview',
      cart_card_preview_button: 'Preview',
      cart_card_save_continue: 'Save & Continue',
      cart_card_suggested_title: 'Suggested Messages',
      cart_card_back: 'Back',
      cart_card_select_message: 'Select any message to add to your card',
      cart_card_message_language: 'Message language',
      cart_card_signature: 'Signature',
      cart_card_handwritten: 'Handwritten',
      cart_card_text_input: 'Text Input',
      cart_card_draw_signature: 'Draw your signature inside the frame',
      cart_card_type_signature: 'Type your signature',
      cart_card_signature_placeholder: 'Enter signature text...',
      cart_card_clear: 'Clear',
      cart_card_confirm: 'Confirm',
      cart_card_add_video_photo: 'Add a Video or Photo',
      cart_card_how_it_works: 'How does it work?',
      cart_card_paste_link: 'Paste a link to a video or photo from the internet',
      cart_card_qr_added: 'A QR code will be added to your card message',
      cart_card_no_extra_cost: 'No extra cost',
      cart_card_link: 'Link',
      cart_card_design_word: 'Card',
      cart_card_link_placeholder: 'Paste your link here',
      cart_card_add_link: 'Add Link',
      cart_card_invalid_link: 'Please enter a valid link (https://…).',
      cart_card_http_only: 'Only http/https links are allowed.',
      cart_card_link_attached_toast: 'Link attached for the QR code.',
      cart_card_details_cleared: 'Card details cleared.',
      cart_card_saved: 'Card saved.',
      cart_card_personalize: 'Personalize Card',
      cart_card_link_attached: 'Link attached',
      cart_card_view: 'View',
      cart_card_edit: 'Edit',
      cart_card_remove: 'Remove',
      cart_card_link_removed: 'Card link removed',
      cart_card_no_designs: 'No card designs have been added yet.',
      cart_card_add_signature: 'Add Signature',
      cart_card_edit_signature: 'Edit Signature',
      cart_card_attach_link: 'Attach a Link',
      cart_card_edit_link: 'Edit Link',
      cart_card_suggestions_empty: 'No messages in this category.',
      cart_card_preview_message: 'Your message will appear here',
      cart_card_preview_design: 'Card design preview',
      cart_card_language_en: 'English',
      cart_card_language_ar: 'Arabic',
      cart_summary_subtotal: 'Subtotal',
      cart_summary_discount: 'Discount',
      cart_summary_delivery: 'Delivery',
      cart_summary_total: 'Total',
      cart_summary_checkout: 'Proceed to checkout',
      cart_finishing_title: 'Add a Finishing Touch',
      cart_finishing_previous: 'Previous',
      cart_finishing_next: 'Next',
      cart_finishing_quantity_decrease: 'Decrease quantity',
      cart_finishing_quantity_increase: 'Increase quantity',
      finishing_recommended: 'Recommended',
      finishing_chocolates: 'Chocolates',
      finishing_drinks: 'Drinks',
      finishing_balloons: 'Occasion Balloons',
      finishing_cakes: 'Cakes',
      finishing_best_picks: 'Our Best Picks',
      finishing_added: 'Added',
      finishing_added_toast: 'Added {name}.',
      checkout_map_close: 'Close',
      checkout_map_confirm: 'Confirm this location',
      checkout_map_confirmed: 'Delivery location confirmed.',
      checkout_map_address: 'Delivery address',
      checkout_map_add_location: 'Add a map location',
      checkout_map_change_location: 'Change map location',
      checkout_map_search_hint: 'Search for an address or place',
      checkout_map_search_button: 'Search',
      checkout_map_drag_hint: 'Move the map to pinpoint the delivery location.',
      checkout_phone_invalid: 'Please enter a valid Jordanian phone number (starts with 7 and has 8 digits).',
      checkout_area_required: 'Please select a delivery area.',
      checkout_order_copy_success: 'Order number copied.',
      checkout_order_copy_error: 'Could not copy the order number.',
      checkout_order_placed: 'Your order has been confirmed successfully. Thank you for choosing Lorin.',
      checkout_order_email_failed: 'Your order was placed, but the store email notification could not be sent.',
      checkout_photo_attached: 'Photo stick-in',
      checkout_gift_card: 'Gift card',
      suggested_general: 'General',
      suggested_graduation: 'Graduation',
      suggested_get_well: 'Get Well Soon',
      suggested_new_baby: 'New Baby',
      suggested_birthday: 'Birthday',

      // Admin order management
      admin_title: 'Order management | Lorin',
      admin_lock: 'Lock / sign out',
      admin_orders: 'Orders',
      admin_subtitle: 'Review new orders, update their progress, and add a photo of each finished arrangement.',
      admin_search_placeholder: 'Search by order number or customer / recipient name',
      admin_refresh: 'Refresh orders',
      admin_login_title: 'Order management',
      admin_login_copy: 'Sign in with your authorized administrator account.',
      admin_email: 'Administrator email',
      admin_password: 'Password',
      admin_sign_in: 'Sign in',
      admin_auth_note: 'Data access is protected by Supabase authentication and administrator policies.',
      admin_status_confirmed: 'Order confirmed',
      admin_status_preparing: 'Preparing your arrangement',
      admin_status_out_for_delivery: 'Out for delivery',
      admin_status_delivered: 'Delivered',
      admin_customer_recipient: 'Customer / recipient',
      admin_delivery_address: 'Delivery area & address',
      admin_delivery_schedule: 'Delivery date & time',
      admin_total: 'Total',
      admin_order_status: 'Order status',
      admin_prepared_photo: 'Prepared arrangement photo',
      admin_photo_hint: 'JPG, PNG or WebP; up to 10 MB',
      admin_upload_photo: 'Upload photo',
      admin_save_status: 'Save status',
      admin_open_photo: 'Open saved photo',
      admin_empty_search: 'No orders match your search.',
      admin_empty_orders: 'No orders found yet.',
      admin_loading: 'Loading orders…',
      admin_loaded: 'Orders loaded.',
      admin_uploaded: 'Order photo saved.',
      admin_load_failed: 'Could not load orders',
      admin_restore_failed: 'Could not restore the administrator session',
      admin_signin_failed: 'Sign-in failed',
      admin_saving_status: 'Saving status…',
      admin_status_saved: 'Status saved.',
      admin_save_failed: 'Could not save status',
      admin_choose_image: 'Choose an image before uploading.',
      admin_image_type_error: 'Choose a JPG, PNG or WebP image no larger than 10 MB.',
      admin_uploading: 'Uploading photo…',
      admin_photo_saved: 'Photo saved for order',
      admin_upload_failed: 'Photo upload failed',
      admin_orders_one: 'order loaded.',
      admin_orders_many: 'orders loaded.'
    }
  };

  function getLang() {
    try {
      const storedLang = localStorage.getItem(LANG_STORAGE_KEY);
      return storedLang === 'ar' ? 'ar' : 'en';
    } catch (error) {
      console.error('Unable to read the saved language preference:', error);
      return 'en';
    }
  }

  function storeLang(lang) {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch (error) {
      console.error('Unable to save the language preference:', error);
    }
  }

  function setLang(lang) {
    if (lang !== 'ar' && lang !== 'en') lang = 'en';
    storeLang(lang);
    applyLang(lang);
    window.dispatchEvent(new CustomEvent('lorin:langchange', { detail: { lang } }));
  }

  function t(key, fallback = '') {
    const lang = getLang();
    const dict = translations[lang] || translations.en;
    if (dict[key] !== undefined) return dict[key];
    if (translations.en[key] !== undefined) return translations.en[key];
    return fallback || key;
  }

  function pick(item, field) {
    if (!item || typeof item !== 'object' || typeof field !== 'string') return '';

    const lang = getLang();
    const localizedValues = lang === 'ar'
      ? [item[`${field}_ar`], item[`${field}Ar`]]
      : [item[`${field}_en`], item[`${field}En`]];
    const localized = localizedValues.find(value =>
      value !== null && value !== undefined && String(value).trim() !== ''
    );
    if (localized !== undefined) return localized;

    const base = item[field];
    if (base !== null && base !== undefined && String(base).trim() !== '') return base;

    if (lang === 'ar') {
      const english = [item[`${field}_en`], item[`${field}En`]].find(value =>
        value !== null && value !== undefined && String(value).trim() !== ''
      );
      if (english !== undefined) return english;
    }
    return '';
  }

  function translateElement(el) {
    if (!(el instanceof Element)) return;
    const textKey = el.getAttribute('data-i18n');
    if (textKey) {
      const translated = t(textKey, el.textContent || '');
      if (el.textContent !== translated) el.textContent = translated;
    }
    const placeholderKey = el.getAttribute('data-i18n-placeholder');
    if (placeholderKey) el.setAttribute('placeholder', t(placeholderKey));
    const ariaLabelKey = el.getAttribute('data-i18n-aria-label');
    if (ariaLabelKey) el.setAttribute('aria-label', t(ariaLabelKey));
    const titleKey = el.getAttribute('data-i18n-title');
    if (titleKey) el.setAttribute('title', t(titleKey));

    if (el.matches('.pill-btn--lang')) {
      const label = t('switch_lang_label');
      const span = el.querySelector('span');
      if (span) {
        if (span.textContent !== label) span.textContent = label;
      } else if (el.textContent !== label) {
        el.textContent = label;
      }
      el.setAttribute('aria-label', t('switch_lang_aria'));
    }
  }

  function applyLang(lang, root = document) {
    lang = lang || getLang();
    const isAr = lang === 'ar';
    document.documentElement.lang = isAr ? 'ar' : 'en';
    document.documentElement.dir = isAr ? 'rtl' : 'ltr';

    if (root instanceof Element) translateElement(root);
    root.querySelectorAll('[data-i18n], [data-i18n-placeholder], [data-i18n-aria-label], [data-i18n-title], .pill-btn--lang')
      .forEach(translateElement);

    const title = document.querySelector('title[data-i18n]');
    if (title) document.title = title.textContent;
  }

  // LorinCurrency is defined before any page script or rendering code runs.
  const CURRENCY_STORAGE_KEY = 'lorin_currency';
  const BASE_CURRENCY = 'JOD';
  const SUPPORTED_CURRENCIES = ['JOD', 'USD'];
  const USD_PER_JOD = 1.41;

  function normalizeCurrency(value) {
    const code = String(value || '').trim().toUpperCase();
    return SUPPORTED_CURRENCIES.includes(code) ? code : BASE_CURRENCY;
  }

  function getCurrency() {
    try {
      return normalizeCurrency(localStorage.getItem(CURRENCY_STORAGE_KEY));
    } catch (error) {
      return BASE_CURRENCY;
    }
  }

  function getRate(currency = getCurrency()) {
    return currency === 'USD' ? USD_PER_JOD : 1;
  }

  function roundMoney(value) {
    return Math.round((Number(value) + Number.EPSILON) * 100) / 100;
  }

  // Converts a JOD amount into the selected display currency (rounded to 2 decimals).
  function convertCurrency(jodAmount, currency = getCurrency()) {
    const amount = Number(jodAmount);
    return roundMoney((Number.isFinite(amount) ? amount : 0) * getRate(currency));
  }

  function currencyUnit(currency = getCurrency()) {
    return t(`currency_unit_${currency}`, currency);
  }

  function formatCurrency(jodAmount, options = {}) {
    const currency = SUPPORTED_CURRENCIES.includes(options.currency) ? options.currency : getCurrency();
    const converted = convertCurrency(jodAmount, currency);
    const number = Math.abs(converted).toFixed(2);
    const sign = options.sign || (converted < 0 ? '-' : '');
    const unit = currencyUnit(currency);
    return getLang() === 'ar' ? `${sign}${number} ${unit}` : `${sign}${unit} ${number}`;
  }

  function syncCurrencyControls(root = document) {
    const current = getCurrency();
    root.querySelectorAll('[data-currency-label]').forEach((el) => {
      if (el.textContent !== current) el.textContent = current;
    });
    root.querySelectorAll('[data-currency-option]').forEach((el) => {
      const active = normalizeCurrency(el.getAttribute('data-currency-option')) === current;
      el.classList.toggle('active', active);
      el.setAttribute('aria-pressed', String(active));
    });
    root.querySelectorAll('[data-currency-select]').forEach((el) => {
      if (el.value !== current) el.value = current;
    });
    root.querySelectorAll('[data-lorin-price]').forEach((el) => {
      const value = Number(el.getAttribute('data-lorin-price'));
      if (!Number.isFinite(value)) return;
      const text = formatCurrency(value, { sign: el.getAttribute('data-lorin-price-sign') || '' });
      if (el.textContent !== text) el.textContent = text;
    });
  }

  function setCurrency(code) {
    const next = normalizeCurrency(code);
    const changed = next !== getCurrency();
    try {
      localStorage.setItem(CURRENCY_STORAGE_KEY, next);
    } catch (error) {
      console.error('Unable to save the currency preference:', error);
    }
    syncCurrencyControls();
    if (changed) {
      window.dispatchEvent(new CustomEvent('lorin:currencychange', { detail: { currency: next } }));
    }
    return next;
  }

  function toggleCurrency() {
    return setCurrency(getCurrency() === 'USD' ? 'JOD' : 'USD');
  }

  window.LorinCurrency = {
    BASE_CURRENCY,
    SUPPORTED_CURRENCIES,
    USD_PER_JOD,
    getCurrency,
    setCurrency,
    toggleCurrency,
    getRate,
    convert: convertCurrency,
    format: formatCurrency,
    refresh: syncCurrencyControls
  };

  function closePillDropdowns() {
    document.querySelectorAll('.pill-dropdown-menu').forEach((menu) => menu.classList.remove('show'));
  }

  // Capture phase so page handlers that stop propagation can never swallow a currency click.
  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    const option = event.target.closest('[data-currency-option]');
    if (option) {
      event.preventDefault();
      setCurrency(option.getAttribute('data-currency-option'));
      closePillDropdowns();
      return;
    }
    const toggle = event.target.closest('[data-lorin-currency-toggle]');
    if (toggle) {
      event.preventDefault();
      toggleCurrency();
    }
  }, true);

  document.addEventListener('change', (event) => {
    const select = event.target instanceof Element ? event.target.closest('[data-currency-select]') : null;
    if (select) setCurrency(select.value);
  }, true);

  window.addEventListener('storage', (event) => {
    if (event.key !== CURRENCY_STORAGE_KEY) return;
    syncCurrencyControls();
    window.dispatchEvent(new CustomEvent('lorin:currencychange', { detail: { currency: getCurrency() } }));
  });

  window.addEventListener('pageshow', (event) => {
    if (event.persisted) syncCurrencyControls();
  });

  window.addEventListener('lorin:langchange', () => syncCurrencyControls());

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => syncCurrencyControls(), { once: true });
  } else {
    syncCurrencyControls();
  }

  storeLang(getLang());
  applyLang(getLang());

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest('.pill-btn--lang, [data-lorin-language-toggle]') : null;
    if (!target) return;
    event.preventDefault();
    window.LorinI18n.setLang(window.LorinI18n.getLang() === 'ar' ? 'en' : 'ar');
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      applyLang(getLang());
    }, { once: true });
  } else {
    applyLang(getLang());
  }

  window.LorinI18n = {
    getLang,
    setLang,
    t,
    pick
  };

})();
