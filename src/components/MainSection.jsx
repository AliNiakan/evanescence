import './MainSection.css'
import Logo from '/Evanescence__logo.svg'
import { ExternalLink } from "lucide-react";
const Main = () => {
  return (
    <div className='section main-section' id='#'>
      <div className='main-img-container'>
        <img className='main-img' src={Logo} />
      </div>
      <div className='main-link-container'>
        <a href='https://evanescence.com/' target='_blank'>Visit official website</a>
        <ExternalLink  style={{ marginLeft: "6px", verticalAlign: "middle" , marginBottom: "2px" }} />
      </div>
    </div>
  )
}

export default Main