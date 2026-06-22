export type Section = { heading: string; body: string[] };

export type Article = {
  slug: string;
  title: string;
  category: 'productivity' | 'study-skills' | 'career-growth' | 'business-systems' | 'ai-productivity';
  categoryLabel: string;
  excerpt: string;
  author: string;
  date: string; // ISO
  readingMinutes: number;
  intro: string[];
  sections: Section[];
  keyTakeaways: string[];
  faq: { q: string; a: string }[];
  relatedTemplates: string[];
  relatedTools: string[];
  relatedArticles: string[];
};

export const articles: Article[] = [
  {
    slug: 'how-to-build-a-daily-routine',
    title: 'How to Build a Daily Routine That Actually Sticks',
    category: 'productivity',
    categoryLabel: 'Productivity',
    excerpt: 'A practical, step-by-step guide to designing a daily routine you will actually follow — without burning out.',
    author: 'The TemplateNest Team',
    date: '2026-01-12',
    readingMinutes: 8,
    intro: [
      'Most daily routines fail not because people lack discipline, but because the routine was never designed to fit a real life. We borrow someone else’s 5 a.m. miracle morning, try to do everything at once, and quit within a week.',
      'A routine that sticks is built differently. It starts small, anchors to things you already do, and leaves room for the unexpected. In this guide you’ll learn a repeatable framework for designing a daily routine you’ll actually keep — plus the free templates to track it.',
    ],
    sections: [
      {
        heading: 'Why most daily routines fail',
        body: [
          'The number one mistake is trying to change too much at once. When you stack five new habits on day one, any single failure feels like the whole routine collapsing, so you abandon all of it.',
          'The second mistake is copying routines that don’t match your life. A routine optimized for a single founder won’t fit a parent of three or a full-time student. Your routine has to respect your real constraints: when you have energy, when you’re free, and what actually matters to you.',
        ],
      },
      {
        heading: 'Start with anchors, not willpower',
        body: [
          'An anchor is something you already do reliably every day — making coffee, commuting, brushing your teeth. The trick is to attach a new habit to an existing anchor: “After I pour my morning coffee, I write my top three priorities.”',
          'Anchoring removes the hardest part of any habit: remembering and deciding to do it. The cue is already built into your day. Pick one anchor and one habit to start.',
        ],
      },
      {
        heading: 'Design your three daily blocks',
        body: [
          'Rather than scheduling every minute, divide your day into three broad blocks: a morning block for your most important work, an afternoon block for meetings and shallow tasks, and an evening block for recovery and review.',
          'Protect your highest-energy block for the work that matters most. For most people that’s the morning, but if you’re sharper at night, build around that. The goal is to match your most demanding work to your peak energy.',
          'Use a time-blocking system to make these blocks visible. Our free Time Blocking and Daily Planner templates make this a two-minute habit.',
        ],
      },
      {
        heading: 'Plan the night before',
        body: [
          'Decision fatigue is real. If you wake up and ask “what should I do today?” you’ve already lost. Spend five minutes each evening writing tomorrow’s top three priorities.',
          'This single habit does more for consistency than any productivity app. You wake up with a plan, not a blank page.',
        ],
      },
      {
        heading: 'Track it and review weekly',
        body: [
          'What gets tracked gets done. Use a simple habit tracker to mark each day you follow your routine. The visual streak becomes its own motivation.',
          'Then run a five-minute weekly review: what worked, what didn’t, and what one change you’ll make next week. Routines aren’t set once — they’re refined continuously.',
        ],
      },
    ],
    keyTakeaways: [
      'Change one thing at a time — start with a single habit.',
      'Anchor new habits to things you already do daily.',
      'Divide your day into three energy-matched blocks.',
      'Plan tomorrow the night before to beat decision fatigue.',
      'Track your routine and review it weekly.',
    ],
    faq: [
      { q: 'How long does it take to build a routine?', a: 'Research suggests anywhere from 18 to 254 days depending on the habit. Focus on consistency over speed — small daily wins compound.' },
      { q: 'What if I miss a day?', a: 'Missing one day has almost no impact. The rule is simple: never miss twice in a row.' },
      { q: 'Should I plan my whole day minute by minute?', a: 'No. Over-scheduling backfires. Use broad energy blocks and protect your top three priorities instead.' },
    ],
    relatedTemplates: ['daily-planner-template', 'habit-tracker-template', 'weekly-planner-template'],
    relatedTools: [],
    relatedArticles: ['time-blocking-101', 'how-to-make-a-study-plan'],
  },
  {
    slug: 'time-blocking-101',
    title: 'Time Blocking 101: A Complete Beginner’s Guide',
    category: 'productivity',
    categoryLabel: 'Productivity',
    excerpt: 'Learn how to use time blocking to protect deep work, beat distraction, and finally control your calendar.',
    author: 'The TemplateNest Team',
    date: '2026-01-15',
    readingMinutes: 7,
    intro: [
      'Your to-do list tells you what to do. Your calendar tells you when. Time blocking connects the two — and it’s one of the most effective productivity methods ever studied.',
      'In this guide you’ll learn what time blocking is, why it works, and exactly how to start today with a free template.',
    ],
    sections: [
      {
        heading: 'What is time blocking?',
        body: [
          'Time blocking is the practice of dividing your day into blocks of time, each dedicated to a specific task or type of work. Instead of a reactive to-do list, you decide in advance when each task happens.',
          'It turns vague intentions (“I’ll get to that today”) into concrete commitments (“I’ll write from 9 to 11”).',
        ],
      },
      {
        heading: 'Why time blocking works',
        body: [
          'Time blocking forces you to confront how much time you actually have. Most people dramatically overestimate their available hours; blocking reveals the truth and forces prioritization.',
          'It also reduces context switching — the hidden tax that can cost you up to 40% of productive time. When a block is dedicated to one task, you stop bouncing between unrelated work.',
        ],
      },
      {
        heading: 'How to start time blocking',
        body: [
          'List your tasks and estimate how long each takes. Be honest — most people underestimate by half.',
          'Block your most important work during your peak energy hours. Batch similar shallow tasks (email, admin) into a single block.',
          'Leave buffer blocks between tasks for overruns and breaks. A schedule with no slack breaks the moment anything runs long.',
        ],
      },
      {
        heading: 'Common mistakes to avoid',
        body: [
          'Over-scheduling is the biggest pitfall. If every minute is blocked, the first delay derails the whole day. Aim to block 60–70% of your time.',
          'Don’t forget to block recovery. Breaks aren’t wasted time — they’re what make the focused blocks sustainable.',
        ],
      },
    ],
    keyTakeaways: [
      'Time blocking assigns each task a specific time on your calendar.',
      'It reduces context switching and forces realistic prioritization.',
      'Block deep work during peak energy and batch shallow tasks.',
      'Only block 60–70% of your day — leave buffers.',
    ],
    faq: [
      { q: 'What’s the difference between time blocking and a to-do list?', a: 'A to-do list is what; time blocking is when. Combine both for best results.' },
      { q: 'What if something interrupts my block?', a: 'Use buffer blocks to absorb overruns, and reschedule the displaced block rather than abandoning it.' },
      { q: 'How long should a block be?', a: 'Most people work well in 60–90 minute focused blocks followed by a short break.' },
    ],
    relatedTemplates: ['daily-planner-template', 'weekly-planner-template'],
    relatedTools: [],
    relatedArticles: ['how-to-build-a-daily-routine'],
  },
  {
    slug: 'how-to-make-a-study-plan',
    title: 'How to Make a Study Plan That Works',
    category: 'study-skills',
    categoryLabel: 'Study Skills',
    excerpt: 'A step-by-step framework for building a realistic study plan that improves grades and reduces stress.',
    author: 'The TemplateNest Team',
    date: '2026-01-18',
    readingMinutes: 8,
    intro: [
      'A good study plan is the difference between calm, confident exam prep and last-minute panic. Yet most students either don’t have a plan or build one so ambitious it collapses in week one.',
      'This guide walks you through a realistic, proven framework for building a study plan that fits your life — and the free tools and templates to make it effortless.',
    ],
    sections: [
      {
        heading: 'Step 1: Audit your time honestly',
        body: [
          'Before scheduling anything, map out the time you actually have. Account for classes, work, commuting, sleep, and downtime. What’s left is your real study budget.',
          'Use our free Study Schedule Generator to turn your available hours and subjects into a balanced starting plan in seconds.',
        ],
      },
      {
        heading: 'Step 2: Prioritize by weight and weakness',
        body: [
          'Not all subjects deserve equal time. Give more hours to subjects that are heavily weighted in your grade and to topics you find difficult.',
          'A common mistake is over-studying what you already know because it feels comfortable. Lean into your weak areas — that’s where the biggest gains live.',
        ],
      },
      {
        heading: 'Step 3: Use active recall and spaced repetition',
        body: [
          'Rereading notes feels productive but is one of the least effective methods. Instead, test yourself — close the book and try to recall the material. This is active recall.',
          'Then space your reviews over days and weeks rather than cramming. Spaced repetition dramatically improves long-term retention.',
        ],
      },
      {
        heading: 'Step 4: Schedule with a planner',
        body: [
          'Translate your priorities into concrete sessions on a calendar. Our free Study Planner and Exam Planner templates make this simple, and the Assignment Tracker keeps deadlines visible.',
          'Schedule backward from your exam dates so you finish each subject with time to spare for review.',
        ],
      },
      {
        heading: 'Step 5: Review and adjust weekly',
        body: [
          'No plan survives contact with reality. Each week, check what you completed and adjust the next week accordingly. Flexibility is a feature, not a failure.',
        ],
      },
    ],
    keyTakeaways: [
      'Audit your real available time before scheduling.',
      'Prioritize heavily-weighted and difficult subjects.',
      'Use active recall and spaced repetition, not rereading.',
      'Schedule sessions in a planner and work backward from exams.',
      'Review and adjust your plan every week.',
    ],
    faq: [
      { q: 'How many hours a day should I study?', a: 'Quality beats quantity. Two to four focused hours with active recall beats eight hours of passive rereading.' },
      { q: 'When should I start studying for exams?', a: 'Begin three to four weeks ahead so you can use spaced repetition rather than cramming.' },
      { q: 'What’s the best free tool to start?', a: 'Use our Study Schedule Generator to build a balanced plan, then drop it into the Study Planner Template.' },
    ],
    relatedTemplates: ['study-planner-template', 'exam-planner-template', 'assignment-tracker-template'],
    relatedTools: ['study-schedule-generator'],
    relatedArticles: ['how-to-build-a-daily-routine'],
  },
  {
    slug: 'how-to-write-a-resume-2026',
    title: 'How to Write a Resume in 2026 (Step-by-Step)',
    category: 'career-growth',
    categoryLabel: 'Career Growth',
    excerpt: 'A modern, ATS-friendly guide to writing a resume that gets interviews — with free templates and tools.',
    author: 'The TemplateNest Team',
    date: '2026-01-20',
    readingMinutes: 9,
    intro: [
      'Your resume has one job: get you an interview. In 2026, that means passing automated screening systems and impressing a human in under ten seconds.',
      'This step-by-step guide shows you how to write a clean, ATS-friendly resume that does both — and links to free templates and a resume objective generator to speed things up.',
    ],
    sections: [
      {
        heading: 'Choose an ATS-friendly format',
        body: [
          'Most companies use Applicant Tracking Systems (ATS) to screen resumes before a human sees them. Fancy multi-column designs and graphics often confuse these systems and get you filtered out.',
          'Use a clean, single-column layout with standard headings. Our free Resume Template is built to parse correctly in every major ATS.',
        ],
      },
      {
        heading: 'Lead with a strong summary or objective',
        body: [
          'The top third of your resume is prime real estate. Open with a two-to-three line summary (for experienced candidates) or objective (for students and career changers) that states who you are and the value you bring.',
          'Short on time? Our free Resume Objective Generator drafts a tailored objective in seconds — just personalize it before using.',
        ],
      },
      {
        heading: 'Write achievement-focused bullet points',
        body: [
          'Don’t list responsibilities — list achievements. Start each bullet with an action verb and quantify the result wherever possible: “Increased signups 30% by redesigning the onboarding flow.”',
          'Numbers make your impact concrete and memorable. Even rough estimates beat vague claims.',
        ],
      },
      {
        heading: 'Tailor it to each job',
        body: [
          'Mirror the language of the job description. If the posting asks for “project management,” use that exact phrase where it honestly applies. This helps with both ATS keyword matching and human reviewers.',
          'Keep a master resume, then trim and tailor a copy for each application.',
        ],
      },
      {
        heading: 'Keep it to one page (mostly)',
        body: [
          'For students and those with under ten years of experience, one page is ideal. Senior professionals can use two. Never pad — every line should earn its place.',
          'Export to PDF before submitting to lock the formatting, unless the employer requests another format.',
        ],
      },
    ],
    keyTakeaways: [
      'Use a clean, single-column, ATS-friendly layout.',
      'Open with a tailored summary or objective.',
      'Write quantified, achievement-focused bullets.',
      'Mirror keywords from the job description.',
      'Keep it to one page and export as PDF.',
    ],
    faq: [
      { q: 'What is an ATS?', a: 'An Applicant Tracking System scans resumes for keywords and formatting before a recruiter reviews them. Clean formatting helps you pass.' },
      { q: 'Should I include a photo?', a: 'In most regions (US, UK), no. Photos can introduce bias and confuse ATS parsing.' },
      { q: 'Objective or summary?', a: 'Use an objective if you’re a student or changing careers; use a summary if you have relevant experience.' },
    ],
    relatedTemplates: ['resume-template', 'resume-template-for-students', 'cover-letter-template'],
    relatedTools: ['resume-objective-generator'],
    relatedArticles: [],
  },
  {
    slug: 'how-to-create-an-invoice',
    title: 'How to Create an Invoice (Free Template + Tool)',
    category: 'business-systems',
    categoryLabel: 'Business Systems',
    excerpt: 'Everything freelancers and small businesses need to create professional invoices and get paid on time.',
    author: 'The TemplateNest Team',
    date: '2026-01-22',
    readingMinutes: 7,
    intro: [
      'A clear, professional invoice does more than request payment — it builds trust and helps you get paid faster. Yet many freelancers cobble together invoices that confuse clients and delay payment.',
      'This guide covers exactly what to include on an invoice, plus a free template and an online generator to create one in minutes.',
    ],
    sections: [
      {
        heading: 'What every invoice must include',
        body: [
          'A complete invoice includes: your business name and contact details, the client’s details, a unique invoice number, the issue and due dates, an itemized list of services with rates, the total amount due, and accepted payment methods.',
          'Missing any of these is the most common reason invoices get questioned or delayed.',
        ],
      },
      {
        heading: 'Set clear payment terms',
        body: [
          'State your payment terms explicitly — for example, “Net 15” means payment is due within 15 days. Clear terms reduce awkward follow-ups and set expectations up front.',
          'Consider adding a late-payment policy for overdue invoices.',
        ],
      },
      {
        heading: 'Use a template or generator',
        body: [
          'You don’t need accounting software to send a professional invoice. Our free Invoice Template (Docs, Word, PDF) gives you a clean, branded layout, and our online Invoice Generator calculates totals and lets you download a PDF instantly.',
        ],
      },
      {
        heading: 'Number and track your invoices',
        body: [
          'Give each invoice a unique, sequential number (e.g. INV-001). This keeps your records organized and makes tax time far easier.',
          'Track which invoices are sent, paid, and overdue so nothing falls through the cracks.',
        ],
      },
    ],
    keyTakeaways: [
      'Include all required fields: parties, invoice number, dates, items, total.',
      'State clear payment terms like “Net 15.”',
      'Use a free template or generator — no software needed.',
      'Number invoices sequentially and track their status.',
    ],
    faq: [
      { q: 'Do I need accounting software to invoice?', a: 'No. A simple template or our free Invoice Generator is enough to send professional invoices.' },
      { q: 'What does “Net 30” mean?', a: 'It means payment is due within 30 days of the invoice date.' },
      { q: 'How do I get paid faster?', a: 'Send invoices promptly, set short payment terms, and offer convenient payment methods.' },
    ],
    relatedTemplates: ['invoice-template', 'budget-planner-template'],
    relatedTools: ['invoice-generator'],
    relatedArticles: [],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
