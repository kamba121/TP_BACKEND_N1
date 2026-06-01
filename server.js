require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
// On importe le package cors pour autoriser les requêtes du Front-End

const taskRoutes = require('./routes/taskRoutes')

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI = process.env.MONGO_URI

app.use(express.json())
// Permet de lire le corps des requêtes POST en JSON

app.use(cors({
  origin: 'http://localhost:5173'
  // On autorise UNIQUEMENT les requêtes venant du Front-End React
  // Bonus +1pt : on restreint le CORS à l'URL exacte du Front-End
}))
// Sans cette ligne, le navigateur bloquerait toutes les requêtes React → API

mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connecté à MongoDB ✅')
    app.listen(PORT, () => {
      console.log(`Serveur démarré sur le port ${PORT} ✅`)
    })
  })
  .catch(err => {
    console.error('Erreur de connexion MongoDB ❌', err)
  })

app.get('/api/ping', (req, res) => {
  res.json({ message: "Serveur TaskFlow operationnel" })
})

app.use('/api/tasks', taskRoutes)