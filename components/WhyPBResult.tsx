import Image from "next/image";
import WhyChooseUs1 from "@/assets/whychooseus1.jpg";
import WhyChooseUs2 from "@/assets/whychooseus2.jpg";
import WhyChooseUs3 from "@/assets/whychooseus3.jpg";
import WhyChooseUs4 from "@/assets/whychooseus4.jpg";

export default function WhyPBResult() {
  const benefits = [
    // {
    //   category: "For School Administrators",
    //   items: [
    //     "Streamlined result processing across all state schools",
    //     "Reduced administrative workload and paperwork",
    //     "Centralized data management system",
    //     "State-wide standardized reporting",
    //   ],
    //   image: WhyChooseUs1,
    //   gradient: "from-green-500 to-green-600",
    // },
    {
      category: "For Teachers",
      items: [
        "Easy result entry and grading tools",
        "Quick access to student performance data",
        "Automated calculation and aggregation",
        "Time-saving report generation",
      ],
      image: WhyChooseUs2,
      gradient: "from-purple-500 to-purple-600",
    },
    {
      category: "For Parents",
      items: [
        "Real-time access to children's results",
        "Instant notifications and updates",
        "Historical performance tracking",
        "Better parent-teacher communication",
      ],
      image: WhyChooseUs3,
      gradient: "from-green-500 to-green-600",
    },
    {
      category: "For State Government",
      items: [
        "Comprehensive educational data analytics",
        "Policy-making insights and trends",
        "State-wide performance monitoring",
        "Resource allocation optimization",
      ],
      image: WhyChooseUs4,
      gradient: "from-[#7275b9] to-purple-800",
    },
  ];

  return (
    <section id="why-pbresult" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4 text-gray-900">
            Why Choose PBResult?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            A comprehensive solution designed to benefit everyone in the
            educational ecosystem across Kwara State
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] i use gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 overflow-hidden border border-gray-100"
            >
              <div className="bg-white p-6 text-center">
                <div className="relative w-full h-40 flex items-center justify-center mb-4">
                  <Image
                    src={benefit.image}
                    alt={benefit.category}
                    fill
                    className="object-contain"
                  />
                </div>
                <div
                  className={`bg-gradient-to-r ${benefit.gradient} p-3 rounded-lg`}
                >
                  <h3 className="text-xl font-bold text-white">
                    {benefit.category}
                  </h3>
                </div>
              </div>
              <div className="p-6">
                <ul className="space-y-3">
                  {benefit.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="flex items-start">
                      <span className={`text-green-600 mr-2 mt-1`}>✓</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
