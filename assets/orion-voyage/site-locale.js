(() => {
    'use strict';
    const phrases = new Map(`
Sélection Orion|اختيار أوريون|Orion selection
Prix croissant|السعر من الأقل إلى الأعلى|Price low to high
Nom A–Z|الاسم بالترتيب الأبجدي|Name A–Z
Casablanca, Rabat...|الدار البيضاء، الرباط...|Casablanca, Rabat...
Adresse|العنوان|Address
Horaires|ساعات العمل|Opening hours
Voir la carte|عرض الخريطة|View map
Voir les dates et réserver|عرض المواعيد والحجز|See dates and book
Choisir une ville|اختيار مدينة|Choose a city
VOYAGES ORGANISÉS AU MAROC|رحلات منظّمة في المغرب|Organised trips in Morocco
Explorez|اكتشف|Explore
le Maroc|المغرب|Morocco
autrement|بطريقة مختلفة|differently
▷　Voir la vidéo|▷　شاهد الفيديو|▷　Watch the video
Découvrir nos voyages|اكتشف رحلاتنا|Explore our trips
NOS PROCHAINES AVENTURES|مغامراتنا القادمة|Our upcoming adventures
Nos voyages à|رحلاتنا|Our upcoming
venir|القادمة|trips
Dates à confirmer|التواريخ قيد التأكيد|Dates to be confirmed
Tarif à confirmer|السعر قيد التأكيد|Price to be confirmed
Tarif indicatif|سعر تقديري|Indicative price
Indicatif|تقديري|Indicative
Voyage du moment|رحلة هذا الموسم|Featured trip
Voir le voyage|شاهد الرحلة|View trip
Voir tous les voyages|شاهد جميع الرحلات|See all trips
Explorez nos destinations|اكتشف وجهاتنا|Explore our destinations
Voyagez selon vos envies|سافر كما تحب|Find your kind of trip
Pourquoi choisir|لماذا تختار|Why choose
Comment réserver ?|كيف تحجز؟|How do I book?
Réservations & Paiement|الحجز والدفع|Bookings and payments
Comment réserver un voyage avec Orion Voyage ?|كيف أحجز رحلة مع أوريون فوياج؟|How do I book with Orion Voyage?
Choisissez un voyage et un départ, puis envoyez votre demande de réservation. L’équipe confirme les disponibilités et vous indique les modalités de paiement.|اختر الرحلة وموعد الانطلاق ثم أرسل طلب الحجز. يؤكد فريقنا التوافر ويطلعك على طرق الدفع.|Choose a trip and a departure, then submit your booking request. Our team confirms availability and explains how to pay.
Quels sont les moyens de paiement acceptés ?|ما طرق الدفع المقبولة؟|Which payment methods are accepted?
Les modalités de paiement sont communiquées par notre équipe avant la confirmation.|يطلعك فريقنا على طرق الدفع قبل تأكيد الحجز.|Our team will share the payment options before you confirm.
Le transport est-il inclus dans le prix ?|هل النقل مشمول في السعر؟|Is transport included in the price?
Consultez les prestations incluses dans le programme de chaque voyage.|راجع الخدمات المشمولة في برنامج كل رحلة.|Check the included services in the itinerary of each trip.
Quel type d’hébergement proposez-vous ?|ما نوع الإقامة المتاح؟|What type of accommodation do you offer?
Le type d’hébergement est précisé dans le programme et confirmé avant la réservation.|ستجد نوع الإقامة في البرنامج، ونؤكده قبل الحجز.|The itinerary lists the accommodation type, which we confirm before booking.
Puis-je voyager seul(e) ?|هل يمكنني السفر بمفردي؟|Can I travel solo?
Contactez-nous pour connaître les possibilités et les conditions du voyage choisi.|تواصل معنا لمعرفة الخيارات وشروط الرحلة المختارة.|Contact us for the options and conditions of your chosen trip.
Que se passe-t-il en cas d’annulation ?|ماذا يحدث في حال الإلغاء؟|What happens if I cancel?
D’où partent les voyages ?|من أين تنطلق الرحلات؟|Where do trips depart from?
Consultez la fiche du voyage pour voir les villes et les points de rendez-vous de chaque départ.|راجع صفحة الرحلة للاطلاع على مدن الانطلاق ونقاط الالتقاء لكل موعد.|See the trip page for the cities and meeting points of each departure.
Les voyages sont-ils adaptés aux familles et aux enfants ?|هل الرحلات مناسبة للعائلات والأطفال؟|Are trips suitable for families and children?
Les programmes indiquent les activités prévues. Contactez notre équipe pour vérifier leur adaptation aux âges des participants.|يوضح البرنامج الأنشطة المقررة. اسأل فريقنا عن ملاءمتها لأعمار المشاركين.|The itineraries list the activities. Ask our team whether they suit the participants’ ages.
Une assurance est-elle incluse ?|هل يشمل السعر التأمين؟|Is insurance included?
Vérifiez les prestations et les conditions du voyage avec notre équipe.|تحقق من الخدمات وشروط الرحلة مع فريقنا.|Check what’s included and the trip terms with our team.
Comment contacter Orion Voyage ?|كيف أتواصل مع أوريون فوياج؟|How do I contact Orion Voyage?
Utilisez le formulaire de contact ou WhatsApp.|استخدم نموذج التواصل أو واتساب.|Use the contact form or WhatsApp.
Modifications & Annulations|التغييرات والإلغاء|Changes and cancellations
Voyage en groupe|رحلات جماعية|Group travel
Programmes & Destinations|البرامج والوجهات|Itineraries and destinations
Sécurité & Assurance|الأمان والتأمين|Safety and insurance
Autres questions|أسئلة أخرى|Other questions
Ils ont voyagé avec nous|سافروا معنا|Our travellers
Le journal Orion|مدونة أوريون|The Orion journal
Restez inspiré !|استلهم رحلتك القادمة|Stay inspired
Restez informé !|ابقَ على اطلاع|Stay informed
S’abonner|اشترك|Subscribe
Votre adresse e-mail|بريدك الإلكتروني|Your email address
Votre e-mail (facultatif)|بريدك الإلكتروني (اختياري)|Your email (optional)
Votre e-mail|بريدك الإلكتروني|Your email
Adresse e-mail (facultative)|البريد الإلكتروني (اختياري)|Email address (optional)
Utilisez cette adresse pour suivre votre réservation.|استخدم هذا البريد لتتبّع حجزك.|Use this address to track your booking.
Liens rapides|روابط سريعة|Quick links
Destinations populaires|الوجهات الأكثر شهرة|Popular destinations
Contactez-nous|تواصل معنا|Contact us
Assistance|المساعدة|Support
Destination|الوجهة|Destination
Où voulez-vous partir ?|إلى أين تريد السفر؟|Where would you like to go?
Date de départ|تاريخ الانطلاق|Departure date
Ville de départ|مدينة الانطلاق|Departure city
Ville de départ *|مدينة الانطلاق *|Departure city *
Ville de départ à confirmer|مدينة الانطلاق قيد التأكيد|Departure city to be confirmed
Voyageurs|المسافرون|Travellers
Rechercher|ابحث|Search
Durée|المدة|Duration
Toutes durées|جميع المدد|Any duration
Type de voyage|نوع الرحلة|Trip type
Budget|الميزانية|Budget
Tous les budgets|جميع الميزانيات|Any budget
Budget maximum (indicatif)|أقصى ميزانية تقديرية|Maximum indicative budget
DH|درهم|MAD
Affiner les résultats|تصفية النتائج|Refine results
Toutes|الكل|All
Tous|الكل|All
Voir|شاهد|View
tous les voyages|جميع الرحلات|all trips
Toutes les|جميع|All
Voir toutes les|شاهد جميع|See all
Voir tous les|شاهد جميع|View all
destinations|الوجهات|destinations
expériences|التجارب|experiences
articles|المقالات|articles
questions fréquentes|الأسئلة الشائعة|frequently asked questions
Toutes les destinations|جميع الوجهات|All destinations
Toutes les expériences|جميع التجارب|All experiences
Toutes les villes|جميع المدن|All cities
Toutes les catégories|جميع الفئات|All categories
Rechercher une destination…|ابحث عن وجهة…|Search for a destination…
Rechercher un article…|ابحث عن مقال…|Search for an article…
Rechercher une question…|ابحث عن سؤال…|Search for a question…
Région|المنطقة|Region
Nos destinations|وجهاتنا|Our destinations
Nos expériences|تجاربنا|Our experiences
Avis voyageurs|آراء المسافرين|Traveller reviews
Les avis vérifiés seront publiés après les voyages.|ستُنشر التقييمات الموثوقة بعد الرحلات.|Verified reviews will appear after the trips.
Maroc|المغرب|Morocco
Nord|الشمال|North
Désert|الصحراء|Desert
Villes impériales|المدن الإمبراطورية|Imperial cities
Côte Atlantique|الساحل الأطلسي|Atlantic coast
Appliquer|تطبيق|Apply
↻ Réinitialiser les filtres|↻ إعادة ضبط الفلاتر|↻ Reset filters
voyages trouvés|رحلات مطابقة|trips found
Aucun voyage associé pour le moment.|لا توجد رحلات مرتبطة في الوقت الحالي.|There are no associated trips yet.
Aucun article publié pour le moment.|لم يُنشر أي مقال بعد.|No articles have been published yet.
Aucun voyage disponible pour le moment.|لا توجد رحلات متاحة حالياً.|No trips are available at the moment.
Les prochains voyages seront annoncés ici.|سنعلن عن الرحلات القادمة هنا.|Upcoming trips will be announced here.
Ce voyage n’est pas disponible.|هذه الرحلة غير متاحة.|This trip is unavailable.
Voir les voyages|شاهد الرحلات|See trips
Aperçu du voyage|نظرة عامة على الرحلة|Trip overview
Programme|البرنامج|Itinerary
Départ et arrivée|الانطلاق والوصول|Departure and arrival
Découverte de la destination|اكتشاف الوجهة|Explore the destination
Retour|العودة|Return
Ce qui est inclus|ما يشمله السعر|What’s included
Non inclus|غير مشمول|What’s excluded
Galerie du voyage|صور الرحلة|Trip gallery
Hébergement & transport|الإقامة والنقل|Accommodation and transport
Hébergement|الإقامة|Accommodation
Transport touristique|النقل السياحي|Tourist transport
Informations pratiques|معلومات عملية|Practical information
Questions fréquentes|الأسئلة الشائعة|Frequently asked questions
Réservez ce voyage|احجز هذه الرحلة|Book this trip
Prochains départs|الانطلاقات القادمة|Upcoming departures
Point de rendez-vous|نقطة الالتقاء|Meeting point
Autres voyages qui pourraient vous plaire|رحلات أخرى قد تعجبك|Other trips you may like
Réservez votre voyage|احجز رحلتك|Book your trip
Réserver via|الحجز عبر|Book via
Voyage souhaité *|الرحلة المطلوبة *|Trip requested *
Date de départ souhaitée|تاريخ الانطلاق المفضل|Preferred departure date
Adultes *|البالغون *|Adults *
Enfants|الأطفال|Children
Votre nom complet *|اسمك الكامل *|Your full name *
Votre nom|اسمك|Your name
Numéro WhatsApp *|رقم واتساب *|WhatsApp number *
Numéro WhatsApp|رقم واتساب|WhatsApp number
CIN ou Passeport|البطاقة الوطنية أو جواز السفر|ID card or passport
Code promo|رمز الخصم|Promo code
Message (facultatif)|رسالة (اختيارية)|Message (optional)
Je souhaite recevoir les notifications de suivi d’Orion Voyage sur WhatsApp.|أرغب في تلقي إشعارات متابعة طلبي من أوريون للسفر عبر واتساب.|I want to receive updates about my request from Orion Voyage on WhatsApp.
J’accepte d’être contacté(e) pour finaliser ma demande.|أوافق على التواصل معي لإكمال طلبي.|I agree to be contacted to finalise my request.
Continuer sur WhatsApp|المتابعة عبر واتساب|Continue on WhatsApp
Acompte demandé|التسبيق المطلوب|Deposit requested
Acompte : 50 % du prix|التسبيق: 50٪ من السعر|Deposit: 50% of the price
Total de la réservation|إجمالي الحجز|Booking total
Total|المجموع|Total
Reste à payer|المتبقي للدفع|Balance due
Solde après acompte|المتبقي بعد التسبيق|Balance after deposit
En attente|قيد الانتظار|Pending
Confirmée|مؤكد|Confirmed
Annulée|ملغى|Cancelled
Politique d’annulation|سياسة الإلغاء|Cancellation policy
Politique d'annulation|سياسة الإلغاء|Cancellation policy
Prévenez-nous au moins 7 jours avant le départ pour récupérer votre acompte.|يرجى إعلامنا قبل الانطلاق بسبعة أيام على الأقل لاسترداد التسبيق.|Let us know at least seven days before departure to recover your deposit.
Réservez avec un acompte, le reste est à régler avant ou pendant le voyage.|احجز بتسبيق وادفع المبلغ المتبقي قبل الرحلة أو خلالها.|Book with a deposit and pay the balance before or during the trip.
Voyages à découvrir|رحلات لاكتشافها|Trips to explore
Articles à découvrir|مقالات للقراءة|Articles to explore
Lire l’article|اقرأ المقال|Read the article
Notre|هذه|Our
histoire|قصتنا|story
L’aventure Orion Voyage|مغامرة أوريون فوياج|The Orion Voyage story
Notre vision|رؤيتنا|Our vision
Notre mission|مهمتنا|Our mission
Nos valeurs|قيمنا|Our values
Rejoignez l’aventure !|انضم إلى المغامرة!|Join the adventure
Catégories des questions|فئات الأسئلة|Question categories
Poser une|اطرح|Ask a
question|سؤالاً|question
Poser une question|اطرح سؤالاً|Ask a question
Votre message|رسالتك|Your message
Voyage / programme|الرحلة أو البرنامج|Trip or itinerary
Réservation|الحجز|Booking
Autre|أخرى|Other
Sujet *|الموضوع *|Subject *
Votre question *|سؤالك *|Your question *
Envoyer ma question|أرسل السؤال|Send my question
Contact rapide|تواصل سريع|Quick contact
Questions fréquentes (FAQ)|الأسئلة الشائعة|Frequently asked questions
Besoin|هل تحتاج|Need
d’aide ?|مساعدة؟|help?
Discuter sur WhatsApp|تحدّث عبر واتساب|Chat on WhatsApp
Nous contacter sur|تواصل معنا عبر|Contact us on
Nous contacter sur WhatsApp|تواصل معنا عبر واتساب|Contact us on WhatsApp
Contactez-nous maintenant !|تواصل معنا الآن!|Contact us now
Conditions d’utilisation|شروط الاستخدام|Terms of use
Politique de confidentialité|سياسة الخصوصية|Privacy policy
Adresse e-mail|البريد الإلكتروني|Email address
Mot de passe|كلمة المرور|Password
Mot de passe oublié ?|نسيت كلمة المرور؟|Forgot your password?
Se souvenir de moi|تذكّرني|Remember me
Se connecter|تسجيل الدخول|Sign in
Créer un compte|إنشاء حساب|Create an account
Mes réservations|حجوزاتي|My bookings
Suivre ma réservation|تتبّع حجزي|Track my booking
Demander l’annulation|طلب الإلغاء|Request cancellation
Se déconnecter|تسجيل الخروج|Sign out
Aucune réservation dans votre espace.|لا توجد حجوزات في حسابك.|There are no bookings in your account.
Retrouvez vos réservations dans votre espace voyageur.|يمكنك الاطلاع على حجوزاتك في حسابك.|Find your bookings in your traveller account.
Vérifier le code|التحقق من الرمز|Verify code
Saisissez le code de vérification reçu.|أدخل رمز التحقق الذي وصلك.|Enter the verification code you received.
Code de vérification|رمز التحقق|Verification code
Nouveau mot de passe|كلمة مرور جديدة|New password
Valider|تأكيد|Confirm
Vérification en cours…|جارٍ التحقق…|Checking…
Vérification du code…|جارٍ التحقق من الرمز…|Checking the code…
Code indisponible.|الرمز غير متاح.|The code is unavailable.
Le code promotionnel est indisponible pour ce voyage.|رمز الخصم غير متاح لهذه الرحلة.|This promo code is unavailable for this trip.
Le code promotionnel a atteint sa limite.|بلغ رمز الخصم حد الاستخدام.|The promo code has reached its usage limit.
La vérification est momentanément indisponible.|التحقق غير متاح مؤقتاً.|Verification is temporarily unavailable.
Le tarif est à confirmer avec notre équipe.|يرجى تأكيد السعر مع فريقنا.|Please check the fare with our team.
Demande envoyée|تم إرسال الطلب|Request submitted
Demande de réservation envoyée|تم إرسال طلب الحجز|Booking request sent
Référence de la demande|مرجع الطلب|Request reference
Copier|نسخ|Copy
Référence copiée.|تم نسخ المرجع.|Reference copied.
Copiez la référence sélectionnée.|انسخ المرجع المحدد.|Copy the selected reference.
Terminé|تم|Done
Votre référence|مرجع حجزك|Your booking reference
Notre équipe vous contacte pour confirmer votre demande.|سيتواصل معك فريقنا لتأكيد طلبك.|Our team will contact you to confirm your request.
Notre équipe vous contactera dans moins de 3 heures pour confirmer votre demande.|سيتواصل معك فريقنا لتأكيد طلبك في أقل من 3 ساعات.|Our team will contact you in less than 3 hours to confirm your request.
Rejoindre la liste d’attente|الانضمام إلى قائمة الانتظار|Join the waiting list
Ce départ est complet pour votre groupe.|لا توجد مقاعد كافية لمجموعتك في هذه الانطلاقة.|There are not enough seats for your group on this departure.
Votre demande de liste d’attente est enregistrée.|تم تسجيل طلب الانضمام إلى قائمة الانتظار.|Your waiting list request was recorded.
Demander le tarif|اطلب السعر|Request a price
Votre demande de tarif a été envoyée.|تم إرسال طلب السعر.|Your price request was sent.
L’équipe vous répondra avec le tarif et les disponibilités. Aucun siège n’est réservé.|سيطلعك فريقنا على السعر والمقاعد المتاحة. هذا الطلب لا يحجز مقعداً.|Our team will confirm the price and availability. This request does not hold a seat.
Envoyer ma demande|أرسل طلبي|Send my request
Indiquez un numéro de téléphone ou une adresse e-mail pour recevoir notre réponse.|أدخل رقم هاتف أو بريداً إلكترونياً لنتمكن من الرد عليك.|Provide a phone number or email address so we can reply.
Ce groupe dépasse la capacité du départ.|عدد أفراد المجموعة يتجاوز سعة الانطلاقة.|Your group exceeds the capacity of this departure.
Sélectionnez une date et une ville correspondant à un départ disponible.|اختر تاريخاً ومدينة لانطلاقة متاحة.|Choose a date and city for an available departure.
Veuillez vérifier vos coordonnées, le nombre de voyageurs et la date.|يرجى التحقق من معلومات الاتصال وعدد المسافرين والتاريخ.|Check your contact details, traveller count and date.
Vérifiez le numéro de CIN ou de passeport.|تحقق من رقم البطاقة الوطنية أو جواز السفر.|Check the ID card or passport number.
Le service est momentanément indisponible.|الخدمة غير متاحة مؤقتاً.|The service is temporarily unavailable.
Cette connexion est momentanément indisponible.|طريقة الدخول هذه غير متاحة مؤقتاً.|This sign-in option is temporarily unavailable.
Rechargez la page et réessayez.|حدّث الصفحة وحاول مرة أخرى.|Reload the page and try again.
La demande n’a pas abouti.|لم يكتمل الطلب.|The request did not go through.
Réessayez dans quelques instants.|حاول مرة أخرى بعد قليل.|Try again in a moment.
Votre inscription est enregistrée.|تم تسجيل اشتراكك.|Your subscription has been recorded.
Votre message a été envoyé.|تم إرسال رسالتك.|Your message was sent.
L’envoi n’a pas abouti. Réessayez ou rechargez la page.|لم يتم الإرسال. حاول مرة أخرى أو حدّث الصفحة.|The message was not sent. Try again or reload the page.
Discuter avec Orion|تحدّث مع أوريون|Chat with Orion
À confirmer selon le programme.|التفاصيل قيد التأكيد حسب البرنامج.|Details to be confirmed for this itinerary.
Vivez des expériences uniques au Maroc !|عِش تجارب مميّزة في المغرب!|Enjoy unique experiences in Morocco!
Blog|المدوّنة|Blog
Tags|المواضيع|Tags
#Maroc|#المغرب|#Morocco
#Nature|#الطبيعة|#Nature
#Week-end|#عطلة_نهاية_الأسبوع|#Weekend
#Culture|#الثقافة|#Culture
Découvrez le Maroc autrement !|اكتشف المغرب بطريقة مختلفة!|Discover Morocco differently!
Article|مقال|Article
FAQ|الأسئلة الشائعة|FAQs
Toutes les réponses à vos questions sur nos voyages, réservations, paiements et services.|أجوبة عن أسئلتك بشأن الرحلات والحجوزات والدفع والخدمات.|Answers to your questions about trips, bookings, payments and services.
Toutes les questions|جميع الأسئلة|All questions
Transport|النقل|Transport
Coordonnées à renseigner|بيانات الاتصال غير متاحة حالياً|Contact details unavailable
Voyagez l’esprit tranquille !|سافر وأنت مطمئن!|Travel with peace of mind!
Question|سؤال|Question
Envoyer une demande d’annulation à l’équipe Orion Voyage ?|هل تريد إرسال طلب إلغاء إلى فريق أوريون فوياج؟|Send a cancellation request to the Orion Voyage team?
Départ Casablanca / Rabat.|الانطلاق من الدار البيضاء / الرباط.|Departure from Casablanca / Rabat.
À propos|عن أوريون|About us
Née d’une passion pour la découverte, la nature et la culture marocaine, notre démarche est simple : proposer des séjours riches en découvertes, dans une ambiance conviviale.|انطلقنا من شغفنا بالاكتشاف والطبيعة والثقافة المغربية لنقدّم رحلات غنية بالتجارب في أجواء ودّية.|Our love of discovery, nature and Moroccan culture inspires us to offer trips full of new experiences in a friendly atmosphere.
Voyagez avec une équipe passionnée !|سافر مع فريق شغوف بالسفر!|Travel with a team that loves what it does!
Nature, détente et aventure au cœur du Moyen Atlas.|طبيعة واسترخاء ومغامرة في قلب الأطلس المتوسط.|Nature, relaxation and adventure in the heart of the Middle Atlas.
Départ et arrivée à Bin El Ouidane|الانطلاق والوصول إلى بين الويدان|Departure and arrival in Bin El Ouidane
Découverte de la région d’Azilal|اكتشاف منطقة أزيلال|Exploring the Azilal region
Détente et retour|استراحة والعودة|Relaxation and return journey
Fermer|إغلاق|Close
Ajouter aux favoris|أضف إلى المفضلة|Add to favourites
Précédent|السابق|Previous
Suivant|التالي|Next
À confirmer|قيد التأكيد|To be confirmed
Toutes les réponses à vos questions.|إجابات عن أسئلتكم.|Answers to your questions.
Des voyages organisés au Maroc, entre nature, culture et aventure.|رحلات منظّمة في المغرب تجمع الطبيعة والثقافة والمغامرة.|Organised trips in Morocco focused on nature, culture and adventure.
Des voyages en groupe, entre nature, culture et aventure,|رحلات جماعية تجمع الطبيعة والثقافة والمغامرة،|Group trips combining nature, culture and adventure,
encadrés et accessibles à tous.|بمرافقة فريقنا ومفتوحة للجميع.|guided and open to everyone.
Réservez votre voyage en 3 étapes simples.|احجز رحلتك في ثلاث خطوات بسيطة.|Book your trip in three simple steps.
Découvrez les moments partagés avec nos voyageurs.|اكتشف اللحظات التي شاركناها مع مسافرينا.|See the moments we’ve shared with our travellers.
Conseils, idées et inspirations de voyage.|نصائح وأفكار وإلهام للسفر.|Travel tips, ideas and inspiration.
Recevez nos nouvelles destinations, offres et conseils de voyage.|توصّل بجديد الوجهات والعروض ونصائح السفر.|Get our latest destinations, offers and travel tips.
Recevez nos prochaines inspirations.|توصّل بأفكار رحلاتنا القادمة.|Get inspiration for your next trip.
Établissement à confirmer.|مكان الإقامة قيد التأكيد.|Accommodation to be confirmed.
Dates et disponibilités à confirmer|التواريخ والتوافر قيد التأكيد|Dates and availability to be confirmed
Voyage sur mesure|رحلة حسب الطلب|Tailor-made trip
Groupes & entreprises|المجموعات والشركات|Groups and companies
La demande devient une réservation confirmée après validation par notre équipe.|يصبح الطلب حجزاً مؤكداً بعد موافقة فريقنا.|Your request becomes a confirmed booking once our team approves it.
Réservez avec un acompte de 50 %. Le reste est à régler avant ou pendant le voyage.|احجز بتسبيق قدره 50٪، وادفع الباقي قبل الرحلة أو خلالها.|Book with a 50% deposit. Pay the balance before or during the trip.
Contactez Orion Voyage pour trouver un itinéraire adapté à vos envies.|تواصل مع أوريون فوياج لاختيار مسار يناسبك.|Contact Orion Voyage for an itinerary that suits you.
Une question sur un voyage, une réservation ou un programme ? Écrivez-nous.|هل لديك سؤال عن رحلة أو حجز أو برنامج؟ راسلنا.|Have a question about a trip, booking or itinerary? Write to us.
L’équipe Orion Voyage est à votre écoute.|فريق أوريون فوياج في خدمتك.|The Orion Voyage team is here to help.
Notre équipe est à votre écoute pour répondre à vos questions.|فريقنا مستعد للإجابة عن أسئلتك.|Our team is ready to answer your questions.
Programme détaillé à confirmer avec notre équipe.|يرجى تأكيد البرنامج المفصل مع فريقنا.|Please confirm the detailed itinerary with our team.
Aller simple|ذهاب فقط|One way
Voyages en groupe|رحلات جماعية|Group trips
conviviaux|في أجواء ودّية|in a friendly setting
Sécurité|السلامة|Safety
et encadrement|والتأطير|and support
Expériences|التجارب|Experiences
authentiques|الأصيلة|authentic
Meilleur|أفضل|Better
rapport qualité/prix|قيمة مقابل السعر|value for money
Accompagnement|مرافقة|Support
avant, pendant et après|قبل الرحلة وأثناءها وبعدها|before, during and after
Le voyage du moment ♨|رحلة هذا الموسم ♨|Featured trip ♨
Tout public|مناسبة للجميع|All travellers
Nature & découverte|الطبيعة والاكتشاف|Nature and discovery
Voir le programme|شاهد البرنامج|See the itinerary
En famille|مع العائلة|Family trips
Nature & Randonnée|الطبيعة والمشي الجبلي|Nature and hiking
Culture & Patrimoine|الثقافة والتراث|Culture and heritage
Détente & Bien-être|الاسترخاء والعافية|Relaxation and wellness
Expertise locale|خبرة محلية|Local expertise
et connaissance du terrain|ومعرفة بالميدان|and knowledge of the area
Programmes|برامج|Itineraries
soigneusement pensés|مدروسة بعناية|carefully planned
Transport confortable|نقل مريح|Comfortable transport
selon le programme|وفق البرنامج|depending on the itinerary
Hébergements|أماكن إقامة|Accommodation
sélectionnés|مختارة|selected for you
Ambiance conviviale|أجواء ودّية|Friendly atmosphere
et familles bienvenues|وترحيب بالعائلات|and a warm welcome for families
En savoir plus|اعرف المزيد|Learn more
Voyages|رحلات|Trips
organisés|منظّمة|organised
Organisés|منظّمة|Organised
en groupe|جماعية|for groups
En groupe|في مجموعة|In a group
à découvrir|تستحق الاكتشاف|to discover
À découvrir|تستحق الاكتشاف|To discover
Départs|مواعيد الانطلاق|Departures
à venir|القادمة|upcoming
Choisissez|اختر|Choose
votre voyage|رحلتك|your trip
sur WhatsApp|عبر واتساب|on WhatsApp
Confirmez|أكّد|Confirm
votre réservation|حجزك|your booking
Voir toutes les FAQ|شاهد جميع الأسئلة الشائعة|See all FAQs
Suivez nos aventures sur Instagram|تابع مغامراتنا على إنستغرام|Follow our adventures on Instagram
l'aventure vous attend il suffit de sortir|المغامرة بانتظارك|Adventure awaits
Des voyages organisés au Maroc, entre nature, culture et aventure. Vivez des expériences uniques avec une équipe passionnée.|رحلات منظّمة في المغرب تجمع الطبيعة والثقافة والمغامرة. عِش تجارب مميّزة مع فريق شغوف بالسفر.|Organised trips in Morocco, from nature to culture and adventure. Discover new experiences with our passionate team.
Nos voyages|رحلاتنا|Our trips
Réserver via WhatsApp|احجز عبر واتساب|Book via WhatsApp
⌂ Accueil|⌂ الرئيسية|⌂ Home
Tous les voyages|جميع الرحلات|All trips
Explorez toutes nos aventures organisées à travers le Maroc.|اكتشف مغامراتنا المنظمة في أنحاء المغرب.|Explore all our organised adventures across Morocco.
Filtres rapides :|فلاتر سريعة:|Quick filters:
Budget (par personne)|الميزانية لكل شخص|Budget per person
Trier par :|رتّب حسب:|Sort by:
Besoin d’un voyage sur mesure ?|تريد رحلة حسب الطلب؟|Looking for a tailor-made trip?
Nature, découverte et aventure au Maroc.|طبيعة واكتشاف ومغامرة في المغرب.|Nature, discovery and adventure in Morocco.
Famille / Groupe|العائلة أو المجموعة|Family or group
Nature|الطبيعة|Nature
Découverte|الاكتشاف|Discovery
Groupe|مجموعة|Group
Détente|الاسترخاء|Relaxation
par personne|لكل شخص|per person
Pourquoi choisir Orion Voyage ?|لماذا تختار أوريون فوياج؟|Why choose Orion Voyage?
Programmes pensés avec soin|برامج مدروسة بعناية|Carefully planned itineraries
Organisation du voyage|تنظيم الرحلة|Trip planning
Réserver|احجز|Book
Simple, rapide et direct avec notre équipe.|تواصل مع فريقنا بسهولة وبشكل مباشر.|Simple and direct with our team.
Remplissez le formulaire, puis poursuivez la demande avec notre équipe.|املأ النموذج وتابع الطلب مع فريقنا.|Fill in the form and follow up with our team.
La demande n’est pas une réservation confirmée. Aucun paiement en ligne.|يؤكد فريقنا طلب الحجز قبل اعتماده. يتم الدفع خارج الموقع.|Our team must confirm your booking request. Payment takes place outside the website.
Tarif : à confirmer|السعر قيد التأكيد|Price to be confirmed
Total estimé|المجموع التقديري|Estimated total
Notre équipe est là pour vous conseiller et vous aider à choisir le voyage qui vous convient.|فريقنا يقدم لك النصائح ويساعدك على اختيار الرحلة المناسبة.|Our team can advise you and help you choose the right trip.
Réservation simple|حجز سهل|Easy booking
En quelques clics via WhatsApp|بخطوات بسيطة عبر واتساب|A few steps on WhatsApp
Accompagnement personnalisé|مواكبة شخصية|Personal support
Avant, pendant et après|قبل الرحلة وأثناءها وبعدها|Before, during and after
Voyages organisés au Maroc|رحلات منظّمة في المغرب|Organised trips in Morocco
Nature, culture et authenticité|الطبيعة والثقافة والأصالة|Nature, culture and authenticity
Explorez les plus belles destinations du Maroc, entre nature, culture et aventures authentiques.|اكتشف أجمل وجهات المغرب للاستمتاع بالطبيعة والثقافة والمغامرة.|Explore Morocco’s most beautiful destinations for nature, culture and adventure.
Vivez le Maroc autrement à travers des expériences uniques, authentiques et inoubliables.|اكتشف المغرب من خلال تجارب مميّزة وأصيلة.|Discover Morocco through distinctive, authentic experiences.
Randonnée en montagne|المشي في الجبال|Mountain hiking
Randonnée & Trekking|المشي والرحلات الجبلية|Hiking and trekking
Nature & Paysages|الطبيعة والمناظر|Nature and landscapes
Gastronomie locale|المطبخ المحلي|Local food
Bien-être & Détente|العافية والاسترخاء|Wellness and relaxation
Aventure|مغامرة|Adventure
Famille & Loisirs|العائلة والترفيه|Family and leisure
Explorez les sentiers du Haut Atlas.|اكتشف مسارات الأطلس الكبير.|Explore the trails of the High Atlas.
Kayak & activités nautiques|الكاياك والأنشطة المائية|Kayaking and water activities
Découvrez les lacs du Maroc.|اكتشف بحيرات المغرب.|Discover Morocco’s lakes.
Immersion culturelle|تجربة ثقافية|Cultural immersion
Découvrez un patrimoine authentique.|اكتشف تراثاً أصيلاً.|Discover authentic heritage.
Atelier de cuisine marocaine|ورشة الطبخ المغربي|Moroccan cooking workshop
Découvrez les traditions culinaires.|اكتشف عادات الطبخ المحلي.|Discover local culinary traditions.
Bains thermaux & bien-être|الحمامات الحرارية والعافية|Thermal baths and wellness
Un moment de détente et de relaxation.|استمتع بلحظة من الراحة والاسترخاء.|Take time to relax and unwind.
Aventure dans le désert|مغامرة في الصحراء|Desert adventure
Dunes, coucher de soleil et ciel étoilé.|كثبان رملية وغروب وسماء مرصّعة بالنجوم.|Dunes, sunsets and starry skies.
Observation de la nature|مراقبة الطبيعة|Nature watching
Découvrez la faune et la flore marocaines.|اكتشف حيوانات المغرب ونباتاته.|Discover Morocco’s wildlife and plants.
Expériences en famille|تجارب عائلية|Family experiences
Des activités pour petits et grands.|أنشطة للكبار والصغار.|Activities for all ages.
Expériences authentiques|تجارب أصيلة|Authentic experiences
Au plus près des habitants|بالقرب من السكان المحليين|Meet local people
Selon le programme|وفق البرنامج|Depending on the itinerary
Respect de la nature|احترام الطبيعة|Respect for nature
Un tourisme responsable|سياحة مسؤولة|Responsible tourism
Pour tous les profils|لمختلف المسافرين|For all travellers
Familles, amis, couples|العائلات والأصدقاء والأزواج|Families, friends and couples
Conseils, idées de voyages, guides pratiques et inspirations pour découvrir le Maroc autrement.|نصائح وأفكار وأدلة عملية لاكتشاف المغرب بطريقة مختلفة.|Tips, ideas and practical guides to discover Morocco differently.
Tous les articles|جميع المقالات|All articles
Aucun article trouvé.|لم نجد أي مقال.|No articles found.
Recevez nos nouveaux articles, idées de voyages et bons plans.|توصّل بجديد المقالات وأفكار الرحلات والعروض.|Get our latest articles, travel ideas and offers.
Histoire|القصة|Story
Découvrez l’histoire d’Orion Voyage, notre passion du voyage et ce qui nous anime chaque jour.|تعرّف على قصة أوريون فوياج وشغفنا بالسفر وما يدفعنا كل يوم.|Discover Orion Voyage’s story, our passion for travel and what drives us each day.
Orion Voyage organise des voyages et des expériences à travers le Maroc.|تنظّم أوريون فوياج رحلات وتجارب في أنحاء المغرب.|Orion Voyage organises trips and experiences across Morocco.
Faire découvrir le Maroc autrement, avec des expériences accessibles et authentiques.|التعريف بالمغرب من خلال تجارب أصيلة ومتاحة للجميع.|Show Morocco in a different way through authentic, accessible experiences.
Organiser des voyages mêlant découverte, détente, culture et aventure.|تنظيم رحلات تجمع الاكتشاف والاسترخاء والثقافة والمغامرة.|Organise trips that combine discovery, relaxation, culture and adventure.
Respect, convivialité, qualité et passion du voyage.|الاحترام وروح الودّ والجودة والشغف بالسفر.|Respect, friendliness, quality and a passion for travel.
Au Maroc|في المغرب|In Morocco
Nous appeler|اتصل بنا|Call us
Nous écrire|راسلنا|Write to us
Téléphone|الهاتف|Phone
E-mail|البريد الإلكتروني|Email
À configurer|غير متاح حالياً|Currently unavailable
Via le formulaire|عبر نموذج التواصل|Via the contact form
Discuter avec nous|تحدّث معنا|Chat with us
Contact direct avec notre équipe|تواصل مباشر مع فريقنا|Direct contact with our team
Notre équipe est là pour vous répondre et vous accompagner dans votre projet de voyage.|فريقنا هنا للإجابة عن أسئلتك ومساعدتك على التخطيط لرحلتك.|Our team answers your questions and helps you plan your trip.
Vous préférez un échange direct ? Choisissez le moyen qui vous convient.|تفضّل التواصل المباشر؟ اختر الطريقة التي تناسبك.|Prefer to speak directly? Choose the channel that suits you.
Le chat WhatsApp est momentanément indisponible.|التواصل عبر واتساب غير متاح مؤقتاً.|WhatsApp chat is temporarily unavailable.
Votre demande peut être envoyée via le formulaire de contact.|يمكنك إرسال طلبك عبر نموذج التواصل.|You can send your request through the contact form.
Infos pratiques|معلومات عملية|Practical information
Voir tous les articles|شاهد جميع المقالات|See all articles
Aller au contenu|انتقل إلى المحتوى|Skip to content
Orion Voyage|أوريون فوياج|Orion Voyage
Orion Voyage ?|أوريون فوياج؟|Orion Voyage?
Orion Voyage, accueil|أوريون فوياج، الرئيسية|Orion Voyage, home
Orion Voyage — الرئيسية|أوريون فوياج — الرئيسية|Orion Voyage — Home
Notre histoire|قصتنا|Our story
Voir notre histoire|اقرأ قصتنا|Read our story
Une équipe passionnée de voyage et de découverte du Maroc, avec une mission simple : vous faire vivre des expériences uniques, authentiques et accessibles.|فريق شغوف بالسفر واكتشاف المغرب، نسعى إلى تقديم تجارب مميّزة وأصيلة ومتاحة للجميع.|A team passionate about travel and discovering Morocco, with a simple mission: to give you distinctive, authentic and accessible experiences.
Avis|آراء المسافرين|Reviews
Atlas|الأطلس|Atlas
Casablanca – Rabat, Maroc|الدار البيضاء – الرباط، المغرب|Casablanca – Rabat, Morocco
Besoin d’aide ?|تحتاج إلى المساعدة؟|Need help?
Menu|القائمة|Menu
Langue|اللغة|Language
Favori|المفضّلة|Favourite
Instagram|إنستغرام|Instagram
Facebook — lien à configurer|فيسبوك — الرابط غير متاح|Facebook — link unavailable
YouTube — lien à configurer|يوتيوب — الرابط غير متاح|YouTube — link unavailable
TikTok — lien à configurer|تيك توك — الرابط غير متاح|TikTok — link unavailable
Destinations|الوجهات|Destinations
Voyage organisé|رحلة منظّمة|Organised trip
Nature & Randonnée|الطبيعة والمشي الجبلي|Nature and hiking
Culture & Patrimoine|الثقافة والتراث|Culture and heritage
Nature & découverte|الطبيعة والاكتشاف|Nature and discovery
En famille|عائلي|Family
Désert|الصحراء|Desert
Côte Atlantique|الساحل الأطلسي|Atlantic coast
Villes impériales|المدن الإمبراطورية|Imperial cities
Nord|الشمال|North
Le Maroc vous attend…|المغرب في انتظارك…|Morocco awaits…
Toutes les régions|جميع المناطق|All regions
Tous les types|جميع الأنواع|All types
Budget maximum|أقصى ميزانية|Maximum budget
Trier|رتّب|Sort
Inspiration voyage|أفكار للسفر|Travel inspiration
Illustration assistance|صورة توضيحية للمساعدة|Assistance illustration
Illustration voyage Orion|صورة توضيحية لرحلات أوريون|Orion trip illustration
Illustration transport|صورة توضيحية للنقل|Transport illustration
Illustration voyage de groupe|صورة توضيحية لرحلة جماعية|Group trip illustration
Illustration hébergement|صورة توضيحية للإقامة|Accommodation illustration
فضاء المسافر ORION VOYAGE|فضاء المسافر لدى أوريون فوياج|Traveller account at Orion Voyage
Google|غوغل|Google
Facebook|فيسبوك|Facebook
Contact|تواصل معنا|Contact
Une question, une réservation ou un conseil pour votre prochain voyage ? Notre équipe est à votre écoute sur WhatsApp.|هل لديك سؤال أو ترغب في الحجز أو تحتاج إلى نصيحة بشأن رحلتك القادمة؟ فريقنا متاح عبر واتساب.|Have a question, a booking request or need advice for your next trip? Our team can help on WhatsApp.
Échangez avec notre équipe|تحدّث مع فريقنا|Talk to our team
Exemple de conversation|مثال على محادثة|Example conversation
Bonjour 👋|مرحباً 👋|Hello 👋
Je souhaite avoir des informations sur vos prochains voyages.|أرغب في معرفة المزيد عن رحلاتكم القادمة.|I’d like some information about your upcoming trips.
Bonjour et bienvenue chez Orion Voyage !|مرحباً بك لدى أوريون فوياج!|Hello and welcome to Orion Voyage!
Avec plaisir, quel voyage vous intéresse ?|بكل سرور، ما الرحلة التي تهمّك؟|Of course. Which trip interests you?
Exemple|مثال|Example
Échange direct|تواصل مباشر|Talk to us directly
Posez vos questions directement à notre équipe.|اطرح أسئلتك مباشرة على فريقنا.|Ask our team directly.
Réservation facile|حجز سهل|Easy booking
Choisissez votre voyage et contactez notre équipe.|اختر رحلتك وتواصل مع فريقنا.|Choose your trip and contact our team.
Des conseils adaptés à vos envies et à votre budget.|نصائح تناسب رغباتك وميزانيتك.|Advice to suit your interests and budget.
Cliquez sur le bouton pour discuter directement avec notre équipe sur WhatsApp.|اضغط على الزر للتحدث مباشرة مع فريقنا عبر واتساب.|Use the button to chat with our team on WhatsApp.
Coordonnées à confirmer|بيانات الاتصال قيد التأكيد|Contact details to be confirmed
Nos villes de départ|مدن الانطلاق|Our departure cities
Casablanca – Rabat|الدار البيضاء – الرباط|Casablanca – Rabat
Comment réserver un voyage ?|كيف أحجز رحلة؟|How do I book a trip?
Choisissez votre voyage, puis utilisez le formulaire de réservation. Notre équipe confirme les disponibilités et les modalités de réservation.|اختر رحلتك ثم املأ نموذج الحجز. يؤكّد فريقنا توفر الأماكن وشروط الحجز.|Choose a trip and fill out the booking form. Our team will confirm availability and booking terms.
Quels sont les modes de paiement ?|ما طرق الدفع؟|What payment methods are available?
Les modalités de paiement vous sont communiquées par notre équipe avant la confirmation de votre réservation.|يخبرك فريقنا بطرق الدفع قبل تأكيد حجزك.|Our team will explain how to pay before confirming your booking.
Puis-je voyager en famille ?|هل يمكنني السفر مع عائلتي؟|Can I travel with my family?
Les conditions et les activités adaptées aux familles sont précisées dans le programme de chaque voyage.|تجد شروط الرحلة والأنشطة المناسبة للعائلات في برنامج كل رحلة.|Each itinerary explains the terms and which activities suit families.
Voir toutes les questions|اطّلع على كل الأسئلة|See all questions
Illustration d'une conversation WhatsApp|صورة توضيحية لمحادثة عبر واتساب|Illustration of a WhatsApp conversation
Informations fiables|معلومات موثوقة|Reliable information
Sur les programmes confirmés|عن البرامج المؤكّدة|For confirmed itineraries
Équipe à votre écoute|فريق يستمع إليك|A team ready to listen
Réservations|الحجوزات|Bookings
Selon les disponibilités|حسب الأماكن المتاحة|Subject to availability
Convivialité|أجواء ودّية|Friendly atmosphere
Écrivez votre question ici…|اكتب سؤالك هنا…|Write your question here…
Navigation principale|التنقّل الرئيسي|Main navigation
L’équipe Orion Voyage est à votre écoute et vous accompagne dans votre projet de voyage.|فريق أوريون فوياج يستمع إليك ويساعدك على التخطيط لرحلتك.|The Orion Voyage team is here to help you plan your trip.
Échangez directement avec notre équipe.|تحدّث مباشرة مع فريقنا.|Speak directly with our team.
Envoyez-nous votre demande.|أرسل إلينا طلبك.|Send us your request.
Retrouvez les réponses utiles.|اعثر على الإجابات التي تحتاج إليها.|Find the answers you need.
Voyagez l’esprit tranquille.|سافر وأنت مطمئن.|Travel with peace of mind.
Orion Voyage, à vos côtés.|أوريون فوياج، بجانبك.|Orion Voyage, by your side.
Journal Orion|مدوّنة أوريون|Orion journal
Articles à découvrir|مقالات تستحق القراءة|Articles to explore
Aucun article publié à cette adresse.|لا يوجد مقال منشور على هذا العنوان.|There is no article at this address.
Bonjour Orion Voyage, ma demande porte la référence|مرحباً أوريون فوياج، هذا مرجع طلبي|Hello Orion Voyage, my request reference is
Aucun envoi en mode aperçu.|لا يمكن إرسال الطلب في وضع المعاينة.|Requests cannot be sent in preview mode.
Ce voyage est indisponible.|هذه الرحلة غير متاحة.|This trip is unavailable.
Horaires, lieu de rendez-vous, niveau de difficulté, prestations et conditions d’annulation seront confirmés par notre équipe.|سيؤكّد فريقنا المواعيد ونقطة اللقاء ومستوى الصعوبة والخدمات وشروط الإلغاء.|Our team will confirm the times, meeting point, difficulty, services and cancellation terms.
Agrandir la photo|كبّر الصورة|Enlarge photo
WhatsApp|واتساب|WhatsApp
Diminuer|أنقص العدد|Decrease
Augmenter|زد العدد|Increase
Des précisions ou demandes particulières…|تفاصيل أو طلبات خاصة…|Any details or special requests…
l’aventure vous attend il suffit de sortir|المغامرة بانتظارك|Adventure awaits
Ce voyage n’est pas disponible.|هذه الرحلة غير متاحة.|This trip is unavailable.
Discuter avec Orion|تحدّث مع أوريون|Chat with Orion
`.trim().split('\n').map(line => {
        const [source, ar, en] = line.split('|');
        return [source, { ar, en }];
    }));

    const localMoney = (amount, language) => {
        // The observer also sees previously formatted English prices.
        const compact = amount.replace(/\s/g, '');
        const number = Number(/^\d{1,3}(?:,\d{3})+$/.test(compact)
            ? compact.replace(/,/g, '') : compact.replace(',', '.'));
        return number.toLocaleString(language === 'ar' ? 'ar-MA' : 'en-GB') + (language === 'ar' ? ' درهم' : ' MAD');
    };

    window.orionText = function (value, language = document.documentElement.lang) {
        if (language === 'fr' || !value) return value;
        const text = value.trim();
        const arrow = /\s*[→›]$/.exec(text)?.[0] || '';
        const translated = phrases.get(arrow ? text.slice(0, -arrow.length) : text)?.[language];
        if (translated) return value.replace(text, translated + (language === 'ar' ? arrow.replace('→','←') : arrow));
        if (text.startsWith('› ')) {
            return text.split(' › ').map(part => part.startsWith('› ') ? '› ' + orionText(part.slice(2), language)
                : orionText(part, language)).join(' › ');
        }
        const copyright = /^© (\d+) Orion Voyage\. (?:Tous droits réservés\.|جميع الحقوق محفوظة\.)$/.exec(text);
        if (copyright) return value.replace(text, language === 'ar'
            ? '© ' + copyright[1] + ' أوريون فوياج. جميع الحقوق محفوظة.'
            : '© ' + copyright[1] + ' Orion Voyage. All rights reserved.');
        const money = /^(Maximum\s*:\s*|[≤≥<>]\s*)?([\d\s\u202F]+(?:,\d+)?)\s+(?:Dhs?|MAD)$/i.exec(text);
        if (money) {
            const prefix = money[1]?.startsWith('Maximum')
                ? (language === 'ar' ? 'الحد الأقصى: ' : 'Maximum: ') : (money[1] || '');
            return value.replace(text, prefix + localMoney(money[2], language));
        }
        const estimate = /^Tarif indicatif ([\d\s\u202F]+(?:,\d+)?) DH\. Le tarif définitif et les disponibilités seront communiqués par notre équipe\.$/.exec(text);
        if (estimate) {
            const amount = localMoney(estimate[1], language);
            return language === 'ar'
                ? 'السعر التقديري ' + amount + '. سيؤكّد فريقنا السعر النهائي والأماكن المتاحة.'
                : 'Indicative price: ' + amount + '. Our team will confirm the final price and availability.';
        }
        const departure = /^Départ (.+)\.$/.exec(text);
        if (departure) return (language === 'ar' ? 'الانطلاق من ' : 'Departure from ') + departure[1] + '.';
        const travelers = /^(\d+) voyageurs?$/.exec(text);
        if (travelers) return language === 'ar' ? travelers[1] + ' مسافر' : travelers[1] + (travelers[1] === '1' ? ' traveller' : ' travellers');
        const questions = /^(\d+) questions?$/.exec(text);
        if (questions) return language === 'ar' ? questions[1] + ' سؤال' : text;
        const day = /^Jour (\d+)$/.exec(text);
        if (day) return language === 'ar' ? 'اليوم ' + day[1] : 'Day ' + day[1];
        const duration = /^(\d+) (jour|jours|nuit|nuits|nuit\(s\))(?: \/ (\d+) (jour|jours|nuit|nuits|nuit\(s\)))?$/.exec(text);
        if (duration) {
            const unit = (count, type) => {
                const day = type.startsWith('jour');
                if (language !== 'ar') return count + ' ' + (day ? 'day' : 'night') + (count === '1' ? '' : 's');
                if (count === '1') return day ? 'يوم واحد' : 'ليلة واحدة';
                if (count === '2') return day ? 'يومان' : 'ليلتان';
                const plural = +count >= 3 && +count <= 10;
                return count + ' ' + (day ? (plural ? 'أيام' : 'يوم') : (plural ? 'ليالٍ' : 'ليلة'));
            };
            return unit(duration[1],duration[2]) + (duration[3] ? ' / ' + unit(duration[3],duration[4]) : '');
        }
        const results = /^(\d+) résultats?$/.exec(text);
        if (results) return language === 'ar' ? results[1] + (+results[1] >= 3 && +results[1] <= 10 ? ' نتائج' : ' نتيجة') : results[1] + (results[1] === '1' ? ' result' : ' results');
        const contact = /^Découvrez (.+)$/.exec(text);
        if (contact) return (language === 'ar' ? 'اكتشف ' : 'Discover ') + orionText(contact[1], language);
        return value;
    };

    window.orionTranslate = function (root) {
        if (!root || document.documentElement.lang === 'fr') return;
        for (const option of root.querySelectorAll('option:not([value])')) option.value = option.value;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
        while (walker.nextNode()) {
            const node = walker.currentNode;
            if (node.parentElement?.closest('svg, script, style, [translate="no"]')) continue;
            const translation = orionText(node.data);
            if (translation !== node.data) node.data = translation;
        }
        const attributes = ['placeholder','aria-label','title','alt','data-open-label','data-close-label'];
        for (const item of root.querySelectorAll(attributes.map(attribute => '[' + attribute + ']').join(','))) {
            if (item.closest('[translate="no"]')) continue;
            for (const attribute of attributes) {
                if (item.hasAttribute(attribute)) {
                    const original = item.getAttribute(attribute);
                    const translation = orionText(original);
                    if (translation !== original) item.setAttribute(attribute, translation);
                }
            }
        }
    };
})();
