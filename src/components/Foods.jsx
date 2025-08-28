import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Modal from './Modal'
import "./Style/Foods.css"

const Foods = ({ onLogout }) => {
  const [foods, setFoods] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingFood, setEditingFood] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    category_name: '',
    description: '',
    price: '',
    images: null
  })

  useEffect(() => {
    fetchFoods()
    fetchCategories()
  }, [])

  const fetchFoods = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/foods/')
      const data = await response.json()
      setFoods(data)
    } catch (error) {
      console.error('Error fetching foods:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchCategories = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/category/')
      const data = await response.json()
      setCategories(data)
    } catch (error) {
      console.error('Error fetching categories:', error)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formDataToSend = new FormData()
    
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null && formData[key] !== '') {
        formDataToSend.append(key, formData[key])
      }
    })

    try {
      const url = editingFood 
        ? `http://127.0.0.1:8000/api/foods/${editingFood.id}/`
        : 'http://127.0.0.1:8000/api/foods/'
      
      const method = editingFood ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        body: formDataToSend
      })

      if (response.ok) {
        fetchFoods()
        setShowModal(false)
        resetForm()
      }
    } catch (error) {
      console.error('Error saving food:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/foods/${id}/`, {
          method: 'DELETE'
        })
        if (response.ok) {
          fetchFoods()
        }
      } catch (error) {
        console.error('Error deleting food:', error)
      }
    }
  }

  const handleEdit = (food) => {
    setEditingFood(food)
    setFormData({
      name: food.name,
      category_name: food.category_name,
      description: food.description,
      price: food.price,
      images: null
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      category_name: '',
      description: '',
      price: '',
      images: null
    })
    setEditingFood(null)
  }

  const handleChange = (e) => {
    const { name, value, files } = e.target
    setFormData({
      ...formData,
      [name]: files ? files[0] : value
    })
  }

  return (
    <div className="dashboard">
      <Sidebar onLogout={onLogout} />
      <div className="main-content">
        <div className="page-header">
          <h1>Foods Management</h1>
          <button 
            className="add-btn"
            onClick={() => setShowModal(true)}
          >
            Add New Food
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th>Image</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {foods.map(food => (
                  <tr key={food.id}>
                    <td>{food.name}</td>
                    <td>{food.category_name}</td>
                    <td>{food.description.substring(0, 50)}...</td>
                    <td>${food.price}</td>
                    <td>
                      {food.images && (
                        <img 
                          src={food.images || "/placeholder.svg"} 
                          alt="Food" 
                          className="table-image"
                        />
                      )}
                    </td>
                    <td>{new Date(food.created_at).toLocaleDateString()}</td>
                    <td>
                      <button 
                        className="edit-btn"
                        onClick={() => handleEdit(food)}
                      >
                        Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDelete(food.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {showModal && (
          <Modal onClose={() => { setShowModal(false); resetForm(); }}>
            <h2>{editingFood ? 'Edit Food' : 'Add New Food'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Food Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Category</label>
                <select
                  name="category_name"
                  value={formData.category_name}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Category</option>
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Price</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Image</label>
                <input
                  type="file"
                  name="images"
                  onChange={handleChange}
                  accept="image/*"
                />
              </div>
              <div className="form-actions">
                <button type="submit">
                  {editingFood ? 'Update' : 'Create'}
                </button>
                <button 
                  type="button" 
                  onClick={() => { setShowModal(false); resetForm(); }}
                >
                  Cancel
                </button>
              </div>
            </form>
          </Modal>
        )}
      </div>
    </div>
  )
}

export default Foods
