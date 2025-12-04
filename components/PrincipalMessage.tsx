import Image from "next/image";
import CommissionerImg from "@/assets/Kwara-commissioner.jpeg";

export default function PrincipalMessage() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold text-center mb-12 text-gray-900">
            Transforming Education Through Technology
          </h2>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="md:flex">
              {/* Commissioner Image */}
              <div className="md:w-1/3 flex items-center justify-center p-6 md:p-8">
                <div className="relative w-full max-w-[300px] aspect-[3/4] rounded-lg overflow-hidden">
                  <Image
                    src={CommissionerImg}
                    alt="Hon. (Dr.) Lawal Olalekan Olohungbebe, Commissioner for Education and Human Capital Development, Kwara State"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>

              {/* Message Content */}
              <div className="md:w-2/3 p-6 md:p-12 flex flex-col justify-center">
                <div className="mb-6">
                  <p className="text-base text-gray-600 mb-6 leading-relaxed">
                    The introduction of the Kwara State Result Management System
                    represents a significant step forward in our commitment to
                    digital transformation in education. This innovative
                    platform, powered by PBResult, will revolutionize how we
                    manage academic records, ensuring transparency, efficiency,
                    and accessibility for all stakeholders.
                  </p>

                  <blockquote className="border-l-4 border-green-600 pl-6 py-2 my-6">
                    <p className="text-lg sm:text-xl text-gray-800 leading-relaxed italic">
                      "Today marks a pivotal moment in our collective journey to
                      transform education in Kwara State and prepare our
                      students and teachers for the demands of a rapidly
                      evolving digital world."
                    </p>
                  </blockquote>

                  <p className="text-base text-gray-600 leading-relaxed">
                    Through this system, we are not just digitizing our
                    processes—we are creating a foundation for better
                    educational outcomes, improved accountability, and enhanced
                    communication between schools, students, parents, and our
                    ministry. This initiative aligns with our vision of making
                    Kwara State a leader in educational excellence through
                    technology.
                  </p>
                </div>

                <footer className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-xl font-semibold text-gray-900">
                    Hon. (Dr.) Lawal Olalekan Olohungbebe
                  </p>
                  <p className="text-gray-600">
                    Commissioner for Education and Human Capital Development,
                    Kwara State
                  </p>
                </footer>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
