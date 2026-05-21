import React from 'react'

const Footer = () => {
   return (
    <footer className="text-[#737373] md:px-10 ">
      <p className="py-20 font-bold text-center">Developer by Gabis Ribeiro</p>
    
    <div className="grid grid-cols-2 md:grid-cols-4 text-sm pb-10 max-auto justify-items-center font-bold">
        <ul className="flex flex-col space-y-2">
            <li>FAQ</li>
            <li>Investor Relations</li>
            <li>Privacy</li>
            <li>Speed Test</li>
        </ul>
        
        <ul className="flex flex-col space-y-2">
            <li>Help Center</li>
            <li>Jobs</li>
            <li>Cookie Preferences</li>
            <li>Legal Notices</li>
        </ul>
     

        <ul className="flex flex-col space-y-2">
            <li>Account</li>
            <li>Ways to Watch</li>
            <li>Corporate Information</li>
            <li>Only on Netflix</li>
        </ul>

        <ul className="flex flex-col space-y-2">
            <li>Media Center</li>
            <li>Terms of Use</li>
            <li>Contact Us</li>            
        </ul>  
        
    </div>      
    </footer>
  )
}

export default Footer