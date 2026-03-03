import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

/* ══════════════════════════════════════
   TRANSLATIONS
══════════════════════════════════════ */
const translations = {
  fr: {
    title: '🧠 Test de Stress',
    introDesc: 'Ce test évalue votre niveau de stress à travers <strong>15 questions</strong> basées sur votre vécu des <strong>4 dernières semaines</strong>. Répondez honnêtement pour obtenir un résultat précis.<br><br><em>Durée estimée : 3 à 5 minutes</em>',
    startBtn: 'Commencer le test →',
    prev: '← Précédent',
    next: 'Suivant →',
    seeResult: 'Voir le résultat ✓',
    questionOf: (c, t) => `Question ${c} / ${t}`,
    tipsTitle: '💡 Conseils personnalisés',
    retry: '🔄 Recommencer',
    required: '⚠ Veuillez sélectionner une réponse pour continuer.',
  },
  ar: {
    title: '🧠 اختبار مستوى التوتر',
    introDesc: 'يقيّم هذا الاختبار مستوى توترك من خلال <strong>15 سؤالاً</strong> تستند إلى تجربتك خلال <strong>الأسابيع الأربعة الماضية</strong>. أجب بصدق للحصول على نتيجة دقيقة.<br><br><em>المدة المقدّرة: من 3 إلى 5 دقائق</em>',
    startBtn: 'ابدأ الاختبار ←',
    prev: 'السابق →',
    next: '← التالي',
    seeResult: 'عرض النتيجة ✓',
    questionOf: (c, t) => `السؤال ${c} من ${t}`,
    tipsTitle: '💡 نصائح مخصصة',
    retry: '🔄 إعادة الاختبار',
    required: '⚠ يرجى اختيار إجابة للمتابعة.',
  },
};

/* ══════════════════════════════════════
   QUESTIONS DATA
══════════════════════════════════════ */
const questions_data = {
  fr: [
    {
      text: "Au cours des 4 dernières semaines, à quelle fréquence avez-vous eu du mal à vous endormir ou avez-vous eu un sommeil agité ?",
      options: [
        { label: "Jamais", score: 0 },
        { label: "Rarement (1-2 fois)", score: 1 },
        { label: "Parfois (3-4 fois)", score: 2 },
        { label: "Souvent (5-6 fois)", score: 3 },
        { label: "Presque tous les jours", score: 4 },
      ],
    },
    {
      text: "Avez-vous eu l'impression d'être dépassé(e) par les événements ou vos responsabilités ?",
      options: [
        { label: "Jamais", score: 0 },
        { label: "Très rarement", score: 1 },
        { label: "Parfois", score: 2 },
        { label: "Souvent", score: 3 },
        { label: "Constamment", score: 4 },
      ],
    },
    {
      text: "Avez-vous ressenti des tensions musculaires, des maux de tête ou des douleurs physiques liées à la pression ?",
      options: [
        { label: "Jamais", score: 0 },
        { label: "Rarement", score: 1 },
        { label: "Parfois", score: 2 },
        { label: "Souvent", score: 3 },
        { label: "Tous les jours ou presque", score: 4 },
      ],
    },
    {
      text: "Avez-vous eu du mal à vous concentrer ou à prendre des décisions ?",
      options: [
        { label: "Aucune difficulté", score: 0 },
        { label: "Légères difficultés", score: 1 },
        { label: "Difficultés modérées", score: 2 },
        { label: "Difficultés importantes", score: 3 },
        { label: "Je n'arrive plus à me concentrer", score: 4 },
      ],
    },
    {
      text: "Vous êtes-vous senti(e) irritable, impatient(e) ou facilement en colère ?",
      options: [
        { label: "Pas du tout", score: 0 },
        { label: "Un peu", score: 1 },
        { label: "Modérément", score: 2 },
        { label: "Beaucoup", score: 3 },
        { label: "Énormément", score: 4 },
      ],
    },
    {
      text: "Avez-vous eu des palpitations, la gorge serrée ou des difficultés à respirer sans raison médicale apparente ?",
      options: [
        { label: "Jamais", score: 0 },
        { label: "1 ou 2 fois", score: 1 },
        { label: "Quelques fois", score: 2 },
        { label: "Fréquemment", score: 3 },
        { label: "Très souvent", score: 4 },
      ],
    },
    {
      text: "Avez-vous évité des activités sociales ou des loisirs à cause de la fatigue ou du surmenage ?",
      options: [
        { label: "Non, jamais", score: 0 },
        { label: "Très peu", score: 1 },
        { label: "Quelques fois", score: 2 },
        { label: "Souvent", score: 3 },
        { label: "Presque tout le temps", score: 4 },
      ],
    },
    {
      text: "Avez-vous mangé différemment qu'à l'habitude (trop manger, ne pas manger, grignoter) à cause du stress ?",
      options: [
        { label: "Non, aucun changement", score: 0 },
        { label: "Légère perturbation", score: 1 },
        { label: "Changements modérés", score: 2 },
        { label: "Changements importants", score: 3 },
        { label: "Mon alimentation est très affectée", score: 4 },
      ],
    },
    {
      text: "Avez-vous eu le sentiment que le temps vous manque ou que vous avez trop de choses à faire ?",
      options: [
        { label: "Jamais", score: 0 },
        { label: "Rarement", score: 1 },
        { label: "Parfois", score: 2 },
        { label: "Souvent", score: 3 },
        { label: "En permanence", score: 4 },
      ],
    },
    {
      text: "Avez-vous eu des pensées négatives envahissantes ou des ruminations (ressasser les problèmes) ?",
      options: [
        { label: "Jamais", score: 0 },
        { label: "Rarement", score: 1 },
        { label: "Quelquefois", score: 2 },
        { label: "Fréquemment", score: 3 },
        { label: "Presque tout le temps", score: 4 },
      ],
    },
    {
      text: "Vous sentez-vous épuisé(e) même après une nuit de sommeil ?",
      options: [
        { label: "Non, je me réveille reposé(e)", score: 0 },
        { label: "Parfois un peu fatigué(e)", score: 1 },
        { label: "Souvent fatigué(e) au réveil", score: 2 },
        { label: "Toujours fatigué(e)", score: 3 },
        { label: "Épuisement total", score: 4 },
      ],
    },
    {
      text: "Avez-vous des difficultés à vous détendre, même lors de vos moments libres ?",
      options: [
        { label: "Non, je me détends facilement", score: 0 },
        { label: "Légère difficulté", score: 1 },
        { label: "Difficulté modérée", score: 2 },
        { label: "Grande difficulté", score: 3 },
        { label: "Je ne parviens pas à me détendre", score: 4 },
      ],
    },
    {
      text: "Avez-vous l'impression que votre travail ou vos études empiètent sur votre vie personnelle ?",
      options: [
        { label: "Pas du tout", score: 0 },
        { label: "Un peu", score: 1 },
        { label: "Modérément", score: 2 },
        { label: "Beaucoup", score: 3 },
        { label: "Totalement", score: 4 },
      ],
    },
    {
      text: "Avez-vous consommé davantage d'alcool, de café, de tabac ou d'autres substances pour faire face à la pression ?",
      options: [
        { label: "Non, aucun changement", score: 0 },
        { label: "Légère augmentation", score: 1 },
        { label: "Augmentation notable", score: 2 },
        { label: "Augmentation importante", score: 3 },
        { label: "Forte dépendance", score: 4 },
      ],
    },
    {
      text: "Dans l'ensemble, comment évaluez-vous votre niveau de stress actuel ?",
      options: [
        { label: "Aucun stress – je me sens très bien", score: 0 },
        { label: "Stress léger – gérable", score: 1 },
        { label: "Stress modéré – parfois difficile", score: 2 },
        { label: "Stress élevé – difficile à supporter", score: 3 },
        { label: "Stress extrême – je suis à bout", score: 4 },
      ],
    },
  ],
  ar: [
    {
      text: "خلال الأسابيع الأربعة الماضية، كم مرة عانيت من صعوبة في النوم أو كان نومك مضطرباً؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "نادراً (1-2 مرة)", score: 1 },
        { label: "أحياناً (3-4 مرات)", score: 2 },
        { label: "كثيراً (5-6 مرات)", score: 3 },
        { label: "كل يوم تقريباً", score: 4 },
      ],
    },
    {
      text: "هل شعرت بأنك مثقل(ة) بالأحداث أو المسؤوليات؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "نادراً جداً", score: 1 },
        { label: "أحياناً", score: 2 },
        { label: "كثيراً", score: 3 },
        { label: "باستمرار", score: 4 },
      ],
    },
    {
      text: "هل عانيت من توترات عضلية أو صداع أو آلام جسدية مرتبطة بالضغط؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "نادراً", score: 1 },
        { label: "أحياناً", score: 2 },
        { label: "كثيراً", score: 3 },
        { label: "كل يوم أو تقريباً", score: 4 },
      ],
    },
    {
      text: "هل واجهت صعوبة في التركيز أو اتخاذ القرارات؟",
      options: [
        { label: "لا صعوبة على الإطلاق", score: 0 },
        { label: "صعوبة طفيفة", score: 1 },
        { label: "صعوبة متوسطة", score: 2 },
        { label: "صعوبة كبيرة", score: 3 },
        { label: "لا أستطيع التركيز إطلاقاً", score: 4 },
      ],
    },
    {
      text: "هل شعرت بالانزعاج أو نفاد الصبر أو الغضب بسهولة؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "قليلاً", score: 1 },
        { label: "بشكل معتدل", score: 2 },
        { label: "كثيراً", score: 3 },
        { label: "بشكل مفرط", score: 4 },
      ],
    },
    {
      text: "هل عانيت من خفقان القلب أو ضيق في الحلق أو صعوبة في التنفس دون سبب طبي واضح؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "مرة أو مرتان", score: 1 },
        { label: "بضع مرات", score: 2 },
        { label: "بشكل متكرر", score: 3 },
        { label: "كثيراً جداً", score: 4 },
      ],
    },
    {
      text: "هل تجنبت الأنشطة الاجتماعية أو الهوايات بسبب الإرهاق أو الإجهاد؟",
      options: [
        { label: "لا، أبداً", score: 0 },
        { label: "قليلاً جداً", score: 1 },
        { label: "بضع مرات", score: 2 },
        { label: "كثيراً", score: 3 },
        { label: "طوال الوقت تقريباً", score: 4 },
      ],
    },
    {
      text: "هل تغيّرت عادات تناول طعامك بسبب الضغط (الإفراط أو الامتناع أو التقنيش)؟",
      options: [
        { label: "لا، لم يتغير شيء", score: 0 },
        { label: "اضطراب طفيف", score: 1 },
        { label: "تغييرات معتدلة", score: 2 },
        { label: "تغييرات كبيرة", score: 3 },
        { label: "تأثّرت عاداتي الغذائية بشدة", score: 4 },
      ],
    },
    {
      text: "هل شعرت بأن الوقت لا يكفيك أو أن لديك الكثير من الأشياء لتفعلها؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "نادراً", score: 1 },
        { label: "أحياناً", score: 2 },
        { label: "كثيراً", score: 3 },
        { label: "باستمرار", score: 4 },
      ],
    },
    {
      text: "هل راودتك أفكار سلبية متكررة أو انشغلت بالتفكير المستمر في المشكلات؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "نادراً", score: 1 },
        { label: "أحياناً", score: 2 },
        { label: "بشكل متكرر", score: 3 },
        { label: "طوال الوقت تقريباً", score: 4 },
      ],
    },
    {
      text: "هل تشعر بالإرهاق حتى بعد ليلة نوم كاملة؟",
      options: [
        { label: "لا، أستيقظ منتعشاً(ة)", score: 0 },
        { label: "أحياناً أكون متعباً(ة) قليلاً", score: 1 },
        { label: "كثيراً ما أكون متعباً(ة) عند الاستيقاظ", score: 2 },
        { label: "دائماً متعب(ة)", score: 3 },
        { label: "إرهاق تام", score: 4 },
      ],
    },
    {
      text: "هل تجد صعوبة في الاسترخاء حتى في أوقات فراغك؟",
      options: [
        { label: "لا، أسترخي بسهولة", score: 0 },
        { label: "صعوبة طفيفة", score: 1 },
        { label: "صعوبة معتدلة", score: 2 },
        { label: "صعوبة كبيرة", score: 3 },
        { label: "لا أستطيع الاسترخاء إطلاقاً", score: 4 },
      ],
    },
    {
      text: "هل تشعر بأن عملك أو دراستك تتدخل في حياتك الشخصية؟",
      options: [
        { label: "أبداً", score: 0 },
        { label: "قليلاً", score: 1 },
        { label: "بشكل معتدل", score: 2 },
        { label: "كثيراً", score: 3 },
        { label: "بشكل كامل", score: 4 },
      ],
    },
    {
      text: "هل زاد استهلاكك للكحول أو القهوة أو التدخين أو مواد أخرى للتعامل مع الضغط؟",
      options: [
        { label: "لا، لم يتغير شيء", score: 0 },
        { label: "زيادة طفيفة", score: 1 },
        { label: "زيادة ملحوظة", score: 2 },
        { label: "زيادة كبيرة", score: 3 },
        { label: "اعتماد شديد", score: 4 },
      ],
    },
    {
      text: "بشكل عام، كيف تقيّم مستوى توترك الحالي؟",
      options: [
        { label: "لا توتر – أشعر بحالة ممتازة", score: 0 },
        { label: "توتر خفيف – قابل للإدارة", score: 1 },
        { label: "توتر معتدل – صعب أحياناً", score: 2 },
        { label: "توتر مرتفع – يصعب تحمّله", score: 3 },
        { label: "توتر شديد – وصلت إلى حدّي", score: 4 },
      ],
    },
  ],
};

/* ══════════════════════════════════════
   LEVELS DATA
══════════════════════════════════════ */
const levels_data = {
  fr: [
    {
      min: 0, max: 14,
      label: "Stress Minimal", color: "#2ecc71", emoji: "😊",
      desc: "Vous gérez remarquablement bien les pressions du quotidien. Votre niveau de stress est très faible et vous semblez être dans un état d'équilibre psychologique sain.",
      tips: [
        "Continuez vos bonnes habitudes de vie (sport, sommeil, alimentation).",
        "Pratiquez la gratitude quotidienne pour maintenir cet équilibre.",
        "Restez attentif(ve) aux signaux de votre corps.",
        "Cultivez vos relations sociales positives.",
      ],
    },
    {
      min: 15, max: 24,
      label: "Stress Léger", color: "#f1c40f", emoji: "🙂",
      desc: "Vous ressentez un stress normal face aux défis de la vie. Il est gérable mais mérite votre attention pour éviter qu'il ne s'accumule.",
      tips: [
        "Intégrez 20 à 30 min d'activité physique par jour.",
        "Pratiquez la respiration profonde ou la méditation.",
        "Planifiez vos tâches pour éviter la surcharge.",
        "Accordez-vous des moments de détente réguliers.",
      ],
    },
    {
      min: 25, max: 34,
      label: "Stress Modéré", color: "#e67e22", emoji: "😟",
      desc: "Votre stress commence à affecter votre bien-être. Il est important de prendre des mesures concrètes pour ne pas laisser la situation s'aggraver.",
      tips: [
        "Identifiez les principales sources de stress et agissez dessus.",
        "Consultez un professionnel ou un coach en gestion du stress.",
        "Établissez des limites claires entre travail et vie personnelle.",
        "Pratiquez le yoga, la sophrologie ou la pleine conscience.",
        "Améliorez votre hygiène de sommeil (routines, horaires fixes).",
      ],
    },
    {
      min: 35, max: 44,
      label: "Stress Élevé", color: "#e74c3c", emoji: "😰",
      desc: "Votre niveau de stress est élevé et peut avoir des conséquences sérieuses sur votre santé physique et mentale. Une attention urgente est nécessaire.",
      tips: [
        "Consultez un médecin ou un psychologue dès que possible.",
        "Apprenez à déléguer et à dire non.",
        "Réduisez les sources de stress évitables.",
        "Pratiquez des techniques de relaxation quotidiennement.",
        "Parlez de vos difficultés à un proche de confiance.",
        "Réévaluez vos priorités et allégez votre charge.",
      ],
    },
    {
      min: 45, max: 60,
      label: "Stress Extrême", color: "#8e44ad", emoji: "😩",
      desc: "Votre niveau de stress est critique. Votre corps et votre esprit envoient des signaux d'alarme. Il est impératif d'agir immédiatement et de chercher de l'aide.",
      tips: [
        "Consultez un professionnel de santé mentale en urgence.",
        "Informez votre entourage de votre état.",
        "Réduisez immédiatement votre charge de travail si possible.",
        "Évitez toute prise de décision importante dans cet état.",
        "Prenez du repos : votre santé passe avant tout.",
        "Appelez une ligne d'écoute psychologique si besoin.",
      ],
    },
  ],
  ar: [
    {
      min: 0, max: 14,
      label: "توتر ضئيل", color: "#2ecc71", emoji: "😊",
      desc: "أنت تتعامل بشكل ممتاز مع ضغوط الحياة اليومية. مستوى توترك منخفض جداً وتبدو في حالة توازن نفسي صحي.",
      tips: [
        "استمر في عاداتك الجيدة (الرياضة، النوم، التغذية).",
        "مارس الامتنان اليومي للحفاظ على هذا التوازن.",
        "انتبه لإشارات جسمك.",
        "عزّز علاقاتك الاجتماعية الإيجابية.",
      ],
    },
    {
      min: 15, max: 24,
      label: "توتر خفيف", color: "#f1c40f", emoji: "🙂",
      desc: "تشعر بتوتر طبيعي في مواجهة تحديات الحياة. يمكن التحكم فيه لكنه يستحق انتباهك لتجنب تراكمه.",
      tips: [
        "أدخل 20 إلى 30 دقيقة من النشاط البدني يومياً.",
        "مارس التنفس العميق أو التأمل.",
        "خطط لمهامك لتجنب الإرهاق.",
        "امنح نفسك أوقات راحة منتظمة.",
      ],
    },
    {
      min: 25, max: 34,
      label: "توتر معتدل", color: "#e67e22", emoji: "😟",
      desc: "بدأ التوتر يؤثر على رفاهيتك. من المهم اتخاذ خطوات ملموسة لمنع تفاقم الوضع.",
      tips: [
        "حدّد المصادر الرئيسية للتوتر وتصرف تجاهها.",
        "استشر متخصصاً أو مدرباً في إدارة التوتر.",
        "ضع حدوداً واضحة بين العمل والحياة الشخصية.",
        "مارس اليوغا أو التأمل اليقظ.",
        "حسّن نظافة نومك (روتين ثابت، مواعيد منتظمة).",
      ],
    },
    {
      min: 35, max: 44,
      label: "توتر مرتفع", color: "#e74c3c", emoji: "😰",
      desc: "مستوى توترك مرتفع وقد يكون له عواقب وخيمة على صحتك الجسدية والنفسية. مطلوب تدخل عاجل.",
      tips: [
        "استشر طبيباً أو معالجاً نفسياً في أقرب وقت.",
        "تعلّم التفويض وقول لا.",
        "قلّل من مصادر التوتر القابلة للتجنب.",
        "مارس تقنيات الاسترخاء يومياً.",
        "تحدث عن صعوباتك مع شخص تثق به.",
        "أعد تقييم أولوياتك وخفّف عبئك.",
      ],
    },
    {
      min: 45, max: 60,
      label: "توتر شديد", color: "#8e44ad", emoji: "😩",
      desc: "مستوى توترك بالغ الخطورة. جسمك وعقلك يرسلان إشارات إنذار. يجب التصرف فوراً وطلب المساعدة.",
      tips: [
        "تواصل مع متخصص في الصحة النفسية بشكل عاجل.",
        "أخبر المقربين منك بوضعك.",
        "قلّل عبء عملك فوراً إن أمكن.",
        "تجنب اتخاذ قرارات مهمة في هذا الوضع.",
        "خذ قسطاً من الراحة: صحتك فوق كل اعتبار.",
        "اتصل بخط دعم نفسي إذا احتجت.",
      ],
    },
  ],
};

/* ══════════════════════════════════════
   GAUGE COMPONENT
══════════════════════════════════════ */
function Gauge({ pct, color }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const cx = 100, cy = 100, r = 80;
    const startAngle = Math.PI * 0.75;
    const fullAngle = Math.PI * 1.5;
    const endAngle = startAngle + fullAngle * pct / 100;

    ctx.clearRect(0, 0, 200, 200);

    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, startAngle + fullAngle);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.strokeStyle = color;
    ctx.lineWidth = 18;
    ctx.lineCap = 'round';
    ctx.stroke();
  }, [pct, color]);

  return (
    <div className="gauge-wrap">
      <canvas ref={canvasRef} width="200" height="200" />
      <div className="score-label" style={{ color }}>{pct}%</div>
    </div>
  );
}

/* ══════════════════════════════════════
   MAIN APP
══════════════════════════════════════ */
export default function App() {
  const [lang, setLangState] = useState('fr');
  const [screen, setScreen] = useState('intro'); // 'intro' | 'quiz' | 'result'
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showRequired, setShowRequired] = useState(false);
  const [shakeOptions, setShakeOptions] = useState(false);
  const [result, setResult] = useState(null);

  const t = translations[lang];
  const questions = questions_data[lang];
  const levels = levels_data[lang];

  // Update <html> lang and dir attributes
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    setCurrent(0);
    setAnswers(new Array(questions_data[l].length).fill(null));
    setShowRequired(false);
  }, []);

  function startQuiz() {
    setAnswers(new Array(questions.length).fill(null));
    setCurrent(0);
    setShowRequired(false);
    setScreen('quiz');
  }

  function selectOption(idx) {
    setAnswers(prev => {
      const next = [...prev];
      next[current] = idx;
      return next;
    });
    setShowRequired(false);
  }

  function nextQ() {
    if (answers[current] === null) {
      setShowRequired(true);
      setShakeOptions(true);
      setTimeout(() => setShakeOptions(false), 800);
      return;
    }
    if (current < questions.length - 1) {
      setCurrent(c => c + 1);
      setShowRequired(false);
    } else {
      computeResult();
    }
  }

  function prevQ() {
    if (current > 0) {
      setCurrent(c => c - 1);
      setShowRequired(false);
    }
  }

  function computeResult() {
    const total = answers.reduce((sum, a, i) => sum + questions[i].options[a].score, 0);
    const maxScore = questions.length * 4;
    const pct = Math.round((total / maxScore) * 100);
    const level = levels.find(l => total >= l.min && total <= l.max);
    setResult({ pct, level });
    setScreen('result');
  }

  function retryQuiz() {
    setCurrent(0);
    setAnswers(new Array(questions.length).fill(null));
    setShowRequired(false);
    setResult(null);
    setScreen('intro');
  }

  const isLast = current === questions.length - 1;

  return (
    <div className="container">
      {/* LANG SWITCHER */}
      <div className="lang-switcher">
        <button
          className={`lang-btn${lang === 'fr' ? ' active' : ''}`}
          onClick={() => setLang('fr')}
        >
          🇫🇷 Français
        </button>
        <button
          className={`lang-btn${lang === 'ar' ? ' active' : ''}`}
          onClick={() => setLang('ar')}
        >
          🇩🇿 العربية
        </button>
      </div>

      {/* INTRO */}
      {screen === 'intro' && (
        <div className="intro">
          <h1>{t.title}</h1>
          <p dangerouslySetInnerHTML={{ __html: t.introDesc }} />
          <button className="start-btn" onClick={startQuiz}>
            {t.startBtn}
          </button>
        </div>
      )}

      {/* QUIZ */}
      {screen === 'quiz' && (
        <div>
          <div className="progress-bar-wrap">
            <div
              className="progress-bar"
              style={{ width: `${((current + 1) / questions.length) * 100}%` }}
            />
          </div>

          <div className="dots">
            {questions.map((_, i) => (
              <div
                key={i}
                className={`dot${i < current ? ' done' : i === current ? ' current' : ''}`}
              />
            ))}
          </div>

          <div className="question-counter">
            {t.questionOf(current + 1, questions.length)}
          </div>

          <div className="question-text">{questions[current].text}</div>

          <div className="options">
            {questions[current].options.map((opt, idx) => (
              <button
                key={idx}
                className={`option-btn${answers[current] === idx ? ' selected' : ''}${shakeOptions && answers[current] === null ? ' shake' : ''}`}
                onClick={() => selectOption(idx)}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="nav-buttons">
            <button className="nav-btn" onClick={prevQ} disabled={current === 0}>
              {t.prev}
            </button>
            <button className="nav-btn primary" onClick={nextQ}>
              {isLast ? t.seeResult : t.next}
            </button>
          </div>

          <div className="required-msg">
            {showRequired ? t.required : '\u00A0'}
          </div>
        </div>
      )}

      {/* RESULT */}
      {screen === 'result' && result && (
        <div style={{ textAlign: 'center' }}>
          <Gauge pct={result.pct} color={result.level.color} />

          <div className="result-title" style={{ color: result.level.color }}>
            {result.level.emoji} {result.level.label}
          </div>
          <div className="result-desc">{result.level.desc}</div>

          <div className="tips-box">
            <h3>{t.tipsTitle}</h3>
            <ul>
              {result.level.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          </div>

          <button className="retry-btn" onClick={retryQuiz}>
            {t.retry}
          </button>
        </div>
      )}
    </div>
  );
}
