import { 
  Calendar, 
  Mail, 
  Share2, 
  Search, 
  Headphones, 
  CheckCircle, 
  Clock, 
  Star, 
  Users,
  Linkedin,
  Instagram,
  Twitter,
  Briefcase
} from 'lucide-react';

export const SOCIAL_LINKS = [
  { name: 'LinkedIn', icon: Linkedin, url: '#' },
  { name: 'Instagram', icon: Instagram, url: '#' },
  { name: 'Twitter', icon: Twitter, url: '#' },
  { name: 'Upwork', icon: Briefcase, url: '#' },
];

export const SERVICES = [
  {
    title: 'Administrative Support',
    description: 'Managing your day-to-day operations so you can focus on growth.',
    icon: Calendar,
  },
  {
    title: 'Email & Calendar',
    description: 'Inbox zero strategies and seamless scheduling management.',
    icon: Mail,
  },
  {
    title: 'Social Media Scheduling',
    description: 'Consistent presence across all your social platforms.',
    icon: Share2,
  },
  {
    title: 'Data Entry & Research',
    description: 'Detailed market research and accurate data organization.',
    icon: Search,
  },
  {
    title: 'Customer Support',
    description: 'Delivering exceptional experiences to your clients.',
    icon: Headphones,
  },
];

export const SKILLS = [
  'Communication',
  'Organization',
  'Time Management',
  'Attention to Detail',
  'Project Management',
  'Problem Solving'
];

export const TOOLS = [
  { name: 'Google Workspace', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg' },
  { name: 'Microsoft Office', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg' },
  { name: 'Canva', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
  { name: 'Notion', icon: 'https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png' },
  { name: 'Trello', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/trello/trello-plain.svg' },
];

export const WHY_CHOOSE_ME = [
  { title: 'Reliable & Professional', desc: 'Consistency you can count on, every single day.', icon: CheckCircle },
  { title: 'Quick Response Time', desc: 'Always available when you need urgent support.', icon: Clock },
  { title: 'Client-Focused', desc: 'Your business goals become my priority.', icon: Users },
  { title: 'On-Time Delivery', desc: 'Deadlines are sacred. I never miss one.', icon: Star },
];