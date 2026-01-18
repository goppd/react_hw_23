import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { logout } from '../../redux/slices/authSlice'
import styles from './styles.module.css'

function Profile() {
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const handleLogout = () => {
    dispatch(logout())
    navigate('/login')
  }

  return (
    <div className={styles.profile}>
      <h2>Profile</h2>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default Profile
