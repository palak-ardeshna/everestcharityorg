export type Tool = {
  slug: string;
  name: string;
  group: 'Writing' | 'Developer' | 'Generators' | 'Productivity';
  tagline: string;
  excerpt: string;
  guide: string[];
  features: string[];
  faq: { q: string; a: string }[];
  related: string[]; // tool slugs
  relatedArticles: string[];
  implemented: boolean; // whether an interactive UI ships now
};

export const tools: Tool[] = [
  {
    slug: 'word-counter',
    name: 'Word Counter',
    group: 'Writing',
    tagline: 'Count words, characters, sentences, and reading time instantly.',
    excerpt: 'Paste your text and get an instant word, character, and sentence count.',
    guide: [
      'Paste or type your text into the box. The counts update instantly as you type — no button to press, nothing to upload.',
      'Use the word count to hit length targets for essays, articles, or social posts, and the reading-time estimate to gauge how long your content takes to read.',
    ],
    features: ['Live word and character count', 'Sentence and paragraph count', 'Estimated reading time', 'Runs fully in your browser — your text never leaves your device'],
    faq: [
      { q: 'Is my text stored anywhere?', a: 'No. The Word Counter runs entirely in your browser. Nothing is uploaded or saved.' },
      { q: 'How is reading time calculated?', a: 'Based on an average reading speed of about 200 words per minute.' },
      { q: 'Is there a word limit?', a: 'No, you can paste as much text as you like.' },
    ],
    related: ['character-counter', 'case-converter'],
    relatedArticles: ['how-to-write-a-resume-2026'],
    implemented: true,
  },
  {
    slug: 'character-counter',
    name: 'Character Counter',
    group: 'Writing',
    tagline: 'Count characters with and without spaces for any limit.',
    excerpt: 'Perfect for tweets, meta descriptions, and bios with strict limits.',
    guide: [
      'Type or paste your text to see a live character count, with and without spaces.',
      'Use it to stay within platform limits — tweets, meta descriptions, SMS, and bios all have character caps.',
    ],
    features: ['Characters with and without spaces', 'Live updates', 'Word count included', 'Private — runs in your browser'],
    faq: [
      { q: 'Does it count spaces?', a: 'It shows both totals: with spaces and without spaces.' },
      { q: 'Is it free?', a: 'Yes, completely free with no signup.' },
      { q: 'Good for meta descriptions?', a: 'Yes — aim for around 155 characters for meta descriptions.' },
    ],
    related: ['word-counter', 'case-converter'],
    relatedArticles: [],
    implemented: true,
  },
  {
    slug: 'case-converter',
    name: 'Case Converter',
    group: 'Writing',
    tagline: 'Convert text to UPPERCASE, lowercase, Title Case, and more.',
    excerpt: 'Instantly switch text between common letter cases.',
    guide: [
      'Paste your text, then click a case option to transform it instantly.',
      'Supports UPPERCASE, lowercase, Title Case, Sentence case, and toggle case — copy the result with one click.',
    ],
    features: ['UPPERCASE, lowercase, Title Case, Sentence case', 'One-click copy', 'Instant conversion', 'Private and free'],
    faq: [
      { q: 'What is Title Case?', a: 'Title Case capitalizes the first letter of each word — useful for headlines.' },
      { q: 'Is it free?', a: 'Yes, with no signup.' },
      { q: 'Does it work offline?', a: 'Once loaded, it runs entirely in your browser.' },
    ],
    related: ['word-counter', 'character-counter'],
    relatedArticles: [],
    implemented: true,
  },
  {
    slug: 'json-formatter',
    name: 'JSON Formatter',
    group: 'Developer',
    tagline: 'Format, validate, and beautify JSON instantly.',
    excerpt: 'Paste messy JSON and get clean, indented, validated output.',
    guide: [
      'Paste your JSON and click Format. Valid JSON is beautified with clean indentation; invalid JSON shows a clear error message.',
      'Use Minify to compress JSON to a single line for production use.',
    ],
    features: ['Format and beautify JSON', 'Validate with error messages', 'Minify option', 'Runs in your browser — data stays private'],
    faq: [
      { q: 'Is my JSON sent to a server?', a: 'No. Formatting and validation happen entirely in your browser.' },
      { q: 'What if my JSON is invalid?', a: 'You will see an error message describing the problem.' },
      { q: 'Is there a size limit?', a: 'Very large files may slow your browser, but there is no hard limit.' },
    ],
    related: ['markdown-converter'],
    relatedArticles: [],
    implemented: true,
  },
  {
    slug: 'password-generator',
    name: 'Password Generator',
    group: 'Generators',
    tagline: 'Generate strong, random passwords instantly.',
    excerpt: 'Create secure passwords with custom length and character sets.',
    guide: [
      'Choose your length and which character types to include, then generate a strong, random password.',
      'Copy it with one click. Passwords are generated locally and never transmitted.',
    ],
    features: ['Custom length (8–64)', 'Include numbers, symbols, and cases', 'One-click copy', 'Generated locally — never sent anywhere'],
    faq: [
      { q: 'Are the passwords stored?', a: 'No. They are generated in your browser and never saved or transmitted.' },
      { q: 'What makes a strong password?', a: 'Length and variety. Use 16+ characters with mixed types.' },
      { q: 'Is it free?', a: 'Yes, with no signup.' },
    ],
    related: ['qr-generator'],
    relatedArticles: [],
    implemented: true,
  },
  {
    slug: 'markdown-converter',
    name: 'Markdown Converter',
    group: 'Developer',
    tagline: 'Convert Markdown to clean HTML.',
    excerpt: 'Write Markdown, get HTML you can paste anywhere.',
    guide: [
      'Type or paste Markdown and see the converted HTML instantly.',
      'Supports headings, bold, italics, links, lists, and code — copy the HTML output with one click.',
    ],
    features: ['Live Markdown to HTML', 'Supports common syntax', 'Copy HTML output', 'Private and free'],
    faq: [
      { q: 'Which Markdown features are supported?', a: 'Headings, bold, italic, links, lists, blockquotes, and inline code.' },
      { q: 'Is it free?', a: 'Yes, no signup required.' },
      { q: 'Is my content private?', a: 'Yes, conversion happens in your browser.' },
    ],
    related: ['json-formatter'],
    relatedArticles: [],
    implemented: true,
  },
  {
    slug: 'qr-generator',
    name: 'QR Code Generator',
    group: 'Generators',
    tagline: 'Turn any link or text into a QR code.',
    excerpt: 'Generate a downloadable QR code for URLs, text, and more.',
    guide: [
      'Enter a URL or text and a QR code is generated instantly.',
      'Download the QR code as an image to print or share.',
    ],
    features: ['Instant QR generation', 'Works for URLs and text', 'Downloadable image', 'Free, no signup'],
    faq: [
      { q: 'Is it free?', a: 'Yes, completely free.' },
      { q: 'Can I use it commercially?', a: 'Yes, the QR codes you generate are yours to use.' },
      { q: 'Does the QR code expire?', a: 'No, static QR codes never expire.' },
    ],
    related: ['password-generator'],
    relatedArticles: [],
    implemented: true,
  },
  {
    slug: 'invoice-generator',
    name: 'Invoice Generator',
    group: 'Generators',
    tagline: 'Create and download a professional invoice in minutes.',
    excerpt: 'Fill in your details and download a clean invoice — no signup.',
    guide: [
      'Enter your business details, client details, and line items.',
      'The total calculates automatically. Download or print your invoice as a PDF.',
    ],
    features: ['Auto-calculated totals', 'Add multiple line items', 'Print or save as PDF', 'No signup required'],
    faq: [
      { q: 'Is it free?', a: 'Yes, completely free.' },
      { q: 'Is my data saved?', a: 'No, everything stays in your browser.' },
      { q: 'Can I add my logo?', a: 'The downloadable Invoice Template supports logos.' },
    ],
    related: ['qr-generator'],
    relatedArticles: ['how-to-create-an-invoice'],
    implemented: true,
  },
  {
    slug: 'resume-objective-generator',
    name: 'Resume Objective Generator',
    group: 'Generators',
    tagline: 'Generate a tailored resume objective in seconds.',
    excerpt: 'Answer a few prompts and get a polished resume objective.',
    guide: [
      'Enter your role, years of experience, and key skills.',
      'A tailored resume objective is generated that you can copy straight into your resume.',
    ],
    features: ['Role-specific objectives', 'Editable output', 'One-click copy', 'Free, no signup'],
    faq: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Should I use an objective or a summary?', a: 'Objectives suit students and career changers; summaries suit experienced candidates.' },
      { q: 'Can I edit the result?', a: 'Yes, always personalize it before using.' },
    ],
    related: ['invoice-generator'],
    relatedArticles: ['how-to-write-a-resume-2026'],
    implemented: true,
  },
  {
    slug: 'study-schedule-generator',
    name: 'Study Schedule Generator',
    group: 'Productivity',
    tagline: 'Build a study schedule from your subjects and available time.',
    excerpt: 'Enter your subjects and hours to get a balanced study plan.',
    guide: [
      'List your subjects and how many hours you can study per day.',
      'A balanced schedule is generated that you can copy into the Study Planner Template.',
    ],
    features: ['Balanced subject distribution', 'Based on your available time', 'Copy to clipboard', 'Free, no signup'],
    faq: [
      { q: 'Is it free?', a: 'Yes.' },
      { q: 'Can I use it with the Study Planner?', a: 'Yes — generate here, then paste into the Study Planner Template.' },
      { q: 'How many subjects can I add?', a: 'As many as you need.' },
    ],
    related: ['word-counter'],
    relatedArticles: ['how-to-make-a-study-plan'],
    implemented: true,
  },
];

export function getTool(slug: string) {
  return tools.find((t) => t.slug === slug);
}
