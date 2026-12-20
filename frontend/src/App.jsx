import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Check, ChevronDown, Clock3, FileText, LoaderCircle, Plus, Search, Sparkles, Trash2, X } from 'lucide-react';

const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

async function request(path, options) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options?.headers },
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.message || `Request failed (${response.status})`);
  return data;
}

function dateLabel(note) {
  const date = note.updatedAt || note.createdAt;
  if (!date) return 'Recently';
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(new Date(date));
}

export default function App() {
  const [notes, setNotes] = useState([]);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  async function loadNotes() {
    setLoading(true);
    try {
      const data = await request('/notes');
      setNotes(Array.isArray(data) ? data : []);
      setError('');
    } catch (err) {
      setError(`${err.message}. Make sure the backend is running on port 8080.`);
    } finally { setLoading(false); }
  }

  useEffect(() => { loadNotes(); }, []);

  const filtered = useMemo(() => notes.filter(note => `${note.title} ${note.content}`.toLowerCase().includes(query.toLowerCase())), [notes, query]);
  const activeNote = notes.find(note => note._id === activeId);
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;

  function newNote() {
    setActiveId(null); setTitle(''); setContent(''); setSaved(false); setError('');
    document.querySelector('.title-input')?.focus();
  }

  function selectNote(note) {
    setActiveId(note._id); setTitle(note.title || ''); setContent(note.content || ''); setSaved(false); setError('');
  }

  async function saveNote(event) {
    event.preventDefault();
    if (!title.trim() || !content.trim()) { setError('Add a title and some content before saving.'); return; }
    setSaving(true); setError('');
    try {
      if (activeId) {
        const result = await request(`/notes/${activeId}`, { method: 'PUT', body: JSON.stringify({ title: title.trim(), content: content.trim() }) });
        const updated = result.updatedNote || { ...activeNote, title: title.trim(), content: content.trim() };
        setNotes(current => current.map(note => note._id === activeId ? updated : note));
      } else {
        await request('/notes', { method: 'POST', body: JSON.stringify({ title: title.trim(), content: content.trim() }) });
        await loadNotes();
        setActiveId(null);
      }
      setSaved(true); window.setTimeout(() => setSaved(false), 1800);
    } catch (err) { setError(err.message); }
    finally { setSaving(false); }
  }

  async function deleteNote() {
    if (!activeId || !window.confirm('Delete this note? This cannot be undone.')) return;
    try {
      await request(`/notes/${activeId}`, { method: 'DELETE' });
      setNotes(current => current.filter(note => note._id !== activeId)); newNote();
    } catch (err) { setError(err.message); }
  }

  return <main className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark"><BookOpen size={19} strokeWidth={1.8} /></div><span>little notes</span><button className="more-button" aria-label="Options"><ChevronDown size={16} /></button></div>
      <div className="workspace-label">YOUR WORKSPACE</div>
      <button className="nav-item selected"><FileText size={17} /><span>All notes</span><span className="count">{notes.length}</span></button>
      <button className="new-note-side" onClick={newNote}><Plus size={17} /> New note </button>
      <div className="notes-heading"><span>YOUR NOTES</span><span>{filtered.length}</span></div>
      <div className="note-list">
        {loading ? <div className="list-state"><LoaderCircle className="spin" size={17} /> Loading notes</div> : filtered.length ? filtered.map(note => <button key={note._id} className={`note-row ${activeId === note._id ? 'active' : ''}`} onClick={() => selectNote(note)}><span className="note-dot"/><span className="note-row-copy"><span className="note-row-title">{note.title || 'Untitled'}</span><span className="note-row-preview">{note.content || 'No additional text'}</span></span><span className="note-row-date">{dateLabel(note)}</span></button>) : <div className="empty-list">{query ? 'No matching notes' : 'Your notes will appear here'}</div>}
      </div>
      <div className="sidebar-bottom"><div className="avatar">A</div><div className="user-copy"><strong>Personal space</strong><span>Just for you</span></div></div>
    </aside>

    <section className="main-panel">
      <header className="topbar"><div className="breadcrumb">Workspace <span>/</span> <strong>{activeNote?.title || 'All notes'}</strong></div><div className="top-actions"><label className="search-box"><Search size={16}/><input aria-label="Search notes" placeholder="Search notes..." value={query} onChange={e => setQuery(e.target.value)}/></label><button className="primary-button" onClick={newNote}><Plus size={16}/> New note</button></div></header>
      <div className="editor-wrap"><div className="editor-meta"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR THOUGHTS, IN ONE PLACE</div><div className="meta-right"><Clock3 size={14}/><span>{activeNote ? `Edited ${dateLabel(activeNote)}` : 'A fresh page'}</span><span className="meta-divider"/><SaveStatus saved={saved}/></div></div>
        <form className="editor" onSubmit={saveNote}><input className="title-input" placeholder="Give this note a title..." value={title} onChange={e => setTitle(e.target.value)} aria-label="Note title"/><textarea className="content-input" placeholder="Start writing...\n\nCapture a thought, make a plan, or jot down something you don't want to forget." value={content} onChange={e => setContent(e.target.value)} aria-label="Note content"/><div className="editor-footer"><div className="word-count">{wordCount} {wordCount === 1 ? 'word' : 'words'} <span>·</span> {content.length} characters</div><div className="footer-actions">{activeId && <button type="button" className="delete-button" onClick={deleteNote}><Trash2 size={15}/> Delete</button>}<button type="submit" className="save-button" disabled={saving || !title.trim() || !content.trim()}>{saving ? <LoaderCircle className="spin" size={15}/> : saved ? <Check size={15}/> : null}{saved ? 'Saved' : saving ? 'Saving...' : 'Save note'} </button></div></div></form>
        {error && <div className="error-banner"><span>{error}</span><button onClick={() => setError('')} aria-label="Dismiss"><X size={15}/></button></div>}
        {!activeId && !title && !content && !loading && !error && notes.length === 0 && <div className="welcome-card"><div className="welcome-icon"><Sparkles size={19}/></div><div><strong>A quiet place for your thoughts.</strong><p>Start with a note, and let the ideas find their shape.</p></div><button onClick={() => document.querySelector('.title-input')?.focus()}>Write your first note <span>→</span></button></div>}
      </div>
    </section>
  </main>;
}

function SaveStatus({ saved }) { return <span className={`save-status ${saved ? 'is-saved' : ''}`}><span/>{saved ? 'All changes saved' : 'Ready to write'}</span>; }
