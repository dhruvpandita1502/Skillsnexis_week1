export default function PostCard({ post }) {
  return <article className="post-card"><div className="post-top"><span className="category">{post.category}</span><span>{post.readTime} read</span></div><h2>{post.title}</h2><p className="excerpt">{post.excerpt}</p><div className="post-meta"><span>By {post.author}</span><time>{post.date}</time></div></article>
}