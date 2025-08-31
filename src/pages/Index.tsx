
import { ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const serviceCards = [
  {
    title: "Digital Transformation",
    description: "Modernize your business with cutting-edge digital solutions that drive growth and efficiency.",
    icon: "📊",
  },
  {
    title: "Web Development",
    description: "Create responsive, engaging websites that convert visitors into customers.",
    icon: "🖥️",
  },
  {
    title: "Mobile App Development",
    description: "Reach users wherever they are with intuitive, powerful mobile applications.",
    icon: "📱",
  },
  {
    title: "Cloud Solutions",
    description: "Scale your business with secure, reliable cloud infrastructure and services.",
    icon: "☁️",
  },
  {
    title: "AI & Machine Learning",
    description: "Leverage data-driven insights with custom AI solutions tailored to your needs.",
    icon: "🤖",
  },
  {
    title: "Cybersecurity",
    description: "Protect your digital assets with enterprise-grade security solutions.",
    icon: "🔒",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    position: "CTO, InnovateTech",
    quote: "Codex Technologies transformed our digital presence and streamlined our operations. Their expertise in AI-driven solutions gave us a competitive edge.",
    image: "https://randomuser.me/api/portraits/women/1.jpg",
  },
  {
    name: "Michael Chen",
    position: "CEO, FutureSystems",
    quote: "Working with Codex was a game-changer for our business. Their team delivered beyond our expectations and on schedule.",
    image: "https://randomuser.me/api/portraits/men/2.jpg",
  },
  {
    name: "Emma Rivera",
    position: "Marketing Director, GrowthHub",
    quote: "Our web traffic increased by 200% after Codex redesigned our platform. Their attention to UX details makes them stand out.",
    image: "https://randomuser.me/api/portraits/women/3.jpg",
  },
];

const partnerLogos = [
  "Google", "Microsoft", "Amazon", "Oracle", "IBM", "Salesforce"
];

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-codex-navy via-[#162536] to-[#1a2530] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8" data-aos="fade-right" data-aos-duration="800">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                Innovating the Future with <span className="text-codex-teal">Cutting-Edge</span> Solutions
              </h1>
              <p className="text-lg md:text-xl text-gray-300">
                We help businesses transform and thrive in the digital age with custom software solutions, 
                strategic consulting, and emerging technologies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/contact">
                  <Button className="btn-primary text-base">
                    Get a Free Consultation
                  </Button>
                </Link>
                <Link to="/services">
                  <Button variant="outline" className="bg-transparent border-white text-white hover:bg-white/10 text-base">
                    Explore Our Services
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative" data-aos="fade-up" data-aos-duration="1000">
              <div className="relative w-full h-[450px] rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-1.2.1&auto=format&fit=crop&w=1600&q=80" 
                  alt="Digital Innovation" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-codex-navy/30 to-codex-teal/20 backdrop-blur-[2px]"></div>
                
                {/* Floating Elements for Modern Look */}
                <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg animate-float">
                  <div className="text-4xl">💡</div>
                </div>
                <div className="absolute bottom-10 left-10 bg-white/10 backdrop-blur-md p-4 rounded-xl border border-white/20 shadow-lg animate-float" style={{animationDelay: "1s"}}>
                  <div className="text-4xl">⚡</div>
                </div>
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md p-6 rounded-full border border-white/20 shadow-lg animate-pulse-slow">
                  <div className="text-6xl">🚀</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-gray-50">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We offer a comprehensive range of technology services to help your business thrive in the digital landscape.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {serviceCards.map((service, index) => (
            <Card 
              key={index} 
              className="overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 border-none"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <div className="p-6 h-full flex flex-col bg-white rounded-lg shadow-sm hover:shadow-md transition-all">
                <div className="w-16 h-16 flex items-center justify-center rounded-2xl mb-6 bg-gradient-to-br from-codex-teal/10 to-codex-navy/5 text-4xl">{service.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-codex-navy">{service.title}</h3>
                <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
                <Link to="/services" className="text-codex-teal font-medium flex items-center gap-1 mt-auto hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} />
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="section-padding bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-codex-navy">Why Choose Us?</h2>
            <p className="text-lg text-gray-600 mb-8">
              At Codex Technologies, we combine technical expertise with strategic thinking to deliver solutions 
              that drive real business value.
            </p>
            
            <div className="space-y-4">
              {[
                "Expert team with deep industry knowledge",
                "Tailored solutions for your unique challenges",
                "Agile methodology for faster delivery",
                "Continuous support and maintenance",
                "Focus on ROI and business outcomes"
              ].map((point, index) => (
                <div 
                  key={index} 
                  className="flex items-start gap-3"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <CheckCircle className="text-codex-teal mt-1" size={20} />
                  <p className="text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="space-y-8" data-aos="fade-left">
            <div className="grid grid-cols-3 gap-6 text-center">
              {[
                { number: "100+", label: "Projects Delivered" },
                { number: "50+", label: "Satisfied Clients" },
                { number: "10+", label: "Years Experience" }
              ].map((stat, index) => (
                <div 
                  key={index} 
                  className="glass-card p-6"
                  data-aos="flip-up"
                  data-aos-delay={index * 150}
                >
                  <div className="text-3xl md:text-4xl font-bold text-codex-teal mb-2">{stat.number}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
            
            <div className="p-6 bg-gray-50 rounded-xl" data-aos="zoom-in">
              <h3 className="text-lg font-medium mb-4 text-center text-codex-navy">Trusted Partners</h3>
              <div className="flex flex-wrap justify-center gap-6">
                {partnerLogos.map((logo, index) => (
                  <div 
                    key={index} 
                    className="text-gray-400 font-bold text-lg hover:text-codex-navy transition-colors"
                    data-aos="fade-up"
                    data-aos-delay={index * 50}
                  >
                    {logo}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-50">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">What Our Clients Say</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our clients have to say about working with us.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card 
              key={index} 
              className="overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={index * 200}
            >
              <div className="p-6">
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-semibold text-codex-navy">{testimonial.name}</h4>
                    <p className="text-sm text-gray-500">{testimonial.position}</p>
                  </div>
                </div>
                <p className="text-gray-700 italic">"{testimonial.quote}"</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-codex-navy to-[#162536] text-white text-center" data-aos="fade-up">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Scale Your Business?</h2>
          <p className="text-xl mb-8">
            Let's talk about how our solutions can help you achieve your business goals.
          </p>
          <Link to="/contact">
            <Button className="btn-primary text-lg px-8">Let's Talk</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
