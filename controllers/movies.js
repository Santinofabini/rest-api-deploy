import { MovieModel } from '../models/movies.js'
import { validateMovie, validatePartialMovie } from '../schemas/movies.js'

export class MovieController {
  static getAll = async (req, res) => {
    const { genre } = req.query
    const movies = await MovieModel.getAll({ genre })
    res.json(movies)
  }

  static getById = async (req, res) => {
    const { id } = req.params
    const movie = await MovieModel.getById({ id })
    if (!movie) {
      return res.status(404).json({ message: 'Movie not found' })
    }
    return res.json(movie)
  }

  static create = async (req, res) => {
    const result = validateMovie(req.body)
    if (!result.success) {
      // 422 Unprocessable Entity
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }
    const newMovie = await MovieModel.create({ input: result.data })
    res.status(201).json(newMovie)
  }

  static update = async (req, res) => {
    const result = validatePartialMovie(req.body)
    if (!result.success) {
      // 422 Unprocessable Entity
      return res.status(400).json({ error: JSON.parse(result.error.message) })
    }

    const { id } = req.params
    const updatedMovie = await MovieModel.update({ id, input: result.data })
    if (!updatedMovie) {
      return res.status(404).json({ message: 'Movie not found' })
    }
    return res.json(updatedMovie)
  }

  static delete = async (req, res) => {
    const { id } = req.params
    const deletedMovie = await MovieModel.delete({ id })
    if (!deletedMovie) {
      return res.status(404).json({ message: 'Movie not found' })
    }
    return res.json({ message: 'Movie deleted' })
  }
}
