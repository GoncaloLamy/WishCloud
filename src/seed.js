const wishService = require('./service/wishService');
const userService = require('./service/userService');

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
  const seededWishes = await wishService.seedWishes(wishes);
  const seededUsers = await userService.seedUsers(users);
  console.log('Seed completed successfully');
  return { wishes: seededWishes, users: seededUsers };
};