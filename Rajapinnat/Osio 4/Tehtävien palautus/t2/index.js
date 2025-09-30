const express = require('express')
const app = express()
const cors = require('cors')
app.use(cors())
app.use(express.json())

let games = [
    {
      id: 1,
      game: 'Runescape',
      completion: '25%',
    },
    {
      id: 2,
      game: 'COD3',
      completion: '25%',
    },
]

app.get('/api/games', (request, response) => {
  response.json(games)
})

app.post('/api/games/submit', (request, response) => {
  const body = request.body
  const game = {
    id: body.id,
    game: body.game,
    completion: body.completion
  }
  if (games.some(game => game.game === body.game)) {
    return response.status(400).json({ 
      error: 'game already added' 
    })
}
  games = games.concat(game)
  response.json(game)
})
 app.put('/api/games/:id', (request, response) => {
   const id = Number(request.params.id)
   const body = request.body
    const foundIndex = games.findIndex(game => game.id === id)
   games[foundIndex] = body
   response.json(games[foundIndex])
  })

app.delete('/api/games/:id', (request, response) => {
  const id = Number(request.params.id)
  games = games.filter(game => game.id !== id)
  response.status(204).end()
  console.log(games)
})

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})