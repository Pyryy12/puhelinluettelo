import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  const [quote, setQuote] = useState('')
  useEffect(() => {
    axios
      .get('https://dog.ceo/api/breeds/image/random')
      
      .then((response) => {
        console.log(response.data['data'][0])
        setQuote(response.data['data'][0])
      })
      .catch((error) => {
        console.error('Error fetching the quote:', error)
      })
  }, [])
  return (
    <>
      <div>
        <h1>Quote</h1>
        <p>{quote}</p>
        <button onClick={() => window.location.reload()}>New quote</button>
      </div>
    </>
  )
}
export default App