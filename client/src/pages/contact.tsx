import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { ContactForm } from "@/components/contact-form";
import { Helmet } from "react-helmet-async";
import { ArrowLeft, MapPin, Phone, Mail, Clock, MessageCircle, Users, Award } from "lucide-react";
import { Link } from "wouter";

export default function Contact() {
  return (
    <div className="bg-nexus-bg text-nexus-text font-inter overflow-x-hidden">
      <Helmet>
        <title>Contact Us - Nexus App Developers | Get Free Consultation & Quote</title>
        <meta name="description" content="Contact Nexus App Developers for your software development needs. Get a free consultation, project quote, and expert advice on AI, mobile, web, and cloud solutions." />
        <meta name="keywords" content="contact nexus app developers, software development consultation, get project quote, AI development contact, mobile app development inquiry" />
        <meta property="og:title" content="Contact Nexus App Developers - Free Consultation Available" />
        <meta property="og:description" content="Ready to start your software development project? Contact us for expert consultation and custom solutions." />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="/contact" />
      </Helmet>

      <Navigation />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-nexus-bg relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-nexus-primary hover:text-nexus-primary-light mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-nexus-text">
              Let's Build Something <span className="gradient-text">Amazing Together</span>
            </h1>
            <p className="text-xl md:text-2xl text-nexus-text-light max-w-4xl mx-auto">
              Ready to transform your ideas into reality? Contact us today for a free consultation and let's discuss how we can help your business grow.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8 text-nexus-text">Send Us a Message</h2>
              <ContactForm />
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-8 text-nexus-text">Get in Touch</h3>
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

      {/* Why Choose Us */}
      <section className="py-20 bg-nexus-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-nexus-text">
              Why Choose <span className="gradient-text">Nexus App Developers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="neumorphism p-6 rounded-xl text-center">
              <MessageCircle className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
              <h3 className="font-semibold text-nexus-text mb-2">Free Consultation</h3>
              <p className="text-nexus-text-light text-sm">Get expert advice and project estimates at no cost</p>
            </div>
            <div className="neumorphism p-6 rounded-xl text-center">
              <Users className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
              <h3 className="font-semibold text-nexus-text mb-2">Expert Team</h3>
              <p className="text-nexus-text-light text-sm">Experienced developers and designers at your service</p>
            </div>
            <div className="neumorphism p-6 rounded-xl text-center">
              <Award className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
              <h3 className="font-semibold text-nexus-text mb-2">Quality Assurance</h3>
              <p className="text-nexus-text-light text-sm">Rigorous testing and quality control processes</p>
            </div>
            <div className="neumorphism p-6 rounded-xl text-center">
              <Clock className="w-12 h-12 text-nexus-primary mx-auto mb-4" />
              <h3 className="font-semibold text-nexus-text mb-2">Timely Delivery</h3>
              <p className="text-nexus-text-light text-sm">On-time project completion with regular updates</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-nexus-surface">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-nexus-text">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
          </div>

          <div className="space-y-6">
            {[
              {
                question: "How long does a typical project take?",
                answer: "Project timelines vary based on complexity and scope. Simple projects can take 4-8 weeks, while complex enterprise solutions may take 3-12 months. We provide detailed timelines during the planning phase."
              },
              {
                question: "Do you provide ongoing support and maintenance?",
                answer: "Yes, we offer comprehensive support and maintenance packages to ensure your application continues to perform optimally. This includes bug fixes, updates, and feature enhancements."
              },
              {
                question: "What is your development process?",
                answer: "We follow an agile development methodology with regular client communication, iterative development, and continuous testing to ensure quality and timely delivery."
              },
              {
                question: "Can you work with our existing team?",
                answer: "Absolutely! We can integrate with your existing development team or work as your complete development partner, depending on your needs and preferences."
              }
            ].map((faq, index) => (
              <div key={index} className="neumorphism rounded-xl">
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-nexus-text mb-3">{faq.question}</h3>
                  <p className="text-nexus-text-light">{faq.answer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
