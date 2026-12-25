/* =========================================================
 * class/class-5-1-asm.js — lesson 5-1, questions worded like the ministry
 * assessments (term-1 «التقييمات» style: «اشرح… موضحًا»، «وضح المقصود بـ»،
 * «قارن بإيجاز بين… من حيث»، «أي من الخيارات التالية يمثل…»، «ما المصطلح الذي يشير إلى…»).
 * Essay ones are model-answer choices. All of them form one extra part, «أسئلة على نمط
 * التقييمات», after the book parts; each question's tag names the lesson section it covers.
 * ========================================================= */
(function () {
  const ASM = { ar: "📝 على نمط التقييمات", en: "📝 Assessment style" };
  const ASM_E = { ar: "📝 مقالي على نمط التقييمات ← اختار الإجابة النموذجية", en: "📝 Assessment-style essay → pick the model answer" };
  const SEC = {
    stage: { ar: "مرحلة جمع البيانات", en: "The data-collection stage" },
    types: { ar: "البيانات الأولية والثانوية", en: "Primary & secondary data" },
    sampling: { ar: "أخذ العينات", en: "Sampling" },
    bias: { ar: "تحيز أخذ العينات", en: "Sampling bias" },
    engineer: { ar: "موقف تطبيقي", en: "Applied situation" },
    review: { ar: "الدرس كله", en: "The whole lesson" },
  };
  const all = [];
  const add = (sec, qs) => qs.forEach((q) => {
    const s = SEC[sec];
    q.tag = q.tag === ASM_E
      ? { ar: "✍️ مقالي · " + s.ar + " ← اختار الإجابة النموذجية", en: "✍️ Essay · " + s.en + " → pick the model answer" }
      : { ar: "📝 " + s.ar, en: "📝 " + s.en };
    all.push({ sec, q });
  });

  /* ───── 1 · the data-collection stage ───── */
  add("stage", [
    { widget: "mcq", tag: ASM, prompt: { ar: "ما المرحلة التي يُخطَّط فيها لما سيُجمع من بيانات وكيفية جمعه بما يتماشى مع غرض التحليل؟", en: "Which stage involves planning what data to gather and how, in line with the purpose of the analysis?" },
      options: [
        { ar: "مرحلة جمع البيانات", en: "The data-collection stage" },
        { ar: "مرحلة تنظيم البيانات وتنظيفها", en: "The data-organizing and cleaning stage" },
        { ar: "مرحلة تحليل البيانات وتفسيرها", en: "The data-analysis and interpretation stage" },
        { ar: "مرحلة عرض النتائج في مخططات", en: "The stage of presenting results in charts" },
      ], answer: 0,
      whyNot: [null,
        { ar: "التنظيم بييجي **بعد** ما البيانات تتجمع؛ مفيش حاجة تتنظم قبل ما تتجمع.", en: "Organizing comes **after** the data is gathered; nothing can be organized before it exists." },
        { ar: "التحليل بيشتغل على بيانات **موجودة**؛ التخطيط لإيه هيتجمع ده قبل التحليل بمرحلتين.", en: "Analysis works on data that **already exists**; planning what to gather comes well before it." },
        { ar: "العرض آخر خطوة، بعد ما يكون فيه نتايج أصلًا.", en: "Presenting is the last step, once there are results at all." }],
      why: { ar: "تعريف الكتاب لـ«جمع البيانات»: **المرحلة الأولى** اللي بنخطط فيها **إيه** اللي هيتجمع و**إزاي**، بحيث يتماشى مع غرض التحليل.", en: "The book's definition of data collection: **the first stage**, planning **what** to gather and **how**, in line with the purpose." },
      ex: { ar: "قبل ما توزع استبيان «رضا الطلاب عن الكانتين» بتقرر: هسأل مين؟ عن إيه؟ وإمتى؟ — ده كله جمع بيانات.", en: "Before handing out a canteen survey you decide: ask whom, about what, and when? All of that is data collection." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "أي من الخيارات التالية يمثل النتيجة المتوقعة لجمع بيانات غير مناسبة لغرض التحليل؟", en: "Which of the following is the expected result of collecting data that does not suit the purpose of the analysis?" },
      options: [
        { ar: "نتائج مضللة حتى لو كان التحليل دقيقًا", en: "Misleading results, even if the analysis is precise" },
        { ar: "نتائج صحيحة بشرط زيادة حجم البيانات", en: "Correct results, as long as the data is larger" },
        { ar: "نتائج صحيحة إذا نُظمت البيانات في جداول", en: "Correct results if the data is organized in tables" },
        { ar: "تأخير بسيط في التحليل دون أثر على النتائج", en: "A small delay in analysis with no effect on results" },
      ], answer: 0,
      whyNot: [null,
        { ar: "بيانات كتير مش مناسبة = غلط أكبر، مش صح. الكمية مش بتصلّح إن البيانات مش بتجاوب سؤالك.", en: "More unsuitable data = a bigger mistake, not a right answer. Quantity doesn't fix data that doesn't answer your question." },
        { ar: "الجدول بيرتّب البيانات بس؛ لو هي مش مناسبة هتفضل مش مناسبة وهي متنظمة.", en: "A table only arranges data; unsuitable data stays unsuitable when neatly arranged." },
        { ar: "الأثر مش «تأخير»: النتيجة نفسها بتطلع غلط.", en: "The effect isn't a \"delay\": the result itself comes out wrong." }],
      why: { ar: "الكتاب: لو البيانات اتجمعت بشكل غير مناسب للغرض، النتايج ممكن تبقى **مضللة** مهما كان التنظيم والتحليل دقيقين.", en: "The book: if data is collected in a way that doesn't fit the purpose, results can be **misleading** however careful the organizing and analysis are." },
      ex: { ar: "عايز تعرف «هل الطلاب راضيين عن الكانتين؟» وجمعت درجاتهم في الرياضة. هتحلل بدقة… بس ولا رقم فيهم بيجاوب سؤالك.", en: "You want to know if students like the canteen but you collected their maths marks. Analyse them perfectly — not one number answers your question." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "وضح المقصود بمرحلة «جمع البيانات»، ولماذا تُعد أساس التحليل الجيد؟", en: "Explain what is meant by the data-collection stage, and why it is the basis of good analysis." },
      options: [
        { ar: "هي المرحلة الأولى التي يُخطط فيها لما سيُجمع وكيف وفقًا لغرض التحليل؛ لأن التحليل يُبنى عليها، فإن كانت غير مناسبة جاءت النتائج مضللة مهما كان التحليل دقيقًا", en: "It is the first stage, planning what to gather and how according to the purpose; analysis is built on it, so if it is unsuitable the results are misleading however precise the analysis" },
        { ar: "هي المرحلة الأخيرة التي تُعرض فيها النتائج على الجمهور؛ لأنها تحدد مدى اقتناع الجمهور بالنتائج النهائية للدراسة بغض النظر عن طريقة جمع البيانات الأصلية", en: "It is the last stage, presenting results to an audience; it decides how convinced the audience is, whatever way the original data was gathered" },
        { ar: "هي مرحلة تصحيح الأخطاء في البيانات بعد تحليلها؛ لأن الأخطاء لا تظهر إلا بعد التحليل، فيمكن دائمًا إصلاح أي بيانات غير مناسبة في هذه المرحلة", en: "It is the stage of fixing errors after analysis; errors only appear after analysis, so any unsuitable data can always be repaired then" },
        { ar: "هي جمع أكبر كمية ممكنة من البيانات من أي مصدر متاح؛ لأن كثرة البيانات وحدها تضمن صحة النتائج مهما كان المصدر أو الغرض من التحليل", en: "It is gathering as much data as possible from any source; quantity alone guarantees correct results whatever the source or purpose" },
      ], answer: 0,
      whyNot: [null,
        { ar: "دي بتوصف **العرض**، وهو آخر حاجة. الجمع **أول** حاجة.", en: "That describes **presenting**, which is last. Collection is **first**." },
        { ar: "الكتاب بيقول العكس: الغلط اللي في الجمع **مش** بيتصلّح بعدين بالتحليل.", en: "The book says the opposite: a collection mistake is **not** repaired later by analysis." },
        { ar: "الكمية مش هدف؛ المهم إن البيانات **تناسب الغرض**.", en: "Quantity isn't the goal; what matters is that the data **fits the purpose**." }],
      why: { ar: "الإجابة النموذجية فيها حاجتين لازم يتكتبوا: (1) **التعريف**: أول مرحلة، تخطيط إيه وإزاي حسب الغرض. (2) **السبب**: التحليل مبني عليها، فلو مش مناسبة ← نتايج مضللة.", en: "A full answer needs two things: (1) **definition**: first stage, plan what and how by purpose. (2) **reason**: analysis is built on it, so if unsuitable → misleading results." },
      ex: { ar: "زي أساس العمارة: لو الأساس مايل، مفيش دهان ولا تشطيب يعدّلها.", en: "Like a building's foundation: if it's crooked, no paint or finishing makes the building straight." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "اشرح العلاقة بين جودة جمع البيانات وجودة الاستنتاجات، موضحًا ذلك بمثال.", en: "Explain the link between the quality of data collection and the quality of conclusions, with an example." },
      options: [
        { ar: "جودة الاستنتاجات لا تتجاوز جودة البيانات؛ فلو سُئل طلاب صف واحد عن رأي المدرسة كلها، تكون الحسابات صحيحة لكن الاستنتاج لا يصح تعميمه", en: "Conclusions can't be better than the data; ask one grade about the whole school and the sums are right but the conclusion can't be generalized" },
        { ar: "لا توجد علاقة بينهما؛ فالاستنتاجات تعتمد على مهارة التحليل فقط، فلو سُئل صف واحد يكفي أن تكون الحسابات صحيحة ليصح التعميم على المدرسة", en: "There is no link; conclusions depend only on analysis skill, so asking one grade is fine if the sums are right" },
        { ar: "العلاقة عكسية؛ فكلما قلّت جودة البيانات اضطر المحلل إلى التدقيق أكثر، فتصبح الاستنتاجات أدق من استنتاجات البيانات الجيدة", en: "The link is reversed; worse data makes the analyst check harder, so the conclusions become more precise than with good data" },
        { ar: "الجودة تتعلق بالشكل فقط؛ فالاستنتاج يكون صحيحًا إذا عُرضت البيانات في جداول ومخططات منظمة وواضحة للقارئ", en: "Quality is only about looks; a conclusion is right if the data is shown in neat, clear tables and charts" },
      ], answer: 0,
      whyNot: [null,
        { ar: "مهارة التحليل مش بتعوّض بيانات جاية من فئة واحدة. الحساب يبقى صح، والتعميم غلط.", en: "Analysis skill can't make up for data from one group. The maths is right, the generalization is wrong." },
        { ar: "مفيش «تدقيق» بيحوّل بيانات وحشة لاستنتاج كويس. الغلط في الأصل.", en: "No amount of \"checking harder\" turns bad data into a good conclusion. The flaw is at the source." },
        { ar: "الشكل الحلو مش دليل صحة؛ جدول شيك لبيانات متحيزة = نتيجة متحيزة شيك.", en: "Neat looks are no proof; a smart table of biased data = a smart-looking biased result." }],
      why: { ar: "الفكرة الأساسية: **التحليل الجيد يبدأ بالجمع الجيد**. السؤال بيطلب «موضحًا بمثال» — فالإجابة النموذجية لازم يبقى فيها مثال حقيقي.", en: "Key Fact: **good analysis starts with good collection**. The question says \"with an example\", so the model answer must include a real one." },
      ex: { ar: "نتيجة «90% من المدرسة بيحبوا الكورة» من عينة فريق الكورة بس = حساب صح ونتيجة متضللة.", en: "\"90% of the school love football\" from the football team only = correct sums, misleading result." } },
  ]);

  /* ───── 2 · primary & secondary data ───── */
  add("types", [
    { widget: "mcq", tag: ASM, prompt: { ar: "ما المصطلح الذي يشير إلى بيانات يجمعها الباحث مباشرة لغرض الدراسة الحالية؟", en: "What is the term for data the researcher collects directly for the current study?" },
      options: [
        { ar: "البيانات الأولية", en: "Primary data" },
        { ar: "البيانات الثانوية", en: "Secondary data" },
        { ar: "البيانات المفقودة", en: "Missing data" },
        { ar: "بيانات الحصر الشامل", en: "Complete-survey data" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الثانوية **موجودة مسبقًا** وجمعها غيرك (أو إنت زمان لغرض تاني).", en: "Secondary data **already exists**, collected by others (or by you earlier, for another purpose)." },
        { ar: "«مفقودة» يعني قيم ناقصة جوه البيانات، مش نوع من حيث مين جمعها.", en: "\"Missing\" means gaps inside data, not a type based on who collected it." },
        { ar: "الحصر الشامل **طريقة** (نسأل الكل)، مش نوع بيانات أولية/ثانوية.", en: "A complete survey is a **method** (ask everyone), not the primary/secondary type." }],
      why: { ar: "كلمة السر: **مباشرة + للغرض الحالي** = أولية.", en: "Key words: **directly + for the current purpose** = primary." },
      ex: { ar: "استبيان عملته النهارده لفصلك عن ساعات النوم = بيانات أولية.", en: "A sleep-hours questionnaire you ran in your class today = primary data." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "أي من الخيارات الآتية يمثل المفهوم الدقيق لـ«البيانات الثانوية»؟", en: "Which of the following is the accurate concept of \"secondary data\"?" },
      options: [
        { ar: "بيانات موجودة مسبقًا يُعاد استخدامها لغرض آخر", en: "Existing data that is reused for another purpose" },
        { ar: "بيانات تُجمع حديثًا بالمقابلات والملاحظة", en: "Data newly gathered by interviews and observation" },
        { ar: "بيانات أقل أهمية من البيانات الأولية دائمًا", en: "Data that is always less important than primary" },
        { ar: "بيانات تُجمع مرتين للتأكد من صحتها", en: "Data collected twice to check that it is correct" },
      ], answer: 0,
      whyNot: [null,
        { ar: "المقابلات والملاحظة أمثلة **الأولية** في الكتاب.", en: "Interviews and observation are the book's examples of **primary** data." },
        { ar: "«ثانوية» مش معناها «أقل أهمية» — معناها **جمعها غيرك قبل كده**. ممكن تبقى أهم مصدر عندك.", en: "\"Secondary\" doesn't mean \"less important\" — it means **collected before by someone else**. It can be your main source." },
        { ar: "مفيش تعريف كده؛ الفرق بين النوعين هو **مين جمع ولأي غرض**.", en: "No such definition; the difference is **who collected it and for what purpose**." }],
      why: { ar: "تعريف الكتاب: **موجودة مسبقًا ويعاد استخدامها** (إحصاءات حكومية، تقارير، قواعد بيانات منشورة…).", en: "The book: **already exists and is reused** (government statistics, reports, published databases…)." },
      ex: { ar: "نسب النجاح المنشورة على موقع الوزارة لما تستخدمها في بحثك = بيانات ثانوية.", en: "Pass rates published on the ministry website, used in your project = secondary data." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "قارن بإيجاز بين «البيانات الأولية» و«البيانات الثانوية» من حيث المصدر والغرض.", en: "Briefly compare primary and secondary data in terms of source and purpose." },
      options: [
        { ar: "الأولية: يجمعها الباحث بنفسه مباشرة لغرض دراسته الحالية. الثانوية: جمعها آخرون (أو هو سابقًا) لغرض آخر، ويُعاد استخدامها", en: "Primary: collected by the researcher directly for the current study. Secondary: collected by others (or earlier) for another purpose, and reused" },
        { ar: "الأولية: بيانات حكومية رسمية منشورة لكل الناس. الثانوية: بيانات يجمعها الباحث بنفسه بالاستبيانات لغرض دراسته الحالية", en: "Primary: official government data published for all. Secondary: data the researcher gathers by questionnaires for the current study" },
        { ar: "الأولية: البيانات الأهم في الدراسة دائمًا مهما كان مصدرها. الثانوية: البيانات الأقل أهمية التي تُستخدم فقط عند الضرورة", en: "Primary: always the most important data, whatever its source. Secondary: less important data used only when necessary" },
        { ar: "لا يوجد فرق في المصدر أو الغرض؛ الفرق الوحيد أن الأولية رقمية والثانوية نصية مكتوبة في التقارير والكتب", en: "No difference in source or purpose; the only difference is that primary is numeric and secondary is text in reports" },
      ], answer: 0,
      whyNot: [null,
        { ar: "دي متعكسة بالظبط: الحكومية المنشورة = **ثانوية**، واللي بتجمعه بالاستبيان = **أولية**.", en: "Exactly reversed: published government data = **secondary**; what you gather by questionnaire = **primary**." },
        { ar: "«أولية/ثانوية» مش ترتيب أهمية؛ ده ترتيب **مين جمع ولأي غرض**.", en: "Primary/secondary isn't a ranking of importance; it's about **who collected and why**." },
        { ar: "الاتنين ممكن يبقوا أرقام أو نصوص. الفرق في **المصدر والغرض**.", en: "Both can be numbers or text. The difference is **source and purpose**." }],
      why: { ar: "«قارن من حيث» = لازم تكتب **نفس النقطتين** للاتنين: المصدر (مين جمع) والغرض (لغرضي ولا لغرض تاني).", en: "\"Compare in terms of\" = write the **same two points** for both: source (who collected) and purpose (mine or another)." },
      ex: { ar: "ساعات نومكم اللي سألتكم عنها النهارده = أولية. تقرير منظمة الصحة عن نوم المراهقين = ثانوية.", en: "Your class's sleep hours I asked about today = primary. A WHO report on teenagers' sleep = secondary." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "اذكر ثلاثة أمثلة لطرق جمع البيانات الأولية، ومثالين لمصادر البيانات الثانوية.", en: "State three ways of collecting primary data and two sources of secondary data." },
      options: [
        { ar: "الأولية: الاستبيانات، والمقابلات، والملاحظة المباشرة. الثانوية: الإحصاءات الحكومية المنشورة، والتقارير وقواعد البيانات الجاهزة", en: "Primary: questionnaires, interviews, direct observation. Secondary: published government statistics, ready reports and databases" },
        { ar: "الأولية: الإحصاءات الحكومية، والتقارير المنشورة، وقواعد البيانات. الثانوية: الاستبيانات التي يوزعها الباحث، والمقابلات التي يجريها بنفسه", en: "Primary: government statistics, published reports, databases. Secondary: questionnaires the researcher hands out, interviews they run" },
        { ar: "الأولية: المخططات البيانية، والجداول، والمتوسطات الحسابية. الثانوية: الانحراف المعياري، والمدرجات التكرارية للبيانات", en: "Primary: charts, tables, means. Secondary: standard deviation and histograms of the data" },
        { ar: "الأولية: التجارب والمقابلات وتقارير الوزارة. الثانوية: الاستبيانات والملاحظة المباشرة التي يجريها الباحث لغرض دراسته", en: "Primary: experiments, interviews and ministry reports. Secondary: questionnaires and direct observation the researcher runs for the study" },
      ], answer: 0,
      whyNot: [null,
        { ar: "متعكسة: الحكومية والتقارير جاهزة = ثانوية. الاستبيان والمقابلة اللي إنت بتعملهم = أولية.", en: "Reversed: government stats and reports are ready-made = secondary. Your questionnaire and interviews = primary." },
        { ar: "دي **أدوات عرض وحساب**، مش طرق جمع ولا مصادر بيانات.", en: "Those are **display and calculation tools**, not ways of collecting or sources of data." },
        { ar: "خلطت: «تقارير الوزارة» ثانوية، والاستبيان والملاحظة اللي بتعملها لغرضك أولية.", en: "Mixed up: ministry reports are secondary; your own questionnaire and observation are primary." }],
      why: { ar: "أمثلة الكتاب للأولية: **الاستبيانات، المقابلات، الملاحظات، التجارب**. للثانوية: **إحصاءات حكومية، تقارير، قواعد بيانات منشورة**.", en: "Book examples, primary: **questionnaires, interviews, observations, experiments**. Secondary: **government statistics, reports, published databases**." },
      ex: { ar: "قاعدة سريعة: لو **إنت** بتسأل/بتشوف/بتجرب دلوقتي ← أولية. لو بتقرا حاجة **جاهزة** ← ثانوية.", en: "Quick rule: if **you** ask/watch/test now → primary. If you read something **ready-made** → secondary." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "افترض أن باحثًا يريد دراسة متوسط ساعات نوم طلاب مدرسته، فاستخدم تقريرًا منشورًا عن نوم المراهقين في دولة أخرى. ما نوع البيانات، وما الذي ينبغي عليه التحقق منه؟", en: "A researcher wants the average sleep hours of students in his school and uses a published report on teenagers' sleep in another country. What type of data is it, and what should he check?" },
      options: [
        { ar: "ثانوية؛ وعليه التحقق من مناسبتها لسؤاله: طريقة جمعها وتعريفاتها ونقصها وتحيزها، لأنها جُمعت لمجتمع آخر غير طلاب مدرسته", en: "Secondary; he must check it fits his question — how it was gathered, its definitions, gaps and bias — since it was collected for a different population" },
        { ar: "أولية؛ لأنه هو من اختار التقرير بنفسه لدراسته، فلا يحتاج إلى التحقق من أي شيء ويمكنه تعميم النتائج على مدرسته مباشرة", en: "Primary; he chose the report himself for his study, so he need not check anything and can apply it to his school directly" },
        { ar: "ثانوية؛ ولا يحتاج إلى التحقق منها، لأن أي تقرير منشور يكون دقيقًا ومناسبًا لكل الدراسات في أي مكان وزمان", en: "Secondary; he need not check it, because any published report is accurate and suits every study anywhere and anytime" },
        { ar: "أولية؛ لكن عليه أن يجمعها مرة ثانية من طلاب الدولة الأخرى بنفسه حتى تصبح بيانات ثانوية صالحة للاستخدام", en: "Primary; but he must gather it again himself from that country's students so that it becomes usable secondary data" },
      ], answer: 0,
      whyNot: [null,
        { ar: "إنه «اختار» التقرير مش معناه إنه «جمع» البيانات. اللي جمعها غيره ← ثانوية.", en: "\"Choosing\" a report isn't \"collecting\" the data. Someone else collected it → secondary." },
        { ar: "النشر مش ضمان. تقرير عن دولة تانية ممكن مايناسبش طلاب مدرستك خالص.", en: "Publication is no guarantee. A report about another country may not fit your school at all." },
        { ar: "لو جمعها بنفسه تبقى **أولية**، مش ثانوية. والإجابة كلها ملخبطة.", en: "If he gathered it himself it would be **primary**, not secondary. The answer is muddled." }],
      why: { ar: "الكتاب: قبل ما تستخدم بيانات ثانوية **افحص مناسبتها لسؤالك**: طريقة جمعها، تعريفاتها، نقصها، تحيزها.", en: "The book: before using secondary data, **check it fits your question**: how it was collected, definitions, gaps, bias." },
      ex: { ar: "تقرير بيقول «المراهق بينام 8 ساعات» في بلد الدراسة فيه بتبدأ 9 الصبح؛ في مدرستك بتبدأ 7 — الرقم مش هينطبق.", en: "A report says teens sleep 8 hours where school starts at 9; yours starts at 7 — the figure won't apply." } },
  ]);

  /* ───── 3 · sampling ───── */
  add("sampling", [
    { widget: "mcq", tag: ASM, prompt: { ar: "ما المصطلح الذي يشير إلى المجموعة الكاملة من الأفراد أو العناصر التي يشملها التحليل؟", en: "What is the term for the whole group of individuals or items that the analysis covers?" },
      options: [
        { ar: "المجتمع الإحصائي", en: "The population" },
        { ar: "العينة", en: "The sample" },
        { ar: "إطار المعاينة (القائمة)", en: "The sampling frame" },
        { ar: "الطبقة", en: "The stratum" },
      ], answer: 0,
      whyNot: [null,
        { ar: "العينة **جزء** من المجتمع — اللي اتسأل فعلًا.", en: "A sample is **part** of the population — those actually surveyed." },
        { ar: "الإطار **قائمة** بنختار منها، مش المجموعة اللي النتيجة بتتكلم عنها.", en: "A frame is a **list** to choose from, not the group the result is about." },
        { ar: "الطبقة **فئة** جوه المجتمع (زي صف دراسي)، مش المجتمع كله.", en: "A stratum is a **group inside** the population (like one grade), not the whole." }],
      why: { ar: "مصطلح الهامش: **المجتمع الإحصائي = المجموعة الكاملة التي يشملها التحليل**.", en: "Margin term: **population = the whole group the analysis covers**." },
      ex: { ar: "عايز رأي «كل طلاب المدرسة» (800)؟ الـ800 هما المجتمع، حتى لو هتسأل 40 بس.", en: "Want the view of \"all 800 students\"? The 800 are the population, even if you ask 40." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "ما الذي يميز «المعاينة الطبقية» عن «المعاينة العشوائية البسيطة»؟", en: "What distinguishes stratified sampling from simple random sampling?" },
      options: [
        { ar: "تقسيم المجتمع إلى فئات ثم الاختيار عشوائيًا من كل فئة", en: "Splitting the population into groups, then picking randomly from each" },
        { ar: "اختيار أي أفراد يسهل الوصول إليهم دون الحاجة إلى قائمة", en: "Choosing whoever is easy to reach, with no list" },
        { ar: "سؤال كل أفراد المجتمع دون أي اختيار", en: "Asking every member of the population, no selection" },
        { ar: "الاختيار من فئة واحدة فقط هي الأكبر عددًا", en: "Picking only from the one largest group" },
      ], answer: 0,
      whyNot: [null,
        { ar: "دي مش طريقة معاينة سليمة أصلًا — دي **عينة متحيزة** (الأسهل في الوصول).", en: "That isn't a sound sampling method at all — it's a **biased sample** (easiest to reach)." },
        { ar: "سؤال الكل = **حصر شامل**، مش معاينة.", en: "Asking everyone = a **complete survey**, not sampling." },
        { ar: "الطبقية بتاخد من **كل** طبقة؛ من طبقة واحدة بس = تحيز.", en: "Stratified takes from **every** stratum; only one group = bias." }],
      why: { ar: "البسيطة: قرعة **واحدة** على الكل. الطبقية: **قسّم لطبقات** (صف، عمر…) وبعدين قرعة **جوه كل طبقة**.", en: "Simple: **one** lottery over everyone. Stratified: **split into strata** (grade, age…), then a lottery **inside each**." },
      ex: { ar: "مدرسة فيها 3 صفوف: البسيطة ممكن صدفةً تجيب أغلب العينة من صف واحد؛ الطبقية بتضمن إن كل صف ليه نصيب.", en: "A school with 3 grades: simple random might by chance draw mostly one grade; stratified guarantees each grade a share." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "ما المقصود بـ«الحصر الشامل»؟", en: "What is meant by a \"complete survey\" (census)?" },
      options: [
        { ar: "جمع البيانات من جميع أفراد المجتمع الإحصائي", en: "Collecting data from every member of the population" },
        { ar: "جمع البيانات من عينة كبيرة الحجم فقط", en: "Collecting data from a large sample only" },
        { ar: "تلخيص البيانات في جدول شامل واحد", en: "Summarizing the data in one complete table" },
        { ar: "جمع كل أنواع البيانات الأولية والثانوية", en: "Collecting every kind of primary and secondary data" },
      ], answer: 0,
      whyNot: [null,
        { ar: "عينة كبيرة برضه **عينة** — جزء. الحصر = **الكل**.", en: "A large sample is still a **sample** — a part. A census = **everyone**." },
        { ar: "الحصر طريقة **جمع**، مش طريقة عرض في جدول.", en: "A census is a way of **collecting**, not of tabling results." },
        { ar: "«شامل» هنا معناها كل **الأفراد**، مش كل أنواع البيانات.", en: "\"Complete\" means every **member**, not every type of data." }],
      why: { ar: "الحصر الشامل = **نسأل الكل**؛ وده ممكن لما المجتمع صغير. لما يكون كبير بنلجأ للعينة.", en: "A census = **ask everyone**; possible when the population is small. When it's large, we sample." },
      ex: { ar: "تسأل الـ30 طالب اللي في فصلك كلهم = حصر شامل للفصل.", en: "Asking all 30 students in your class = a census of the class." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "وضح المقصود بـ«أخذ العينات»، ولماذا يجب أن تكون العينة نموذجًا مصغرًا من المجتمع الإحصائي؟", en: "Explain what is meant by sampling, and why a sample should be a small model of the population." },
      options: [
        { ar: "دراسة جزء من المجتمع للاستدلال على الكل حين يتعذر دراسته كاملًا؛ ويجب أن تمثله لأن النتائج ستُعمم، وإلا كان التعميم خاطئًا", en: "Studying part of a population to infer the whole when it can't all be studied; it must represent it because results are generalized, so a poor model gives a wrong generalization" },
        { ar: "دراسة كل أفراد المجتمع واحدًا واحدًا؛ ويجب أن تكون نموذجًا مصغرًا لأن ذلك يجعل الحسابات أسهل وأسرع في جميع الحالات", en: "Studying every member one by one; it should be a small model because that makes the sums easier and faster in all cases" },
        { ar: "اختيار أفضل الأفراد في المجتمع فقط؛ ويجب أن تكون نموذجًا مصغرًا من المتفوقين حتى تكون النتائج إيجابية ومقنعة للجمهور", en: "Choosing only the best members; it should be a small model of top performers so results look positive and convincing" },
        { ar: "جمع بيانات ثانوية من تقارير سابقة منشورة؛ ويجب أن تكون نموذجًا مصغرًا لأن التقارير السابقة تكون دائمًا أكبر من اللازم للتحليل", en: "Gathering secondary data from old reports; it should be a small model because old reports are always too big to analyse" },
      ], answer: 0,
      whyNot: [null,
        { ar: "سؤال كل واحد = **حصر شامل**، مش أخذ عينات. والسبب مش «الحسابات أسهل».", en: "Asking everyone = a **census**, not sampling. And the reason isn't \"easier sums\"." },
        { ar: "اختيار المتفوقين بس = عينة **متحيزة** بالظبط، عكس المطلوب.", en: "Picking only top performers = a **biased** sample, the very opposite of the goal." },
        { ar: "أخذ العينات مش له علاقة بنوع البيانات (أولية/ثانوية)؛ ده اختيار **أفراد** من مجتمع.", en: "Sampling isn't about data type; it's choosing **members** of a population." }],
      why: { ar: "تحت الشكل 5.1.1: «حين يتعذر دراسة المجتمع بأكمله، تُدرس عينة منه للاستدلال على الكل»، و«من الضروري أن تكون العينة نموذجًا مصغرًا من المجتمع».", en: "Under Figure 5.1.1: when the whole population can't be studied, a sample is studied to infer the whole — and it must be a small model of it." },
      ex: { ar: "زي ما بتدوق معلقة من الشوربة بعد ما تقلّبها كويس: المعلقة لازم تشبه الحلّة كلها.", en: "Like tasting a spoon of soup after stirring well: the spoon must be like the whole pot." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "قارن بإيجاز بين «المعاينة العشوائية البسيطة» و«المعاينة الطبقية» من حيث طريقة الاختيار ومتى تُستخدم كل منهما.", en: "Briefly compare simple random and stratified sampling in terms of how members are chosen and when each is used." },
      options: [
        { ar: "البسيطة: فرصة متساوية لكل فرد بالقرعة من قائمة الكل. الطبقية: تقسيم إلى طبقات واختيار عشوائي من كل طبقة، وتناسب وجود فئات مختلفة مهمة", en: "Simple: each member has an equal chance by lottery from a full list; suits a similar population. Stratified: split into strata and pick randomly from each; suits important different groups" },
        { ar: "البسيطة: اختيار الأصدقاء ومن يسهل الوصول إليهم، وتناسب الوقت القصير. الطبقية: اختيار الطلاب المتفوقين فقط من كل فصل دراسي، وتناسب المسابقات العلمية", en: "Simple: picking friends and whoever is easy to reach; suits short time. Stratified: picking only top students from each class; suits competitions" },
        { ar: "البسيطة: سؤال جميع أفراد المجتمع بلا استثناء، وتناسب المجتمع الكبير. الطبقية: سؤال طبقة واحدة فقط من المجتمع، وتناسب المجتمع الصغير", en: "Simple: asking every member without exception; suits a large population. Stratified: asking only one stratum; suits a small population" },
        { ar: "لا فرق بينهما في طريقة الاختيار؛ الفرق الوحيد أن البسيطة تُستخدم مع البيانات الأولية والطبقية تُستخدم مع البيانات الثانوية", en: "No difference in how they choose; the only difference is that simple is used with primary data and stratified with secondary" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الاتنين دول **تحيز** مش طرق معاينة: الأسهل في الوصول، والمتفوقين بس.", en: "Both of those are **biased**, not sampling methods: easiest to reach, and top students only." },
        { ar: "سؤال الكل = حصر شامل، ومن طبقة واحدة = تحيز.", en: "Asking everyone = a census; one stratum only = bias." },
        { ar: "الفرق في **طريقة الاختيار** نفسها، ومالوش علاقة بأولية/ثانوية.", en: "The difference is the **way of choosing** itself, not primary/secondary." }],
      why: { ar: "البسيطة: **قرعة واحدة** على الكل (محتاجة إطار/قائمة بالكل). الطبقية: **طبقات + قرعة جوه كل طبقة**، بتفيد لما الفئات مختلفة في الحاجة اللي بندرسها.", en: "Simple: **one lottery** over all (needs a full list). Stratified: **strata + a lottery inside each**, useful when groups differ in what we study." },
      ex: { ar: "وقت المذاكرة بيختلف جدًا بين أولى وتالتة ثانوي ← الطبقية أنسب، علشان كل صف يتمثل بنسبته.", en: "Study time differs a lot between grade 10 and grade 12 → stratified fits, so each grade is represented in proportion." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "اشرح لماذا تختلف موثوقية الاستنتاجات باختلاف طريقة أخذ العينات، موضحًا ذلك بمثال.", en: "Explain why the reliability of conclusions changes with the sampling method, with an example." },
      options: [
        { ar: "لأن طريقة الاختيار تحدد مدى تمثيل العينة للمجتمع؛ فعينة عشوائية من كل الصفوف تمثل المدرسة، وفريق الكرة وحده لا يمثلها", en: "Because the way of choosing decides how well the sample represents the population; a random sample from all grades represents the school, the football team alone doesn't, however many" },
        { ar: "لأن بعض طرق أخذ العينات تحتاج حسابات أكثر من غيرها؛ فكلما زادت الحسابات زادت الموثوقية حتى لو سُئل فريق الكرة وحده دون غيره", en: "Because some methods need more calculation; the more sums, the more reliable, even if only the football team is asked" },
        { ar: "لأن الموثوقية تعتمد على عدد الأوراق المستخدمة في الاستبيان؛ فالاستبيان الطويل أكثر موثوقية من القصير في كل الحالات", en: "Because reliability depends on how many pages the questionnaire has; a long one is more reliable than a short one in every case" },
        { ar: "لا تختلف الموثوقية أبدًا؛ فكل طرق أخذ العينات تعطي نفس النتيجة ما دام حجم العينة أكبر من مائة فرد", en: "Reliability never changes; all methods give the same result as long as the sample is over a hundred people" },
      ], answer: 0,
      whyNot: [null,
        { ar: "كمية الحسابات مالهاش علاقة بالتمثيل؛ فريق الكورة لوحده متحيز مهما حسبت.", en: "The amount of calculation has nothing to do with representation; the football team alone is biased however you compute." },
        { ar: "طول الاستبيان مش هو اللي بيحدد مين اتسأل.", en: "Questionnaire length doesn't decide who was asked." },
        { ar: "الحجم مش بيصلّح طريقة اختيار متحيزة؛ 500 من فئة واحدة = نفس التحيز.", en: "Size doesn't fix a biased method; 500 from one group = the same bias." }],
      why: { ar: "الكتاب: «تختلف موثوقية الاستنتاجات **اختلافًا كبيرًا** حسب طريقة أخذ العينات». السبب: الطريقة هي اللي بتقرر العينة تشبه المجتمع ولا لأ.", en: "The book: the reliability of conclusions **varies greatly** with the sampling method — because the method decides whether the sample resembles the population." },
      ex: { ar: "تسأل 100 طالب من **كل** الفصول بالقرعة ← نتيجة تثق فيها. تسأل 100 من فريق الكورة ← نتيجة عن فريق الكورة بس.", en: "Ask 100 students drawn from **all** classes → a result you can trust. Ask 100 from the football team → a result about the team only." } },
  ]);

  /* ───── 4 · sampling bias ───── */
  add("bias", [
    { widget: "mcq", tag: ASM, prompt: { ar: "ما المصطلح الذي يشير إلى عينة غير عادلة لا تمثل المجتمع الإحصائي تمثيلًا صحيحًا؟", en: "What is the term for an unfair sample that does not represent the population correctly?" },
      options: [
        { ar: "تحيز أخذ العينات", en: "Sampling bias" },
        { ar: "المعاينة الطبقية", en: "Stratified sampling" },
        { ar: "الحصر الشامل", en: "A complete survey" },
        { ar: "البيانات الثانوية", en: "Secondary data" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الطبقية طريقة **بتقلل** التحيز، مش اسم للعينة المتحيزة.", en: "Stratified sampling is a way to **reduce** bias, not the name of a biased sample." },
        { ar: "الحصر = سؤال الكل، فمفيش اختيار يتحيز أصلًا.", en: "A census asks everyone, so there's no selection to be biased." },
        { ar: "ده نوع بيانات حسب المصدر، مالوش علاقة بعدالة العينة.", en: "That's a data type by source, unrelated to how fair a sample is." }],
      why: { ar: "مصطلح الهامش: **تحيز أخذ العينات = عينة غير عادلة لا تمثل الكل تمثيلًا صحيحًا**.", en: "Margin term: **sampling bias = an unfair sample that misrepresents the whole**." },
      ex: { ar: "تسأل عن رأي المدرسة في الجدول وتختار طلاب تالتة بس ← تحيز أخذ عينات.", en: "Asking about the school timetable but choosing only grade 12 students → sampling bias." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "أي من الخيارات التالية يمثل مثالًا على «تحيز الاختيار الذاتي»؟", en: "Which of the following is an example of self-selection bias?" },
      options: [
        { ar: "استطلاع على صفحة المدرسة يجيب عنه من يرغب فقط", en: "A poll on the school page answered only by those who want to" },
        { ar: "سحب 50 اسمًا بالقرعة من كشف جميع الطلاب", en: "Drawing 50 names by lottery from the list of all students" },
        { ar: "اختيار عدد من كل صف بنسبة حجمه في المدرسة", en: "Picking from each grade in proportion to its size" },
        { ar: "سؤال جميع طلاب الفصل دون استثناء", en: "Asking every student in the class without exception" },
      ], answer: 0,
      whyNot: [null,
        { ar: "القرعة من كشف الكل = عشوائية بسيطة؛ كل واحد له فرصة.", en: "A lottery from the full list = simple random; everyone has a chance." },
        { ar: "ده معاينة طبقية بنسب — طريقة سليمة.", en: "That's proportional stratified sampling — a sound method." },
        { ar: "سؤال الكل = حصر شامل للفصل، مفيش اختيار.", en: "Asking everyone = a census of the class, no selection." }],
      why: { ar: "الاختيار الذاتي = **الناس هي اللي بتختار تشارك**، فاللي بيردوا غالبًا المهتمين جدًا أو أصحاب رأي قوي.", en: "Self-selection = **people choose to take part**, so responders tend to be the very keen or strongly opinionated." },
      ex: { ar: "بوست «إيه رأيك في الأكل؟» — اللي هيردوا غالبًا الزعلانين جدًا، والراضيين ساكتين.", en: "A \"what do you think of the food?\" post — mostly the very unhappy reply, the satisfied stay silent." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "ما هو نوع التحيز الذي ينتج عن إجراء استطلاع أمام محطة في وقت الظهيرة من أيام الأسبوع فقط؟", en: "What kind of bias comes from polling only outside a station on weekday afternoons?" },
      options: [
        { ar: "تحيز الوقت والموقع", en: "Time and location bias" },
        { ar: "تحيز الاستجابة", en: "Response bias" },
        { ar: "تحيز الاختيار الذاتي", en: "Self-selection bias" },
        { ar: "لا يوجد تحيز", en: "There is no bias" },
      ], answer: 0,
      whyNot: [null,
        { ar: "تحيز الاستجابة = الإجابة **نفسها** مش دقيقة؛ هنا المشكلة في **مين** اتسأل.", en: "Response bias = the **answer itself** is inaccurate; here the problem is **who** was asked." },
        { ar: "إنت اللي وقفت الناس، هما ماختاروش يشاركوا من نفسهم.", en: "You stopped the people; they didn't volunteer themselves." },
        { ar: "فيه تحيز: اللي في الشغل أو المدرسة وقت الظهر مش هيتسألوا.", en: "There is bias: people at work or school at that time are never asked." }],
      why: { ar: "الوقت والمكان **بيحصروا** العينة في فئة معينة (اللي بيعدّوا هناك في الوقت ده)، والباقيين غايبين.", en: "Time and place **limit** the sample to one group (whoever passes there then); everyone else is missing." },
      ex: { ar: "استطلاع في النادي يوم الجمعة الصبح عن «الناس بتحب الرياضة؟» — أكيد النتيجة هتطلع «أيوه».", en: "A Friday-morning poll at a sports club on \"do people like sport?\" — the answer will surely be \"yes\"." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "وضح المقصود بـ«تحيز أخذ العينات»، وكيف يؤدي إلى استنتاجات تبدو واثقة لكنها خاطئة؟", en: "Explain what is meant by sampling bias, and how it leads to conclusions that look confident but are wrong." },
      options: [
        { ar: "عندما تجعل طريقة الاختيار بعض الأفراد أكثر أو أقل احتمالًا للتمثيل؛ فتُحسب النتائج بدقة لكنها تصف فئة واحدة، فتبدو مؤكدة ولا تنطبق على الكل", en: "When the way of choosing makes some members more or less likely to be included, so the sample is unfair; results are computed precisely but describe one group, so they look sure yet don't apply to all" },
        { ar: "عندما يخطئ الباحث في الحسابات أثناء مرحلة التحليل؛ فتظهر النتائج بأرقام كبيرة تبدو مقنعة للقارئ رغم أن العينة كانت ممثلة للمجتمع الإحصائي تمامًا", en: "When the researcher makes calculation errors; results show big convincing numbers although the sample fully represented the population" },
        { ar: "عندما تكون العينة صغيرة الحجم فقط؛ فأي عينة كبيرة تكون غير متحيزة تلقائيًا مهما كانت طريقة اختيار أفرادها من المجتمع", en: "Only when the sample is small; any large sample is automatically unbiased, whatever the way its members were chosen" },
        { ar: "عندما تُعرض النتائج في مخططات غير واضحة؛ فيفهمها القارئ بشكل خاطئ رغم أن طريقة جمع البيانات وحساباتها كانت سليمة تمامًا", en: "When results are shown in unclear charts; the reader misreads them although the collection and the sums were completely sound" },
      ], answer: 0,
      whyNot: [null,
        { ar: "غلط الحساب حاجة، والتحيز حاجة تانية: التحيز في **اختيار العينة**، والحساب ممكن يكون مظبوط 100%.", en: "A maths error is one thing; bias is in **choosing the sample**, and the sums can be 100% right." },
        { ar: "الحجم مش بيمنع التحيز؛ 10,000 من فئة واحدة متحيزين برضه.", en: "Size doesn't prevent bias; 10,000 from one group are still biased." },
        { ar: "ده مشكلة **عرض**، مش تحيز أخذ عينات.", en: "That's a **presentation** problem, not sampling bias." }],
      why: { ar: "التحيز = **فرص غير متساوية**. «تبدو واثقة» لأن الأرقام محسوبة صح وممكن تكون كبيرة، بس «خاطئة» لأنها بتوصف فئة مش الكل.", en: "Bias = **unequal chances**. \"Looks confident\" because the numbers are right and may be large; \"wrong\" because they describe one group, not all." },
      ex: { ar: "«95% من الطلاب بيحبوا الحصة السابعة!» — والعينة كانت فصل واحد بيروّح بدري في الحصة دي.", en: "\"95% of students love period 7!\" — the sample was one class that goes home early that period." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "اذكر ثلاثة أشكال لتحيز أخذ العينات، مع ذكر مثال لكل منها.", en: "State three forms of sampling bias, giving an example of each." },
      options: [
        { ar: "الاختيار الذاتي: استطلاع يجيبه من يرغب فقط. الوقت والموقع: استطلاع أمام محطة ظهرًا. سهولة الوصول: سؤال الأصدقاء ومن في الفصل فقط", en: "Self-selection: a poll only keen people answer. Time/location: polling at a station at noon. Easy access: asking only friends and classmates" },
        { ar: "المعاينة الطبقية: اختيار من كل صف. العشوائية البسيطة: سحب الأسماء بالقرعة. الحصر الشامل: سؤال جميع الطلاب دون استثناء", en: "Stratified sampling: picking from each grade. Simple random: drawing names by lottery. Census: asking every student" },
        { ar: "البيانات الأولية: الاستبيان. البيانات الثانوية: تقارير الوزارة. البيانات المفقودة: الخلايا الفارغة في الجدول بعد إدخال البيانات", en: "Primary data: a questionnaire. Secondary data: ministry reports. Missing data: empty cells in the table after entry" },
        { ar: "الحساب الخاطئ: جمع الأرقام بشكل غلط. الرسم الخاطئ: مخطط بلا عنوان. الجدول الخاطئ: أعمدة غير مرتبة في التقرير النهائي", en: "Wrong sums: adding numbers badly. Wrong chart: a graph with no title. Wrong table: columns out of order in the final report" },
      ], answer: 0,
      whyNot: [null,
        { ar: "دي **طرق سليمة** لجمع البيانات، عكس التحيز.", en: "Those are **sound methods** of collecting data — the opposite of bias." },
        { ar: "دي **أنواع بيانات**، مش أشكال تحيز.", en: "Those are **data types**, not forms of bias." },
        { ar: "دي أخطاء حساب وعرض، مش تحيز في **اختيار العينة**.", en: "Those are calculation/presentation slips, not bias in **choosing the sample**." }],
      why: { ar: "كل شكل من أشكال التحيز معناه إن **فئة بتدخل العينة أكتر من حجمها** وفئة تانية بتغيب.", en: "Every form of bias means **one group gets in more than its share** while another goes missing." },
      ex: { ar: "اسأل نفسك دايمًا: **مين اللي ماكانش ليه فرصة يتسأل؟** — ده مكان التحيز.", en: "Always ask: **who had no chance of being asked?** — that's where the bias is." } },
  ]);

  /* ───── think like an engineer (applied situations) ───── */
  add("engineer", [
    { widget: "mcq", tag: ASM_E, prompt: { ar: "افترض أن إدارة مدرسة تريد معرفة رأي جميع طلابها (900 طالب في ثلاثة صفوف) في مواعيد الحافلة. اقترح طريقة مناسبة لأخذ العينة، وحدد عاملًا قد يجعل النتيجة متحيزة.", en: "A school wants the opinion of all its 900 students (three grades) on bus times. Suggest a suitable sampling method, and name one factor that could bias the result." },
      options: [
        { ar: "معاينة طبقية: اختيار عشوائي من كل صف بنسبة حجمه. وقد تتحيز النتيجة إذا سُئل من يركبون الحافلة فقط أو في وقت يغيب فيه بعضهم", en: "Stratified: a random pick from each grade by its size. The result could be biased if only bus riders are asked or the poll runs when some students are away" },
        { ar: "سؤال طلاب الصف الأول فقط لأنهم الأكثر عددًا في المدرسة. ولا يوجد أي عامل قد يجعل النتيجة متحيزة ما دام العدد كبيرًا بما يكفي", en: "Ask grade 10 only because it is the largest. No factor can bias the result as long as the number is large enough" },
        { ar: "نشر استطلاع على صفحة المدرسة يجيب عنه من يرغب. ولا يوجد تحيز لأن الاستطلاع متاح لجميع الطلاب على الإنترنت", en: "Post a poll on the school page for whoever wants. There is no bias because it is open to every student online" },
        { ar: "سؤال أصدقاء مدير المدرسة من الطلاب لأنهم صادقون. وقد تتحيز النتيجة فقط إذا أخطأ المدير في حساب النسب المئوية", en: "Ask the head's student friends because they are honest. The result could be biased only if the head miscalculates the percentages" },
      ], answer: 0,
      whyNot: [null,
        { ar: "صف واحد = تحيز، والعدد الكبير مش بيصلّحه.", en: "One grade = bias, and a big number doesn't fix it." },
        { ar: "«متاح للكل» مش معناه «الكل هيرد» — اللي يرد هما المهتمين بس (اختيار ذاتي).", en: "\"Open to all\" isn't \"answered by all\" — only keen people reply (self-selection)." },
        { ar: "اختيار المعارف = تحيز، وغلط الحساب مش هو التحيز.", en: "Picking acquaintances = bias, and a maths slip is not what bias means." }],
      why: { ar: "سؤال «افترض… اقترح… وحدد» عايز **جزئين**: طريقة سليمة (طبقية لأن فيه صفوف) + **عامل تحيز** حقيقي.", en: "\"Suppose… suggest… name\" wants **two parts**: a sound method (stratified, since there are grades) + a real **bias factor**." },
      ex: { ar: "لو الاستطلاع اتعمل في الحافلة نفسها، اللي بيجوا مع أهلهم بالعربية مش هيتسألوا خالص.", en: "Run the poll on the bus itself and students driven by their parents are never asked." } },
  ]);

  /* ───── performance tasks covering the whole lesson ───── */
  add("review", [
    { widget: "mcq", tag: ASM_E, prompt: { ar: "اشرح كيف تُختار عينة غير متحيزة، موضحًا دور الاختيار العشوائي ومراعاة طبقات المجتمع وصياغة الأسئلة.", en: "Explain how an unbiased sample is chosen, showing the role of random selection, taking strata into account and wording the questions." },
      options: [
        { ar: "الاختيار العشوائي يعطي كل فرد فرصة، ومراعاة الطبقات تضمن تمثيل كل فئة بنسبتها، وصياغة الأسئلة بعناية تتيح الإجابة بصدق فتقل أخطاء الإجابات", en: "Random selection gives everyone a chance, strata make sure each group is in by its share, and careful wording lets people answer truthfully, reducing answer errors" },
        { ar: "الاختيار العشوائي يعني سؤال من يسهل الوصول إليه، ومراعاة الطبقات تعني اختيار أعلى طبقة فقط، وصياغة الأسئلة توجّه المشارك إلى الإجابة المطلوبة", en: "Random means asking whoever is easy to reach, strata means the top stratum only, and wording steers people to the wanted answer" },
        { ar: "يكفي زيادة حجم العينة فقط؛ فالاختيار العشوائي ومراعاة الطبقات وصياغة الأسئلة كلها أمور شكلية لا تؤثر على نتائج الاستطلاع", en: "It's enough to make the sample bigger; random selection, strata and wording are all formalities that don't affect results" },
        { ar: "الاختيار العشوائي يُستخدم مع البيانات الثانوية فقط، ومراعاة الطبقات للحصر الشامل، وصياغة الأسئلة للمخططات البيانية بعد التحليل", en: "Random selection is only for secondary data, strata for a census, and wording for charts after analysis" },
      ], answer: 0,
      whyNot: [null,
        { ar: "دي كلها تعريفات معكوسة: الأسهل في الوصول = تحيز، وطبقة واحدة = تحيز، والسؤال الموجِّه = تحيز استجابة.", en: "All reversed: easiest to reach = bias, one stratum = bias, a leading question = response bias." },
        { ar: "الحجم لوحده مش بيصلّح طريقة اختيار متحيزة.", en: "Size alone doesn't fix a biased method." },
        { ar: "ربط عشوائي مالوش معنى؛ التلاتة أدوات لاختيار **العينة** والسؤال.", en: "Random pairings with no meaning; all three are tools for choosing the **sample** and asking." }],
      why: { ar: "تلات أدوات من الكتاب: **عشوائي** (فرصة للكل) + **طبقات** (كل فئة ممثلة) + **صياغة** (إجابة صادقة).", en: "Three tools from the book: **random** (a chance for all) + **strata** (every group in) + **wording** (truthful answers)." },
      ex: { ar: "سؤال «إنت مش شايف إن الواجب كتير؟» بيوجّه للإجابة؛ الأحسن: «تقدّر الواجب اليومي بكام ساعة؟».", en: "\"Don't you think homework is too much?\" steers the answer; better: \"How many hours of homework do you do a day?\"" } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "ناقش العبارة: «العينة الكبيرة دائمًا أفضل من العينة الصغيرة».", en: "Discuss the statement: \"A large sample is always better than a small one.\"" },
      options: [
        { ar: "العبارة غير صحيحة على إطلاقها؛ فالحجم يفيد فقط إذا كانت طريقة الاختيار عادلة، أما العينة الكبيرة المتحيزة فتعطي نتيجة خاطئة بثقة أكبر", en: "Not true as stated; size only helps if the way of choosing is fair, and a large biased sample gives a wrong result with more confidence" },
        { ar: "العبارة صحيحة دائمًا؛ فكلما زاد عدد المشاركين اختفى أي تحيز تلقائيًا مهما كانت طريقة اختيارهم أو وقت ومكان إجراء الاستطلاع", en: "Always true; the more people take part, the more any bias disappears automatically, whatever the method, time or place" },
        { ar: "العبارة خاطئة تمامًا؛ فالعينة الصغيرة جدًا هي الأفضل دائمًا لأنها أسهل في الحساب وأقل عرضة للتحيز من أي عينة كبيرة", en: "Completely false; a very small sample is always best because it is easier to compute and less open to bias than any large one" },
        { ar: "العبارة صحيحة فقط في البيانات الثانوية؛ أما في البيانات الأولية فلا يهم حجم العينة ولا طريقة اختيار أفرادها", en: "True only for secondary data; for primary data neither the size nor the way of choosing matters" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الحجم مش ممحاة للتحيز؛ 10,000 من فئة واحدة متحيزين زي 100 منها.", en: "Size isn't an eraser for bias; 10,000 from one group are as biased as 100." },
        { ar: "الصغيرة جدًا مش «الأفضل دايمًا»، ومش أقل تحيزًا بالضرورة.", en: "Very small isn't \"always best\", nor necessarily less biased." },
        { ar: "التمثيل مهم في أي بيانات؛ مالوش علاقة بأولية/ثانوية.", en: "Representation matters for any data; nothing to do with primary/secondary." }],
      why: { ar: "«ناقش» = ماتقولش صح أو غلط وبس؛ قول **إمتى** تصح وإمتى لأ: الحجم بيفيد **بعد** ما الطريقة تكون عادلة.", en: "\"Discuss\" = don't just say true/false; say **when** it holds: size helps only **once** the method is fair." },
      ex: { ar: "استطلاع أونلاين جاب 50,000 صوت ممكن يطلع أبعد عن الحقيقة من 400 مختارين بالقرعة.", en: "An online poll with 50,000 votes can be further from the truth than 400 chosen by lottery." } },
  ]);

  /* ───── points not yet asked above (key fact, guiding question, simple random,
     response bias, reducing time/location bias, own old data, new context) ───── */
  add("stage", [
    { widget: "mcq", tag: ASM_E, prompt: { ar: "اشرح الفكرة الأساسية للدرس: «التحليل الجيد يبدأ بالجمع الجيد، ولا يدعم استنتاجات صحيحة سوى العينة غير المتحيزة».", en: "Explain the lesson's key fact: \"Good analysis starts with good collection, and only an unbiased sample supports valid conclusions.\"" },
      options: [
        { ar: "جودة النتائج محدودة بجودة البيانات؛ فلا يصلح التحليل الدقيق بيانات جُمعت بطريقة خاطئة، ولا يصح تعميم نتيجة عينة لا تمثل المجتمع حتى لو كانت حساباتها سليمة", en: "Results are limited by the data; precise analysis can't fix badly collected data, and a sample that doesn't represent the population can't be generalized even with correct sums" },
        { ar: "التحليل الدقيق يصلح أي أخطاء في جمع البيانات؛ لذلك لا يهم كيف تُجمع البيانات أو من تُجمع منه ما دام المحلل ماهرًا في استخدام الأدوات الحسابية", en: "Precise analysis fixes any collection mistake; so it doesn't matter how or from whom data is gathered as long as the analyst is skilled with tools" },
        { ar: "العينة المتحيزة تعطي نتائج صحيحة إذا كان حجمها كبيرًا جدًا؛ لأن كثرة الأفراد تلغي أثر طريقة الاختيار مهما كانت غير عادلة أو محدودة بفئة معينة", en: "A biased sample gives correct results if it is very large; many people cancel the effect of the selection method however unfair or narrow it is" },
        { ar: "المقصود أن جمع البيانات أهم من التحليل لأنه يستغرق وقتًا أطول؛ فكل مرحلة تستغرق وقتًا أطول تكون أهم تلقائيًا من المراحل الأقصر منها", en: "It means collection matters more than analysis because it takes longer; any stage that takes longer is automatically more important than shorter ones" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الكتاب بيقول العكس بالظبط: التحليل **مش** بيصلّح الجمع الوحش.", en: "The book says exactly the opposite: analysis does **not** fix bad collection." },
        { ar: "الحجم مش بيلغي التحيز؛ الفكرة الأساسية بتقول «**غير المتحيزة** بس».", en: "Size doesn't cancel bias; the key fact says \"**only unbiased**\"." },
        { ar: "الأهمية مش بالوقت؛ الجمع أساس لأن التحليل **مبني عليه**.", en: "Importance isn't about time; collection is the base because analysis is **built on it**." }],
      why: { ar: "الفكرة الأساسية فيها جزئين: (1) **الجمع الجيد أولًا**، (2) **العينة غير المتحيزة شرط** للاستنتاج الصحيح.", en: "The key fact has two halves: (1) **good collection first**, (2) **an unbiased sample is required** for valid conclusions." },
      ex: { ar: "ميزان مضبوط بيوزن صح… بس لو حطيت عليه برتقانة واحدة مش هتعرف وزن الصندوق كله.", en: "An accurate scale weighs correctly… but one orange on it won't tell you what the whole box weighs." } },
  ]);
  add("types", [
    { widget: "mcq", tag: ASM,
      prompt: { ar: "استخدم باحث بيانات جمعها هو نفسه منذ عامين لغرض مختلف عن دراسته الحالية. ما نوع هذه البيانات بالنسبة لدراسته الحالية؟", en: "A researcher downloads a ready dataset that a sports club published last year, to use it in his current study. What type of data is it for his study?" },
      options: [
        { ar: "بيانات ثانوية", en: "Secondary data" },
        { ar: "بيانات أولية", en: "Primary data" },
        { ar: "بيانات حصر شامل", en: "Complete-survey data" },
        { ar: "بيانات متحيزة حتمًا", en: "Data that is surely biased" },
      ], answer: 0,
      whyNot: [null,
        { ar: "إنه جمعها بنفسه مش كفاية؛ اتجمعت **زمان لغرض تاني**، فبالنسبة للدراسة الحالية بقت ثانوية.", en: "He didn't collect it — the club did, for its own purpose. Downloading isn't collecting." },
        { ar: "الحصر طريقة (سؤال الكل)، مش نوع حسب المصدر والغرض.", en: "A census is a method (ask everyone), not a type by source and purpose." },
        { ar: "مش لازم تكون متحيزة؛ بس لازم **تتحقق** من مناسبتها.", en: "It isn't necessarily biased; it just has to be **checked** for fit." }],
      why: { ar: "الكتاب العربي: البيانات اللي **سبق جمعها لغرض آخر** ثانوية — حتى لو الباحث نفسه اللي جمعها زمان. المعيار: **لغرض الدراسة الحالية ولا لأ**.", en: "Secondary = **already collected** (by others, for another purpose) and reused. The test: was it gathered **for this study** or not?" },
      ex: { ar: "استبيان عملته السنة اللي فاتت عن الكانتين، ودلوقتي بتستخدمه في بحث عن النوم = ثانوي.", en: "Club attendance figures you download for a project on teenagers' exercise = secondary." } },
  ]);
  add("sampling", [
    { widget: "mcq", tag: ASM, prompt: { ar: "ما المقصود بـ«المعاينة العشوائية البسيطة»؟", en: "What is meant by simple random sampling?" },
      options: [
        { ar: "اختيار أفراد بالقرعة بحيث يكون لكل فرد فرصة", en: "Picking members by lottery so everyone has a chance" },
        { ar: "اختيار الأفراد الأقرب إلى الباحث مكانًا", en: "Picking the members nearest to the researcher" },
        { ar: "اختيار أفراد من فئة واحدة يحددها الباحث", en: "Picking members from one group the researcher sets" },
        { ar: "سؤال كل أفراد المجتمع واحدًا بعد الآخر", en: "Asking every member of the population one by one" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الأقرب = سهولة الوصول = **تحيز**، مش عشوائية.", en: "The nearest = easy access = **bias**, not random." },
        { ar: "فئة واحدة = تحيز؛ العشوائية على **المجتمع كله**.", en: "One group = bias; random is over the **whole population**." },
        { ar: "سؤال الكل = **حصر شامل**.", en: "Asking everyone = a **census**." }],
      why: { ar: "الكتاب: «طريقة أساسية وسهلة الفهم» — كل فرد له فرصة يتختار بالصدفة. (والكتاب العربي بيضيف: محتاجة **إطار** يعني قائمة بالكل نختار منها).", en: "The book: a basic, easy-to-understand method — every member has a chance of being picked by chance." },
      ex: { ar: "تكتب أسامي الـ800 طالب في ورق، تحطهم في كيس، وتسحب 40 من غير ما تبص.", en: "Write all 800 names on slips, put them in a bag and draw 40 without looking." } },

    { widget: "mcq", tag: ASM_E, prompt: { ar: "كيف يمكن لعينة صغيرة أن تمثل مجتمعًا إحصائيًا كبيرًا بعدالة؟ وضح إجابتك.", en: "How can a small sample fairly represent a large population? Explain your answer." },
      options: [
        { ar: "إذا اختيرت بطريقة عادلة تعطي كل الفئات فرصة، كالاختيار العشوائي من قائمة الكل أو من كل طبقة بنسبتها، فتصبح نموذجًا مصغرًا يشبه المجتمع", en: "If it is chosen fairly so every group has a chance — random from a full list or from each stratum by its share — it becomes a small model of the population" },
        { ar: "لا يمكن ذلك أبدًا؛ فالعينة الصغيرة لا تمثل المجتمع مهما كانت طريقة اختيارها، ولا بد دائمًا من سؤال جميع أفراد المجتمع دون استثناء", en: "It never can; a small sample never represents the population whatever the method, and everyone must always be asked without exception" },
        { ar: "إذا اختير أفرادها من الأشخاص الأكثر اهتمامًا بالموضوع فقط؛ لأنهم يعرفون عنه أكثر من غيرهم فتكون إجاباتهم معبرة عن رأي الجميع", en: "If its members are only the people keenest on the topic; they know more about it, so their answers speak for everyone" },
        { ar: "إذا أُجري الاستطلاع في مكان واحد مزدحم ووقت واحد ثابت؛ لأن الزحام يضمن وجود أنواع كثيرة من الناس في نفس المكان والوقت", en: "If the poll is done in one busy place at one fixed time; crowds guarantee many kinds of people in the same place and time" },
      ], answer: 0,
      whyNot: [null,
        { ar: "ممكن طبعًا؛ ده سبب وجود أخذ العينات أصلًا (الشكل 5.1.1).", en: "Of course it can; that's why sampling exists (Figure 5.1.1)." },
        { ar: "المهتمين بس = **تحيز اختيار ذاتي**.", en: "Only the keen = **self-selection bias**." },
        { ar: "مكان ووقت واحد = **تحيز وقت/موقع**، مهما كان زحمة.", en: "One place and time = **time/location bias**, however crowded." }],
      why: { ar: "ده **السؤال الرئيس** للدرس. الإجابة: العدالة في **طريقة الاختيار** هي اللي بتخلي العينة الصغيرة «نسخة مصغرة» من الكل.", en: "This is the lesson's **guiding question**. Answer: fairness in **how members are chosen** makes a small sample a \"mini copy\" of the whole." },
      ex: { ar: "40 طالب بالقرعة من كل الصفوف بنسبهم ممكن يعرّفوك رأي الـ800 أحسن من 300 من صف واحد.", en: "40 students drawn from all grades by share can tell you the 800's view better than 300 from one grade." } },
  ]);
  add("bias", [
    { widget: "mcq", tag: ASM, prompt: { ar: "ما نوع التحيز الذي ينتج عندما يعطي المشاركون إجابات غير دقيقة، كأن يذكر الطلاب أنهم يذاكرون أكثر من الحقيقة؟", en: "What kind of bias results when people give inaccurate answers, such as students saying they study more than they really do?" },
      options: [
        { ar: "تحيز الاستجابة", en: "Response bias" },
        { ar: "تحيز الوقت والموقع", en: "Time and location bias" },
        { ar: "تحيز الاختيار الذاتي", en: "Self-selection bias" },
        { ar: "تحيز سهولة الوصول", en: "Easy-access bias" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الوقت والمكان بيأثروا في **مين** اتسأل، مش في صدق إجابته.", en: "Time and place affect **who** is asked, not how truthful the answer is." },
        { ar: "الاختيار الذاتي = **مين قرر يشارك**، مش دقة الإجابة.", en: "Self-selection = **who chose to take part**, not answer accuracy." },
        { ar: "سهولة الوصول = سألنا القريبين؛ المشكلة هنا في **الإجابة** نفسها.", en: "Easy access = asking those nearby; here the problem is the **answer** itself." }],
      why: { ar: "تحيز الاستجابة = الإجابة **نفسها** مش دقيقة (كسوف، أو سؤال موجِّه). الكتاب العربي بيقول إن **صياغة الأسئلة بعناية** بتقلله، وده غير تحيز اختيار العينة.", en: "Response bias = the **answer itself** is inaccurate (embarrassment, or a leading question). **Careful wording** reduces it." },
      ex: { ar: "«بتغسل سنانك مرتين في اليوم؟» — ناس كتير هتقول أيوه حتى لو مش بيعملوا كده.", en: "\"Do you brush your teeth twice a day?\" — many will say yes even if they don't." } },

    { widget: "mcq", tag: ASM, prompt: { ar: "أي من الإجراءات التالية يقلل «تحيز الوقت والموقع» في استطلاع رأي سكان مدينة؟", en: "Which action reduces time and location bias in a poll of a city's residents?" },
      options: [
        { ar: "توزيع الاستطلاع على أوقات وأماكن مختلفة", en: "Spreading the poll over different times and places" },
        { ar: "زيادة العدد في نفس المكان ونفس الوقت", en: "More people at the same place and the same time" },
        { ar: "نشره على صفحة يجيب عنها من يرغب", en: "Posting it on a page for whoever wants to answer" },
        { ar: "سؤال أصدقاء الباحث في الحي فقط", en: "Asking only the researcher's friends in the area" },
      ], answer: 0,
      whyNot: [null,
        { ar: "نفس المكان والوقت = نفس الفئة، بس عدد أكبر منها.", en: "Same place and time = the same group, just more of it." },
        { ar: "ده بيعمل **اختيار ذاتي** — تحيز تاني.", en: "That creates **self-selection** — another bias." },
        { ar: "ده **سهولة وصول** — تحيز تاني.", en: "That's **easy access** — another bias." }],
      why: { ar: "تحيز الوقت/الموقع بيحصل لأن الوقت والمكان **بيحصروا** العينة؛ العلاج إنك **تنوّع** الأوقات والأماكن علشان كل الفئات توصلها.", en: "Time/location bias happens because time and place **limit** the sample; the fix is to **vary** times and places so every group is reached." },
      ex: { ar: "بدل محطة واحدة الظهر: محطات وأسواق ونوادي، الصبح وبالليل وفي الإجازة.", en: "Instead of one station at noon: stations, markets and clubs, mornings, evenings and weekends." } },
  ]);
  add("engineer", [
    { widget: "mcq", tag: ASM_E, prompt: { ar: "افترض أن شركة أرادت معرفة رأي سكان المدينة في خدمة جديدة، فسألت المتسوقين في مركز تجاري كبير مساء يوم الجمعة. حدد نوع التحيز المحتمل، واقترح تعديلًا يقلله.", en: "A company wants the city residents' view of a new service and asks shoppers at a big mall on Friday evening. Name the likely bias and suggest a change that reduces it." },
      options: [
        { ar: "تحيز الوقت والموقع؛ لأن رواد المول في هذا الوقت فئة معينة. ويقل بأخذ عينة عشوائية من سكان أحياء مختلفة في أوقات وأيام متنوعة", en: "Time/location bias; mall-goers at that time are one kind of people. It drops with a random sample of residents from different areas at varied times and days" },
        { ar: "لا يوجد تحيز؛ لأن المول مكان كبير يزوره عدد ضخم من الناس، فيكفي زيادة عدد المتسوقين الذين يُسألون في نفس المكان والوقت", en: "No bias; the mall is big and visited by huge numbers, so it is enough to ask more shoppers at the same place and time" },
        { ar: "تحيز الاستجابة فقط؛ لأن المتسوقين يكذبون دائمًا في إجاباتهم. ويقل بتغيير مكان الاستطلاع إلى مول آخر أكبر في نفس الوقت", en: "Only response bias; shoppers always lie. It drops by moving the poll to a bigger mall at the same time" },
        { ar: "تحيز الاختيار الذاتي؛ لأن الشركة اختارت المول بنفسها. ويقل بسؤال موظفي الشركة فقط لأنهم يعرفون الخدمة الجديدة جيدًا", en: "Self-selection bias, because the company chose the mall. It drops by asking only company staff since they know the service well" },
      ], answer: 0,
      whyNot: [null,
        { ar: "الحجم مش بيصلّح إن كل اللي اتسألوا من نوع واحد (ناس بتتسوق الجمعة بالليل).", en: "Size doesn't fix everyone being one kind (Friday-evening shoppers)." },
        { ar: "«بيكدبوا دايمًا» مش صح، ومول تاني في نفس الوقت = نفس المشكلة.", en: "\"Always lie\" isn't true, and another mall at the same time = the same problem." },
        { ar: "الاختيار الذاتي = الناس اختارت تشارك؛ وسؤال الموظفين تحيز أكبر.", en: "Self-selection = people chose to join; asking staff is even more biased." }],
      why: { ar: "ده نفس فكرة «طبّق ما تعلمته في سياق جديد» (المول). اللي مش بيروحوا المول، أو بيشتغلوا الجمعة بالليل، غايبين.", en: "Same idea as the book's \"new context\" (the mall). People who don't go to malls, or work Friday evenings, are missing." },
      ex: { ar: "كبار السن واللي ساكنين بعيد عن المول تقريبًا مش هيتسألوا — ورأيهم ممكن يكون مختلف جدًا.", en: "Older people and those living far from the mall are barely asked — and their view may differ a lot." } },
  ]);

  RV.addClassPart("5-1", {
    id: "asm", page: { ar: "4–10", en: "4–11" },
    title: { ar: "أسئلة على نمط التقييمات", en: "Assessment-style questions" },
    // grouped in the lesson's own order (stage → types → sampling → bias → applied → whole lesson)
    qs: Object.keys(SEC).reduce((qs, k) => qs.concat(all.filter((x) => x.sec === k).map((x) => x.q)), []),
  });
})();
