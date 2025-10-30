import { Category, Skill, User, Service, Payment, PaymentStatus, ExchangeRates, Review, AdMonkSettings } from './types';

export const INITIAL_CATEGORIES: Category[] = [
  'Design',
  'AI Tools',
  'Marketing',
  'Productivity',
  'Coding',
  'Video',
  'Writing',
  'Business',
];

export const MOCK_USER: User = {
  id: 'user-123',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatarUrl: 'https://picsum.photos/seed/user123/200',
  bio: 'Lifelong learner and digital skills enthusiast. Currently mastering AI tools and productivity hacks.',
  coins: 150,
  completedSkillIds: [1, 3],
  certificates: [
    {
      id: 'cert-1',
      userName: 'Alex Doe',
      category: 'Design',
      issueDate: '2023-10-15',
    },
  ],
  isAdmin: true,
  isMonkMode: false,
  upiId: 'alex.doe@okbank',
  qrCodeImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=alex.doe@okbank',
  courierCode: '1234',
  accountName: 'Alex Doe',
};

export const SKILLS: Skill[] = [
  {
    id: 1,
    title: 'Canva Basics in 5 Minutes',
    category: 'Design',
    description: 'Learn the fundamentals of Canva to create stunning graphics quickly.',
    longDescription: 'This quick-start guide covers everything you need to know to begin designing in Canva. We will explore the main interface, how to use templates, add text and elements, and export your final design. Perfect for social media managers, marketers, and anyone needing to create visual content without a design background.',
    videoUrl: 'https://www.youtube.com/embed/videoseries?list=PL2K3rSgy_yq-y5aJ-p7sXp2X-yL0WJ7R',
    challenge: 'Create a social media post for your favorite hobby using a Canva template. Share the link or a screenshot.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/canva/600/400',
    test: {
        questions: [
            { text: 'What is the main purpose of Canva?', options: ['Video Editing', 'Graphic Design', 'Coding', 'Writing'], correctOptionIndex: 1 },
            { text: 'Can you upload your own images to Canva?', options: ['Yes', 'No'], correctOptionIndex: 0 },
        ]
    }
  },
  {
    id: 2,
    title: 'Intro to ChatGPT Prompts',
    category: 'AI Tools',
    description: 'Master the art of writing effective prompts for better AI responses.',
    longDescription: 'Unlock the full potential of ChatGPT by learning how to craft precise and effective prompts. This lesson covers prompt structure, context-setting, and techniques to guide the AI for creative writing, technical explanations, and problem-solving.',
    videoUrl: 'https://www.youtube.com/embed/b7iUk_IqJ_A',
    challenge: 'Use ChatGPT to write a 100-word story about a robot who discovers music. Post the result.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/chatgpt/600/400',
  },
  {
    id: 3,
    title: 'SEO Keywords 101',
    category: 'Marketing',
    description: 'Understand and find the right keywords to boost your website traffic.',
    longDescription: 'Dive into the world of Search Engine Optimization! This skill teaches you what keywords are, why they are important, and how to use free tools to find the best keywords for your blog or website. Attract more visitors by targeting what people are searching for.',
    videoUrl: 'https://www.youtube.com/embed/OEVhP_nks4I',
    challenge: 'Find 3 long-tail keywords related to "healthy home cooking" and list them.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/seo/600/400',
  },
  {
    id: 4,
    title: 'Notion for Beginners',
    category: 'Productivity',
    description: 'Organize your life and work with the all-in-one workspace, Notion.',
    longDescription: 'Get started with Notion, the productivity app that lets you manage notes, tasks, wikis, and databases. This lesson will guide you through creating your first page, using basic blocks, and setting up a simple to-do list to get organized.',
    videoUrl: 'https://www.youtube.com/embed/hBXTw4_2z-c',
    challenge: 'Create a new Notion page with a to-do list for your tasks tomorrow. Include at least 3 items.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/notion/600/400',
  },
  {
    id: 5,
    title: 'Flexbox in CSS',
    category: 'Coding',
    description: 'A 10-minute guide to creating responsive layouts with CSS Flexbox.',
    longDescription: 'Struggling with CSS layouts? Flexbox is here to help! This video tutorial breaks down the core concepts of Flexbox, including containers and items, main axis, and cross axis. You will learn how to align and distribute items with ease, making responsive design a breeze.',
    videoUrl: 'https://www.youtube.com/embed/fYq5PwjxTlE',
    challenge: 'Create a CodePen that uses flexbox to center a div both horizontally and vertically inside another div.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/flexbox/600/400',
  },
  {
    id: 6,
    title: 'Create a Simple Logo in Figma',
    category: 'Design',
    description: 'Design a clean, modern logo using Figma\'s powerful vector tools.',
    longDescription: 'Learn how to combine shapes, use boolean operations, and choose color palettes to design a professional-looking logo in Figma. This skill is perfect for aspiring designers, startup founders, or anyone wanting to create a visual identity.',
    videoUrl: 'https://www.youtube.com/embed/g6rQblg-gA0',
    challenge: 'Design a simple logo for a fictional coffee shop named "The Daily Grind".',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/figma/600/400',
  },
  {
    id: 7,
    title: 'Automate Video Editing with Python',
    category: 'Coding',
    description: 'Learn to use MoviePy to script your video editing tasks.',
    longDescription: 'Tired of repetitive video editing tasks? This skill introduces you to MoviePy, a powerful Python library that lets you automate cutting, composing, and adding effects to videos programmatically. Perfect for content creators who want to streamline their workflow.',
    videoUrl: 'https://www.youtube.com/embed/n_cpz_Kz_LQ',
    challenge: 'Write a Python script to take an input video and add a watermark text at the bottom-right corner.',
    coins: 15,
    thumbnailUrl: 'https://picsum.photos/seed/pythonvideo/600/400',
  },
  {
    id: 8,
    title: 'Mastering Excel Formulas',
    category: 'Productivity',
    description: 'Go beyond SUM and AVERAGE with advanced Excel formulas.',
    longDescription: 'Unlock the true power of Microsoft Excel by mastering advanced formulas. This lesson covers VLOOKUP, INDEX & MATCH, IF statements, and conditional formatting to turn your spreadsheets into powerful data analysis tools.',
    videoUrl: 'https://www.youtube.com/embed/2__m2f_AlpM',
    challenge: 'Create an Excel sheet with a small dataset and use VLOOKUP to pull a specific piece of information from one table into another.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/excel/600/400',
  },
  {
    id: 9,
    title: 'Premiere Pro for Beginners',
    category: 'Video',
    description: 'Learn the basics of professional video editing with Adobe Premiere Pro.',
    longDescription: 'This course will take you through the entire video editing process in Adobe Premiere Pro, from importing footage to exporting your final video. You\'ll learn about timelines, cuts, transitions, audio editing, and basic color correction.',
    videoUrl: 'https://www.youtube.com/embed/H24L_d-13o8',
    challenge: 'Edit a short 1-minute video montage with at least 3 cuts and a background music track.',
    coins: 15,
    thumbnailUrl: 'https://picsum.photos/seed/premierepro/600/400',
    test: {
        questions: [
            { text: 'What is the \'Timeline\' used for in Premiere Pro?', options: ['Storing files', 'Arranging clips in sequence', 'Exporting video', 'Applying color effects'], correctOptionIndex: 1 },
            { text: 'Which tool is primarily used for making cuts in a clip?', options: ['Selection Tool', 'Type Tool', 'Razor Tool', 'Pen Tool'], correctOptionIndex: 2 },
        ]
    }
  },
  {
    id: 10,
    title: 'Python for Beginners',
    category: 'Coding',
    description: 'Get started with one of the most popular programming languages in the world.',
    longDescription: 'This beginner-friendly course covers the fundamentals of Python programming. You will learn about variables, data types, loops, conditional statements, and functions. No prior programming experience is required!',
    videoUrl: 'https://www.youtube.com/embed/kqtD5dpn9C8',
    challenge: 'Write a Python script that asks for a user\'s name and then prints a personalized greeting.',
    coins: 15,
    thumbnailUrl: 'https://picsum.photos/seed/pythonbasics/600/400',
    test: {
        questions: [
            { text: 'Which symbol is used to assign a value to a variable in Python?', options: ['=', '==', ':', '->'], correctOptionIndex: 0 },
            { text: 'What does the `print()` function do?', options: ['Creates a file', 'Displays output to the console', 'Takes user input', 'Calculates a math problem'], correctOptionIndex: 1 },
        ]
    }
  },
  {
    id: 11,
    title: 'Copywriting for Beginners',
    category: 'Writing',
    description: 'Learn the secrets of persuasive writing to sell products and ideas.',
    longDescription: 'This course covers the fundamentals of copywriting, from crafting attention-grabbing headlines to writing compelling calls-to-action. You will learn how to understand your audience and write copy that converts.',
    videoUrl: 'https://www.youtube.com/embed/iO3g_c5I3_A',
    challenge: 'Write a 50-word product description for a fictional smart coffee mug.',
    coins: 10,
    thumbnailUrl: 'https://picsum.photos/seed/copywriting/600/400',
    test: {
        questions: [
            { text: 'What is the primary goal of copywriting?', options: ['To inform', 'To entertain', 'To persuade', 'To educate'], correctOptionIndex: 2 },
            { text: 'What does "CTA" stand for?', options: ['Call to attention', 'Click to action', 'Call to action', 'Click through access'], correctOptionIndex: 2 },
        ]
    }
  },
  {
    id: 12,
    title: 'Introduction to Project Management',
    category: 'Business',
    description: 'Learn the basic principles of managing projects from start to finish.',
    longDescription: 'This skill provides an overview of the project management lifecycle, including initiation, planning, execution, monitoring, and closure. Understand key concepts like scope, budget, and timelines to deliver successful projects.',
    videoUrl: 'https://www.youtube.com/embed/z4_292-VlZc',
    challenge: 'Create a simple project plan for organizing a birthday party, including 3 main tasks and deadlines.',
    coins: 15,
    thumbnailUrl: 'https://picsum.photos/seed/projectmanagement/600/400',
  },
  {
    id: 13,
    title: 'Video Editing with Python',
    category: 'Coding',
    description: 'Learn to use MoviePy to script your video editing tasks.',
    longDescription: 'Tired of repetitive video editing tasks? This skill introduces you to MoviePy, a powerful Python library that lets you automate cutting, composing, and adding effects to videos programmatically. It\'s perfect for content creators who want to streamline their workflow by scripting tasks like adding watermarks, creating montages, or batch processing files.',
    videoUrl: 'https://www.youtube.com/embed/n_cpz_Kz_LQ',
    challenge: 'Write a Python script to take an input video and add a watermark text at the bottom-right corner.',
    coins: 15,
    thumbnailUrl: 'https://picsum.photos/seed/pythonvideoedit/600/400',
    test: {
        questions: [
            {
                text: 'What is the primary library used in this skill?',
                options: ['OpenCV', 'MoviePy', 'FFmpeg', 'Pillow'],
                correctOptionIndex: 1
            },
            {
                text: 'What can MoviePy be used for?',
                options: ['Image manipulation', 'Web development', 'Automating video editing tasks', 'Data analysis'],
                correctOptionIndex: 2
            }
        ]
    }
  }
];

export const EXCHANGE_RATES: ExchangeRates = {
  USD: 1,
  INR: 83.50,
  EUR: 0.92,
};

export const INITIAL_ADMONK_SETTINGS: AdMonkSettings = {
  appId: '',
  ads: [],
};


const OTHER_USERS: Omit<User, 'id'>[] = [
    { name: 'Chris P.', email: 'chris.p@example.com', avatarUrl: 'https://picsum.photos/seed/user1/40', bio: 'Figma and Canva wizard. I create beautiful designs that work.', coins: 520, completedSkillIds: [1, 6], certificates: [{id: 'cert-chris', userName: 'Chris P.', category: 'Design', issueDate: '2023-11-20'}], upiId: 'chrisp@okbank', qrCodeImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=chrisp@okbank', courierCode: '5678', accountName: 'Chris P.'},
    { name: 'Jamie R.', email: 'jamie.r@example.com', avatarUrl: 'https://picsum.photos/seed/user2/40', bio: 'AI enthusiast and prompt engineer.', coins: 480, completedSkillIds: [2, 4], certificates: [], upiId: 'jamie.r@okbank', qrCodeImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=jamie.r@okbank', courierCode: '9101', accountName: 'Jamie R.' },
    { name: 'Sam K.', email: 'sam.k@example.com', avatarUrl: 'https://picsum.photos/seed/user4/40', bio: 'Full-stack developer with a passion for clean code.', coins: 120, completedSkillIds: [5], certificates: [] },
    { name: 'Taylor B.', email: 'taylor.b@example.com', avatarUrl: 'https://picsum.photos/seed/user5/40', bio: 'Marketing guru who loves data and SEO.', coins: 90, completedSkillIds: [3], certificates: [], upiId: 'taylor.b@okbank', qrCodeImageUrl: 'https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=taylor.b@okbank', courierCode: '1121', accountName: 'Taylor B.' },
];

export const ALL_USERS: User[] = [
  MOCK_USER,
  ...OTHER_USERS.map((user, index) => ({ ...user, id: `user-${index + 2}` })),
];

export const MOCK_SERVICES: Service[] = [
    { id: 'service-1', sellerId: 'user-2', category: 'Design', title: 'I will design a modern logo in Figma', description: 'Get a professional, modern logo for your brand. Includes 3 concepts and source files.', price: 150, portfolioImageUrls: ['https://picsum.photos/seed/p1/600/400', 'https://picsum.photos/seed/p2/600/400']},
    { id: 'service-2', sellerId: 'user-2', category: 'Design', title: 'I will create social media graphics with Canva', description: 'Stunning and engaging graphics for your Instagram, Facebook, or Twitter profiles.', price: 75, portfolioImageUrls: ['https://picsum.photos/seed/p3/600/400']},
    { id: 'service-3', sellerId: 'user-3', category: 'AI Tools', title: 'I will write effective ChatGPT prompts for you', description: 'Need better AI results? I will craft custom prompts tailored to your specific needs, from creative writing to technical analysis.', portfolioImageUrls: ['https://picsum.photos/seed/p4/600/400']},
    { id: 'service-4', sellerId: 'user-5', category: 'Marketing', title: 'I will do SEO keyword research for your website', description: 'I will find the best low-competition, high-traffic keywords to help your website rank higher on Google.', price: 100, portfolioImageUrls: ['https://picsum.photos/seed/p5/600/400']},
];

export const MOCK_PAYMENTS: Payment[] = [
    { id: 'pay-1', buyerId: 'user-123', sellerId: 'user-2', serviceId: 'service-1', amount: 150, currency: 'USD', date: '2023-11-05', status: PaymentStatus.Completed, paymentProofUrl: 'https://example.com/proof1.jpg' },
    { id: 'pay-2', buyerId: 'user-4', sellerId: 'user-2', serviceId: 'service-2', amount: 75, currency: 'USD', date: '2023-11-10', status: PaymentStatus.Completed },
    { id: 'pay-3', buyerId: 'user-123', sellerId: 'user-5', serviceId: 'service-4', amount: 100, currency: 'USD', date: '2023-11-12', status: PaymentStatus.Pending, paymentProofUrl: 'https://example.com/proof2.jpg' },
    { id: 'pay-4', buyerId: 'user-5', sellerId: 'user-3', serviceId: 'service-3', amount: 50, currency: 'USD', date: '2023-11-15', status: PaymentStatus.Pending },
];

export const MOCK_REVIEWS: Review[] = [
    { id: 'rev-1', paymentId: 'pay-1', reviewerId: 'user-123', sellerId: 'user-2', rating: 5, comment: 'Amazing work! Chris delivered a fantastic logo and was very responsive. Highly recommend!', date: '2023-11-06' },
    { id: 'rev-2', paymentId: 'pay-2', reviewerId: 'user-4', sellerId: 'user-2', rating: 4, comment: 'Great social media graphics. The designs were very creative.', date: '2023-11-11' },
];