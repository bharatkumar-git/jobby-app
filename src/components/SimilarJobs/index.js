const SimilarJobs = props => {
  const {detailsObj} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    rating,
    title,
  } = detailsObj
  return (
    <div>
      <div style={{display: 'flex'}}>
        <img src={companyLogoUrl} alt="similar job company logo" width="54px" />
        <div>
          <h1>{title}</h1>
          <p>{rating}</p>
        </div>
      </div>
      <h1>Description</h1>
      <p>{jobDescription}</p>
      <div style={{display: 'flex'}}>
        <p>{location}</p>
        <p>{employmentType}</p>
      </div>
    </div>
  )
}
export default SimilarJobs
