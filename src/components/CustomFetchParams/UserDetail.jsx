import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link, useParams } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
import Spinner from 'react-bootstrap/Spinner'
import './UserDetail.css'

const UserDetail = () => {
  const { id } = useParams()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true)
      setUser(null)

      try {
        const response = await axios.get(`https://dummyjson.com/users/${id}`)
        setUser(response.data)
      } catch (fetchError) {
        const message = fetchError.response?.data?.message
          || fetchError.message
          || 'Could not load user details.'
        toast.error(`User details could not be loaded: ${message}`)
      } finally {
        setLoading(false)
      }
    }

    fetchUser()
  }, [id])

  return (
    <main className="user-detail-page">
      <ToastContainer position="top-right" autoClose={3000} />
      <Link className="user-detail-page__back" to="/users">
        &larr; Back to users
      </Link>

      {loading ? (
        <div className="user-detail-page__loading" role="status">
          <Spinner animation="border" aria-hidden="true" />
          <span>Loading user details...</span>
        </div>
      ) : user ? (
        <article className="user-detail">
          <img className="user-detail__avatar" src={user.image} alt="" />
          <h1>{user.firstName} {user.lastName}</h1>
          <p className="user-detail__username">@{user.username}</p>
          <dl className="user-detail__info">
            <div><dt>Email</dt><dd>{user.email}</dd></div>
            <div><dt>Phone</dt><dd>{user.phone}</dd></div>
            <div><dt>Age</dt><dd>{user.age}</dd></div>
            <div><dt>Role</dt><dd>{user.role}</dd></div>
            <div><dt>Gender</dt><dd>{user.gender}</dd></div>
            <div><dt>Birth date</dt><dd>{user.birthDate}</dd></div>
            <div><dt>Address</dt><dd>{user.address?.address}, {user.address?.city}</dd></div>
            <div><dt>Company</dt><dd>{user.company?.name}</dd></div>
          </dl>
        </article>
      ) : (
        <p className="user-detail-page__not-found" role="status">
          User details are unavailable. Return to the user list and try again.
        </p>
      )}
    </main>
  )
}

export default UserDetail
