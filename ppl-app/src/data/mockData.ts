export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  objectives: string;
  status: 'upcoming' | 'active' | 'past';
  contactCount: number;
  type: string;
}

export interface Contact {
  id: string;
  name: string;
  company: string;
  role: string;
  email: string;
  phone: string;
  linkedin: string;
  tags: string[];
  eventId: string;
  eventName: string;
  notes: string[];
  lastInteraction: string;
  matchScore?: number;
  bio?: string;
}

export interface AIFollowup {
  id: string;
  contactId: string;
  contactName: string;
  contactCompany: string;
  messagePreview: string;
  suggestedTiming: string;
  actionType: 'email' | 'linkedin' | 'call' | 'whatsapp';
  status: 'pending' | 'approved' | 'dismissed' | 'sent';
  priority: 'high' | 'medium' | 'low';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  leads: number;
  converted: number;
  lastActive: string;
}

export interface Lead {
  id: string;
  contactName: string;
  company: string;
  ownerId: string;
  ownerName: string;
  status: 'new' | 'contacted' | 'qualified' | 'proposal' | 'closed';
  lastFollowup: string;
  nextAction: string;
  value: string;
}

export const events: Event[] = [
  {
    id: 'e1',
    name: 'TechConf 2025',
    date: '2025-03-15',
    location: 'San Francisco, CA',
    description: 'The premier tech conference for innovators and entrepreneurs in Silicon Valley.',
    objectives: 'Find ML/AI partners, meet potential investors, recruit senior engineers',
    status: 'upcoming',
    contactCount: 24,
    type: 'Conference',
  },
  {
    id: 'e2',
    name: 'Startup Summit NYC',
    date: '2025-02-28',
    location: 'New York, NY',
    description: 'Connecting early-stage founders with top-tier VCs and accelerator programs.',
    objectives: 'Raise seed round, find co-founders, explore B2B partnerships',
    status: 'active',
    contactCount: 18,
    type: 'Summit',
  },
  {
    id: 'e3',
    name: 'Product Week SF',
    date: '2025-01-20',
    location: 'San Francisco, CA',
    description: 'A week-long celebration of product management and design thinking.',
    objectives: 'Learn from top PMs, network with design leaders, hire product managers',
    status: 'past',
    contactCount: 31,
    type: 'Workshop',
  },
  {
    id: 'e4',
    name: 'SaaS Growth Summit',
    date: '2025-04-10',
    location: 'Austin, TX',
    description: 'Scaling SaaS businesses from 0 to $10M ARR and beyond.',
    objectives: 'Connect with growth marketers, find channel partners, learn PLG strategies',
    status: 'upcoming',
    contactCount: 0,
    type: 'Summit',
  },
];

export const contacts: Contact[] = [
  {
    id: 'c1',
    name: 'Sarah Chen',
    company: 'Anthropic',
    role: 'Senior ML Engineer',
    email: 'sarah.chen@anthropic.com',
    phone: '+1 415 555 0101',
    linkedin: 'linkedin.com/in/sarahchen',
    tags: ['AI/ML', 'Partner', 'Hot Lead'],
    eventId: 'e1',
    eventName: 'TechConf 2025',
    notes: ['Interested in API integrations', 'Follow up about research collaboration'],
    lastInteraction: '2 days ago',
    matchScore: 94,
    bio: 'Building the future of AI safety. Previously at Google Brain.',
  },
  {
    id: 'c2',
    name: 'Marcus Johnson',
    company: 'Sequoia Capital',
    role: 'Partner',
    email: 'marcus@sequoia.com',
    phone: '+1 650 555 0102',
    linkedin: 'linkedin.com/in/marcusjohnson',
    tags: ['Investor', 'VC', 'Warm'],
    eventId: 'e2',
    eventName: 'Startup Summit NYC',
    notes: ['Sent pitch deck', 'Interested in our B2B vertical'],
    lastInteraction: '1 day ago',
    matchScore: 88,
    bio: 'Investing in early-stage B2B SaaS. $50M+ deployed.',
  },
  {
    id: 'c3',
    name: 'Priya Patel',
    company: 'Stripe',
    role: 'Head of Partnerships',
    email: 'priya.patel@stripe.com',
    phone: '+1 415 555 0103',
    linkedin: 'linkedin.com/in/priyapatel',
    tags: ['Partnership', 'Fintech', 'Warm'],
    eventId: 'e1',
    eventName: 'TechConf 2025',
    notes: ['Discussed API partnership', 'Wants demo next week'],
    lastInteraction: '3 days ago',
    matchScore: 76,
    bio: 'Building Stripe\'s partner ecosystem. Previously Plaid.',
  },
  {
    id: 'c4',
    name: 'Alex Rivera',
    company: 'OpenAI',
    role: 'Product Manager',
    email: 'alex.r@openai.com',
    phone: '+1 415 555 0104',
    linkedin: 'linkedin.com/in/alexrivera',
    tags: ['AI/ML', 'Product', 'New'],
    eventId: 'e1',
    eventName: 'TechConf 2025',
    notes: ['Met at keynote session', 'Interested in our use case'],
    lastInteraction: '5 days ago',
    matchScore: 82,
    bio: 'PM at OpenAI working on GPT integrations for enterprise.',
  },
  {
    id: 'c5',
    name: 'Jordan Lee',
    company: 'Y Combinator',
    role: 'Group Partner',
    email: 'jordan@ycombinator.com',
    phone: '+1 650 555 0105',
    linkedin: 'linkedin.com/in/jordanlee',
    tags: ['Investor', 'Accelerator', 'Hot Lead'],
    eventId: 'e2',
    eventName: 'Startup Summit NYC',
    notes: ['Loved our traction metrics', 'Invited to apply for YC S25'],
    lastInteraction: '1 week ago',
    matchScore: 91,
    bio: 'Group Partner at YC. Backed 200+ companies including Airbnb, Dropbox.',
  },
  {
    id: 'c6',
    name: 'Emma Watson',
    company: 'Figma',
    role: 'Design Lead',
    email: 'emma.w@figma.com',
    phone: '+1 415 555 0106',
    linkedin: 'linkedin.com/in/emmawatson-design',
    tags: ['Design', 'Product', 'New'],
    eventId: 'e3',
    eventName: 'Product Week SF',
    notes: ['Great product sense', 'Could be advisor'],
    lastInteraction: '2 weeks ago',
    matchScore: 65,
    bio: 'Leading design systems at Figma. Speaker and writer.',
  },
  {
    id: 'c7',
    name: 'David Kim',
    company: 'Notion',
    role: 'Growth Engineer',
    email: 'david.kim@notion.so',
    phone: '+1 415 555 0107',
    linkedin: 'linkedin.com/in/davidkim',
    tags: ['Growth', 'Engineering', 'Warm'],
    eventId: 'e3',
    eventName: 'Product Week SF',
    notes: ['Discussed PLG strategies', 'Shared growth playbook'],
    lastInteraction: '3 weeks ago',
    matchScore: 71,
    bio: 'Growth engineering at Notion. Expert in product-led growth.',
  },
  {
    id: 'c8',
    name: 'Lisa Zhang',
    company: 'a16z',
    role: 'Investment Manager',
    email: 'lisa.zhang@a16z.com',
    phone: '+1 650 555 0108',
    linkedin: 'linkedin.com/in/lisazhang',
    tags: ['Investor', 'VC', 'Hot Lead'],
    eventId: 'e2',
    eventName: 'Startup Summit NYC',
    notes: ['Requested financial model', 'Very interested in market size'],
    lastInteraction: '4 days ago',
    matchScore: 89,
    bio: 'Investment Manager at a16z focusing on enterprise software.',
  },
  {
    id: 'c9',
    name: 'Tom Nguyen',
    company: 'Salesforce',
    role: 'VP Engineering',
    email: 'tom.n@salesforce.com',
    phone: '+1 415 555 0109',
    linkedin: 'linkedin.com/in/tomnguyen',
    tags: ['Enterprise', 'Engineering', 'Partner'],
    eventId: 'e1',
    eventName: 'TechConf 2025',
    notes: ['Integration opportunity', 'Large enterprise budget'],
    lastInteraction: '1 week ago',
    matchScore: 78,
    bio: 'VP Engineering at Salesforce. 15 years in enterprise software.',
  },
];

export const aiFollowups: AIFollowup[] = [
  {
    id: 'f1',
    contactId: 'c1',
    contactName: 'Sarah Chen',
    contactCompany: 'Anthropic',
    messagePreview: 'Hi Sarah, it was great connecting at TechConf! I\'d love to explore the API integration we discussed. Are you free for a 30-min call next week?',
    suggestedTiming: 'Send today',
    actionType: 'email',
    status: 'pending',
    priority: 'high',
  },
  {
    id: 'f2',
    contactId: 'c2',
    contactName: 'Marcus Johnson',
    contactCompany: 'Sequoia Capital',
    messagePreview: 'Marcus, following up on our conversation at Startup Summit. I\'ve attached our updated deck with Q4 metrics. Would love to schedule a proper meeting.',
    suggestedTiming: 'Tomorrow morning',
    actionType: 'email',
    status: 'pending',
    priority: 'high',
  },
  {
    id: 'f3',
    contactId: 'c3',
    contactName: 'Priya Patel',
    contactCompany: 'Stripe',
    messagePreview: 'Hey Priya! Quick follow-up from TechConf - ready to schedule that product demo whenever works for you. Our integration with Stripe could really accelerate both our roadmaps.',
    suggestedTiming: 'This week',
    actionType: 'linkedin',
    status: 'pending',
    priority: 'medium',
  },
  {
    id: 'f4',
    contactId: 'c5',
    contactName: 'Jordan Lee',
    contactCompany: 'Y Combinator',
    messagePreview: 'Jordan, thanks so much for the encouragement at Startup Summit! We\'ve submitted our YC application. Excited about the possibility of joining the S25 batch.',
    suggestedTiming: 'Send now',
    actionType: 'email',
    status: 'approved',
    priority: 'high',
  },
  {
    id: 'f5',
    contactId: 'c8',
    contactName: 'Lisa Zhang',
    contactCompany: 'a16z',
    messagePreview: 'Hi Lisa, attaching our financial model as requested. We\'re projecting 3x growth this year. Happy to walk through the assumptions on a call.',
    suggestedTiming: 'Send today',
    actionType: 'email',
    status: 'sent',
    priority: 'high',
  },
];

export const teamMembers: TeamMember[] = [
  {
    id: 't1',
    name: 'Paras Gupta',
    role: 'Founder & CEO',
    email: 'paras@pplai.com',
    leads: 12,
    converted: 5,
    lastActive: 'Now',
  },
  {
    id: 't2',
    name: 'Aisha Patel',
    role: 'Head of Sales',
    email: 'aisha@pplai.com',
    leads: 18,
    converted: 8,
    lastActive: '1 hour ago',
  },
  {
    id: 't3',
    name: 'Ryan Torres',
    role: 'Business Dev',
    email: 'ryan@pplai.com',
    leads: 9,
    converted: 3,
    lastActive: '3 hours ago',
  },
  {
    id: 't4',
    name: 'Mei Lin',
    role: 'Partnerships',
    email: 'mei@pplai.com',
    leads: 14,
    converted: 6,
    lastActive: 'Yesterday',
  },
];

export const leads: Lead[] = [
  {
    id: 'l1',
    contactName: 'Sarah Chen',
    company: 'Anthropic',
    ownerId: 't1',
    ownerName: 'Paras Gupta',
    status: 'qualified',
    lastFollowup: '2 days ago',
    nextAction: 'Schedule demo',
    value: '$50K',
  },
  {
    id: 'l2',
    contactName: 'Marcus Johnson',
    company: 'Sequoia Capital',
    ownerId: 't2',
    ownerName: 'Aisha Patel',
    status: 'proposal',
    lastFollowup: '1 day ago',
    nextAction: 'Send updated deck',
    value: '$500K',
  },
  {
    id: 'l3',
    contactName: 'Priya Patel',
    company: 'Stripe',
    ownerId: 't1',
    ownerName: 'Paras Gupta',
    status: 'contacted',
    lastFollowup: '3 days ago',
    nextAction: 'Product demo',
    value: '$120K',
  },
  {
    id: 'l4',
    contactName: 'Tom Nguyen',
    company: 'Salesforce',
    ownerId: 't3',
    ownerName: 'Ryan Torres',
    status: 'new',
    lastFollowup: '1 week ago',
    nextAction: 'Discovery call',
    value: '$200K',
  },
  {
    id: 'l5',
    contactName: 'Lisa Zhang',
    company: 'a16z',
    ownerId: 't4',
    ownerName: 'Mei Lin',
    status: 'proposal',
    lastFollowup: '4 days ago',
    nextAction: 'Send financials',
    value: '$1M',
  },
];

export const currentUser = {
  name: 'Paras Gupta',
  title: 'Founder & CEO',
  company: 'PPL AI',
  email: 'paras@pplai.com',
  phone: '+1 415 555 0100',
  linkedin: 'linkedin.com/in/parasgupta',
  website: 'pplai.com',
  bio: 'Building the future of professional networking. Former engineer at Google. YC alum. Passionate about AI and human connections.',
};

export const activityFeed = [
  { id: 'a1', type: 'connection', text: 'New connection with Sarah Chen at TechConf 2025', time: '2 hours ago', icon: 'user' },
  { id: 'a2', type: 'followup', text: 'AI suggested follow-up for Marcus Johnson approved', time: '4 hours ago', icon: 'check' },
  { id: 'a3', type: 'event', text: 'You joined TechConf 2025', time: '1 day ago', icon: 'calendar' },
  { id: 'a4', type: 'connection', text: 'New connection with Lisa Zhang at Startup Summit', time: '1 day ago', icon: 'user' },
  { id: 'a5', type: 'note', text: 'Added notes for Priya Patel', time: '2 days ago', icon: 'file' },
];
