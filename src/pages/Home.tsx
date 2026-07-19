import { useEffect, useState } from "react"
import founder from "../assets/founder1.jpeg";
import home1 from "../assets/home1.jpeg";
import home2 from "../assets/home2.jpeg";
import home3 from "../assets/home3.jpeg";

/* ================= HERO IMAGES ================= */
const images: string[] = [
 home1,
 home2,
 home3
]

/* ================= FACULTY ================= */
interface Teacher {
  name: string
  role: string
  image: string
}

const teachers: Teacher[] = [
  {
    name: "Dr. Ananya Sharma",
    role: "Principal",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Ms. Kavita Rao",
    role: "Mathematics",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
  {
    name: "Mrs. Neha Verma",
    role: "Science",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
  {
    name: "Ms. Pooja Mehta",
    role: "English Literature",
    image: "https://randomuser.me/api/portraits/women/75.jpg",
  },
]

const newsItems = [
  {
    title: "Annual Cultural Fest 2025",
    description:
      "A celebration of talent, art, and creativity by our students. Join us virtually!",
    image: "https://images.unsplash.com/photo-1606851091053-0b5b29f9e993",
    link: "https://www.youtube.com/@BaranwalGirlsChannel",
  },
  {
    title: "Science Exhibition Highlights",
    description:
      "Our young scientists showcase innovative projects in physics, chemistry, and biology.",
    image: "https://images.unsplash.com/photo-1581091870620-1840be322c1c",
    link: "https://www.youtube.com/@BaranwalGirlsChannel",
  },
  {
    title: "Sports Day Memories",
    description:
      "Exciting moments from our annual sports day, promoting teamwork and discipline.",
    image: "https://images.unsplash.com/photo-1596496059807-50c0f8aaf7d6",
    link: "https://www.youtube.com/@BaranwalGirlsChannel",
  },
]

const Home = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [facultyIndex, setFacultyIndex] = useState(0)

  /* Hero Slider */
  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % images.length),
      5000
    )
    return () => clearInterval(interval)
  }, [])

  /* Faculty Slider */
  useEffect(() => {
    const interval = setInterval(
      () => setFacultyIndex((prev) => (prev + 1) % teachers.length),
      4000
    )
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[85vh] md:min-h-screen w-full overflow-hidden">
        {images.map((img, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: `url(${img})` }}
          />
        ))}

        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 min-h-[85vh] md:min-h-screen flex items-center justify-center text-center px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl text-white">
            <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl mb-6 leading-tight">
              Empowering Young Women <br />
              <span className="text-secondary">To Lead with Confidence</span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl mb-8">
              Rajendra Barenwal Girls Inter Collage is a vibrant learning community where
              academic excellence meets creativity, leadership, and compassion.
            </p>

            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/admissions"
                className="bg-accent px-6 py-3 text-white rounded-md text-base sm:text-lg hover:opacity-90 transition"
              >
                Apply Now
              </a>
              <a
                href="/about"
                className="border border-white px-6 py-3 text-white rounded-md text-base sm:text-lg hover:bg-white hover:text-black transition"
              >
                Learn More
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FACULTY SECTION ================= */}
      <section className="relative py-16 sm:py-20 md:py-28 bg-background">
        <div className="absolute top-0 left-0 w-full overflow-hidden rotate-180">
          <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="w-full h-[90px]">
            <path
              d="M0,40 C120,80 320,0 560,20 800,40 1040,80 1440,40 L1440,100 L0,100 Z"
              fill="#000000"
              fillOpacity="0.04"
            />
          </svg>
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl mb-4 text-primary">
            Meet Our Faculty
          </h2>

          <p className="max-w-2xl mx-auto mb-12 text-base sm:text-lg">
            Passionate educators dedicated to inspiring confidence, creativity,
            and academic excellence.
          </p>

          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700"
              style={{ transform: `translateX(-${facultyIndex * 100}%)` }}
            >
              {teachers.map((teacher, index) => (
                <div key={index} className="min-w-full flex justify-center">
                  <div className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 w-72 sm:w-80">
                    <img
                      src={teacher.image}
                      alt={teacher.name}
                      className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 mx-auto rounded-full object-cover border-4 border-secondary mb-6"
                    />
                    <h3 className="font-heading text-lg sm:text-xl text-primary">
                      {teacher.name}
                    </h3>
                    <p className="text-accent mt-1">{teacher.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {teachers.map((_, index) => (
              <button
                key={index}
                onClick={() => setFacultyIndex(index)}
                className={`w-3 h-3 rounded-full ${
                  facultyIndex === index ? "bg-accent" : "bg-secondary"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= FOUNDER SECTION ================= */}
      <section className="relative bg-white py-16 sm:py-20 md:py-28 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center">
              <img
                src={founder}
                alt="Founder"
                className="w-64 sm:w-72 h-auto rounded-2xl shadow-xl border-4 border-secondary"
              />
            </div>

            <div>
              <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl text-primary mb-4">
                Our Founder
              </h2>
              <h3 className="font-heading text-xl sm:text-2xl text-accent mb-6">
                Late Rajendra baranwal 
              </h3>

              <p className="text-base sm:text-lg leading-relaxed text-gray-700 mb-6">
                Rajendra baranwal Girls Inter Collage was founded with a visionary belief that
                education empowers young women to lead with confidence, values,
                and purpose. Late Rajendra baranwal dedicated her life to
                nurturing discipline, compassion, and excellence.
              </p>

              <blockquote className="pl-4 border-l-4 border-accent italic text-gray-600">
                “Education builds not just knowledge, but character and courage.”
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="relative bg-background py-16 sm:py-20 md:py-28 overflow-hidden">
  {/* 🔹 Curved Top Divider */}
  <div className="absolute top-0 left-0 w-full overflow-hidden rotate-180">
    <svg
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      className="w-full h-[80px]"
    >
      <path
        d="M0,40 C120,80 320,0 560,20 800,40 1040,80 1440,40 L1440,100 L0,100 Z"
        fill="#F8FAFC"
      />
    </svg>
  </div>

  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
    <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl mb-4 text-primary">
      Latest News & Updates
    </h2>
    <p className="max-w-2xl mx-auto mb-12 text-base sm:text-lg">
      Stay updated with our events, achievements, and student activities.
    </p>

    {/* News Grid */}
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {newsItems.map((news, index) => (
        <a
          key={index}
          href={news.link}
          target="_blank"
          rel="noopener noreferrer"
          className="group block rounded-2xl shadow-lg overflow-hidden bg-white transition transform hover:-translate-y-2 hover:shadow-2xl"
        >
          <div className="h-48 sm:h-56 overflow-hidden">
            <img
              src={news.image}
              alt={news.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>
          <div className="p-6 text-left">
            <h3 className="font-heading text-lg sm:text-xl text-primary mb-2">
              {news.title}
            </h3>
            <p className="text-gray-700 text-sm sm:text-base">{news.description}</p>
          </div>
        </a>
      ))}
    </div>

    <div className="mt-10">
      <a
        href="https://www.youtube.com/@BaranwalGirlsChannel"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block bg-accent text-white px-6 py-3 rounded-md text-base sm:text-lg hover:opacity-90 transition"
      >
        View More on YouTube
      </a>
    </div>
  </div>
</section>
    </>
  )
}

export default Home
