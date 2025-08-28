import { useState, useEffect } from 'react'
import Sidebar from './Sidebar'
import Modal from './Modal'
import "./Style/BookTable.css"

const BookTable = ({ onLogout }) => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editingBooking, setEditingBooking] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    time: '',
    phone: '',
    person: ''
  })

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    try {
      const response = await fetch('http://127.0.0.1:8000/api/booktable/')
      const data = await response.json()
      setBookings(data)
    } catch (error) {
      console.error('Error fetching bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const url = editingBooking 
        ? `http://127.0.0.1:8000/api/booktable/${editingBooking.id}/`
        : 'http://127.0.0.1:8000/api/booktable/'
      
      const method = editingBooking ? 'PUT' : 'POST'
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        fetchBookings()
        setShowModal(false)
        resetForm()
      }
    } catch (error) {
      console.error('Error saving booking:', error)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        const response = await fetch(`http://127.0.0.1:8000/api/booktable/${id}/`, {
          method: 'DELETE'
        })
        if (response.ok) {
          fetchBookings()
        }
      } catch (error) {
        console.error('Error deleting booking:', error)
      }
    }
  }

  const handleEdit = (booking) => {
    setEditingBooking(booking)
    setFormData({
      name: booking.name,
      date: booking.date,
      time: booking.time,
      phone: booking.phone,
      person: booking.person
    })
    setShowModal(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      date: '',
      time: '',
      phone: '',
      person: ''
    })
    setEditingBooking(null)
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="dashboard">
      <Sidebar onLogout={onLogout} />
      <div className="main-content">
        <div className="page-header">
          <h1>Table Bookings Management</h1>
          <button 
            className="add-btn"
            onClick={() => setShowModal(true)}
          >
            Add New Booking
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
                  <th>Date</th>
                  <th>Time</th>
                  <th>Phone</th>
                  <th>Persons</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(booking => (
                  <tr key={booking.id}>
                    <td>{booking.name}</td>
                    <td>{booking.date}</td>
                    <td>{booking.time}</td>
                    <td>{booking.phone}</td>
                    <td>{booking.person}</td>
                    <td>
                      <button 
                        className="edit-btn"
                        onClick={() => handleEdit(booking)}
                      >
                        Edit
                      </button>
                      <button 
                        className="delete-btn"
                        onClick={() => handleDelete(booking.id)}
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
            <h2>{editingBooking ? 'Edit Booking' : 'Add New Booking'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Number of Persons</label>
                <input
                  type="number"
                  name="person"
                  value={formData.person}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit">
                  {editingBooking ? 'Update' : 'Create'}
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

export default BookTable
