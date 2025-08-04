import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import UserContext from '../UserContext'
import "./index.css";

const SignupComponent = () => {
  const navigate = useNavigate()
  const { userDataList, changeList } = useContext(UserContext)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errors, setErrors] = useState({})

  const [details, setDetails] = useState({
    FullName: '',
    PhoneNumber: '',
    email: '',
    password: '',
    companyName: '',
    agency: 'No',
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setDetails((prev) => ({ ...prev, [name]: value }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    const phoneRegex = /^[0-9]{10,15}$/

    if (!details.FullName.trim()) {
      newErrors.FullName = 'Full name is required'
    } else if (details.FullName.length < 3) {
      newErrors.FullName = 'Name must be at least 3 characters'
    }

    if (!details.PhoneNumber) {
      newErrors.PhoneNumber = 'Phone number is required'
    } else if (!phoneRegex.test(details.PhoneNumber)) {
      newErrors.PhoneNumber = 'Enter a valid phone number (10-15 digits)'
    }

    if (!details.email) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(details.email)) {
      newErrors.email = 'Enter a valid email address'
    } else if (userDataList.some(user => user.email === details.email)) {
      newErrors.email = 'Email already registered'
    }

    if (!details.password) {
      newErrors.password = 'Password is required'
    } else if (details.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters'
    }

    if (!details.companyName.trim()) {
      newErrors.companyName = 'Company name is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    if (!validateForm()) {
      setIsSubmitting(false)
      return
    }

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 800))
      
      const newList = [...userDataList, details]
      changeList(newList)
      navigate('/login', { state: { success: 'Account created successfully! Please login.' } })
    } catch (error) {
      console.error('Signup error:', error)
      setErrors(prev => ({
        ...prev,
        form: 'Failed to create account. Please try again.'
      }))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="inner-container">
      <div className="mobile-container">
        <h1 className="title">Create your <br /> Logo account</h1>

        {/* Form error message */}
        {errors.form && (
          <div className="error-message">
            {errors.form}
            <button 
              className="error-close" 
              onClick={() => setErrors(prev => ({ ...prev, form: '' }))}
              aria-label="Close error message"
            >
              ×
            </button>
          </div>
        )}

        <form className="styled-form" onSubmit={handleSubmit} noValidate>
          {/* Full Name Field */}
          <div className="styled-field">
            <label htmlFor="FullName" className="styled-label">Full Name*</label>
            <input
              id="FullName"
              name="FullName"
              className={`styled-input ${errors.FullName ? 'error' : ''}`}
              placeholder="Enter Full Name"
              type="text"
              value={details.FullName}
              onChange={handleChange}
              required
            />
            {errors.FullName && <span className="field-error">{errors.FullName}</span>}
          </div>

          {/* Phone Number Field */}
          <div className="styled-field">
            <label htmlFor="PhoneNumber" className="styled-label">Phone Number*</label>
            <input
              id="PhoneNumber"
              name="PhoneNumber"
              className={`styled-input ${errors.PhoneNumber ? 'error' : ''}`}
              placeholder="Enter your Phone Number"
              type="tel"
              value={details.PhoneNumber}
              onChange={handleChange}
              required
            />
            {errors.PhoneNumber && <span className="field-error">{errors.PhoneNumber}</span>}
          </div>

          {/* Email Field */}
          <div className="styled-field">
            <label htmlFor="email" className="styled-label">Email*</label>
            <input
              id="email"
              name="email"
              className={`styled-input ${errors.email ? 'error' : ''}`}
              placeholder="Enter your email"
              type="email"
              value={details.email}
              onChange={handleChange}
              required
              autoComplete="username"
            />
            {errors.email && <span className="field-error">{errors.email}</span>}
          </div>

          {/* Password Field */}
          <div className="styled-field">
            <label htmlFor="password" className="styled-label">Password*</label>
            <input
              id="password"
              name="password"
              className={`styled-input ${errors.password ? 'error' : ''}`}
              placeholder="Enter your password"
              type="password"
              value={details.password}
              onChange={handleChange}
              required
              autoComplete="new-password"
            />
            {errors.password && <span className="field-error">{errors.password}</span>}
          </div>

          {/* Company Name Field */}
          <div className="styled-field">
            <label htmlFor="companyName" className="styled-label">Company Name*</label>
            <input
              id="companyName"
              name="companyName"
              className={`styled-input ${errors.companyName ? 'error' : ''}`}
              placeholder="Enter your company name"
              type="text"
              value={details.companyName}
              onChange={handleChange}
              required
            />
            {errors.companyName && <span className="field-error">{errors.companyName}</span>}
          </div>

          {/* Agency Radio Group */}
          <div className={`styled-radio-group ${errors.agency ? 'error' : ''}`}>
            <span className="styled-group-label">Are you an Agency?*</span>
            <div className="radio-options">
              <label className="radio-label">
                <input
                  className="styled-radio"
                  type="radio"
                  name="agency"
                  value="Yes"
                  checked={details.agency === 'Yes'}
                  onChange={handleChange}
                />
                Yes
              </label>
              <label className="radio-label">
                <input
                  className="styled-radio"
                  type="radio"
                  name="agency"
                  value="No"
                  checked={details.agency === 'No'}
                  onChange={handleChange}
                />
                No
              </label>
            </div>
          </div>

          <button 
            className={`styled-button ${isSubmitting ? 'loading' : ''}`} 
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default SignupComponent