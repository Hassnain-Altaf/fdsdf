
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Linkedin, Mail, Github } from "lucide-react";
import { TeamMember } from "@/types/team";

interface TeamMemberModalProps {
  member: TeamMember | null;
  onClose: () => void;
}

const TeamMemberModal = ({ member, onClose }: TeamMemberModalProps) => {
  if (!member) return null;
  
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-xl max-w-4xl w-full max-h-[80vh] overflow-hidden animate-scale-in" 
        onClick={e => e.stopPropagation()}
      >
        <ScrollArea className="h-[80vh]">
          <div className="p-6">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="w-full md:w-1/3">
                <div className="aspect-square w-full overflow-hidden rounded-lg mb-4">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold mb-1 text-codex-navy">{member.name}</h3>
                <p className="text-codex-teal font-medium mb-6">{member.position}</p>
                
                <div className="flex space-x-4 mb-6">
                  {member.social.linkedin && (
                    <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-codex-teal transition-colors">
                      <Linkedin size={24} />
                    </a>
                  )}
                  {member.social.email && (
                    <a href={`mailto:${member.social.email}`} className="text-gray-500 hover:text-codex-teal transition-colors">
                      <Mail size={24} />
                    </a>
                  )}
                  {member.social.github && (
                    <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-codex-teal transition-colors">
                      <Github size={24} />
                    </a>
                  )}
                </div>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold mb-3 text-codex-navy">Core Skills</h4>
                  <div className="flex flex-wrap gap-2">
                    {member.skills.map((skill, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="w-full md:w-2/3">
                <h4 className="text-xl font-semibold mb-4 text-codex-navy">About</h4>
                <p className="text-gray-700 mb-6">{member.bio}</p>
                
                <h4 className="text-xl font-semibold mb-4 text-codex-navy">Experience</h4>
                <div className="space-y-4 mb-6">
                  <div>
                    <h5 className="font-medium text-codex-navy">Codex Technologies</h5>
                    <p className="text-sm text-gray-500">2018 - Present</p>
                    <p className="text-gray-700">Leading innovative solutions and driving technical excellence.</p>
                  </div>
                  <div>
                    <h5 className="font-medium text-codex-navy">Previous Company</h5>
                    <p className="text-sm text-gray-500">2012 - 2018</p>
                    <p className="text-gray-700">Developed expertise in key industry technologies.</p>
                  </div>
                </div>
                
                <Button 
                  onClick={onClose}
                  variant="outline" 
                  className="mt-4"
                >
                  Close Profile
                </Button>
              </div>
            </div>
          </div>
        </ScrollArea>
      </div>
    </div>
  );
};

export default TeamMemberModal;
