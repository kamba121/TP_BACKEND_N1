// On importe le modèle Task pour interagir avec la base de données
const Task = require('../models/Task')

// Fonction 1 : Récupérer toutes les tâches
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find()
    // Task.find() récupère toutes les tâches dans MongoDB

    res.status(200).json(tasks)
    // On retourne les tâches en JSON avec le code 200 (succès)

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
    // En cas d'erreur on retourne un code 500 avec le message d'erreur
  }
}

// Fonction 2 : Créer une nouvelle tâche
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body
    // On extrait les données envoyées par le Front-End depuis req.body

    const newTask = new Task({ title, description, status })
    // On crée une nouvelle instance du modèle Task avec ces données

    const savedTask = await newTask.save()
    // On sauvegarde la tâche dans MongoDB

    res.status(201).json(savedTask)
    // On retourne la tâche créée avec le code 201 (créé avec succès)

  } catch (error) {
    res.status(400).json({ message: 'Données invalides', error: error.message })
    // Code 400 si les données sont invalides (ex: titre manquant)
  }
}

// Fonction 3 : Mettre à jour le statut d'une tâche
const updateTaskStatus = async (req, res) => {
  try {
    const { id } = req.params
    // On récupère l'id de la tâche depuis l'URL (ex: /api/tasks/123)

    const { status } = req.body
    // On récupère le nouveau statut depuis le corps de la requête

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { status },
      { new: true }
      // "new: true" retourne la tâche APRÈS modification et non avant
    )

    if (!updatedTask) {
      return res.status(404).json({ message: 'Tâche introuvable' })
      // Si aucune tâche n'est trouvée avec cet id, on retourne 404
    }

    res.status(200).json(updatedTask)
    // On retourne la tâche mise à jour

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
}

// Fonction 4 : Supprimer une tâche
const deleteTask = async (req, res) => {
  try {
    const { id } = req.params
    // On récupère l'id de la tâche à supprimer depuis l'URL

    const deletedTask = await Task.findByIdAndDelete(id)
    // On cherche et supprime la tâche en une seule opération

    if (!deletedTask) {
      return res.status(404).json({ message: 'Tâche introuvable' })
      // Si la tâche n'existe pas, on retourne 404
    }

    res.status(200).json({ message: 'Tâche supprimée avec succès' })
    // On confirme la suppression avec un message

  } catch (error) {
    res.status(500).json({ message: 'Erreur serveur', error: error.message })
  }
}

// On exporte les 4 fonctions pour les utiliser dans les routes
module.exports = { getAllTasks, createTask, updateTaskStatus, deleteTask }