
import { useState } from "react";
import { ArrowRight, Linkedin, Mail, Github } from "lucide-react";
import { TeamMember } from "@/types/team";

interface TeamMemberCardProps {
  member: TeamMember;
  onViewProfile: (member: TeamMember) => void;
}

const TeamMemberCard = ({ member, onViewProfile }: TeamMemberCardProps) => {
  return (
    <div className="p-6 h-full flex flex-col">
      <div className="mb-6 aspect-square w-full overflow-hidden rounded-lg">
        <img 
          src={member.image} 
          alt={member.name} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <h3 className="text-xl font-bold mb-1 text-codex-navy">{member.name}</h3>
      <p className="text-codex-teal font-medium mb-4">{member.position}</p>
      <p className="text-gray-600 mb-4 line-clamp-3">{member.bio}</p>
      
      <div className="flex space-x-3 mt-auto">
        {member.social.linkedin && (
          <a href={member.social.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-codex-teal transition-colors">
            <Linkedin size={20} />
          </a>
        )}
        {member.social.email && (
          <a href={`mailto:${member.social.email}`} className="text-gray-500 hover:text-codex-teal transition-colors">
            <Mail size={20} />
          </a>
        )}
        {member.social.github && (
          <a href={member.social.github} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-codex-teal transition-colors">
            <Github size={20} />
          </a>
        )}
      </div>
      
      <button 
        onClick={() => onViewProfile(member)}
        className="mt-4 text-codex-teal font-medium flex items-center gap-1 hover:gap-2 transition-all"
      >
        View Profile <ArrowRight size={16} />
      </button>
    </div>
  );
};

export default TeamMemberCard;
