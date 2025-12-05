import {Component} from 'react'
import Cookies from 'js-cookie'
import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', errorMsg: '', showErroMsg: false}

  usernameOnChangeHandler = event => {
    this.setState({username: event.target.value})
  }

  passwordOnChangeHandler = event => {
    this.setState({password: event.target.value})
  }

  loginFormOnsubmitHandler = async event => {
    event.preventDefault()
    const {username, password} = this.state
    const userDetials = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetials),
    }
    const apiUrl = 'https://apis.ccbp.in/login'
    const response = await fetch(apiUrl, options)
    const data = await response.json()
    if (response.ok === true) {
      const {history} = this.props
      // const expiresTime = new Date(new Date().getTime() + 60 * 60 * 1000)
      Cookies.set('jwt_token', data.jwt_token, {expires: 10})
      history.replace('/')
    } else {
      this.setState({showErroMsg: true, errorMsg: data.error_msg})
    }
  }

  render() {
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    const {username, password, showErroMsg, errorMsg} = this.state
    return (
      <div className="loginPage-main-box">
        <div className="loginPage-second-box">
          <img
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
            className="loginPage-logo-image"
          />
          <form
            className="loginPage-form-box"
            onSubmit={this.loginFormOnsubmitHandler}
          >
            <div className="loginPage-input-label-box">
              <label className="loginPage-label" htmlFor="username">
                USERNAME
              </label>
              <input
                id="username"
                value={username}
                placeholder="Username"
                type="text"
                onChange={this.usernameOnChangeHandler}
                className="loginPage-input"
              />
            </div>
            <div className="loginPage-input-label-box">
              <label className="loginPage-label" htmlFor="password">
                PASSWORD
              </label>
              <input
                id="password"
                value={password}
                placeholder="Password"
                type="password"
                onChange={this.passwordOnChangeHandler}
                className="loginPage-input"
              />
            </div>
            <button className="loginPage-login-button" type="submit">
              Login
            </button>
            {showErroMsg && <p className="loginPage-error-msg">*{errorMsg}</p>}
          </form>
        </div>
      </div>
    )
  }
}
export default Login
