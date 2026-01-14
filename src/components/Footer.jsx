const Footer = () => (
  <footer className="bg-gray-800 text-white py-16">
    <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
      <div>
        <h3 className="text-xl font-bold mb-4">Tutor & Allied Solutions</h3>
        <p className="text-gray-300 mb-4">Empowering Kenyan education through innovative technology solutions.</p>
        <div className="flex space-x-4">
          <a href="#" className="text-gray-300 hover:text-white">Facebook</a>
          <a href="#" className="text-gray-300 hover:text-white">Twitter</a>
          <a href="#" className="text-gray-300 hover:text-white">LinkedIn</a>
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-4">Products</h4>
        <ul className="space-y-2">
          <li><a href="#" className="text-gray-300 hover:text-white">School Websites</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">Learning Management System</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">Biometric Attendance</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">Student Registry</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4">Solutions</h4>
        <ul className="space-y-2">
          <li><a href="#" className="text-gray-300 hover:text-white">For Primary Schools</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">For High Schools</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">For Institutions</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">Homeschooling</a></li>
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-4">Support</h4>
        <ul className="space-y-2">
          <li><a href="#" className="text-gray-300 hover:text-white">Help Center</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">Contact Us</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">System Status</a></li>
          <li><a href="#" className="text-gray-300 hover:text-white">Documentation</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-gray-700 mt-8 pt-8 text-center">
      <div className="flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-300">© 2024 Tutor & Allied Solutions. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="text-gray-300 hover:text-white">Privacy Policy</a>
          <a href="#" className="text-gray-300 hover:text-white">Terms of Service</a>
          <a href="#" className="text-gray-300 hover:text-white">Cookie Policy</a>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer