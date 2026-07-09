require('dotenv').config();
const { sequelize, models } = require('../../config/sequelize');

const scienceTopics = [
  {
    name: 'The Human Eye and the Colourful World',
    description: 'Learn about refraction, dispersion, and the structure of the human eye.',
    activities: [
      { name: 'Eye Structure Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Defect to Lens', type: 'match', xp: 60 },
      { name: 'Dispersion Drag & Drop', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Our Environment',
    description: 'Understand ecosystems, food chains, and environmental impact.',
    activities: [
      { name: 'Food Web Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Trophic Levels', type: 'match', xp: 60 },
      { name: 'Waste Sorting Game', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Chemical Reactions and Equations',
    description: 'Explore types of chemical reactions and balancing equations.',
    activities: [
      { name: 'Reaction Types Quiz', type: 'quiz', xp: 50 },
      { name: 'Balance the Equation', type: 'match', xp: 60 },
      { name: 'Identify Reactants', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Electricity',
    description: 'Discover electric currents, circuits, Ohms law, and resistance.',
    activities: [
      { name: 'Ohms Law Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Circuit Symbols', type: 'match', xp: 60 },
      { name: 'Build a Circuit', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Heredity',
    description: 'Learn about traits, inheritance, and the rules of genetics.',
    activities: [
      { name: 'Genetics Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Traits', type: 'match', xp: 60 },
      { name: 'Punnett Square Builder', type: 'drag_drop', xp: 70 }
    ]
  }
];

const mathTopics = [
  {
    name: 'Some Applications of Trigonometry',
    description: 'Use trigonometry to solve real-world height and distance problems.',
    activities: [
      { name: 'Angle of Elevation Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Height Formula', type: 'match', xp: 60 },
      { name: 'Tower Shadow Drag & Drop', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Triangles',
    description: 'Understand similar figures and criteria for similarity of triangles.',
    activities: [
      { name: 'Similarity Rules Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Corresponding Parts', type: 'match', xp: 60 },
      { name: 'Triangle Proportions', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Probability',
    description: 'Learn about theoretical probability, coins, dice, and likelihoods.',
    activities: [
      { name: 'Coin Toss Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Outcomes', type: 'match', xp: 60 },
      { name: 'Dice Probability Builder', type: 'drag_drop', xp: 70 }
    ]
  },
  // Placeholder topics to complete the set of 5
  {
    name: 'Quadratic Equations',
    description: 'Solve complex polynomial equations of the second degree.',
    activities: [
      { name: 'Roots Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Factorizations', type: 'match', xp: 60 },
      { name: 'Formula Drag & Drop', type: 'drag_drop', xp: 70 }
    ]
  },
  {
    name: 'Arithmetic Progressions',
    description: 'Explore sequences of numbers with constant differences.',
    activities: [
      { name: 'Nth Term Quiz', type: 'quiz', xp: 50 },
      { name: 'Match Sum Formulas', type: 'match', xp: 60 },
      { name: 'Sequence Builder', type: 'drag_drop', xp: 70 }
    ]
  }
];


async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    
    // Sync models if needed (be careful in production)
    // await sequelize.sync({ force: false });

    console.log('Seeding Subjects...');
    const science = await models.subjects.create({ title: 'Science', description: 'Explore the natural world', image: '/icons/science.png' });
    const math = await models.subjects.create({ title: 'Mathematics', description: 'Discover numbers and logic', image: '/icons/math.png' });

    console.log('Seeding Science Topics and Activities...');
    for (const [index, topicData] of scienceTopics.entries()) {
      const topic = await models.topics.create({
        subject_id: science.id,
        title: topicData.name,
        description: topicData.description,
        sort_order: index + 1
      });

      for (const [actIndex, act] of topicData.activities.entries()) {
        await models.activities.create({
          topic_id: topic.id,
          title: act.name,
          activity_type: act.type,
          xp_reward: act.xp,
          coin_reward: Math.floor(act.xp / 2),
        });
      }
    }

    console.log('Seeding Math Topics and Activities...');
    for (const [index, topicData] of mathTopics.entries()) {
      const topic = await models.topics.create({
        subject_id: math.id,
        title: topicData.name,
        description: topicData.description,
        sort_order: index + 1
      });

      for (const [actIndex, act] of topicData.activities.entries()) {
        await models.activities.create({
          topic_id: topic.id,
          title: act.name,
          activity_type: act.type,
          xp_reward: act.xp,
          coin_reward: Math.floor(act.xp / 2),
        });
      }
    }

    console.log('Seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
}

seedDatabase();
