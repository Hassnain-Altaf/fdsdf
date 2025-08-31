
import { ArrowRight, Clock, Star, Users, Shield, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const AboutUs = () => {
  const coreValues = [
    {
      title: "Innovation",
      description: "We constantly seek new ways to solve complex problems and drive technological advancement.",
      icon: <Zap size={32} className="text-codex-teal" />,
    },
    {
      title: "Excellence",
      description: "We are committed to delivering the highest quality in everything we do.",
      icon: <Star size={32} className="text-codex-teal" />,
    },
    {
      title: "Integrity",
      description: "We build relationships based on trust, transparency, and ethical practices.",
      icon: <Shield size={32} className="text-codex-teal" />,
    },
    {
      title: "Collaboration",
      description: "We work closely with our clients and each other to achieve shared success.",
      icon: <Users size={32} className="text-codex-teal" />,
    },
  ];

  const milestones = [
    {
      year: "2012",
      title: "Company Founded",
      description: "Codex Technologies was established with a vision to provide innovative tech solutions.",
    },
    {
      year: "2015",
      title: "Expanded Services",
      description: "Introduced AI and Machine Learning capabilities to our service portfolio.",
    },
    {
      year: "2018",
      title: "Global Expansion",
      description: "Opened new offices in Europe and Asia to serve our growing international client base.",
    },
    {
      year: "2021",
      title: "Strategic Partnerships",
      description: "Formed key alliances with leading technology providers to enhance our capabilities.",
    },
    {
      year: "2023",
      title: "Industry Recognition",
      description: "Received multiple awards for innovation and excellence in digital solutions.",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-codex-navy to-[#162536] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto" data-aos="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Codex Technologies</h1>
            <p className="text-xl text-gray-300">
              Pioneers in digital innovation, building solutions that shape the future of technology.
            </p>
          </div>
        </div>
      </section>

      {/* About the Company */}
      <section className="section-padding bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6" data-aos="fade-right">
            <h2 className="text-3xl md:text-4xl font-bold text-codex-navy">Our Story</h2>
            <p className="text-lg text-gray-700">
              Founded with a vision to revolutionize technology, Codex Technologies has been empowering businesses with innovative software solutions for a decade.
            </p>
            <p className="text-lg text-gray-700">
              We started as a small team of passionate developers and have grown into a global technology partner trusted by businesses of all sizes. Our journey has been defined by a commitment to excellence, continuous innovation, and client success.
            </p>
            <p className="text-lg text-gray-700">
              Today, we're proud to be at the forefront of digital transformation, helping organizations across industries leverage technology to solve complex problems and achieve their strategic objectives.
            </p>
          </div>
          <div className="relative" data-aos="fade-left">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
              <div className="absolute inset-0 bg-gradient-to-br from-codex-teal/20 to-purple-500/20 backdrop-blur-sm rounded-lg"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                  alt="Codex Technologies Team" 
                  className="w-full h-full object-cover rounded-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="section-padding bg-gray-50 relative">
        {/* Decorative element */}
        <div className="absolute top-0 left-0 w-full h-20 bg-gradient-to-b from-white to-transparent"></div>
        
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-codex-navy">Our Mission & Vision</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <div 
              className="glass-card p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              data-aos="flip-left"
            >
              <div className="absolute -top-6 -left-6 w-20 h-20 bg-codex-teal/10 rounded-full"></div>
              <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-codex-teal/10 rounded-full"></div>
              
              <div className="text-4xl mb-4 text-codex-teal">🎯</div>
              <h3 className="text-xl font-bold mb-4 text-codex-navy">Our Mission</h3>
              <p className="text-lg text-gray-700">
                To deliver innovative technology solutions that empower businesses to thrive in an ever-evolving digital landscape.
              </p>
            </div>
            
            <div 
              className="glass-card p-8 hover:shadow-lg transition-all duration-300 relative overflow-hidden"
              data-aos="flip-right"
            >
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-purple-500/10 rounded-full"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-purple-500/10 rounded-full"></div>
              
              <div className="text-4xl mb-4 text-purple-500">🔭</div>
              <h3 className="text-xl font-bold mb-4 text-codex-navy">Our Vision</h3>
              <p className="text-lg text-gray-700">
                To be the global leader in transformative digital solutions, recognized for excellence, innovation, and positive impact.
              </p>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold mb-10 text-center text-codex-navy" data-aos="fade-up">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <Card 
                key={index} 
                className="p-6 text-center hover:shadow-lg hover:-translate-y-2 transition-all duration-300"
                data-aos="zoom-in"
                data-aos-delay={index * 100}
              >
                <div className="flex justify-center mb-4">{value.icon}</div>
                <h3 className="text-xl font-bold mb-3 text-codex-navy">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="section-padding bg-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center text-codex-navy" data-aos="fade-up">Our Journey</h2>
        
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gray-200"></div>
          
          {/* Timeline items */}
          <div className="space-y-20">
            {milestones.map((milestone, index) => (
              <div key={index} className="relative">
                {/* Year bubble */}
                <div 
                  className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-codex-teal text-white flex items-center justify-center font-bold z-10"
                  data-aos="zoom-in"
                >
                  {milestone.year}
                </div>
                
                {/* Content */}
                <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${index % 2 === 0 ? 'md:grid-flow-dense' : ''}`}>
                  <div 
                    className={`glass-card p-6 ${index % 2 === 0 ? 'md:col-start-2' : ''}`}
                    data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
                  >
                    <div className="flex items-center mb-3">
                      <Clock size={20} className="mr-2 text-codex-teal" />
                      <h3 className="text-xl font-bold text-codex-navy">{milestone.title}</h3>
                    </div>
                    <p className="text-gray-700">{milestone.description}</p>
                  </div>
                  <div></div> {/* Empty div for spacing */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team CTA */}
      <section className="section-padding bg-gray-50 text-center" data-aos="fade-up">
        <h2 className="text-3xl font-bold mb-6 text-codex-navy">Want to be part of our journey?</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
          We're always looking for talented individuals who share our passion for innovation and excellence.
        </p>
        <Link to="/team">
          <Button className="btn-primary">
            Meet Our Team <ArrowRight size={16} className="ml-2" />
          </Button>
        </Link>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-codex-navy to-[#162536] text-white text-center" data-aos="fade-up">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Build Something Amazing Together</h2>
          <p className="text-xl mb-8">
            Ready to transform your business with innovative technology solutions?
          </p>
          <Link to="/contact">
            <Button className="btn-primary text-lg px-8">Contact Us Today</Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default AboutUs;
