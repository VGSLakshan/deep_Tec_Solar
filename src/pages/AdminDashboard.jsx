import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'

const initialProducts = [
  { id: 1, name: 'Solar Panel 100W', price: 250 },
  { id: 2, name: 'Solar Panel 200W', price: 280 },
  { id: 3, name: 'Inverter 3000W', price: 450 },
  { id: 4, name: 'Battery 48V 100Ah', price: 1200 },
]

const storageKey = 'deep-tec-solar-products'

export default function AdminDashboard() {
  const { adminName } = useAuth()
  const [products, setProducts] = useState(initialProducts)
  const [editId, setEditId] = useState(null)
  const [editPrice, setEditPrice] = useState('')

  useEffect(() => {
    const savedProducts = localStorage.getItem(storageKey)

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts))
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(products))
  }, [products])

  const handleEditPrice = (id, currentPrice) => {
    setEditId(id)
    setEditPrice(currentPrice.toString())
  }

  const handleSavePrice = (id) => {
    const newPrice = parseFloat(editPrice)
    if (isNaN(newPrice) || newPrice < 0) {
      alert('Please enter a valid price')
      return
    }
    setProducts((currentProducts) =>
      currentProducts.map((product) =>
        product.id === id ? { ...product, price: newPrice } : product,
      ),
    )
    setEditId(null)
    setEditPrice('')
  }

  const handleResetPrices = () => {
    setProducts(initialProducts)
    setEditId(null)
    setEditPrice('')
    localStorage.removeItem(storageKey)
  }

  const handleCancelEdit = () => {
    setEditId(null)
    setEditPrice('')
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <h1>Admin Dashboard</h1>
        <p>Logged in as: <strong>{adminName}</strong></p>
      </div>

      <div className="products-section">
        <h2>Product Price Management</h2>
        <table className="products-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Current Price ($)</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>
                  {editId === product.id ? (
                    <input
                      type="number"
                      value={editPrice}
                      onChange={(e) => setEditPrice(e.target.value)}
                      min="0"
                      step="0.01"
                    />
                  ) : (
                    `$${product.price.toFixed(2)}`
                  )}
                </td>
                <td>
                  {editId === product.id ? (
                    <>
                      <button 
                        className="save-btn" 
                        onClick={() => handleSavePrice(product.id)}
                      >
                        Save
                      </button>
                      <button 
                        className="cancel-btn" 
                        onClick={handleCancelEdit}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button 
                      className="edit-btn" 
                      onClick={() => handleEditPrice(product.id, product.price)}
                    >
                      Edit Price
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="summary">
        <p>Total products: <strong>{products.length}</strong></p>
        <button className="cancel-btn" onClick={handleResetPrices}>
          Reset Prices
        </button>
      </div>
    </div>
  )
}
