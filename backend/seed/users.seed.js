require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const logger = require('../utils/logger');

const MONGODB_URI = process.env.MONGODB_URI;
const MOCK_EMAIL_DOMAIN = '@zymio-mock.com';

const mockUsers = [
  {
    username: 'emilyjohnson',
    fullName: 'Emily Johnson',
    email: 'emily.johnson@zymio-mock.com',
    bio: 'Passionate home cook sharing daily comfort food recipes.',
    location: 'New York, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Emily+Johnson&background=FF9F1C&color=fff&size=200'
  },
  {
    username: 'chefarjun',
    fullName: 'Chef Arjun',
    email: 'chef.arjun@zymio-mock.com',
    bio: 'Traditional Indian recipes passed down through generations.',
    location: 'Mumbai, India',
    profileImage: 'https://ui-avatars.com/api/?name=Chef+Arjun&background=2D9CDB&color=fff&size=200'
  },
  {
    username: 'sarahfoods',
    fullName: 'Sarah Foods',
    email: 'sarah.foods@zymio-mock.com',
    bio: 'Quick healthy recipes for busy professionals. Meal prep queen.',
    location: 'London, UK',
    profileImage: 'https://ui-avatars.com/api/?name=Sarah+Foods&background=27AE60&color=fff&size=200'
  },
  {
    username: 'pastalover',
    fullName: 'Pasta Lover',
    email: 'pasta.lover@zymio-mock.com',
    bio: 'Everything pasta! From classic Italian to fusion experiments.',
    location: 'Rome, Italy',
    profileImage: 'https://ui-avatars.com/api/?name=Pasta+Lover&background=E74C3C&color=fff&size=200'
  },
  {
    username: 'healthykitchen',
    fullName: 'Healthy Kitchen',
    email: 'healthy.kitchen@zymio-mock.com',
    bio: 'Clean eating made simple. Plant-based recipes that taste amazing.',
    location: 'Los Angeles, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Healthy+Kitchen&background=1ABC9C&color=fff&size=200'
  },
  {
    username: 'bakerrahul',
    fullName: 'Baker Rahul',
    email: 'baker.rahul@zymio-mock.com',
    bio: 'Artisan bread and pastry lover. Baking is my therapy.',
    location: 'Delhi, India',
    profileImage: 'https://ui-avatars.com/api/?name=Baker+Rahul&background=9B59B6&color=fff&size=200'
  },
  {
    username: 'foodexplorer',
    fullName: 'Food Explorer',
    email: 'food.explorer@zymio-mock.com',
    bio: 'Traveling the world one dish at a time. Street food enthusiast.',
    location: 'Bangkok, Thailand',
    profileImage: 'https://ui-avatars.com/api/?name=Food+Explorer&background=F39C12&color=fff&size=200'
  },
  {
    username: 'veggiequeen',
    fullName: 'Veggie Queen',
    email: 'veggie.queen@zymio-mock.com',
    bio: 'Proving that vegetarian food is never boring. Creative plant-based dishes.',
    location: 'Berlin, Germany',
    profileImage: 'https://ui-avatars.com/api/?name=Veggie+Queen&background=2ECC71&color=fff&size=200'
  },
  {
    username: 'homechefanna',
    fullName: 'Home Chef Anna',
    email: 'homechef.anna@zymio-mock.com',
    bio: 'Cozy kitchen vibes. Family-friendly recipes everyone will love.',
    location: 'Toronto, Canada',
    profileImage: 'https://ui-avatars.com/api/?name=Home+Chef+Anna&background=E67E22&color=fff&size=200'
  },
  {
    username: 'cookwithalex',
    fullName: 'CookWithAlex',
    email: 'cook.alex@zymio-mock.com',
    bio: 'Simple ingredients, extraordinary flavors. Weekend cooking adventures.',
    location: 'Sydney, Australia',
    profileImage: 'https://ui-avatars.com/api/?name=Cook+With+Alex&background=3498DB&color=fff&size=200'
  },
  {
    username: 'spicymaya',
    fullName: 'Spicy Maya',
    email: 'spicy.maya@zymio-mock.com',
    bio: 'Mexican food lover. If it is not spicy, it is not food.',
    location: 'Mexico City, Mexico',
    profileImage: 'https://ui-avatars.com/api/?name=Spicy+Maya&background=C0392B&color=fff&size=200'
  },
  {
    username: 'sushimaster',
    fullName: 'Sushi Master Ken',
    email: 'sushi.ken@zymio-mock.com',
    bio: 'Japanese cuisine specialist. Sushi, ramen, and everything umami.',
    location: 'Tokyo, Japan',
    profileImage: 'https://ui-avatars.com/api/?name=Sushi+Ken&background=2C3E50&color=fff&size=200'
  },
  {
    username: 'sweettooth',
    fullName: 'Sweet Tooth Lisa',
    email: 'sweet.lisa@zymio-mock.com',
    bio: 'Desserts are my love language. Cakes, cookies, and everything sweet.',
    location: 'Paris, France',
    profileImage: 'https://ui-avatars.com/api/?name=Sweet+Lisa&background=E91E63&color=fff&size=200'
  },
  {
    username: 'grillkingdave',
    fullName: 'Grill King Dave',
    email: 'grill.dave@zymio-mock.com',
    bio: 'BBQ and grilling expert. Weekend grill master and meat lover.',
    location: 'Texas, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Grill+Dave&background=795548&color=fff&size=200'
  },
  {
    username: 'noodleninja',
    fullName: 'Noodle Ninja',
    email: 'noodle.ninja@zymio-mock.com',
    bio: 'Asian noodle recipes from pho to pad thai. Slurp-worthy dishes.',
    location: 'Seoul, South Korea',
    profileImage: 'https://ui-avatars.com/api/?name=Noodle+Ninja&background=607D8B&color=fff&size=200'
  },
  {
    username: 'farmtotable',
    fullName: 'Farm to Table',
    email: 'farm.table@zymio-mock.com',
    bio: 'Organic and seasonal cooking. Supporting local farmers one recipe at a time.',
    location: 'Portland, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Farm+Table&background=4CAF50&color=fff&size=200'
  },
  {
    username: 'curryqueen',
    fullName: 'Curry Queen Priya',
    email: 'curry.priya@zymio-mock.com',
    bio: 'South Indian and Sri Lankan curries. Authentic spice blends.',
    location: 'Chennai, India',
    profileImage: 'https://ui-avatars.com/api/?name=Curry+Priya&background=FF5722&color=fff&size=200'
  },
  {
    username: 'sourdoughsam',
    fullName: 'Sourdough Sam',
    email: 'sourdough.sam@zymio-mock.com',
    bio: 'Sourdough obsessed. Fermentation nerd and bread baker.',
    location: 'San Francisco, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Sourdough+Sam&background=8D6E63&color=fff&size=200'
  },
  {
    username: 'midnightchef',
    fullName: 'Midnight Chef',
    email: 'midnight.chef@zymio-mock.com',
    bio: 'Late night cooking sessions. Comfort food for night owls.',
    location: 'Chicago, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Midnight+Chef&background=37474F&color=fff&size=200'
  },
  {
    username: 'smoothielife',
    fullName: 'Smoothie Life',
    email: 'smoothie.life@zymio-mock.com',
    bio: 'Smoothies, juices, and healthy drinks. Start your morning right.',
    location: 'Miami, USA',
    profileImage: 'https://ui-avatars.com/api/?name=Smoothie+Life&background=00BCD4&color=fff&size=200'
  }
];

const seedUsers = async () => {
  try {
    logger.info('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    logger.info('Connected to MongoDB');

    // Load the User model after connection
    const User = require('../models/User.model');

    // Clear previous mock users only (identified by mock email domain)
    const deleteResult = await User.deleteMany({ email: { $regex: MOCK_EMAIL_DOMAIN.replace('.', '\\.') + '$' } });
    logger.info(`Cleared ${deleteResult.deletedCount} existing mock users`);

    // Hash password for all mock users (same password for easy testing)
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('MockUser@123', salt);

    const usersToInsert = mockUsers.map(user => ({
      ...user,
      password: hashedPassword,
      followersCount: Math.floor(Math.random() * 500),
      followingCount: Math.floor(Math.random() * 200),
      recipesCount: Math.floor(Math.random() * 50),
      status: 'active',
      role: 'user',
      isVerified: Math.random() > 0.7
    }));

    const inserted = await User.insertMany(usersToInsert);
    logger.info(`Successfully seeded ${inserted.length} mock users`);

    inserted.forEach(user => {
      logger.info(`  ✓ ${user.fullName} (@${user.username})`);
    });

    await mongoose.disconnect();
    logger.info('MongoDB disconnected. Seeding complete!');
    process.exit(0);
  } catch (error) {
    logger.error('Seeding failed', error);
    await mongoose.disconnect();
    process.exit(1);
  }
};

seedUsers();
