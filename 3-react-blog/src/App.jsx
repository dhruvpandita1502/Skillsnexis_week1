import { useMemo, useState } from 'react'
import posts from './data/posts.json'
import PostCard from './components/PostCard.jsx'
const categories = ['All', ...new Set(posts.map(post => post.category))]
export default function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const filtered = useMemo(() => posts.filter(post => {
    const matchesSearch = `${post.title} ${post.excerpt} ${post.author}`.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || post.category === category
    return matchesSearch && matchesCategory
  }), [search, category])
  return <div className="page">
    <header className="hero"><nav><a className="brand" href="#">the.dev.blog</a><span>React · Ideas · Learning</span></nav><div className="hero-content"><p className="kicker">A BLOG FOR CURIOUS BUILDERS</p><h1>Ideas worth<br/>building on.</h1><p>Notes, tutorials, and thoughts about development, design, and career.</p></div></header>
    <main className="content"><div className="controls"><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search articles..." aria-label="Search articles"/><div className="filters">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => setCategory(item)}>{item}</button>)}</div></div><p className="result-count">{filtered.length} article{filtered.length !== 1 ? 's' : ''} found</p><section className="post-grid">{filtered.map(post => <PostCard key={post.id} post={post}/>)}</section>{filtered.length === 0 && <p className="empty">No articles match your search. Try another keyword or category.</p>}</main>
    <footer>© 2026 the.dev.blog · Made with React</footer>
  </div>
}