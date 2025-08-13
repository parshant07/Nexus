import { Navigation } from "@/components/navigation";
import { ContactForm } from "@/components/contact-form";
import { Footer } from "@/components/footer";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-nexus-black text-white font-inter min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h1>
            <p className="text-lg text-gray-300 max-w-3xl mx-auto">
              Ready to start your next project? We'd love to hear from you. Contact us today and let's discuss how we can help bring your ideas to life.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <ContactForm />
            
            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-nexus-cyan rounded-lg flex items-center justify-center">
                      <MapPin className="w-6 h-6 text-nexus-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Office Address</h4>
                      <p className="text-gray-300">123 Innovation Drive<br />Tech Valley, CA 94043<br />United States</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-nexus-cyan rounded-lg flex items-center justify-center">
                      <Phone className="w-6 h-6 text-nexus-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Phone</h4>
                      <p className="text-gray-300">+1 (555) 123-4567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-nexus-cyan rounded-lg flex items-center justify-center">
                      <Mail className="w-6 h-6 text-nexus-black" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Email</h4>
                      <p className="text-gray-300">hello@nexusappdev.com</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div className="glass-effect p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <Clock className="w-6 h-6 text-nexus-cyan mr-2" />
                  <h4 className="font-semibold text-lg">Business Hours</h4>
                </div>
                <div className="space-y-2 text-gray-300">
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
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
