import { useState } from 'react'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Card from './components/Card.jsx'
import Button from './components/Button.jsx'
import Form from './components/Form.jsx'
export default function App() {
  const [cards, setCards] = useState([
    { title: 'Props', description: 'Pass information from a parent component to a child component.', tag: 'Concept' },
    { title: 'State', description: 'Store data that can change and cause the interface to re-render.', tag: 'Concept' },
    { title: 'Reusable UI', description: 'Create components once and reuse them wherever they are needed.', tag: 'Practice' }
  ])
  const [count, setCount] = useState(0)
  function addCard(card) { setCards(previous => [...previous, { ...card, tag: 'New' }]) }
  return <div className="app">
    <Header title="React Components" subtitle="Reusable components · Props · State" />
    <main className="main">
      <section className="counter"><p>Button clicks: <strong>{count}</strong></p><Button onClick={() => setCount(c => c + 1)}>Click me</Button><Button variant="secondary" onClick={() => setCount(0)}>Reset</Button></section>
      <section className="cards">{cards.map((card, index) => <Card key={`${card.title}-${index}`} {...card} />)}</section>
      <Form onAdd={addCard} />
    </main>
    <Footer text="React practice project · Components are reusable" />
  </div>
}