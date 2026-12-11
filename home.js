/* BARBERLY — home page: hero, the four-step booking wizard and reviews. */
(function () {
  "use strict";

  function bl() { return window.BL; }

  function barberPick(b, selected) {
    var B = bl();
    var html = '<button class="pick' + (selected ? " sel" : "") + '" data-action="pick-barber" data-id="' + b.id + '">';
    html += '<span class="av" style="background:' + b.color + '">' + B.L(b.initials) + "</span>";
    html += '<span class="grow"><span class="t">' + B.L(b.name) + '</span>';
    html += '<span class="s">' + B.L(b.title) + " · ★ " + b.rating + "</span></span>";
    html += '<span class="tick">✓</span></button>';
    return html;
  }

  function servicePick(s, selected) {
    var B = bl();
    var html = '<button class="pick' + (selected ? " sel" : "") + '" data-action="pick-service" data-id="' + s.id + '">';
    html += '<span class="grow"><span class="t">' + B.L(s.name) + '</span>';
    html += '<span class="s">' + B.L(s.desc) + " · " + s.mins + " " + B.t("min") + "</span></span>";
    html += '<span class="p">' + B.money(s.price) + "</span>";
    html += '<span class="tick">✓</span></button>';
    return html;
  }

  function stepBar(current) {
    var B = bl();
    var labels = [B.t("s1"), B.t("s2"), B.t("s3"), B.t("s4")];
    var html = '<div class="steps">';
    for (var i = 0; i < labels.length; i++) {
      var cls = i + 1 === current ? "dot on" : (i + 1 < current ? "dot done" : "dot");
      html += '<span class="' + cls + '"><i>' + (i + 1 < current ? "✓" : i + 1) + "</i>" + labels[i] + "</span>";
      if (i < labels.length - 1) html += '<span class="bar"></span>';
    }
    return html + "</div>";
  }

  function renderHero() {
    var B = bl();
    var html = '<section class="hero">';
    html += '<p class="eyebrow">' + B.t("eyebrow") + "</p>";
    html += "<h1>" + SHOP.name + "</h1>";
    html += '<p class="lead">' + B.L(SHOP.tagline) + "</p>";
    html += '<div class="chips">';
    html += '<span class="chip">' + B.t("hours") + ": <b>" + B.L(SHOP.hours) + "</b></span>";
    html += '<span class="chip">' + B.t("address") + ": <b>" + B.L(SHOP.address) + "</b></span>";
    html += '<a class="chip" href="tel:' + SHOP.phone + '">' + B.t("call") + ": <b>" + SHOP.phone + "</b></a>";
    html += "</div></section>";
    return html;
  }

  function renderStep1() {
    var B = bl();
    var html = '<div class="card"><div class="card-head"><h2>' + B.t("chooseBarber") + "</h2>";
    html += '<span class="hint">' + B.t("s1") + " 1/4</span></div><div>";
    for (var i = 0; i < BARBERS.length; i++) {
      html += barberPick(BARBERS[i], B.state.barberId === BARBERS[i].id);
    }
    html += "</div></div>";
    return html;
  }

  function renderStep2() {
    var B = bl();
    var html = '<div class="card"><div class="card-head"><h2>' + B.t("chooseService") + "</h2>";
    html += '<span class="hint">' + B.t("s2") + " 2/4</span></div><div>";
    for (var i = 0; i < SERVICES.length; i++) {
      html += servicePick(SERVICES[i], B.state.serviceId === SERVICES[i].id);
    }
    html += "</div></div>";
    html += '<div class="actions"><button class="btn ghost" data-action="step-back">' + B.t("back") + "</button></div>";
    return html;
  }

  function renderStep3() {
    var B = bl();
    var today = B.isoOf(new Date());
    var html = '<div class="card"><div class="card-head"><h2>' + B.t("chooseTime") + "</h2>";
    html += '<span class="hint">' + B.t("s3") + " 3/4</span></div>";

    html += '<div class="dates">';
    for (var i = 0; i < 14; i++) {
      var d = B.addDays(new Date(), i);
      var iso = B.isoOf(d);
      var works = B.barberWorksThatDay(B.state.barberId, iso);
      html += '<button class="date' + (iso === B.state.date ? " sel" : "") + '" data-action="pick-date" data-id="' + iso + '">';
      html += '<span class="w">' + B.fmtWeekday(iso) + "</span>";
      html += '<span class="n">' + B.fmtDayNum(iso) + "</span>";
      html += '<span class="m">' + (works ? B.fmtMonth(iso) : B.t("closed")) + "</span>";
      html += "</button>";
    }
    html += "</div>";

    var slots = B.slotsFor(B.state.date, B.state.barberId, B.state.serviceId);
    var openCount = 0;
    for (var k = 0; k < slots.length; k++) if (slots[k].free) openCount++;

    if (!B.barberWorksThatDay(B.state.barberId, B.state.date)) {
      html += '<div class="empty">' + B.t("offDay") + "</div>";
    } else if (!openCount) {
      html += '<div class="empty">' + B.t("noSlots") + "</div>";
    } else {
      html += '<div class="times">';
      for (var j = 0; j < slots.length; j++) {
        var s = slots[j];
        var cls = "time" + (s.free ? "" : " off") + (s.time === B.state.time ? " sel" : "");
        if (s.free) {
          html += '<button class="' + cls + '" data-action="pick-time" data-id="' + s.time + '">' + B.fmtTime(s.time) + "</button>";
        } else {
          html += '<span class="' + cls + '">' + B.fmtTime(s.time) + "</span>";
        }
      }
      html += "</div>";
    }

    html += "</div>";
    html += '<div class="actions"><button class="btn ghost" data-action="step-back">' + B.t("back") + "</button>";
    html += '<button class="btn primary" data-action="step-next"' + (B.state.time ? "" : " disabled") + ">" + B.t("next") + "</button></div>";
    return html;
  }

  function renderStep4() {
    var B = bl();
    var barber = B.barberById(B.state.barberId);
    var svc = B.serviceById(B.state.serviceId);
    var html = '<div class="card"><div class="card-head"><h2>' + B.t("s4") + "</h2>";
    html += '<span class="hint">' + B.t("s4") + " 4/4</span></div>";

    html += '<div class="summary">';
    html += '<div class="row"><span>' + B.t("barberLabel") + "</span><span>" + (barber ? B.L(barber.name) : "-") + "</span></div>";
    html += '<div class="row"><span>' + B.t("serviceLabel") + "</span><span>" + (svc ? B.L(svc.name) : "-") + "</span></div>";
    html += '<div class="row"><span>' + B.t("whenLabel") + "</span><span>" + B.fmtDateLong(B.state.date) + " · " + B.fmtTime(B.state.time) + "</span></div>";
    html += '<div class="row"><span>' + B.t("duration") + "</span><span>" + (svc ? svc.mins : 30) + " " + B.t("min") + "</span></div>";
    html += '<div class="row total"><span>' + B.t("total") + "</span><span>" + B.money(svc ? svc.price : 0) + "</span></div>";
    html += "</div>";

    html += '<div class="field" id="fieldName"><label for="fName">' + B.t("name") + '</label>';
    html += '<input id="fName" data-field="name" type="text" autocomplete="name" placeholder="' + B.t("namePh") + '" value="' + escapeAttr(B.state.name) + '">';
    html += '<div class="err">' + B.t("errName") + "</div></div>";

    html += '<div class="field" id="fieldPhone"><label for="fPhone">' + B.t("phone") + '</label>';
    html += '<input id="fPhone" data-field="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="' + B.t("phonePh") + '" value="' + escapeAttr(B.state.phone) + '">';
    html += '<div class="err">' + B.t("errPhone") + "</div></div>";

    html += '<div class="field"><label for="fNotes">' + B.t("notes") + '</label>';
    html += '<textarea id="fNotes" data-field="notes" placeholder="' + B.t("notesPh") + '">' + escapeText(B.state.notes) + "</textarea></div>";

    html += "</div>";
    html += '<div class="actions"><button class="btn ghost" data-action="step-back">' + B.t("back") + "</button>";
    html += '<button class="btn primary" data-action="confirm">' + B.t("confirm") + "</button></div>";
    return html;
  }

  function renderSuccess() {
    var B = bl();
    var b = B.bookingById(B.state.lastBooking);
    if (!b) {
      B.state.step = 1;
      return renderStep1();
    }
    var barber = B.barberById(b.barberId);
    var svc = B.serviceById(b.serviceId);
    var html = '<div class="card"><div class="done">';
    html += '<div class="mark">✓</div>';
    html += "<h2>" + B.t("doneTitle") + escapeText(b.name.split(" ")[0]) + "</h2>";
    html += "<p>" + B.t("doneSub") + "</p>";
    html += '<div class="code">' + b.code + "</div>";
    html += "</div>";
    html += '<div class="summary">';
    html += '<div class="row"><span>' + B.t("barberLabel") + "</span><span>" + (barber ? B.L(barber.name) : "-") + "</span></div>";
    html += '<div class="row"><span>' + B.t("serviceLabel") + "</span><span>" + (svc ? B.L(svc.name) : "-") + "</span></div>";
    html += '<div class="row"><span>' + B.t("whenLabel") + "</span><span>" + B.fmtDateLong(b.date) + " · " + B.fmtTime(b.time) + "</span></div>";
    html += '<div class="row total"><span>' + B.t("total") + "</span><span>" + B.money(b.price) + "</span></div>";
    html += "</div>";
    html += '<div class="actions"><button class="btn primary" data-action="ics" data-id="' + b.id + '">' + B.t("addCalendar") + "</button>";
    html += '<button class="btn ghost" data-action="nav" data-route="bookings">' + B.t("seeBookings") + "</button></div>";
    html += '<div class="actions" style="margin-top:8px"><button class="btn ghost" data-action="book-another">' + B.t("bookAnother") + "</button></div>";
    html += "</div>";
    return html;
  }

  function renderWizard() {
    var B = bl();
    var html = "";
    if (B.state.step >= 5) return renderSuccess();
    html += '<div class="card" style="padding-bottom:14px">';
    html += '<div class="card-head"><h2>' + B.t("bookTitle") + "</h2>";
    html += '<span class="hint">' + B.t("bookSub") + " " + B.state.step + "/4</span></div>";
    html += stepBar(B.state.step);
    html += "</div>";
    if (B.state.step === 1) html += renderStep1();
    else if (B.state.step === 2) html += renderStep2();
    else if (B.state.step === 3) html += renderStep3();
    else html += renderStep4();
    return html;
  }

  function renderReviews() {
    var B = bl();
    var list = B.allReviews();
    var html = '<h2 class="section-title">' + B.t("reviewsTitle") + " · " + list.length + "</h2>";
    if (B.state.reviewOpen) {
      html += '<div class="card"><div class="card-head"><h2>' + B.t("addReview") + "</h2></div>";
      html += '<div class="rate" id="reviewStars">';
      for (var r = 1; r <= 5; r++) {
        html += '<button data-action="rate" data-value="' + r + '" class="' + (r <= B.state.reviewRating ? "on" : "") + '" type="button">★</button>';
      }
      html += "</div>";
      html += '<div class="field"><label for="reviewText">' + B.t("reviewText") + "</label>";
      html += '<textarea id="reviewText" placeholder="' + B.t("reviewPh") + '"></textarea></div>';
      html += '<div class="actions"><button class="btn primary" data-action="review-send">' + B.t("reviewSend") + "</button></div>";
      html += "</div>";
    }
    for (var i = 0; i < list.length; i++) {
      var rv = list[i];
      var barber = B.barberById(rv.barber);
      var stars = "";
      for (var s = 0; s < 5; s++) stars += s < rv.rating ? "★" : "☆";
      html += '<article class="review">';
      html += '<div class="top"><span class="who">' + escapeText(B.L(rv.name)) + '</span><span class="stars">' + stars + "</span></div>";
      html += '<p class="txt">' + escapeText(B.L(rv.text)) + "</p>";
      html += '<div class="sub">' + B.fmtDateLong(rv.date) + (barber ? " · " + B.t("reviewBy") + " " + B.L(barber.name) : "") + "</div>";
      html += "</article>";
    }
    return html;
  }

  function renderHome() {
    var B = bl();
    var html = renderHero();
    html += renderWizard();
    html += '<p class="note">' + B.t("demoNote") + "</p>";
    html += renderReviews();
    return html;
  }

  function escapeAttr(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function escapeText(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function validPhone(v) {
    var digits = String(v || "").replace(/[^\d]/g, "");
    if (digits.indexOf("20") === 0 && digits.length === 12) digits = "0" + digits.slice(2);
    return /^01[0125]\d{8}$/.test(digits);
  }

  function ensureOpenDate() {
    var B = bl();
    var i, j;
    var slots = B.slotsFor(B.state.date, B.state.barberId, B.state.serviceId);
    for (i = 0; i < slots.length; i++) if (slots[i].free) return;
    for (i = 0; i < 14; i++) {
      var iso = B.isoOf(B.addDays(new Date(), i));
      var list = B.slotsFor(iso, B.state.barberId, B.state.serviceId);
      for (j = 0; j < list.length; j++) {
        if (list[j].free) { B.state.date = iso; return; }
      }
    }
  }

  function doConfirm() {
    var B = bl();
    var okName = String(B.state.name || "").trim().length >= 2;
    var okPhone = validPhone(B.state.phone);
    var fn = document.getElementById("fieldName");
    var fp = document.getElementById("fieldPhone");
    if (fn) fn.className = "field" + (okName ? "" : " bad");
    if (fp) fp.className = "field" + (okPhone ? "" : " bad");
    if (!okName || !okPhone) return;

    var svc = B.serviceById(B.state.serviceId);
    var slots = B.slotsFor(B.state.date, B.state.barberId, B.state.serviceId);
    var stillFree = false;
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].time === B.state.time && slots[i].free) stillFree = true;
    }
    if (!stillFree) {
      B.toast(B.t("slotTaken"));
      B.state.time = null;
      B.state.step = 3;
      B.render();
      return;
    }

    var booking = {
      id: B.uid(),
      code: B.newCode(),
      barberId: B.state.barberId,
      serviceId: B.state.serviceId,
      date: B.state.date,
      time: B.state.time,
      mins: svc.mins,
      price: svc.price,
      name: String(B.state.name).trim(),
      phone: String(B.state.phone).trim(),
      notes: String(B.state.notes || "").trim(),
      status: "confirmed",
      createdAt: new Date().toISOString()
    };
    B.Store.createBooking(booking);
    B.state.lastBooking = booking.id;
    B.state.step = 5;
    B.render();
    window.scrollTo(0, 0);
  }

  function resetWizard() {
    var B = bl();
    B.state.step = 1;
    B.state.barberId = null;
    B.state.serviceId = null;
    B.state.time = null;
    B.state.name = "";
    B.state.phone = "";
    B.state.notes = "";
    B.state.lastBooking = null;
    B.state.date = B.isoOf(new Date());
    B.render();
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (e) {
    var el = e.target.closest ? e.target.closest("[data-action]") : null;
    if (!el) return;
    var B = window.BL;
    if (!B) return;
    var action = el.getAttribute("data-action");
    var id = el.getAttribute("data-id");

    if (action === "pick-barber") {
      B.state.barberId = id;
      if (B.state.step === 1) B.state.step = 2;
      B.state.time = null;
      if (B.state.step === 3) ensureOpenDate();
      B.render();
      return;
    }
    if (action === "pick-service") {
      B.state.serviceId = id;
      if (B.state.step === 2) { B.state.step = 3; ensureOpenDate(); }
      B.state.time = null;
      B.render();
      return;
    }
    if (action === "pick-date") {
      B.state.date = id;
      B.state.time = null;
      B.render();
      return;
    }
    if (action === "pick-time") {
      B.state.time = id;
      B.render();
      return;
    }
    if (action === "step-next") {
      if (B.state.step === 3 && !B.state.time) return;
      B.state.step = Math.min(4, B.state.step + 1);
      if (B.state.step === 3) ensureOpenDate();
      B.render();
      window.scrollTo(0, 0);
      return;
    }
    if (action === "step-back") {
      B.state.step = Math.max(1, B.state.step - 1);
      B.render();
      window.scrollTo(0, 0);
      return;
    }
    if (action === "confirm") {
      doConfirm();
      return;
    }
    if (action === "book-another") {
      resetWizard();
      return;
    }
  });

  document.addEventListener("input", function (e) {
    var el = e.target;
    if (!el || !el.getAttribute) return;
    var field = el.getAttribute("data-field");
    if (!field) return;
    var B = window.BL;
    if (!B) return;
    if (field === "name") B.state.name = el.value;
    if (field === "phone") B.state.phone = el.value;
    if (field === "notes") B.state.notes = el.value;
    if (field === "name" || field === "phone") {
      var wrap = el.parentNode;
      if (wrap && wrap.className.indexOf("bad") !== -1) wrap.className = "field";
    }
  });

  window.renderHome = renderHome;
})();
