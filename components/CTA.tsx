import Link from "next/link";

export default function CTA() {
  return (
    <section
      id="results"
      className="py-20 bg-gradient-to-r from-green-600 via-green-700 to-purple-600 text-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
            Ready to Check Your Results?
          </h2>
          <p className="text-xl sm:text-2xl mb-10 text-green-50 max-w-2xl mx-auto">
            Access your academic results quickly and securely through our
            PBResult portal. Get instant access to your grades, transcripts, and
            performance insights.
          </p>
          <a
            href="https://studenthub.pbresultvault.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-5 bg-white text-green-700 font-bold text-lg rounded-lg shadow-2xl hover:shadow-3xl transform hover:-translate-y-2 hover:scale-105 transition-all duration-300 hover:bg-green-50"
          >
            Check Student Results →
          </a>
        </div>
      </div>
    </section>
  );
}
