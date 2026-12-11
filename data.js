/* =========================================================================
   BARBERLY — كل البيانات اللي بتتعدل في مكان واحد
   All the data you may want to change lives in this one file.

   1) SHOP      اسم المحل، الوصف، العنوان، التليفون، المواعيد
                shop name, tagline, address, phone, opening hours
   2) BARBERS   الحلاقة: الاسم، اللقب، أيام الشغل (0 = الأحد … 5 = الجمعة)
                barbers: name, title, working days (0 = Sunday … 5 = Friday)
   3) SERVICES  الخدمات: الاسم، الوصف، السعر، المدة بالدقايق
                services: name, description, price, duration in minutes
   4) REVIEWS   التقييمات التجريبية اللي بتظهر قبل تقييمات العملاء
                seeded reviews shown before customers' own reviews

   عدّل هنا واحفظ — مفيش build ولا npm. Edit here, save, reload. No build step.
   ========================================================================= */

var SHOP = {
  name: "BARBERLY",
  tagline: {
    ar: "احجز حلاقتك من الموبايل، وادخل على ميعادك.",
    en: "Book your cut from your phone and walk in on time."
  },
  address: {
    ar: "شارع التحرير، الدقي، الجيزة",
    en: "El Tahrir St, Dokki, Giza"
  },
  phone: "01000000000",
  hours: {
    ar: "يومياً ١٠ص – ١٠م · الجمعة من ٢م",
    en: "Daily 10am – 10pm · Friday from 2pm"
  },
  openMin: 10 * 60,
  closeMin: 22 * 60,
  fridayOpenMin: 14 * 60,
  slotMin: 30
};

/* days: 0 = Sunday ... 5 = Friday ... 6 = Saturday */
var BARBERS = [
  {
    id: "hassan",
    name: { ar: "حسن سيد", en: "Hassan Sayed" },
    title: { ar: "حلاق رئيسي · ٩ سنين خبرة", en: "Master barber · 9 years" },
    initials: { ar: "ح", en: "H" },
    color: "#e8b35a",
    rating: 4.9,
    cuts: 1240,
    days: [0, 1, 2, 3, 4, 6]
  },
  {
    id: "karim",
    name: { ar: "كريم فتحي", en: "Karim Fathy" },
    title: { ar: "متخصص فيد وتدرج", en: "Fades and tapers" },
    initials: { ar: "ك", en: "K" },
    color: "#9ec9a6",
    rating: 4.8,
    cuts: 860,
    days: [0, 1, 3, 4, 6]
  },
  {
    id: "mostafa",
    name: { ar: "مصطفى عادل", en: "Mostafa Adel" },
    title: { ar: "دقن وتشذيب كلاسيك", en: "Beards and classic cuts" },
    initials: { ar: "م", en: "M" },
    color: "#d9a0a0",
    rating: 4.7,
    cuts: 610,
    days: [1, 2, 3, 4, 6]
  },
  {
    id: "yousef",
    name: { ar: "يوسف طارق", en: "Yousef Tarek" },
    title: { ar: "أطفال وتصفيف", en: "Kids and styling" },
    initials: { ar: "ي", en: "Y" },
    color: "#a9b8e0",
    rating: 4.8,
    cuts: 430,
    days: [0, 2, 3, 5, 6]
  }
];

var SERVICES = [
  {
    id: "cut",
    name: { ar: "حلاقة شعر", en: "Haircut" },
    desc: { ar: "قص بالمقص والماكينة وتصفيف", en: "Scissor and clipper cut, styled" },
    price: 80,
    mins: 30
  },
  {
    id: "cut_beard",
    name: { ar: "حلاقة + دقن", en: "Haircut + beard" },
    desc: { ar: "الباكدج الكامل: شعر ودقن وتشطيب", en: "The full package: hair, beard, finish" },
    price: 120,
    mins: 45
  },
  {
    id: "beard",
    name: { ar: "تشذيب دقن", en: "Beard trim" },
    desc: { ar: "تحديد وتشذيب بالموس والزيت", en: "Line-up, trim and beard oil" },
    price: 60,
    mins: 20
  },
  {
    id: "kids",
    name: { ar: "حلاقة أطفال", en: "Kids cut" },
    desc: { ar: "لحد ١٢ سنة، من غير دموع", en: "Up to age 12, no tears" },
    price: 70,
    mins: 25
  },
  {
    id: "style",
    name: { ar: "غسيل واستشوار", en: "Wash and style" },
    desc: { ar: "غسيل وتصفيف للخروج", en: "Wash, dry and style" },
    price: 90,
    mins: 30
  },
  {
    id: "color",
    name: { ar: "صبغة شعر", en: "Hair colour" },
    desc: { ar: "لون كامل أو تغطية شيب", en: "Full colour or grey coverage" },
    price: 250,
    mins: 90
  }
];

var REVIEWS = [
  {
    id: "r1",
    name: { ar: "محمود ع.", en: "Mahmoud A." },
    barber: "hassan",
    rating: 5,
    date: "2026-12-06",
    text: {
      ar: "أول مرة أطلع من عند حلاق بالميعاد بالظبط. حسن فهم اللي عايزه من أول كلمة.",
      en: "First time I left a barber exactly on schedule. Hassan got what I wanted from the first sentence."
    }
  },
  {
    id: "r2",
    name: { ar: "أحمد ص.", en: "Ahmed S." },
    barber: "karim",
    rating: 5,
    date: "2026-12-03",
    text: {
      ar: "الفيد طلع نضيف جداً والميعاد كان مظبوط. الحجز من الموبايل وفّر عليّ قعدة ساعة.",
      en: "The fade came out clean and the slot was on time. Booking on the phone saved me an hour of waiting."
    }
  },
  {
    id: "r3",
    name: { ar: "ياسمين م.", en: "Yasmin M." },
    barber: "yousef",
    rating: 5,
    date: "2026-11-29",
    text: {
      ar: "جبت ابني عند يوسف وكان هادي معاه خالص. هنجي تاني أكيد.",
      en: "Took my son to Yousef and he was so patient with him. We will be back."
    }
  },
  {
    id: "r4",
    name: { ar: "عمر ط.", en: "Omar T." },
    barber: "mostafa",
    rating: 4,
    date: "2026-11-22",
    text: {
      ar: "شغل الدقن ممتاز. اتأخر ٥ دقايق بس اعتذر، فمفيش مشكلة.",
      en: "Excellent beard work. Ran five minutes late but apologised, so no problem."
    }
  }
];
