import { useState } from 'react'
import { useEffect } from 'react'
import axios from 'axios'

function App() {
  const [quote, setQuote] = useState('')
  useEffect(() => {
    axios
      .get('https://dog.ceo/api/breeds/image/random')
      
      .then((response) => {
        console.log(response.data.message)
        setQuote(response.data.message)
      })
      .catch((error) => {
        console.error('Error fetching the quote:', error)
      })
  }, [])

  return (
    <>
      <div>
        <h1>Random Dog Image</h1>
        {quote && <img src={quote} alt="Random dog" style={{maxWidth: '300px', height: '300px'}} />}
        <br />
        <button onClick={() => window.location.reload()}>New image</button>
      </div>
    </>
  )
}

export default App
