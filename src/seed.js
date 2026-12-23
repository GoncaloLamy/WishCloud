const wishService = require('./service/wishService');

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

module.exports = function seed() {
  return wishService.seedWishes(wishes).then((result) => {
    console.log('Seed completed successfully');
    return result;
  });
};