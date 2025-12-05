import {withRouter, Link} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const logoutButtonOnclickHandler = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <nav className="header-nav-box">
      <div className="header-content-box">
        <Link to="/">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="header-website-logo-image"
          />
        </Link>
        <ul className="header-ul-box">
          <li className="header-li-box">
            <Link className="header-link-text" to="/">
              Home
            </Link>
          </li>
          <li className="header-li-box">
            <Link className="header-link-text" to="/jobs">
              Jobs
            </Link>
          </li>
        </ul>
        <button
          onClick={logoutButtonOnclickHandler}
          type="button"
          className="header-logout-button"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
export default withRouter(Header)
