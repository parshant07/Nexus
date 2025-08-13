import { Star } from "lucide-react";

export function Testimonials() {
  const testimonials = [
    {
      name: "Michael Rodriguez",
      position: "CEO, TechStart Inc.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
      content: "Nexus App Developers transformed our business with their AI-powered solution. The team's expertise and dedication exceeded our expectations. Our efficiency increased by 40% within the first month."
    },
    {
      name: "Sarah Chen",
      position: "Founder, InnovateLab",
      image: "https://images.unsplash.com/photo-1494790108755-2616b332c14c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
      content: "The mobile app they developed for us is outstanding. The user experience is seamless, and the performance is exceptional. Our user engagement increased by 250%."
    },
    {
      name: "David Thompson",
      position: "CTO, GlobalTech",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=60&h=60",
      content: "Professional, innovative, and reliable. Nexus delivered our cloud migration project on time and under budget. Their technical expertise is unmatched."
    }
  ];

  return (
    <section id="testimonials" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            What Our <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Clients Say</span>
          </h2>
          <p className="text-lg text-gray-200 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with Nexus App Developers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="glass-effect p-8 rounded-2xl">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-cyan-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-200 mb-6 italic">"{testimonial.content}"</p>
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full mr-4 border-2 border-white/20"
                />
                <div>
                  <div className="font-semibold text-white">{testimonial.name}</div>
                  <div className="text-sm text-gray-300">{testimonial.position}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
