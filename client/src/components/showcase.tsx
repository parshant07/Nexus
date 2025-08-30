export function Showcase() {
  const projects = [
    {
      title: "AI-Powered E-commerce Platform",
      description: "A revolutionary e-commerce platform with AI-driven recommendations, real-time inventory management, and predictive analytics that increased sales by 300%.",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["React Native", "TensorFlow", "Node.js"],
      result: "300% Sales Increase"
    },
    {
      title: "Smart Healthcare Management System",
      description: "An intelligent healthcare platform with patient monitoring, appointment scheduling, and AI-based diagnosis assistance that serves 10,000+ patients.",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&h=400",
      technologies: ["Flutter", "Python", "AI/ML"],
      result: "10,000+ Patients Served"
    }
  ];

  const stats = [
    { value: "95%", label: "Client Retention Rate" },
    { value: "40%", label: "Average Performance Boost" },
    { value: "2x", label: "Faster Development" },
    { value: "100%", label: "On-Time Delivery" }
  ];

  return (
    <section id="showcase" className="py-20 bg-nexus-surface">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
            Discover how we've helped businesses transform their digital presence with innovative solutions and cutting-edge technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {projects.map((project, index) => (
            <div key={index} className="neumorphism rounded-2xl overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 object-cover"
              />
              <div className="p-8">
                <h3 className="text-2xl font-semibold mb-4 text-nexus-text">{project.title}</h3>
                <p className="text-nexus-text-light mb-6">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="neumorphism-inset text-nexus-primary px-3 py-1 rounded-lg text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-nexus-text-light">Results</div>
                    <div className="text-nexus-primary font-semibold">{project.result}</div>
                  </div>
                  <a href="/portfolio" className="text-nexus-primary hover:text-nexus-text transition-colors">
                    View Case Study →
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-16">
          <a href="/portfolio" className="inline-flex items-center px-8 py-4 text-white bg-nexus-primary hover:bg-nexus-primary-dark rounded-lg transition-colors group text-lg">
            View Complete Portfolio
            <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>

        {/* Project Statistics */}
        <div className="grid md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center neumorphism p-6 rounded-xl">
              <div className="text-3xl font-bold text-nexus-primary mb-2">{stat.value}</div>
              <div className="text-sm text-nexus-text-light">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
