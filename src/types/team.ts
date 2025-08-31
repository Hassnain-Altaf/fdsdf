
export interface TeamMember {
  name: string;
  position: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    email?: string;
    github?: string;
  };
  skills: string[];
}
