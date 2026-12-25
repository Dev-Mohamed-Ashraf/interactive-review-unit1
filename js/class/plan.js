/* =========================================================
 * class/plan.js — «حل في الحصة» (term 2): every lesson of the term-2 book, in book order.
 * Titles follow each language's own book (part 2, contents page). A lesson whose questions
 * are not written yet shows as "coming soon"; its content file calls RV.addClass.
 * ========================================================= */
RV.classPlan = [
  { chapter: 5, title: { ar: 'جمع البيانات وتنقيتها', en: 'Data Collection and Cleaning' }, lessons: [
    { id: '5-1', title: { ar: 'طرق جمع البيانات', en: 'Methods of Data Collection' } },
    { id: '5-2', title: { ar: 'تنقية البيانات وتحويلها', en: 'Data Cleaning and Transformation' } },
    { id: '5-3', title: { ar: 'البيانات المفتوحة وواجهات برمجة التطبيقات', en: 'Open Data and APIs' } },
  ] },
  { chapter: 6, title: { ar: 'التحليل والتواصل', en: 'Analysis and Communication' }, lessons: [
    { id: '6-1', title: { ar: 'الاستدلال الإحصائي', en: 'Statistical Inference' } },
    { id: '6-2', title: { ar: 'استخدام تحليل الانحدار وتقييمه', en: 'Use and Evaluation of Regression Analysis' } },
    { id: '6-3', title: { ar: 'تمثيل البيانات المرئي والتواصل', en: 'Data Visualization and Communication' } },
  ] },
  { chapter: 7, title: { ar: 'التعلم الآلي والذكاء الاصطناعي', en: 'Machine Learning and Artificial Intelligence' }, lessons: [
    { id: '7-1', title: { ar: 'أساسيات التعلم الآلي', en: 'The Basics of Machine Learning' } },
    { id: '7-2', title: { ar: 'الشبكات العصبية والتعلم العميق', en: 'Neural Networks and Deep Learning' } },
    { id: '7-3', title: { ar: 'نماذج اللغة الكبيرة والذكاء الاصطناعي التوليدي', en: 'Large Language Models (LLM) and Generative AI' } },
  ] },
];
