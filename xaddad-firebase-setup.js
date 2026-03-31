// ════════════════════════════════════════════════════════
//  xaddad-dir — إعداد Firebase الأولي
//  انسخ هذا الكود وشغّله مرة واحدة في browser console
//  بعد تفعيل Firestore في مشروعك
// ════════════════════════════════════════════════════════

// 1. أضف وثيقة stats/global
db.collection("stats").doc("global").set({
  totalSites:   0,
  todayVisits:  0,
  pendingCount: 0,
  avgRating:    0,
  featuredSiteId: ""    // ← ضع ID الموقع المميّز هنا
});

// 2. مثال على إضافة موقع أول يدوياً
db.collection("approved_sites").add({
  name:        "موقع تجريبي",
  url:         "example.com",
  description: "وصف تجريبي للموقع الأول في الدليل.",
  category:    "تقنية",
  logoUrl:     "",
  avgRating:   0,
  totalVotes:  0,
  visits:      0,
  status:      "approved",
  createdAt:   firebase.firestore.FieldValue.serverTimestamp()
});


// ════════════════════════════════════════════════════════
//  Firestore Security Rules
//  Firebase Console → Firestore → Rules → ضع هذا:
// ════════════════════════════════════════════════════════

/*
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    // approved_sites: قراءة عامة، كتابة ممنوعة من العامة
    match /approved_sites/{siteId} {
      allow read: if true;
      allow create: if false;
      allow update: if request.resource.data.diff(resource.data).affectedKeys()
                    .hasOnly(['visits','avgRating','totalVotes']);
      allow delete: if false;
    }

    // pending_sites: كتابة عامة (للتقديم)، قراءة ممنوعة
    match /pending_sites/{siteId} {
      allow read:   if false;
      allow create: if request.resource.data.keys().hasAll(['name','url','category','description','status'])
                    && request.resource.data.status == 'waiting';
      allow update: if false;
      allow delete: if false;
    }

    // stats: قراءة عامة فقط
    match /stats/{docId} {
      allow read:  if true;
      allow write: if false;
    }
  }
}
*/


// ════════════════════════════════════════════════════════
//  هيكل Collections الكاملة
// ════════════════════════════════════════════════════════

/*
📁 approved_sites/
  └── {auto-id}/
        name:         string   — اسم الموقع
        url:          string   — الرابط بدون https
        description:  string   — الوصف (max 200 حرف)
        category:     string   — (تقنية|تعليم|أعمال|إبداع|ترفيه|صحة|رياضة)
        logoUrl:      string   — رابط الشعار (اختياري)
        avgRating:    number   — متوسط التقييم (0-5)
        totalVotes:   number   — عدد التقييمات
        visits:       number   — عدد الزيارات عبر صفحة go
        status:       string   — "approved"
        createdAt:    timestamp

📁 pending_sites/
  └── {auto-id}/
        name:         string
        url:          string
        description:  string
        category:     string
        email:        string   — (اختياري)
        logoUrl:      string   — (اختياري)
        status:       string   — "waiting" | "approved" | "rejected"
        createdAt:    timestamp

📁 stats/
  └── global/
        totalSites:     number
        todayVisits:    number
        pendingCount:   number
        avgRating:      number
        featuredSiteId: string   — ID الموقع المميّز في الصفحة الرئيسية
*/
