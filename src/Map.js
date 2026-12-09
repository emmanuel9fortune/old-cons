import React from 'react'
import './map.css'
import { LocationOn } from '@mui/icons-material'

function Map() {
  return (
   <div className='mab_bod'>
        <h2>Location <LocationOn style={{color:'grey'}} /></h2>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '500px', width:'95%' }}>
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d814162.2480868424!2d126.3135456986195!3d37.14505941361924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357cbd7ed704fa6f%3A0xfed7f7277d0914a2!2sLBC%20Express%20-%20South%20Korea%20Branch!5e0!3m2!1sen!2sng!4v1747385090589!5m2!1sen!2sng" 
        width="100%" 
        height="450" 
        style={{border:'none'}} 
        allowfullscreen="" 
        loading="lazy" 
        referrerpolicy="no-referrer-when-downgrade"></iframe>
    </div>
   </div>
  )
}

export default Map