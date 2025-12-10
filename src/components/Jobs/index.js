import {Component} from 'react'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import {RiSearchLine} from 'react-icons/ri'

import Header from '../Header'
import JobItem from '../JobItem'

import './index.css'

const employmentTypesList = [
  {
    label: 'Full Time',
    employmentTypeId: 'FULLTIME',
  },
  {
    label: 'Part Time',
    employmentTypeId: 'PARTTIME',
  },
  {
    label: 'Freelance',
    employmentTypeId: 'FREELANCE',
  },
  {
    label: 'Internship',
    employmentTypeId: 'INTERNSHIP',
  },
]

const salaryRangesList = [
  {
    salaryRangeId: '1000000',
    label: '10 LPA and above',
  },
  {
    salaryRangeId: '2000000',
    label: '20 LPA and above',
  },
  {
    salaryRangeId: '3000000',
    label: '30 LPA and above',
  },
  {
    salaryRangeId: '4000000',
    label: '40 LPA and above',
  },
]

const locationsList = [
  {locationId: 'HYDERABAD', label: 'Hyderabad'},
  {locationId: 'BANGALORE', label: 'Bangalore'},
  {locationId: 'CHENNAI', label: 'Chennai'},
  {locationId: 'DELHI', label: 'Delhi'},
  {locationId: 'MUMBAI', label: 'Mumbai'},
]

const apiResultConstants = {
  success: 'success',
  failure: 'failure',
  pending: 'loading',
  initial: 'initial',
}

let selectedLocationsList = []
class Jobs extends Component {
  state = {
    profileApiStatus: apiResultConstants.initial,
    jobsApiStatus: apiResultConstants.initial,
    profileBio: {},
    checkBoxFilters: [],
    radioInput: '',
    searchInput: '',
    jobsList: [],
    filteredJobsList: [],
  }

  componentDidMount() {
    this.getProfileDetails()
    this.getJobsList()
  }

  getJobsList = async () => {
    this.setState({jobsApiStatus: apiResultConstants.pending})
    const {radioInput, searchInput, checkBoxFilters} = this.state
    const checkboxInput = checkBoxFilters.join()
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = `https://apis.ccbp.in/jobs?employment_type=${checkboxInput}&minimum_package=${radioInput}&&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      let reqData = data.jobs
      reqData = reqData.map(item => ({
        id: item.id,
        companyLogoUrl: item.company_logo_url,
        employmentType: item.employment_type,
        location: item.location,
        salaryPackage: item.package_per_annum,
        rating: item.rating,
        title: item.title,
        jobDescription: item.job_description,
      }))
      this.setState({
        jobsApiStatus: apiResultConstants.success,
        jobsList: reqData,
        filteredJobsList: reqData,
      })
    } else {
      this.setState({jobsApiStatus: apiResultConstants.failure})
    }
  }

  getProfileDetails = async () => {
    this.setState({profileApiStatus: apiResultConstants.pending})
    const jwtToken = Cookies.get('jwt_token')
    const apiUrl = 'https://apis.ccbp.in/profile'
    const options = {
      method: 'GET',
      headers: {
        authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(apiUrl, options)
    if (response.ok === true) {
      const data = await response.json()
      let reqData = data.profile_details
      reqData = {
        profileImageUrl: reqData.profile_image_url,
        name: reqData.name,
        shortBio: reqData.short_bio,
      }
      this.setState({
        profileApiStatus: apiResultConstants.success,
        profileBio: reqData,
      })
    } else {
      this.setState({profileApiStatus: apiResultConstants.failure})
    }
  }

  returnProfilePendingApiView = () => (
    <div className="jobs-profile-loader" data-testid="loader">
      <Loader type="ThreeDots" color="#ffffff" height="50" width="50" />
    </div>
  )

  callProfileApiAgain = () => {
    this.getProfileDetails()
  }

  returnProfileFailureApiView = () => (
    <button
      onClick={this.callProfileApiAgain}
      type="button"
      className="retry-button"
    >
      Retry
    </button>
  )

  returnProfileSuccessApiView = () => {
    const {profileBio} = this.state
    const {profileImageUrl, name, shortBio} = profileBio
    return (
      <div className="jobs-profile-details-box">
        <img
          src={profileImageUrl}
          alt="profile"
          className="jobs-profile-image"
        />
        <h2 className="jobs-profile-details-heading">{name}</h2>
        <p className="jobs-profile-details-text">{shortBio}</p>
      </div>
    )
  }

  renderProfileBox = () => {
    const {profileApiStatus} = this.state
    switch (profileApiStatus) {
      case apiResultConstants.pending:
        return this.returnProfilePendingApiView()
      case apiResultConstants.failure:
        return this.returnProfileFailureApiView()
      case apiResultConstants.success:
        return this.returnProfileSuccessApiView()
      default:
        return null
    }
  }

  returnJobsFailureApiView = () => (
    <div className="flex-column-center text-center">
      <img
        src="https://assets.ccbp.in/frontend/react-js/failure-img.png"
        alt="failure view"
        className="failure-view-image"
      />
      <h1>Oops! Something Went Wrong</h1>
      <p>We cannot seem to find the page you are looking for.</p>
      <button onClick={this.getJobsList} type="button" className="retry-button">
        Retry
      </button>
    </div>
  )

  renderNoJobsView = () => (
    <div className="flex-column-center">
      <img
        src="https://assets.ccbp.in/frontend/react-js/no-jobs-img.png"
        alt="no jobs"
        width="60%"
      />
      <h1>No Jobs Found</h1>
      <p>We could not find any jobs. Try other filters.</p>
    </div>
  )

  returnJobsSuccessApiView = () => {
    const {filteredJobsList} = this.state
    if (filteredJobsList.length === 0) {
      return this.renderNoJobsView()
    }
    return (
      <ul className="jobs-list-ul-box">
        {filteredJobsList.map(item => (
          <JobItem key={item.id} detailsObj={item} />
        ))}
      </ul>
    )
  }

  renderJobsApiResult = () => {
    const {jobsApiStatus} = this.state
    switch (jobsApiStatus) {
      case apiResultConstants.pending:
        return this.returnProfilePendingApiView()
      case apiResultConstants.failure:
        return this.returnJobsFailureApiView()
      case apiResultConstants.success:
        return this.returnJobsSuccessApiView()
      default:
        return null
    }
  }

  checkBoxFilterHandler = id => {
    const {checkBoxFilters} = this.state
    const checkBoxList = checkBoxFilters.includes(id)
      ? checkBoxFilters.filter(item => item !== id)
      : [...checkBoxFilters, id]
    this.setState({checkBoxFilters: checkBoxList}, this.getJobsList)
  }

  radioFilterHandler = id => {
    this.setState({radioInput: id}, this.getJobsList)
  }

  locationsCheckBoxFilterHandler = locationId => {
    const {jobsList} = this.state
    const filteredLocationsList = selectedLocationsList.includes(locationId)
      ? selectedLocationsList.filter(item => item !== locationId)
      : [...selectedLocationsList, locationId]
    selectedLocationsList = filteredLocationsList

    if (selectedLocationsList.length === 0) {
      this.setState({filteredJobsList: jobsList})
    } else {
      this.setState({
        filteredJobsList: jobsList.filter(item =>
          selectedLocationsList.includes(item.location.toUpperCase()),
        ),
      })
    }
  }

  jobsSearchInputHandler = event => {
    this.setState({searchInput: event.target.value})
  }

  render() {
    const {searchInput, filteredJobsList} = this.state
    console.log(filteredJobsList)
    return (
      <>
        <Header />
        <div className="jobs-main-box">
          <div className="jobs-profile-filters-content-box">
            <div className="jobs-profile-box">{this.renderProfileBox()}</div>

            <hr className="hr" />

            <div className="jobs-profile-employment-filter-box">
              <h4>Type of Employment</h4>
              {employmentTypesList.map(item => (
                <div
                  className="jobs-profile-filters-box"
                  key={item.employmentTypeId}
                >
                  <input
                    onChange={() =>
                      this.checkBoxFilterHandler(item.employmentTypeId)
                    }
                    id={item.employmentTypeId}
                    type="checkbox"
                  />
                  <label
                    className="employment-filter-label"
                    htmlFor={item.employmentTypeId}
                  >
                    {item.label}
                  </label>
                </div>
              ))}
            </div>

            <hr className="hr" />

            <div className="jobs-profile-salary-filter-box">
              <h4>Salary Range</h4>
              {salaryRangesList.map(item => (
                <div
                  className="jobs-profile-filters-box"
                  key={item.salaryRangeId}
                >
                  <input
                    onChange={() => this.radioFilterHandler(item.salaryRangeId)}
                    id={item.salaryRangeId}
                    type="radio"
                    name="radio"
                    className="salary-filter-radio"
                  />
                  <label
                    className="employment-filter-label"
                    htmlFor={item.salaryRangeId}
                  >
                    {item.label}
                  </label>
                </div>
              ))}
            </div>

            <hr className="hr" />

            <div className="jobs-profile-employment-filter-box">
              <h4>Locations</h4>
              {locationsList.map(item => (
                <div className="jobs-profile-filters-box" key={item.locationId}>
                  <input
                    onChange={() =>
                      this.locationsCheckBoxFilterHandler(item.locationId)
                    }
                    id={item.locationId}
                    type="checkbox"
                  />
                  <label
                    className="employment-filter-label"
                    htmlFor={item.locationId}
                  >
                    {item.label}
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="jobs-content-box">
            <div className="jobs-search-box">
              <input
                onChange={this.jobsSearchInputHandler}
                type="search"
                className="jobs-search-input-field"
                value={searchInput}
              />
              <button
                onClick={this.getJobsList}
                className="jobs-search-icon-button"
                type="button"
                data-testid="searchButton"
              >
                <RiSearchLine className="jobs-search-icon-size" />
              </button>
            </div>
            <div className="jobs-second-box">{this.renderJobsApiResult()}</div>
          </div>
        </div>
      </>
    )
  }
}
export default Jobs
