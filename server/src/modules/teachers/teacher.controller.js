const { models } = require('../../config/sequelize');

// Get all students and their progress
exports.getStudents = async (req, res) => {
  try {
    const students = await models.users.findAll({
      where: { role: 'student' },
      attributes: ['id', 'first_name', 'last_name', 'email'],
      include: [{
        model: models.student_wallet,
        as: 'student_wallet',
        attributes: ['total_xp', 'total_coins'],
        required: false
      }]
    });

    const formattedStudents = students.map(student => {
      // Very basic level calculation based on XP, assuming 100 XP per level
      const xp = student.student_wallet?.total_xp || 0;
      const level = Math.floor(xp / 100) + 1;
      
      return {
        id: student.id,
        name: `${student.first_name} ${student.last_name}`,
        email: student.email,
        xp: xp,
        coins: student.student_wallet?.total_coins || 0,
        level: level
      };
    });

    res.status(200).json({ success: true, data: formattedStudents });
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get all curriculum content (Hierarchy)
exports.getContentHierarchy = async (req, res) => {
  try {
    const subjects = await models.subjects.findAll({
      include: [{
        model: models.topics,
        as: 'topics',
        include: [{
          model: models.activities,
          as: 'activities'
        }]
      }],
      order: [
        ['id', 'ASC'],
        [{ model: models.topics, as: 'topics' }, 'sort_order', 'ASC'],
        [{ model: models.topics, as: 'topics' }, { model: models.activities, as: 'activities' }, 'id', 'ASC']
      ]
    });
    res.status(200).json({ success: true, data: subjects });
  } catch (error) {
    console.error('Error fetching content hierarchy:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Subjects CRUD
exports.createSubject = async (req, res) => {
  try {
    const { title, description } = req.body;
    let image = req.body.image; // Fallback to body.image if provided (for backward compatibility)
    
    if (req.file) {
      const base64Image = req.file.buffer.toString('base64');
      image = `data:${req.file.mimetype};base64,${base64Image}`;
    }

    const subject = await models.subjects.create({ title, description, image });
    res.status(201).json({ success: true, data: subject });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateSubject = async (req, res) => {
  try {
    const { title, description } = req.body;
    let image = req.body.image;
    
    if (req.file) {
      const base64Image = req.file.buffer.toString('base64');
      image = `data:${req.file.mimetype};base64,${base64Image}`;
    }

    // Only update image if it was provided either via file or body
    const updateData = { title, description };
    if (image !== undefined) {
      updateData.image = image;
    }

    await models.subjects.update(updateData, { where: { id: req.params.id } });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteSubject = async (req, res) => {
  try {
    await models.subjects.destroy({ where: { id: req.params.id } });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Topics CRUD
exports.createTopic = async (req, res) => {
  try {
    const { subject_id, title, description, sort_order } = req.body;
    const topic = await models.topics.create({ subject_id, title, description, sort_order: sort_order || 0 });
    res.status(201).json({ success: true, data: topic });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateTopic = async (req, res) => {
  try {
    const { title, description, sort_order } = req.body;
    await models.topics.update({ title, description, sort_order }, { where: { id: req.params.id } });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteTopic = async (req, res) => {
  try {
    await models.topics.destroy({ where: { id: req.params.id } });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Activities CRUD
exports.createActivity = async (req, res) => {
  try {
    const { topic_id, title, activity_type, xp_reward, coin_reward } = req.body;
    const activity = await models.activities.create({ 
      topic_id, 
      title, 
      activity_type, 
      xp_reward: xp_reward || 50, 
      coin_reward: coin_reward || 25 
    });
    res.status(201).json({ success: true, data: activity });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateActivity = async (req, res) => {
  try {
    const { title, activity_type, xp_reward, coin_reward } = req.body;
    await models.activities.update({ title, activity_type, xp_reward, coin_reward }, { where: { id: req.params.id } });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteActivity = async (req, res) => {
  try {
    await models.activities.destroy({ where: { id: req.params.id } });
    res.status(200).json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get Activity Content (Questions & Options)
exports.getActivityContent = async (req, res) => {
  try {
    const activity = await models.activities.findByPk(req.params.id, {
      include: [{
        model: models.questions,
        as: 'questions',
        include: [{
          model: models.options,
          as: 'options'
        }]
      }]
    });

    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    res.status(200).json({ success: true, data: activity.questions });
  } catch (error) {
    console.error('Error fetching activity content:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Save Activity Content
exports.saveActivityContent = async (req, res) => {
  try {
    const { id } = req.params;
    const { questions } = req.body;

    const activity = await models.activities.findByPk(id);
    if (!activity) {
      return res.status(404).json({ success: false, message: 'Activity not found' });
    }

    // Since we're totally overwriting content for simplicity,
    // First, find existing questions and delete their options, then the questions themselves.
    const existingQuestions = await models.questions.findAll({ where: { activity_id: id } });
    const questionIds = existingQuestions.map(q => q.id);

    if (questionIds.length > 0) {
      await models.options.destroy({ where: { question_id: questionIds } });
      await models.questions.destroy({ where: { id: questionIds } });
    }

    // Now insert the new questions and options
    for (const qData of questions) {
      const newQuestion = await models.questions.create({
        activity_id: id,
        question: qData.question,
        explanation: qData.explanation || null,
        time_limit: qData.time_limit || 60
      });

      if (qData.options && qData.options.length > 0) {
        const optionsToCreate = qData.options.map(opt => ({
          question_id: newQuestion.id,
          option_text: opt.option_text,
          is_correct: opt.is_correct ? 1 : 0
        }));
        await models.options.bulkCreate(optionsToCreate);
      }
    }

    res.status(200).json({ success: true, message: 'Content saved successfully' });
  } catch (error) {
    console.error('Error saving activity content:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
