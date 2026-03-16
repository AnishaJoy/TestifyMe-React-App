import './Symptoms.css'

function Symptoms() {
  return (
    <div className="symptoms-page section_padding_100">
      <div className="container">
        <div className="section_heading">
          <h2>COVID-19 Symptoms</h2>
          <p>Common symptoms of COVID-19 include:</p>
        </div>

        <div className="row">
          <div className="col-12 col-md-4">
             <div className="symptom-card">
                <img src="/static/img/bg-img/coronavirus.jpg" alt="Symptom" />
                <h5>Most Common</h5>
                <ul>
                    <li>Fever</li>
                    <li>Dry cough</li>
                    <li>Tiredness</li>
                </ul>
             </div>
          </div>
          <div className="col-12 col-md-4">
             <div className="symptom-card">
                 <img src="/static/img/bg-img/service.jpg" alt="Symptom" />
                 <h5>Less Common</h5>
                 <ul>
                    <li>Aches and pains</li>
                    <li>Sore throat</li>
                    <li>Diarrhoea</li>
                 </ul>
             </div>
          </div>
          <div className="col-12 col-md-4">
             <div className="symptom-card">
                 <img src="/static/img/bg-img/hero1.jpg" alt="Symptom" />
                 <h5>Serious</h5>
                 <ul>
                    <li>Difficulty breathing</li>
                    <li>Chest pain</li>
                    <li>Loss of speech</li>
                 </ul>
             </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Symptoms
