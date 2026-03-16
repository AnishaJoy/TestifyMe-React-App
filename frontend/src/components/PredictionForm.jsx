import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import './PredictionForm.css'

function PredictionForm() {
  const [formData, setFormData] = useState({
    cough: '0',
    fever: '0',
    sore_throat: '0',
    shortness_of_breath: '0',
    head_ache: '0',
    test_indication_Contact_with_confirmed: '0',
    test_indication_Other: '0'
  })
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
    // setFormData({ [name]: value })
    console.log(formData)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      // Backend is expected to be running on port 5000
      const response = await axios.post('http://localhost:5000/prediction', formData)
      navigate('/result', { state: { result: response.data } })
    } catch (error) {
      console.error("Error predicting:", error)
      alert("Error connecting to the backend. Please ensure the Flask app is running.")
    } finally {
      setLoading(false)
    }
  }

  const fields = [
    { label: 'Cough', name: 'cough' },
    { label: 'Fever', name: 'fever' },
    { label: 'Sore Throat', name: 'sore_throat' },
    { label: 'Shortness Of Breath', name: 'shortness_of_breath' },
    { label: 'Headache', name: 'head_ache' },
    { label: 'Contact With Confirmed', name: 'test_indication_Contact_with_confirmed' },
    { label: 'Others', name: 'test_indication_Other' },
  ]

  return (
    <section className="medica-services-area section_padding_100 bg-img gradient-background-overlay"
      style={{ backgroundImage: "url('/static/img/bg-img/service.jpg')" }} id="form">
      <div className="container">
        <div className="row">
          <div className="col-12">
            <div className="section_heading white-heading">
              <img src="/static/img/icons/xhospital2.png.pagespeed.ic.EJE4aUaej-.png" alt="" />
              <h2>The Form</h2>
            </div>
          </div>
        </div>

        <div className="wrapper wrapper--w790">
          <div className="card card-5">
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                {fields.map((field) => (
                  <div className="form-row" key={field.name}>
                    <div className="name">{field.label}</div>
                    <div className="value">
                      <div className="p-t-15">
                        <label className="radio-container m-r-55">Yes
                          <input type="radio" value="1" name={field.name} checked={formData[field.name] === '1'} onChange={handleInputChange} />
                          <span className="checkmark"></span>
                        </label>
                        <label className="radio-container">No
                          <input type="radio" value="0" name={field.name} checked={formData[field.name] === '0'} onChange={handleInputChange} />
                          <span className="checkmark"></span>
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
                <button className="btn btn--radius-2 btn-danger" type="submit" disabled={loading}>
                  {loading ? 'Testing...' : 'Test Yourself'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PredictionForm
