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


const questionData = {
  'The Human Eye and the Colourful World': {
    quiz: { q: 'What controls the size of the pupil?', opts: ['Iris', 'Cornea', 'Retina', 'Lens'] },
    match: [{left:'Myopia', right:'Concave Lens'}, {left:'Hypermetropia', right:'Convex Lens'}, {left:'Presbyopia', right:'Bifocal Lens'}],
    drag_drop: { q: 'The [Retina] acts as a screen for the eye, while the [Optic Nerve] transmits signals.', distractors: ['Cornea', 'Pupil'] }
  },
  'Our Environment': {
    quiz: { q: 'Which of the following is a primary consumer?', opts: ['Rabbit', 'Lion', 'Eagle', 'Snake'] },
    match: [{left:'Producers', right:'Plants'}, {left:'Primary Consumers', right:'Herbivores'}, {left:'Decomposers', right:'Fungi'}],
    drag_drop: { q: 'Ozone at the higher levels of the [Atmosphere] protects us from [Ultraviolet] radiation.', distractors: ['Hydrosphere', 'Infrared'] }
  },
  'Chemical Reactions and Equations': {
    quiz: { q: 'What is the chemical formula for water?', opts: ['H2O', 'CO2', 'O2', 'NaCl'] },
    match: [{left:'Combination', right:'A + B -> AB'}, {left:'Decomposition', right:'AB -> A + B'}, {left:'Displacement', right:'A + BC -> AC + B'}],
    drag_drop: { q: 'In a [Chemical] reaction, mass is neither [Created] nor destroyed.', distractors: ['Physical', 'Lost'] }
  },
  'Electricity': {
    quiz: { q: 'What is the SI unit of resistance?', opts: ['Ohm', 'Volt', 'Ampere', 'Watt'] },
    match: [{left:'Voltmeter', right:'Parallel'}, {left:'Ammeter', right:'Series'}, {left:'Resistor', right:'Opposes Current'}],
    drag_drop: { q: 'The rate of flow of electric [Charges] is called electric [Current].', distractors: ['Protons', 'Voltage'] }
  },
  'Heredity': {
    quiz: { q: 'Who is known as the father of genetics?', opts: ['Mendel', 'Darwin', 'Newton', 'Einstein'] },
    match: [{left:'DNA', right:'Genetic Material'}, {left:'Gene', right:'Unit of Heredity'}, {left:'Allele', right:'Variant of a Gene'}],
    drag_drop: { q: 'Humans have 23 pairs of [Chromosomes], of which one pair determines the [Sex] of the individual.', distractors: ['Cells', 'Age'] }
  },
  'Some Applications of Trigonometry': {
    quiz: { q: 'What does tan(45°) equal?', opts: ['1', '0', 'Infinity', '0.5'] },
    match: [{left:'sin(x)', right:'Perpendicular / Hypotenuse'}, {left:'cos(x)', right:'Base / Hypotenuse'}, {left:'tan(x)', right:'Perpendicular / Base'}],
    drag_drop: { q: 'The angle of [Elevation] is formed by the line of sight when looking [Upward].', distractors: ['Depression', 'Downward'] }
  },
  'Triangles': {
    quiz: { q: 'What is the sum of angles in a triangle?', opts: ['180', '90', '360', '270'] },
    match: [{left:'Equilateral', right:'All sides equal'}, {left:'Isosceles', right:'Two sides equal'}, {left:'Scalene', right:'No sides equal'}],
    drag_drop: { q: 'Two triangles are [Similar] if their corresponding angles are equal and sides are [Proportional].', distractors: ['Congruent', 'Equal'] }
  },
  'Probability': {
    quiz: { q: 'What is the probability of flipping heads on a fair coin?', opts: ['0.5', '1', '0', '0.25'] },
    match: [{left:'Sure Event', right:'Probability 1'}, {left:'Impossible Event', right:'Probability 0'}, {left:'Coin Toss', right:'Probability 0.5'}],
    drag_drop: { q: 'The sum of probabilities of all [Elementary] events of an experiment is [One].', distractors: ['Complex', 'Zero'] }
  },
  'Quadratic Equations': {
    quiz: { q: 'What is the standard form of a quadratic equation?', opts: ['ax^2 + bx + c = 0', 'y = mx + c', 'A = pi*r^2', 'x + y = 0'] },
    match: [{left:'Discriminant > 0', right:'Two distinct real roots'}, {left:'Discriminant = 0', right:'Two equal real roots'}, {left:'Discriminant < 0', right:'No real roots'}],
    drag_drop: { q: 'The [Roots] of a quadratic equation can be found using the [Quadratic] formula.', distractors: ['Angles', 'Linear'] }
  },
  'Arithmetic Progressions': {
    quiz: { q: 'What is the common difference in the AP: 2, 4, 6, 8?', opts: ['2', '4', '1', '0'] },
    match: [{left:'First Term', right:'a'}, {left:'Common Difference', right:'d'}, {left:'Nth Term', right:'a + (n-1)d'}],
    drag_drop: { q: 'An arithmetic [Progression] is a sequence where the difference between consecutive terms is [Constant].', distractors: ['Series', 'Variable'] }
  }
};

async function seedQuestionsForActivity(activity, subjectTitle, topicTitle) {
  const tData = questionData[topicTitle];
  if (!tData) return; // safety fallback

  if (activity.activity_type === 'quiz') {
    const quizData = tData.quiz;
    const question = await models.questions.create({
      activity_id: activity.id,
      question: quizData.q,
      time_limit: 60
    });

    for (let i = 0; i < quizData.opts.length; i++) {
      await models.options.create({
        question_id: question.id,
        option_text: quizData.opts[i],
        is_correct: i === 0
      });
    }
  } else if (activity.activity_type === 'match') {
    const pairs = tData.match;
    for (const pair of pairs) {
      const question = await models.questions.create({
        activity_id: activity.id,
        question: pair.left,
        time_limit: 60
      });
      await models.options.create({
        question_id: question.id,
        option_text: pair.right,
        is_correct: true
      });
    }
  } else if (activity.activity_type === 'drag_drop') {
    const ddData = tData.drag_drop;
    const question = await models.questions.create({
      activity_id: activity.id,
      question: ddData.q,
      time_limit: 60
    });
    
    for (const distractor of ddData.distractors) {
      await models.options.create({
        question_id: question.id,
        option_text: distractor,
        is_correct: false
      });
    }
  }
}

async function seedDatabase() {
  try {
    console.log('Connecting to database...');
    await sequelize.authenticate();
    
    // Sync models if needed (be careful in production)
    await sequelize.sync({ force: true });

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
        const createdAct = await models.activities.create({
          topic_id: topic.id,
          title: act.name,
          activity_type: act.type,
          xp_reward: act.xp,
          coin_reward: Math.floor(act.xp / 2),
        });
        await seedQuestionsForActivity(createdAct, 'Science', topic.title);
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
        const createdAct = await models.activities.create({
          topic_id: topic.id,
          title: act.name,
          activity_type: act.type,
          xp_reward: act.xp,
          coin_reward: Math.floor(act.xp / 2),
        });
        await seedQuestionsForActivity(createdAct, 'Mathematics', topic.title);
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
