const { models } = require('../../config/sequelize');

// Get all questions with author and replies (and reply authors)
const getQuestions = async (req, res) => {
  try {
    const questions = await models.forum_questions.findAll({
      include: [
        {
          model: models.users,
          as: 'author',
          attributes: ['id', 'first_name', 'last_name', 'role', 'avatar']
        },
        {
          model: models.forum_replies,
          as: 'replies',
          include: [
            {
              model: models.users,
              as: 'author',
              attributes: ['id', 'first_name', 'last_name', 'role', 'avatar']
            }
          ]
        }
      ],
      order: [['created_at', 'DESC']]
    });

    res.status(200).json({ success: true, data: questions });
  } catch (error) {
    console.error('Error fetching questions:', error);
    res.status(500).json({ success: false, message: 'Server error fetching questions' });
  }
};

// Create a new question
const createQuestion = async (req, res) => {
  try {
    const { title, content } = req.body;
    const user_id = req.user.id;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: 'Title and content are required' });
    }

    const question = await models.forum_questions.create({
      title,
      content,
      user_id
    });

    res.status(201).json({ success: true, data: question, message: 'Question posted successfully!' });
  } catch (error) {
    console.error('Error creating question:', error);
    res.status(500).json({ success: false, message: 'Server error creating question' });
  }
};

// Reply to a question
const createReply = async (req, res) => {
  try {
    const { id } = req.params; // question id
    const { content } = req.body;
    const user_id = req.user.id;

    if (!content) {
      return res.status(400).json({ success: false, message: 'Content is required' });
    }

    const question = await models.forum_questions.findByPk(id);
    if (!question) {
      return res.status(404).json({ success: false, message: 'Question not found' });
    }

    const reply = await models.forum_replies.create({
      content,
      question_id: id,
      user_id
    });

    res.status(201).json({ success: true, data: reply, message: 'Reply posted successfully!' });
  } catch (error) {
    console.error('Error creating reply:', error);
    res.status(500).json({ success: false, message: 'Server error creating reply' });
  }
};

module.exports = {
  getQuestions,
  createQuestion,
  createReply
};
