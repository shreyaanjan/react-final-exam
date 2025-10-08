import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { useNavigate, useParams } from "react-router-dom"
import { addMovie, updateMovie } from "../features/movies/movieSlice"
import { doc, getDoc } from "firebase/firestore"
import { db } from "../config/firebase"

const ManageMovies = () => {
    const [input, setInput] = useState({
        name: '', year: '', hero: '', heroine: ''
    })
    const [isEdit, setIsEdit] = useState(false)

    const dispatch = useDispatch()
    const navigate = useNavigate()
    const { id } = useParams()

    useEffect(() => {
        const getMovie = async () => {
            const movie = await getDoc(doc(db, "movies", id))
            setInput(movie.data());
            setIsEdit(true)
        }
        getMovie()
    }, [id])

    const handleChange = (e) => {
        setInput({ ...input, [e.target.id]: e.target.value })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!isEdit) {
            dispatch(addMovie(input))
            setInput({ name: '', year: '', hero: '', heroine: '' })
            navigate("/")
        } else {
            dispatch(updateMovie({ id, updatedVal: input }))
            setInput({ name: '', year: '', hero: '', heroine: '' })
            navigate("/")
        }
    }

    return (
        <div className="container mx-auto my-10">
            <form onSubmit={handleSubmit} className="max-w-sm mx-auto">
                <div className="mb-5">
                    <label htmlFor="name" className="block mb-2 text-sm font-medium text-gray-900">Movie Name : </label>
                    <input type="text" onChange={handleChange} value={input.name} id="name" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                </div>
                <div className="mb-5">
                    <label htmlFor="year" className="block mb-2 text-sm font-medium text-gray-900">Release Year : </label>
                    <input type="number" onChange={handleChange} value={input.year} id="year" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                </div>
                <div className="mb-5">
                    <label htmlFor="hero" className="block mb-2 text-sm font-medium text-gray-900">Lead Male Name : </label>
                    <input type="text" onChange={handleChange} value={input.hero} id="hero" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                </div>
                <div className="mb-5">
                    <label htmlFor="heroine" className="block mb-2 text-sm font-medium text-gray-900">Lead Female Name  : </label>
                    <input type="text" onChange={handleChange} value={input.heroine} id="heroine" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" required />
                </div>
                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Add Movie</button>
            </form>
        </div>
    )
}

export default ManageMovies