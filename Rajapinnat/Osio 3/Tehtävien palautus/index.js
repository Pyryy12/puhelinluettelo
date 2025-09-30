const express = require('express')
const app = express()
app.use(express.json())
const morgan = require('morgan') 
app.use(morgan('tiny'))
let persons = [
  { name: 'Arto Hellas', number: '040-123456', id: 1 },
  { name: 'Grace Hopper', number: '050-654321', id: 2 },
]

app.get('/info', (request, response) => {
  response.send(` <p> puhelinluettelossa on ${persons.length} henkilöä </p> ` + new Date())
})

app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  const note = persons.find(note => note.id === id)
  if (note) {
    response.json(note)
  } else {
    response.status(404).end()
  }
})

app.delete('/api/persons/:id', (request, response) => {
  const id = Number(request.params.id)
  persons = persons.filter(note => note.id !== id)

  response.status(204).end()
})

const generateId = () => {
  const maxId = persons.length > 0
    ? Math.max(...persons.map(n => Number(n.id)))
    : 0
  return Number(maxId + 1)
}

app.post('/api/persons', (request, response) => {
  const body = request.body

  if (!body.name || !body.number) {
    return response.status(400).json({
      error: 'content missing'
    })
  }
  if (persons.some(person => person.name === body.name)) {
    return response.status(400).json({
      error: 'name already exists'
    })
  }

  const person = {
    name: body.name,
    number: body.number,
    id: generateId(),
  }

  persons = persons.concat(person);

  response.json(person);

})
const requestLogger = (request, response, next) => {
  console.log('Method:', request.method)
  console.log('Path:  ', request.path)
  console.log('Body:  ', request.body)
  console.log('---')
  next()
}
   

const PORT = 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})