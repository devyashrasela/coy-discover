import type Database from 'better-sqlite3';
import { CURRENT_USER, CURRENT_USER_ID, PRE_LIKED_IDS } from './constants';

interface SeedProfile {
  id: number;
  name: string;
  age: number;
  photo: string;
  bio: string;
  city: string | null;
  college: string | null;
  interests: string[];
}

const SEED_PROFILES: SeedProfile[] = [
  {
    id: 2,
    name: 'Aarav',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=11',
    bio: 'Late-night coder who makes a mean filter coffee. Always down for a spontaneous road trip.',
    city: 'Bangalore',
    college: 'IIIT Hyderabad',
    interests: ['Coding', 'Music', 'Travel', 'Startups'],
  },
  {
    id: 3,
    name: 'Ananya',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=1',
    bio: 'Collecting sunsets and vinyl records. Looking for someone to debate movie endings with.',
    city: 'Mumbai',
    college: 'IIT Bombay',
    interests: ['Movies', 'Music', 'Photography'],
  },
  {
    id: 4,
    name: 'Rohan',
    age: 23,
    photo: 'https://i.pravatar.cc/400?img=12',
    bio: 'Weekend hiker, weekday product builder. Let me cook you pasta sometime.',
    city: 'Pune',
    college: 'BITS Pilani',
    interests: ['Hiking', 'Cooking', 'Startups', 'Fitness'],
  },
  {
    id: 5,
    name: 'Priya',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=5',
    bio: 'Coffee addict and part-time poet ☕ Currently obsessed with indie acoustic playlists.',
    city: 'Mumbai',
    college: 'IIT Bombay',
    interests: ['Reading', 'Music', 'Travel'],
  },
  {
    id: 6,
    name: 'Kabir',
    age: 24,
    photo: 'https://i.pravatar.cc/400?img=13',
    bio: 'Cricket tragic and street food explorer. Will travel across town for good momos.',
    city: 'Delhi',
    college: 'DTU',
    interests: ['Cricket', 'Food', 'Travel', 'Gaming'],
  },
  {
    id: 7,
    name: 'Ishita',
    age: 20,
    photo: 'https://i.pravatar.cc/400?img=9',
    bio: 'Sketchbook in one hand, iced latte in the other. Let us visit an art gallery.',
    city: 'Kolkata',
    college: 'NIT Trichy',
    interests: ['Art', 'Photography', 'Reading', 'Food'],
  },
  {
    id: 8,
    name: 'Vikram',
    age: 23,
    photo: 'https://i.pravatar.cc/400?img=14',
    bio: 'Building side projects and training for my first half-marathon. Good vibes only.',
    city: 'Hyderabad',
    college: 'IIIT Hyderabad',
    interests: ['Fitness', 'Coding', 'Startups'],
  },
  {
    id: 9,
    name: 'Meera',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=10',
    bio: 'Classical dancer turned UI enthusiast. Big fan of rainy evenings and chai.',
    city: 'Chennai',
    college: 'VIT',
    interests: ['Dancing', 'Art', 'Music', 'Cooking'],
  },
  {
    id: 10,
    name: 'Arjun',
    age: 25,
    photo: 'https://i.pravatar.cc/400?img=15',
    bio: 'Film buff with too many Letterboxd lists. Tell me your top 4 movies.',
    city: 'Bangalore',
    college: 'BITS Pilani',
    interests: ['Movies', 'Reading', 'Photography'],
  },
  {
    id: 11,
    name: 'Diya',
    age: 20,
    photo: 'https://i.pravatar.cc/400?img=16',
    bio: 'Trying to pet every dog in the neighbourhood. Also into indie games and baking.',
    city: 'Delhi',
    college: 'NSUT',
    interests: ['Gaming', 'Cooking', 'Music'],
  },
  {
    id: 12,
    name: 'Siddharth',
    age: 24,
    photo: 'https://i.pravatar.cc/400?img=17',
    bio: 'Startup nerd who takes espresso way too seriously. Always up for a midnight drive.',
    city: 'Delhi',
    college: 'IIT Delhi',
    interests: ['Startups', 'Coding', 'Travel', 'Fitness'],
  },
  {
    id: 13,
    name: 'Riya',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=19',
    bio: 'Half-marathons, spicy ramen, and spontaneous bookstore trips.',
    city: 'Pune',
    college: 'VIT',
    interests: ['Fitness', 'Food', 'Reading', 'Travel'],
  },
  {
    id: 14,
    name: 'Aditya',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=18',
    bio: 'Guitarist in a college band that never rehearses on time. Come to our next gig.',
    city: 'Mumbai',
    college: 'IIT Bombay',
    interests: ['Music', 'Movies', 'Cricket'],
  },
  {
    id: 15,
    name: 'Neha',
    age: 23,
    photo: 'https://i.pravatar.cc/400?img=20',
    bio: 'Data scientist by day, amateur chef by night. My tiramisu has a 5-star rating.',
    city: 'Bangalore',
    college: 'SRM',
    interests: ['Cooking', 'Coding', 'Food', 'Dancing'],
  },
  {
    id: 16,
    name: 'Karan',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=33',
    bio: 'Chasing mountain sunrises and clean code. Looking for a co-pilot.',
    city: 'Jaipur',
    college: 'BITS Pilani',
    interests: ['Hiking', 'Coding', 'Photography', 'Travel'],
  },
  {
    id: 17,
    name: 'Tara',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=21',
    bio: 'Obsessed with typography, indie films, and South Indian filter kaapi.',
    city: 'Chennai',
    college: 'NIT Trichy',
    interests: ['Art', 'Movies', 'Food', 'Music'],
  },
  {
    id: 18,
    name: 'Devansh',
    age: 24,
    photo: 'https://i.pravatar.cc/400?img=51',
    bio: 'F1 Sundays and late-night FIFA sessions. Let us grab tacos.',
    city: 'Hyderabad',
    college: 'IIIT Hyderabad',
    interests: ['Gaming', 'Cricket', 'Food'],
  },
  {
    id: 19,
    name: 'Sanya',
    age: 19,
    photo: 'https://i.pravatar.cc/400?img=23',
    bio: 'First-year grad student who still gets lost on campus. Send coffee.',
    city: 'Delhi',
    college: 'DTU',
    interests: ['Reading', 'Music', 'Dancing'],
  },
  {
    id: 20,
    name: 'Pranav',
    age: 23,
    photo: 'https://i.pravatar.cc/400?img=52',
    bio: 'Street photographer capturing quiet corners of busy cities.',
    city: 'Kolkata',
    college: 'IIT Delhi',
    interests: ['Photography', 'Travel', 'Art', 'Movies'],
  },
  {
    id: 21,
    name: 'Aisha',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=24',
    bio: 'Always planning the next trip before the current one ends. 14 states and counting.',
    city: 'Jaipur',
    college: 'NSUT',
    interests: ['Travel', 'Hiking', 'Photography'],
  },
  {
    id: 22,
    name: 'Nikhil',
    age: 26,
    photo: 'https://i.pravatar.cc/400?img=53',
    bio: 'Founding engineer who still finds time for badminton and sci-fi novels.',
    city: 'Bangalore',
    college: 'IIT Bombay',
    interests: ['Startups', 'Reading', 'Fitness', 'Coding'],
  },
  {
    id: 23,
    name: 'Kavya',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=25',
    bio: 'Will judge you gently if you skip the intro of a great show. Let us talk music.',
    city: 'Pune',
    college: 'SRM',
    interests: ['Movies', 'Music', 'Cooking'],
  },
  {
    id: 24,
    name: 'Varun',
    age: 20,
    photo: 'https://i.pravatar.cc/400?img=54',
    bio: 'Hackathon regular, terrible at sleeping before 2 AM. Big into mech keyboards.',
    city: 'Chennai',
    college: 'VIT',
    interests: ['Coding', 'Gaming', 'Startups'],
  },
  {
    id: 25,
    name: 'Shruti',
    age: 24,
    photo: 'https://i.pravatar.cc/400?img=26',
    bio: 'Yoga mornings, rooftop dinners, and way too many houseplants.',
    city: 'Mumbai',
    college: 'BITS Pilani',
    interests: ['Fitness', 'Food', 'Art', 'Travel'],
  },
  {
    id: 26,
    name: 'Harsh',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=55',
    bio: 'Stand-up comedy fan and weekend trekker. Ask me about my worst travel story.',
    city: 'Delhi',
    college: 'DTU',
    interests: ['Hiking', 'Movies', 'Cricket', 'Travel'],
  },
  {
    id: 27,
    name: 'Nandini',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=27',
    bio: 'Salsa beginner, thriller bookworm, and loyal friend to anyone with fries.',
    city: 'Hyderabad',
    college: 'NIT Trichy',
    interests: ['Dancing', 'Reading', 'Food', 'Music'],
  },
  {
    id: 28,
    name: 'Yash',
    age: 23,
    photo: 'https://i.pravatar.cc/400?img=56',
    bio: 'Building AI tools and learning to make sourdough from scratch.',
    city: 'Bangalore',
    college: 'IIIT Hyderabad',
    interests: ['Coding', 'Cooking', 'Startups'],
  },
  {
    id: 29,
    name: 'Pooja',
    age: 25,
    photo: 'https://i.pravatar.cc/400?img=28',
    bio: 'Art director who loves flea markets, old Bollywood soundtracks, and iced matcha.',
    city: 'Kolkata',
    college: 'IIT Delhi',
    interests: ['Art', 'Music', 'Photography', 'Food'],
  },
  {
    id: 30,
    name: 'Manav',
    age: 21,
    photo: 'https://i.pravatar.cc/400?img=57',
    bio: 'Chasing sixes on Sunday mornings and clean UI on weekdays.',
    city: 'Jaipur',
    college: 'NSUT',
    interests: ['Cricket', 'Coding', 'Gaming', 'Fitness'],
  },
  {
    id: 31,
    name: 'Zoya',
    age: 22,
    photo: 'https://i.pravatar.cc/400?img=29',
    bio: 'Podcast junkie, museum wanderer, and always down for late-night ice cream.',
    city: 'Mumbai',
    college: 'SRM',
    interests: ['Art', 'Travel', 'Food', 'Reading'],
  },
];

export function seedDatabase(db: Database.Database, force = false): void {
  if (force) {
    db.exec(`
      DELETE FROM matches;
      DELETE FROM swipes;
      DELETE FROM profiles;
    `);
  }

  const countRow = db
    .prepare('SELECT COUNT(*) as count FROM profiles')
    .get() as { count: number };

  if (countRow.count > 0) {
    return;
  }

  const insertProfile = db.prepare(`
    INSERT INTO profiles (id, name, age, photo, bio, city, college, interests)
    VALUES (@id, @name, @age, @photo, @bio, @city, @college, @interests)
  `);

  const insertSwipe = db.prepare(`
    INSERT OR IGNORE INTO swipes (swiper_id, swiped_id, action)
    VALUES (@swiper_id, @swiped_id, @action)
  `);

  const runSeed = db.transaction(() => {
    insertProfile.run({
      id: CURRENT_USER.id,
      name: CURRENT_USER.name,
      age: CURRENT_USER.age,
      photo: CURRENT_USER.photo,
      bio: CURRENT_USER.bio,
      city: CURRENT_USER.city,
      college: CURRENT_USER.college,
      interests: JSON.stringify(CURRENT_USER.interests),
    });

    for (const profile of SEED_PROFILES) {
      insertProfile.run({
        ...profile,
        interests: JSON.stringify(profile.interests),
      });
    }

    for (const admirerId of PRE_LIKED_IDS) {
      insertSwipe.run({
        swiper_id: admirerId,
        swiped_id: CURRENT_USER_ID,
        action: 'like',
      });
    }
  });

  runSeed();
}
