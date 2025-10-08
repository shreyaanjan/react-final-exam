import { useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { deleteMovie, fetchMovie } from "../features/movies/movieSlice"
import { useNavigate } from "react-router-dom"

const Movies = () => {
    const { data } = useSelector((store) => store.movies)
    
    const dispatch = useDispatch()
    const navigate = useNavigate()

    useEffect(() => {
        dispatch(fetchMovie())
    }, [])

    return (
        <div className="container mx-auto my-10">
            <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
                <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                    <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                        <tr>
                            <th scope="col" className="px-6 py-3">
                                Movie Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Release Year
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Lead Male Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Lead Female Name
                            </th>
                            <th scope="col" className="px-6 py-3">
                                Action
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            data.map((movie) => {
                                return <tr key={movie.id} className="odd:bg-white odd:dark:bg-gray-900 even:bg-gray-50 even:dark:bg-gray-800 border-b dark:border-gray-700 border-gray-200">
                                    <th scope="row" className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {movie.name}
                                    </th>
                                    <td className="px-6 py-4">
                                        {movie.year}
                                    </td>
                                    <td className="px-6 py-4">
                                        {movie.hero}
                                    </td>
                                    <td className="px-6 py-4">
                                        {movie.heroine}
                                    </td>
                                    <td className="px-6 py-4 flex gap-3">
                                        <button onClick={() => navigate(`/edit-movies/${movie.id}`)} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Edit</button>
                                        <button onClick={() => {
                                            dispatch(deleteMovie(movie.id))
                                            dispatch(fetchMovie())
                                        }} className="font-medium text-blue-600 dark:text-blue-500 hover:underline">Delete</button>
                                    </td>
                                </tr>
                            })
                        }
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default Movies