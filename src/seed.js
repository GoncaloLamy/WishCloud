const wishService = require('./service/wishService');
const userService = require('./service/userService');
const wishlistRepository = require('./repository/wishlistRepository');
const Wish = require('./models/Wish');
const User = require('./models/User');
const Wishlist = require('./models/Wishlist');

const wishes = [
  {
    title: 'Håndlavet keramik',
    description: 'En håndlavet kop til morgenkaffen.'
  },
  {
    title: 'Weekendtur',
    description: 'En hyggelig weekendtur til en ny destination.'
  },
  {
    title: 'Kogebog',
    description: 'En kogebog med inspiration til hverdagsmad.'
  }
];

const users = [
  { name: 'Alma' },
  { name: 'Noah' },
  { name: 'Emma' }
];

module.exports = async function seed() {
  await Promise.all([
    Wish.deleteMany({}),
    User.deleteMany({}),
    Wishlist.deleteMany({})
  ]);

  const seededWishes = await wishService.seedWishes(wishes);
  const seededUsers = await userService.seedUsers(users);
  const seededWishlist = await wishlistRepository.createMany([{
    ownerId: seededUsers[0]._id,
    wishId: seededWishes.map((wish) => wish._id)
  }]);
  console.log('Seed completed successfully');
  return { wishes: seededWishes, users: seededUsers, wishlists: seededWishlist };
};