import { useEffect, useState } from 'react'

const CATEGORIES = ['Facts', 'Amazing Facts', 'Bhakti', 'Mahadev', 'Hanuman', 'Shayari', 'Motivation']
const LATER = [
  ['AI voice', 'Hindi and English voiceover'],
  ['Video maker', '9:16 MP4 with subtitles and music'],
  ['YouTube SEO', 'Titles, description, hashtags, thumbnail text'],
]
const field = 'mt-1 w-full rounded-lg border border-stone-300 dark:border-indigo-700 bg-white dark:bg-indigo-900 p-3'
const primary = 'w-full rounded-lg bg-orange-600 p-3 font-semibold text-white disabled:opacity-50'

function savedTheme() {
  try { return localStorage.getItem('theme') || 'dark' } catch { return 'dark' }
}

export default function App() {
  const [theme, setTheme] = useState(savedTheme)
  const [page, setPage] = useState('home')
  const [form, setForm] = useState({ category: 'Facts', language: 'Hindi', seconds: 30, topic: '' })
  const [script, setScript] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    try { localStorage.setItem('theme', theme) } catch {}
  }, [theme])

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value })

  async function generate() {
    setBusy(true); setError(''); setCopied(false)
    try {
      const res = await fetch('/api/script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.script) throw new Error(data.error || `Server error (${res.status}). Check your deployment.`)
      setScript(data.script)
    } catch (e) {
      setError(e instanceof TypeError ? 'No connection. Check your internet and try again.' : e.message)
    } finally {
      setBusy(false)
    }
  }

  async function copy() {
    try { await navigator.clipboard.writeText(script); setCopied(true) }
    catch { setError('Copy failed. Long-press the script to copy it.') }
  }

  function download() {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([script], { type: 'text/plain;charset=utf-8' }))
    a.download = 'short-script.txt'
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 dark:bg-indigo-950 dark:text-stone-100">
      <header className="mx-auto flex max-w-xl items-center justify-between p-4">
        <h1 className="text-xl font-extrabold">Amarjeet AI Studio</h1>
        <button className="rounded-lg border border-current px-3 py-1" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
      </header>

      <main className="mx-auto max-w-xl space-y-4 p-4 pb-28">
        {page === 'home' ? (
          <>
            <button onClick={() => setPage('script')} className="w-full rounded-2xl bg-orange-600 p-6 text-left text-white">
              <span className="block text-3xl font-extrabold">Write a Short</span>
              <span>Hindi or English script, 10 to 60 seconds</span>
            </button>
            <h2 className="pt-2 font-semibold">Coming in later steps</h2>
            <ul className="divide-y divide-stone-300 dark:divide-indigo-800">
              {LATER.map(([name, text]) => (
                <li key={name} className="py-3 opacity-70">
                  <span className="block font-semibold">{name}</span>{text}
                </li>
              ))}
            </ul>
          </>
        ) : (
          <>
            <label className="block">Type
              <select className={field} value={form.category} onChange={set('category')}>
                {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label>Language
                <select className={field} value={form.language} onChange={set('language')}>
                  <option>Hindi</option><option>English</option>
                </select>
              </label>
              <label>Length
                <select className={field} value={form.seconds} onChange={set('seconds')}>
                  {[10, 15, 30, 60].map((s) => <option key={s} value={s}>{s} seconds</option>)}
                </select>
              </label>
            </div>
            <label className="block">Topic (optional)
              <input className={field} value={form.topic} onChange={set('topic')} maxLength={200} placeholder="Example: Hanuman ji ki shakti" />
            </label>
            <button className={primary} onClick={generate} disabled={busy}>{busy ? 'Writing…' : 'Generate script'}</button>
            {error && <p role="alert" className="rounded-lg bg-red-100 p-3 text-red-900">{error}</p>}
            {script && (
              <section className="space-y-3">
                <textarea className={field} rows={12} value={script} onChange={(e) => { setScript(e.target.value); setCopied(false) }} aria-label="Your script" />
                <div className="grid grid-cols-2 gap-3">
                  <button className={primary} onClick={copy}>{copied ? 'Copied' : 'Copy'}</button>
                  <button className={primary} onClick={download}>Download .txt</button>
                </div>
                <p className="text-sm">Check facts and religious references before you publish. AI can be wrong.</p>
              </section>
            )}
          </>
        )}
      </main>

      <nav className="fixed inset-x-0 bottom-0 grid grid-cols-2 border-t border-stone-300 bg-white dark:border-indigo-800 dark:bg-indigo-900">
        {[['home', 'Home'], ['script', 'Script']].map(([id, label]) => (
          <button key={id} onClick={() => setPage(id)} aria-current={page === id ? 'page' : undefined}
            className={`p-4 font-semibold ${page === id ? 'text-orange-600 dark:text-orange-400' : ''}`}>{label}</button>
        ))}
      </nav>
    </div>
  )
}
