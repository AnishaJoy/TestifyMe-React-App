import './Footer.css'

function Footer() {
  return (
    <footer id="footer" className="footer-1">
      <div className="main-footer widgets-dark typo-light">
        <div className="container">
          <div className="row">
            <div className="col-xs-12 col-sm-6">
              <div className="widget subscribe no-box">
                <div className="footer-logo">
                  <img src="/static/img/core-img/testifyMeLOGO1.png" alt="Logo" />
                </div>
                <p>
                  TestifyMe is an online platform for testing COVID-19. This
                  website helps to check if a person is COVID positive or
                  negative based on the symptoms exhibited. TestifyMe gives 100%
                  correct result through a machine learning model based on a
                  verified dataset of patients.
                </p>
              </div>
            </div>

            <div className="col-xs-12 col-sm-6">
              <div className="footer-widget-area">
                <div className="widget-title">
                  <h6>News</h6>
                </div>
                <div className="widget-blog-post">
                  <div className="widget-single-blog-post d-flex">
                    <div className="widget-post-thumbnail pr-2">
                      <img src="/static/img/bg-img/xfp1.jpg.pagespeed.ic.5MXxkRnNsi.jpg" alt="" />
                    </div>
                    <div className="widget-post-content">
                      <a href="https://economictimes.indiatimes.com/coronavirus" target="_blank" rel="noreferrer">
                        CORONAVIRUS UPDATES
                      </a>
                      <p>Apr 12, 2022</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="footer-copyright">
        <div className="container">
          <div className="text-center">
            <p className="whiteText">
              Copyright &copy; All rights reserved | Developed By Rahul Das & Anisha Roy
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
