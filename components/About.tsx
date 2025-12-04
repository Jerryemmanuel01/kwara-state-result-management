export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-12 text-gray-900">
            About Kwara State Result Management System
          </h2>
          
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 text-center mb-8 leading-relaxed">
              The Kwara State Result Management System is a comprehensive digital platform designed to 
              revolutionize academic record management across all secondary schools in Kwara State. Our 
              mission is to provide a unified, efficient, and transparent system that enhances educational 
              administration while ensuring seamless communication between schools, students, parents, and 
              government educational bodies.
            </p>

            <div className="grid md:grid-cols-2 gap-8 mt-12">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg border-l-4 border-green-600">
                <h3 className="text-2xl font-bold text-green-800 mb-4">Our Mission</h3>
                <p className="text-gray-700">
                  To establish a centralized, secure, and user-friendly result management system that 
                  streamlines academic record-keeping, improves data accuracy, and facilitates better 
                  educational planning and decision-making across Kwara State.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg border-l-4 border-purple-600">
                <h3 className="text-2xl font-bold text-purple-800 mb-4">Our Vision</h3>
                <p className="text-gray-700">
                  To become the leading state-wide educational technology platform that connects all 
                  stakeholders, promotes transparency in academic assessment, and empowers data-driven 
                  educational policies for improved learning outcomes.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-12">
              <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">System Benefits</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { title: 'Centralized Management', icon: '🎯', color: 'green' },
                  { title: 'Data Security', icon: '🔒', color: 'purple' },
                  { title: 'Real-Time Access', icon: '⚡', color: 'green' },
                  { title: 'State-Wide Coverage', icon: '🗺️', color: 'purple' },
                ].map((value, idx) => (
                  <div
                    key={idx}
                    className="text-center p-6 rounded-lg bg-gray-50 hover:bg-gradient-to-br hover:from-green-50 hover:to-purple-50 transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className="text-4xl mb-3">{value.icon}</div>
                    <h4 className="text-xl font-semibold text-gray-900">{value.title}</h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Key Features */}
            <div className="mt-12 bg-gradient-to-r from-green-50 to-purple-50 p-8 rounded-xl">
              <h3 className="text-2xl font-bold text-center mb-6 text-gray-900">Key Objectives</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="flex items-start">
                  <span className="text-green-600 mr-3 mt-1">✓</span>
                  <p className="text-gray-700">
                    Unify result compilation and management processes across all secondary schools in Kwara State
                  </p>
                </div>
                <div className="flex items-start">
                  <span className="text-purple-600 mr-3 mt-1">✓</span>
                  <p className="text-gray-700">
                    Enhance transparency and accountability in academic record-keeping and grading
                  </p>
                </div>
                <div className="flex items-start">
                  <span className="text-green-600 mr-3 mt-1">✓</span>
                  <p className="text-gray-700">
                    Facilitate seamless communication between educational stakeholders
                  </p>
                </div>
                <div className="flex items-start">
                  <span className="text-purple-600 mr-3 mt-1">✓</span>
                  <p className="text-gray-700">
                    Enable data-driven insights for educational policy and curriculum development
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
