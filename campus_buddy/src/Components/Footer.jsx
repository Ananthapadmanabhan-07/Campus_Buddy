import React from 'react'

function Footer() {
  return (
    <div>
       <footer className="bg-gray-900 text-white py-8 px-4" style={{marginTop:"60px"}}>
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 d-flex "style={{backgroundColor: '#002147'}} >
        <div>
          <h2 className="text-xl font-semibold mb-2">  <i className="fa-solid fa-play fa-beat p-3  "></i>Campus budddy</h2>
          <p className="text-sm text-gray-400" style={{width:"500px",marginLeft:"30px"}}>
          Our college is a reputed institution committed to academic excellence and student development.It offers a wide range of undergraduate and postgraduate programs across various disciplines. The campus is equipped with modern infrastructure, digital classrooms, and advanced labs.
          </p>
        </div>
        <div style={{marginLeft:"150px"}}>
          <h2 className="text-xl font-semibold mb-2">Quick Links</h2>
          <ul className="text-sm text-gray-400 space-y-1">
            <li><a href="#" className="hover:text-white">Home</a></li>
            <li><a href="#" className="hover:text-white">Landing Page</a></li>
            <li><a href="#" className="hover:text-white">Watch History</a></li>
          </ul>
        </div>
        <div>
          <h2 className="text-xl font-semibold mb-2" style={{marginLeft:"400px"}}>Follow Us</h2>
          <div className="flex space-x-4" style={{marginLeft:"400px"}}>
          <ul className="text-sm text-gray-400 space-y-1">
            <li><a href="#" className="hover:text-white">facebook</a></li>
            <li><a href="#" className="hover:text-white">twitter</a></li>
            <li><a href="#" className="hover:text-white">whatsapp</a></li>
            <li><a href="#" className="hover:text-white">gmail</a></li>
          </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500" style={{backgroundColor:"blue",width:"100%"}}>
        © {new Date().getFullYear()} YourCompany. All rights reserved.
      </div>
    </footer>
    </div>
  )
}

export default Footer
