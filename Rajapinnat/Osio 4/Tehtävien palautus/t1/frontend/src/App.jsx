import { useState } from 'react'
import axios from 'axios'

function App() {
  const [quote, setQuote] = useState('')
  const [author, setAuthor] = useState('')
  const [newQuote, setNewQuote] = useState('')

  const handleRandomQuote = () => {
    axios
      .get('http://localhost:3001/api/quotes/random')
      .then((response) => {
        setQuote(response.data.quote)
      })
      .catch((error) => {
        console.error('Error fetching the quote:', error)
      })
  }

  const setHandleQuote = (event) => {
    event.preventDefault()
    console.log(author, newQuote)
    axios
      .post('http://localhost:3001/api/quotes/submit', {
        author,
        quote: newQuote,
      })
  }

  return (
    <>
      <div>
        <div>
          <h1>Quote</h1>
          <p>{quote}</p>
          <button onClick={handleRandomQuote}>New quote</button>
        </div>
        <form onSubmit={setHandleQuote}>
          <div>
            <input
              type="text"
              placeholder="Name"
              value={author}
              onChange={(event) => setAuthor(event.target.value)}
            />
          </div>
          <div>
            <input
              type="text"
              placeholder="Quote"
              value={newQuote}
              onChange={(event) => setNewQuote(event.target.value)}
            />
          </div>
          <button type="submit">Submit</button>
        </form>
      </div>
    </>
  )
}

export default App
