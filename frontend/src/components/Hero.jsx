import './Hero.css'

function Hero() {
  return (
    <section className="hero-area">
      <div className="single-hero-slide height-800 bg-img" style={{ backgroundImage: "url('/static/img/bg-img/hero5.jpg')" }}>
        <div className="container h-100">
          <div className="row h-100 align-items-center">
            <div className="col-12">
              <div className="hero-slides-content">
                <h2>We provide top level<br />prediction on Covid-19</h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
