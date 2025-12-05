import './index.css'

const NotFound = () => (
  <div className="notFound-main-box">
    <div className="notFound-second-box">
      <img
        src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
        alt="not found"
        className="notFound-image"
      />
      <h1 className="notFound-error-heading">Page Not Found</h1>
      <p className="notFound-error-para">
        We are sorry, the page you requested could not be found
      </p>
    </div>
  </div>
)
export default NotFound
