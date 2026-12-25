## 3. الحل الجذري لتطبيق الخطوط العربية (`Lina round W05` / `LinaRound` & `Shubbak`)

### المشكلة التقنية في After Effects
عند تمرير اسم عرض يحتوي على مسافات مثل `doc.font = "Lina round W05 Bold"` إلى `txtDocProp.setValue(doc)`، فإن After Effects **لا يُطلق خطأ (`Exception`)**، بل يتجاهل الاسم بصمت ويُبقي الخط الافتراضي! وإذا كان الكود يحتوي على `break;` غير مشروطة داخل `try/catch`، فسيتوقف عند أول اسم فاشل دون تطبيق الخط.
كذلك في كثير من الأجهزة يكون الاسم الفعلي للخط داخل قاعدة بيانات After Effects هو `LinaRound-Bold` أو `LinaRound-SemiBold` أو `LinaRound-Regular` (بدون `W05` في الـPostScript Name) أو `LinaRoundW05-Bold`.

### الحل الإلزامي المعتمد (Two-Step Auto-Discovery + Read-Back Verification)
1. **الخطوة الأولى — البحث التلقائي في `app.fonts.allFonts`**:
   افحص جميع الخطوط المثبتة في الجهاز بحثًا عن أي خط يحتوي اسمه العائلي (`familyName`) أو اسمه البرمجي (`postScriptName`) على كلمة `"lina"` (أو `"shubbak"`) مع مطابقة الوزن المطلوب (`"bold"`, `"semibold"`, `"medium"`, `"regular"`).
2. **الخطوة الثانية — التحقق القرائي (`Read-Back Verification`)**:
   بعد استدعاء `txtDocProp.setValue(doc)`، اقرأ `var verifyDoc = txtDocProp.value;` وتأكد فعليًا من أن `String(verifyDoc.font).toLowerCase().indexOf(fk) !== -1` قبل الخروج من الحلقة!

```javascript
function resolveAndApplyArabicFont(txtDocProp, doc, familyKey, weightKey, candidates) {
    var fk = familyKey.toLowerCase();
    var wk = weightKey.toLowerCase();
    var resolvedPS = null;
    try {
        if (app.fonts && app.fonts.allFonts) {
            var allF = app.fonts.allFonts;
            var i, j;
            for (i = 0; i < allF.length; i++) {
                var famGroup = allF[i];
                for (j = 0; j < famGroup.length; j++) {
                    var fo = famGroup[j];
                    var famStr = String(fo.familyName || "").toLowerCase();
                    var psStr  = String(fo.postScriptName || "").toLowerCase();
                    var stStr  = String(fo.styleName || "").toLowerCase();
                    if (famStr.indexOf(fk) !== -1 || psStr.indexOf(fk) !== -1) {
                        if (stStr.indexOf(wk) !== -1 || psStr.indexOf(wk) !== -1) {
                            resolvedPS = fo.postScriptName;
                            break;
                        } else if (!resolvedPS) {
                            resolvedPS = fo.postScriptName;
                        }
                    }
                }
                if (resolvedPS && String(resolvedPS).toLowerCase().indexOf(wk) !== -1) {
                    break;
                }
            }
        }
    } catch (e) {}

    var tryList = [];
    if (resolvedPS) {
        tryList.push(resolvedPS);
    }
    var cIdx;
    for (cIdx = 0; cIdx < candidates.length; cIdx++) {
        tryList.push(candidates[cIdx]);
    }

    for (cIdx = 0; cIdx < tryList.length; cIdx++) {
        try {
            doc.font = tryList[cIdx];
            txtDocProp.setValue(doc);
            var verifyDoc = txtDocProp.value;
            var actualFont = String(verifyDoc.font || "").toLowerCase();
            var actualFam  = String(verifyDoc.fontFamily || "").toLowerCase();
            if (actualFont === String(tryList[cIdx]).toLowerCase() &&
                (actualFont.indexOf(fk) !== -1 || actualFam.indexOf(fk) !== -1)) {
                return verifyDoc.font;
            }
        } catch (fErr) {}
    }
    return null; // No verified candidate; caller must stop or report an explicit fallback.
}
```

اقرأ قيمة الإرجاع: `null` تعني فشل التحقق، ولا يجوز عرض رسالة نجاح. يقبل المساعد اسم PostScript مطابقًا للمرشح الفعلي؛ بدائل الأوزان داخل candidates بدائل صريحة يجب ذكرها. عند اختيار المستخدم PostScript محددًا في نافذة V17، تحقّق من مطابقته حرفيًا بعد التطبيق ولا تستبدله بصمت.

### قوائم المرشحين القياسية (Standard Font Candidate Lists)
- **لعائلة خط لينا (`Lina round`)**:
  - Bold: `["LinaRound-Bold", "LinaRoundW05-Bold", "LinaroundW05-Bold", "LinaRound-SemiBold", "LinaRoundW05-SemiBold", "Lina-round-W05-Bold", "LinaRoundBold", "Lina round W05 Bold"]`
  - SemiBold / Medium: `["LinaRound-SemiBold", "LinaRoundW05-SemiBold", "LinaRound-Medium", "LinaRound-Bold", "LinaRoundW05-Regular", "Lina round W05 Regular"]`
  - Regular: `["LinaRound-Regular", "LinaRoundW05-Regular", "LinaRound-SemiBold", "LinaRound-Book", "Lina round W05 Regular"]`
- **لعائلة خط شباك (`Shubbak`)**:
  - Bold / ExtraBold: `["Shubbak-ExtraBold", "Shubbak-Bold", "ShubbakBold", "Shubbak"]`
  - Regular / Medium: `["Shubbak-Regular", "Shubbak-Medium", "ShubbakRegular", "Shubbak"]`

---
