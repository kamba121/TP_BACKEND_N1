// On importe mongoose pour créer le schéma et le modèle
const mongoose = require('mongoose')

// On définit la structure d'une tâche dans la base de données
const taskSchema = new mongoose.Schema({

  title: {
    type: String,
    // Le titre est une chaîne de caractères

    required: true,
    // Le titre est obligatoire : une tâche sans titre sera rejetée

    maxlength: 100
    // Le titre ne peut pas dépasser 100 caractères
  },

  description: {
    type: String,
    // La description est une chaîne de caractères

    required: false
    // La description est optionnelle
  },

  status: {
    type: String,
    // Le statut est une chaîne de caractères

    enum: ['A faire', 'En cours', 'Termine'],
    // Le statut doit obligatoirement être l'une de ces 3 valeurs

    default: 'A faire'
    // Si aucun statut n'est fourni, "A faire" est utilisé par défaut
  }

}, {
  timestamps: true
  // Ajoute automatiquement les champs "createdAt" et "updatedAt"
})

// On compile le schéma en modèle et on l'exporte
module.exports = mongoose.model('Task', taskSchema)
// "Task" sera le nom de la collection dans MongoDB (sera "tasks" automatiquement)