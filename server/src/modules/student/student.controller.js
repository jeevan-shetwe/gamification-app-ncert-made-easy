const { models } = require('../../config/sequelize');
const { Op } = require('sequelize');

exports.getProgress = async (req, res) => {
  try {
    const userId = req.user.id;

    // Get Wallet (XP and Coins)
    let wallet = await models.student_wallet.findOne({ where: { student_id: userId } });
    if (!wallet) {
      wallet = await models.student_wallet.create({ 
        student_id: userId, 
        total_xp: 0, 
        total_coins: 0,
        current_streak: 1,
        longest_streak: 1
      });
    } else if (!wallet.current_streak) {
      wallet.current_streak = 1;
      wallet.longest_streak = 1;
      await wallet.save();
    }

    let purchasedThemes = [];
    if (wallet.purchased_themes) {
      purchasedThemes = typeof wallet.purchased_themes === 'string' ? JSON.parse(wallet.purchased_themes) : wallet.purchased_themes;
    }

    // Get earned badges
    const earnedBadgesRaw = await models.student_badges.findAll({
      where: { student_id: userId },
      include: [{ model: models.badges, as: 'badge' }]
    });

    const ownedBadges = earnedBadgesRaw.map(b => ({
      id: b.badge.id,
      name: b.badge.badge_name,
      icon: b.badge.icon,
      description: b.badge.description
    }));

    res.json({
      success: true,
      data: {
        xp: wallet.total_xp,
        coins: wallet.total_coins,
        streak: wallet.current_streak || 1,
        longestStreak: wallet.longest_streak || 1,
        purchasedThemes,
        activeTheme: wallet.active_theme || 'light',
        badges: ownedBadges
      }
    });
  } catch (error) {
    console.error('Get Progress Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch progress' });
  }
};

exports.getLeaderboard = async (req, res) => {
  try {
    // Get top 10 users by XP
    const leaders = await models.student_wallet.findAll({
      order: [['total_xp', 'DESC']],
      limit: 10,
      include: [{
        model: models.users,
        as: 'student', 
        attributes: ['first_name', 'last_name']
      }]
    });

    res.json({
      success: true,
      data: leaders.map(l => ({
        id: l.student_id,
        name: l.student ? `${l.student.first_name} ${l.student.last_name}` : `Student #${l.student_id}`,
        xp: l.total_xp,
        coins: l.total_coins
      }))
    });
  } catch (error) {
    console.error('Get Leaderboard Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch leaderboard' });
  }
};

exports.getSubjects = async (req, res) => {
  try {
    const subjects = await models.subjects.findAll({
      include: [{
        model: models.topics,
        as: 'topics',
        order: [['sort_order', 'ASC']]
      }]
    });
    res.json({ success: true, data: subjects });
  } catch (error) {
    console.error('Get Subjects Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch subjects' });
  }
};

exports.getTopicActivities = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const activities = await models.activities.findAll({
      where: { topic_id: id },
      // Optional: order by some sort_order if it exists on activities
    });

    // Check completion status
    const attempts = await models.activity_attempts.findAll({
      where: { 
        student_id: userId,
        activity_id: activities.map(a => a.id),
        completed: true
      }
    });

    const completedSet = new Set(attempts.map(a => a.activity_id.toString()));

    const data = activities.map(a => ({
      ...a.toJSON(),
      completed: completedSet.has(a.id.toString())
    }));

    res.json({ success: true, data });
  } catch (error) {
    console.error('Get Topic Activities Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch activities' });
  }
};

exports.getActivity = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const activity = await models.activities.findByPk(id, {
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

    // Determine completion status
    const attempt = await models.activity_attempts.findOne({
      where: {
        student_id: userId,
        activity_id: id,
        completed: true
      }
    });

    // Find next activity
    const nextActivity = await models.activities.findOne({
      where: {
        topic_id: activity.topic_id,
        id: { [Op.gt]: id }
      },
      order: [['id', 'ASC']]
    });

    res.json({
      success: true,
      data: {
        ...activity.toJSON(),
        completed: !!attempt,
        next_activity_id: nextActivity ? nextActivity.id : null
      }
    });
  } catch (error) {
    console.error('Get Activity Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch activity' });
  }
};

exports.submitAttempt = async (req, res) => {
  try {
    const { activityId, score, timeTaken } = req.body;
    const userId = req.user.id;

    const activity = await models.activities.findByPk(activityId);
    if (!activity) return res.status(404).json({ success: false, message: 'Activity not found' });

    // Assuming a passing score is > 0 for now (you can add specific logic per activity)
    const passed = score > 0;
    
    // Log attempt
    await models.activity_attempts.create({
      student_id: userId,
      activity_id: activityId,
      score: score,
      time_taken: timeTaken,
      completed: passed
    });

    let xpGained = 0;
    let coinsGained = 0;

    if (passed) {
      // Check if they already completed this (only reward once)
      const existing = await models.activity_attempts.findOne({
        where: { student_id: userId, activity_id: activityId, completed: true, id: { [Op.ne]: null } } // This logic is slightly flawed for checking previous since we just created one, better to check count
      });
      const previousCompletions = await models.activity_attempts.count({
        where: { student_id: userId, activity_id: activityId, completed: true }
      });

      if (previousCompletions <= 1) { // 1 means the one we just created
        xpGained = activity.xp_reward || 10;
        coinsGained = activity.coin_reward || 5;

        // Update wallet
        let wallet = await models.student_wallet.findOne({ where: { student_id: userId } });
        if (!wallet) wallet = await models.student_wallet.create({ student_id: userId, total_xp: 0, total_coins: 0 });
        
        await wallet.update({
          total_xp: wallet.total_xp + xpGained,
          total_coins: wallet.total_coins + coinsGained
        });
      }
    }

    res.json({
      success: true,
      data: { passed, xpGained, coinsGained }
    });
  } catch (error) {
    console.error('Submit Attempt Error:', error);
    res.status(500).json({ success: false, message: 'Failed to submit attempt' });
  }
};

exports.getBadges = async (req, res) => {
  try {
    let badges = await models.badges.findAll();
    
    // Auto-seed badges if the table is empty
    if (badges.length === 0) {
      await models.badges.bulkCreate([
        { badge_name: 'Scholar', description: 'Show off your dedication with a shiny new badge.', coin_cost: 100, icon: '🛡️' },
        { badge_name: 'Gold Frame', description: 'Wrap your profile picture in solid gold.', coin_cost: 250, icon: '⭐' },
        { badge_name: 'XP Multiplier', description: 'Double your XP for the next 24 hours.', coin_cost: 500, icon: '⚡' },
        { badge_name: 'Mystery Box', description: 'Open for a chance at rare profile items.', coin_cost: 1000, icon: '🎁' },
        { badge_name: 'Champion', description: 'Get the exclusive "Champion" title next to your name.', coin_cost: 5000, icon: '🏆' }
      ]);
      badges = await models.badges.findAll();
    }

    res.json({ success: true, data: badges });
  } catch (error) {
    console.error('Get Badges Error:', error);
    res.status(500).json({ success: false, message: 'Failed to fetch badges' });
  }
};

exports.purchaseBadge = async (req, res) => {
  try {
    const { badgeId } = req.body;
    const userId = req.user.id;

    const badge = await models.badges.findByPk(badgeId);
    if (!badge) return res.status(404).json({ success: false, message: 'Badge not found' });

    let wallet = await models.student_wallet.findOne({ where: { student_id: userId } });
    if (!wallet || wallet.total_coins < badge.coin_cost) {
      return res.status(400).json({ success: false, message: 'Not enough coins' });
    }

    // Check if already purchased
    const existing = await models.student_badges.findOne({ where: { student_id: userId, badge_id: badgeId } });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Badge already owned' });
    }

    // Deduct coins and add badge
    await wallet.update({ total_coins: wallet.total_coins - badge.coin_cost });
    await models.student_badges.create({ student_id: userId, badge_id: badgeId });

    res.json({ success: true, message: 'Badge purchased successfully', data: { remaining_coins: wallet.total_coins } });
  } catch (error) {
    console.error('Purchase Badge Error:', error);
    res.status(500).json({ success: false, message: 'Failed to purchase badge' });
  }
};

exports.purchaseTheme = async (req, res) => {
  try {
    const { themeId } = req.body; // e.g. 'dark' or 'rainbow'
    const userId = req.user.id;
    const themeCost = 100;

    let wallet = await models.student_wallet.findOne({ where: { student_id: userId } });
    if (!wallet || wallet.total_coins < themeCost) {
      return res.status(400).json({ success: false, message: 'Not enough coins' });
    }

    let purchasedThemes = [];
    if (wallet.purchased_themes) {
      purchasedThemes = typeof wallet.purchased_themes === 'string' ? JSON.parse(wallet.purchased_themes) : wallet.purchased_themes;
    }

    if (purchasedThemes.includes(themeId)) {
      return res.status(400).json({ success: false, message: 'Theme already owned' });
    }

    purchasedThemes.push(themeId);
    await wallet.update({ 
      total_coins: wallet.total_coins - themeCost,
      purchased_themes: JSON.stringify(purchasedThemes)
    });

    res.json({ success: true, message: 'Theme purchased successfully', data: { remaining_coins: wallet.total_coins } });
  } catch (error) {
    console.error('Purchase Theme Error:', error);
    res.status(500).json({ success: false, message: 'Failed to purchase theme' });
  }
};

exports.applyTheme = async (req, res) => {
  try {
    const { themeId } = req.body;
    const userId = req.user.id;

    let wallet = await models.student_wallet.findOne({ where: { student_id: userId } });
    if (!wallet) {
      return res.status(404).json({ success: false, message: 'Wallet not found' });
    }

    let purchasedThemes = [];
    if (wallet.purchased_themes) {
      purchasedThemes = typeof wallet.purchased_themes === 'string' ? JSON.parse(wallet.purchased_themes) : wallet.purchased_themes;
    }

    if (themeId !== 'light' && !purchasedThemes.includes(themeId)) {
      return res.status(400).json({ success: false, message: 'You have not purchased this theme' });
    }

    await wallet.update({ active_theme: themeId });
    res.json({ success: true, message: 'Theme applied successfully', data: { active_theme: themeId } });
  } catch (error) {
    console.error('Apply Theme Error:', error);
    res.status(500).json({ success: false, message: 'Failed to apply theme' });
  }
};
