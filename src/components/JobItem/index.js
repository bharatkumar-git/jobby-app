import {Link} from 'react-router-dom'
// import {FaLocationDot, FaRegStar} from 'react-icons/fa6'
// import {ImOffice} from 'react-icons/im'
import './index.css'

const JobItem = props => {
  const {detailsObj} = props
  const {
    id,
    companyLogoUrl,
    employmentType,
    location,
    salaryPackage,
    rating,
    title,
    jobDescription,
  } = detailsObj
  return (
    <Link className="jobDetails-link-text" to={`/jobs/${id}`}>
      <li>
        <div style={{display: 'flex'}}>
          <img
            src={companyLogoUrl}
            alt="company logo"
            width="44px"
            height="44px"
          />
          <div>
            <h1>{title}</h1>
            <div style={{display: 'flex'}}>
              <p>{rating}</p>
            </div>
          </div>
        </div>
        <div style={{display: 'flex'}}>
          <div>
            <p>{location}</p>
          </div>
          <div>
            <p>{employmentType}</p>
          </div>
          <div>
            <p>{salaryPackage}</p>
          </div>
        </div>
        <hr />
        <h1>Description</h1>
        <p>{jobDescription}</p>
      </li>
    </Link>
  )
}
export default JobItem
