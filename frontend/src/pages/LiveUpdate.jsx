import { useState, useEffect } from 'react'
import axios from 'axios'
import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import './LiveUpdate.css'

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)

const countryList = [
    { name: 'Global', code: 'GL' },
    { name: 'India', code: 'IN' },
    { name: 'USA', code: 'US' },
    { name: 'Spain', code: 'ES' },
    { name: 'Italy', code: 'IT' },
    { name: 'France', code: 'FR' },
    { name: 'Germany', code: 'DE' },
    { name: 'UK', code: 'GB' },
    { name: 'Brazil', code: 'BR' },
    { name: 'Canada', code: 'CA' },
    { name: 'Russia', code: 'RU' },
    { name: 'Japan', code: 'JP' },
]

function LiveUpdate() {
  const [stats, setStats] = useState({
    cases: 0,
    recovered: 0,
    deaths: 0,
    newCases: 0,
    newRecovered: 0,
    newDeaths: 0,
    country: 'Global'
  })
  const [chartData, setChartData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedCountry, setSelectedCountry] = useState('Global')

  useEffect(() => {
    // Attempt to get user's country
    const getUserCountry = async () => {
        try {
            const res = await axios.get("https://api.ipgeolocation.io/ipgeo?apiKey=14c7928d2aef416287e034ee91cd360d")
            const countryCode = res.data.country_code2
            const countryMatch = countryList.find(c => c.code === countryCode)
            if (countryMatch) {
                setSelectedCountry(countryMatch.name)
                fetchData(countryMatch.name)
            } else {
                fetchData('Global')
            }
        } catch (error) {
            fetchData('Global')
        }
    }
    getUserCountry()
  }, [])

  const fetchData = async (country) => {
    setLoading(true)
    try {
      let historyUrl = `https://disease.sh/v3/covid-19/historical/${country}?lastdays=30`
      if (country === 'Global') {
        historyUrl = "https://disease.sh/v3/covid-19/historical/all?lastdays=30"
      }

      const response = await axios.get(historyUrl)
      const data = response.data.timeline || response.data
      
      const dates = Object.keys(data.cases)
      const cases = Object.values(data.cases)
      const recovered = Object.values(data.recovered)
      const deaths = Object.values(data.deaths)

      const lastIdx = cases.length - 1
      const prevIdx = cases.length - 2

      setStats({
        cases: cases[lastIdx],
        recovered: recovered[lastIdx],
        deaths: deaths[lastIdx],
        newCases: cases[lastIdx] - cases[prevIdx],
        newRecovered: recovered[lastIdx] - recovered[prevIdx],
        newDeaths: deaths[lastIdx] - deaths[prevIdx],
        country: country
      })

      setChartData({
        labels: dates.map(d => {
            const date = new Date(d);
            return `${date.getDate()} ${date.toLocaleString('default', { month: 'short' })}`
        }),
        datasets: [
          {
            label: 'Cases',
            data: cases,
            borderColor: '#FFF',
            backgroundColor: 'rgba(255, 255, 255, 0.5)',
            tension: 0.1
          },
          {
            label: 'Recovered',
            data: recovered,
            borderColor: '#009688',
            backgroundColor: 'rgba(0, 150, 136, 0.5)',
            tension: 0.1
          },
          {
            label: 'Deaths',
            data: deaths,
            borderColor: '#f44336',
            backgroundColor: 'rgba(244, 67, 54, 0.5)',
            tension: 0.1
          },
        ],
      })
    } catch (error) {
      console.error("Error fetching covid data", error)
    } finally {
      setLoading(false)
    }
  }

  const handleCountryChange = (e) => {
    const country = e.target.value
    setSelectedCountry(country)
    fetchData(country)
  }

  return (
    <div className="live-update-page" style={{ backgroundImage: "url('/static/img/bg-img/coronavirus.jpg')", backgroundSize: 'cover' }}>
      <div className="container">
        <div className="medica-about-text text-center pt-5">
          <h2 className="whiteText"><span> COVID-19 STATS </span></h2>
        </div>

        <div className="stats-container">
          <div className="country-selector text-center mb-4">
              <select value={selectedCountry} onChange={handleCountryChange} className="country-select">
                  {countryList.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>
          </div>

          {loading ? (
            <div className="text-center whiteText">Loading...</div>
          ) : (
            <>
              <div className="latest-report">
                <div className="row">
                  <div className="col-12 col-md-4">
                    <div className="stat-card total-cases">
                      <div className="title">Total Cases</div>
                      <div className="value">{stats.cases.toLocaleString()}</div>
                      <div className="new-value">+{stats.newCases.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="stat-card recovered">
                      <div className="title">Recovered</div>
                      <div className="value">{stats.recovered.toLocaleString()}</div>
                      <div className="new-value">+{stats.newRecovered.toLocaleString()}</div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="stat-card deaths">
                      <div className="title">Deaths</div>
                      <div className="value">{stats.deaths.toLocaleString()}</div>
                      <div className="new-value">+{stats.newDeaths.toLocaleString()}</div>
                    </div>
                  </div>
                </div>
              </div>

              {chartData && (
                <div className="chart-container">
                  <Line 
                    data={chartData} 
                    options={{
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        y: { ticks: { color: "#FFF" }, grid: { color: "rgba(255,255,255,0.1)" } },
                        x: { ticks: { color: "#FFF" }, grid: { color: "rgba(255,255,255,0.1)" } }
                      },
                      plugins: {
                        legend: { labels: { color: "#FFF" } }
                      }
                    }} 
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default LiveUpdate
