'use client';

import { useMemo, useState } from 'react';

const box =
  'w-full rounded-lg border border-line p-3 text-sm focus:outline-none focus:ring-2 focus:ring-brand/30';
const stat = 'rounded-lg bg-surface px-4 py-3 text-center';

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="btn-ghost"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* clipboard unavailable */
        }
      }}
    >
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

function WordCounter() {
  const [text, setText] = useState('');
  const s = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const sentences = text.trim() ? (text.match(/[.!?]+/g) || []).length || 1 : 0;
    const paragraphs = text.trim() ? text.split(/\n+/).filter(Boolean).length : 0;
    const reading = Math.max(0, Math.ceil(words / 200));
    return { words, chars, sentences, paragraphs, reading };
  }, [text]);
  return (
    <div>
      <textarea className={`${box} h-48`} placeholder="Type or paste your text…" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
        <div className={stat}><div className="text-xl font-semibold text-ink">{s.words}</div><div className="text-xs text-muted">Words</div></div>
        <div className={stat}><div className="text-xl font-semibold text-ink">{s.chars}</div><div className="text-xs text-muted">Characters</div></div>
        <div className={stat}><div className="text-xl font-semibold text-ink">{s.sentences}</div><div className="text-xs text-muted">Sentences</div></div>
        <div className={stat}><div className="text-xl font-semibold text-ink">{s.paragraphs}</div><div className="text-xs text-muted">Paragraphs</div></div>
        <div className={stat}><div className="text-xl font-semibold text-ink">{s.reading}m</div><div className="text-xs text-muted">Read time</div></div>
      </div>
    </div>
  );
}

function CharacterCounter() {
  const [text, setText] = useState('');
  const withSpaces = text.length;
  const withoutSpaces = text.replace(/\s/g, '').length;
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return (
    <div>
      <textarea className={`${box} h-48`} placeholder="Type or paste your text…" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className={stat}><div className="text-xl font-semibold text-ink">{withSpaces}</div><div className="text-xs text-muted">With spaces</div></div>
        <div className={stat}><div className="text-xl font-semibold text-ink">{withoutSpaces}</div><div className="text-xs text-muted">Without spaces</div></div>
        <div className={stat}><div className="text-xl font-semibold text-ink">{words}</div><div className="text-xs text-muted">Words</div></div>
      </div>
    </div>
  );
}

function CaseConverter() {
  const [text, setText] = useState('');
  const title = (str: string) => str.replace(/\w\S*/g, (w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase());
  const sentence = (str: string) => str.toLowerCase().replace(/(^\s*\w|[.!?]\s*\w)/g, (c) => c.toUpperCase());
  const actions: [string, () => void][] = [
    ['UPPERCASE', () => setText((t) => t.toUpperCase())],
    ['lowercase', () => setText((t) => t.toLowerCase())],
    ['Title Case', () => setText((t) => title(t))],
    ['Sentence case', () => setText((t) => sentence(t))],
  ];
  return (
    <div>
      <textarea className={`${box} h-40`} placeholder="Type or paste your text…" value={text} onChange={(e) => setText(e.target.value)} />
      <div className="mt-4 flex flex-wrap gap-2">
        {actions.map(([label, fn]) => (
          <button key={label} type="button" className="btn-ghost" onClick={fn}>{label}</button>
        ))}
        <CopyButton value={text} />
      </div>
    </div>
  );
}

function JsonFormatter() {
  const [text, setText] = useState('');
  const [error, setError] = useState('');
  const format = (minify = false) => {
    try {
      const parsed = JSON.parse(text);
      setText(JSON.stringify(parsed, null, minify ? 0 : 2));
      setError('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Invalid JSON');
    }
  };
  return (
    <div>
      <textarea className={`${box} h-56 font-mono`} placeholder='{"hello":"world"}' value={text} onChange={(e) => setText(e.target.value)} />
      {error && <p className="mt-2 text-sm text-red-600">⚠ {error}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn-primary" onClick={() => format(false)}>Format</button>
        <button type="button" className="btn-ghost" onClick={() => format(true)}>Minify</button>
        <CopyButton value={text} />
      </div>
    </div>
  );
}

function PasswordGenerator() {
  const [length, setLength] = useState(16);
  const [num, setNum] = useState(true);
  const [sym, setSym] = useState(true);
  const [upper, setUpper] = useState(true);
  const [pwd, setPwd] = useState('');
  const generate = () => {
    let chars = 'abcdefghijklmnopqrstuvwxyz';
    if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (num) chars += '0123456789';
    if (sym) chars += '!@#$%^&*()-_=+[]{};:,.?';
    const arr = new Uint32Array(length);
    crypto.getRandomValues(arr);
    setPwd(Array.from(arr, (n) => chars[n % chars.length]).join(''));
  };
  return (
    <div>
      <div className="flex items-center gap-2">
        <input readOnly value={pwd} placeholder="Click Generate" className={`${box} font-mono`} />
        <CopyButton value={pwd} />
      </div>
      <div className="mt-4 space-y-3">
        <label className="flex items-center justify-between text-sm">
          <span>Length: {length}</span>
          <input type="range" min={8} max={64} value={length} onChange={(e) => setLength(Number(e.target.value))} />
        </label>
        <div className="flex flex-wrap gap-4 text-sm">
          <label className="flex items-center gap-2"><input type="checkbox" checked={upper} onChange={(e) => setUpper(e.target.checked)} /> Uppercase</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={num} onChange={(e) => setNum(e.target.checked)} /> Numbers</label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={sym} onChange={(e) => setSym(e.target.checked)} /> Symbols</label>
        </div>
        <button type="button" className="btn-primary" onClick={generate}>Generate</button>
      </div>
    </div>
  );
}

function MarkdownConverter() {
  const [text, setText] = useState('');
  const html = useMemo(() => {
    let h = text
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`(.+?)`/g, '<code>$1</code>')
      .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
      .replace(/^- (.*)$/gm, '<li>$1</li>');
    h = h.replace(/(<li>[\s\S]*<\/li>)/, '<ul>$1</ul>');
    return h.replace(/\n{2,}/g, '</p><p>').replace(/^(?!<[hul])/gm, '');
  }, [text]);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <textarea className={`${box} h-64 font-mono`} placeholder="# Hello\n\n**Bold** and *italic*" value={text} onChange={(e) => setText(e.target.value)} />
      <div>
        <div className="prose-tn h-64 overflow-auto rounded-lg border border-line p-3" dangerouslySetInnerHTML={{ __html: html }} />
        <div className="mt-2"><CopyButton value={html} /></div>
      </div>
    </div>
  );
}

function QrGenerator() {
  const [text, setText] = useState('');
  const src = text ? `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(text)}` : '';
  return (
    <div>
      <input className={box} placeholder="Enter a URL or text…" value={text} onChange={(e) => setText(e.target.value)} />
      {src && (
        <div className="mt-4 flex flex-col items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="Generated QR code" width={240} height={240} className="rounded-lg border border-line" />
          <a href={src} download="qrcode.png" className="btn-ghost">Download PNG</a>
        </div>
      )}
    </div>
  );
}

type Line = { desc: string; qty: number; price: number };
function InvoiceGenerator() {
  const [biz, setBiz] = useState('Your Business');
  const [client, setClient] = useState('Client Name');
  const [lines, setLines] = useState<Line[]>([{ desc: 'Service', qty: 1, price: 100 }]);
  const total = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const update = (i: number, patch: Partial<Line>) => setLines((ls) => ls.map((l, idx) => (idx === i ? { ...l, ...patch } : l)));
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <input className={box} value={biz} onChange={(e) => setBiz(e.target.value)} placeholder="Your business" />
        <input className={box} value={client} onChange={(e) => setClient(e.target.value)} placeholder="Client name" />
      </div>
      <div className="mt-4 space-y-2">
        {lines.map((l, i) => (
          <div key={i} className="grid grid-cols-[1fr_70px_90px] gap-2">
            <input className={box} value={l.desc} onChange={(e) => update(i, { desc: e.target.value })} placeholder="Description" />
            <input className={box} type="number" value={l.qty} onChange={(e) => update(i, { qty: Number(e.target.value) })} />
            <input className={box} type="number" value={l.price} onChange={(e) => update(i, { price: Number(e.target.value) })} />
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" className="btn-ghost" onClick={() => setLines((ls) => [...ls, { desc: '', qty: 1, price: 0 }])}>+ Add line</button>
        <button type="button" className="btn-ghost" onClick={() => window.print()}>Print / Save PDF</button>
      </div>
      <div className="mt-6 rounded-card border border-line p-5">
        <div className="flex justify-between text-sm"><span className="font-semibold text-ink">{biz}</span><span className="text-muted">Invoice</span></div>
        <p className="mt-1 text-sm text-muted">Billed to: {client}</p>
        <table className="mt-4 w-full text-sm">
          <tbody>
            {lines.map((l, i) => (
              <tr key={i} className="border-t border-line"><td className="py-2">{l.desc}</td><td className="py-2 text-right text-muted">{l.qty} × ${l.price}</td><td className="py-2 text-right">${l.qty * l.price}</td></tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-right text-lg font-semibold text-ink">Total: ${total.toFixed(2)}</p>
      </div>
    </div>
  );
}

function ResumeObjectiveGenerator() {
  const [role, setRole] = useState('');
  const [years, setYears] = useState('');
  const [skills, setSkills] = useState('');
  const out =
    role || skills
      ? `Motivated ${role || 'professional'}${years ? ` with ${years} years of experience` : ''} seeking to leverage ${skills || 'strong skills'} to deliver measurable results. Eager to contribute to a forward-thinking team and grow within a challenging role.`
      : '';
  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3">
        <input className={box} placeholder="Target role" value={role} onChange={(e) => setRole(e.target.value)} />
        <input className={box} placeholder="Years of experience" value={years} onChange={(e) => setYears(e.target.value)} />
        <input className={box} placeholder="Top skills" value={skills} onChange={(e) => setSkills(e.target.value)} />
      </div>
      {out && (
        <div className="mt-4">
          <p className="rounded-lg bg-surface p-4 text-sm text-body">{out}</p>
          <div className="mt-2"><CopyButton value={out} /></div>
        </div>
      )}
    </div>
  );
}

type Subj = { name: string; hours: number };
function StudyScheduleGenerator() {
  const [subjects, setSubjects] = useState<Subj[]>([{ name: 'Math', hours: 2 }]);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const plan = days.map((d, i) => subjects[i % subjects.length]).map((s, i) => `${days[i]}: ${s.name} (${s.hours}h)`);
  const update = (i: number, patch: Partial<Subj>) => setSubjects((ss) => ss.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  return (
    <div>
      <div className="space-y-2">
        {subjects.map((s, i) => (
          <div key={i} className="grid grid-cols-[1fr_90px] gap-2">
            <input className={box} value={s.name} onChange={(e) => update(i, { name: e.target.value })} placeholder="Subject" />
            <input className={box} type="number" value={s.hours} onChange={(e) => update(i, { hours: Number(e.target.value) })} />
          </div>
        ))}
      </div>
      <button type="button" className="btn-ghost mt-3" onClick={() => setSubjects((ss) => [...ss, { name: '', hours: 1 }])}>+ Add subject</button>
      <div className="mt-4 rounded-lg bg-surface p-4 text-sm">
        {plan.map((line) => (<div key={line}>{line}</div>))}
      </div>
      <div className="mt-2"><CopyButton value={plan.join('\n')} /></div>
    </div>
  );
}

const registry: Record<string, () => JSX.Element> = {
  'word-counter': WordCounter,
  'character-counter': CharacterCounter,
  'case-converter': CaseConverter,
  'json-formatter': JsonFormatter,
  'password-generator': PasswordGenerator,
  'markdown-converter': MarkdownConverter,
  'qr-generator': QrGenerator,
  'invoice-generator': InvoiceGenerator,
  'resume-objective-generator': ResumeObjectiveGenerator,
  'study-schedule-generator': StudyScheduleGenerator,
};

export function ToolRunner({ slug }: { slug: string }) {
  const Comp = registry[slug];
  if (!Comp) {
    return <p className="rounded-lg bg-surface p-4 text-sm text-muted">This tool is coming soon.</p>;
  }
  return (
    <div className="rounded-card border border-line p-5">
      <Comp />
    </div>
  );
}
