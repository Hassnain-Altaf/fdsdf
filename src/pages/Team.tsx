
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamMemberCard from "@/components/TeamMemberCard";
import TeamMemberModal from "@/components/TeamMemberModal";
import { TeamMember } from "@/types/team";

const Team = () => {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  const teamMembers: TeamMember[] = [
    {
      name: "Alex Morgan",
      position: "CEO & Founder",
      bio: "Alex founded Codex Technologies with a vision to revolutionize how businesses approach digital transformation. With over 15 years of experience in tech leadership, Alex has guided the company from a small startup to an industry leader.",
      image: "https://randomuser.me/api/portraits/men/32.jpg",
      social: {
        linkedin: "https://linkedin.com/in/alexmorgan",
        email: "alex@codextechnologies.com",
        github: "https://github.com/alexmorgan"
      },
      skills: ["Strategic Leadership", "Business Development", "Digital Transformation", "Enterprise Architecture"]
    },
    {
      name: "Sarah Chen",
      position: "CTO",
      bio: "Sarah leads our technical strategy and oversees all engineering teams. She brings deep expertise in cloud architecture, AI, and scalable systems design. Prior to joining Codex, Sarah was a principal engineer at Google.",
      image: "https://randomuser.me/api/portraits/women/44.jpg",
      social: {
        linkedin: "https://linkedin.com/in/sarahchen",
        email: "sarah@codextechnologies.com",
        github: "https://github.com/sarahchen"
      },
      skills: ["Cloud Architecture", "AI/ML", "Systems Design", "Engineering Leadership"]
    },
    {
      name: "Marcus Johnson",
      position: "Lead Software Architect",
      bio: "Marcus oversees the technical design of our enterprise solutions. With expertise in distributed systems and microservices architecture, he ensures our solutions are scalable, secure, and future-proof.",
      image: "https://randomuser.me/api/portraits/men/52.jpg",
      social: {
        linkedin: "https://linkedin.com/in/marcusjohnson",
        email: "marcus@codextechnologies.com",
        github: "https://github.com/marcusjohnson"
      },
      skills: ["Microservices", "Distributed Systems", "System Architecture", "Cloud Native Applications"]
    },
    {
      name: "Priya Patel",
      position: "Director of Product",
      bio: "Priya transforms client needs into product strategies that deliver real business value. Her background in UX design and product management helps bridge the gap between technical capabilities and user needs.",
      image: "https://randomuser.me/api/portraits/women/29.jpg",
      social: {
        linkedin: "https://linkedin.com/in/priyapatel",
        email: "priya@codextechnologies.com"
      },
      skills: ["Product Strategy", "UX Design", "Market Research", "Agile Methodologies"]
    },
    {
      name: "David Kim",
      position: "Head of AI & Machine Learning",
      bio: "David leads our AI initiatives, developing cutting-edge solutions for predictive analytics, computer vision, and natural language processing. His research background and practical experience drive innovation in our AI offerings.",
      image: "https://randomuser.me/api/portraits/men/64.jpg",
      social: {
        linkedin: "https://linkedin.com/in/davidkim",
        email: "david@codextechnologies.com",
        github: "https://github.com/davidkim"
      },
      skills: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision"]
    },
    {
      name: "Sophia Rodriguez",
      position: "Director of Client Services",
      bio: "Sophia ensures our clients receive exceptional service throughout their journey with Codex. Her team manages project delivery, client communication, and long-term relationship development.",
      image: "https://randomuser.me/api/portraits/women/17.jpg",
      social: {
        linkedin: "https://linkedin.com/in/sophiarodriguez",
        email: "sophia@codextechnologies.com"
      },
      skills: ["Client Relationship Management", "Project Management", "Strategic Planning", "Team Leadership"]
    }
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 bg-gradient-to-br from-codex-navy to-[#162536] text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto" data-aos="fade-up">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Team</h1>
            <p className="text-xl text-gray-300">
              The experts driving innovation and excellence at Codex Technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="section-padding bg-white">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-codex-navy">Our Leadership</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Meet the visionaries and experts who guide our strategy and drive our success.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <Card 
              key={index} 
              className="overflow-hidden transition-all duration-500 hover:shadow-xl hover:-translate-y-2 border-none shadow-md"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <TeamMemberCard member={member} onViewProfile={setSelectedMember} />
            </Card>
          ))}
        </div>
      </section>

      {/* Team Culture */}
      <section className="section-padding bg-gray-50" data-aos="fade-up">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-codex-navy">Our Work Culture</h2>
            <p className="text-lg text-gray-700">
              At Codex Technologies, we believe that great work comes from a culture of innovation, 
              collaboration, and continuous learning.
            </p>
            <div className="space-y-4">
              {[
                "Collaborative environment that fosters creativity and innovation",
                "Focus on work-life balance and employee wellbeing",
                "Continuous learning and professional development opportunities",
                "Inclusive culture that values diversity of thought and background",
                "Regular team events and activities to build strong relationships"
              ].map((point, index) => (
                <div key={index} className="flex items-start gap-3" data-aos="fade-right" data-aos-delay={index * 100}>
                  <div className="min-w-5 h-5 rounded-full bg-codex-teal mt-1"></div>
                  <p className="text-gray-700">{point}</p>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl" data-aos="fade-left">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" 
                alt="Codex Technologies Team Culture" 
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="section-padding bg-white text-center" data-aos="fade-up">
        <h2 className="text-3xl font-bold mb-6 text-codex-navy">Join Our Team</h2>
        <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
          We're always looking for talented individuals who share our passion for innovation and excellence.
          Join us in building the future of technology.
        </p>
        <Button className="btn-primary">
          View Open Positions <ArrowRight size={16} className="ml-2" />
        </Button>
      </section>

      {/* Team Member Modal */}
      <TeamMemberModal member={selectedMember} onClose={() => setSelectedMember(null)} />

      <Footer />
    </div>
  );
};

export default Team;
