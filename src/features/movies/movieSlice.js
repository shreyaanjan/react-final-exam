import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { addDoc, collection, deleteDoc, doc, getDocs, updateDoc } from "firebase/firestore";
import { db } from "../../config/firebase";
import { createUserWithEmailAndPassword } from "firebase/auth";

export const addMovie = createAsyncThunk("movies/addMovie", async (movie) => {
    const docRef = await addDoc(collection(db, "movies"), movie)
    return {
        id: docRef.id,
        ...movie
    }
})

export const fetchMovie = createAsyncThunk("movies/fetchMovie", async () => {
    const { docs } = await getDocs(collection(db, "movies"))
    const movies = docs.map((item) => {
        return {
            id: item.id,
            ...item.data()
        }
    })
    return movies
})

export const deleteMovie = createAsyncThunk("movies/deleteMovie", async (id) => {
    await deleteDoc(doc(db, "movies", id))
})

export const updateMovie = createAsyncThunk("movies/updateMovie", async ({ id, updatedVal }) => {
    await updateDoc(doc(db, "movies", id), updatedVal)
})

const movieSlice = createSlice({
    name: "movies",
    initialState: {
        data: []
    },
    reducers: {
        signUp: (state, action) => {
            createUserWithEmailAndPassword(auth, action.payload.email, action.payload.password)
        }
    },
    extraReducers: (builder) => {
        builder.addCase(fetchMovie.fulfilled, (state, action) => {
            state.data = action.payload
        })
    }
})

export default movieSlice.reducer