const express = require('express')

const app = express()

app.use(express.json())

const morgan = require('morgan')

app.use(morgan(function (tokens, req, res) {
    return [
        tokens.method(req, res),
        tokens.url(req, res),
        tokens.status(req, res),
        tokens.res(req, res, 'content-length'), '-',
        tokens['response-time'](req, res), 'ms',
        req.method === 'POST' ? JSON.stringify(req.body) : ''
    ].join(' ')
}))

let persons = [
    {
        "id": "1",
        "name": "Arto Hellas",
        "number": "040-123456"
    },
    {
        "id": "2",
        "name": "Ada Lovelace",
        "number": "39-44-5323523"
    },
    {
        "id": "3",
        "name": "Dan Abramov",
        "number": "12-43-234345"
    },
    {
        "id": "4",
        "name": "Mary Poppendieck",
        "number": "39-23-6423122"
    }
];

app.get('/api/persons', (req, res) => {
    res.json(persons)
})

app.get('/api/persons/:id', (req, res) => {
    const id = req.params.id
    const result = persons.find((item) => item.id === id)

    if (!result) {
        return res.status(404).json({ error: 'Not found' })
    }

    res.json(result)
})

app.post('/api/persons', (req, res) => {
    const { name, number } = req.body

    if (!name) {
        return res.status(400).json({ error: 'name is required' })
    } else if (!number) {
        return res.status(400).json({ error: 'number is required' })
    }

    const isFound = persons.find((item) => item.name.toLowerCase() === name)

    if (isFound) {
        return res.status(400).json({ error: `${name} is already found` })
    }

    const id = Math.floor(Math.random() * 1000000) + 1;

    const data = { id: String(id), name, number }

    persons.push(data)

    res.json(data)
})

app.delete('/api/persons/:id', (req, res) => {
    const id = req.params.id
    persons = persons.filter((item) => item.id !== id)

    res.status(204).end()
})

app.get('/info', (req, res) => {
    const count = persons.length
    const thedate = new Date()

    const html = `<p>Phonebook has info for ${count} people</p><p>${thedate}</p>`

    res.send(html)
})

const unknownEndpoint = (req, res) => {
    res.status(404).send({ error: 'unknown endpoint' })
}

app.use(unknownEndpoint)


const port = 3001

app.listen(port, () => {
    console.log(`Server is listening on port ${port}`)
})