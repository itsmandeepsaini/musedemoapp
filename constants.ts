
import { UserProfile, Review, ChatSession, Transaction, Campaign } from './types';

export const NICHES = ['Lifestyle', 'Beauty', 'Tech', 'Fitness', 'Travel', 'Food', 'Fashion', 'Gaming'];

export const MOCK_USERS: UserProfile[] = [
  {
    id: '1',
    role: 'influencer',
    name: 'Sarah Jenkins',
    handle: '@sarahstyles',
    email: 'sarah@example.com',
    avatar: 'https://picsum.photos/id/64/200/200',
    bio: 'Minimalist fashion enthusiast and sustainable living advocate. I help brands tell authentic stories through clean aesthetics.',
    niche: ['Fashion', 'Lifestyle'],
    followers: 12500,
    engagementRate: 4.2,
    location: 'London, UK',
    minRate: 150,
    portfolio: ['https://picsum.photos/id/100/400/400', 'https://picsum.photos/id/101/400/400', 'https://picsum.photos/id/102/400/400'],
    rating: 4.8,
    reviewCount: 12,
    website: 'https://sarahjenkins.style',
    socialLinks: {
        instagram: 'https://instagram.com/sarahstyles',
        twitter: 'https://twitter.com/sarahstyles',
        youtube: 'https://youtube.com/c/sarahstyles'
    },
    aboutMe: "Hi there! I'm Sarah, a digital creator based in London with a passion for sustainable fashion and mindful living. My journey started five years ago when I decided to document my transition to a zero-waste lifestyle. Since then, I've built a community of like-minded individuals who care about the planet as much as they care about style. I specialize in creating high-quality, editorial-style content that highlights the beauty of ethical brands. When I'm not shooting content, you can find me exploring local vintage markets or tending to my urban garden."
  },
  {
    id: '2',
    role: 'influencer',
    name: 'Davide Rossi',
    handle: '@davide_tech',
    email: 'davide@example.com',
    avatar: 'https://picsum.photos/id/91/200/200',
    bio: 'Tech reviewer focused on productivity setups and developer tools. Making complex tech accessible.',
    niche: ['Tech', 'Gaming'],
    followers: 45000,
    engagementRate: 3.5,
    location: 'Milan, Italy',
    minRate: 300,
    portfolio: ['https://picsum.photos/id/103/400/400', 'https://picsum.photos/id/104/400/400'],
    rating: 4.9,
    reviewCount: 34,
    website: 'https://daviderossi.tech',
    socialLinks: {
        twitter: 'https://twitter.com/davide_tech',
        youtube: 'https://youtube.com/c/davidetvreviews',
        linkedin: 'https://linkedin.com/in/daviderossi'
    },
    aboutMe: "I'm Davide, a software engineer turned tech content creator. I believe that technology should empower us, not overwhelm us. My content focuses on reviewing the latest developer tools, productivity software, and desk setups to help professionals work smarter. With a background in Computer Science, I bring a technical depth to my reviews while keeping them accessible to a general audience. I love collaborating with innovative hardware and software companies pushing the boundaries of what's possible."
  },
  {
    id: '3',
    role: 'influencer',
    name: 'Emily Chen',
    handle: '@emilyeats',
    email: 'emily@example.com',
    avatar: 'https://picsum.photos/id/65/200/200',
    bio: 'Plant-based recipes and culinary adventures. Exploring the intersection of health and flavor.',
    niche: ['Food', 'Health'],
    followers: 8200,
    engagementRate: 5.8,
    location: 'San Francisco, USA',
    minRate: 200,
    portfolio: ['https://picsum.photos/id/106/400/400', 'https://picsum.photos/id/107/400/400', 'https://picsum.photos/id/108/400/400'],
    rating: 5.0,
    reviewCount: 8,
    socialLinks: {
        instagram: 'https://instagram.com/emilyeats',
        tiktok: 'https://tiktok.com/@emilyeats'
    },
    aboutMe: "Welcome to my kitchen! I'm Emily, a food photographer and recipe developer. My mission is to prove that plant-based eating doesn't have to be boring or restrictive. I love experimenting with global flavors and fresh, seasonal ingredients. My content is vibrant, fun, and educational, aiming to inspire even the most skeptical eaters to try more veggies. I've partnered with major organic food brands and local farmers' markets to bring farm-to-table concepts to life online."
  },
  {
    id: '4',
    role: 'influencer',
    name: 'Marcus Thorne',
    handle: '@fitmarcus',
    email: 'marcus@example.com',
    avatar: 'https://picsum.photos/id/177/200/200',
    bio: 'Certified personal trainer. Helping busy professionals stay fit with 15-minute home workouts.',
    niche: ['Fitness', 'Health'],
    followers: 22000,
    engagementRate: 2.9,
    location: 'New York, USA',
    minRate: 250,
    portfolio: ['https://picsum.photos/id/110/400/400', 'https://picsum.photos/id/111/400/400'],
    rating: 4.5,
    reviewCount: 15,
    website: 'https://fitwithmarcus.com',
    socialLinks: {
        instagram: 'https://instagram.com/fitmarcus',
        youtube: 'https://youtube.com/fitmarcus',
        facebook: 'https://facebook.com/fitmarcus'
    },
    aboutMe: "Fitness shouldn't be a chore—it should be a celebration of what your body can do. I'm Marcus, a certified personal trainer with over 10 years of experience in the industry. I realized that the biggest barrier to fitness for most people is time, so I developed the '15-Minute Fit' philosophy. My content provides quick, effective workouts that can be done anywhere, anytime. I'm passionate about mental health as much as physical health and often discuss the connection between the two."
  },
  {
    id: 'b1',
    role: 'brand',
    name: 'Glow Cosmetics',
    companyName: 'Glow Cosmetics',
    email: 'brand@muse.com',
    avatar: 'https://picsum.photos/id/20/200/200',
    coverImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200',
    location: 'Los Angeles, CA',
    industry: 'Beauty & Wellness',
    companySize: '50-200 Employees',
    foundedYear: '2018',
    website: 'https://glowcosmetics.com',
    description: "At Glow Cosmetics, we believe beauty should be clean, inclusive, and effortless. Founded in 2018, we set out to create skincare-infused makeup that enhances your natural radiance without compromising on ingredients. Our products are 100% vegan, cruelty-free, and sustainably packaged. We are always looking for authentic voices to join our community and help us spread the glow.",
    values: ['Clean Ingredients', 'Sustainability', 'Inclusivity', 'Transparency'],
    socialLinks: {
      instagram: 'https://instagram.com/glowcosmetics',
      tiktok: 'https://tiktok.com/@glowcosmetics',
      linkedin: 'https://linkedin.com/company/glowcosmetics'
    }
  }
];

export const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: 'cmp1',
    brandId: 'b1',
    brandName: 'Glow Cosmetics',
    brandAvatar: 'https://picsum.photos/id/20/200/200',
    title: 'Summer Skincare Launch',
    description: 'Looking for beauty influencers to review our new organic SPF line. Must have engaged audience interested in clean beauty.',
    niche: ['Beauty', 'Lifestyle'],
    budget: '$500 - $1,200',
    deadline: 'Oct 30, 2023',
    location: 'Remote / US',
    postedAt: '2 days ago'
  },
  {
    id: 'cmp2',
    brandId: 'b2',
    brandName: 'TechNova',
    brandAvatar: 'https://picsum.photos/id/3/200/200',
    title: 'Wireless Earbuds Review',
    description: 'Tech enthusiasts needed to test our noise-cancelling earbuds in urban environments. Video content preferred.',
    niche: ['Tech', 'Gaming'],
    budget: '$300 - $800',
    deadline: 'Nov 15, 2023',
    location: 'Remote',
    postedAt: '5 hours ago'
  },
  {
    id: 'cmp3',
    brandId: 'b3',
    brandName: 'Wanderlust Gear',
    brandAvatar: 'https://picsum.photos/id/10/200/200',
    title: 'Sustainable Backpack Campaign',
    description: 'Seeking travel photographers to showcase our recycled backpacks in outdoor settings.',
    niche: ['Travel', 'Fashion'],
    budget: '$1,000 - $2,500',
    deadline: 'Nov 01, 2023',
    location: 'Europe / UK',
    postedAt: '1 week ago'
  },
  {
    id: 'cmp4',
    brandId: 'b4',
    brandName: 'FitFuel',
    brandAvatar: 'https://picsum.photos/id/75/200/200',
    title: 'Protein Shake Challenge',
    description: '30-day fitness challenge partners needed. Daily stories + 2 reels required.',
    niche: ['Fitness', 'Health'],
    budget: '$2,000 Flat',
    deadline: 'Oct 25, 2023',
    location: 'US Only',
    postedAt: '3 days ago'
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    authorId: 'b1',
    authorName: 'Glow Cosmetics',
    targetId: '1',
    rating: 5,
    comment: 'Sarah was incredible to work with. Delivered high-quality assets ahead of schedule.',
    date: '2 days ago'
  },
  {
    id: 'r2',
    authorId: 'b2',
    authorName: 'TechNova',
    targetId: '1',
    rating: 4,
    comment: 'Great engagement on the post, but communication was a bit slow initially.',
    date: '1 week ago'
  }
];

export const MOCK_CHATS: ChatSession[] = [
  {
    id: 'c1',
    participants: [
      { id: '1', name: 'Sarah Jenkins', role: 'influencer', avatar: 'https://picsum.photos/id/64/200/200', email: 's@e.com', location: 'London' },
      { id: 'b1', name: 'Glow Cosmetics', role: 'brand', avatar: 'https://picsum.photos/id/20/200/200', email: 'b@e.com', location: 'LA' }
    ],
    lastMessage: {
      id: 'm1',
      senderId: '1',
      text: 'Thanks! I will send the draft by tomorrow.',
      timestamp: new Date(Date.now() - 3600000), // 1 hour ago
      read: true
    },
    unreadCount: 0
  },
  {
    id: 'c2',
    participants: [
      { id: '2', name: 'Davide Rossi', role: 'influencer', avatar: 'https://picsum.photos/id/91/200/200', email: 'd@e.com', location: 'Milan' },
      { id: 'b1', name: 'Glow Cosmetics', role: 'brand', avatar: 'https://picsum.photos/id/20/200/200', email: 'b@e.com', location: 'LA' }
    ],
    lastMessage: {
      id: 'm2',
      senderId: '2',
      text: 'Is the budget negotiable for the video series?',
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      read: false
    },
    unreadCount: 1
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 't1', date: '2023-10-24', description: 'Campaign Payout - Summer Collection', amount: 1250.00, status: 'completed', type: 'debit', counterparty: 'Sarah Jenkins' },
  { id: 't2', date: '2023-10-22', description: 'Deposit - Escrow Funding', amount: 5000.00, status: 'completed', type: 'credit', counterparty: 'Muse Platform' },
  { id: 't3', date: '2023-10-15', description: 'Campaign Payout - Tech Review', amount: 800.00, status: 'completed', type: 'debit', counterparty: 'Davide Rossi' },
  { id: 't4', date: '2023-10-10', description: 'Refund - Cancelled Collaboration', amount: 300.00, status: 'completed', type: 'credit', counterparty: 'Emily Chen' },
  { id: 't5', date: '2023-10-05', description: 'Platform Fee - Monthly', amount: 49.99, status: 'completed', type: 'debit', counterparty: 'Muse Subscription' },
  { id: 't6', date: '2023-10-01', description: 'Campaign Payout - Fitness Vlog', amount: 1500.00, status: 'pending', type: 'debit', counterparty: 'Marcus Thorne' },
];
