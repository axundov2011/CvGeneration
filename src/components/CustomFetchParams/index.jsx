import { useEffect, useState } from 'react'
import axios from 'axios'
import { Table } from 'react-bootstrap'
import { FaEye } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Spinner from 'react-bootstrap/Spinner'
import './CustomFetchParams.css'

const GetDatas = () => axios.get('https://dummyjson.com/users')

const getRoleStyle = (role) => {
  const roleColors = {
    admin: '#0645ff',
    moderator: '#e32636',
    user: '#218838',
  }

  return {
    color: roleColors[role?.toLowerCase()] || '#333',
    fontWeight: 700,
  }
}

const CustomFetchParams = () => {
  const [datas, setDatas] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await GetDatas()
        setDatas(response.data.users)
      } catch (fetchError) {
        const message = fetchError.response?.data?.message
          || fetchError.message
          || 'Could not load users.'
        toast.error(`Users could not be loaded: ${message}`)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  return (
    <main className="users-page">
      <ToastContainer position="top-right" autoClose={3000} />
      <h1 className="users-page__title">Users Table</h1>

      {loading ? (
        <div className="users-page__loading" role="status">
          <Spinner animation="border" aria-hidden="true" />
          <span>Loading users...</span>
        </div>
      ) : (
        <div className="users-page__table-wrap">
          <Table striped bordered hover responsive className="users-table">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">First Name</th>
                <th scope="col">Last Name</th>
                <th scope="col">Email</th>
                <th scope="col">Phone</th>
                <th scope="col">Age</th>
                <th scope="col">Role</th>
                <th scope="col">Detail</th>
              </tr>
            </thead>
            <tbody>
              {datas.map((user, index) => (
                <tr key={user.id}>
                  <td>{index + 1}</td>
                  <td>{user.firstName}</td>
                  <td>{user.lastName}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.age}</td>
                  <td style={getRoleStyle(user.role)}>{user.role}</td>
                  <td>
                    <Link
                      className="users-table__detail-link"
                      to={`/users/${user.id}`}
                      aria-label={`View ${user.firstName} ${user.lastName} details`}
                    >
                      <FaEye aria-hidden="true" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      )}
    </main>
  )
}

export default CustomFetchParams
