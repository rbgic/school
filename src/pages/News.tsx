const newsPosts = [
  {
    id: 1,
    title: 'Annual Science & Innovation Fair',
    description:
      'Students showcased robotics, AI, and creative science projects during our annual exhibition.',
    image:
      'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop',
    instagram:
      'https://www.instagram.com/',
  },
  {
    id: 2,
    title: 'Inter-School Debate Championship',
    description:
      'Our students secured first position in the city-level debate competition.',
    image:
      'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop',
    instagram:
      'https://www.instagram.com/',
  },
  {
    id: 3,
    title: 'Parent-Teacher Conference',
    description:
      'Interactive sessions were conducted to discuss academic growth and student progress.',
    image:
      'https://images.unsplash.com/photo-1513258496099-48168024aec0?q=80&w=1200&auto=format&fit=crop',
    instagram:
      'https://www.instagram.com/',
  },
]

const News = () => {
  return (
    <section className="py-16 px-6 bg-gray-50 mt-10">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-800 mb-4 font-heading">
            News & Events
          </h2>

          <p className="text-gray-600 max-w-2xl mx-auto">
            Stay updated with the latest activities, achievements, and memorable
            moments from Evergreen Girls Academy.
          </p>
        </div>

        {/* Instagram Style Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {newsPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition duration-300"
            >
              {/* Image */}
              <div className="relative group overflow-hidden">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-72 object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <a
                    href={post.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black px-5 py-2 rounded-full font-medium hover:bg-pink-500 hover:text-white transition"
                  >
                    View on Instagram
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-pink-500 to-yellow-400 flex items-center justify-center text-white font-bold">
                    E
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Rajendra Baranwal Girls Inter collage
                    </h4>
                    <p className="text-sm text-gray-500">School Updates</p>
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm leading-relaxed mb-5">
                  {post.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Latest Event</span>

                  <a
                    href={post.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-pink-600 font-medium hover:text-pink-700"
                  >
                    Open Instagram →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default News
