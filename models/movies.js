import movies from '../movies.json' with { type: 'json' }
import { randomUUID } from 'node:crypto'
export class MovieModel {
    static getAll = async ({ genre }) => {
        if (genre) {
            return movies.filter(
                movie => movie.genre.some(g => g.toLowerCase() === genre.toLowerCase())
            )
        }
        return movies;
    }
    static getById = async ({ id }) => {
        const movie = movies.find(movie => movie.id === id)
        return movie
    }

    static create = async ({ input }) => {
        const newMovie = {
            id: randomUUID(), // uuid v4
            ...input
        }
        movies.push(newMovie)
        return newMovie
    }

    static delete = async ({ id }) => {
        const movieIndex = movies.findIndex(movie => movie.id === id)
        if (movieIndex === -1) {
            return false
        }
        const deletedMovie = movies.splice(movieIndex, 1)[0]
        return true
    }   

    static update = async ({ id, input }) => {
        const movieIndex = movies.findIndex(movie => movie.id === id)
        if (movieIndex === -1) {
            return false
        }
        const updatedMovie = {
            ...movies[movieIndex],
            ...input
        }
        movies[movieIndex] = updatedMovie
        return true
    }

} 