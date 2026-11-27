import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [books, setBooks] = useState([])
  const [formData, setFormData] = useState({
    title:'',
    author:'',
    published_year:''
  })
  const [editingID, setEditingId] = useState(null)

  const API_URL = 'http://localhost:8000'

  useEffect(()=>{
    fetchAllBooks()
  },[])

  // Get Request:
  const fetchAllBooks = async () => {
    try {
      const response= await axios.get(`${API_URL}/books`)
      setBooks(response.data)
    }catch (error){
      console.error ('Error fetching books',error)
    }
  }

  // POST Request:
  const createBook = async (e) => {
    e.preventDefault()
    try{
      await axios.post(`${API_URL}/books`,{
        title: FormData.title,
        author: FormData.author,
        published_year: parseInt(FormData.published_year)
      })
      setFormData({title:'',author:'', published_year:''})
      fetchAllBooks()
    }catch(error){
      console.error('Error creating book:',error)
      alert('Error adding book')
    }
  }

  //PUT Request
  const updateBook = async (e) => {
    e.preventDefault()
    try{
      await axios.put(`${API_URL}/books/${editingID}`,{
        title: FormData.title,
        author: FormData.author,
        published_year: parseInt(FormData.published_year)
      })
      setFormData({title:'', author:'', published_year:''})
      setEditingId(null)
      fetchAllBooks()
    }catch (error){
      console.error('Error updating book:',error)
      alert('Error updating book')
    }
  }

  //Delete Request:
  const deleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')){
      try{
        await axios.delete(`${API_URL}/books/${bookID}`)
        fetchAllBooks()
      }catch (error){
        console.error('Error deleting book:',error)
        alert ('Error deleting book')
      }
    }
  }
}

export default App
