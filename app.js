/* BARBERLY — core: language, storage, routing, bookings and barber views.
   Plain browser JavaScript, no build step, no backend. */
(function () {
  "use strict";

  var LSK = {
    bookings: "barberly.bookings.v1",
    reviews: "barberly.reviews.v1",
    lang: "barberly.lang.v1",
    barberView: "barberly.barberview.v1"
  };

  var T = {
    ar: {
      navHome: "احجز",
      navBookings: "حجوزاتي",
      navBarber: "للدلاق",
      eyebrow: "حلاقة بميعاد",
      lead: "اختار الدلاق والخدمة والميعاد في أربع خطوات، والحجز يظهر عندك في حجوزاتي.",
      hours: "المواعيد",
      address: "العنوان",
      call: "اتصل",
      bookTitle: "احجز ميعادك",
      bookSub: "الخطوة دلوقتي",
      s1: "الدلاق",
      s2: "الخدمة",
      s3: "الميعاد",
      s4: "تأكيد",
      chooseBarber: "اختار الدلاق",
      chooseService: "اختار الخدمة",
      chooseTime: "اختار اليوم والميعاد",
      next: "التالي",
      back: "رجوع",
      confirm: "أكد الحجز",
      noSlots: "مفيش مواعيد فاضية في اليوم ده. جرّب يوم تاني.",
      offDay: "الدلاق مش شغال في اليوم ده.",
      name: "الاسم",
      phone: "رقم الموبايل",
      notes: "ملاحظات (اختياري)",
      namePh: "اسمك",
      phonePh: "01xxxxxxxxx",
      notesPh: "أي حاجة تحب الدلاق يعرفها",
      errName: "اكتب اسمك (حرفين على الأقل).",
      errPhone: "الرقم مش مظبوط. اكتب ١١ رقم زي 01012345678.",
      total: "الإجمالي",
      duration: "المدة",
      min: "دقيقة",
      barberLabel: "الدلاق",
      serviceLabel: "الخدمة",
      whenLabel: "الميعاد",
      doneTitle: "اتحجز يا ",
      doneSub: "الحجز متسجل على الجهاز ده، وهيظهر في حجوزاتي وفي لوحة الدلاق.",
      code: "كود الحجز",
      addCalendar: "أضف للتقويم",
      seeBookings: "شوف حجوزاتي",
      bookAnother: "احجز تاني",
      myBookings: "حجوزاتي",
      myBookingsSub: "الحجوزات المحفوظة على المتصفح ده",
      noBookings: "مفيش حجوزات على الجهاز ده لسه. احجز من الصفحة الأولى.",
      cancelReq: "اطلب إلغاء",
      undoCancel: "رجّع الطلب",
      addReview: "قيّم الحلاقة",
      statusConfirmed: "مؤكد",
      statusCancelRequested: "طلب إلغاء",
      statusCancelled: "ملغي",
      statusCompleted: "خلص",
      statusNoShow: "مجاش",
      barberView: "لوحة الدلاق",
      barberViewSub: "شوف حجوزات اليوم ووافق على طلبات الإلغاء",
      whoAreYou: "انت مين؟",
      today: "النهاردة",
      upcoming: "الجاي",
      todayTotal: "إجمالي النهاردة",
      approve: "وافق على الإلغاء",
      decline: "ارفض",
      complete: "تم الحلاقة",
      noshow: "مجاش",
      noBarberBookings: "مفيش حجوزات للدلاق ده على الجهاز ده. أي حجز يتعمل من المتصفح ده هيظهر هنا.",
      demoBtn: "أضف حجز تجريبي",
      reviewsTitle: "آراء العملاء",
      reviewBtn: "قيّم",
      reviewSend: "ابعت التقييم",
      reviewText: "رأيك",
      reviewPh: "الحلاقة كانت...",
      reviewThanks: "شكراً، تقييمك اتسجل.",
      reviewNeed: "اكتب رأيك الأول.",
      demoNote: "دي نسخة تجريبية من BARBERLY شغالة من غير سيرفر: البيانات والحجوزات محفوظة في المتصفح ده بس. الحجز مش بيوصل للمحل فعلياً.",
      barberNote: "لوحة الدلاق بتقرا الحجوزات اللي اتعملت من المتصفح ده. لو عايز حجوزات حقيقية توصل للدلاق على موبايله، محتاج سيرفر وقاعدة بيانات.",
      reviews: "تقييم",
      cuts: "حلاقة",
      slotTaken: "الميعاد ده اتحجز في نفس اللحظة. اختار ميعاد تاني.",
      copied: "اتنسخ",
      noUpcoming: "مفيش حجوزات جاية.",
      past: "فات",
      closed: "مقفول",
      reviewBy: "على",
      selectFirst: "اختار الأول",
      footNote: "BARBERLY — نسخة ستاتيك على GitHub Pages. مفيش سيرفر: الحجوزات والتقييمات بتتحفظ في متصفح جهازك بس.",
      demoTag: "تجريبي",
      cancelHint: "الإلغاء بيتبعت كطلب للدلاق، ولما يوافق الحجز يبقى ملغي.",
      phoneInvalid: "رقم غير صحيح",
      bookingNotFound: "الحجز مش موجود."
    },
    en: {
      navHome: "Book",
      navBookings: "My bookings",
      navBarber: "Barber",
      eyebrow: "Barbershop, on schedule",
      lead: "Pick your barber, service and slot in four steps. Your booking shows up under My bookings.",
      hours: "Hours",
      address: "Address",
      call: "Call",
      bookTitle: "Book your slot",
      bookSub: "Step now",
      s1: "Barber",
      s2: "Service",
      s3: "Time",
      s4: "Confirm",
      chooseBarber: "Choose a barber",
      chooseService: "Choose a service",
      chooseTime: "Choose a day and time",
      next: "Next",
      back: "Back",
      confirm: "Confirm booking",
      noSlots: "No open slots that day. Try another day.",
      offDay: "This barber is off that day.",
      name: "Name",
      phone: "Mobile number",
      notes: "Notes (optional)",
      namePh: "Your name",
      phonePh: "01xxxxxxxxx",
      notesPh: "Anything the barber should know",
      errName: "Enter your name (at least two letters).",
      errPhone: "That number looks off. Use 11 digits, e.g. 01012345678.",
      total: "Total",
      duration: "Duration",
      min: "min",
      barberLabel: "Barber",
      serviceLabel: "Service",
      whenLabel: "Time",
      doneTitle: "You are booked, ",
      doneSub: "The booking is saved on this device and shows in My bookings and on the barber board.",
      code: "Booking code",
      addCalendar: "Add to calendar",
      seeBookings: "See my bookings",
      bookAnother: "Book another",
      myBookings: "My bookings",
      myBookingsSub: "Bookings saved in this browser",
      noBookings: "No bookings on this device yet. Book from the first page.",
      cancelReq: "Request cancellation",
      undoCancel: "Withdraw request",
      addReview: "Leave a review",
      statusConfirmed: "Confirmed",
      statusCancelRequested: "Cancellation requested",
      statusCancelled: "Cancelled",
      statusCompleted: "Completed",
      statusNoShow: "No-show",
      barberView: "Barber dashboard",
      barberViewSub: "Today's bookings and cancellation requests",
      whoAreYou: "Who are you?",
      today: "Today",
      upcoming: "Upcoming",
      todayTotal: "Today's total",
      approve: "Approve cancellation",
      decline: "Decline",
      complete: "Mark done",
      noshow: "No-show",
      noBarberBookings: "No bookings for this barber on this device. Anything booked in this browser shows here.",
      demoBtn: "Add a demo booking",
      reviewsTitle: "Reviews",
      reviewBtn: "Review",
      reviewSend: "Post review",
      reviewText: "Your review",
      reviewPh: "The cut was...",
      reviewThanks: "Thanks, your review is saved.",
      reviewNeed: "Write your review first.",
      demoNote: "This is a demo build of BARBERLY with no server: data and bookings live in this browser only. A booking does not reach the shop for real.",
      barberNote: "The barber board reads bookings made in this browser. Real bookings reaching a barber's own phone need a server and a database.",
      reviews: "reviews",
      cuts: "cuts",
      slotTaken: "That slot was just taken. Pick another time.",
      copied: "Copied",
      noUpcoming: "No upcoming bookings.",
      past: "past",
      closed: "Closed",
      reviewBy: "on",
      selectFirst: "Pick first",
      footNote: "BARBERLY — static build on GitHub Pages. No server: bookings and reviews are saved in your own browser.",
      demoTag: "demo",
      cancelHint: "Cancelling sends a request to the barber; once approved the booking is cancelled.",
      phoneInvalid: "Invalid number",
      bookingNotFound: "Booking not found."
    }
  };

  var state = {
    route: "home",
    step: 1,
    barberId: null,
    serviceId: null,
    date: null,
    time: null,
    name: "",
    phone: "",
    notes: "",
    lastBooking: null,
    barberViewId: null,
    reviewRating: 0,
    reviewBarber: null
  };

  /* ---------- language ---------- */

  var lang = localStorage.getItem(LSK.lang) || "ar";
  if (lang !== "ar" && lang !== "en") lang = "ar";

  function t(k) {
    return (T[lang] && T[lang][k]) || (T.ar[k] || k);
  }

  function L(o) {
    if (!o) return "";
    return o[lang] || o.ar || o.en || "";
  }

  function money(n) {
    return lang === "ar" ? n + " ج.م" : n + " EGP";
  }

  function locale() {
    return lang === "ar" ? "ar-EG-u-nu-latn" : "en-GB";
  }

  /* ---------- dates ---------- */

  function pad2(n) { return (n < 10 ? "0" : "") + n; }

  function isoOf(d) {
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }

  function parseISO(s) {
    var p = String(s).split("-");
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }

  function addDays(d, n) {
    var x = new Date(d.getTime());
    x.setDate(x.getDate() + n);
    return x;
  }

  function toMin(hhmm) {
    var p = String(hhmm).split(":");
    return Number(p[0]) * 60 + Number(p[1]);
  }

  function hhmm(min) {
    return pad2(Math.floor(min / 60)) + ":" + pad2(min % 60);
  }

  function fmtWeekday(iso) {
    return new Intl.DateTimeFormat(locale(), { weekday: "short" }).format(parseISO(iso));
  }

  function fmtDayNum(iso) {
    return new Intl.DateTimeFormat(locale(), { day: "numeric" }).format(parseISO(iso));
  }

  function fmtMonth(iso) {
    return new Intl.DateTimeFormat(locale(), { month: "short" }).format(parseISO(iso));
  }

  function fmtDateLong(iso) {
    return new Intl.DateTimeFormat(locale(), {
      weekday: "long", day: "numeric", month: "long"
    }).format(parseISO(iso));
  }

  function fmtTime(hhmmStr) {
    var m = toMin(hhmmStr);
    var h = Math.floor(m / 60), mm = m % 60;
    if (lang === "ar") {
      var h12 = h % 12; if (h12 === 0) h12 = 12;
      return h12 + ":" + pad2(mm) + " " + (h < 12 ? "ص" : "م");
    }
    var hh = h % 12; if (hh === 0) hh = 12;
    return hh + ":" + pad2(mm) + " " + (h < 12 ? "AM" : "PM");
  }

  /* ---------- storage ---------- */

  function readJSON(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v == null ? fallback : v;
    } catch (e) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  function getBookings() { return readJSON(LSK.bookings, []); }
  function setBookings(list) { writeJSON(LSK.bookings, list); }

  function getLocalReviews() { return readJSON(LSK.reviews, []); }
  function setLocalReviews(list) { writeJSON(LSK.reviews, list); }

  function allReviews() {
    var local = getLocalReviews();
    return local.concat(REVIEWS.slice()).sort(function (a, b) {
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
  }

  /* ---------- data layer ----------
     Every read and write of bookings and reviews goes through Store below.
     Today it is localStorage. To move to a real API later, replace each method
     body with a fetch() call to the same method name (and await it); the UI
     keeps calling Store.* and does not change. */

  var Store = {
    listBookings: function () { return getBookings(); },
    getBooking: function (id) {
      var list = getBookings();
      for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i];
      return null;
    },
    createBooking: function (booking) {
      var list = getBookings();
      list.push(booking);
      setBookings(list);
      return booking;
    },
    updateBooking: function (id, patch) {
      var list = getBookings();
      for (var i = 0; i < list.length; i++) {
        if (list[i].id !== id) continue;
        for (var k in patch) if (Object.prototype.hasOwnProperty.call(patch, k)) list[i][k] = patch[k];
        setBookings(list);
        return list[i];
      }
      return null;
    },
    listReviews: function () { return allReviews(); },
    createReview: function (review) {
      var local = getLocalReviews();
      local.push(review);
      setLocalReviews(local);
      return review;
    }
  };

  function barberById(id) {
    for (var i = 0; i < BARBERS.length; i++) if (BARBERS[i].id === id) return BARBERS[i];
    return null;
  }

  function serviceById(id) {
    for (var i = 0; i < SERVICES.length; i++) if (SERVICES[i].id === id) return SERVICES[i];
    return null;
  }

  function newCode() {
    var chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    var out = "";
    for (var i = 0; i < 6; i++) out += chars.charAt(Math.floor(Math.random() * chars.length));
    return "BR-" + out;
  }

  function uid() {
    return "b" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  /* ---------- availability ---------- */

  function overlaps(aStart, aEnd, bStart, bEnd) {
    return aStart < bEnd && bStart < aEnd;
  }

  function openMinFor(iso) {
    var wd = parseISO(iso).getDay();
    return wd === 5 ? SHOP.fridayOpenMin : SHOP.openMin;
  }

  function slotsFor(iso, barberId, serviceId) {
    var svc = serviceById(serviceId) || { mins: 30 };
    var barber = barberById(barberId);
    var wd = parseISO(iso).getDay();
    var open = openMinFor(iso);
    var close = SHOP.closeMin;
    var now = new Date();
    var isToday = iso === isoOf(now);
    var nowMin = now.getHours() * 60 + now.getMinutes();
    var list = getBookings();
    var out = [];

    for (var m = open; m + svc.mins <= close; m += SHOP.slotMin) {
      var free = true;
      if (barber && barber.days.indexOf(wd) === -1) free = false;
      if (isToday && m < nowMin + 30) free = false;
      if (free) {
        for (var i = 0; i < list.length; i++) {
          var b = list[i];
          if (b.barberId !== barberId || b.date !== iso) continue;
          if (b.status === "cancelled" || b.status === "no_show") continue;
          var bStart = toMin(b.time);
          var bEnd = bStart + (b.mins || 30);
          if (overlaps(m, m + svc.mins, bStart, bEnd)) { free = false; break; }
        }
      }
      out.push({ time: hhmm(m), free: free });
    }
    return out;
  }

  function barberWorksThatDay(barberId, iso) {
    var barber = barberById(barberId);
    if (!barber) return false;
    return barber.days.indexOf(parseISO(iso).getDay()) !== -1;
  }

  /* ---------- toast ---------- */

  var toastTimer = null;
  function toast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("on");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("on"); }, 2600);
  }

  /* ---------- routing ---------- */

  function navigate(route) {
    if (route !== "home" && route !== "bookings" && route !== "barber") route = "home";
    state.route = route;
    if (location.hash !== "#/" + route) {
      location.hash = "#/" + route;
    } else {
      render();
    }
    window.scrollTo(0, 0);
  }

  function routeFromHash() {
    var h = String(location.hash || "").replace(/^#\/?/, "");
    if (h === "bookings" || h === "barber") return h;
    return "home";
  }

  function setLang(next) {
    lang = next === "en" ? "en" : "ar";
    localStorage.setItem(LSK.lang, lang);
    applyChrome();
    render();
  }

  function applyChrome() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var lb = document.getElementById("langBtn");
    if (lb) lb.textContent = lang === "ar" ? "EN" : "عربي";
    var nav = document.getElementById("nav");
    if (nav) {
      var map = { home: t("navHome"), bookings: t("navBookings"), barber: t("navBarber") };
      var links = nav.querySelectorAll("a");
      for (var i = 0; i < links.length; i++) {
        var r = links[i].getAttribute("data-route");
        links[i].textContent = map[r] || r;
        links[i].className = state.route === r ? "on" : "";
      }
    }
    var fn = document.getElementById("footNote");
    if (fn) fn.textContent = t("footNote");
    document.title = lang === "ar" ? "BARBERLY — احجز حلاقتك" : "BARBERLY — Book your cut";
  }

  /* ---------- status chip ---------- */

  function statusLabel(s) {
    var map = {
      confirmed: "statusConfirmed",
      cancel_requested: "statusCancelRequested",
      cancelled: "statusCancelled",
      completed: "statusCompleted",
      no_show: "statusNoShow"
    };
    return t(map[s] || "statusConfirmed");
  }

  function statusChip(s) {
    return '<span class="status st-' + s + '">' + statusLabel(s) + "</span>";
  }

  /* ---------- calendar file ---------- */

  function icsText(b) {
    var svc = serviceById(b.serviceId) || { name: { ar: "", en: "" }, mins: 30 };
    var barber = barberById(b.barberId) || { name: { ar: "", en: "" } };
    var d = parseISO(b.date);
    var startMin = toMin(b.time);
    var start = new Date(d.getFullYear(), d.getMonth(), d.getDate(), Math.floor(startMin / 60), startMin % 60, 0);
    var end = new Date(start.getTime() + (b.mins || 30) * 60000);

    function stamp(dt) {
      return dt.getFullYear() + pad2(dt.getMonth() + 1) + pad2(dt.getDate()) +
        "T" + pad2(dt.getHours()) + pad2(dt.getMinutes()) + "00";
    }
    var lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//BARBERLY//Booking//EN",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      "UID:" + b.id + "@barberly",
      "DTSTAMP:" + stamp(new Date()),
      "DTSTART:" + stamp(start),
      "DTEND:" + stamp(end),
      "SUMMARY:BARBERLY - " + L(svc.name) + " (" + L(barber.name) + ")",
      "DESCRIPTION:" + t("code") + ": " + b.code,
      "LOCATION:" + L(SHOP.address),
      "END:VEVENT",
      "END:VCALENDAR"
    ];
    return lines.join("\r\n");
  }

  function downloadICS(b) {
    var blob = new Blob([icsText(b)], { type: "text/calendar;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "barberly-" + b.code + ".ics";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }

  /* ---------- booking cards ---------- */

  function bookingCard(b, opts) {
    opts = opts || {};
    var barber = barberById(b.barberId);
    var svc = serviceById(b.serviceId);
    var past = parseISO(b.date) < parseISO(isoOf(new Date())) ||
      (b.date === isoOf(new Date()) && toMin(b.time) + (b.mins || 30) < (new Date().getHours() * 60 + new Date().getMinutes()));
    var html = '<article class="booking">';
    html += '<div class="booking-top"><div>';
    html += '<div class="who">' + (barber ? L(barber.name) : "?") + "</div>";
    html += '<div class="what">' + (svc ? L(svc.name) : "?") + " · " + money(b.price) + "</div>";
    html += "</div>" + statusChip(b.status) + "</div>";
    html += '<div class="when">' + fmtDateLong(b.date) + " · " + fmtTime(b.time) + "</div>";
    html += '<div class="meta">' + t("code") + ": " + b.code + " · " + b.name + "</div>";
    if (b.notes) html += '<div class="meta">' + b.notes + "</div>";
    html += '<div class="foot">';
    if (opts.customer) {
      if (b.status === "confirmed" && !past) {
        html += '<button class="btn small ghost" data-action="cancel-request" data-id="' + b.id + '">' + t("cancelReq") + "</button>";
      }
      if (b.status === "cancel_requested") {
        html += '<button class="btn small ghost" data-action="cancel-undo" data-id="' + b.id + '">' + t("undoCancel") + "</button>";
      }
      if (b.status === "completed") {
        html += '<button class="btn small ghost" data-action="open-review" data-id="' + b.id + '">' + t("addReview") + "</button>";
      }
      html += '<button class="btn small ghost" data-action="ics" data-id="' + b.id + '">' + t("addCalendar") + "</button>";
    }
    if (opts.barber) {
      if (b.status === "cancel_requested") {
        html += '<button class="btn small primary" data-action="barber-approve" data-id="' + b.id + '">' + t("approve") + "</button>";
        html += '<button class="btn small ghost" data-action="barber-decline" data-id="' + b.id + '">' + t("decline") + "</button>";
      }
      if (b.status === "confirmed") {
        html += '<button class="btn small ghost" data-action="barber-complete" data-id="' + b.id + '">' + t("complete") + "</button>";
        html += '<button class="btn small ghost danger" data-action="barber-noshow" data-id="' + b.id + '">' + t("noshow") + "</button>";
      }
    }
    html += "</div></article>";
    return html;
  }

  /* ---------- views ---------- */

  function renderBookings() {
    var list = getBookings().slice().sort(function (a, b) {
      var x = a.date + a.time, y = b.date + b.time;
      return x < y ? -1 : x > y ? 1 : 0;
    });
    var html = '<section class="hero" style="padding-top:22px"><p class="eyebrow">' + SHOP.name + "</p>";
    html += "<h1>" + t("myBookings") + "</h1>";
    html += '<p class="lead">' + t("myBookingsSub") + "</p></section>";
    html += '<p class="note">' + t("demoNote") + "</p>";
    if (!list.length) {
      html += '<div class="empty" style="margin-top:14px">' + t("noBookings") + "</div>";
      html += '<div class="actions" style="margin-top:14px"><button class="btn primary" data-action="nav" data-route="home">' + t("navHome") + "</button></div>";
    } else {
      html += '<div style="margin-top:14px">';
      for (var i = 0; i < list.length; i++) html += bookingCard(list[i], { customer: true });
      html += "</div>";
      html += '<p class="note">' + t("cancelHint") + "</p>";
    }
    return html;
  }

  function renderBarber() {
    var id = state.barberViewId || localStorage.getItem(LSK.barberView) || BARBERS[0].id;
    state.barberViewId = id;
    var barber = barberById(id) || BARBERS[0];
    var today = isoOf(new Date());
    var list = getBookings().filter(function (b) { return b.barberId === barber.id; });
    var todays = list.filter(function (b) { return b.date === today && b.status !== "cancelled" && b.status !== "no_show"; });
    var upcoming = list.filter(function (b) { return b.date > today && b.status !== "cancelled" && b.status !== "no_show"; });
    var requests = list.filter(function (b) { return b.status === "cancel_requested"; });
    var revenue = 0;
    for (var i = 0; i < todays.length; i++) if (todays[i].status === "confirmed" || todays[i].status === "completed") revenue += todays[i].price;

    var html = '<section class="hero" style="padding-top:22px"><p class="eyebrow">' + SHOP.name + "</p>";
    html += "<h1>" + t("barberView") + "</h1>";
    html += '<p class="lead">' + t("barberViewSub") + "</p></section>";

    html += '<div class="card"><div class="card-head"><h2>' + t("whoAreYou") + '</h2></div><div>';
    for (var j = 0; j < BARBERS.length; j++) {
      var bb = BARBERS[j];
      html += '<button class="pick' + (bb.id === barber.id ? " sel" : "") + '" data-action="pick-barber-view" data-id="' + bb.id + '">';
      html += '<span class="av" style="background:' + bb.color + '">' + L(bb.initials) + "</span>";
      html += '<span class="grow"><span class="t">' + L(bb.name) + '</span><span class="s">' + L(bb.title) + "</span></span>";
      html += '<span class="tick">✓</span></button>';
    }
    html += "</div></div>";

    html += '<div class="stats"><div class="stat"><b>' + todays.length + "</b><span>" + t("today") + "</span></div>";
    html += '<div class="stat"><b>' + upcoming.length + "</b><span>" + t("upcoming") + "</span></div>";
    html += '<div class="stat"><b>' + money(revenue) + "</b><span>" + t("todayTotal") + "</span></div></div>";

    if (requests.length) {
      html += '<h2 class="section-title">' + t("statusCancelRequested") + "</h2>";
      for (var k = 0; k < requests.length; k++) html += bookingCard(requests[k], { barber: true });
    }

    html += '<h2 class="section-title">' + t("today") + "</h2>";
    if (todays.length) {
      for (var m = 0; m < todays.length; m++) html += bookingCard(todays[m], { barber: true });
    } else {
      html += '<div class="empty">' + t("noBarberBookings") + "</div>";
    }

    html += '<h2 class="section-title">' + t("upcoming") + "</h2>";
    if (upcoming.length) {
      for (var n = 0; n < upcoming.length; n++) html += bookingCard(upcoming[n], { barber: true });
    } else {
      html += '<div class="empty">' + t("noUpcoming") + "</div>";
    }

    html += '<div class="actions" style="margin-top:16px"><button class="btn ghost" data-action="demo-booking">' + t("demoBtn") + "</button></div>";
    html += '<p class="note">' + t("barberNote") + "</p>";
    return html;
  }

  function render() {
    var app = document.getElementById("app");
    if (!app) return;
    applyChrome();
    var html;
    if (state.route === "bookings") html = renderBookings();
    else if (state.route === "barber") html = renderBarber();
    else html = window.renderHome ? window.renderHome() : "";
    app.innerHTML = html;
  }

  /* ---------- mutation helpers ---------- */

  function updateBooking(id, patch) {
    return Store.updateBooking(id, patch);
  }

  function bookingById(id) {
    return Store.getBooking(id);
  }

  /* ---------- events ---------- */

  function onAction(action, el) {
    var id = el.getAttribute("data-id");

    if (action === "lang") return setLang(lang === "ar" ? "en" : "ar");
    if (action === "nav") return navigate(el.getAttribute("data-route"));

    if (action === "pick-barber-view") {
      state.barberViewId = id;
      localStorage.setItem(LSK.barberView, id);
      return render();
    }

    if (action === "cancel-request") {
      updateBooking(id, { status: "cancel_requested" });
      toast(t("statusCancelRequested"));
      return render();
    }
    if (action === "cancel-undo") {
      updateBooking(id, { status: "confirmed" });
      return render();
    }
    if (action === "barber-approve") {
      updateBooking(id, { status: "cancelled" });
      return render();
    }
    if (action === "barber-decline") {
      updateBooking(id, { status: "confirmed" });
      return render();
    }
    if (action === "barber-complete") {
      updateBooking(id, { status: "completed" });
      return render();
    }
    if (action === "barber-noshow") {
      updateBooking(id, { status: "no_show" });
      return render();
    }
    if (action === "ics") {
      var b = bookingById(id);
      if (b) downloadICS(b);
      return;
    }
    if (action === "demo-booking") {
      var today = isoOf(new Date());
      var svc = SERVICES[0];
      var barber = barberById(state.barberViewId) || BARBERS[0];
      var start = 11 * 60;
      var list = getBookings();
      list.push({
        id: uid(),
        code: newCode(),
        barberId: barber.id,
        serviceId: svc.id,
        date: today,
        time: hhmm(start),
        mins: svc.mins,
        price: svc.price,
        name: lang === "ar" ? "عميل تجريبي" : "Demo customer",
        phone: "01000000000",
        notes: "",
        status: "confirmed",
        demo: true,
        createdAt: new Date().toISOString()
      });
      setBookings(list);
      return render();
    }

    if (action === "open-review") {
      var booking = bookingById(id);
      if (!booking) return;
      state.reviewBarber = booking.barberId;
      state.reviewRating = 0;
      state.reviewOpen = true;
      return render();
    }
    if (action === "rate") {
      state.reviewRating = Number(el.getAttribute("data-value")) || 0;
      var box = document.getElementById("reviewStars");
      if (box) {
        var btns = box.querySelectorAll("button");
        for (var i = 0; i < btns.length; i++) {
          var v = Number(btns[i].getAttribute("data-value"));
          btns[i].className = v <= state.reviewRating ? "on" : "";
        }
      }
      return;
    }
    if (action === "review-send") {
      var ta = document.getElementById("reviewText");
      var txt = ta ? String(ta.value || "").trim() : "";
      if (!txt) return toast(t("reviewNeed"));
      if (!state.reviewRating) state.reviewRating = 5;
      Store.createReview({
        id: uid(),
        name: { ar: "أنت", en: "You" },
        barber: state.reviewBarber || BARBERS[0].id,
        rating: state.reviewRating,
        date: isoOf(new Date()),
        text: { ar: txt, en: txt }
      });
      state.reviewOpen = false;
      state.reviewRating = 0;
      toast(t("reviewThanks"));
      return render();
    }
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el) return;
    var action = el.getAttribute("data-action");
    if (action === "lang" || action === "nav" || action === "pick-barber-view") {
      e.preventDefault();
    }
    onAction(action, el);
  });

  window.addEventListener("hashchange", function () {
    state.route = routeFromHash();
    render();
  });

  /* ---------- boot ---------- */

  function boot() {
    state.route = routeFromHash();
    var today = isoOf(new Date());
    state.date = today;
    applyChrome();
    render();
  }

  window.BL = {
    Store: Store,
    t: t,
    L: L,
    money: money,
    locale: locale,
    pad2: pad2,
    isoOf: isoOf,
    parseISO: parseISO,
    addDays: addDays,
    toMin: toMin,
    hhmm: hhmm,
    fmtWeekday: fmtWeekday,
    fmtDayNum: fmtDayNum,
    fmtMonth: fmtMonth,
    fmtDateLong: fmtDateLong,
    fmtTime: fmtTime,
    getBookings: getBookings,
    setBookings: setBookings,
    getLocalReviews: getLocalReviews,
    setLocalReviews: setLocalReviews,
    allReviews: allReviews,
    barberById: barberById,
    serviceById: serviceById,
    slotsFor: slotsFor,
    barberWorksThatDay: barberWorksThatDay,
    newCode: newCode,
    uid: uid,
    toast: toast,
    navigate: navigate,
    render: render,
    renderBarber: renderBarber,
    downloadICS: downloadICS,
    updateBooking: updateBooking,
    bookingById: bookingById,
    state: state,
    lang: function () { return lang; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
