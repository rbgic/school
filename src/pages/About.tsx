const About = () => (
  <section className="py-16 px-6 bg-white">
    <div className="max-w-6xl mx-auto">
      
      {/* Heading */}
      <div className="text-center mb-12 mt-10">
        <h2 className="font-heading text-4xl font-bold text-gray-800 mb-4">
          About Baranawal Girls Inter Collage
        </h2>
        <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Baranewal Girls Inter Collage is committed to empowering young women through
          academic excellence, leadership development, creativity, and strong moral values.
          We provide a nurturing environment where students grow into confident,
          responsible, and future-ready individuals.
        </p>
      </div>

      {/* Mission & Vision */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="bg-gray-50 p-6 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-semibold mb-3">Our Mission</h3>
          <p className="text-gray-600">
            To provide quality education that inspires intellectual curiosity,
            confidence, discipline, and lifelong learning among students.
          </p>
        </div>

        <div className="bg-gray-50 p-6 rounded-2xl shadow-sm">
          <h3 className="text-2xl font-semibold mb-3">Our Vision</h3>
          <p className="text-gray-600">
            To shape future leaders who contribute positively to society through
            knowledge, integrity, and compassion.
          </p>
        </div>
      </div>

      {/* Highlights */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
        <div className="p-6 bg-green-50 rounded-2xl">
          <h4 className="text-3xl font-bold text-green-700">15+</h4>
          <p className="text-gray-600 mt-2">Years of Excellence</p>
        </div>

        <div className="p-6 bg-pink-50 rounded-2xl">
          <h4 className="text-3xl font-bold text-pink-700">1000+</h4>
          <p className="text-gray-600 mt-2">Students</p>
        </div>

        <div className="p-6 bg-blue-50 rounded-2xl">
          <h4 className="text-3xl font-bold text-blue-700">50+</h4>
          <p className="text-gray-600 mt-2">Experienced Teachers</p>
        </div>

        <div className="p-6 bg-yellow-50 rounded-2xl">
          <h4 className="text-3xl font-bold text-yellow-700">Smart</h4>
          <p className="text-gray-600 mt-2">Digital Classrooms</p>
        </div>
      </div>
    </div>
  </section>
)

export default About