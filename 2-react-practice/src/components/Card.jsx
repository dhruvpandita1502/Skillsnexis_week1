export default function Card({ title, description, tag }) {
  return <article className="card"><span className="tag">{tag}</span><h2>{title}</h2><p>{description}</p></article>
}