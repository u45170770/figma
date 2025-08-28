import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Modal from './Modal'
import "./Style/Comments.css"

const Comments = ({ onLogout }) => {
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingComment, setEditingComment] = useState(null)
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    full_name: '',
    images: null
  })

  useEffect(() => {
    fetchComments()
  }, [])

  const fetchComments = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/comments/')
      const data = await response.json()
      setComments(data)
    } catch (error) {
      console.error('Error fetching comments:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formDataToSend = new FormData()
    
    Object.keys(formData).forEach(key => {
      if (formData[key] !== null) {
        formDataToSend.append(key, formData[key])
      }
    })

    try {
      const url = editingComment 
        ? `http://127.0.0.1:8000/api/comments/${editingComment.id}/`
        : 'http://127.0.0.1:8000/api/comments/'
      
      const method = editingComment ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        body: formDataToSend
      })

      if (response.ok) {
        fetchComments()
        setShowModal(false)
        resetForm()
      }
    } catch (error) {
      console.error('Error saving comment:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/comments/${id}/`, {
          method: 'DELETE'
        })
        if (response.ok) {
          fetchComments()
        }
      } catch (error) {
        console.error('Error deleting comment:', error)
      }
    }
  }

  const handleEdit = (comment) => {
    setEditingComment(comment)
    setFormData({
      title: comment.title,
      description: comment.description,
      full_name: comment.full_name,
      images: null
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      full_name: '',
      images: null
    })
    setEditingComment(null)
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
          <h1>Comments Management</h1>
          <button 
            className="add-btn"
            onClick={() => setShowModal(true)}
          >
            Add New Comment
          </button>
        </div>

        {loading ? (
          <div className="loading">Loading...</div>
        ) : (
          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Title</th>
                  <th>Full Name</th>
                  <th>Description</th>
                  <th>Image</th>
                  <th>Created At</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {comments.map(comment => (
                  <tr key={comment.id}>
                    <td>{comment.title}</td>
                    <td>{comment.full_name}</td>
                    <td>{comment.description.substring(0, 50)}...</td>
                    <td>
                      {comment.images && (
                        <img 
                          src={comment.images || "/placeholder.svg"} 
                          alt="Comment" 
                          className="table-image"
                        />
                      )}
                    </td>
                    <td>{new Date(comment.created_at).toLocaleDateString()}</td>
                    <td>
                      <button 
                        className="edit-btn"
                        onClick={() => handleEdit(comment)}
                      >
                        Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDelete(comment.id)}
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
            <h2>{editingComment ? 'Edit Comment' : 'Add New Comment'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                />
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
                  {editingComment ? 'Update' : 'Create'}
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

export default Comments
