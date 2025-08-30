import { Star } from "lucide-react";
import { useQuery } from "@tanstack/react-query";

interface Testimonial {
  id: string;
  clientName: string;
  clientTitle: string | null;
  company: string | null;
  testimonial: string;
  rating: number | null;
  avatarUrl: string | null;
  isActive: boolean;
  order: number;
}

export function Testimonials() {
  const { data: testimonials, isLoading } = useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      const response = await fetch("/api/testimonials");
      if (!response.ok) throw new Error("Failed to fetch testimonials");
      return response.json();
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
  });

  return (
    <section id="testimonials" className="py-20 bg-nexus-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
            What Our <span className="gradient-text">Clients Say</span>
          </h2>
          <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with Nexus App Developers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {isLoading ? (
            // Loading skeleton
            [...Array(3)].map((_, index) => (
              <div key={index} className="neumorphism p-8 rounded-2xl animate-pulse">
                <div className="flex mb-4 space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-5 h-5 bg-nexus-surface rounded"></div>
                  ))}
                </div>
                <div className="h-16 bg-nexus-surface rounded mb-6"></div>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-nexus-surface rounded-full mr-4"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-nexus-surface rounded mb-2"></div>
                    <div className="h-3 bg-nexus-surface rounded w-2/3"></div>
                  </div>
                </div>
              </div>
            ))
          ) : testimonials && testimonials.length > 0 ? (
            testimonials.filter(testimonial => testimonial.isActive).slice(0, 3).map((testimonial) => (
              <div key={testimonial.id} className="neumorphism p-8 rounded-2xl">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-nexus-primary fill-current" />
                  ))}
                </div>
                <p className="text-nexus-text-light mb-6 italic">"{testimonial.testimonial}"</p>
                <div className="flex items-center">
                  <img
                    src={testimonial.avatarUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(testimonial.clientName)}&background=0ea5e9&color=fff`}
                    alt={testimonial.clientName}
                    className="w-12 h-12 rounded-full mr-4 neumorphism"
                  />
                  <div>
                    <div className="font-semibold text-nexus-text">{testimonial.clientName}</div>
                    <div className="text-sm text-nexus-text-light">
                      {testimonial.clientTitle ? `${testimonial.clientTitle}${testimonial.company ? `, ${testimonial.company}` : ''}` : testimonial.company || ''}
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center py-8">
              <p className="text-nexus-text-secondary">No testimonials available at the moment.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
