# BARBERLY

حجز حلاقة أونلاين — موقع ستاتيك (HTML/CSS/JS) شغّال على GitHub Pages من غير سيرفر ولا build.
Online barbershop booking — a static site (HTML/CSS/JS) that runs on GitHub Pages with no server and no build step.

---

## عربي

### إيه اللي شغال

- **حجز في ٤ خطوات:** اختار الدلاق ← الخدمة ← اليوم والميعاد ← تأكيد (اسم + موبايل + ملاحظات).
- **المواعيد محسوبة فعلياً:** مواعيد المحل ١٠ص–١٠م (الجمعة من ٢م)، مدة كل خدمة بتحجز وقته، والميعاد اللي اتحجز بيختفي، وميعاد النهاردة اللي فات أو أقرب من نص ساعة بيتقفل.
- **حجوزاتي:** كل حجز ليه كود، وتقدر تضيفه للتقويم (ملف .ics)، وتطلب إلغاء.
- **طلب الإلغاء بيعدي على الدلاق:** الحجز يبقى "طلب إلغاء" لحد ما الدلاق يوافق (يتلغي) أو يرفض (يرجع مؤكد).
- **لوحة الدلاق:** حجوزات النهاردة والجاي، إجمالي النهاردة، وموافقة/رفض الإلغاء، و"تم الحلاقة" و"مجاش".
- **تقييمات:** تقييمات تجريبية + تقدر تضيف تقييمك بعد حجز مكتمل.
- **عربي/إنجليزي** بزر تبديل، واتجاه RTL/LTR كامل.
- **موبايل أولاً:** كل حاجة بتتظبط على شاشة ٣٦٠px وعليها.

### إيه اللي محتاج سيرفر

- الحجز مش بيوصل للمحل فعلياً، ومفيش تأكيد SMS أو إيميل.
- الحجوزات والتقييمات محفوظة في **متصفح الجهاز بس** (`localStorage`)، فمش بتتزامن بين الأجهزة، وبتضيع لو مسحت بيانات المتصفح.
- مفيش دفع، ومفيش تسجيل دخول، ومفيش خرائط.
- لوحة الدلاق بتقرا حجوزات نفس المتصفح ده، مش حجوزات العملاء الحقيقيين.

عشان يبقى نظام حجز حقيقي محتاج: API وقاعدة بيانات، حساب لكل دلاق، إشعارات، ودفع.

### تشغيل محلي

```bash
# من فولدر المشروع
python3 -m http.server 8000
# افتح http://localhost:8000
```

### تعديل البيانات

كل البيانات التجريبية في `data.js`: اسم المحل، العنوان، المواعيد، الدلاقة، الخدمات والأسعار، والتقييمات.

### الملفات

| ملف | إيه فيه |
| --- | --- |
| `index.html` | الهيكل والهيدر والفوتر |
| `app.css` | كل التصميم (موبايل أولاً) |
| `app.js` | اللغة والترجمة، التخزين، الراوتر، حجوزاتي، لوحة الدلاق |
| `home.js` | الصفحة الرئيسية وخطوات الحجز والتقييمات |
| `data.js` | البيانات التجريبية |

---

## English

### What works

- **Four-step booking:** barber → service → day and time → confirm (name, mobile, notes).
- **Real availability:** shop hours 10am–10pm (Friday from 2pm), each service blocks its own duration, booked slots disappear, and today's past slots (or slots less than 30 minutes away) close.
- **My bookings:** every booking gets a code, an .ics calendar file, and a cancellation request.
- **Cancellation goes through the barber:** the booking sits as "cancellation requested" until the barber approves (cancelled) or declines (back to confirmed).
- **Barber dashboard:** today and upcoming bookings, today's total, approve/decline cancellations, mark done or no-show.
- **Reviews:** seeded reviews plus your own review after a completed booking.
- **Arabic and English** with a language switch and full RTL/LTR.
- **Mobile first:** built for a 360px phone screen and up.

### What needs a server

- A booking does not reach the shop. No SMS or email confirmation.
- Bookings and reviews live in **this browser only** (`localStorage`): they do not sync between devices and disappear if browser data is cleared.
- No payments, no accounts, no maps.
- The barber dashboard reads bookings from the same browser, not from real customers.

A real booking system needs an API and database, a barber account, notifications and payments.

### Run locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

### Editing the data

All demo data is in `data.js`: shop name, address, hours, barbers, services and prices, seeded reviews.

Developed by 0xΛBDØ_
