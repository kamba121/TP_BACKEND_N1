// On importe Express pour créer le routeur
const express = require('express')

// On crée un routeur Express
const router = express.Router()

// On importe les 4 fonctions du contrôleur
const { getAllTasks, createTask, updateTaskStatus, deleteTask } = require('../controllers/taskController')

router.get('/', getAllTasks)
// GET /api/tasks → récupère toutes les tâches

router.post('/', createTask)
// POST /api/tasks → crée une nouvelle tâche

router.put('/:id', updateTaskStatus)
// PUT /api/tasks/:id → met à jour le statut d'une tâche

router.delete('/:id', deleteTask)
// DELETE /api/tasks/:id → supprime une tâche

// On exporte le routeur pour l'utiliser dans server.js
module.exports = router