export default function Footer() {
  return (
    <footer className="bg-black text-white pt-16 pb-10">
      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <div>
          <h3 className="text-2xl font-serif font-bold mb-6">PLH Building Services</h3>
          <p className="text-gray-400 font-sans mb-6">
            Elite garage conversion and home renovation specialists serving the North West and Midlands.
          </p>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider text-gray-200">Contact</h4>
          <ul className="space-y-4 text-gray-400 font-sans">
            <li>
              <a href="tel:+447794725652" className="hover:text-[#0066ff] transition-colors">
                +44 7794 725652
              </a>
            </li>
            <li>
              <a href="mailto:hall7ie7@live.co.uk" className="hover:text-[#0066ff] transition-colors">
                hall7ie7@live.co.uk
              </a>
            </li>
            <li>Glossop, United Kingdom</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider text-gray-200">Services</h4>
          <ul className="space-y-4 text-gray-400 font-sans">
            <li>Garage Conversions</li>
            <li>Structural Building & Extensions</li>
            <li>Kitchen & Bathroom Installations</li>
            <li>Multi-Trade Construction</li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-bold mb-6 uppercase tracking-wider text-gray-200">Ready to start?</h4>
          <a
            href="#contact"
            className="inline-block bg-[#0066ff] text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-700 hover:scale-105 hover:shadow-[0_0_15px_rgba(0,102,255,0.5)] transition-all duration-300"
          >
            Get a Free Construction Estimate
          </a>
        </div>
      </div>
      
      <div className="border-t border-gray-800 pt-8 mt-8 text-center text-gray-500 font-sans">
        <p>&copy; {new Date().getFullYear()} PLH Building Services & Garage Conversions. All rights reserved.</p>
        <p className="mt-2 text-sm">plhbuildingservices.co.uk | garage-conversion-company.co.uk</p>
      </div>
    </footer>
  );
}
