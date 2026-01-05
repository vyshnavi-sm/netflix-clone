import React from 'react'
import "./Footer.css"
import YouTubeIcon from '@mui/icons-material/YouTube';
import TwitterIcon from '@mui/icons-material/Twitter';
import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';


const Footer = () => {
  return (
    <div className='footer'>
      <div className='footer-icons'>
    <YouTubeIcon />
    <TwitterIcon />
    <FacebookIcon />
    <InstagramIcon />

      </div>
      <ul>
        <li>Audio Description</li>
        <li>Help Centre</li>
        <li>Gift Cards</li>
        <li>Media Centre</li>
        <li>Investor Relations</li>
        <li>Jobs</li>
        <li>Terms of use</li>
        <li>Privacy</li>
        <li>Legal Notices</li>
        <li>Cookie Prefernces</li>
        <li>Corporate Information</li>
        <li>Contact Us</li>


      </ul>
      
      <p className='copyright-text'> © 2026 Netflix Clone. All rights reserved.
</p>
    </div>
  )
}

export default Footer
