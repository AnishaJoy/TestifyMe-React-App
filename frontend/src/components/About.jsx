import './About.css'

function About() {
  return (
    <section className="medica-about-us-area">
      <div className="medica-card-area">
        <div className="container">
          <div className="row no-gutters">
            <div className="col-12 col-md-6 col-lg-4">
              <div className="medica-emergency-card">
                <h5>WHY?</h5>
                <p>Over the past years, the Coronavirus has rapidly spread to all
                  parts of the world. Research is continuing to find a cure for this disease while there
                  is no exact reason for this outbreak. </p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <div className="medica-doctors-card">
                <h5>WHAT?</h5>
                <p>As the number of cases to test for Coronavirus
                  is increasing rapidly day by day, it is impossible to test due to the time and cost
                  factors. Thats where this website comes into play. It is a convenient way to test oneself.</p>
              </div>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <div className="medica-appointment-card">
                <h5>HOW?</h5>
                <p className="whiteText"> Over recent years, machine learning has turned very reliable in the medical
                  field. Using machine learning to predict COVID-19 in patients will reduce the time
                  delay for the results of the medical tests and modulate health workers to give proper
                  medical treatment to them.</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="medica-about-content section_padding_100">
        <div className="container">
          <div className="row">
            <div className="col-12 col-lg-7">
              <div className="medica-about-text">
                <h2>Welcome to <span>TestifyMe</span></h2>
                <p>TestifyMe is an online platform for testing COVID-19.
                  This website helps to check if a person is COVID positive or negative based on the symptoms exhibited.
                  TestifyMe gives 100% correct result through a machine learning model based on a verified dataset of
                  patients.
                  To test if you are COVID affected or not, the following symptoms are checked:</p>
                <ul>
                  <li>Cough</li>
                  <li>Fever</li>
                  <li>Sore Throat</li>
                  <li>Shortness Of Breath</li>
                  <li>Headache</li>
                  <li> Test Indication Contact With Confirmed </li>
                  <li>Test Indication Other</li>
                </ul>
              </div>
            </div>
            <div className="col-12 col-lg-5">
              <div className="medica-about-thumbnail">
                <img src="/static/img/bg-img/doctor.png" alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
