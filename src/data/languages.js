import { R } from './resources.js';

// دليل اللغات والتقنيات
// type: التصنيف الصحيح للتقنية | logo: مسار الشعار الرسمي (من devicon) أو null
// exec: طريقة التنفيذ | typing: نظام الأنواع

export const langTypes = {
  programming: 'لغة برمجة',
  markup: 'لغة ترميز',
  style: 'لغة تنسيق',
  query: 'لغة استعلام',
  shell: 'لغة أوامر (Shell)',
};

export const languages = [
  {
    id: 'python', name: 'Python', type: 'programming', logo: '/logos/python.svg', year: 1991,
    paradigm: 'متعددة الأنماط (إجرائية، كائنية، وظيفية)', typing: 'ديناميكية وقوية', exec: 'مفسَّرة',
    summary: 'لغة عامة الاستخدام بصياغة واضحة قريبة من الإنجليزية، وهي اللغة الأولى في الذكاء الاصطناعي والبيانات والأتمتة.',
    uses: ['الذكاء الاصطناعي وتعلم الآلة', 'تحليل البيانات وعلم البيانات', 'الأتمتة والسكربتات', 'الواجهات الخلفية (Django, FastAPI)', 'الأمن السيبراني'],
    beginner: { level: 'high', note: 'من أنسب اللغات للبداية بفضل وضوح صياغتها وكثرة المصادر.' },
    tracks: ['ai', 'machine-learning', 'data-science', 'data-analytics', 'automation', 'backend', 'cybersecurity'],
    pros: ['صياغة واضحة وسهلة القراءة', 'مكتبات ضخمة للبيانات والذكاء الاصطناعي', 'مجتمع كبير ومصادر كثيرة', 'سريعة في كتابة النماذج الأولية'],
    cons: ['أبطأ في التنفيذ من اللغات المترجمة', 'غير شائعة في تطبيقات الجوال والواجهات الأمامية', 'الأنواع الديناميكية قد تخفي أخطاء حتى وقت التشغيل'],
    code: `# حساب معدل الدرجات وطباعة التقدير
grades = [92, 85, 78, 95]
average = sum(grades) / len(grades)

if average >= 90:
    print(f"المعدل {average:.1f}: ممتاز")
else:
    print(f"المعدل {average:.1f}: جيد جدًا")`,
    roadmap: ['التثبيت وتشغيل أول برنامج', 'المتغيرات والأنواع والعمليات', 'الشروط والحلقات', 'القوائم والقواميس والمجموعات', 'الدوال والوحدات', 'الملفات والاستثناءات', 'البرمجة الكائنية', 'البيئات الافتراضية وpip', 'مكتبات حسب مسارك: pandas أو FastAPI أو PyTorch'],
    projects: ['آلة حاسبة للمعدل التراكمي', 'منظم ملفات تلقائي', 'لعبة تخمين الرقم', 'محلل مصروفات من ملف CSV'],
    resources: [R.pyTutorial, R.cs50p, R.automate],
  },
  {
    id: 'javascript', name: 'JavaScript', type: 'programming', logo: '/logos/javascript.svg', year: 1995,
    paradigm: 'متعددة الأنماط (حدثية، وظيفية، كائنية)', typing: 'ديناميكية وضعيفة', exec: 'مفسَّرة مع ترجمة فورية (JIT)',
    summary: 'لغة الويب الأساسية؛ تعمل في كل المتصفحات لجعل الصفحات تفاعلية، وتعمل على الخوادم عبر Node.js.',
    uses: ['الواجهات الأمامية للمواقع', 'الخوادم عبر Node.js', 'تطبيقات الجوال عبر React Native', 'تطبيقات سطح المكتب'],
    beginner: { level: 'high', note: 'مناسبة للمبتدئين لأن النتيجة تظهر فورًا في المتصفح، مع بعض السلوكيات الغريبة التي يجب فهمها.' },
    tracks: ['frontend', 'backend', 'fullstack', 'mobile', 'vibe-coding'],
    pros: ['تعمل في كل متصفح دون تثبيت', 'لغة واحدة للواجهة والخادم', 'أكبر منظومة مكتبات (npm)', 'طلب كبير في سوق العمل'],
    cons: ['سلوكيات محيرة في تحويل الأنواع', 'كثرة الأطر وتغيرها السريع', 'الأخطاء تظهر غالبًا وقت التشغيل'],
    code: `// تصفية الطلاب الناجحين وترتيبهم
const students = [
  { name: 'سارة', grade: 91 },
  { name: 'خالد', grade: 58 },
  { name: 'نورة', grade: 84 },
];

const passed = students
  .filter((s) => s.grade >= 60)
  .sort((a, b) => b.grade - a.grade);

console.log(passed.map((s) => s.name)); // ['سارة', 'نورة']`,
    roadmap: ['المتغيرات والأنواع', 'الشروط والحلقات', 'الدوال والدوال السهمية', 'المصفوفات والكائنات', 'DOM والأحداث', 'البرمجة غير المتزامنة (async/await)', 'الوحدات وnpm', 'Fetch والتعامل مع APIs', 'إطار عمل مثل React أو Node.js'],
    projects: ['قائمة مهام تحفظ محليًا', 'تطبيق طقس من API', 'لعبة ذاكرة بالبطاقات', 'مؤقت مذاكرة (Pomodoro)'],
    resources: [R.mdnJs, R.jsInfo, R.fcc],
  },
  {
    id: 'typescript', name: 'TypeScript', type: 'programming', logo: '/logos/typescript.svg', year: 2012,
    paradigm: 'متعددة الأنماط', typing: 'ثابتة اختيارية (تُفحص قبل التشغيل)', exec: 'تُحوَّل إلى JavaScript',
    summary: 'امتداد لـ JavaScript من Microsoft يضيف الأنواع الثابتة لاكتشاف الأخطاء مبكرًا، ويُحوَّل إلى JavaScript قبل التشغيل.',
    uses: ['تطبيقات الويب المتوسطة والكبيرة', 'الخوادم بـ Node.js', 'المكتبات وأطر العمل'],
    beginner: { level: 'mid', note: 'تعلّم JavaScript أولًا ثم انتقل إليها؛ هي إضافة فوقها وليست بديلًا عنها.' },
    tracks: ['frontend', 'fullstack', 'backend', 'generative-ai', 'ai-agents'],
    pros: ['اكتشاف الأخطاء قبل التشغيل', 'إكمال تلقائي ممتاز في المحررات', 'يسهّل صيانة المشاريع الكبيرة'],
    cons: ['خطوة بناء إضافية', 'منحنى تعلم للأنواع المتقدمة', 'لا تحمي من أخطاء البيانات القادمة وقت التشغيل'],
    code: `type Course = { code: string; hours: number };

function totalHours(courses: Course[]): number {
  return courses.reduce((sum, c) => sum + c.hours, 0);
}

totalHours([{ code: 'CS101', hours: 3 }, { code: 'MATH101', hours: 4 }]); // 7
// totalHours([{ code: 'CS101' }]); ← خطأ يُكتشف قبل التشغيل: hours مفقودة`,
    roadmap: ['مراجعة JavaScript', 'الأنواع الأساسية', 'Interfaces وType Aliases', 'الأنواع الاتحادية والتضييق', 'Generics', 'إعداد tsconfig', 'استخدامها مع React أو Node.js'],
    projects: ['تحويل قائمة مهام JavaScript إلى TypeScript', 'مكتبة صغيرة للتحقق من النماذج', 'API بسيط بـ Node.js وTypeScript'],
    resources: [R.tsHandbook],
  },
  {
    id: 'java', name: 'Java', type: 'programming', logo: '/logos/java.svg', year: 1995,
    paradigm: 'كائنية بشكل أساسي', typing: 'ثابتة وقوية', exec: 'تُترجم إلى Bytecode وتعمل على JVM',
    summary: 'لغة كائنية ثابتة الأنواع تعمل على آلة Java الافتراضية، وتُستخدم بكثرة في الأنظمة المؤسسية والبنوك وتُدرَّس في كثير من الجامعات.',
    uses: ['الأنظمة المؤسسية والبنكية', 'الواجهات الخلفية (Spring)', 'تطبيقات أندرويد (تاريخيًا وما زالت مدعومة)', 'البيانات الضخمة'],
    beginner: { level: 'mid', note: 'مناسبة للمبتدئين في الجامعة، لكنها أطول في الكتابة من Python.' },
    tracks: ['backend', 'software-engineering', 'data-engineering', 'software-testing'],
    pros: ['أداء جيد واستقرار عالٍ', 'منظومة مؤسسية ناضجة', 'الأنواع الثابتة تقلل الأخطاء', 'طلب ثابت في الشركات الكبيرة'],
    cons: ['كود أطول من لغات أخرى', 'بداية أبطأ للمشاريع الصغيرة', 'استهلاك ذاكرة أعلى'],
    code: `public class Main {
    public static void main(String[] args) {
        int[] grades = {92, 85, 78};
        int sum = 0;
        for (int g : grades) sum += g;
        System.out.println("المعدل: " + (sum / grades.length));
    }
}`,
    roadmap: ['تثبيت JDK وبيئة تطوير', 'الصياغة والأنواع', 'الشروط والحلقات والمصفوفات', 'الأصناف والكائنات', 'الوراثة والواجهات', 'المجموعات (Collections)', 'الاستثناءات', 'Maven أو Gradle', 'Spring Boot للواجهات الخلفية'],
    projects: ['نظام إدارة مكتبة', 'آلة صراف آلي في سطر الأوامر', 'API بسيط بـ Spring Boot'],
    resources: [R.javaDev, R.spring],
  },
  {
    id: 'c', name: 'C', type: 'programming', logo: '/logos/c.svg', year: 1972,
    paradigm: 'إجرائية', typing: 'ثابتة وضعيفة', exec: 'مترجَمة',
    summary: 'لغة منخفضة المستوى نسبيًا تمنحك تحكمًا مباشرًا في الذاكرة، وهي أساس أنظمة التشغيل والأنظمة المدمجة.',
    uses: ['أنظمة التشغيل', 'الأنظمة المدمجة وإنترنت الأشياء', 'برمجيات تحتاج أداءً عاليًا', 'فهم كيف يعمل الحاسب من الداخل'],
    beginner: { level: 'mid', note: 'صعبة نسبيًا بسبب المؤشرات وإدارة الذاكرة، لكنها تبني فهمًا عميقًا للحاسب.' },
    tracks: ['iot', 'cybersecurity', 'software-engineering'],
    pros: ['أداء عالٍ جدًا', 'تحكم كامل بالذاكرة والعتاد', 'تعمل على أي جهاز تقريبًا', 'تبني فهمًا عميقًا للحاسب'],
    cons: ['إدارة الذاكرة يدويًا', 'أخطاء الذاكرة خطيرة وصعبة الاكتشاف', 'لا تدعم البرمجة الكائنية'],
    code: `#include <stdio.h>

int main(void) {
    int grades[] = {92, 85, 78};
    int sum = 0;
    for (int i = 0; i < 3; i++) sum += grades[i];
    printf("Average: %d\\n", sum / 3);
    return 0;
}`,
    roadmap: ['المترجم وتشغيل أول برنامج', 'الأنواع والعمليات', 'الشروط والحلقات', 'الدوال', 'المصفوفات والنصوص', 'المؤشرات', 'إدارة الذاكرة (malloc, free)', 'الهياكل (struct)', 'الملفات'],
    projects: ['آلة حاسبة', 'قائمة مترابطة من الصفر', 'برنامج يومض LED على Arduino'],
    resources: [R.cs50x, R.cppref],
  },
  {
    id: 'cpp', name: 'C++', type: 'programming', logo: '/logos/cpp.svg', year: 1985,
    paradigm: 'متعددة الأنماط (إجرائية، كائنية، عامة)', typing: 'ثابتة وقوية', exec: 'مترجَمة',
    summary: 'امتداد قوي للغة C يضيف البرمجة الكائنية والقوالب، ويُستخدم حيث يكون الأداء حاسمًا كالألعاب والأنظمة.',
    uses: ['محركات الألعاب (Unreal)', 'الأنظمة عالية الأداء', 'الأنظمة المدمجة', 'المسابقات البرمجية', 'مكتبات الذكاء الاصطناعي من الداخل'],
    beginner: { level: 'low', note: 'من أصعب اللغات على المبتدئ بسبب حجمها وتعقيدها.' },
    tracks: ['game-dev', 'iot', 'computer-vision', 'software-engineering'],
    pros: ['أداء عالٍ جدًا', 'تحكم بالذاكرة مع تجريد قوي', 'مكتبة قياسية غنية (STL)', 'منتشرة في المسابقات البرمجية'],
    cons: ['لغة كبيرة ومعقدة', 'أخطاء الذاكرة ممكنة', 'وقت ترجمة طويل في المشاريع الكبيرة'],
    code: `#include <iostream>
#include <vector>
#include <numeric>

int main() {
    std::vector<int> grades{92, 85, 78};
    int sum = std::accumulate(grades.begin(), grades.end(), 0);
    std::cout << "Average: " << sum / grades.size() << "\\n";
}`,
    roadmap: ['أساسيات الصياغة', 'الدوال والمراجع', 'الأصناف والكائنات', 'الوراثة وتعدد الأشكال', 'المؤشرات الذكية', 'STL: vector, map, algorithms', 'القوالب (Templates)', 'إدارة الموارد (RAII)'],
    projects: ['لعبة سطر أوامر', 'محلل تعابير رياضية', 'حل مسائل في مواقع المسابقات'],
    resources: [R.learncpp, R.cppref],
  },
  {
    id: 'csharp', name: 'C#', type: 'programming', logo: '/logos/csharp.svg', year: 2000,
    paradigm: 'كائنية بشكل أساسي مع ميزات وظيفية', typing: 'ثابتة وقوية', exec: 'تُترجم إلى لغة وسيطة وتعمل على .NET',
    summary: 'لغة حديثة من Microsoft تعمل على منصة .NET، وهي لغة محرك Unity للألعاب وتُستخدم في الأنظمة المؤسسية.',
    uses: ['تطوير الألعاب بـ Unity', 'الواجهات الخلفية (ASP.NET Core)', 'تطبيقات سطح مكتب Windows', 'الأنظمة المؤسسية'],
    beginner: { level: 'mid', note: 'مناسبة للمبتدئ خاصة إن كان هدفه الألعاب بـ Unity.' },
    tracks: ['game-dev', 'backend', 'software-engineering'],
    pros: ['لغة حديثة ومنظمة', 'أدوات تطوير ممتازة', 'أداء جيد', 'تغطي الألعاب والويب وسطح المكتب'],
    cons: ['أقل انتشارًا في الشركات الناشئة من بعض اللغات', 'ارتباطها الأقوى بمنظومة Microsoft'],
    code: `var grades = new List<int> { 92, 85, 78 };
double average = grades.Average();
Console.WriteLine($"المعدل: {average:F1}");`,
    roadmap: ['تثبيت .NET', 'الأنواع والصياغة', 'الشروط والحلقات', 'الأصناف والخصائص', 'الواجهات والوراثة', 'LINQ', 'البرمجة غير المتزامنة', 'ASP.NET Core أو Unity'],
    projects: ['لعبة 2D بسيطة في Unity', 'تطبيق سطح مكتب لتتبع المهام', 'API بـ ASP.NET Core'],
    resources: [R.csharp, R.aspnet, R.unity],
  },
  {
    id: 'swift', name: 'Swift', type: 'programming', logo: '/logos/swift.svg', year: 2014,
    paradigm: 'متعددة الأنماط', typing: 'ثابتة وقوية مع استنتاج الأنواع', exec: 'مترجَمة',
    summary: 'لغة Apple الحديثة لبناء تطبيقات iPhone وiPad وMac، آمنة وسريعة.',
    uses: ['تطبيقات iOS وiPadOS', 'تطبيقات macOS وwatchOS', 'بعض الخوادم'],
    beginner: { level: 'mid', note: 'صياغتها واضحة، لكن التطوير الكامل لـ iOS يحتاج جهاز Mac.' },
    tracks: ['mobile'],
    pros: ['آمنة وتقلل أخطاء القيم الفارغة', 'سريعة', 'SwiftUI يسهل بناء الواجهات', 'أدوات Apple متكاملة'],
    cons: ['مرتبطة بمنظومة Apple', 'تحتاج جهاز Mac للتطوير الكامل'],
    code: `let grades = [92, 85, 78]
let average = Double(grades.reduce(0, +)) / Double(grades.count)
print("المعدل: \\(average)")`,
    roadmap: ['أساسيات Swift في Playgrounds', 'الأنواع والاختياريات (Optionals)', 'المجموعات والدوال', 'الهياكل والأصناف', 'البروتوكولات', 'SwiftUI', 'إدارة الحالة', 'ربط البيانات من API'],
    projects: ['تطبيق قائمة مهام', 'تطبيق بطاقات مراجعة', 'تطبيق عرض الطقس'],
    resources: [R.swiftBook, R.swiftUI],
  },
  {
    id: 'kotlin', name: 'Kotlin', type: 'programming', logo: '/logos/kotlin.svg', year: 2011,
    paradigm: 'متعددة الأنماط (كائنية ووظيفية)', typing: 'ثابتة وقوية مع استنتاج الأنواع', exec: 'تعمل على JVM ويمكن ترجمتها لمنصات أخرى',
    summary: 'لغة حديثة من JetBrains، وهي اللغة التي توصي بها Google لتطوير تطبيقات أندرويد.',
    uses: ['تطبيقات أندرويد', 'الواجهات الخلفية', 'مشاركة الكود بين المنصات (Kotlin Multiplatform)'],
    beginner: { level: 'mid', note: 'مناسبة للمبتدئ الراغب في أندرويد، وأسهل من Java.' },
    tracks: ['mobile', 'backend'],
    pros: ['صياغة مختصرة وواضحة', 'أمان من القيم الفارغة', 'متوافقة مع Java ومكتباتها', 'مدعومة رسميًا من Google'],
    cons: ['وقت ترجمة أبطأ أحيانًا', 'أقل انتشارًا خارج أندرويد'],
    code: `fun main() {
    val grades = listOf(92, 85, 78)
    println("المعدل: \${grades.average()}")
}`,
    roadmap: ['الأساسيات والأنواع', 'الدوال ودوال lambda', 'الأصناف وData Classes', 'الأمان من القيم الفارغة', 'المجموعات', 'Coroutines', 'Jetpack Compose', 'بنية تطبيقات أندرويد'],
    projects: ['عدّاد أذكار', 'تطبيق ملاحظات', 'تطبيق محول عملات'],
    resources: [R.kotlinDocs, R.androidCourses],
  },
  {
    id: 'dart', name: 'Dart', type: 'programming', logo: '/logos/dart.svg', year: 2011,
    paradigm: 'كائنية', typing: 'ثابتة وقوية مع أمان من القيم الفارغة', exec: 'مترجَمة (مسبقًا وفوريًا)',
    summary: 'لغة من Google تُستخدم أساسًا مع إطار Flutter لبناء تطبيقات الجوال والويب من كود واحد.',
    uses: ['تطبيقات الجوال بـ Flutter', 'تطبيقات الويب وسطح المكتب بـ Flutter'],
    beginner: { level: 'high', note: 'سهلة التعلم وصياغتها مألوفة، وFlutter يعطي نتائج سريعة.' },
    tracks: ['mobile'],
    pros: ['سهلة التعلم', 'كود واحد لعدة منصات مع Flutter', 'إعادة تحميل سريعة أثناء التطوير'],
    cons: ['استخدامها محصور غالبًا في Flutter', 'مجتمع أصغر من لغات أخرى'],
    code: `void main() {
  final grades = [92, 85, 78];
  final average = grades.reduce((a, b) => a + b) / grades.length;
  print('المعدل: $average');
}`,
    roadmap: ['الأساسيات والأنواع', 'الدوال والمجموعات', 'الأصناف', 'الأمان من القيم الفارغة', 'البرمجة غير المتزامنة', 'Flutter: الويدجت', 'إدارة الحالة', 'التنقل والشبكات'],
    projects: ['تطبيق ملاحظات', 'تطبيق مواعيد الحافلة', 'تطبيق اختبارات قصيرة'],
    resources: [R.dart, R.flutter],
  },
  {
    id: 'go', name: 'Go', type: 'programming', logo: '/logos/go.svg', year: 2009,
    paradigm: 'إجرائية مع دعم قوي للتزامن', typing: 'ثابتة وقوية', exec: 'مترجَمة',
    summary: 'لغة من Google بسيطة وسريعة، مصممة للخوادم والأدوات السحابية، وكُتبت بها أدوات مثل Docker وKubernetes.',
    uses: ['الخدمات الخلفية', 'الأدوات السحابية وDevOps', 'أدوات سطر الأوامر', 'الشبكات'],
    beginner: { level: 'mid', note: 'بسيطة ولغتها صغيرة، لكنها أنسب كلغة ثانية بعد تعلم الأساسيات.' },
    tracks: ['backend', 'devops', 'cloud'],
    pros: ['بسيطة وسريعة التعلم', 'أداء عالٍ', 'تزامن سهل (goroutines)', 'ملف تنفيذي واحد سهل النشر'],
    cons: ['أقل تعبيرًا من لغات أخرى', 'معالجة الأخطاء مطولة', 'مكتبات أقل في البيانات والذكاء الاصطناعي'],
    code: `package main

import "fmt"

func main() {
    grades := []int{92, 85, 78}
    sum := 0
    for _, g := range grades {
        sum += g
    }
    fmt.Println("Average:", sum/len(grades))
}`,
    roadmap: ['الجولة الرسمية (Tour of Go)', 'الأنواع والدوال', 'الشرائح والخرائط', 'الهياكل والواجهات', 'معالجة الأخطاء', 'Goroutines والقنوات', 'الوحدات (modules)', 'بناء خادم HTTP'],
    projects: ['أداة سطر أوامر لاختصار الروابط', 'خادم API بسيط', 'فاحص روابط متوازٍ'],
    resources: [R.goTour, R.goLearn],
  },
  {
    id: 'rust', name: 'Rust', type: 'programming', logo: '/logos/rust.svg', year: 2015,
    paradigm: 'متعددة الأنماط', typing: 'ثابتة وقوية', exec: 'مترجَمة',
    summary: 'لغة أنظمة حديثة تجمع أداء C++ مع أمان الذاكرة عبر نظام "الملكية" الذي يفحصه المترجم.',
    uses: ['برمجيات الأنظمة', 'أدوات عالية الأداء', 'WebAssembly', 'الأمن والبنية التحتية'],
    beginner: { level: 'low', note: 'صعبة على المبتدئ بسبب مفاهيم الملكية والاستعارة؛ أنسب بعد لغة أخرى.' },
    tracks: ['software-engineering', 'cybersecurity', 'iot'],
    pros: ['أمان الذاكرة دون جامع قمامة', 'أداء عالٍ', 'أدوات ممتازة (cargo)', 'رسائل خطأ واضحة'],
    cons: ['منحنى تعلم حاد', 'وقت ترجمة أطول', 'وظائف أقل للمبتدئين حاليًا'],
    code: `fn main() {
    let grades = vec![92, 85, 78];
    let sum: i32 = grades.iter().sum();
    println!("Average: {}", sum / grades.len() as i32);
}`,
    roadmap: ['cargo وأول مشروع', 'المتغيرات والأنواع', 'الملكية والاستعارة', 'الهياكل والتعدادات', 'المطابقة (match)', 'معالجة الأخطاء (Result)', 'السمات (Traits)', 'المجموعات والمكررات'],
    projects: ['أداة سطر أوامر للبحث في الملفات', 'محول وحدات', 'حل تمارين Rustlings'],
    resources: [R.rustBook, R.rustlings],
  },
  {
    id: 'php', name: 'PHP', type: 'programming', logo: '/logos/php.svg', year: 1995,
    paradigm: 'متعددة الأنماط', typing: 'ديناميكية مع أنواع اختيارية', exec: 'مفسَّرة',
    summary: 'لغة خوادم ويب منتشرة جدًا، تشغّل WordPress وكثيرًا من المواقع، ومع إطار Laravel أصبحت حديثة ومنظمة.',
    uses: ['الواجهات الخلفية للمواقع', 'أنظمة إدارة المحتوى مثل WordPress', 'المتاجر الإلكترونية'],
    beginner: { level: 'high', note: 'سهلة البدء والاستضافة متوفرة بسهولة.' },
    tracks: ['backend', 'fullstack'],
    pros: ['سهلة البدء والنشر', 'منتشرة في مواقع كثيرة', 'Laravel إطار قوي ومنظم'],
    cons: ['سمعة قديمة بسبب كود غير منظم في الماضي', 'أقل استخدامًا في الشركات الناشئة الحديثة'],
    code: `<?php
$grades = [92, 85, 78];
$average = array_sum($grades) / count($grades);
echo "المعدل: " . round($average, 1);`,
    roadmap: ['الأساسيات والصياغة', 'المصفوفات والدوال', 'النماذج وطلبات HTTP', 'الجلسات وملفات تعريف الارتباط', 'قواعد البيانات بـ PDO', 'البرمجة الكائنية', 'Composer', 'Laravel'],
    projects: ['نموذج تواصل يحفظ في قاعدة بيانات', 'مدونة بسيطة', 'متجر صغير بـ Laravel'],
    resources: [R.php, R.laravel],
  },
  {
    id: 'ruby', name: 'Ruby', type: 'programming', logo: '/logos/ruby.svg', year: 1995,
    paradigm: 'كائنية بالكامل', typing: 'ديناميكية وقوية', exec: 'مفسَّرة',
    summary: 'لغة مصممة لسعادة المبرمج بصياغة أنيقة، وتشتهر بإطار Ruby on Rails لبناء تطبيقات الويب بسرعة.',
    uses: ['تطبيقات الويب بـ Rails', 'النماذج الأولية للشركات الناشئة', 'السكربتات'],
    beginner: { level: 'high', note: 'صياغتها لطيفة للمبتدئ، لكن فرصها الوظيفية محليًا أقل من غيرها.' },
    tracks: ['backend', 'fullstack'],
    pros: ['صياغة أنيقة ومقروءة', 'Rails سريع جدًا في بناء المنتجات', 'مجتمع ودود'],
    cons: ['أداء أقل من بعض اللغات', 'انتشار أقل من السابق'],
    code: `grades = [92, 85, 78]
average = grades.sum / grades.size.to_f
puts "المعدل: #{average.round(1)}"`,
    roadmap: ['الأساسيات', 'المجموعات والكتل (Blocks)', 'الأصناف والوحدات', 'Gems', 'Ruby on Rails: MVC', 'Active Record', 'الاختبارات'],
    projects: ['أداة سطر أوامر للملاحظات', 'مدونة بـ Rails', 'تطبيق حجوزات بسيط'],
    resources: [R.ruby, R.rails],
  },
  {
    id: 'r', name: 'R', type: 'programming', logo: '/logos/r.svg', year: 1993,
    paradigm: 'وظيفية وإحصائية', typing: 'ديناميكية', exec: 'مفسَّرة',
    summary: 'لغة متخصصة في الإحصاء وتحليل البيانات والرسوم، منتشرة في البحث العلمي والجامعات.',
    uses: ['التحليل الإحصائي', 'البحث العلمي والأكاديمي', 'الرسوم البيانية', 'المعلوماتية الحيوية'],
    beginner: { level: 'mid', note: 'مناسبة لمن يركز على الإحصاء، لكن Python أوسع استخدامًا في الصناعة.' },
    tracks: ['data-science', 'data-analytics', 'machine-learning'],
    pros: ['أدوات إحصائية متقدمة جدًا', 'رسوم ممتازة (ggplot2)', 'قوية في البحث العلمي'],
    cons: ['أقل استخدامًا في هندسة البرمجيات', 'صياغة غير مألوفة للمبرمجين'],
    code: `grades <- c(92, 85, 78)
cat("Average:", mean(grades), "\\n")
summary(grades)`,
    roadmap: ['R وRStudio', 'المتجهات وإطارات البيانات', 'tidyverse وdplyr', 'ggplot2', 'الإحصاء الوصفي والاستدلالي', 'النماذج الإحصائية', 'التقارير بـ Quarto'],
    projects: ['تحليل بيانات استبيان', 'رسوم لبيانات مفتوحة', 'تقرير إحصائي تفاعلي'],
    resources: [R.r4ds, R.rManuals],
  },
  {
    id: 'sql', name: 'SQL', type: 'query', logo: null, year: 1974,
    paradigm: 'تصريحية', typing: 'حسب قاعدة البيانات', exec: 'تنفذها محركات قواعد البيانات',
    summary: 'لغة استعلام قياسية للتعامل مع قواعد البيانات العلائقية: تصف ما تريد من بيانات، والمحرك يقرر كيف يجلبها.',
    uses: ['استرجاع البيانات وتحليلها', 'تصميم قواعد البيانات', 'التقارير ولوحات المعلومات', 'هندسة البيانات'],
    beginner: { level: 'high', note: 'من أسهل اللغات بداية ومن أكثرها فائدة في سوق العمل.' },
    tracks: ['data-analytics', 'data-science', 'data-engineering', 'backend', 'software-testing'],
    pros: ['مطلوبة في أغلب الوظائف التقنية', 'سهلة البدء', 'معيار ثابت منذ عقود', 'قوية جدًا للتحليل'],
    cons: ['اختلافات بسيطة بين المحركات', 'ليست لغة برمجة عامة', 'الاستعلامات المعقدة تحتاج خبرة'],
    code: `-- أكثر 5 منتجات مبيعًا هذا العام
SELECT p.name, SUM(o.quantity) AS total_sold
FROM orders o
JOIN products p ON p.id = o.product_id
WHERE o.order_date >= '2026-01-01'
GROUP BY p.name
ORDER BY total_sold DESC
LIMIT 5;`,
    roadmap: ['SELECT وWHERE', 'الترتيب والحدود', 'الدوال التجميعية وGROUP BY', 'JOIN بأنواعه', 'الاستعلامات الفرعية وCTE', 'دوال النوافذ', 'إنشاء الجداول والقيود', 'الفهارس والأداء'],
    projects: ['قاعدة بيانات لمكتبة', 'تحليل مبيعات متجر', 'تقرير حضور طلاب'],
    resources: [R.sqlbolt, R.cs50sql, R.postgres],
  },
  {
    id: 'bash', name: 'Bash', type: 'shell', logo: '/logos/bash.svg', year: 1989,
    paradigm: 'إجرائية للأوامر', typing: 'نصية', exec: 'مفسَّرة في الطرفية',
    summary: 'لغة أوامر الطرفية الافتراضية في كثير من أنظمة Linux، تُستخدم لأتمتة المهام وإدارة الخوادم.',
    uses: ['أتمتة المهام على الخوادم', 'سكربتات النشر وDevOps', 'إدارة النظام', 'الأمن السيبراني'],
    beginner: { level: 'mid', note: 'الأوامر الأساسية سهلة، والسكربتات الطويلة تصبح صعبة القراءة.' },
    tracks: ['devops', 'cloud', 'cybersecurity', 'data-engineering', 'networking'],
    pros: ['متوفرة في كل خادم Linux تقريبًا', 'ممتازة لربط الأدوات ببعضها', 'سريعة للمهام الصغيرة'],
    cons: ['صياغة غريبة وسهلة الخطأ', 'غير مناسبة للبرامج الكبيرة', 'اختلاف السلوك بين الأنظمة'],
    code: `#!/bin/bash
# نسخ احتياطي لمجلد مع تاريخ اليوم
SRC="$HOME/projects"
DEST="$HOME/backups/projects-$(date +%F).tar.gz"
tar -czf "$DEST" "$SRC" && echo "تم النسخ: $DEST"`,
    roadmap: ['التنقل والملفات', 'الصلاحيات', 'الأنابيب وإعادة التوجيه', 'المتغيرات', 'الشروط والحلقات', 'الدوال', 'grep وsed وawk', 'الجدولة بـ cron'],
    projects: ['سكربت نسخ احتياطي', 'مراقب مساحة القرص مع تنبيه', 'محلل سجلات بسيط'],
    resources: [R.bashManual, R.missing, R.bandit],
  },
  {
    id: 'html', name: 'HTML', type: 'markup', logo: '/logos/html.svg', year: 1993,
    paradigm: 'ترميز وصفي (ليست لغة برمجة)', typing: 'لا ينطبق', exec: 'يعرضها المتصفح',
    summary: 'لغة ترميز تحدد بنية صفحة الويب ومعناها: العناوين والفقرات والروابط والصور والنماذج. لا تحتوي على منطق برمجي.',
    uses: ['بناء هيكل صفحات الويب', 'رسائل البريد المنسقة', 'الوثائق والمحتوى'],
    beginner: { level: 'high', note: 'أسهل نقطة بداية في الويب على الإطلاق.' },
    tracks: ['frontend', 'fullstack', 'ui-ux', 'vibe-coding'],
    pros: ['سهلة جدًا', 'أساس كل صفحة ويب', 'الكتابة الدلالية تحسن الوصول ومحركات البحث'],
    cons: ['لا منطق برمجي فيها', 'تحتاج CSS للتنسيق وJavaScript للتفاعل'],
    code: `<!doctype html>
<html lang="ar" dir="rtl">
  <head><meta charset="utf-8" /><title>صفحتي</title></head>
  <body>
    <main>
      <h1>مرحبًا، أنا سارة</h1>
      <p>طالبة علوم حاسب مهتمة بتطوير الويب.</p>
      <a href="mailto:me@example.com">تواصل معي</a>
    </main>
  </body>
</html>`,
    roadmap: ['بنية المستند', 'العناوين والنصوص', 'الروابط والصور', 'القوائم والجداول', 'النماذج والحقول', 'العناصر الدلالية', 'إمكانية الوصول', 'دعم العربية (lang وdir)'],
    projects: ['صفحة سيرة ذاتية', 'صفحة وصفة طبخ', 'نموذج تسجيل في فعالية'],
    resources: [R.mdnHtml, R.mdnLearn],
  },
  {
    id: 'css', name: 'CSS', type: 'style', logo: '/logos/css.svg', year: 1996,
    paradigm: 'تنسيق تصريحي (ليست لغة برمجة)', typing: 'لا ينطبق', exec: 'يطبقها المتصفح',
    summary: 'لغة تنسيق تحدد شكل صفحات الويب: الألوان والخطوط والمسافات وتخطيط العناصر والتجاوب مع الشاشات.',
    uses: ['تنسيق صفحات الويب', 'التصميم المتجاوب', 'الحركات البسيطة'],
    beginner: { level: 'high', note: 'البداية سهلة، وإتقان التخطيط يحتاج تدريبًا.' },
    tracks: ['frontend', 'fullstack', 'ui-ux', 'vibe-coding'],
    pros: ['تحكم كامل في الشكل', 'Flexbox وGrid قويان جدًا', 'خصائص منطقية تدعم العربية'],
    cons: ['الأولوية والتوارث محيران للمبتدئ', 'صعوبة التنظيم في المشاريع الكبيرة دون منهجية'],
    code: `/* بطاقة بسيطة تتكيف مع الشاشة */
.card {
  padding: 1.5rem;
  border: 1px solid #e4e7e5;
  border-radius: 12px;
  margin-inline: auto;
  max-width: 40rem;
}

@media (max-width: 600px) {
  .card { padding: 1rem; }
}`,
    roadmap: ['المحددات والأولوية', 'نموذج الصندوق', 'الألوان والخطوط', 'Flexbox', 'Grid', 'التصميم المتجاوب', 'المتغيرات', 'الخصائص المنطقية للعربية'],
    projects: ['تنسيق صفحة السيرة الذاتية', 'إعادة بناء واجهة موقع مشهور', 'صفحة هبوط متجاوبة'],
    resources: [R.mdnCss, R.mdnLayout, R.webDevCss],
  },
];

export const getLanguage = (id) => languages.find((l) => l.id === id);
