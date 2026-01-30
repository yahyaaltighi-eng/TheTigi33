import pandas as pd
import json

# اسم الملف كما رفعته
input_file = 'الملاك.xlsx - ورقة1.csv'

try:
    # قراءة الملف
    df = pd.read_csv(input_file)
    
    # تنظيف أسماء الأعمدة (إزالة المسافات الزائدة)
    df.columns = df.columns.str.strip()
    
    # اختيار الأعمدة المهمة فقط لتقليل حجم الملف (يمكنك إضافة المزيد)
    cols_to_keep = [
        'الاسم', 'الرقم الوطني', 'الرقم المالي', 'المؤهل', 
        'التخصص', 'مكان العمل', 'الوظيفة', 'تاريخ التعيين', 'الدرجة'
    ]
    
    # التأكد من وجود الأعمدة قبل اختيارها
    available_cols = [c for c in cols_to_keep if c in df.columns]
    df_clean = df[available_cols].fillna('') # استبدال الخانات الفارغة بنص فارغ

    # تحويل البيانات إلى صيغة JSON
    json_data = df_clean.to_dict(orient='records')
    
    # كتابة ملف الجافاسكريبت
    js_content = f"const database = {json.dumps(json_data, ensure_ascii=False)};"
    
    with open('data.js', 'w', encoding='utf-8') as f:
        f.write(js_content)
        
    print("تم إنشاء ملف data.js بنجاح! ضعه في نفس المجلد مع ملف index.html")

except Exception as e:
    print(f"حدث خطأ: {e}")
