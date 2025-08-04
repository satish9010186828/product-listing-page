import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserContext from '../UserContext'
import "./index.css";

const SigninComponent = () => {
  const { userDataList, setLoggedInUser } = useContext(UserContext)
  const [details, setDetails] = useState({ email: '', password: '' })
  const [error, setError] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setDetails((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (error) setError(null)
  }

  const submitDetails = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)

    try {
      // Basic validation
      if (!details.email || !details.password) {
        throw new Error('Please fill in all fields')
      }

      // Email format validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!emailRegex.test(details.email)) {
        throw new Error('Please enter a valid email address')
      }

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 500))

      const match = userDataList.find(
        (user) => user.email === details.email && user.password === details.password
      )

      if (match) {
        setLoggedInUser(match)
        navigate('/account')
      } else {
        if (userDataList.length === 0) {
          navigate('/signup')
          throw new Error('No accounts found. Please create an account first.')
        } else {
          throw new Error('Invalid email or password. Please try again.')
        }
      }
    } catch (err) {
      console.error('Login error:', err)
      setError(err.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="inner-container">
      <div className="mobile-container">
        <h1 className="title">Sign in to your PopX account</h1>

        {/* Error message display */}
        {error && (
          <div className="error-message">
            {error}
            <button 
              className="error-close" 
              onClick={() => setError(null)}
              aria-label="Close error message"
            >
              ×
            </button>
          </div>
        )}

        <form className="styled-form" onSubmit={submitDetails}>
          <div className="styled-field">
            <label htmlFor="email" className="styled-label">Email</label>
            <input
              id="email"
              name="email"
              className="styled-input"
              placeholder="Enter your email"
              type="email"
              value={details.email}
              onChange={handleChange}
              required
              autoComplete="username"
            />
          </div>

          <div className="styled-field">
            <label htmlFor="password" className="styled-label">Password</label>
            <input
              id="password"
              name="password"
              className="styled-input"
              placeholder="Enter your password"
              type="password"
              value={details.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
            />
          </div>

          <button 
            className={`styled-button ${isSubmitting ? 'loading' : ''}`} 
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default SigninComponent