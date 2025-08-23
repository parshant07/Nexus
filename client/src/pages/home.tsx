import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Services } from "@/components/services";
import { Showcase } from "@/components/showcase";
import { Testimonials } from "@/components/testimonials";
import { FAQ } from "@/components/faq";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { Helmet } from "react-helmet-async";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Home() {
  return (
    <div className="bg-nexus-bg text-nexus-text font-inter overflow-x-hidden relative">
      <Helmet>
        <title>Nexus App Developers | AI-Native Software Development & Digital Solutions</title>
        <meta name="description" content="Leading AI-native software development company specializing in mobile apps, web development, cloud solutions, and digital transformation. Get expert consultation today." />
        <meta name="keywords" content="AI software development, mobile app development, web development, cloud solutions, digital transformation, custom software development, artificial intelligence" />
        <meta property="og:title" content="Nexus App Developers - AI-Native Software Development Company" />
        <meta property="og:description" content="Transform your business with cutting-edge AI solutions, mobile apps, and web development. Expert software development services." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="/" />
        <link rel="canonical" href="/" />
      </Helmet>
      <div className="relative z-10">
        <Navigation />
        <Hero />
        <About />
        <Services />
        <Showcase />
        <Testimonials />
        <FAQ />
      
      {/* Contact Section */}
      <section id="contact" className="py-20 bg-nexus-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
              Let's Build Something <span className="gradient-text">Amazing Together</span>
            </h2>
            <p className="text-lg text-nexus-text-light max-w-3xl mx-auto">
              Ready to transform your ideas into reality? Contact us today for a free consultation and let's discuss how we can help your business grow.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <ContactForm />

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6 text-nexus-text">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 icon-container-3d rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-nexus-primary icon-3d" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-nexus-text">Office Address</h4>
                      <p className="text-nexus-text-light">123 Innovation Drive<br />Tech Valley, CA 94043<br />United States</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 icon-container-3d rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-nexus-primary icon-3d" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-nexus-text">Phone</h4>
                      <p className="text-nexus-text-light">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 icon-container-3d rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-nexus-primary icon-3d" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg text-nexus-text">Email</h4>
                      <p className="text-nexus-text-light">hello@nexusappdev.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="neumorphism p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-nexus-primary mr-2 icon-3d" />
                  <h4 className="font-semibold text-lg text-nexus-text">Business Hours</h4>
                </div>
                <div className="space-y-2 text-nexus-text-light">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span>9:00 AM - 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span>10:00 AM - 4:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span>Closed</span>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div>
                <h4 className="font-semibold text-lg mb-4 text-nexus-text">Follow Us</h4>
                <div className="flex space-x-4">
                  <a href="#" className="w-12 h-12 icon-container-3d rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-nexus-primary icon-3d" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-12 h-12 icon-container-3d rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-nexus-primary icon-3d" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </a>
                  <a href="#" className="w-12 h-12 icon-container-3d rounded-lg flex items-center justify-center">
                    <svg className="w-6 h-6 text-nexus-primary icon-3d" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.222.083.343-.09.381-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.749-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-12.013C24.007 5.367 18.641.001 12.017.001z"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </div>
  );
}
