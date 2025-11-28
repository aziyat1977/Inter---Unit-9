
import { SlideData, QuizQuestion, LessonPlanSection } from './types';

export const SLIDES: SlideData[] = [
  {
    id: 1,
    title: "Title & Aims",
    duration: "0–2 minutes",
    content: [
      {
        type: 'heading',
        label: "Title",
        en: "9.3 Vocabulary and Skills Development",
        ru: "9.3 Развитие словарного запаса и навыков",
        uz: "9.3 Lug'at va Ko'nikmalarni Rivojlantirish"
      },
      {
        type: 'subheading',
        label: "Subtitle",
        en: "Verbs and Prepositions",
        ru: "Глаголы и предлоги",
        uz: "Fe'llar va Predloglar"
      },
      {
        type: 'text',
        label: "Main Aim",
        en: "By the end of this lesson, you will be better able to use common verbs with the correct prepositions (e.g., depend on, believe in) when talking about social media.",
        ru: "К концу урока вы сможете лучше использовать распространенные глаголы с правильными предлогами (например, depend on, believe in) при обсуждении социальных сетей.",
        uz: "Ushbu dars oxirida siz ijtimoiy tarmoqlar haqida gapirganda, keng tarqalgan fe'llarni to'g'ri predloglar bilan (masalan, depend on, believe in) ishlata olasiz."
      },
      {
        type: 'note',
        label: "Warm-up",
        en: "Look at the pictures on p. 90. What are we going to talk about today?",
        ru: "Посмотрите на картинки на с. 90. О чем мы будем говорить сегодня?",
        uz: "90-sahifadagi rasmlarga qarang. Bugun nima haqida gaplashamiz?"
      }
    ]
  },
  {
    id: 2,
    title: "Pre-Task",
    duration: "5 minutes",
    content: [
      {
        type: 'heading',
        label: "Stage Title",
        en: "Pre-Task: Setting the Scene",
        ru: "Подготовительный этап: Постановка сцены",
        uz: "Vazifadan Oldin: Sahna O'rnatish"
      },
      {
        type: 'gap-fill',
        label: "Text Review (2a)",
        instruction: "Complete the gaps using the correct form of the verbs: worry, depend, consist, work.",
        parts: [
          { text: "Ilaria di Genaro is a freelance professional photographer. She's " },
          { text: "", isGap: true, correctAnswer: "working" },
          { text: " for newspapers from all around the world and she " },
          { text: "", isGap: true, correctAnswer: "depends" },
          { text: " on social media for her job. Last year she started to " },
          { text: "", isGap: true, correctAnswer: "worry" },
          { text: " about spending too much time on it. She realized that her average day " },
          { text: "", isGap: true, correctAnswer: "consists" },
          { text: " of checking social media sites up to twelve times an hour." }
        ],
        options: ["working", "depends", "worry", "consists", "work", "depend", "consist", "worked"]
      },
      {
        type: 'text',
        label: "Context",
        en: "Meet Ilaria: She is a freelance professional who spends too much time checking social media.",
        ru: "Знакомство с Иларией: Она фрилансер, которая тратит слишком много времени на проверку социальных сетей.",
        uz: "Ilaria bilan tanishing: U ijtimoiy tarmoqlarni tekshirishga juda ko'p vaqt sarflaydigan frilanser."
      },
      {
        type: 'note',
        label: "🎯 Your Task",
        en: "You will work in pairs to write an email to Ilaria giving her 3 pieces of advice on managing her time.",
        ru: "Вы будете работать в парах, чтобы написать Иларии электронное письмо, дающее ей 3 совета по управлению своим временем.",
        uz: "Siz juftlikda Ilaria'ga o'z vaqtini boshqarish bo'yicha 3 ta maslahat berib elektron xat yozasiz."
      }
    ]
  },
  {
    id: 3,
    title: "Task Cycle",
    duration: "10 minutes",
    content: [
      {
        type: 'heading',
        label: "Stage Title",
        en: "Task Cycle: Writing the Email",
        ru: "Цикл задания: Написание электронного письма",
        uz: "Vazifa Bosqichi: Elektron Xat Yozish"
      },
      {
        type: 'list',
        label: "Instructions",
        en: "1. Write (7 min): Work in pairs. Write your email to Ilaria now.",
        ru: "1. Написание (7 мин): Работайте в парах. Напишите свое письмо Иларии.",
        uz: "1. Yozish (7 daqiqa): Juftlikda ishlang. Hozir Ilaria'ga xatingizni yozing."
      },
      {
        type: 'text',
        label: "Focus Note",
        en: "Use the text on p. 90 and your own ideas. Focus on being clear and persuasive!",
        ru: "Используйте текст на с. 90 и свои собственные идеи. Сосредоточьтесь на том, чтобы быть понятным и убедительным!",
        uz: "90-sahifadagi matn va o'zingizning g'oyalaringizdan foydalaning. Aniq va ishontiruvchi bo'lishga e'tibor bering!"
      },
      {
        type: 'note',
        label: "Teacher Action",
        en: "(Teacher monitors, encouraging use of English and noting down language for later correction.)",
        ru: "(Учитель наблюдает, поощряя использование английского и записывая языковые ошибки для последующего исправления.)",
        uz: "(O'qituvchi kuzatadi, ingliz tilidan foydalanishni rag'batlantiradi va keyingi tuzatish uchun til xatolarini qayd etadi.)"
      }
    ]
  },
  {
    id: 4,
    title: "Planning & Reporting",
    duration: "8 minutes",
    content: [
      {
        type: 'heading',
        label: "Stage Title",
        en: "Task Cycle: Planning and Reporting",
        ru: "Цикл задания: Планирование и отчет",
        uz: "Vazifa Bosqichi: Rejalashtirish va Hisobot Berish"
      },
      {
        type: 'list',
        label: "Planning (3 min)",
        en: "1. Review & Select: Choose your best 3 pieces of advice. Practice saying them out loud.",
        ru: "1. Просмотр и выбор: Выберите свои 3 лучших совета. Потренируйтесь произносить их вслух.",
        uz: "1. Ko'rib chiqish va Tanlash: Eng yaxshi 3 ta maslahatingizni tanlang. Ularni baland ovozda aytishni mashq qiling. "
      },
      {
        type: 'list',
        label: "Reporting (5 min)",
        en: "2. Share: One person from each pair reads their 3 key pieces of advice to the class.",
        ru: "2. Обмен: Один человек из каждой пары зачитывает свои 3 ключевых совета классу.",
        uz: "2. Baham ko'rish: Har bir juftlikdan bir kishi sinfga o'zlarining 3 ta asosiy maslahatini o'qib beradi."
      },
      {
        type: 'text',
        label: "Board Focus",
        en: "(Teacher writes key reported sentences on the board for analysis, e.g., \"It depends on your schedule.\")",
        ru: "(Учитель записывает ключевые предложения на доске для анализа, например, \"It depends on your schedule\".)",
        uz: "(O'qituvchi tahlil uchun doskaga asosiy gaplarni yozadi, masalan, \"It depends on your schedule\".)"
      }
    ]
  },
  {
    id: 5,
    title: "Language Focus: Analysis",
    duration: "5 minutes",
    content: [
      {
        type: 'heading',
        label: "Stage Title",
        en: "Language Focus: Analysis",
        ru: "Языковой фокус: Анализ",
        uz: "Tilga E'tibor: Tahlil"
      },
      {
        type: 'text',
        label: "Discovery",
        en: "Look at the sentences on the board (e.g., believe in... depend on...). What kind of word is always needed after these verbs?",
        ru: "Посмотрите на предложения на доске. Какое слово всегда требуется после этих глаголов?",
        uz: "Doskadagi gaplarga qarang. Bu fe'llardan keyin qanday so'z doimo kerak bo'ladi?"
      },
      {
        type: 'note',
        label: "The Rule",
        en: "Read the VOCABULARY FOCUS box on p. 91.",
        ru: "Прочитайте рамку «АКЦЕНТ НА СЛОВАРЕ» на с. 91.",
        uz: "91-sahifadagi LUG'ATGA E'TIBOR qutisidagi matnni o'qing."
      },
      {
        type: 'list',
        label: "Key Point 1",
        en: "➡️ Many verbs need a specific PREPOSITION to complete their meaning (e.g., dream about, belong to).",
        ru: "➡️ Многим глаголам нужен определенный ПРЕДЛОГ, чтобы завершить свое значение (например, dream about, belong to).",
        uz: "➡️ Ko'plab fe'llar o'z ma'nosini to'ldirish uchun ma'lum bir PREDLOGGA muhtoj (masalan, dream about, belong to)."
      },
      {
        type: 'list',
        label: "Key Point 2",
        en: "➡️ A verb that follows a preposition takes the -ING form (e.g., worry about spending).",
        ru: "➡️ Глагол, который следует за предлогом, принимает форму -ING (например, worry about spending).",
        uz: "➡️ Predlogdan keyin kelgan fe'l -ING shaklini oladi (masalan, worry about spending)."
      }
    ]
  },
  {
    id: 6,
    title: "Language Focus: Practice",
    duration: "7 minutes",
    content: [
      {
        type: 'heading',
        label: "Stage Title",
        en: "Language Focus: Practice",
        ru: "Языковой фокус: Практика",
        uz: "Tilga E'tibor: Amaliyot"
      },
      {
        type: 'text',
        label: "Task 1: Completion",
        en: "9a (p. 91): Complete the Verbs and Prepositions table.",
        ru: "9a (с. 91): Заполните таблицу «Глаголы и предлоги».",
        uz: "9a (91-sahifa): Fe'llar va Predloglar jadvalini to'ldiring."
      },
      {
        type: 'text',
        label: "Task 2: Form",
        en: "8a (p. 91): Complete sentences 1-4. Remember to use the correct form of the verb (tense/structure)!",
        ru: "8a (с. 91): Заполните предложения 1-4. Не забудьте использовать правильную форму глагола (время/структура)!",
        uz: "8a (91-sahifa): 1-4-gaplarni to'ldiring. Fe'lning to'g'ri shaklidan (zamon/tuzilish) foydalanishni unutmang!"
      },
      {
        type: 'note',
        label: "Key Verbs",
        en: "believe, belong, consist, depend, dream, happen, think, work.",
        ru: "believe, belong, consist, depend, dream, happen, think, work.",
        uz: "believe, belong, consist, depend, dream, happen, think, work."
      }
    ]
  },
  {
    id: 7,
    title: "Production & Wrap-up",
    duration: "3 minutes",
    content: [
      {
        type: 'heading',
        label: "Stage Title",
        en: "Production & Wrap-up",
        ru: "Продуктивное использование и Завершение",
        uz: "Chiqish va Yakunlash"
      },
      {
        type: 'text',
        label: "Freer Practice",
        en: "10a (p. 91): Work with a new partner. Use the questions to practice asking and answering using the verbs + prepositions.",
        ru: "10a (с. 91): Работайте с новым партнером. Используйте вопросы для отработки задавания вопросов и ответов с использованием глаголов + предлогов.",
        uz: "10a (91-sahifa): Yangi juftlik bilan ishlang. Fe'llar + predloglardan foydalangan holda savol-javob qilishni mashq qilish uchun savollardan foydalaning."
      },
      {
        type: 'text',
        label: "Review",
        en: "Quick check: Name one verb + preposition combination you learned today!",
        ru: "Быстрая проверка: Назовите одно сочетание глагола + предлога, которое вы выучили сегодня!",
        uz: "Tezkor tekshiruv: Bugun o'rgangan bitta fe'l + predlog birikmasini ayting!"
      },
      {
        type: 'note',
        label: "Homework",
        en: "Complete exercises 7a (if unfinished) and 8b for next time.",
        ru: "Выполните упражнения 7a (если не закончили) и 8b к следующему разу.",
        uz: "7a (agar tugallanmagan bo'lsa) va 8b mashqlarini keyingi darsga qadar bajaring."
      }
    ]
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "It all depends _____ the weather.",
    timeLimit: 20,
    options: [
      { id: 'a', text: "in", isCorrect: false },
      { id: 'b', text: "of", isCorrect: false },
      { id: 'c', text: "on", isCorrect: true },
      { id: 'd', text: "at", isCorrect: false },
    ]
  },
  {
    id: 2,
    question: "I don't believe _____ ghosts.",
    timeLimit: 20,
    options: [
      { id: 'a', text: "to", isCorrect: false },
      { id: 'b', text: "in", isCorrect: true },
      { id: 'c', text: "with", isCorrect: false },
      { id: 'd', text: "on", isCorrect: false },
    ]
  },
  {
    id: 3,
    question: "She always worries _____ her exams.",
    timeLimit: 20,
    options: [
      { id: 'a', text: "about", isCorrect: true },
      { id: 'b', text: "for", isCorrect: false },
      { id: 'c', text: "from", isCorrect: false },
      { id: 'd', text: "to", isCorrect: false },
    ]
  },
  {
    id: 4,
    question: "The team consists _____ five players.",
    timeLimit: 20,
    options: [
      { id: 'a', text: "in", isCorrect: false },
      { id: 'b', text: "at", isCorrect: false },
      { id: 'c', text: "with", isCorrect: false },
      { id: 'd', text: "of", isCorrect: true },
    ]
  },
  {
    id: 5,
    question: "After a preposition, the verb must end in:",
    timeLimit: 30,
    options: [
      { id: 'a', text: "-ing", isCorrect: true },
      { id: 'b', text: "-ed", isCorrect: false },
      { id: 'c', text: "-s", isCorrect: false },
      { id: 'd', text: "base form", isCorrect: false },
    ]
  }
];

export const TBL_LESSON_PLAN: LessonPlanSection[] = [
  {
    time: "00:00 - 02:00",
    stage: "1. Lead-in (Warm-up)",
    interaction: "T-S (Teacher to Student)",
    procedure: "Project Slide 1. Point to the pictures on p.90. Ask class: 'What do these people have in common?' (Social media/phones). Elicit 'scrolling', 'checking updates'. State the aim: learning verbs + prepositions for this topic."
  },
  {
    time: "02:00 - 07:00",
    stage: "2. Pre-Task (Priming)",
    interaction: "S (Individual) -> Pairs",
    procedure: "Move to Slide 2. Direct attention to Text 2a (p.90). Ask students to fill gaps individually with 'worry', 'depend', 'consist', 'work'. Check answers quickly verbally. Introduce the 'Task': Writing an email to Ilaria (freelancer with time mgmt issues)."
  },
  {
    time: "07:00 - 14:00",
    stage: "3. The Task (Performance)",
    interaction: "S-S (Pairs)",
    procedure: "Slide 3. Put students in pairs. Set timer for 7 mins. Challenge: 'Write an email with 3 clear tips for Ilaria.' MONITORING: Teacher walks around. DO NOT correct grammar yet. Note down good usage and errors (specifically verb+prep) on a notepad."
  },
  {
    time: "14:00 - 17:00",
    stage: "4. Planning (Rehearsal)",
    interaction: "S-S (Pairs)",
    procedure: "Slide 4. Ask pairs to stop writing. Tell them to choose their BEST tip to share with the class. Give them 3 mins to practice reading it out loud to each other to check for flow."
  },
  {
    time: "17:00 - 22:00",
    stage: "5. Reporting (Exposure)",
    interaction: "S-Class / T-Board",
    procedure: "Slide 4 cont. Ask one student from each pair to read their tip. TEACHER ACTION: As they speak, write 3-4 interesting sentences they say on the whiteboard. Ensure some contain verbs+prepositions (e.g., 'It depends on your schedule', 'Don't worry about likes')."
  },
  {
    time: "22:00 - 27:00",
    stage: "6. Language Focus (Analysis)",
    interaction: "T-S (Inductive)",
    procedure: "Slide 5. Draw attention to the sentences on the board. Underline the verbs (depend, worry). Ask: 'What small word comes next?' (on, about). Ask: 'Can we say depend AT? depend TO?' (No). Establish the rule: These verbs are married to specific prepositions. Refer to Vocab Focus p.91."
  },
  {
    time: "27:00 - 34:00",
    stage: "7. Controlled Practice",
    interaction: "Individual -> T-S",
    procedure: "Slide 6. Exercise 9a (p.91): Complete the table. Exercise 8a: Complete sentences. Drill pronunciation of the pairs: 'Belief IN', 'Depend ON'. Correct the form: Prep + ING (e.g., 'worry about wasting time')."
  },
  {
    time: "34:00 - 40:00",
    stage: "8. Freer Practice (Production)",
    interaction: "S-S (New Partners)",
    procedure: "Slide 7. Swap partners. Exercise 10a. Students ask and answer questions using the target language. 'What do you worry about?' 'Who do you depend on?'. Monitor and do hot correction."
  },
  {
    time: "40:00 - 45:00",
    stage: "9. Feedback & Reflection",
    interaction: "T-S",
    procedure: "Wrap up. Ask 3 students to tell the class one interesting thing their partner said using a verb+preposition. Assign Homework (7a, 8b)."
  }
];
