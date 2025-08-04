// Importing navigation hook from React Router
import { useNavigate } from 'react-router-dom'
import "./index.css";

const HomeComponent = () => {
  // Hook to programmatically navigate between routes
  const navigate = useNavigate()

  return (
    // Outer full-screen wrapper for background and centering
    <div className="inner-container">
      {/* Centered mobile-sized card/container */}
      <div className="mobile-wrapper">
        {/* Title text at the top */}
        <h1 className="title">Welcome to Logo</h1>

        {/* Introductory text / message */}
        <p className="paragraph">
          weqwe, qweqe, qweqwe, <br /> wefe, vfgr, adeqf
        </p>

        {/* Primary call-to-action button to go to Signup page */}
        <button className="button primary" onClick={() => navigate('/signup')}>Create Account</button>

        {/* Secondary button for existing users to login */}
        <button className="button secondary" onClick={() => navigate('/login')}>Already Registered? Login</button>
      </div>
    </div>
  )   
}

export default HomeComponent