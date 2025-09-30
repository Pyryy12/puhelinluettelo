import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react';
function App() {
 const [game, setGame] = useState('');
 const [completion, setCompletion] = useState('');
 const [list, setList] = useState([]);

 const getGames = () => {
   axios
     .get('http://localhost:3001/api/games')
     .then((response) => {
       setList(response.data)
     })
     .catch((error) => {
       console.error('Error fetching the quote:', error)
     })
 }

 const deleteGame = (id) => {
   axios
     .delete(`http://localhost:3001/api/games/${id}`)
     .then(() => {
       getGames();
     })
 }

const handleSubmit = async (event) => {
  event.preventDefault()
  if (list.some(gam => gam.game === game)) {
    const shouldUpdate = window.confirm(`Game already added. Do you want to change completion % to ${completion}%?`)
    if (shouldUpdate) {
      const gameToUpdate = list.find(gam => gam.game === game)
      await axios.put(`http://localhost:3001/api/games/${gameToUpdate.id}`, {
        id: gameToUpdate.id,
        game: game,
        completion: completion + '%'
      })
    }
  } else {
    await axios.post('http://localhost:3001/api/games/submit', {
      id: Math.floor(Math.random() * 10000),
      game,
      completion: completion + '%',
    })
  }
  setGame('');
  setCompletion('');
  getGames();
}

 useEffect(() => {
   getGames();
 }, [])
 return (
   <>
     <div style={{ background: 'cream', color: 'pink', height: '100vh', textAlign: 'center' }}>
       <div>
         <h1 style={{ color: 'pink' }}>Games and their completion</h1>
       </div>
       <ul style={{textAlign: 'center'}}>
         {list.map((item) => (
           <li key={item.id} style={{ listStyleType: 'none'}}>
             {item.game} {item.completion} <br></br> <button style={{ background: 'pink' }} onClick={() => deleteGame(item.id)}>delete</button>
           </li>
         ))}
       </ul>
       <form onSubmit={handleSubmit}>
         <div style={{textAlign: 'center'}}>
           <input
             type="text"
             placeholder="Game"
             value={game}
             style={{ background: 'pink' , textAlign: 'center'}}
             onChange={(event) => setGame(event.target.value)} />
         </div>

         <div>
           <input
             type="number"
             placeholder="Completion %"
             value={completion}
             style={{ background: 'pink', textAlign: 'center' }}
             onChange={(event) => setCompletion(event.target.value)} />
         </div>
         <button style={{ background: 'pink' }}>Add</button>
       </form>

       <img src="https://i.pinimg.com/originals/d0/fb/01/d0fb01092b0d834a750ea75966161306.png" height={200} />
     </div>
   </>
 )
}

export default App