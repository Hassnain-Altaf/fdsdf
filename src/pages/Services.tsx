
import { ArrowRight, Code, Database, Globe, Smartphone, Cloud, Cpu, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Digital Transformation",
    description: "We guide organizations through comprehensive digital transformation journeys, reimagining business models and operations with cutting-edge technology.",
    icon: <Globe size={32} className="text-codex-teal" />,
    features: [
      "Digital strategy consulting",
      "Process automation",
      "Legacy system modernization",
      "Technology roadmap development",
      "Change management support"
    ]
  },
  {
    title: "Web Development",
    description: "Our expert team creates responsive, high-performance websites and web applications that deliver exceptional user experiences.",
    icon: <Code size={32} className="text-codex-teal" />,
    features: [
      "Custom web applications",
      "E-commerce platforms",
      "Progressive web apps",
      "CMS development",
      "API integration"
    ]
  },
  {
    title: "Mobile App Development",
    description: "We build intuitive, feature-rich mobile applications that engage users and drive business growth across platforms.",
    icon: <Smartphone size={32} className="text-codex-teal" />,
    features: [
      "iOS app development",
      "Android app development",
      "Cross-platform solutions",
      "App maintenance & support",
      "App store optimization"
    ]
  },
  {
    title: "Cloud Solutions",
    description: "Leverage the power of cloud computing with our tailored solutions for improved scalability, security, and cost efficiency.",
    icon: <Cloud size={32} className="text-codex-teal" />,
    features: [
      "Cloud migration",
      "Infrastructure as a Service (IaaS)",
      "Platform as a Service (PaaS)",
      "Cloud-native applications",
      "Hybrid cloud solutions"
    ]
  },
  {
    title: "AI & Machine Learning",
    description: "Harness the power of artificial intelligence and machine learning to gain valuable insights and automate complex processes.",
    icon: <Cpu size={32} className="text-codex-teal" />,
    features: [
      "Predictive analytics",
      "Natural language processing",
      "Computer vision solutions",
      "Recommendation systems",
      "AI-driven automation"
    ]
  },
  {
    title: "Cybersecurity",
    description: "Protect your digital assets with our comprehensive cybersecurity services designed to identify and mitigate potential threats.",
    icon: <ShieldCheck size={32} className="text-codex-teal" />,
    features: [
      "Security assessments",
      "Penetration testing",
      "Secure application development",
      "Security monitoring",
      "Incident response planning"
    ]
  }
];

const techStack = [
  "React.js", "Node.js", "Python", "AWS", "Azure", "Google Cloud", 
  "MongoDB", "PostgreSQL", "TensorFlow", "Docker", "Kubernetes", 
  "Flutter", "Swift", "Kotlin", "Angular", "Vue.js"
];

const Services = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-codex-navy to-[#162536] text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your business needs.
            Our expertise spans across various domains to help you achieve your digital goals.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">What We Offer</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            From strategic planning to technical implementation, we provide end-to-end services 
            to transform your ideas into reality.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="neumorphic-card overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
              <div className="p-8 h-full flex flex-col">
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-codex-navy">{service.title}</h3>
                <p className="text-gray-600 mb-6">{service.description}</p>
                
                <h4 className="font-semibold text-codex-navy mb-3 mt-auto">Key Features:</h4>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <span className="text-codex-teal mr-2">•</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <button className="text-codex-teal font-medium flex items-center gap-1 mt-2 hover:gap-2 transition-all">
                  Learn more <ArrowRight size={16} />
                </button>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">Our Process</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We follow a proven methodology to ensure successful outcomes for all our client projects.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-1 bg-gray-200 hidden md:block"></div>
            
            {/* Process steps */}
            <div className="space-y-12">
              {[
                { 
                  number: "01", 
                  title: "Discovery & Planning", 
                  description: "We begin by understanding your business goals, challenges, and requirements to create a detailed project plan."
                },
                { 
                  number: "02", 
                  title: "Design & Architecture", 
                  description: "Our team designs the solution architecture and user experience to ensure optimal performance and usability."
                },
                { 
                  number: "03", 
                  title: "Development", 
                  description: "Using agile methodologies, we develop the solution with regular client feedback to ensure alignment with requirements."
                },
                { 
                  number: "04", 
                  title: "Testing & Quality Assurance", 
                  description: "Rigorous testing ensures the solution meets quality standards and functions flawlessly across all scenarios."
                },
                { 
                  number: "05", 
                  title: "Deployment & Launch", 
                  description: "We manage the deployment process to ensure a smooth transition and successful launch."
                },
                { 
                  number: "06", 
                  title: "Support & Optimization", 
                  description: "Our relationship continues with ongoing support, maintenance, and continuous improvement of your solution."
                }
              ].map((step, index) => (
                <div key={index} className="flex items-start">
                  <div className="w-16 h-16 rounded-full bg-codex-teal text-white flex items-center justify-center font-bold text-xl z-10 shrink-0">
                    {step.number}
                  </div>
                  <div className="ml-6 glass-card p-6 flex-grow">
                    <h3 className="text-xl font-bold mb-2 text-codex-navy">{step.title}</h3>
                    <p className="text-gray-700">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="section-padding bg-white">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">Our Technology Stack</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            We leverage the latest technologies and frameworks to build robust, scalable solutions.
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech, index) => (
              <div key={index} className="bg-gray-100 px-6 py-3 rounded-full text-codex-navy font-medium hover:bg-codex-teal hover:text-white transition-colors">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-codex-navy to-[#162536] text-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Let's Build Something Together</h2>
          <p className="text-xl mb-8">
            Ready to transform your business with our innovative technology solutions?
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

export default Services;
