import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import Header from '../Header'
import SimilarJobs from '../SimilarJobs'
import './index.css'

const apiResults = {
  success: 'success',
  failure: 'failure',
  pending: 'loading',
  initial: 'initial',
}
class JobItemDetails extends Component {
  state = {
    jobItemDetailsApiStatus: apiResults.initial,
    jobDetailsList: {},
    similarJobsList: [],
  }

  componentDidMount() {
    this.makeJobItemDetailsApiCall()
  }

  makeJobItemDetailsApiCall = async () => {
    this.setState({jobItemDetailsApiStatus: apiResults.pending})
    const jwtToken = Cookies.get('jwt_token')
    const {match} = this.props
    const {id} = match.params
    const apiUrl = `https://apis.ccbp.in/jobs/${id}`
    const options = {
      method: 'GET',
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      console.log(data)
      let jobDetailsList = data.job_details
      let similarJobsList = data.similar_jobs
      jobDetailsList = {
        id: jobDetailsList.id,
        companyLogoUrl: jobDetailsList.company_logo_url,
        companyWebsiteUrl: jobDetailsList.company_website_url,
        employmentType: jobDetailsList.employment_type,
        jobDescription: jobDetailsList.job_description,
        companyLife: jobDetailsList.life_at_company,
        location: jobDetailsList.location,
        packagePerAnnum: jobDetailsList.package_per_annum,
        rating: jobDetailsList.rating,
        skillsList: jobDetailsList.skills,
        title: jobDetailsList.title,
      }
      similarJobsList = similarJobsList.map(item => ({
        id: item.id,
        companyLogoUrl: item.company_logo_url,
        employmentType: item.employment_type,
        jobDescription: item.job_description,
        location: item.location,
        rating: item.rating,
        title: item.title,
      }))
      this.setState({
        jobItemDetailsApiStatus: apiResults.success,
        jobDetailsList,
        similarJobsList,
      })
    } else {
      this.setState({jobItemDetailsApiStatus: apiResults.failure})
    }
  }

  jobItemDetailsApiFailureView = () => (
    <div className="flex-column-center text-center">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-view-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button
        onClick={this.makeJobItemDetailsApiCall}
        type="button"
        className="retry-button"
      >
        Retry
      </button>
    </div>
  )

  jobItemDetailsApiPendingView = () => (
    <div className="jobs-profile-loader" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  skillItem = details => (
    <li key={details.name} style={{display: 'flex', alignItems: 'center'}}>
      <img src={details.image_url} alt={details.name} width="40px" />
      <p>{details.name}</p>
    </li>
  )

  jobItemDetailsApiSuccessView = () => {
    const {similarJobsList, jobDetailsList} = this.state
    // console.log(similarJobsList)
    const {
      companyLogoUrl,
      companyWebsiteUrl,
      employmentType,
      jobDescription,
      companyLife,
      location,
      packagePerAnnum,
      rating,
      skillsList,
      title,
    } = jobDetailsList
    // console.log(companyLife, rating)
    return (
      <div className="itemSuccessView-main-box">
        <div style={{display: 'flex'}}>
          <img
            src={companyLogoUrl}
            alt="job details company logo"
            width="54px"
          />
          <div>
            <h1>{title}</h1>
            <p>{rating}</p>
          </div>
        </div>
        <div style={{display: 'flex'}}>
          <p>{location}</p>
          <p>{employmentType}</p>
          <p>{packagePerAnnum}</p>
        </div>
        <hr className="hr" />
        <div style={{display: 'flex', justifyContent: 'center'}}>
          <h1>Description</h1>
          <a href={companyWebsiteUrl}>Visit</a>
        </div>
        <p>{jobDescription}</p>
        <h1>Skills</h1>
        <ul
          style={{
            paddingLeft: '0px',
            display: 'flex',
            flexWrap: 'wrap',
            listStyleType: 'none',
          }}
        >
          {skillsList.map(item => this.skillItem(item))}
        </ul>
        <h1>Life at Company</h1>
        <div style={{display: 'flex', alignItems: 'center'}}>
          <p>{companyLife.description}</p>
          <img
            src={companyLife.image_url}
            alt="life at company"
            width="100px"
          />
        </div>
        <h1>Similar Jobs</h1>
        <ul
          style={{
            paddingLeft: '0px',
            display: 'flex',
            flexWrap: 'wrap',
            listStyleType: 'none',
          }}
        >
          {similarJobsList.map(item => (
            <SimilarJobs key={item.id} detailsObj={item} />
          ))}
        </ul>
      </div>
    )
  }

  renderJobItemsDetailsApiResult = () => {
    const {jobItemDetailsApiStatus} = this.state
    switch (jobItemDetailsApiStatus) {
      case apiResults.success:
        return this.jobItemDetailsApiSuccessView()
      case apiResults.failure:
        return this.jobItemDetailsApiFailureView()
      case apiResults.pending:
        return this.jobItemDetailsApiPendingView()
      default:
        return null
    }
  }

  render() {
    return (
      <>
        <Header />
        <div className="jobItemDetails-main-box">
          {this.renderJobItemsDetailsApiResult()}
        </div>
      </>
    )
  }
}
export default JobItemDetails
