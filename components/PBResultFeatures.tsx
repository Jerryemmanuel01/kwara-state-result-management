export default function PBResultFeatures() {
  const features = [
    {
      title: 'Automated Result Compilation',
      description: 'Streamlined process for compiling student results with accuracy and efficiency, reducing manual errors across all state schools.',
      icon: '📊',
      color: 'green',
    },
    {
      title: 'Grade Analysis',
      description: 'Comprehensive analytics and insights into student performance, helping identify areas for improvement at both school and state levels.',
      icon: '📈',
      color: 'purple',
    },
    {
      title: 'Student Data Security',
      description: 'Advanced encryption and secure storage ensure student information remains private and protected across the entire system.',
      icon: '🔒',
      color: 'green',
    },
    {
      title: 'Parent Access Portal',
      description: 'Parents can easily access their children\'s results, attendance, and academic progress in real-time from any location.',
      icon: '👨‍👩‍👧‍👦',
      color: 'purple',
    },
    {
      title: 'Performance Insights',
      description: 'Detailed reports and visualizations that help teachers, administrators, and government officials make data-driven decisions.',
      icon: '📋',
      color: 'green',
    },
    {
      title: 'State-Wide Integration',
      description: 'Unified platform connecting all secondary schools in Kwara State, enabling seamless data sharing and communication.',
      icon: '🌐',
      color: 'purple',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-b from-white to-green-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            PBResult Platform Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover how PBResult revolutionizes result management and enhances the educational experience 
            for schools, teachers, parents, and government bodies across Kwara State.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border-t-4 border-transparent hover:border-green-600"
            >
              <div className={`text-5xl mb-4 text-center ${
                feature.color === 'green' ? 'text-green-600' : 'text-purple-600'
              }`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                {feature.title}
              </h3>
              <p className="text-gray-600 text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
