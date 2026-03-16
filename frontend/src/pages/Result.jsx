import { useLocation, Link } from 'react-router-dom'
import './Result.css'

function Result() {
  const location = useLocation()
  const result = location.state?.result

  if (!result) {
    return (
      <div className="result-page section_padding_100 text-center">
        <div className="container">
          <h2>No result found</h2>
          <Link to="/" className="medica-btn btn-2 mt-5">Go Back</Link>
        </div>
      </div>
    )
  }

  return (
    <div className={`result-page section_padding_100 ${result.is_positive ? 'positive' : 'negative'}`}>
      <div className="container">
        <div className="result-card text-center">
          <img src={result.is_positive ? "/static/img/icons/xhospital2.png.pagespeed.ic.EJE4aUaej-.png" : "/static/img/icons/xdoctor.png.pagespeed.ic.IQWiLYRiuk.png"} alt="Result Icon" />
          <h2 className="mt-4">Your Result: <span>{result.prediction}</span></h2>
          <p className="mt-3">
            {result.is_positive 
              ? "The model predicts you might be COVID Positive. Please consult a doctor immediately."
              : "The model predicts you are COVID Negative. Stay safe and follow precautions."}
          </p>
          <div className="mt-5">
             <Link to="/" className="medica-btn btn-4">Test Again</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Result
