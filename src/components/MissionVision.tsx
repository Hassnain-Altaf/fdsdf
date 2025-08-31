
import { Card } from "@/components/ui/card";
import { Target, Eye, Heart } from "lucide-react";

interface ValueCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ValueCard = ({ icon, title, description }: ValueCardProps) => (
  <Card className="transition-all duration-300 hover:shadow-xl border-none shadow-md overflow-hidden">
    <div className="p-6 h-full flex flex-col items-center text-center">
      <div className="w-16 h-16 flex items-center justify-center mb-4 rounded-full bg-gradient-to-br from-codex-teal/20 to-codex-navy/10 text-codex-teal">
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3 text-codex-navy">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  </Card>
);

const MissionVision = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <ValueCard 
        icon={<Target size={36} />}
        title="Our Mission"
        description="To empower businesses to thrive in the digital era by delivering innovative, scalable, and future-proof technology solutions that drive real business value."
      />
      <ValueCard 
        icon={<Eye size={36} />}
        title="Our Vision"
        description="To be the leading catalyst for digital transformation, recognized globally for our expertise, innovation, and commitment to excellence in every project we undertake."
      />
      <ValueCard 
        icon={<Heart size={36} />}
        title="Our Values"
        description="Excellence, integrity, innovation, collaboration, and client success are the core values that guide our approach to every partnership and project."
      />
    </div>
  );
};

export default MissionVision;
