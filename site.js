// ════════════════════════════════════════
// DATA
// ════════════════════════════════════════
let isAR = false;

const TICKER_ITEMS = [
  {en:"Procrastination is not laziness — it is a system running the wrong code.",ar:"التسويف ليس كسلاً — إنه نظام يشغّل الكود الخاطئ."},
  {en:"The fear you avoid is the door to who you could become.",ar:"الخوف الذي تتجنبه هو الباب لمن يمكن أن تصبح."},
  {en:"Most decisions you make were made by patterns — not by you.",ar:"معظم القرارات التي تتخذها اتُّخذت بواسطة أنماط — وليس بواسطتك."},
  {en:"The person who understands themselves cannot be easily defeated.",ar:"الشخص الذي يفهم نفسه لا يُهزم بسهولة."},
  {en:"Your real power begins when you understand what moves you.",ar:"قوتك الحقيقية تبدأ حين تفهم ما يحركك."},
  {en:"Your relationships are mirrors of what you cannot yet see in yourself.",ar:"علاقاتك مرايا لما لا تستطيع رؤيته في نفسك بعد."},
  {en:"Discipline is not built by willpower — it is built by system.",ar:"الانضباط لا يُبنى بالإرادة — يُبنى بالنظام."},
  {en:"Money follows clarity — and runs from internal chaos.",ar:"المال يتبع الوضوح — ويهرب من الفوضى الداخلية."},
  {en:"Every bad habit was once a solution to a problem you never understood.",ar:"كل عادة سيئة كانت يوماً حلاً لمشكلة لم تفهمها أبداً."},
  {en:"The rare human is not born — they are built.",ar:"الإنسان النادر لا يُولد — يُبنى."},
  {en:"Silence is where most people meet themselves for the first time.",ar:"الصمت هو المكان الذي يلتقي فيه معظم الناس بأنفسهم لأول مرة."},
  {en:"You were not shaped by what happened to you — but by how you interpreted it.",ar:"لم تُشكَّل بما حدث لك — بل بكيفية تفسيرك له."},
  {en:"Most people are not afraid of failure — they are afraid of being seen trying.",ar:"معظم الناس لا يخافون الفشل — يخافون أن يُروا وهم يحاولون."},
  {en:"Clarity is not found. It is built.",ar:"الوضوح لا يُوجد — يُبنى."},
  {en:"The mind that never questions itself is a prison disguised as certainty.",ar:"العقل الذي لا يشكك في نفسه سجن متنكر في هيئة يقين."},
  {en:"What you tolerate defines you more than what you achieve.",ar:"ما تتحمله يعرّفك أكثر مما تحققه."},
  {en:"Focus is not about doing more — it is about refusing most.",ar:"التركيز لا يعني فعل المزيد — بل رفض المعظم."},
  {en:"Self-awareness is not a destination — it is a practice you never finish.",ar:"الوعي الذاتي ليس وجهة — بل ممارسة لا تنتهي أبداً."},
  {en:"A weak identity accepts whatever the environment offers.",ar:"الهوية الضعيفة تقبل ما يقدمه لها المحيط."},
  {en:"The beliefs you never questioned are the ones running your life.",ar:"المعتقدات التي لم تتساءل عنها هي التي تدير حياتك."},
  {en:"Understanding why you feel what you feel is the beginning of freedom.",ar:"فهم سبب شعورك بما تشعر به هو بداية الحرية."},
  {en:"Your environment is either training you or draining you.",ar:"بيئتك إما تدرّبك أو تستنزفك."},
  {en:"The decisions you delay are often the ones that define your trajectory.",ar:"القرارات التي تؤجلها هي في الغالب التي تحدد مسارك."},
  {en:"Rare people are not perfect — they are intentional.",ar:"الناس النادرون ليسوا كاملين — هم قاصدون."},
  {en:"Every pattern you have was once a logical response to your reality.",ar:"كل نمط لديك كان يوماً استجابة منطقية لواقعك."},
  {en:"The quality of your questions determines the quality of your life.",ar:"جودة أسئلتك تحدد جودة حياتك."},
  {en:"You cannot fix a problem you have not correctly named.",ar:"لا يمكنك حل مشكلة لم تسمّها بصواب."},
  {en:"Influence is not manipulation — it is communication with depth.",ar:"التأثير ليس تلاعباً — هو تواصل بعمق."},
  {en:"Real confidence is not thinking you will succeed — it is being comfortable with uncertainty.",ar:"الثقة الحقيقية ليست اعتقادك بأنك ستنجح — بل ارتياحك مع الغموض."},
  {en:"Most people live their whole lives as a reaction. The rare ones choose.",ar:"معظم الناس يعيشون حياتهم كلها كرد فعل. النادرون يختارون."},
  {en:"Emotional intelligence is not about being calm — it is about understanding the storm.",ar:"الذكاء العاطفي لا يعني الهدوء — بل يعني فهم العاصفة."},
  {en:"Power is not taken — it is built through consistency and understanding.",ar:"القوة لا تُؤخذ — تُبنى بالاتساق والفهم."},
  {en:"The deepest form of respect you can give someone is to understand them.",ar:"أعمق شكل من أشكال الاحترام الذي يمكنك منحه لشخص ما هو أن تفهمه."},
  {en:"Wealth without clarity is just delayed chaos.",ar:"الثروة بدون وضوح مجرد فوضى مؤجلة."},
  {en:"The most dangerous patterns are the ones that feel like personality.",ar:"الأنماط الأكثر خطورة هي تلك التي تبدو وكأنها شخصية."},
  {en:"Growth is not about becoming someone new — it is about becoming more yourself.",ar:"النمو لا يعني أن تصبح شخصاً جديداً — بل أن تصبح أكثر نفسك."},
  {en:"The person who can sit with discomfort moves faster than the one who avoids it.",ar:"الشخص الذي يتحمل الانزعاج يتقدم أسرع من الذي يتجنبه."},
  {en:"Most social anxiety is really fear of judgment disguised as shyness.",ar:"معظم القلق الاجتماعي هو خوف من الحكم متنكراً في هيئة خجل."},
  {en:"The story you tell about yourself is the cage or the key.",ar:"القصة التي تحكيها عن نفسك هي القفص أو المفتاح."},
  {en:"A system beats motivation every single time.",ar:"النظام يتفوق على الدافعية في كل مرة."},
  {en:"You do not rise to the level of your goals — you fall to the level of your systems.",ar:"لا ترقى إلى مستوى أهدافك — تنحدر إلى مستوى أنظمتك."},
  {en:"Listening is not waiting to speak — it is trying to understand before you respond.",ar:"الاستماع ليس انتظاراً للتحدث — بل محاولة للفهم قبل الرد."},
  {en:"The people who shaped you the most were often the ones who never explained themselves.",ar:"الناس الذين أثروا فيك أكثر كانوا في الغالب من لم يشرحوا أنفسهم أبداً."},
  {en:"What you resist in others is often what you have not accepted in yourself.",ar:"ما تقاومه في الآخرين هو في الغالب ما لم تقبله في نفسك."},
  {en:"Fear of success is often fear of the new identity it requires.",ar:"الخوف من النجاح هو في الغالب خوف من الهوية الجديدة التي يتطلبها."},
  {en:"Wisdom is knowing which battles are worth the cost.",ar:"الحكمة هي معرفة أي المعارك تستحق الثمن."},
  {en:"The most persuasive thing you can do is understand someone completely.",ar:"أكثر شيء مقنع يمكنك فعله هو فهم شخص ما بالكامل."},
  {en:"Leadership begins with the ability to lead yourself.",ar:"القيادة تبدأ بالقدرة على قيادة نفسك."},
  {en:"Habits are not just behaviors — they are identity made automatic.",ar:"العادات ليست مجرد سلوكيات — هي هوية تحولت إلى آلية."},
  {en:"Inner peace is not the absence of problems — it is the presence of roots.",ar:"السلام الداخلي ليس غياب المشاكل — بل حضور الجذور."},
  {en:"The sharpest tool you have is a clear mind.",ar:"أحدّ أداة لديك عقل واضح."},
  {en:"People do not resist change — they resist loss.",ar:"الناس لا يقاومون التغيير — يقاومون الخسارة."},
  {en:"Discipline is freedom in disguise.",ar:"الانضباط حرية في الخفاء."},
  {en:"The most important relationship you will ever have is with reality.",ar:"أهم علاقة ستكون لديك على الإطلاق هي مع الواقع."},
  {en:"How you spend your attention is how you spend your life.",ar:"كيفية إنفاق انتباهك هي كيفية إنفاق حياتك."},
  {en:"You cannot build a future using only the tools of the past.",ar:"لا يمكنك بناء مستقبل باستخدام أدوات الماضي فقط."},
  {en:"Real wealth is not just financial — it is freedom of time, mind, and choice.",ar:"الثروة الحقيقية ليست مالية فقط — بل حرية الوقت والعقل والاختيار."},
  {en:"The gap between who you are and who you want to be is filled by decisions.",ar:"الفجوة بين من أنت ومن تريد أن تكون تُملأ بالقرارات."},
  {en:"Understanding a person's fear tells you more than understanding their goals.",ar:"فهم خوف الشخص يخبرك بأكثر مما يخبرك فهم أهدافه."},
  {en:"The foundation of any great relationship is two people who know themselves.",ar:"أساس أي علاقة عظيمة هو شخصان يعرفان نفسيهما."},
  {en:"Most conflict is not about what people say it is about.",ar:"معظم النزاعات ليست عمّا يقول الناس إنها عنه."},
  {en:"The mind that can hold uncertainty without collapsing is rare and powerful.",ar:"العقل الذي يتحمل الغموض دون أن ينهار نادر وقوي."},
  {en:"You will never outperform your self-image for long.",ar:"لن تتفوق على صورتك عن نفسك لفترة طويلة."},
  {en:"Curiosity is a more powerful driver than ambition.",ar:"الفضول محرك أقوى من الطموح."},
  {en:"What you admire in others is a clue to what is possible for you.",ar:"ما تعجب به في الآخرين هو دليل على ما هو ممكن لك."},
  {en:"Stress is a signal — not a life sentence.",ar:"التوتر إشارة — وليس حكماً مؤبداً."},
  {en:"Every action you take is a vote for the person you want to become.",ar:"كل فعل تقوم به هو تصويت للشخص الذي تريد أن تصبح."},
  {en:"The longest journey is the one from the head to the heart.",ar:"أطول رحلة هي تلك من الرأس إلى القلب."},
  {en:"Real strength is not the absence of weakness — it is the mastery of response.",ar:"القوة الحقيقية ليست غياب الضعف — بل إتقان الاستجابة."},
  {en:"Deep focus is a superpower in a world of shallow attention.",ar:"التركيز العميق قوة خارقة في عالم الانتباه السطحي."},
  {en:"The person you become in difficulty is the person you actually are.",ar:"الشخص الذي تصبحه في الصعوبة هو الشخص الذي أنت فعلاً."},
  {en:"Every system in your life either serves you or drains you.",ar:"كل نظام في حياتك إما يخدمك أو يستنزفك."},
  {en:"You cannot think your way out of a pattern you behaved your way into.",ar:"لا يمكنك التفكير للخروج من نمط دخلته بسلوكك."},
  {en:"The opinions of those who do not know you deeply should carry no weight.",ar:"آراء من لا يعرفونك بعمق لا ينبغي أن تحمل أي ثقل."},
  {en:"The quality of your sleep, food, and movement shapes the quality of your thinking.",ar:"جودة نومك وطعامك وحركتك تشكّل جودة تفكيرك."},
  {en:"A life with no philosophy is a life lived on accident.",ar:"حياة بلا فلسفة هي حياة تُعاش بالصدفة."},
  {en:"The rare human chooses their influences deliberately.",ar:"الإنسان النادر يختار مؤثراته بوعي."},
  {en:"Presence is not just physical — it is the state of your attention.",ar:"الحضور ليس جسدياً فقط — بل هو حالة انتباهك."},
  {en:"What you measure improves. What you ignore quietly decays.",ar:"ما تقيسه يتحسن. ما تتجاهله يتدهور بهدوء."},
  {en:"The way you interpret events is more important than the events themselves.",ar:"طريقة تفسيرك للأحداث أهم من الأحداث نفسها."},
  {en:"Charisma is not a trait — it is a skill built through understanding people.",ar:"الكاريزما ليست صفة — بل مهارة تُبنى من خلال فهم الناس."},
  {en:"Forgiveness is not for the other person — it is the release of a weight you carry.",ar:"المسامحة ليست للشخص الآخر — بل هي تحرير من ثقل تحمله."},
  {en:"The most dangerous comfort zone is the one you have named 'who I am'.",ar:"أخطر منطقة راحة هي التي أسميتها 'من أنا'."},
  {en:"What you repeat, you become.",ar:"ما تكرره تصبحه."},
  {en:"Power is maintained through understanding, not force.",ar:"القوة تُحفظ بالفهم لا بالقوة."},
  {en:"Your subconscious mind is always listening to what you say about yourself.",ar:"عقلك الباطن يستمع دائماً لما تقوله عن نفسك."},
  {en:"Anxiety is often future-thinking without tools.",ar:"القلق في الغالب تفكير مستقبلي بدون أدوات."},
  {en:"The truth is always worth the discomfort of finding it.",ar:"الحقيقة دائماً تستحق انزعاج إيجادها."},
  {en:"Real knowledge changes behavior — not just opinions.",ar:"المعرفة الحقيقية تغير السلوك — لا الآراء فقط."},
  {en:"You grow at the edge of your comfort — not inside it.",ar:"تنمو عند حافة راحتك — لا داخلها."},
  {en:"The deepest thinking happens in the space between reactions.",ar:"أعمق التفكير يحدث في الفضاء بين ردود الفعل."},
  {en:"To influence someone, understand what they fear losing.",ar:"لتؤثر في شخص ما، افهم ما يخاف خسارته."},
  {en:"A goal without a system is just a wish.",ar:"هدف بدون نظام مجرد أمنية."},
  {en:"Your habits are building or destroying your future — silently.",ar:"عاداتك تبني أو تدمر مستقبلك — بصمت."},
  {en:"Thinking clearly is a skill. It requires practice, not talent.",ar:"التفكير بوضوح مهارة. يتطلب ممارسة لا موهبة."},
  {en:"The most powerful question you can ask is: what am I assuming here?",ar:"أقوى سؤال يمكنك طرحه هو: ما الذي أفترضه هنا؟"},
  {en:"Identity is not discovered — it is decided.",ar:"الهوية لا تُكتشف — تُقرَّر."},
  {en:"People are not difficult — they are complex. The difference matters.",ar:"الناس ليسوا صعبين — هم معقدون. الفرق مهم."},
  {en:"The quality of your decisions determines the quality of your destiny.",ar:"جودة قراراتك تحدد جودة مصيرك."},
  {en:"To master your mind is to earn the right to master everything else.",ar:"إتقان عقلك هو اكتساب الحق في إتقان كل شيء آخر."},
  {en:"Vulnerability is not weakness — it is the foundation of real connection.",ar:"الضعف ليس ضعفاً — بل هو أساس التواصل الحقيقي."},
  {en:"You cannot pour from an empty vessel. Energy management is not optional.",ar:"لا يمكنك الصب من إناء فارغ. إدارة الطاقة ليست اختيارية."},
  {en:"Read people's patterns — not just their words.",ar:"اقرأ أنماط الناس — لا مجرد كلماتهم."},
  {en:"Maturity is the ability to hold two opposing ideas at once.",ar:"النضج هو القدرة على الإمساك بفكرتين متضادتين في آنٍ واحد."},
  {en:"The goal is not to be positive — it is to be accurate.",ar:"الهدف ليس أن تكون إيجابياً — بل أن تكون دقيقاً."},
  {en:"Your future self is being built right now — by your current choices.",ar:"نسختك المستقبلية تُبنى الآن — بخياراتك الحالية."},
  {en:"The person who reads people well rarely loses.",ar:"الشخص الذي يقرأ الناس جيداً نادراً ما يخسر."},
  {en:"Investment in your mind is the only investment with guaranteed compound returns.",ar:"الاستثمار في عقلك هو الاستثمار الوحيد بعوائد مركبة مضمونة."},
  {en:"A clear purpose is the most powerful motivator ever discovered.",ar:"الغرض الواضح هو أقوى محفز تم اكتشافه على الإطلاق."},
  {en:"The way you handle small things tells everything about how you handle large ones.",ar:"طريقتك في التعامل مع الأشياء الصغيرة تخبر كل شيء عن تعاملك مع الكبيرة."},
  {en:"Silence is a strategy, not just an absence of words.",ar:"الصمت استراتيجية وليس مجرد غياب الكلمات."},
  {en:"Most problems are not solved — they are outgrown.",ar:"معظم المشاكل لا تُحل — يُتخطى إليها."},
  {en:"The first step to freedom is knowing what holds you.",ar:"الخطوة الأولى نحو الحرية هي معرفة ما يمسك بك."},
  {en:"Integrity is the most underrated competitive advantage.",ar:"النزاهة هي الميزة التنافسية الأكثر تقليلاً من شأنها."},
  {en:"Empathy is not agreement — it is understanding.",ar:"التعاطف ليس موافقة — بل فهم."},
  {en:"The leader who understands human psychology leads without force.",ar:"القائد الذي يفهم علم النفس البشري يقود بدون قوة."},
  {en:"Every fear, at its root, is a fear of loss.",ar:"كل خوف في جذوره هو خوف من الخسارة."},
  {en:"A decision made in panic is rarely a good one.",ar:"القرار المتخذ في حالة هلع نادراً ما يكون جيداً."},
  {en:"The most successful people are masters of their attention.",ar:"الأشخاص الأكثر نجاحاً هم سادة انتباههم."},
  {en:"Character is built in the moments no one is watching.",ar:"الطابع يُبنى في اللحظات التي لا يراقبك فيها أحد."},
  {en:"Understanding is the highest form of intelligence.",ar:"الفهم هو أرقى أشكال الذكاء."},
  {en:"Resilience is not about bouncing back — it is about moving forward differently.",ar:"الصمود لا يعني العودة — بل التقدم بشكل مختلف."},
  {en:"The hidden cost of every shortcut is usually paid in the future.",ar:"التكلفة الخفية لكل اختصار تُدفع عادةً في المستقبل."},
  {en:"Mental freedom begins with questioning what you never thought to question.",ar:"الحرية الذهنية تبدأ بالتساؤل عمّا لم تفكر يوماً في التساؤل عنه."},
  {en:"A rare mind is not one that knows more — it is one that questions more.",ar:"العقل النادر ليس من يعرف أكثر — بل من يتساءل أكثر."},
  {en:"The real competition is not with others — it is with who you were yesterday.",ar:"المنافسة الحقيقية ليست مع الآخرين — بل مع من كنت أمس."},
  {en:"Depth in thinking produces simplicity in action.",ar:"العمق في التفكير ينتج بساطة في الفعل."},
  {en:"Most limitations are not external — they are inherited beliefs.",ar:"معظم القيود ليست خارجية — بل معتقدات موروثة."},
  {en:"Time is the only currency that cannot be earned back.",ar:"الوقت هو العملة الوحيدة التي لا يمكن كسبها من جديد."},
  {en:"To know yourself deeply is to become less afraid of everything else.",ar:"معرفة نفسك بعمق تجعلك أقل خوفاً من كل شيء آخر."},
  {en:"The highest intelligence is knowing when to stop thinking and start doing.",ar:"أعلى أشكال الذكاء هو معرفة متى تتوقف عن التفكير وتبدأ الفعل."},
  {en:"What drains your energy quietly is more dangerous than what attacks you loudly.",ar:"ما يستنزف طاقتك بصمت أخطر مما يهاجمك بضجيج."},
  {en:"Change your questions and you will change your answers.",ar:"غيّر أسئلتك وستغير إجاباتك."},
  {en:"The most powerful thing you can become is someone who knows why they do what they do.",ar:"أقوى ما يمكنك أن تصبح هو شخص يعرف لماذا يفعل ما يفعله."},
  {en:"Build your life on understanding — everything else is decoration.",ar:"ابنِ حياتك على الفهم — كل شيء آخر زينة."},
  {en:"The quality of your inner dialogue is the quality of your life.",ar:"جودة حوارك الداخلي هي جودة حياتك."},
  {en:"People who take responsibility for everything have power over everything.",ar:"الناس الذين يتحملون مسؤولية كل شيء لديهم قدرة على كل شيء."},
  {en:"Awareness without action is just comfortable suffering.",ar:"الوعي بدون فعل مجرد معاناة مريحة."},
  {en:"A life examined is always richer than one simply lived.",ar:"الحياة المدروسة دائماً أغنى من تلك التي تُعاش ببساطة."},
  {en:"What you refuse to face controls you.",ar:"ما ترفض مواجهته يتحكم فيك."},
  {en:"To understand human nature is to hold a master key.",ar:"فهم الطبيعة البشرية هو الإمساك بمفتاح رئيسي."},
  {en:"Excellence is never an accident — it is always the result of deliberate effort.",ar:"التميز ليس مصادفة أبداً — بل دائماً نتيجة جهد مقصود."},
  {en:"The person who reads is never alone.",ar:"من يقرأ لا يكون وحيداً أبداً."},
  {en:"True intelligence includes knowing the limits of your own knowledge.",ar:"الذكاء الحقيقي يتضمن معرفة حدود معرفتك الخاصة."},
  {en:"Every problem you solve leaves a skill you keep forever.",ar:"كل مشكلة تحلها تترك مهارة تحتفظ بها إلى الأبد."},
  {en:"The most undervalued trait is honesty with yourself.",ar:"أكثر صفة مُقلَّل من قيمتها هي الصدق مع نفسك."},
  {en:"Real charisma is genuine interest in the other person.",ar:"الكاريزما الحقيقية هي الاهتمام الحقيقي بالشخص الآخر."},
  {en:"Your greatest obstacle is often the story you keep telling about your past.",ar:"أكبر عقبة أمامك في الغالب هي القصة التي تستمر في رواية ماضيك بها."},
  {en:"A calm mind in a storm is the most powerful position.",ar:"العقل الهادئ في العاصفة هو الموقف الأقوى."},
  {en:"Most people seek approval before they seek understanding.",ar:"معظم الناس يبحثون عن الموافقة قبل أن يبحثوا عن الفهم."},
  {en:"The measure of a person is what they do when no one is watching.",ar:"مقياس الشخص هو ما يفعله حين لا يراقبه أحد."},
  {en:"Asking better questions is more valuable than having all the answers.",ar:"طرح أسئلة أفضل أقيم من امتلاك كل الإجابات."},
  {en:"The right system can do what motivation never could.",ar:"النظام الصحيح يمكنه ما لم تستطع الدافعية أبداً."},
  {en:"Knowing why people do what they do is the deepest form of power.",ar:"معرفة لماذا يفعل الناس ما يفعلون هي أعمق أشكال القوة."},
  {en:"Rest is not the opposite of productivity — it is its foundation.",ar:"الراحة ليست عكس الإنتاجية — بل هي أساسها."},
  {en:"The rarest minds question what everyone else treats as obvious.",ar:"العقول النادرة تتساءل عمّا يعامله الجميع على أنه بديهي."},
  {en:"THINK DEEPER · SEE FURTHER · BECOME RARE",ar:"فكّر بعمق · أبعد نظراً · كن نادراً"},
  {en:"Build the architecture of your mind — everything else follows.",ar:"ابنِ هندسة عقلك — كل شيء آخر يتبع."},
  {en:"The mind that reads people accurately never lacks for options.",ar:"العقل الذي يقرأ الناس بدقة لا يفتقر أبداً إلى الخيارات."},
  {en:"Rare humans do not chase belonging — they build it.",ar:"الناس النادرون لا يطاردون الانتماء — يبنونه."},
  {en:"Emotion without understanding is chaos. Understanding without emotion is cold.",ar:"العاطفة بلا فهم فوضى. الفهم بلا عاطفة برودة."},
  {en:"The person who understands how habits form can change anything.",ar:"الشخص الذي يفهم كيف تتشكّل العادات يمكنه تغيير أي شيء."},
  {en:"Your weaknesses are just strengths that haven't been directed yet.",ar:"نقاط ضعفك مجرد نقاط قوة لم تُوجَّه بعد."},
  {en:"Depth over noise. Always.",ar:"العمق على الضجيج. دائماً."},
  {en:"Most people are living someone else's definition of a good life.",ar:"معظم الناس يعيشون تعريف شخص آخر للحياة الجيدة."},
  {en:"Freedom is the ability to respond instead of react.",ar:"الحرية هي القدرة على الاستجابة بدلاً من رد الفعل."},
  {en:"The patterns that hurt you most are the ones that feel most familiar.",ar:"الأنماط التي تؤذيك أكثر هي تلك التي تبدو الأكثر ألفة."},
  {en:"A rare human builds while others wait.",ar:"الإنسان النادر يبني بينما ينتظر الآخرون."},
  {en:"Your values — not your goals — determine who you become.",ar:"قيمك — لا أهدافك — تحدد من ستصبح."},
  {en:"Understanding psychology is not manipulation — it is compassion at scale.",ar:"فهم علم النفس ليس تلاعباً — بل تعاطف على نطاق واسع."},
  {en:"The most successful negotiations happen before the conversation starts.",ar:"أنجح التفاوضات تحدث قبل بدء المحادثة."},
  {en:"Live deliberately or life will live you.",ar:"عش بقصد وإلا ستعيشك الحياة."},
  {en:"VEXORIA — Cognitive Architecture for a Rare Human Identity.",ar:"VEXORIA — هندسة معرفية لبناء هوية إنسانية نادرة."},
];

const PROBLEMS = [
  {en:"Sometimes you postpone things you know in your core are important… without understanding why.",ar:"أحياناً تؤجل أشياء تعرف في داخلك أنها مهمة… دون أن تفهم السبب."},
  {en:"You feel that the real version of you has not appeared yet.",ar:"تشعر أن النسخة الحقيقية منك لم تظهر بعد."},
  {en:"You meet people who leave a mark on you… without realising why.",ar:"تلتقي بأشخاص يتركون أثراً فيك… دون أن تدرك لماذا."},
  {en:"You work hard… but the results do not reflect what you give.",ar:"تبذل جهداً كبيراً… لكن النتائج لا تعكس ما تقدمه."},
  {en:"And there is always a faint feeling that something is missing… without knowing what it is.",ar:"ويظل هناك إحساس خافت بأن شيئاً ما مفقود… دون أن تعرف ما هو."},
];

const DOMAINS = [
  {svgIdx:0,en:"Mind & Thinking",ar:"العقل والتفكير",desc_en:"How you see the world, interpret events, and make decisions.",desc_ar:"كيف ترى العالم وتفسّر ما يحدث وتتخذ قراراتك.",count:6,theme:1},
  {svgIdx:1,en:"Psychology & Human Understanding",ar:"علم النفس وفهم البشر",desc_en:"The hidden motives, patterns, and forces that drive people.",desc_ar:"الدوافع الخفية والأنماط والقوى التي تحرك الناس.",count:5,theme:2},
  {svgIdx:2,en:"Self Development",ar:"تطوير الذات",desc_en:"Rebuilding who you are — deliberately and completely.",desc_ar:"إعادة بناء من أنت — بوعي وبشكل كامل.",count:5,theme:3},
  {svgIdx:3,en:"Mental Strength",ar:"القوة العقلية",desc_en:"Building a mind that does not break under pressure.",desc_ar:"بناء عقل لا ينكسر تحت الضغط.",count:5,theme:4},
  {svgIdx:4,en:"Productivity & Discipline",ar:"الإنتاجية والانضباط",desc_en:"The systems that turn intention into consistent action.",desc_ar:"الأنظمة التي تحوّل النية إلى فعل متسق.",count:5,theme:5},
  {svgIdx:5,en:"Success & Goals",ar:"النجاح وتحقيق الأهداف",desc_en:"How to move from where you are to where you decide to be.",desc_ar:"كيف تنتقل من حيث أنت إلى حيث تقرر أن تكون.",count:5,theme:6},
  {svgIdx:6,en:"Wealth & Money",ar:"المال وبناء الثروة",desc_en:"Understanding, managing, and building real financial power.",desc_ar:"فهم المال وإدارته وبناء قوة مالية حقيقية.",count:6,theme:7},
  {svgIdx:7,en:"Relationships & Social Intelligence",ar:"العلاقات والذكاء الاجتماعي",desc_en:"Reading people, building bonds, navigating human dynamics.",desc_ar:"قراءة الناس وبناء الروابط والتنقل في الديناميكيات البشرية.",count:5,theme:8},
  {svgIdx:8,en:"Power & Influence",ar:"النفوذ والتأثير",desc_en:"The science of persuasion, authority, and strategic impact.",desc_ar:"علم الإقناع والسلطة والتأثير الاستراتيجي.",count:4,theme:9},
  {svgIdx:9,en:"Psychological Balance",ar:"التوازن النفسي",desc_en:"Stability, inner peace, and emotional mastery.",desc_ar:"الاستقرار والسلام الداخلي وإتقان المشاعر.",count:4,theme:10},
  {svgIdx:10,en:"Learning & Skills",ar:"التعلم وتطوير المهارات",desc_en:"Acquiring knowledge and capability faster and deeper.",desc_ar:"اكتساب المعرفة والقدرة بشكل أسرع وأعمق.",count:4,theme:11},
  {svgIdx:11,en:"Energy & Life Philosophy",ar:"الطاقة وفلسفة الحياة",desc_en:"The fuel that runs everything — and the wisdom that directs it.",desc_ar:"الوقود الذي يشغّل كل شيء — والحكمة التي توجهه.",count:6,theme:12},
];

const PRODUCTS = [
  [{en:"Clear Thinking System",ar:"نظام التفكير الواضح",goal_en:"Purify your thinking and make better decisions.",goal_ar:"تنقية التفكير واتخاذ قرارات أفضل.",stars:4.7},
   {en:"Cognitive Bias Decoder",ar:"فك شفرة التحيزات المعرفية",goal_en:"Understand thinking errors and cognitive biases.",goal_ar:"فهم أخطاء التفكير والانحيازات المعرفية.",stars:4.9},
   {en:"Strategic Thinking Framework",ar:"إطار التفكير الاستراتيجي",goal_en:"Learn to think long-term and strategically.",goal_ar:"تعلم التفكير الاستراتيجي بعيد المدى.",stars:4.7},
   {en:"Decision Making Protocol",ar:"بروتوكول اتخاذ القرار",goal_en:"Make intelligent, clear decisions consistently.",goal_ar:"اتخاذ قرارات ذكية وواضحة باستمرار.",stars:4.5},
   {en:"Mental Clarity Method",ar:"منهج الوضوح الذهني",goal_en:"Organise your thoughts and reduce mental noise.",goal_ar:"تنظيم الأفكار وتقليل الضوضاء الذهنية.",stars:4.6},
   {en:"Problem Solving Architecture",ar:"هندسة حل المشكلات",goal_en:"Solve problems methodically and completely.",goal_ar:"حل المشكلات بطريقة منهجية وكاملة.",stars:4.8}],
  [{en:"Human Behavior Decoder",ar:"فك شفرة السلوك البشري",goal_en:"Understand what drives people's actions and choices.",goal_ar:"فهم ما يحرك تصرفات الناس وخياراتهم.",stars:4.7},
   {en:"Psychological Manipulation Detector",ar:"كاشف التلاعب النفسي",goal_en:"Detect and dismantle psychological manipulation.",goal_ar:"اكتشاف التلاعب النفسي وتفكيكه.",stars:4.6},
   {en:"Dark Psychology Awareness Guide",ar:"دليل الوعي بعلم النفس الظلامي",goal_en:"Understand hidden methods of influence and control.",goal_ar:"فهم أساليب التأثير والسيطرة الخفية.",stars:4.8},
   {en:"Emotional Motives Framework",ar:"إطار الدوافع العاطفية",goal_en:"Understand the emotional drives behind all behavior.",goal_ar:"فهم الدوافع العاطفية وراء كل سلوك.",stars:4.5},
   {en:"Social Dynamics Map",ar:"خريطة الديناميكيات الاجتماعية",goal_en:"Read and navigate complex social relationships.",goal_ar:"قراءة العلاقات الاجتماعية المعقدة والتنقل فيها.",stars:4.6}],
  [{en:"Self-Reconstruction System",ar:"نظام إعادة بناء الذات",goal_en:"Rebuild yourself from the ground up — deliberately.",goal_ar:"إعادة بناء نفسك من الأساس — بوعي.",stars:4.9},
   {en:"Identity Design Framework",ar:"إطار تصميم الهوية",goal_en:"Build a powerful, clear personal identity.",goal_ar:"بناء هوية شخصية قوية وواضحة.",stars:4.6},
   {en:"Personal Growth Blueprint",ar:"مخطط النمو الشخصي",goal_en:"Comprehensive personality and character development.",goal_ar:"تطوير شامل للشخصية والطابع.",stars:4.7},
   {en:"Habit Transformation System",ar:"نظام تحويل العادات",goal_en:"Change habits permanently — with a system, not willpower.",goal_ar:"تغيير العادات بشكل دائم — بنظام لا بإرادة.",stars:4.8},
   {en:"Self-Awareness Protocol",ar:"بروتوكول الوعي الذاتي",goal_en:"Develop deep, honest self-awareness.",goal_ar:"تطوير الوعي الذاتي العميق والصادق.",stars:4.5}],
  [{en:"Mental Resilience Program",ar:"برنامج الصلابة النفسية",goal_en:"Build psychological resilience that doesn't break.",goal_ar:"بناء الصلابة النفسية التي لا تنكسر.",stars:4.7},
   {en:"Fear Control System",ar:"نظام السيطرة على الخوف",goal_en:"Understand and master fear — not suppress it.",goal_ar:"فهم الخوف والتحكم فيه — لا قمعه.",stars:4.8},
   {en:"Emotional Control Framework",ar:"إطار التحكم في المشاعر",goal_en:"Master your emotional responses and reactions.",goal_ar:"إتقان ردود فعلك العاطفية.",stars:4.6},
   {en:"Stress Resistance Method",ar:"منهج مقاومة الضغط",goal_en:"Handle pressure without losing clarity or control.",goal_ar:"التعامل مع الضغط دون فقدان الوضوح أو السيطرة.",stars:4.5},
   {en:"Inner Strength Protocol",ar:"بروتوكول القوة الداخلية",goal_en:"Build deep, stable inner strength.",goal_ar:"بناء القوة الداخلية العميقة والمستقرة.",stars:4.6}],
  [{en:"Anti-Procrastination System",ar:"نظام مكافحة التسويف",goal_en:"Eliminate procrastination permanently — with a system.",goal_ar:"القضاء على التسويف بشكل دائم — بنظام.",stars:4.9},
   {en:"Deep Focus Method",ar:"منهج التركيز العميق",goal_en:"Build the ability to focus deeply in a distracted world.",goal_ar:"بناء القدرة على التركيز العميق في عالم مشتت.",stars:4.6},
   {en:"Discipline Architecture",ar:"هندسة الانضباط",goal_en:"Develop real discipline that sustains itself.",goal_ar:"تطوير الانضباط الحقيقي الذي يستمر من تلقاء نفسه.",stars:4.7},
   {en:"Productivity Operating System",ar:"نظام تشغيل الإنتاجية",goal_en:"Manage your time, energy and work like a system.",goal_ar:"إدارة وقتك وطاقتك وعملك كنظام متكامل.",stars:4.8},
   {en:"Execution Framework",ar:"إطار التنفيذ",goal_en:"Turn ideas and intentions into consistent action.",goal_ar:"تحويل الأفكار والنوايا إلى تنفيذ فعلي.",stars:4.5}],
  [{en:"Goal Execution Blueprint",ar:"مخطط تنفيذ الأهداف",goal_en:"Execute goals with clarity and a complete system.",goal_ar:"تنفيذ الأهداف بوضوح ونظام كامل.",stars:4.7},
   {en:"Life Strategy Framework",ar:"إطار استراتيجية الحياة",goal_en:"Build a complete life strategy — not just goals.",goal_ar:"بناء استراتيجية حياة كاملة — لا مجرد أهداف.",stars:4.6},
   {en:"Success Mechanics Guide",ar:"دليل آلية النجاح",goal_en:"Understand how success actually works — not theories.",goal_ar:"فهم كيف يعمل النجاح فعلاً — لا مجرد نظريات.",stars:4.8},
   {en:"Opportunity Recognition System",ar:"نظام رؤية الفرص",goal_en:"Train your mind to see opportunities others miss.",goal_ar:"تدريب عقلك على رؤية الفرص التي يفوّتها الآخرون.",stars:4.5},
   {en:"Achievement System",ar:"نظام الإنجاز",goal_en:"Build a personal system for consistent achievement.",goal_ar:"بناء نظام شخصي للإنجاز المتسق.",stars:4.6}],
  [{en:"Wealth Building Map",ar:"خريطة بناء الثروة",goal_en:"A complete roadmap for building real wealth.",goal_ar:"خارطة طريق كاملة لبناء ثروة حقيقية.",stars:4.9},
   {en:"Money Mindset System",ar:"نظام عقلية المال",goal_en:"Rewire your relationship with money from the root.",goal_ar:"إعادة برمجة علاقتك بالمال من الجذر.",stars:4.6},
   {en:"Income Expansion Framework",ar:"إطار توسيع الدخل",goal_en:"Increase your income with clear, actionable systems.",goal_ar:"زيادة دخلك بأنظمة واضحة وقابلة للتطبيق.",stars:4.7},
   {en:"Financial Discipline Protocol",ar:"بروتوكول الانضباط المالي",goal_en:"Manage money with discipline and long-term clarity.",goal_ar:"إدارة المال بانضباط ووضوح بعيد المدى.",stars:4.5},
   {en:"Investment Foundations Guide",ar:"دليل أسس الاستثمار",goal_en:"Understand the true foundations of smart investing.",goal_ar:"فهم الأسس الحقيقية للاستثمار الذكي.",stars:4.6},
   {en:"Financial Freedom Strategy",ar:"استراتيجية الحرية المالية",goal_en:"Build a personal path to financial independence.",goal_ar:"بناء مسار شخصي نحو الاستقلال المالي.",stars:4.8}],
  [{en:"Social Intelligence Guide",ar:"دليل الذكاء الاجتماعي",goal_en:"Develop high-level social intelligence.",goal_ar:"تطوير الذكاء الاجتماعي على مستوى عالٍ.",stars:4.6},
   {en:"Communication Mastery System",ar:"نظام إتقان التواصل",goal_en:"Master communication in all its forms.",goal_ar:"إتقان التواصل بجميع أشكاله.",stars:4.7},
   {en:"Relationship Dynamics Framework",ar:"إطار ديناميكيات العلاقات",goal_en:"Understand the deep mechanics of all relationships.",goal_ar:"فهم الآليات العميقة لجميع العلاقات.",stars:4.6},
   {en:"Charisma Development Method",ar:"منهج تطوير الكاريزما",goal_en:"Develop natural, powerful charisma.",goal_ar:"تطوير الكاريزما الطبيعية والقوية.",stars:4.8},
   {en:"People Influence System",ar:"نظام التأثير في الناس",goal_en:"Influence people ethically and powerfully.",goal_ar:"التأثير في الناس بأخلاقية وقوة.",stars:4.5}],
  [{en:"Power & Influence Laws",ar:"قوانين النفوذ والتأثير",goal_en:"Understand the laws of power and how they work.",goal_ar:"فهم قوانين النفوذ وكيفية عملها.",stars:4.9},
   {en:"Authority Building System",ar:"نظام بناء الهيبة",goal_en:"Build natural authority and presence.",goal_ar:"بناء السلطة والحضور الطبيعي.",stars:4.6},
   {en:"Persuasion Framework",ar:"إطار الإقناع",goal_en:"Master the art and science of persuasion.",goal_ar:"إتقان فن وعلم الإقناع.",stars:4.7},
   {en:"Strategic Influence Method",ar:"منهج التأثير الاستراتيجي",goal_en:"Influence situations and outcomes strategically.",goal_ar:"التأثير في المواقف والنتائج باستراتيجية.",stars:4.6}],
  [{en:"Psychological Stability System",ar:"نظام الاستقرار النفسي",goal_en:"Build deep, lasting psychological stability.",goal_ar:"بناء الاستقرار النفسي العميق والدائم.",stars:4.7},
   {en:"Inner Peace Framework",ar:"إطار السلام الداخلي",goal_en:"Find and maintain genuine inner peace.",goal_ar:"إيجاد السلام الداخلي الحقيقي والحفاظ عليه.",stars:4.8},
   {en:"Emotional Balance Method",ar:"منهج التوازن العاطفي",goal_en:"Master emotional balance across all situations.",goal_ar:"إتقان التوازن العاطفي في جميع المواقف.",stars:4.6},
   {en:"Mind Reset Protocol",ar:"بروتوكول إعادة ضبط العقل",goal_en:"Reset your mental state when you need to rebuild.",goal_ar:"إعادة ضبط حالتك الذهنية حين تحتاج إلى إعادة البناء.",stars:4.5}],
  [{en:"Rapid Learning System",ar:"نظام التعلم السريع",goal_en:"Learn anything faster and retain it longer.",goal_ar:"تعلّم أي شيء بسرعة أكبر واحتفظ به أطول.",stars:4.7},
   {en:"Skill Acquisition Framework",ar:"إطار اكتساب المهارات",goal_en:"Acquire new skills with a proven system.",goal_ar:"اكتساب مهارات جديدة بنظام مُجرَّب.",stars:4.6},
   {en:"Knowledge Organization System",ar:"نظام تنظيم المعرفة",goal_en:"Organise knowledge so you can use it, not just hold it.",goal_ar:"تنظيم المعرفة لتستخدمها لا لمجرد امتلاكها.",stars:4.8},
   {en:"Learning Efficiency Method",ar:"منهج كفاءة التعلم",goal_en:"Learn with less effort and more depth.",goal_ar:"التعلم بجهد أقل وعمق أكبر.",stars:4.6}],
  [{en:"Peak Energy System",ar:"نظام الطاقة القصوى",goal_en:"Raise and sustain your daily energy levels.",goal_ar:"رفع مستويات طاقتك اليومية والحفاظ عليها.",stars:4.6},
   {en:"Focus Energy Protocol",ar:"بروتوكول طاقة التركيز",goal_en:"Manage your energy specifically for deep focus.",goal_ar:"إدارة طاقتك بشكل خاص للتركيز العميق.",stars:4.8},
   {en:"Performance Energy Framework",ar:"إطار طاقة الأداء العالي",goal_en:"Build the energy systems for high performance.",goal_ar:"بناء منظومات الطاقة للأداء العالي.",stars:4.6},
   {en:"Life Philosophy Framework",ar:"إطار فلسفة الحياة",goal_en:"Build a coherent personal philosophy for living.",goal_ar:"بناء فلسفة حياة شخصية متماسكة.",stars:4.7},
   {en:"Wisdom Architecture",ar:"هندسة الحكمة",goal_en:"Build genuine wisdom — not just knowledge.",goal_ar:"بناء الحكمة الحقيقية — لا مجرد المعرفة.",stars:4.9},
   {en:"Meaning of Life Guide",ar:"دليل معنى الحياة",goal_en:"Discover and define your own meaning.",goal_ar:"اكتشاف معناك وتحديده بنفسك.",stars:4.6}],
];

// ── SVG ICONS per domain ──
const DOMAIN_SVGS = [
  // 1 Mind
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 4C10 4 7 7 7 11c0 2 .8 3.5 2 4.7C7.4 16.6 6 18 6 20c0 2.8 2.2 5 5 5h6c2.8 0 5-2.2 5-5 0-2-1.4-3.4-3-4.3C20.2 14.5 21 13 21 11c0-4-3-7-7-7z" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linecap="round"/><line x1="14" y1="4" x2="14" y2="25" stroke="var(--gold-dim)" stroke-width=".8" stroke-dasharray="2,3"/><circle cx="10" cy="10" r="1.5" fill="var(--gold)" opacity=".7"/><circle cx="18" cy="10" r="1.5" fill="var(--gold)" opacity=".7"/><circle cx="9" cy="16" r="1" fill="var(--gold)" opacity=".5"/><circle cx="19" cy="16" r="1" fill="var(--gold)" opacity=".5"/></svg>`,
  // 2 Psychology
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="var(--gold)" stroke-width="1.2" fill="none"/><circle cx="14" cy="14" r="5" stroke="var(--gold-dim)" stroke-width=".8" fill="none"/><circle cx="14" cy="14" r="2" fill="var(--gold)" opacity=".8"/><line x1="14" y1="4" x2="14" y2="9" stroke="var(--gold)" stroke-width="1" opacity=".6"/><line x1="24" y1="14" x2="19" y2="14" stroke="var(--gold)" stroke-width="1" opacity=".6"/><line x1="14" y1="24" x2="14" y2="19" stroke="var(--gold)" stroke-width="1" opacity=".6"/><line x1="4" y1="14" x2="9" y2="14" stroke="var(--gold)" stroke-width="1" opacity=".6"/></svg>`,
  // 3 Self Dev
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 24V10M14 10l-4 5M14 10l4 5" stroke="var(--gold)" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="7" r="3" stroke="var(--gold)" stroke-width="1.2" fill="none"/><path d="M6 22c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="var(--gold-dim)" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`,
  // 4 Mental Strength
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 4l2 6h6l-5 3.5 2 6L14 16l-5 3.5 2-6L6 10h6z" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linejoin="round"/><circle cx="14" cy="14" r="3" fill="var(--gold)" opacity=".4"/></svg>`,
  // 5 Productivity
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="4" y="4" width="20" height="20" rx="2" stroke="var(--gold)" stroke-width="1.2" fill="none"/><line x1="9" y1="12" x2="19" y2="12" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round"/><line x1="9" y1="16" x2="15" y2="16" stroke="var(--gold-dim)" stroke-width="1" stroke-linecap="round"/><line x1="9" y1="8" x2="19" y2="8" stroke="var(--gold-dim)" stroke-width=".8" stroke-linecap="round"/><path d="M17 19l2 2 3-3" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  // 6 Success
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><polyline points="4,20 10,14 14,17 20,10 24,12" stroke="var(--gold)" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="8" r="3" stroke="var(--gold)" stroke-width="1.2" fill="none"/><circle cx="24" cy="8" r="1.2" fill="var(--gold)"/><line x1="4" y1="23" x2="24" y2="23" stroke="var(--gold-dim)" stroke-width=".8"/></svg>`,
  // 7 Wealth
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="var(--gold)" stroke-width="1.2" fill="none"/><path d="M14 8v2m0 8v2M10 12h4c1.1 0 2 .9 2 2s-.9 2-2 2h-4" stroke="var(--gold)" stroke-width="1.2" stroke-linecap="round"/><line x1="10" y1="10" x2="18" y2="10" stroke="var(--gold-dim)" stroke-width="1" stroke-linecap="round"/><line x1="10" y1="18" x2="18" y2="18" stroke="var(--gold-dim)" stroke-width="1" stroke-linecap="round"/></svg>`,
  // 8 Relationships
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="10" cy="10" r="4" stroke="var(--gold)" stroke-width="1.2" fill="none"/><circle cx="20" cy="10" r="4" stroke="var(--gold)" stroke-width="1.2" fill="none"/><path d="M4 24c0-3.3 2.7-6 6-6h8c3.3 0 6 2.7 6 6" stroke="var(--gold-dim)" stroke-width="1" fill="none" stroke-linecap="round"/><line x1="14" y1="6" x2="14" y2="14" stroke="var(--gold-dim)" stroke-width=".8" stroke-dasharray="2,2"/></svg>`,
  // 9 Power
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M14 4l2.5 5 5.5.8-4 3.9.9 5.5L14 16.8l-4.9 2.6.9-5.5-4-3.9 5.5-.8z" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linejoin="round"/><circle cx="14" cy="14" r="2" fill="var(--gold)" opacity=".6"/></svg>`,
  // 10 Balance
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><circle cx="14" cy="14" r="10" stroke="var(--gold)" stroke-width="1.2" fill="none"/><path d="M14 4C14 4 8 9 8 14s6 10 6 10 6-5 6-10-6-10-6-10z" stroke="var(--gold-dim)" stroke-width=".8" fill="none"/><circle cx="14" cy="14" r="2.5" fill="var(--gold)" opacity=".5"/></svg>`,
  // 11 Learning
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M5 8l9-4 9 4-9 4z" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linejoin="round"/><path d="M5 8v8l9 4 9-4V8" stroke="var(--gold-dim)" stroke-width="1" fill="none" stroke-linecap="round" stroke-linejoin="round"/><line x1="23" y1="8" x2="23" y2="18" stroke="var(--gold-dim)" stroke-width="1" stroke-linecap="round"/><circle cx="23" cy="20" r="1.5" fill="var(--gold)" opacity=".6"/></svg>`,
  // 12 Energy & Philosophy
  `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><path d="M16 4l-6 10h5l-3 10 8-12h-5z" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linejoin="round"/><circle cx="14" cy="14" r="1.5" fill="var(--gold)" opacity=".6"/></svg>`,
];

// ── COVER SVGs — thematic icons matching each system ──
function makeCoverSVG(di, pi, name, domainEn) {
  const g = o => `rgba(196,154,60,${o})`;
  const dot = (x,y,r,o) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${g(o)}"/>`;
  const ln = (x1,y1,x2,y2,o,w=.8) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${g(o)}" stroke-width="${w}"/>`;
  const circ = (cx,cy,r,o,sw=1) => `<circle cx="${cx}" cy="${cy}" r="${r}" stroke="${g(o)}" stroke-width="${sw}" fill="none"/>`;
  const core = `${circ(26,26,3.5,.22,.8)}<circle cx="26" cy="26" r="2" fill="${g(.8)}"/><circle cx="26" cy="26" r=".8" fill="#f5d878"/>`;

  const BG = {
    mind:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(196,154,60,.06) 0%,transparent 65%),linear-gradient(160deg,#0e0b06 0%,#080604 100%)`,
    psy:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(60,100,196,.06) 0%,transparent 65%),linear-gradient(160deg,#06080d 0%,#040608 100%)`,
    self:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(80,160,60,.05) 0%,transparent 65%),linear-gradient(160deg,#060d06 0%,#040804 100%)`,
    men:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(196,60,30,.07) 0%,transparent 65%),linear-gradient(160deg,#0d0602 0%,#080402 100%)`,
    prod:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(220,180,50,.06) 0%,transparent 65%),linear-gradient(160deg,#0d0c04 0%,#080704 100%)`,
    suc:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(120,60,200,.06) 0%,transparent 65%),linear-gradient(160deg,#08060d 0%,#040408 100%)`,
    mon:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(196,154,60,.09) 0%,transparent 65%),linear-gradient(160deg,#0c0a04 0%,#080604 100%)`,
    rel:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(200,100,60,.06) 0%,transparent 65%),linear-gradient(160deg,#0d0804 0%,#080504 100%)`,
    pow:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(160,80,200,.07) 0%,transparent 65%),linear-gradient(160deg,#09060d 0%,#060408 100%)`,
    bal:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(60,180,180,.05) 0%,transparent 65%),linear-gradient(160deg,#060d0d 0%,#040808 100%)`,
    lrn:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(80,200,80,.05) 0%,transparent 65%),linear-gradient(160deg,#060d06 0%,#040804 100%)`,
    ene:`radial-gradient(ellipse 70% 50% at 50% 35%,rgba(60,120,220,.07) 0%,transparent 65%),linear-gradient(160deg,#06080d 0%,#040608 100%)`,
  };
  const GL = {
    mind:'rgba(196,154,60,.09)',psy:'rgba(60,100,196,.09)',self:'rgba(80,160,60,.08)',
    men:'rgba(196,60,30,.10)',prod:'rgba(220,180,50,.09)',suc:'rgba(120,60,200,.09)',
    mon:'rgba(196,154,60,.12)',rel:'rgba(200,100,60,.09)',pow:'rgba(160,80,200,.10)',
    bal:'rgba(60,180,180,.08)',lrn:'rgba(80,200,80,.08)',ene:'rgba(60,120,220,.10)',
  };
  const domainBgs = ['mind','psy','self','men','prod','suc','mon','rel','pow','bal','lrn','ene'];
  const bg = BG[domainBgs[di]] || BG.mind;
  const gl = GL[domainBgs[di]] || GL.mind;

  // 60 thematic SVG icons — each representing its system's essence
  const svgs = [
    // 0: Clear Thinking — human brain
    `<path d="M26 8C21 8 16 11 14 16C12 18 12 21 12 23C12 26 13 28 14 30C12 31 11 33 11 35C11 39 14 42 17 43C18 45 20 46 22 46C23 47 24 48 26 48" stroke="${g(.5)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
     <path d="M26 8C31 8 36 11 38 16C40 18 40 21 40 23C40 26 39 28 38 30C40 31 41 33 41 35C41 39 38 42 35 43C34 45 32 46 30 46C29 47 28 48 26 48" stroke="${g(.5)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
     ${ln(26,8,26,48,.12,.6)}
     <path d="M20 17C17 17 15 19 15 22" stroke="${g(.45)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     <path d="M32 17C35 17 37 19 37 22" stroke="${g(.45)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     <path d="M18 28C15 28 13 30 14 34" stroke="${g(.35)}" stroke-width=".8" fill="none" stroke-linecap="round"/>
     <path d="M34 28C37 28 39 30 38 34" stroke="${g(.35)}" stroke-width=".8" fill="none" stroke-linecap="round"/>
     ${dot(20,17,2,.6)} ${dot(32,17,2,.6)} ${dot(18,28,1.5,.5)} ${dot(34,28,1.5,.5)} ${core}`,

    // 1: Cognitive Bias — magnifying glass over distorted grid
    `${circ(26,22,12,.5,1.2)}
     <line x1="35" y1="31" x2="43" y2="39" stroke="${g(.6)}" stroke-width="2" stroke-linecap="round"/>
     <line x1="16" y1="18" x2="22" y2="18" stroke="${g(.3)}" stroke-width=".8"/>
     <line x1="30" y1="18" x2="36" y2="18" stroke="${g(.3)}" stroke-width=".8"/>
     <line x1="19" y1="15" x2="19" y2="29" stroke="${g(.3)}" stroke-width=".8"/>
     <line x1="33" y1="15" x2="33" y2="29" stroke="${g(.3)}" stroke-width=".8"/>
     <path d="M22 26C22 26 26 30 30 26" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     ${dot(26,22,2,.8)} ${core}`,

    // 2: Strategic Thinking — chess knight
    `<path d="M20 42L20 36L17 32L17 26C17 20 20 15 26 13C28 12 30 12 32 14L34 18L32 20L34 24L30 26L30 30L34 30L34 36L20 36Z" stroke="${g(.55)}" stroke-width="1.1" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <path d="M22 42L32 42" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     ${dot(22,20,1.5,.7)} ${dot(26,16,1.8,.6)} ${core}`,

    // 3: Decision Making — compass
    `${circ(26,26,16,.4,1.2)}
     <path d="M26 12L29 23L26 26L23 23Z" stroke="${g(.7)}" stroke-width=".9" fill="${g(.15)}"/>
     <path d="M26 40L23 29L26 26L29 29Z" stroke="${g(.3)}" stroke-width=".9" fill="${g(.05)}"/>
     ${ln(10,26,16,26,.35,.9)} ${ln(36,26,42,26,.35,.9)}
     ${dot(26,26,2,.8)} ${dot(26,10,1.5,.5)} ${dot(26,42,1.5,.4)}
     ${ln(14,14,18,18,.2,.7)} ${ln(38,14,34,18,.2,.7)} ${core}`,

    // 4: Mental Clarity — clear water drop
    `<path d="M26 10C26 10 14 24 14 32C14 39 19 44 26 44C33 44 38 39 38 32C38 24 26 10 26 10Z" stroke="${g(.55)}" stroke-width="1.2" fill="none"/>
     <path d="M26 20C26 20 18 28 18 33C18 37 21 40 26 40" stroke="${g(.35)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${dot(26,34,3,.2)} ${dot(26,34,1.5,.5)}
     <path d="M22 28C20 30 19 32 19 34" stroke="${g(.25)}" stroke-width=".8" fill="none" stroke-linecap="round"/>
     ${core}`,

    // 5: Problem Solving — labyrinth/maze
    `<rect x="10" y="10" width="32" height="32" stroke="${g(.4)}" stroke-width="1" fill="none"/>
     <path d="M10 18L22 18L22 14" stroke="${g(.45)}" stroke-width=".9" fill="none"/>
     <path d="M22 18L22 26L14 26L14 34L26 34L26 26L30 26L30 18L38 18L38 34L34 34" stroke="${g(.45)}" stroke-width=".9" fill="none"/>
     <path d="M34 34L34 30L26 30" stroke="${g(.45)}" stroke-width=".9" fill="none"/>
     ${dot(14,14,2,.6)} ${dot(38,38,2,.7)}
     <circle cx="38" cy="38" r="3" stroke="${g(.5)}" stroke-width=".8" fill="${g(.1)}"/> ${core}`,

    // 6: Human Behavior — two human figures with connection
    `${circ(18,18,7,.45,1.1)} ${circ(34,18,7,.45,1.1)}
     <path d="M11 34C11 28 14 24 18 24L34 24C38 24 41 28 41 34" stroke="${g(.4)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M18 24L18 30L34 30L34 24" stroke="${g(.25)}" stroke-width=".8" fill="none" stroke-dasharray="2,2"/>
     ${dot(18,18,2,.6)} ${dot(34,18,2,.6)}
     <path d="M24 18L28 18" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     ${core}`,

    // 7: Manipulation Detector — eye with crossed lines
    `<path d="M10 26C10 26 16 16 26 16C36 16 42 26 42 26C42 26 36 36 26 36C16 36 10 26 10 26Z" stroke="${g(.5)}" stroke-width="1.1" fill="none"/>
     ${circ(26,26,6,.5,1)}
     ${dot(26,26,2.5,.8)}
     <line x1="14" y1="14" x2="20" y2="20" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     <line x1="38" y1="14" x2="32" y2="20" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     ${core}`,

    // 8: Dark Psychology — shadow/mask split face
    `<path d="M26 10C18 10 12 16 12 24C12 32 18 42 26 44C34 42 40 32 40 24C40 16 34 10 26 10Z" stroke="${g(.4)}" stroke-width="1" fill="none"/>
     <line x1="26" y1="10" x2="26" y2="44" stroke="${g(.25)}" stroke-width=".8"/>
     <path d="M26 10C26 10 34 16 34 24C34 32 26 44 26 44" stroke="${g(.5)}" stroke-width=".9" fill="${g(.08)}"/>
     <circle cx="20" cy="22" r="2" stroke="${g(.4)}" stroke-width=".8" fill="none"/>
     <circle cx="32" cy="22" r="2" stroke="${g(.2)}" stroke-width=".8" fill="none"/>
     <path d="M20 30C22 32 24 33 26 32" stroke="${g(.4)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${core}`,

    // 9: Emotional Motives — heart with neural connections
    `<path d="M26 38C26 38 12 28 12 20C12 14 17 10 22 12C24 13 26 16 26 16C26 16 28 13 30 12C35 10 40 14 40 20C40 28 26 38 26 38Z" stroke="${g(.55)}" stroke-width="1.2" fill="${g(.05)}"/>
     <path d="M26 16L26 26" stroke="${g(.4)}" stroke-width=".8" stroke-dasharray="2,2"/>
     ${dot(22,22,1.5,.5)} ${dot(30,22,1.5,.5)} ${dot(26,26,2,.7)}
     <path d="M20 32C22 34 24 35 26 34" stroke="${g(.4)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${core}`,

    // 10: Social Dynamics — network nodes
    `${dot(26,14,4,.3)} ${dot(12,30,4,.3)} ${dot(40,30,4,.3)} ${dot(18,44,3,.25)} ${dot(34,44,3,.25)}
     ${ln(26,14,12,30,.4,1)} ${ln(26,14,40,30,.4,1)} ${ln(12,30,18,44,.3,.9)} ${ln(40,30,34,44,.3,.9)} ${ln(12,30,40,30,.25,.8)}
     ${circ(26,14,6,.3,.8)} ${circ(12,30,6,.3,.8)} ${circ(40,30,6,.3,.8)}
     ${dot(26,14,2,.7)} ${dot(12,30,2,.6)} ${dot(40,30,2,.6)} ${core}`,

    // 11: Self Reconstruction — phoenix rising / figure breaking chains
    `<path d="M26 44L26 28" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M26 28L18 20" stroke="${g(.5)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M26 28L34 20" stroke="${g(.5)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M26 32L20 36" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <path d="M26 32L32 36" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     ${circ(26,16,6,.45,1.1)}
     ${dot(26,16,2.5,.7)}
     <path d="M22 8C22 8 20 10 22 12" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M30 8C30 8 32 10 30 12" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 6L26 10" stroke="${g(.6)}" stroke-width="1.1" stroke-linecap="round"/> ${core}`,

    // 12: Identity Design — mirror / two profiles facing
    `<path d="M22 14C22 14 18 18 18 26C18 34 22 40 26 42C30 40 34 34 34 26C34 18 30 14 26 14C24 14 22 14 22 14Z" stroke="${g(.5)}" stroke-width="1.1" fill="none"/>
     <line x1="26" y1="10" x2="26" y2="14" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <line x1="26" y1="42" x2="26" y2="46" stroke="${g(.3)}" stroke-width=".9" stroke-linecap="round"/>
     <path d="M26 14C26 14 22 18 22 26C22 34 26 42 26 42" stroke="${g(.3)}" stroke-width=".8" fill="${g(.06)}"/>
     ${circ(26,26,4,.35,.9)} ${dot(26,26,2,.7)}
     ${ln(18,26,22,26,.3,.8)} ${ln(30,26,34,26,.3,.8)} ${core}`,

    // 13: Personal Growth — tree growing
    `<path d="M26 44L26 28" stroke="${g(.5)}" stroke-width="1.5" stroke-linecap="round"/>
     <path d="M26 36L20 30" stroke="${g(.45)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M26 32L32 26" stroke="${g(.45)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M26 28L18 20L26 22L20 14L26 18L22 10L26 14L30 10L26 14L30 18L26 18L32 14L26 22L34 20L26 28Z" stroke="${g(.55)}" stroke-width=".9" fill="${g(.08)}" stroke-linejoin="round"/>
     ${dot(26,10,2,.7)} ${core}`,

    // 14: Habit Transformation — circular arrow / cycle breaking
    `${circ(26,26,14,.4,1.2)}
     <path d="M26 12A14 14 0 1 0 40 26" stroke="${g(.65)}" stroke-width="1.4" fill="none" stroke-linecap="round"/>
     <path d="M40 26L36 22L40 26L36 30" stroke="${g(.6)}" stroke-width="1.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <line x1="22" y1="26" x2="30" y2="26" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <line x1="26" y1="22" x2="26" y2="30" stroke="${g(.35)}" stroke-width=".9" stroke-linecap="round"/>
     ${dot(26,12,2,.6)} ${core}`,

    // 15: Self Awareness — eye with inner light
    `<path d="M10 26C10 26 16 14 26 14C36 14 42 26 42 26C42 26 36 38 26 38C16 38 10 26 10 26Z" stroke="${g(.5)}" stroke-width="1.1" fill="none"/>
     ${circ(26,26,7,.45,1)} ${circ(26,26,3,.6,.9)}
     ${dot(26,26,1.5,.9)}
     <path d="M24 20C22 21 20 23 20 26" stroke="${g(.25)}" stroke-width=".8" fill="none" stroke-linecap="round"/>
     ${core}`,

    // 16: Mental Resilience — mountain / fortress
    `<path d="M10 40L20 20L26 28L32 16L42 40Z" stroke="${g(.5)}" stroke-width="1.1" fill="none" stroke-linejoin="round"/>
     <path d="M16 40L20 30L26 36L32 24L38 40" stroke="${g(.3)}" stroke-width=".8" fill="${g(.05)}" stroke-linejoin="round"/>
     ${dot(32,16,2.5,.75)} ${ln(10,40,42,40,.35,1)} ${core}`,

    // 17: Fear Control — flame/fire
    `<path d="M26 8C26 8 36 15 40 24C44 33 40 40 34 44C44 38 46 28 42 18C39 12 34 8 34 8C36 16 32 22 28 26C30 18 28 12 26 8Z" stroke="${g(.38)}" stroke-width="1" fill="none" stroke-linejoin="round"/>
     <path d="M26 16C26 16 32 21 34 28C36 33 34 38 30 42C36 36 37 28 35 22C33 18 30 14 30 14C31 20 28 24 26 27Z" stroke="${g(.52)}" stroke-width=".9" fill="${g(.08)}"/>
     <path d="M26 27C26 27 28 30 28 34C28 37 26 40 24 42C28 38 28 32 26 28Z" stroke="${g(.65)}" stroke-width=".9" fill="${g(.12)}"/>
     ${dot(26,30,1.8,.5)} <circle cx="26" cy="30" r=".7" fill="#f5d878"/>`,

    // 18: Emotional Control — waves being stilled
    `<path d="M10 20C14 16 18 24 22 20C26 16 30 24 34 20C38 16 42 24 42 20" stroke="${g(.55)}" stroke-width="1.1" fill="none"/>
     <path d="M10 26C14 22 18 30 22 26C26 22 30 30 34 26C38 22 42 30 42 26" stroke="${g(.4)}" stroke-width=".9" fill="none"/>
     <path d="M10 32C14 30 18 34 22 32C26 30 30 34 34 32C38 30 42 34 42 32" stroke="${g(.3)}" stroke-width=".8" fill="none"/>
     <line x1="10" y1="38" x2="42" y2="38" stroke="${g(.25)}" stroke-width=".8"/>
     <line x1="10" y1="42" x2="42" y2="42" stroke="${g(.15)}" stroke-width=".7"/>
     ${dot(26,26,2,.7)} ${core}`,

    // 19: Stress Resistance — shield
    `<path d="M26 10L38 16L38 28C38 35 33 41 26 44C19 41 14 35 14 28L14 16Z" stroke="${g(.5)}" stroke-width="1.2" fill="none" stroke-linejoin="round"/>
     <path d="M26 16L34 20L34 28C34 33 31 37 26 40C21 37 18 33 18 28L18 20Z" stroke="${g(.35)}" stroke-width=".9" fill="${g(.06)}"/>
     <path d="M22 26L25 29L31 22" stroke="${g(.7)}" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     ${dot(26,10,2,.6)} ${core}`,

    // 20: Inner Strength — diamond / crystal
    `<path d="M26 10L38 20L38 32L26 44L14 32L14 20Z" stroke="${g(.5)}" stroke-width="1.1" fill="none"/>
     <path d="M26 10L14 20L38 20Z" stroke="${g(.4)}" stroke-width=".9" fill="${g(.08)}"/>
     <path d="M14 20L14 32L26 44L38 32L38 20" stroke="${g(.35)}" stroke-width=".8" fill="${g(.04)}"/>
     ${ln(26,10,26,44,.15,.7)} ${ln(14,20,38,20,.2,.7)} ${ln(14,32,38,32,.15,.7)}
     ${dot(26,10,2,.7)} ${core}`,

    // 21: Anti-Procrastination — rocket / lightning bolt
    `<path d="M26 8L30 20L38 22L32 28L34 40L26 34L18 40L20 28L14 22L22 20Z" stroke="${g(.5)}" stroke-width="1" fill="${g(.06)}"/>
     <path d="M22 26L26 20L30 26L27 26L28 34L26 32L24 34L25 26Z" stroke="${g(.65)}" stroke-width=".9" fill="${g(.12)}"/>
     ${dot(26,8,2.5,.75)} ${core}`,

    // 22: Deep Focus — target/crosshair
    `${circ(26,26,16,.2,1)} ${circ(26,26,10,.3,1.1)} ${circ(26,26,5,.45,1)}
     ${ln(26,6,26,12,.4,.9)} ${ln(26,40,26,46,.4,.9)} ${ln(6,26,12,26,.4,.9)} ${ln(40,26,46,26,.4,.9)}
     ${dot(26,26,2.5,.85)} <circle cx="26" cy="26" r="1" fill="#f5d878"/>
     ${dot(26,10,1.5,.5)} ${dot(26,42,1.5,.4)} ${core}`,

    // 23: Discipline Architecture — columns/pillars
    `<rect x="12" y="28" width="6" height="16" stroke="${g(.4)}" stroke-width=".9" fill="${g(.05)}"/>
     <rect x="21" y="20" width="6" height="24" stroke="${g(.45)}" stroke-width=".9" fill="${g(.06)}"/>
     <rect x="30" y="14" width="6" height="30" stroke="${g(.5)}" stroke-width=".9" fill="${g(.07)}"/>
     <path d="M10 46L42 46" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <path d="M10 28L15 22L15 12L18 12" stroke="${g(.3)}" stroke-width=".8" fill="none" stroke-linecap="round"/>
     <path d="M18 12L24 8L33 8L36 12" stroke="${g(.35)}" stroke-width=".8" fill="none" stroke-linecap="round"/>
     ${dot(26,8,2,.6)} ${core}`,

    // 24: Productivity OS — gears/cogs
    `${circ(20,24,8,.45,1.1)}
     <path d="M20 16L20 14M20 32L20 34M12 24L10 24M28 24L30 24M14 18L13 17M26 30L27 31M14 30L13 31M26 18L27 17" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     ${circ(32,28,6,.45,1.1)}
     <path d="M32 22L32 20M32 34L32 36M26 28L24 28M38 28L40 28M28 24L27 23M36 32L37 33M36 24L37 23M28 32L27 33" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     ${dot(20,24,2.5,.7)} ${dot(32,28,2,.65)} ${core}`,

    // 25: Execution — arrow piercing target
    `${circ(30,26,12,.35,1)}
     <path d="M10 26L22 26" stroke="${g(.6)}" stroke-width="1.3" stroke-linecap="round"/>
     <path d="M22 26L18 22" stroke="${g(.55)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M22 26L18 30" stroke="${g(.55)}" stroke-width="1.1" stroke-linecap="round"/>
     ${circ(30,26,6,.4,.9)} ${dot(30,26,2.5,.8)}
     <circle cx="30" cy="26" r="1" fill="#f5d878"/> ${core}`,

    // 26: Goal Execution — trophy
    `<path d="M18 16L18 28C18 34 21 38 26 40C31 38 34 34 34 28L34 16Z" stroke="${g(.5)}" stroke-width="1.1" fill="none"/>
     <path d="M18 20L12 20C12 26 15 30 18 32" stroke="${g(.4)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M34 20L40 20C40 26 37 30 34 32" stroke="${g(.4)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M22 40L22 44L30 44L30 40" stroke="${g(.35)}" stroke-width="1" fill="none"/>
     <path d="M18 44L34 44" stroke="${g(.45)}" stroke-width="1.1" stroke-linecap="round"/>
     ${dot(26,14,2,.6)} ${ln(18,16,34,16,.35,1)} ${core}`,

    // 27: Life Strategy — map with path
    `<rect x="10" y="12" width="32" height="28" rx="2" stroke="${g(.35)}" stroke-width=".9" fill="none"/>
     <path d="M16 34L20 22L26 28L30 18L36 26" stroke="${g(.6)}" stroke-width="1.3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     ${dot(16,34,2,.5)} ${dot(36,26,2.5,.8)} <circle cx="36" cy="26" r="1" fill="#f5d878"/>
     <path d="M34 22L36 26L34 30" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     ${ln(10,40,42,40,.25,.8)} ${core}`,

    // 28: Success Mechanics — clockwork/mechanism
    `${circ(26,26,14,.3,1)}
     <path d="M26 12L26 16M26 36L26 40M12 26L16 26M36 26L40 26M16 16L19 19M36 16L33 19M16 36L19 33M36 36L33 33" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     ${ln(26,18,26,26,.7,1.5)} ${ln(26,26,34,26,.55,1.2)}
     ${dot(26,26,2.5,.8)} ${circ(26,26,4,.3,.8)}
     <circle cx="26" cy="26" r="1" fill="#f5d878"/> ${core}`,

    // 29: Opportunity Recognition — telescope/lens
    `<path d="M16 36L20 20" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M30 20L36 36" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M18 26L34 26" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <ellipse cx="26" cy="18" rx="6" ry="4" stroke="${g(.55)}" stroke-width="1.1" fill="${g(.06)}"/>
     <path d="M22 36L30 36" stroke="${g(.35)}" stroke-width="1" stroke-linecap="round"/>
     <path d="M24 36L24 40L28 40L28 36" stroke="${g(.3)}" stroke-width=".9" fill="none"/>
     ${dot(26,14,2,.7)} ${core}`,

    // 30: Achievement — ascending steps/podium
    `<rect x="10" y="32" width="10" height="12" stroke="${g(.4)}" stroke-width=".9" fill="${g(.06)}"/>
     <rect x="21" y="26" width="10" height="18" stroke="${g(.5)}" stroke-width=".9" fill="${g(.07)}"/>
     <rect x="32" y="20" width="10" height="24" stroke="${g(.55)}" stroke-width=".9" fill="${g(.08)}"/>
     ${dot(37,17,3,.7)} <circle cx="37" cy="17" r="2" stroke="${g(.5)}" stroke-width=".8" fill="${g(.1)}"/>
     <path d="M35 13L37 10L39 13" stroke="${g(.6)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     ${ln(8,44,44,44,.35,1)} ${core}`,

    // 31: Wealth Building — gold coins stack with arrow
    `${circ(26,30,8,.4,1.1)}
     <ellipse cx="26" cy="22" rx="8" ry="3" stroke="${g(.45)}" stroke-width="1" fill="${g(.08)}"/>
     <ellipse cx="26" cy="18" rx="8" ry="3" stroke="${g(.5)}" stroke-width="1" fill="${g(.08)}"/>
     <ellipse cx="26" cy="14" rx="8" ry="3" stroke="${g(.55)}" stroke-width="1.1" fill="${g(.1)}"/>
     ${ln(18,14,18,30,.35,.8)} ${ln(34,14,34,30,.35,.8)}
     <path d="M26 6L26 10" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M23 8L26 5L29 8" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     ${dot(26,14,1.5,.7)} ${core}`,

    // 32: Money Mindset — brain with dollar symbol
    `<path d="M26 8C21 8 16 11 14 16C12 18 12 21 12 23C12 26 13 28 14 30C12 31 11 33 11 35C11 39 14 42 17 43C18 45 20 46 22 46C23 47 24 48 26 48" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 8C31 8 36 11 38 16C40 18 40 21 40 23C40 26 39 28 38 30C40 31 41 33 41 35C41 39 38 42 35 43C34 45 32 46 30 46C29 47 28 48 26 48" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <text x="26" y="31" text-anchor="middle" font-size="12" fill="${g(.65)}" font-family="Georgia,serif" font-weight="bold">$</text>
     ${ln(26,22,26,24,.4,.8)} ${ln(26,30,26,32,.4,.8)} ${core}`,

    // 33: Income Expansion — upward growth chart
    `${ln(12,8,12,44,.3,1)} ${ln(12,44,44,44,.3,1)}
     <path d="M14,40 L20,32 L26,36 L32,22 L38,14" stroke="${g(.65)}" stroke-width="1.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
     <polygon points="14,40 20,32 26,36 32,22 38,14 38,44 14,44" fill="${g(.07)}"/>
     ${dot(14,40,2,.5)} ${dot(26,36,2,.6)} ${dot(38,14,3,.9)} <circle cx="38" cy="14" r="1.5" fill="#f5d878"/>
     <path d="M36,10 L38,14 L40,10" stroke="${g(.6)}" stroke-width="1" fill="none" stroke-linecap="round"/> ${core}`,

    // 34: Financial Discipline — lock with coin
    `<path d="M18 24L18 18C18 13 22 10 26 10C30 10 34 13 34 18L34 24" stroke="${g(.45)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
     <rect x="14" y="24" width="24" height="18" rx="3" stroke="${g(.55)}" stroke-width="1.1" fill="${g(.06)}"/>
     ${circ(26,33,4,.45,.9)}
     <line x1="26" y1="33" x2="26" y2="37" stroke="${g(.4)}" stroke-width="1.1" stroke-linecap="round"/>
     ${dot(26,33,1.5,.7)} ${core}`,

    // 35: Investment Guide — seed growing into tree (investment metaphor)
    `<path d="M26 44L26 28" stroke="${g(.5)}" stroke-width="1.3" stroke-linecap="round"/>
     <path d="M26 28C26 28 16 24 14 16C14 16 20 14 26 20" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 28C26 28 36 24 38 16C38 16 32 14 26 20" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 32C26 32 20 30 18 24" stroke="${g(.35)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     <path d="M26 32C26 32 32 30 34 24" stroke="${g(.35)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${dot(26,44,2,.5)} ${dot(26,20,2,.6)} ${core}`,

    // 36: Financial Freedom — bird/wings breaking free
    `<path d="M26 28C26 28 14 22 10 14C14 12 18 14 22 18C22 18 20 12 22 8C26 10 28 16 26 20" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 28C26 28 38 22 42 14C38 12 34 14 30 18C30 18 32 12 30 8C26 10 24 16 26 20" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M24 28L26 32L28 28" stroke="${g(.4)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     <path d="M26 32L26 42" stroke="${g(.35)}" stroke-width="1" stroke-linecap="round"/>
     ${dot(26,28,2,.7)} ${core}`,

    // 37: Social Intelligence — two overlapping circles (Venn diagram) with star
    `${circ(20,26,10,.4,1.1)} ${circ(32,26,10,.4,1.1)}
     <path d="M26 17C29 20 29 32 26 35C23 32 23 20 26 17Z" stroke="${g(.3)}" stroke-width=".8" fill="${g(.08)}"/>
     ${dot(20,26,2,.6)} ${dot(32,26,2,.6)} ${dot(26,26,2,.8)}
     ${ln(14,40,20,40,.3,.8)} ${ln(32,40,38,40,.3,.8)} ${core}`,

    // 38: Communication — speech bubbles
    `<path d="M10 20Q10 12 18 12L32 12Q40 12 40 20L40 28Q40 36 32 36L26 36L20 42L20 36L18 36Q10 36 10 28Z" stroke="${g(.5)}" stroke-width="1.1" fill="${g(.05)}"/>
     <path d="M16 30Q12 30 12 36L12 40Q12 44 16 44L28 44L32 48L32 44L34 44Q38 44 38 40L38 36Q38 32 34 32L22 32" stroke="${g(.4)}" stroke-width=".9" fill="${g(.04)}"/>
     ${ln(16,20,34,20,.4,.9)} ${ln(16,24,28,24,.35,.9)} ${ln(16,28,24,28,.3,.9)} ${core}`,

    // 39: Relationship Dynamics — infinity loop / bond
    `<path d="M18 26C18 20 22 16 26 16C30 16 34 20 34 26C34 20 38 16 42 16C38 16 34 20 34 26C34 32 30 36 26 36C22 36 18 32 18 26C18 20 14 16 10 16C14 16 18 20 18 26Z" stroke="${g(.5)}" stroke-width="1.1" fill="none"/>
     ${dot(26,26,2.5,.7)} ${dot(18,26,2,.5)} ${dot(34,26,2,.5)}
     ${core}`,

    // 40: Charisma — star radiating light
    `<path d="M26 10L28.5 18.5L36 14L31 21.5L40 22L32.5 27L36 35L26 30.5L16 35L19.5 27L12 22L21 21.5L16 14L23.5 18.5Z" stroke="${g(.55)}" stroke-width="1" fill="${g(.07)}"/>
     ${dot(26,26,2,.8)}
     <path d="M26 6L26 9" stroke="${g(.5)}" stroke-width="1" stroke-linecap="round"/>
     <path d="M40 12L38 14" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <path d="M44 26L41 26" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/> ${core}`,

    // 41: People Influence — magnet
    `<path d="M16 16L16 30C16 37 20 42 26 42C32 42 36 37 36 30L36 16" stroke="${g(.5)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
     <path d="M12 16L20 16" stroke="${g(.6)}" stroke-width="1.5" stroke-linecap="round"/>
     <path d="M32 16L40 16" stroke="${g(.35)}" stroke-width="1.5" stroke-linecap="round"/>
     <path d="M12 12L20 12" stroke="${g(.3)}" stroke-width=".9" stroke-linecap="round"/>
     <path d="M32 12L40 12" stroke="${g(.2)}" stroke-width=".9" stroke-linecap="round"/>
     ${dot(26,30,2,.6)} ${circ(26,30,5,.3,.8)} ${core}`,

    // 42: Power Laws — crown
    `<path d="M12 36L12 20L18 28L26 14L34 28L40 20L40 36Z" stroke="${g(.55)}" stroke-width="1.1" fill="${g(.06)}" stroke-linejoin="round"/>
     <path d="M10 36L42 36" stroke="${g(.4)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M10 40L42 40" stroke="${g(.3)}" stroke-width=".9" stroke-linecap="round"/>
     ${dot(26,14,3,.8)} ${dot(12,20,2,.6)} ${dot(40,20,2,.6)}
     <circle cx="26" cy="14" r="1.5" fill="#f5d878"/> ${core}`,

    // 43: Authority Building — pillar/column with crown
    `<rect x="20" y="20" width="12" height="24" stroke="${g(.45)}" stroke-width="1" fill="${g(.05)}"/>
     <rect x="16" y="16" width="20" height="4" rx="1" stroke="${g(.5)}" stroke-width="1" fill="${g(.07)}"/>
     <rect x="14" y="44" width="24" height="3" rx="1" stroke="${g(.45)}" stroke-width="1" fill="${g(.06)}"/>
     <path d="M20 10L20 16M26 8L26 16M32 10L32 16" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <path d="M18 8L34 8" stroke="${g(.35)}" stroke-width=".8" stroke-linecap="round"/>
     ${dot(26,8,2,.6)} ${ln(22,24,30,24,.3,.8)} ${ln(22,28,30,28,.3,.8)} ${ln(22,32,30,32,.3,.8)} ${core}`,

    // 44: Persuasion — hook with light
    `<path d="M26 10L26 28C26 33 30 36 34 34" stroke="${g(.5)}" stroke-width="1.2" fill="none" stroke-linecap="round"/>
     <path d="M34 34C37 32 38 28 36 25C34 22 30 22 28 25" stroke="${g(.45)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
     ${dot(26,10,3,.6)} <circle cx="26" cy="10" r="1.5" fill="#f5d878"/>
     <path d="M22 6L26 3L30 6" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     ${circ(32,28,4,.35,.9)} ${dot(32,28,1.8,.6)} ${core}`,

    // 45: Strategic Influence — chessboard with king
    `<rect x="10" y="10" width="32" height="32" stroke="${g(.3)}" stroke-width=".8" fill="none"/>
     ${ln(10,18,42,18,.2,.7)} ${ln(10,26,42,26,.2,.7)} ${ln(10,34,42,34,.2,.7)}
     ${ln(18,10,18,42,.2,.7)} ${ln(26,10,26,42,.2,.7)} ${ln(34,10,34,42,.2,.7)}
     <path d="M23 26L23 20L24 18L26 16L28 18L29 20L29 26Z" stroke="${g(.55)}" stroke-width="1" fill="${g(.08)}"/>
     <path d="M24 16L28 16" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <rect x="21" y="26" width="10" height="3" stroke="${g(.45)}" stroke-width=".9" fill="${g(.06)}"/>
     ${dot(26,12,2,.6)} ${core}`,

    // 46: Psychological Stability — scales of balance
    `<path d="M26 12L26 40" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <path d="M14 20L38 20" stroke="${g(.45)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M14 20L14 28C14 32 17 34 20 34C23 34 26 32 26 28L26 20" stroke="${g(.5)}" stroke-width="1" fill="none"/>
     <path d="M38 20L38 28C38 32 35 34 32 34C29 34 26 32 26 28L26 20" stroke="${g(.5)}" stroke-width="1" fill="none"/>
     ${dot(14,34,2,.5)} ${dot(38,34,2,.5)} ${dot(26,12,2,.7)}
     ${ln(20,40,32,40,.35,1)} ${core}`,

    // 47: Inner Peace — lotus flower
    `<path d="M26 36C26 36 18 30 16 24C14 18 18 14 22 16C24 17 26 20 26 20" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 36C26 36 34 30 36 24C38 18 34 14 30 16C28 17 26 20 26 20" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M26 20C26 20 22 14 22 10C24 8 28 8 30 10C30 14 26 20 26 20Z" stroke="${g(.5)}" stroke-width="1" fill="${g(.08)}"/>
     <path d="M26 36C24 38 22 40 20 40C18 40 18 38 20 36" stroke="${g(.35)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     <path d="M26 36C28 38 30 40 32 40C34 40 34 38 32 36" stroke="${g(.35)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${dot(26,20,2,.7)} ${dot(26,30,1.5,.5)} ${core}`,

    // 48: Emotional Balance — yin-yang
    `${circ(26,26,14,.4,1.2)}
     <path d="M26 12C26 12 33 12 33 19C33 26 26 26 26 26C26 26 19 26 19 33C19 40 26 40 26 40" stroke="${g(.55)}" stroke-width="1.1" fill="none"/>
     ${circ(26,19,4,.3,.8)} ${circ(26,33,4,.5,.8)}
     ${dot(26,19,1.5,.5)} ${dot(26,33,1.5,.75)} ${core}`,

    // 49: Mind Reset — power button / restart
    `${circ(26,28,12,.4,1.2)}
     <path d="M20 18C16 20 14 24 14 28C14 36 19 40 26 40C33 40 38 36 38 28C38 24 36 20 32 18" stroke="${g(.55)}" stroke-width="1.3" fill="none" stroke-linecap="round"/>
     <line x1="26" y1="12" x2="26" y2="28" stroke="${g(.65)}" stroke-width="1.5" stroke-linecap="round"/>
     ${dot(26,12,2.5,.8)} <circle cx="26" cy="12" r="1.2" fill="#f5d878"/>
     ${dot(26,28,2,.6)} ${core}`,

    // 50: Rapid Learning — open book with light rays
    `<path d="M14 36L14 18C14 16 16 15 18 16L26 20L26 38C24 37 20 36 18 36L14 36Z" stroke="${g(.5)}" stroke-width="1" fill="${g(.06)}"/>
     <path d="M38 36L38 18C38 16 36 15 34 16L26 20L26 38C28 37 32 36 34 36L38 36Z" stroke="${g(.5)}" stroke-width="1" fill="${g(.06)}"/>
     <path d="M14 36L38 36" stroke="${g(.4)}" stroke-width="1" stroke-linecap="round"/>
     <path d="M26 12L26 18" stroke="${g(.5)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M20 10L22 13" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <path d="M32 10L30 13" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <path d="M16 8L18 12" stroke="${g(.3)}" stroke-width=".8" stroke-linecap="round"/>
     ${dot(26,12,2,.6)} ${core}`,

    // 51: Skill Acquisition — hand holding tool/pen
    `<path d="M28 14L34 8L38 12L32 18L28 14Z" stroke="${g(.5)}" stroke-width="1" fill="${g(.08)}"/>
     <path d="M28 14L16 26L14 34L22 32L34 20L28 14Z" stroke="${g(.45)}" stroke-width="1" fill="${g(.06)}"/>
     <line x1="14" y1="34" x2="18" y2="30" stroke="${g(.35)}" stroke-width=".9"/>
     <line x1="22" y1="32" x2="20" y2="36" stroke="${g(.3)}" stroke-width=".8"/>
     <path d="M12 38L14 36L18 40L16 42Z" stroke="${g(.4)}" stroke-width=".9" fill="${g(.1)}"/>
     ${dot(34,8,2,.6)} ${core}`,

    // 52: Knowledge Organization — organized bookshelf
    `<rect x="12" y="12" width="5" height="28" rx="1" stroke="${g(.45)}" stroke-width=".9" fill="${g(.07)}"/>
     <rect x="19" y="16" width="5" height="24" rx="1" stroke="${g(.4)}" stroke-width=".9" fill="${g(.06)}"/>
     <rect x="26" y="10" width="5" height="30" rx="1" stroke="${g(.5)}" stroke-width=".9" fill="${g(.08)}"/>
     <rect x="33" y="14" width="5" height="26" rx="1" stroke="${g(.45)}" stroke-width=".9" fill="${g(.07)}"/>
     <path d="M10" y1="40" x2="40" y2="40" stroke="${g(.35)}" stroke-width="1" stroke-linecap="round"/>
     ${ln(10,40,42,40,.35,1)}
     ${dot(14,14,1.5,.5)} ${dot(21,18,1.5,.45)} ${dot(28,12,1.5,.55)} ${dot(35,16,1.5,.5)} ${core}`,

    // 53: Learning Efficiency — lightning bolt through book
    `<path d="M14 36L14 18Q14 12 20 12L32 12Q38 12 38 18L38 36Q38 42 32 42L20 42Q14 42 14 36Z" stroke="${g(.4)}" stroke-width=".9" fill="${g(.04)}"/>
     <path d="M28 14L22 26L27 26L22 38L32 22L27 22Z" stroke="${g(.65)}" stroke-width="1" fill="${g(.12)}"/>
     ${ln(18,20,21,20,.3,.8)} ${ln(18,24,21,24,.28,.7)} ${ln(29,32,36,32,.3,.8)} ${ln(29,36,36,36,.28,.7)} ${core}`,

    // 54: Peak Energy — lightning bolt / energy surge
    `<path d="M32 8L20 28L28 28L18 48L38 22L30 22Z" stroke="${g(.6)}" stroke-width="1.2" fill="${g(.1)}" stroke-linejoin="round"/>
     <line x1="32" y1="8" x2="38" y2="8" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <line x1="34" y1="4" x2="32" y2="8" stroke="${g(.45)}" stroke-width="1" stroke-linecap="round"/>
     <line x1="38" y1="4" x2="38" y2="8" stroke="${g(.35)}" stroke-width=".9" stroke-linecap="round"/>
     ${dot(32,8,2,.7)} <circle cx="32" cy="8" r="1" fill="#f5d878"/> ${core}`,

    // 55: Focus Energy — prism splitting light
    `<path d="M26 10L40 38L12 38Z" stroke="${g(.5)}" stroke-width="1.1" fill="${g(.06)}"/>
     <line x1="8" y1="24" x2="20" y2="24" stroke="${g(.5)}" stroke-width="1.1" stroke-linecap="round"/>
     <line x1="40" y1="30" x2="46" y2="26" stroke="${g(.55)}" stroke-width="1" stroke-linecap="round"/>
     <line x1="40" y1="34" x2="46" y2="34" stroke="${g(.4)}" stroke-width=".9" stroke-linecap="round"/>
     <line x1="40" y1="38" x2="46" y2="42" stroke="${g(.35)}" stroke-width=".9" stroke-linecap="round"/>
     ${dot(26,10,2,.7)} ${core}`,

    // 56: Performance Energy — runner / figure in motion
    `${circ(30,12,5,.45,1)}
     <path d="M30 17L28 24L22 28L18 36" stroke="${g(.5)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
     <path d="M28 24L34 28L38 24" stroke="${g(.45)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M18 36L14 42" stroke="${g(.4)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     <path d="M22 36L26 42" stroke="${g(.35)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${dot(30,12,2.5,.7)} ${ln(10,44,42,44,.25,.8)} ${core}`,

    // 57: Life Philosophy — ancient hourglass/time
    `<path d="M14 10L38 10L32 26L38 42L14 42L20 26Z" stroke="${g(.5)}" stroke-width="1.1" fill="none" stroke-linejoin="round"/>
     <path d="M16 12L36 12L30 26L36 40L16 40L22 26Z" stroke="${g(.3)}" stroke-width=".8" fill="${g(.05)}"/>
     <path d="M24 22Q26 24 28 22" stroke="${g(.4)}" stroke-width=".9" fill="none"/>
     <path d="M22 30Q26 28 30 30" stroke="${g(.45)}" stroke-width=".9" fill="none" stroke-linecap="round"/>
     ${dot(26,26,2.5,.7)}
     <path d="M12 10L14 10M38 10L40 10M12 42L14 42M38 42L40 42" stroke="${g(.4)}" stroke-width="1.1" stroke-linecap="round"/>
     ${core}`,

    // 58: Wisdom Architecture — ancient temple/columns
    `<path d="M14 18L14 38" stroke="${g(.4)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M20 18L20 38" stroke="${g(.45)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M26 18L26 38" stroke="${g(.5)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M32 18L32 38" stroke="${g(.45)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M38 18L38 38" stroke="${g(.4)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M10 18L42 18" stroke="${g(.5)}" stroke-width="1.3" stroke-linecap="round"/>
     <path d="M10 38L42 38" stroke="${g(.45)}" stroke-width="1.2" stroke-linecap="round"/>
     <path d="M10 42L42 42" stroke="${g(.4)}" stroke-width="1.1" stroke-linecap="round"/>
     <path d="M12 14L26 8L40 14" stroke="${g(.55)}" stroke-width="1.1" fill="none" stroke-linecap="round"/>
     ${dot(26,8,2.5,.7)} ${core}`,

    // 59: Meaning of Life — infinite cosmos / spiral galaxy
    `${circ(26,26,16,.15,1)}
     <path d="M26 26C26 26 30 22 34 24C38 26 38 32 34 34C30 36 24 34 22 30C20 26 22 20 26 18C30 16 36 18 38 22" stroke="${g(.5)}" stroke-width="1" fill="none" stroke-linecap="round"/>
     ${dot(26,26,3,.25)} ${dot(26,26,1.5,.6)} <circle cx="26" cy="26" r=".7" fill="#f5d878"/>
     ${dot(34,24,1,.5)} ${dot(38,22,1.5,.6)} ${dot(22,30,1,.45)}
     <path d="M10 26L12 26M40 26L42 26M26 10L26 12M26 40L26 42" stroke="${g(.2)}" stroke-width=".7" stroke-linecap="round"/> ${core}`,
  ];

  let flatIdx = 0;
  for(let d=0;d<di;d++) flatIdx += PRODUCTS[d].length;
  flatIdx += pi;
  const svg = svgs[Math.min(flatIdx, svgs.length-1)];
  const num = String(flatIdx+1).padStart(2,'0');
  const productLabel = isAR ? (PRODUCTS[di]?.[pi]?.ar || name) : name;
  const words = productLabel.split(' ');
  const line1 = words.slice(0,3).join(' ');
  const line2 = words.slice(3).join(' ');

  return `<svg width="100%" height="100%" viewBox="0 0 200 356" xmlns="http://www.w3.org/2000/svg" style="display:block;">
    <defs>
      <radialGradient id="cvg${flatIdx}" cx="50%" cy="35%" r="70%">
        <stop offset="0%" stop-color="${gl}"/>
        <stop offset="100%" stop-color="transparent"/>
      </radialGradient>
      <pattern id="cvgr${flatIdx}" width="9" height="9" patternUnits="userSpaceOnUse">
        <path d="M 9 0 L 0 0 0 9" fill="none" stroke="rgba(196,154,60,.016)" stroke-width=".7"/>
      </pattern>
    </defs>
    <rect width="200" height="356" style="fill:${bg}"/>
    <rect width="200" height="356" fill="url(#cvg${flatIdx})"/>
    <rect width="200" height="356" fill="url(#cvgr${flatIdx})"/>
    <rect x="5" y="5" width="190" height="346" fill="none" stroke="rgba(196,154,60,.2)" stroke-width="1"/>
    <rect x="8" y="8" width="184" height="340" fill="none" stroke="rgba(196,154,60,.07)" stroke-width=".7"/>
    <path d="M5 28L5 5L28 5" stroke="rgba(196,154,60,.5)" stroke-width="1.5" fill="none"/>
    <circle cx="5" cy="5" r="2.5" fill="rgba(196,154,60,.42)"/>
    <path d="M195 28L195 5L172 5" stroke="rgba(196,154,60,.5)" stroke-width="1.5" fill="none"/>
    <circle cx="195" cy="5" r="2.5" fill="rgba(196,154,60,.42)"/>
    <path d="M5 328L5 351L28 351" stroke="rgba(196,154,60,.5)" stroke-width="1.5" fill="none"/>
    <circle cx="5" cy="351" r="2.5" fill="rgba(196,154,60,.42)"/>
    <path d="M195 328L195 351L172 351" stroke="rgba(196,154,60,.5)" stroke-width="1.5" fill="none"/>
    <circle cx="195" cy="351" r="2.5" fill="rgba(196,154,60,.42)"/>
    <text x="100" y="26" font-family="'Cormorant Garamond',serif" font-size="10" fill="rgba(196,154,60,.55)" text-anchor="middle" letter-spacing="6">VEXORIA</text>
    <line x1="30" y1="33" x2="170" y2="33" stroke="rgba(196,154,60,.18)" stroke-width=".8"/>
    <circle cx="100" cy="145" r="72" fill="none" stroke="rgba(196,154,60,.09)" stroke-width="1" style="transform-origin:100px 145px;animation:rcw 30s linear infinite;"/>
    <circle cx="100" cy="145" r="54" fill="none" stroke="rgba(196,154,60,.06)" stroke-width=".8" style="transform-origin:100px 145px;animation:rccw 22s linear infinite;"/>
    <circle cx="28" cy="145" r="2.5" fill="rgba(196,154,60,.55)"/>
    <g transform="translate(48,93) scale(2)">
      <svg viewBox="10 10 32 32" width="52" height="52" overflow="visible">${svg}</svg>
    </g>
    <line x1="30" y1="255" x2="170" y2="255" stroke="rgba(196,154,60,.15)" stroke-width=".8"/>
    <circle cx="100" cy="255" r="2" fill="rgba(196,154,60,.3)"/>
    <text x="100" y="272" font-family="'EB Garamond',serif" font-size="8" fill="rgba(196,154,60,.38)" text-anchor="middle" letter-spacing="4">${domainEn.toUpperCase().substring(0,22)}</text>
    <line x1="70" y1="280" x2="130" y2="280" stroke="rgba(196,154,60,.2)" stroke-width=".7"/>
    <circle cx="100" cy="280" r="2" fill="rgba(196,154,60,.32)"/>
    <circle cx="88" cy="280" r="1" fill="rgba(196,154,60,.18)"/>
    <circle cx="112" cy="280" r="1" fill="rgba(196,154,60,.18)"/>
    <text x="100" y="300" font-family="'Cormorant Garamond',serif" font-size="14" fill="rgba(232,192,96,.92)" text-anchor="middle" font-weight="400">${line1}</text>
    ${line2 ? `<text x="100" y="317" font-family="'Cormorant Garamond',serif" font-size="14" fill="rgba(232,192,96,.92)" text-anchor="middle" font-weight="400">${line2}</text>` : ''}
    <text x="100" y="337" font-family="'EB Garamond',serif" font-size="7.5" fill="rgba(196,154,60,.22)" text-anchor="middle" letter-spacing="4">VEXORIA · SYSTEM ${num}</text>
    <line x1="75" y1="344" x2="125" y2="344" stroke="rgba(196,154,60,.14)" stroke-width=".7"/>
    <circle cx="100" cy="344" r="1.8" fill="rgba(196,154,60,.2)"/>
  </svg>`;
}






// ── PRICES ──
const BASIC_P = [
  [22,27,20,25,23,28],[24,20,27,22,26],[20,25,23,27,21],
  [26,22,20,24,27],[21,23,28,20,25],[24,27,21,26,22],
  [28,20,25,23,27,21],[22,26,20,24,27],[27,21,25,23],
  [20,24,22,26],[23,20,27,21],[25,22,20,28,24,23]
];
const PREM_P = [
  [54,67,51,63,58,69],[61,52,66,55,64],[53,62,59,68,55],
  [65,57,52,61,67],[54,59,70,53,62],[61,67,55,63,57],
  [69,52,62,59,67,54],[57,64,52,61,68],[66,54,62,59],
  [52,61,57,63],[59,53,67,55],[63,57,52,69,61,58]
];
const SALES = [
  [52,67,48,71,43,58],[63,47,72,55,61],[49,68,57,74,46],
  [61,53,70,48,59],[73,46,62,51,67],[58,71,44,63,50],
  [47,65,72,53,61,49],[68,55,46,74,63],[51,70,58,47],
  [63,48,72,55],[47,61,53,68],[56,43,71,59,64,47]
];
const URGENCY_DAYS = [
  [14,7,21,10,18,7],[12,9,21,14,7],[18,7,14,21,10],
  [7,16,12,9,21],[14,21,7,18,12],[9,7,21,14,16],
  [21,12,7,16,9,14],[7,18,21,12,9],[16,7,14,21],
  [12,21,9,7],[18,14,7,21],[9,7,21,14,12,18]
];
const HOT = SALES.map(domSales => {
  if(!domSales || domSales.length===0) return 0;
  let maxIdx=0;
  domSales.forEach((v,i)=>{if(v>domSales[maxIdx])maxIdx=i;});
  return maxIdx;
});
const ART_VIEWS = [1847,2103,1562,983,1274,761,1432,895,2041,1187,673,1356,445,1823,712,1094,1567,389];

const ARTICLE_CONTENT = {
  0: {
    en:`<p>Every mind operates through an invisible filter — a cognitive mechanism so seamlessly integrated into your thinking that you rarely notice it exists. Psychologists call this <em>confirmation bias</em>, but the term barely scratches the surface of how deeply it shapes your experience of reality.</p>
<blockquote>"The mind does not perceive reality. It perceives what it expects to find."</blockquote>
<p>Consider what happens when you form a belief about someone. From that moment forward, your mind begins curating evidence. It amplifies information that confirms what you already think. It quietly discards data that contradicts it. Not through deliberate dishonesty — but through the architecture of how attention works.</p>
<div class="article-inner-divider"></div>
<p>The filter operates across every domain of life. In relationships, it explains why first impressions are so difficult to reverse. In business, it explains why intelligent people hold onto failing strategies. The path forward is not to eliminate the filter — that is neurologically impossible. The path is to become aware of its operation. To develop the habit of actively seeking disconfirming evidence. To build a mind that asks: <em>what am I not seeing?</em></p>`,
    ar:`<p>كلُّ عقلٍ يعملُ من خلالِ مرشَّحٍ خفيٍّ — آليَّةٌ معرفيَّةٌ متكاملةٌ مع طريقةِ تفكيرِكَ بسلاسةٍ تامَّة. يسمِّيها علماءُ النفسِ <em>تحيُّزَ التأكيد</em>، لكنَّ المصطلحَ بالكادِ يلمسُ السطحَ فيما يخصُّ عمقَ تأثيرِها.</p>
<blockquote>«العقلُ لا يُدرِكُ الواقعَ. يُدرِكُ ما يتوقَّعُ أن يجِدَه.»</blockquote>
<p>تأمَّلْ ما يحدثُ حينَ تكوِّنُ رأياً عن شخصٍ ما. من تلكَ اللحظةِ فصاعداً، يبدأُ عقلُكَ في انتقاءِ الأدلَّة. يُضخِّمُ المعلوماتِ التي تؤكِّدُ ما تظنُّه بالفعل. ويتجاهلُ بهدوءٍ البياناتِ التي تتعارضُ معه.</p>
<div class="article-inner-divider"></div>
<p>المرشَّحُ يعملُ في كلِّ مجالاتِ الحياة. في العلاقات، في الأعمال، في تصوُّرِ الذات. الطريقُ إلى الأمامِ ليسَ محوَ المرشَّح — بل الوعيَ بعملِه، والبحثَ النشِطَ عن الأدلَّةِ المعاكسة. العقلُ الذي يسألُ: <em>ماذا لا أرى؟</em> هوَ العقلُ النادر.</p>`
  },
  1: {
    en:`<p>There is a peculiar phenomenon that most achievement frameworks ignore: a significant portion of people sabotage themselves precisely when they are closest to success. Not from laziness — but from something far more psychologically sophisticated.</p>
<blockquote>"Failure is familiar. Success is foreign — and the unconscious mind treats foreignness as danger."</blockquote>
<p>The self-concept functions as a thermostat. When your external reality diverges too dramatically from your internal identity, the unconscious mind intervenes to correct the deviation. Success, when it requires becoming a genuinely different version of yourself, triggers the same threat-response as danger.</p>
<div class="article-inner-divider"></div>
<p>This is why lottery winners return to their previous income levels within years. Why people in new relationships unconsciously recreate the dysfunction of old ones. The solution is <em>identity reconstruction</em> — deliberately building a self-concept that is compatible with the success you are pursuing before you arrive there. The external change follows the internal one, never the reverse.</p>`,
    ar:`<p>هناكَ ظاهرةٌ غريبةٌ يتجاهلُها معظمُ من يتحدَّثونَ عن الإنجاز: شريحةٌ كبيرةٌ من الناسِ يُخرِّبونَ أنفسَهم تحديداً حينَ يكونونَ أقربَ ما يكونونَ إلى النجاح.</p>
<blockquote>«الفشلُ مألوف. النجاحُ غريب — والعقلُ اللاواعي يتعاملُ مع الغرابةِ كخطر.»</blockquote>
<p>مفهومُ الذات يعملُ كمنظِّمِ حرارة. حينَ تنحرفُ واقعتُكَ الخارجيَّةُ انحرافاً كبيراً عن هويَّتِكَ الداخليَّة، يتدخَّلُ العقلُ اللاواعي لتصحيحِ الانحراف.</p>
<div class="article-inner-divider"></div>
<p>الحلُّ ليسَ الدافعيَّةَ أو الانضباطَ وحدَهما. إنَّه <em>إعادةُ بناءِ الهويَّة</em> — بناءُ مفهومِ الذاتِ المتوافقِ مع النجاحِ الذي تسعى إليه قبلَ أن تصلَ إليه. التغييرُ الخارجيُّ يتبعُ الداخليَّ دائماً، وليسَ العكس.</p>`
  }
};


// ════ ARTICLES (18 total) ════
const ARTICLES = [
  {cat_en:"THINKING ERRORS",cat_ar:"أخطاءُ التفكير",en:"The Invisible Filter: How Your Mind Decides What Is Real",ar:"المرشَّحُ الخفيّ: كيفَ يقرِّرُ عقلُكَ ما هو حقيقيّ",exc_en:"Every mind runs a filter that lets in evidence confirming what it already believes — and quietly discards everything else.",exc_ar:"كلُّ عقلٍ يشغِّلُ مرشَّحاً يسمحُ بدخولِ الأدلَّةِ التي تؤكِّدُ ما يؤمنُ به — ويتجاهلُ بهدوءٍ كلَّ شيءٍ آخر.",date:"MAR 2026",read:"6 MIN",content:0},
  {cat_en:"HUMAN BEHAVIOR",cat_ar:"السلوكُ البشريّ",en:"Why People Resist Success More Than Failure",ar:"لماذا يقاومُ الناسُ النجاحَ أكثرَ من الفشل",exc_en:"Failure is familiar. Success means becoming someone new — and the unconscious mind treats that as a threat.",exc_ar:"الفشلُ مألوف. النجاحُ يعني أن تصبحَ شخصاً جديداً — والعقلُ اللاواعي يعاملُ ذلكَ كتهديد.",date:"MAR 2026",read:"7 MIN",content:1},
  {cat_en:"INFLUENCE",cat_ar:"التأثير",en:"The Architecture of Persuasion: Six Patterns You Face Daily",ar:"هندسةُ الإقناع: ستَّةُ أنماطٍ تواجهُها يوميّاً",exc_en:"Influence is not manipulation when you understand its mechanics. The danger is being moved without knowing it.",exc_ar:"التأثيرُ ليسَ تلاعُباً حينَ تفهمُ آليَّاته. الخطرُ يكمنُ في أن تتحرَّكَ دونَ أن تعرفَ ذلك.",date:"FEB 2026",read:"9 MIN",content:0},
  {cat_en:"PSYCHOLOGY",cat_ar:"علمُ النفس",en:"Emotional Debt: The Feelings You Owe Yourself",ar:"الدَّينُ العاطفيّ: المشاعرُ التي تَدينُ بها لنفسِك",exc_en:"Suppressed emotions do not disappear. They accumulate — surfacing as patterns of behavior that confuse even their owner.",exc_ar:"المشاعرُ المكبوتةُ لا تختفي. تتراكمُ — وتظهرُ كأنماطِ سلوكٍ تربِكُ حتَّى صاحبَها.",date:"FEB 2026",read:"8 MIN",content:1},
  {cat_en:"SOCIETY",cat_ar:"المجتمع",en:"The Comfort Trap: Why Ordinary Feels Like Safety",ar:"فخُّ الراحة: لماذا يبدو العاديُّ كالأمان",exc_en:"Society programs people to mistake familiarity for safety, and novelty for danger.",exc_ar:"يُبرمِجُ المجتمعُ الناسَ على الخلطِ بينَ الألفةِ والأمان. العقلُ النادرُ يتعلَّمُ عكسَ ذلك.",date:"JAN 2026",read:"7 MIN",content:0},
  {cat_en:"MINDSET",cat_ar:"العقليَّة",en:"What Separates the 5% Who Think Differently",ar:"ما الذي يميِّزُ الـ 5% الذينَ يفكِّرونَ بشكلٍ مختلف",exc_en:"It is not intelligence. It is not talent. It is one habit — the willingness to examine every belief they hold.",exc_ar:"ليسَ الذكاء. ليسَ الموهبة. إنَّها عادةٌ واحدة — الاستعدادُ لفحصِ كلِّ معتقَدٍ يحملونه.",date:"JAN 2026",read:"10 MIN",content:1},
  {cat_en:"WEALTH",cat_ar:"الثروة",en:"The Money Script: Why Your Financial Behavior Was Written in Childhood",ar:"نصُّ المال: لماذا كُتِبَ سلوكُكَ الماليُّ في طفولتِك",exc_en:"Your relationship with money is not rational. It is a script — written before the age of 12, running silently in every financial decision.",exc_ar:"علاقتُكَ بالمالِ ليسَت منطقيَّة. إنَّها نصٌّ — كُتِبَ قبلَ سنِّ الثانيةَ عشرة، ويعملُ بصمتٍ في كلِّ قرارٍ ماليّ.",date:"MAR 2026",read:"9 MIN",content:0},
  {cat_en:"WEALTH MINDSET",cat_ar:"عقليَّةُ الثروة",en:"Scarcity vs Abundance: The Hidden Operating System of Your Finances",ar:"الشُّحُّ مقابلَ الوفرة: نظامُ التشغيلِ الخفيُّ لحياتِكَ الماليَّة",exc_en:"Two people with identical incomes can have completely opposite financial trajectories — the difference is not in what they earn, but in how they think.",exc_ar:"شخصانِ بدخلٍ متطابقٍ قد يكونُ لهما مساراتٌ ماليَّةٌ متضادَّةٌ تماماً — الفارقُ في طريقةِ التفكير.",date:"MAR 2026",read:"8 MIN",content:1},
  {cat_en:"FINANCIAL PSYCHOLOGY",cat_ar:"علمُ نفسِ المال",en:"Why Smart People Stay Broke: The Psychology of Financial Self-Sabotage",ar:"لماذا يبقى الأذكياءُ فقراء: سيكولوجيَّةُ التخريبِ الذاتيِّ الماليّ",exc_en:"What blocks most people is not lack of knowledge — it is unconscious loyalty to a financial identity that was never theirs to choose.",exc_ar:"ما يُعيقُ معظمَ الناسِ ليسَ نقصَ المعرفة — بل الولاءُ اللاواعيُّ لهويَّةٍ ماليَّةٍ لم يختاروها.",date:"FEB 2026",read:"11 MIN",content:0},
  {cat_en:"SELF-CONTROL",cat_ar:"التحكُّمُ في النفس",en:"The Discipline Myth: Why Willpower Always Fails Long-Term",ar:"أسطورةُ الانضباط: لماذا تفشلُ الإرادةُ دائماً على المدى البعيد",exc_en:"Every self-improvement system built on willpower eventually collapses — because willpower is the wrong tool for the job entirely.",exc_ar:"كلُّ نظامِ تطويرٍ ذاتيٍّ مبنيٍّ على الإرادةِ ينهارُ — لأنَّ الإرادةَ هيَ الأداةُ الخاطئةُ تماماً.",date:"FEB 2026",read:"8 MIN",content:1},
  {cat_en:"BEHAVIOR PATTERNS",cat_ar:"أنماطُ السلوك",en:"How to Change Someone's Habits Without Them Noticing",ar:"كيفَ تغيِّرُ عاداتِ شخصٍ ما دونَ أن يلاحظَ ذلك",exc_en:"Understanding the structure of habit formation in others gives you a rare and ethical power — designing environments where better behavior becomes natural.",exc_ar:"فهمُ بنيةِ تشكُّلِ العاداتِ لدى الآخرينَ يمنحُكَ قدرةً نادرةً وأخلاقيَّة.",date:"JAN 2026",read:"10 MIN",content:0},
  {cat_en:"RARE MIND",cat_ar:"العقلُ النادر",en:"On Solitude: The Productive Power of Being Alone With Your Thoughts",ar:"في الوحدة: القوَّةُ المنتِجةُ للكينونةِ مع أفكارِك",exc_en:"The most powerful minds protected time alone with their thoughts — not as isolation, but as the laboratory where clarity is manufactured.",exc_ar:"أقوى العقولِ كانت تحمي وقتاً منفرِدةً فيه مع أفكارِها — كمختبَرٍ تُصنَعُ فيه الوضوح.",date:"JAN 2026",read:"7 MIN",content:1},
  {cat_en:"IDENTITY",cat_ar:"الهويَّة",en:"The Self You Perform vs. The Self You Are",ar:"النفسُ التي تؤدِّيها مقابلَ النفسِ التي أنتَ عليها",exc_en:"Most people have built an identity for others to see. The rare work is building one for yourself to live.",exc_ar:"معظمُ الناسِ بنَوا هويَّةً ليراها الآخرون. العملُ النادرُ هوَ بناءُ هويَّةٍ لتعيشَها أنت.",date:"MAR 2026",read:"8 MIN",content:0},
  {cat_en:"DECISIONS",cat_ar:"القرارات",en:"Why Smart People Make Consistently Poor Choices",ar:"لماذا يتَّخذُ الأذكياءُ قراراتٍ سيِّئةً باستمرار",exc_en:"Intelligence does not protect against cognitive bias — smart people are simply better at rationalizing bad decisions.",exc_ar:"الذكاءُ لا يحمي من التحيُّزِ المعرفيّ — الأذكياءُ أمهرُ في تبريرِ القراراتِ السيِّئة.",date:"FEB 2026",read:"9 MIN",content:1},
  {cat_en:"DISCIPLINE",cat_ar:"الانضباط",en:"The Anatomy of a Habit That Actually Lasts",ar:"تشريحُ العادةِ التي تدومُ فعلاً",exc_en:"Willpower is the worst strategy for lasting change. Understanding the structure underneath the habit is what works.",exc_ar:"الإرادةُ هيَ أسوأُ استراتيجيَّةٍ للتغييرِ الدائم. فهمُ البنيةِ تحتَ العادةِ هوَ ما ينجح.",date:"FEB 2026",read:"7 MIN",content:0},
  {cat_en:"POWER",cat_ar:"النفوذ",en:"The Language of Authority: How Rare People Communicate",ar:"لغةُ السلطة: كيفَ يتواصلُ الناسُ النادرون",exc_en:"Authority is not volume or aggression. It is a specific combination of certainty, economy of words, and willingness to let silence work.",exc_ar:"السلطةُ ليسَت عُلُوَّ الصوتِ. إنَّها مزيجٌ من اليقينِ واقتصادِ الكلماتِ والسماحِ للصمتِ بالعمل.",date:"JAN 2026",read:"8 MIN",content:1},
  {cat_en:"PSYCHOLOGY",cat_ar:"علمُ النفس",en:"The Hidden Cost of People-Pleasing",ar:"التكلفةُ الخفيَّةُ لإرضاءِ الناس",exc_en:"People-pleasing feels like generosity — it is often fear wearing a polite mask, and its long-term cost is an identity that belongs to everyone except you.",exc_ar:"إرضاءُ الناسِ يبدو كرَماً. لكنَّه في الغالبِ خوفٌ يرتدي قناعاً مؤدَّباً.",date:"MAR 2026",read:"6 MIN",content:0},
  {cat_en:"RARE MIND",cat_ar:"العقلُ النادر",en:"What Reading Deeply Does to Your Brain That Nothing Else Can",ar:"ما تفعلُه القراءةُ العميقةُ بعقلِكَ ولا يستطيعُ شيءٌ آخرُ فعلَه",exc_en:"Shallow reading produces surface knowledge. Deep reading restructures how you think, not just what you know.",exc_ar:"القراءةُ السطحيَّةُ تُنتِجُ معرفةً سطحيَّة. القراءةُ العميقةُ تُعيدُ هيكلةَ طريقةِ تفكيرِك.",date:"FEB 2026",read:"9 MIN",content:1},
  {cat_en:"WEALTH",cat_ar:"الثروة",en:"The Wealth Gap Is a Thinking Gap",ar:"فجوةُ الثروةِ هيَ فجوةُ تفكير",exc_en:"The difference between the wealthy and the struggling is rarely effort. It is almost always the mental frameworks through which they see money.",exc_ar:"الفارقُ بينَ الثريِّ والمكافِحِ نادراً ما يكونُ في الجهد. إنَّه في الغالبِ في الأطرِ الذهنيَّةِ التي يرى من خلالِها كلٌّ منهما المال.",date:"MAR 2026",read:"8 MIN",content:0},
  {cat_en:"SELF-CONTROL",cat_ar:"التحكُّم في النفس",en:"The Neuroscience of Habit: Why You Cannot Simply Stop",ar:"علمُ أعصابِ العادة: لماذا لا تستطيعُ التوقُّفَ ببساطة",exc_en:"Habits are not stored in willpower. They are encoded in the basal ganglia — a region that operates below conscious control. This is why force never works.",exc_ar:"العاداتُ ليسَت مخزَّنةً في الإرادة. إنَّها مُشفَّرةٌ في العقدِ القاعديَّة — منطقةٌ تعملُ أسفلَ الوعيِ المتعمَّد. هذا هوَ سببُ فشلِ القوَّة دائماً.",date:"JAN 2026",read:"10 MIN",content:1},
  {cat_en:"POWER",cat_ar:"النفوذ",en:"Silence as a Power Tool: The Art of Saying Nothing",ar:"الصمتُ كأداةِ قوَّة: فنُّ عدمِ قولِ شيء",exc_en:"The most powerful communicators share one counter-intuitive trait: they speak less. Silence creates pressure, invites projection, and signals confidence that needs no validation.",exc_ar:"أقوى المتواصلينَ يشتركونَ في سمةٍ معاكسةٍ للحدس: يتكلَّمونَ أقل. الصمتُ يخلقُ ضغطاً، ويدعو إلى الإسقاط، ويشيرُ إلى ثقةٍ لا تحتاجُ تأكيداً.",date:"MAR 2026",read:"7 MIN",content:0},
];

// ════ ABOUT BLOCKS ════
const ABOUT_BLOCKS = [
  {label_en:"THE ORIGIN",label_ar:"البداية",en:"VEXORIA was built from one observation: most people are running the same mental patterns their entire lives — without ever questioning them. The failures, the stagnation, the repeated mistakes — all trace back to <em>inherited thinking patterns never examined.</em>",ar:"VEXORIA بُنِيَت من ملاحظةٍ واحدة: معظمُ الناسِ يشغِّلونَ نفسَ الأنماطِ الذهنيَّةِ طوالَ حياتِهم — دونَ أن يتساءَلوا عنها أبداً. الإخفاقات، الركود، الأخطاءُ المتكرِّرة — كلُّها تعودُ إلى <em>أنماطِ تفكيرٍ موروثةٍ لم تُفحَص.</em>"},
  {label_en:"THE MISSION",label_ar:"الرسالة",en:"To give people the cognitive tools to <em>see themselves clearly</em> — not through motivation, but through understanding. One decoded pattern at a time. Until the rare version of them becomes the default.",ar:"منحُ الناسِ الأدواتِ المعرفيَّةَ <em>لرؤيةِ أنفسِهم بوضوح</em> — ليسَ من خلالِ التحفيز، بل من خلالِ الفهم. نمطٌ مفكَّكٌ في كلِّ مرَّة. حتَّى تصبحَ نسختُهم النادرةُ هيَ الافتراضيَّة."},
  {label_en:"THE METHOD",label_ar:"الأسلوب",en:"Every VEXORIA system follows the same structure: <em>Reveal the hidden pattern → Explain the psychology → Give the tool to escape it.</em> No recycled advice. No empty motivation. Only depth.",ar:"كلُّ نظامٍ في VEXORIA يتَّبعُ نفسَ البنية: <em>كشفُ النمطِ الخفيّ → شرحُ علمِ النفس → إعطاءُ الأداةِ للتحرُّرِ منه.</em> لا نصائحَ معادَة. لا تحفيزٌ فارغ. عمقٌ فقط."},
  {label_en:"THE VISION",label_ar:"الرؤية",en:"A world where more people choose <em>depth over noise.</em> Where understanding yourself is not a luxury — it is a standard. Where the rare human is not the exception, but the result of <em>a deliberate, examined life.</em>",ar:"عالَمٌ يختارُ فيه المزيدُ من الناسِ <em>العمقَ على الضجيج.</em> حيثُ فهمُ نفسِكَ ليسَ رفاهيَّة — بل معيار. حيثُ الإنسانُ النادرُ ليسَ استثناءً، بل نتيجةَ <em>حياةٍ متأنِّيةٍ ومفحوصة.</em>"},
];

// ════ SOCIALS ════
const SOCIALS = [
  {name:"Instagram",handle:"@vexoria07",url:"https://www.instagram.com/vexoria07/",desc_en:"Daily insights and cognitive sparks for rare minds.",desc_ar:"رؤى يوميَّةٌ وشراراتٌ معرفيَّةٌ للعقولِ النادرة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="5" stroke="var(--gold)" stroke-width="1.5"/><circle cx="12" cy="12" r="5" stroke="var(--gold)" stroke-width="1.3"/><circle cx="17.5" cy="6.5" r="1.2" fill="var(--gold)"/></svg>`},
  {name:"Facebook",handle:"vexoria.07",url:"https://www.facebook.com/vexoria.07",desc_en:"Personal profile — thoughts and insights.",desc_ar:"البروفيل الشخصيّ — أفكارٌ ورؤى.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18 2H15C13.67 2 12.4 2.53 11.46 3.46C10.53 4.4 10 5.67 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73 14.11 6.48 14.29 6.29C14.48 6.11 14.73 6 15 6H18V2Z" stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
  {name:"Facebook Page",handle:"vexoria.027",url:"https://www.facebook.com/vexoria.027",desc_en:"Official page — long-form content and community.",desc_ar:"الصفحةُ الرسميَّة — محتوىً مطوَّلٌ ومجتمع.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18 2H15C13.67 2 12.4 2.53 11.46 3.46C10.53 4.4 10 5.67 10 7V10H7V14H10V22H14V14H17L18 10H14V7C14 6.73 14.11 6.48 14.29 6.29C14.48 6.11 14.73 6 15 6H18V2Z" stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="var(--gold)" opacity=".5"/></svg>`},
  {name:"TikTok",handle:"@vexoria_027",url:"https://www.tiktok.com/@vexoria_027",desc_en:"Short-form philosophy and psychological insights.",desc_ar:"فلسفةٌ مقتضَبةٌ ورؤىً نفسيَّة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M9 12C9 13.66 10.34 15 12 15S15 13.66 15 12V3H18C18.33 5 20 7 22 8V11C20.5 11 19 10.5 18 10V16C18 19.31 15.31 22 12 22S6 19.31 6 16C6 12.69 8.69 10 12 10" stroke="var(--gold)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`},
  {name:"YouTube",handle:"@VEXORIA07",url:"https://www.youtube.com/@VEXORIA07",desc_en:"Deep-dive sessions and system breakdowns.",desc_ar:"جلساتٌ عميقةٌ وشرحٌ مفصَّلٌ للأنظمة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="6" width="20" height="12" rx="3" stroke="var(--gold)" stroke-width="1.5"/><polygon points="10,9 10,15 16,12" fill="var(--gold)" opacity=".7"/></svg>`},
  {name:"Telegram",handle:"@vexoria_027",url:"https://t.me/vexoria_027",desc_en:"Exclusive content and direct access to systems.",desc_ar:"محتوىً حصريٌّ ووصولٌ مباشرٌ إلى الأنظمة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M21.9 4.5L18.5 19.8c-.2 1-.9 1.2-1.8.8l-5-3.7-2.4 2.3c-.3.3-.5.5-1 .5l.4-5.2 9.6-8.7c.4-.4-.1-.6-.7-.2L5.2 14.3.4 12.8c-1-.3-1-.9.2-1.4L20.5 3.2c.9-.3 1.6.2 1.4 1.3z" stroke="var(--gold)" stroke-width="1.4" fill="none"/></svg>`},
  {name:"X / Twitter",handle:"@VEXORIA_07",url:"https://x.com/VEXORIA_07",desc_en:"Sharp thoughts and one-line philosophies.",desc_ar:"أفكارٌ حادَّةٌ وفلسفاتٌ في سطرٍ واحد.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.259 5.631 5.905-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="var(--gold)"/></svg>`},
  {name:"Threads",handle:"@vexoria07",url:"https://www.threads.com/@vexoria07",desc_en:"Conversations and ideas in progress.",desc_ar:"محادثاتٌ وأفكارٌ في طورِ التشكُّل.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="var(--gold)" stroke-width="1.5" fill="none"/><path d="M16 10.5C16 10.5 14.5 8.5 12 8.5C9.5 8.5 8 10.5 8 12C8 13.5 9 15.5 12 15.5C14.5 15.5 16 14 16 12.5" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="12" cy="12" r="1.5" fill="var(--gold)"/></svg>`},
  {name:"Reddit",handle:"u/VEXORIA07",url:"https://www.reddit.com/user/VEXORIA07/",desc_en:"Deep discussions and community threads.",desc_ar:"نقاشاتٌ عميقةٌ وخيوطٌ مجتمعيَّة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="var(--gold)" stroke-width="1.5" fill="none"/><circle cx="8.5" cy="13" r="1.2" fill="var(--gold)"/><circle cx="15.5" cy="13" r="1.2" fill="var(--gold)"/><path d="M8.5 16C8.5 16 10 17.5 12 17.5C14 17.5 15.5 16 15.5 16" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linecap="round"/><circle cx="12" cy="7" r="2" stroke="var(--gold)" stroke-width="1.2" fill="none"/><line x1="14" y1="8.5" x2="15.5" y2="10" stroke="var(--gold)" stroke-width="1" stroke-linecap="round"/></svg>`},
  {name:"Pinterest",handle:"@vexoria_07",url:"https://www.pinterest.com/vexoria_07/",desc_en:"Visual inspiration and curated knowledge boards.",desc_ar:"إلهامٌ بصريٌّ ولوحاتٌ معرفيَّةٌ منتقاة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" stroke="var(--gold)" stroke-width="1.5" fill="none"/><path d="M12 7C9.8 7 8 8.8 8 11C8 12.8 9.1 14.3 10.6 14.8L10 17" stroke="var(--gold)" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M10.6 14.8C11.2 13.2 12 11 13 10C13.8 9.2 15 9 15.5 9.8C16 10.6 15.2 12 14 12.5" stroke="var(--gold)" stroke-width="1.1" fill="none" stroke-linecap="round"/></svg>`},
  {name:"Email",handle:"VEXORIA_07@hotmail.com",url:"mailto:VEXORIA_07@hotmail.com",desc_en:"For orders, questions, and collaborations.",desc_ar:"للطلباتِ والاستفساراتِ والتعاون.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><rect x="2" y="4" width="20" height="16" rx="2" stroke="var(--gold)" stroke-width="1.5" fill="none"/><path d="M2 8L12 14L22 8" stroke="var(--gold)" stroke-width="1.3" fill="none"/></svg>`},
  {name:"WhatsApp",handle:"VEXORIA Group",url:"https://chat.whatsapp.com/KfoHDNzJpOJBlVzcWltbYp",desc_en:"Join the private VEXORIA community group.",desc_ar:"انضمَّ إلى مجموعةِ VEXORIA الخاصَّة.",svg:`<svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 2C6.48 2 2 6.48 2 12C2 13.85 2.5 15.58 3.38 17.06L2.05 21.95L7.06 20.65C8.5 21.46 10.19 21.95 12 21.95C17.52 21.95 22 17.47 22 11.95C22 6.43 17.52 2 12 2ZM16.57 15.57C16.36 16.17 15.42 16.68 14.73 16.82C14.26 16.92 13.66 17 11.63 16.15C9.15 15.12 7.55 12.6 7.43 12.44C7.31 12.28 6.44 11.12 6.44 9.92C6.44 8.72 7.06 8.13 7.31 7.87C7.52 7.65 7.87 7.55 8.2 7.55C8.31 7.55 8.41 7.55 8.5 7.56C8.75 7.57 8.88 7.58 9.04 7.96C9.25 8.44 9.74 9.64 9.8 9.76C9.87 9.88 9.93 10.04 9.85 10.2C9.77 10.37 9.7 10.45 9.57 10.59C9.45 10.73 9.33 10.84 9.21 10.99C9.1 11.12 8.97 11.26 9.11 11.5C9.26 11.74 9.73 12.49 10.41 13.1C11.29 13.89 12.02 14.14 12.29 14.25C12.5 14.34 12.75 14.32 12.9 14.16C13.09 13.96 13.32 13.62 13.56 13.29C13.73 13.05 13.95 13.02 14.18 13.11C14.42 13.19 15.61 13.78 15.87 13.91C16.13 14.04 16.29 14.1 16.36 14.2C16.43 14.31 16.43 14.84 16.21 15.45L16.57 15.57Z" fill="none" stroke="var(--gold)" stroke-width="1" stroke-linecap="round"/><path d="M12 2C6.48 2 2 6.48 2 12C2 13.85 2.5 15.58 3.38 17.06L2.05 21.95L7.06 20.65C8.5 21.46 10.19 21.95 12 21.95C17.52 21.95 22 17.47 22 11.95C22 6.43 17.52 2 12 2Z" stroke="var(--gold)" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M9 10.5C9 10.5 9.5 9 10.5 9C11.5 9 12 9.5 12.5 10.5C13 11.5 13.5 12.5 13 13C12.5 13.5 12 14 12 14C12 14 13 15.5 15 16.5" stroke="var(--gold)" stroke-width="1" fill="none" stroke-linecap="round"/></svg>`},
];

// ════════════════════════════════════════
// BUILDERS
// ════════════════════════════════════════

function buildTicker(){
  const el = document.getElementById('tickerInner');
  const doubled = [...TICKER_ITEMS,...TICKER_ITEMS,...TICKER_ITEMS];
  el.innerHTML = doubled.map(t=>`<span class="tick-item">${isAR?t.ar:t.en}</span><span class="tick-item tick-dot" onclick="event.stopPropagation();showPage('products')">◆</span>`).join('');
}

function buildProblems(){
  document.getElementById('problemList').innerHTML = PROBLEMS.map((p,i)=>`
    <li class="prob-item reveal">
      <span class="prob-num">0${i+1}</span>
      <span class="prob-text${isAR?' ar':''}">${isAR?p.ar:p.en}</span>
    </li>`).join('');
  const pq = document.getElementById('painQuote');
  if(pq){pq.className=isAR?'pain-quote ar':'pain-quote';pq.textContent=isAR?'«لم يكن فيكَ خطأ — كانَ النظامُ هوَ المشكلة.»':'"Nothing was wrong with you — the system was."';}
  bindReveal();
}

function buildSysGrid(){
  document.getElementById('sysGrid').innerHTML = DOMAINS.map((d,i)=>`
    <div class="sys-card">
      <span class="sys-count">${d.count} ${isAR?'نظام':'SYSTEMS'}</span>
      <span class="sys-icon-svg">${DOMAIN_SVGS[d.svgIdx]}</span>
      <div class="sys-name${isAR?' ar':''}">${isAR?d.ar:d.en}</div>
      <div class="sys-desc${isAR?' ar':''}">${isAR?d.desc_ar:d.desc_en}</div>
    </div>`).join('');
}

function buildProducts(){
  document.getElementById('productsContainer').innerHTML = DOMAINS.map((d,di)=>{
    const prods = PRODUCTS[di];
    const cards = prods.map((p,pi)=>{
      const s = p.stars;
      const full = Math.floor(s);
      const bp = (BASIC_P[di]||[])[pi]||22;
      const pName = isAR?p.ar:p.en;
      const sold = (SALES[di]||[])[pi]||52;
      const days = (URGENCY_DAYS[di]||[])[pi]||14;
      const isHot = HOT[di]===pi;
      const soldTxt = isAR?`${sold} نسخةٌ بِيعَت`:`${sold} sold`;
      const urgTxt = isAR?`⏱ السعرُ ساري ${days} أيَّام فقط`:`⏱ Price valid ${days} days only`;
      return `<div class="prod-card" onclick="openProdInner(${di},${pi})">
        ${isHot?`<div class="hot-badge">${isAR?'الأكثرُ طلباً':'HOT THIS WEEK'}</div>`:''}
        <div class="prod-cover">${makeCoverSVG(di,pi,p.en,d.en)}</div>
        <div class="prod-body">
          <div class="prod-name${isAR?' ar':''}">${pName}</div>
          <div class="prod-goal${isAR?' ar':''}">${isAR?p.goal_ar:p.goal_en}</div>
          <div class="prod-meta">
            <div class="prod-stars"><span class="stars">${'★'.repeat(full)}${'☆'.repeat(5-full)}</span><span class="stars-num">${s}</span></div>
            <div class="prod-price">$${bp}</div>
          </div>
          <div class="sales-counter"><span>${soldTxt}</span><div class="sales-bar"><div class="sales-bar-fill" style="width:${Math.min(sold,100)}%"></div></div></div>
          <div class="urgency-tag">${urgTxt}</div>
          <div class="prod-actions">
            <button class="prod-btn primary" onclick="event.stopPropagation();openModal('${pName.replace(/'/g,"\\'")}','${bp}')">${isAR?'عربيّ':'Arabic'}</button>
            <button class="prod-btn" onclick="event.stopPropagation();openModal('${pName.replace(/'/g,"\\'")}','${bp}')">${isAR?'إنجليزيّ':'English'}</button>
            <button class="prod-btn" onclick="event.stopPropagation();openModal('${pName.replace(/'/g,"\\'")}','${bp}')">${isAR?'لغةٌ أخرى':'Other Lang'}</button>
          </div>
        </div>
      </div>`;
    }).join('');
    return `<div class="domain-sec">
      <div class="domain-header">
        <span class="domain-icon-svg">${DOMAIN_SVGS[d.svgIdx]}</span>
        <span class="domain-name${isAR?' ar':''}">${isAR?d.ar:d.en}</span>
        <span class="domain-count">${d.count} ${isAR?'نظام':'SYSTEMS'}</span>
      </div>
      <div class="products-grid">${cards}</div>
    </div>`;
  }).join('');
}

function openProdInner(di, pi){
  const d = DOMAINS[di];
  const p = PRODUCTS[di][pi];
  const bp = (BASIC_P[di]||[])[pi]||22;
  const pp = (PREM_P[di]||[])[pi]||57;
  const cp = Math.round(pp * 2.1);
  const pName = isAR ? p.ar : p.en;
  const pGoal = isAR ? p.goal_ar : p.goal_en;

  document.getElementById('piEyebrow').textContent = isAR ? 'نظامُ VEXORIA' : 'VEXORIA SYSTEM';
  document.getElementById('piTitle').textContent = pName;
  document.getElementById('piTitle').className = isAR ? 'prod-inner-title ar' : 'prod-inner-title';
  document.getElementById('piGoal').textContent = pGoal;
  document.getElementById('piGoal').className = isAR ? 'prod-inner-goal ar' : 'prod-inner-goal';

  const V = isAR ? [
    {name:'الأساسيَّة', badge:'', price:bp, featured:false, feats:[
      {t:'المحتوى الأساسيُّ كامل',on:true},{t:'8-10 خطواتٍ علميَّةٍ تفصيليَّة',on:true},
      {t:'12 دراسةَ حالة',on:true},{t:'امتحانٌ نظريّ',on:true},{t:'المراجعُ العلميَّة',on:true},
      {t:'تمارينُ تطبيقيَّة',on:false},{t:'جدولُ تتبُّعٍ 90 يوم',on:false},{t:'شهادةُ إتمام',on:false}
    ]},
    {name:'المتقدِّمة', badge:'الأكثرُ مبيعاً', price:pp, featured:true, feats:[
      {t:'كلُّ ما في الأساسيَّة',on:true},{t:'28 تمريناً عمليّاً',on:true},
      {t:'جدولُ تتبُّعٍ 90 يوم',on:true},{t:'اختبارُ تقييمٍ ذاتيّ',on:true},
      {t:'شهادةُ إتمامٍ فاخرة',on:true},{t:'ملخَّصٌ مرجعيٌّ سريع',on:true},
      {t:'وصولٌ لمجموعةٍ خاصَّة',on:false},{t:'تحديثاتٌ مدى الحياة',on:false}
    ]},
    {name:'الكامل', badge:'', price:cp, featured:false, feats:[
      {t:'كلُّ ما في المتقدِّمة',on:true},{t:'ورقاتُ عملٍ PDF',on:true},
      {t:'تحديثاتٌ مدى الحياة',on:true},{t:'دعمٌ عبرَ البريدِ 30 يوم',on:true},
      {t:'وصولٌ لمجموعةٍ خاصَّة',on:true},{t:'موادُّ Bonus إضافيَّة',on:true},
      {t:'خطَّةُ تنفيذٍ 30 يوماً',on:true},{t:'أولويَّةٌ في الردّ',on:true}
    ]}
  ] : [
    {name:'Basic', badge:'', price:bp, featured:false, feats:[
      {t:'Full core content',on:true},{t:'8-10 detailed scientific steps',on:true},
      {t:'12 case studies',on:true},{t:'Theory exam',on:true},{t:'Scientific references',on:true},
      {t:'Practical exercises',on:false},{t:'90-day tracking journal',on:false},{t:'Completion certificate',on:false}
    ]},
    {name:'Premium', badge:'MOST POPULAR', price:pp, featured:true, feats:[
      {t:'Everything in Basic',on:true},{t:'28 practical exercises',on:true},
      {t:'90-day tracking journal',on:true},{t:'Self-assessment quiz',on:true},
      {t:'Luxury completion certificate',on:true},{t:'Quick reference guide',on:true},
      {t:'Community access',on:false},{t:'Lifetime updates',on:false}
    ]},
    {name:'Complete', badge:'', price:cp, featured:false, feats:[
      {t:'Everything in Premium',on:true},{t:'PDF worksheets',on:true},
      {t:'Lifetime updates',on:true},{t:'30-day email support',on:true},
      {t:'Private community access',on:true},{t:'Bonus materials',on:true},
      {t:'30-day implementation plan',on:true},{t:'Priority response',on:true}
    ]}
  ];

  document.getElementById('piVersions').innerHTML = V.map(v=>`
    <div class="version-card${v.featured?' featured':''}">
      <div class="version-badge">${v.badge}</div>
      <div class="version-name">${v.name}</div>
      <div class="version-price">$${v.price}<span> USD</span></div>
      <ul class="version-features">
        ${v.feats.map(f=>`<li class="${f.on?'':'off'}"><span class="feat-dot${f.on?'':' off'}">${f.on?'◆':'◇'}</span>${f.t}</li>`).join('')}
      </ul>
      <button class="version-btn" onclick="openModal('${pName.replace(/'/g,"\\'")}','${v.price}')">${isAR?'احصلْ عليه الآن':'GET NOW'}</button>
    </div>`).join('');

  // Bundle section
  const domainName = isAR ? d.ar : d.en;
  const bundle3Price = Math.round(pp * 3 * 0.7);
  const customPrice = Math.round(pp * 3 * 0.9);
  document.getElementById('piBundles').innerHTML = `
    <div class="bundle-title">${isAR?'عروضُ الباقات':'Bundle Offers'}</div>
    <div class="bundle-sub">${isAR?'وفِّرْ أكثرَ حينَ تشتري معاً':'Save more when you buy together'}</div>
    <div class="bundle-options">
      <div class="bundle-opt" onclick="openModal('${domainName.replace(/'/g,"\\'")} Bundle (3 Systems)','${bundle3Price}')">
        <span class="bundle-opt-label">${isAR?`3 أنظمةٍ من ${d.en}`:`3 Systems — ${d.en}`}</span>
        <span class="bundle-opt-price">$${bundle3Price}</span>
        <span class="bundle-opt-save">${isAR?'خصمٌ 30% • لفترةٍ محدودة':'30% OFF • Limited Time'}</span>
      </div>
      <div class="bundle-opt" onclick="openModal('Custom 3-System Package','${customPrice}')">
        <span class="bundle-opt-label">${isAR?'أيُّ 3 أنظمةٍ من اختيارك':'Any 3 Systems of Your Choice'}</span>
        <span class="bundle-opt-price">$${customPrice}</span>
        <span class="bundle-opt-save">${isAR?'خصمٌ 10% • لفترةٍ محدودة':'10% OFF • Limited Time'}</span>
      </div>
    </div>`;

  document.getElementById('prodInnerOverlay').classList.add('open');
  document.getElementById('prodInnerOverlay').scrollTop = 0;
}

function closeProdInner(){
  document.getElementById('prodInnerOverlay').classList.remove('open');
}

function buildAbout(){
  document.getElementById('aboutRole').textContent = 'Founder · Mind Architect';
  document.getElementById('aboutRole').style.display = isAR ? 'none' : 'block';
  document.getElementById('aboutFounderAr').style.display = isAR ? 'block' : 'none';
  document.getElementById('manifestoQ').className = isAR ? 'manifesto-q ar' : 'manifesto-q';
  document.getElementById('manifestoQ').innerHTML = isAR
    ? '«معظمُ المحتوى يُعلِّمُكَ ماذا تُفكِّر.<br>VEXORIA تُريكَ كيفَ تُفكِّرُ بالفعل.»'
    : '"Most content teaches you what to think.<br>VEXORIA shows you how you are already thinking."';
  document.getElementById('manifestoA').className = isAR ? 'manifesto-a ar' : 'manifesto-a';
  document.getElementById('manifestoA').textContent = isAR
    ? 'هذهِ الفجوة — بينَ ما تعتقدُ أنَّكَ تؤمنُ به، وما يُحرِّكُ سلوكَكَ فعلاً — هيَ المكانُ الذي تعيشُ فيه VEXORIA.'
    : 'That gap — between what you think you believe, and what actually drives your behavior — is where VEXORIA lives.';
  document.getElementById('aboutBlocks').innerHTML = ABOUT_BLOCKS.map(b=>`
    <div class="about-block">
      <span class="about-block-label">${isAR?b.label_ar:b.label_en}</span>
      <p class="about-block-text${isAR?' ar':''}">${isAR?b.ar:b.en}</p>
    </div>`).join('');
}

function buildArticles(){
  const views = ART_VIEWS;
  const featured = new Set([0,7,14]); // 3 featured articles randomly spread
  document.getElementById('articlesGrid').innerHTML = ARTICLES.map((a,i)=>`
    <div class="${featured.has(i)?'article-card article-pinned':'article-card'}" onclick="openArticle(${i})">
      <span class="art-cat${isAR?' ar':''}">${isAR?a.cat_ar:a.cat_en}</span>
      <h3 class="art-title${isAR?' ar':''}">${isAR?a.ar:a.en}</h3>
      <p class="art-excerpt${isAR?' ar':''}">${isAR?a.exc_ar:a.exc_en}</p>
      <div class="art-meta">
        <span>${a.date} · ${a.read}</span>
        <span class="art-views">${views[i]||847} ${isAR?'قراءة':'reads'}</span>
        <span class="art-read">${isAR?'اقرأ ←':'READ →'}</span>
      </div>
    </div>`).join('');
}

function openArticle(idx){
  const a = ARTICLES[idx];
  const content = ARTICLE_CONTENT[a.content] || ARTICLE_CONTENT[0];
  document.getElementById('aiCat').textContent = isAR ? a.cat_ar : a.cat_en;
  document.getElementById('aiCat').className = isAR ? 'article-inner-cat ar' : 'article-inner-cat';
  document.getElementById('aiTitle').textContent = isAR ? a.ar : a.en;
  document.getElementById('aiTitle').className = isAR ? 'article-inner-title ar' : 'article-inner-title';
  document.getElementById('aiBody').className = isAR ? 'article-inner-body ar' : 'article-inner-body';
  document.getElementById('aiBody').innerHTML = isAR ? content.ar : content.en;
  document.getElementById('articleInnerOverlay').classList.add('open');
  document.getElementById('articleInnerOverlay').scrollTop = 0;
}

function closeArticle(){
  document.getElementById('articleInnerOverlay').classList.remove('open');
}

function buildSocials(){
  document.getElementById('socialsGrid').innerHTML = SOCIALS.map(s=>`
    <a href="${s.url}" target="_blank" class="soc-card">
      <div class="soc-icon-wrap">${s.svg}</div>
      <div class="soc-info">
        <div class="soc-name">${s.name}</div>
        <div class="soc-handle">${s.handle}</div>
        <div class="soc-desc${isAR?' ar':''}">${isAR?s.desc_ar:s.desc_en}</div>
      </div>
    </a>`).join('');
}

function buildFooters(){
  const txt = isAR ? 'هندسةٌ معرفيَّةٌ لبناءِ هويَّةٍ إنسانيَّةٍ نادرة.' : 'Cognitive Architecture for a Rare Human Identity.';
  ['footCopy','footCopy2'].forEach(id=>{
    const el=document.getElementById(id);
    if(el){el.textContent=txt;el.className=isAR?'foot-copy ar':'foot-copy';}
  });
}

function buildRevealTexts(){
  document.querySelectorAll('[data-en],[data-ar]').forEach(el=>{
    const val = isAR ? el.getAttribute('data-ar') : el.getAttribute('data-en');
    if(val!==null) el.innerHTML = val;
  });
  document.querySelectorAll('[data-placeholder-en]').forEach(el=>{
    el.placeholder = isAR ? el.getAttribute('data-placeholder-ar') : el.getAttribute('data-placeholder-en');
  });
  // Room quote
  const rq = document.getElementById('roomQuote');
  if(rq){rq.className=isAR?'room-quote reveal vis ar':'room-quote reveal vis';rq.textContent=isAR?'«كلُّ نظامٍ غرفةٌ خاصَّة — بُنِيَت لشخصٍ واحد — أنت.»':'"Each system is a private room — built for one person — you."';}
  // Closing quote
  const cq = document.getElementById('closingQuote');
  if(cq){cq.className=isAR?'closing-quote reveal vis ar':'closing-quote reveal vis';cq.innerHTML=isAR?'«أندرُ شيءٍ في العالم — إنسانٌ اختارَ أن يفهمَ نفسَه — بتعلُّمِ الأنظمةِ <em>والأنماطِ التي تُشكِّلُ الحياة.</em>»':'"The rarest thing in the world is a person who chose to understand themselves — by learning the systems and <em>patterns that shape life.</em>"';}
}

function buildAll(){
  buildTicker(); buildProblems(); buildSysGrid();
  buildProducts(); buildAbout(); buildArticles(); buildSocials(); buildFooters();
  buildRevealTexts();
}

// ════ QUIZ ════
const QUIZ_Q = [
  {en:"What is your biggest challenge right now?",ar:"ما أكبرُ تحدٍّ تواجهُه الآن؟",opts:[
    {en:"I can't stop procrastinating",ar:"لا أستطيعُ التوقُّفَ عن التسويف",d:4},
    {en:"I don't understand why people act the way they do",ar:"لا أفهمُ لماذا يتصرَّفُ الناسُ بهذهِ الطريقة",d:1},
    {en:"I feel like I don't know who I really am",ar:"أشعرُ أنَّني لا أعرفُ مَن أنا حقّاً",d:2},
    {en:"I struggle with money and financial growth",ar:"أعاني في مجالِ المالِ والنموِّ الماليّ",d:6}]},
  {en:"When you're under pressure, you tend to:",ar:"حينَ تكونُ تحتَ ضغط، تميلُ إلى:",opts:[
    {en:"Overthink and freeze",ar:"التفكيرِ المفرطِ والتجمُّد",d:0},
    {en:"React emotionally and regret it",ar:"التصرُّفِ بعاطفيَّةٍ والندمِ لاحقاً",d:3},
    {en:"Avoid the situation entirely",ar:"تجنُّبِ الموقفِ تماماً",d:3},
    {en:"Lose focus and scatter",ar:"فقدانِ التركيزِ والتشتُّت",d:4}]},
  {en:"What would change your life most right now?",ar:"ما الذي سيُغيِّرُ حياتَكَ أكثرَ الآن؟",opts:[
    {en:"Finally understanding myself deeply",ar:"فهمُ نفسي بعمقٍ أخيراً",d:2},
    {en:"Building real discipline and habits",ar:"بناءُ انضباطٍ وعاداتٍ حقيقيَّة",d:4},
    {en:"Reading and influencing people better",ar:"قراءةُ الناسِ والتأثيرِ فيهم بشكلٍ أفضل",d:7},
    {en:"Creating financial stability and growth",ar:"خلقُ الاستقرارِ والنموِّ الماليّ",d:6}]},
  {en:"Which area feels most neglected in your life?",ar:"أيُّ مجالٍ يبدو الأكثرَ إهمالاً في حياتِك؟",opts:[
    {en:"My inner peace and emotional balance",ar:"سلامي الداخليُّ وتوازني العاطفيّ",d:9},
    {en:"My relationships and social intelligence",ar:"علاقاتي وذكائي الاجتماعيّ",d:7},
    {en:"My ability to learn and grow fast",ar:"قدرتي على التعلُّمِ والنموِّ السريع",d:10},
    {en:"My energy and sense of purpose",ar:"طاقتي وإحساسي بالهدف",d:11}]},
  {en:"What kind of rare person do you want to become?",ar:"أيُّ نوعٍ من الناسِ النادرينَ تريدُ أن تصبح؟",opts:[
    {en:"Someone who thinks with exceptional clarity",ar:"شخصٌ يُفكِّرُ بوضوحٍ استثنائيّ",d:0},
    {en:"Someone with real authority and influence",ar:"شخصٌ يملكُ سلطةً وتأثيراً حقيقيَّين",d:8},
    {en:"Someone who has built genuine wealth",ar:"شخصٌ بنى ثروةً حقيقيَّة",d:6},
    {en:"Someone who knows themselves completely",ar:"شخصٌ يعرفُ نفسَه بالكامل",d:2}]},
];

let quizAnswers=[], quizStep=0;

function buildQuiz(){quizAnswers=[];quizStep=0;renderQuizStep();}

function renderQuizStep(){
  const c=document.getElementById('quizContainer');
  if(!c)return;
  if(quizStep>=QUIZ_Q.length){showQuizResult();return;}
  const q=QUIZ_Q[quizStep];
  const pct=Math.round((quizStep/QUIZ_Q.length)*100);
  c.innerHTML=`
    <div style="margin-bottom:8px;display:flex;justify-content:space-between;">
      <span style="font-family:'EB Garamond',serif;font-size:9px;letter-spacing:4px;color:var(--gold-dim);">${isAR?`سؤالٌ ${quizStep+1} من ${QUIZ_Q.length}`:`QUESTION ${quizStep+1} OF ${QUIZ_Q.length}`}</span>
      <span style="font-family:'EB Garamond',serif;font-size:9px;color:var(--text3);">${pct}%</span>
    </div>
    <div class="quiz-progress"><div class="quiz-progress-fill" style="width:${pct}%"></div></div>
    <p class="quiz-q${isAR?' ar':''}">${isAR?q.ar:q.en}</p>
    <div class="quiz-opts">
      ${q.opts.map(o=>`<button class="quiz-opt${isAR?' ar':''}" onclick="quizAnswer(${o.d})">${isAR?o.ar:o.en}</button>`).join('')}
    </div>`;
}

function quizAnswer(d){quizAnswers.push(d);quizStep++;renderQuizStep();}

function showQuizResult(){
  const freq={};
  quizAnswers.forEach(d=>freq[d]=(freq[d]||0)+1);
  const top=+Object.keys(freq).sort((a,b)=>freq[b]-freq[a])[0];
  const d=DOMAINS[top], p=PRODUCTS[top][0], bp=(BASIC_P[top]||[])[0]||22;
  document.getElementById('quizContainer').innerHTML=`
    <div style="text-align:center;padding:20px 0;">
      <span style="font-family:'EB Garamond',serif;font-size:9px;letter-spacing:6px;color:var(--gold-dim);display:block;margin-bottom:16px;">${isAR?'نظامُكَ المناسب':'YOUR SYSTEM'}</span>
      <h2 style="font-family:'Cormorant Garamond',serif;font-size:clamp(24px,3vw,44px);color:var(--gold2);margin-bottom:8px;${isAR?'font-family:\'Scheherazade New\',serif;':''}">${isAR?d.ar:d.en}</h2>
      <p style="font-family:'EB Garamond',serif;font-style:italic;font-size:16px;color:var(--text3);margin-bottom:36px;${isAR?'font-family:\'Scheherazade New\',serif;font-style:normal;direction:rtl;':''}">${isAR?d.desc_ar:d.desc_en}</p>
      <div style="border:1px solid var(--border3);padding:32px;background:var(--black2);margin-bottom:24px;position:relative;overflow:hidden;">
        <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,var(--gold2),transparent);"></div>
        <p style="font-family:'Cormorant Garamond',serif;font-size:18px;color:var(--cream);margin-bottom:6px;${isAR?'font-family:\'Scheherazade New\',serif;direction:rtl;':''}">${isAR?p.ar:p.en}</p>
        <p style="font-family:'EB Garamond',serif;font-style:italic;font-size:14px;color:var(--text3);margin-bottom:20px;${isAR?'font-family:\'Scheherazade New\',serif;font-style:normal;direction:rtl;':''}">${isAR?p.goal_ar:p.goal_en}</p>
        <button onclick="openProdInner(${top},0)" style="padding:14px 32px;border:1px solid var(--gold);background:var(--gold-faint);color:var(--gold2);font-family:'EB Garamond',serif;font-size:10px;letter-spacing:3px;cursor:pointer;transition:all .3s;" onmouseover="this.style.background='var(--gold-dim)';this.style.color='#080604'" onmouseout="this.style.background='var(--gold-faint)';this.style.color='var(--gold2)'">${isAR?'احصلْ على هذا النظام':'GET THIS SYSTEM'} — $${bp}</button>
      </div>
      <button onclick="buildQuiz()" style="background:none;border:none;color:var(--text3);font-family:'EB Garamond',serif;font-size:10px;letter-spacing:3px;cursor:pointer;text-decoration:underline;">${isAR?'أعِدِ الاختبار':'RETAKE QUIZ'}</button>
    </div>`;
}

// ════ PAGE NAV ════
function showPage(name){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+name).classList.add('active');
  document.querySelectorAll('.nav-links a').forEach(a=>a.classList.remove('active'));
  const nl=document.getElementById('nl-'+name);
  if(nl)nl.classList.add('active');
  window.scrollTo(0,0);
  setTimeout(bindReveal,100);
  if(name==='quiz')buildQuiz();
}

// ════ LANG ════
function toggleLang(){
  isAR=!isAR;
  document.getElementById('langBtn').textContent=isAR?'English':'عربي';
  document.documentElement.lang=isAR?'ar':'en';
  document.documentElement.dir=isAR?'rtl':'ltr';
  const hf=document.getElementById('heroFounder');
  if(hf)hf.style.display=isAR?'block':'none';
  buildAll();bindReveal();
}

// ════ THEME ════
function toggleTheme(){
  const dark=document.documentElement.getAttribute('data-theme')==='dark';
  document.documentElement.setAttribute('data-theme',dark?'light':'dark');
  document.getElementById('themeLabel').textContent=dark?'DARK':'LIGHT';
}

// ════ REVEAL ════
const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('vis');});},{threshold:.08});
function bindReveal(){document.querySelectorAll('.reveal').forEach(el=>io.observe(el));}

// ════ MODAL ════
function openModal(name,price){
  const m=document.getElementById('modalOverlay');
  const priceNum=parseInt(price);
  document.getElementById('modalProductName').textContent=name+(priceNum?` — $${priceNum}`:'');
  document.getElementById('modalTitle').textContent=isAR?'احصلْ على هذا النظامِ لتغييرِ عقليَّتِك':'Get This System — Change Your Mind';
  document.getElementById('modalSub').textContent=isAR?'تواصلْ معنا مباشرةً للحصولِ على نظامِك.':'Contact us directly to receive your system.';
  m.classList.add('open');
}
function closeModal(e){if(!e||e.target.id==='modalOverlay')document.getElementById('modalOverlay').classList.remove('open');}

// ════ EMAIL ════
function submitEmail(){
  const v=document.getElementById('emailInput').value;
  if(!v)return;
  document.getElementById('emailInput').value='';
  document.getElementById('emailInput').placeholder=isAR?'✓ شكراً — وصلَ طلبُك':'✓ Thank you — you are in';
}

// ════ EXIT INTENT ════
let exitShown=false;
document.addEventListener('mouseleave',e=>{
  if(e.clientY<=0&&!exitShown){
    exitShown=true;
    const ep=document.getElementById('exitPopup');
    const et=document.getElementById('exitTitle');
    const es=document.getElementById('exitSub');
    const eb=document.getElementById('exitBtn');
    const ed=document.getElementById('exitDismiss');
    if(isAR){
      et.innerHTML='احصلْ على <em>نسخةٍ تجريبيَّة</em><br>قبلَ أن تغادر.';
      es.textContent='اختَرْ أيَّ نظام — نُرسِلُه مباشرةً على تيليجرام.';
      eb.textContent='احصلْ على النسخةِ التجريبيَّة';
      ed.textContent='لا شكراً، سأكملُ التصفُّح';
    } else {
      et.innerHTML='Get a <em>free trial system</em><br>before you go.';
      es.textContent='Choose any system — we send it directly on Telegram.';
      eb.textContent='GET FREE TRIAL';
      ed.textContent="No thanks, I'll continue browsing";
    }
    ep.classList.add('open');
  }
});
function closeExit(){document.getElementById('exitPopup').classList.remove('open');}

// ════ CURSOR ════
const cur=document.getElementById('cur'),curR=document.getElementById('curR');
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
(function loop(){rx+=(mx-rx)*.12;ry+=(my-ry)*.12;curR.style.left=rx+'px';curR.style.top=ry+'px';requestAnimationFrame(loop);})();

// ════ CANVAS ════
const canvas=document.getElementById('bgc'),ctx=canvas.getContext('2d');
function resize(){canvas.width=innerWidth;canvas.height=innerHeight;}
resize();window.addEventListener('resize',resize);
class Ember{
  reset(i){this.x=Math.random()*innerWidth;this.y=i?Math.random()*innerHeight:innerHeight+4;this.vx=(Math.random()-.5)*.35;this.vy=-(Math.random()*.5+.1);this.r=Math.random()*1.1+.2;this.a=Math.random()*.15+.02;this.life=0;this.max=Math.random()*220+80;}
  constructor(){this.reset(true);}
  step(){this.x+=this.vx+Math.sin(this.life*.05)*.1;this.y+=this.vy;this.life++;const t=this.life/this.max;this.ca=t<.2?this.a*(t/.2):t>.75?this.a*((1-t)/.25):this.a;if(this.life>this.max)this.reset();}
  draw(){const dark=document.documentElement.getAttribute('data-theme')==='dark';ctx.save();ctx.globalAlpha=this.ca;ctx.fillStyle=dark?'rgb(196,154,60)':'rgb(138,94,26)';ctx.beginPath();ctx.arc(this.x,this.y,this.r,0,Math.PI*2);ctx.fill();ctx.restore();}
}
const embers=[];for(let i=0;i<60;i++)embers.push(new Ember());
(function loop(){ctx.clearRect(0,0,innerWidth,innerHeight);embers.forEach(e=>{e.step();e.draw();});requestAnimationFrame(loop);})();

// ════ INIT ════
window.addEventListener('load',()=>{
  buildAll();
  buildQuiz();
  bindReveal();
  setTimeout(()=>{document.getElementById('loader').classList.add('gone');},1800);
});
