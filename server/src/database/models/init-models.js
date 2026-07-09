var DataTypes = require("sequelize").DataTypes;
var _achievements = require("./achievements");
var _activities = require("./activities");
var _activity_attempts = require("./activity_attempts");
var _activity_types = require("./activity_types");
var _avatars = require("./avatars");
var _badges = require("./badges");
var _classes = require("./classes");
var _daily_challenge_activities = require("./daily_challenge_activities");
var _daily_challenges = require("./daily_challenges");
var _forum_questions = require("./forum_questions");
var _forum_replies = require("./forum_replies");
var _leaderboard_cache = require("./leaderboard_cache");
var _login_streaks = require("./login_streaks");
var _notifications = require("./notifications");
var _options = require("./options");
var _questions = require("./questions");
var _rewards = require("./rewards");
var _student_achievements = require("./student_achievements");
var _student_avatars = require("./student_avatars");
var _student_badges = require("./student_badges");
var _student_classes = require("./student_classes");
var _student_daily_challenges = require("./student_daily_challenges");
var _student_topic_progress = require("./student_topic_progress");
var _student_wallet = require("./student_wallet");
var _subjects = require("./subjects");
var _topics = require("./topics");
var _users = require("./users");

function initModels(sequelize) {
  var achievements = _achievements(sequelize, DataTypes);
  var activities = _activities(sequelize, DataTypes);
  var activity_attempts = _activity_attempts(sequelize, DataTypes);
  var activity_types = _activity_types(sequelize, DataTypes);
  var avatars = _avatars(sequelize, DataTypes);
  var badges = _badges(sequelize, DataTypes);
  var classes = _classes(sequelize, DataTypes);
  var daily_challenge_activities = _daily_challenge_activities(sequelize, DataTypes);
  var daily_challenges = _daily_challenges(sequelize, DataTypes);
  var forum_questions = _forum_questions(sequelize, DataTypes);
  var forum_replies = _forum_replies(sequelize, DataTypes);
  var leaderboard_cache = _leaderboard_cache(sequelize, DataTypes);
  var login_streaks = _login_streaks(sequelize, DataTypes);
  var notifications = _notifications(sequelize, DataTypes);
  var options = _options(sequelize, DataTypes);
  var questions = _questions(sequelize, DataTypes);
  var rewards = _rewards(sequelize, DataTypes);
  var student_achievements = _student_achievements(sequelize, DataTypes);
  var student_avatars = _student_avatars(sequelize, DataTypes);
  var student_badges = _student_badges(sequelize, DataTypes);
  var student_classes = _student_classes(sequelize, DataTypes);
  var student_daily_challenges = _student_daily_challenges(sequelize, DataTypes);
  var student_topic_progress = _student_topic_progress(sequelize, DataTypes);
  var student_wallet = _student_wallet(sequelize, DataTypes);
  var subjects = _subjects(sequelize, DataTypes);
  var topics = _topics(sequelize, DataTypes);
  var users = _users(sequelize, DataTypes);

  student_achievements.belongsTo(achievements, { as: "achievement", foreignKey: "achievement_id"});
  achievements.hasMany(student_achievements, { as: "student_achievements", foreignKey: "achievement_id"});
  activity_attempts.belongsTo(activities, { as: "activity", foreignKey: "activity_id"});
  activities.hasMany(activity_attempts, { as: "activity_attempts", foreignKey: "activity_id"});
  daily_challenge_activities.belongsTo(activities, { as: "activity", foreignKey: "activity_id"});
  activities.hasMany(daily_challenge_activities, { as: "daily_challenge_activities", foreignKey: "activity_id"});
  questions.belongsTo(activities, { as: "activity", foreignKey: "activity_id"});
  activities.hasMany(questions, { as: "questions", foreignKey: "activity_id"});
  student_avatars.belongsTo(avatars, { as: "avatar", foreignKey: "avatar_id"});
  avatars.hasMany(student_avatars, { as: "student_avatars", foreignKey: "avatar_id"});
  student_badges.belongsTo(badges, { as: "badge", foreignKey: "badge_id"});
  badges.hasMany(student_badges, { as: "student_badges", foreignKey: "badge_id"});
  student_classes.belongsTo(classes, { as: "class", foreignKey: "class_id"});
  classes.hasMany(student_classes, { as: "student_classes", foreignKey: "class_id"});
  daily_challenge_activities.belongsTo(daily_challenges, { as: "challenge", foreignKey: "challenge_id"});
  daily_challenges.hasMany(daily_challenge_activities, { as: "daily_challenge_activities", foreignKey: "challenge_id"});
  student_daily_challenges.belongsTo(daily_challenges, { as: "challenge", foreignKey: "challenge_id"});
  daily_challenges.hasMany(student_daily_challenges, { as: "student_daily_challenges", foreignKey: "challenge_id"});
  options.belongsTo(questions, { as: "question", foreignKey: "question_id"});
  questions.hasMany(options, { as: "options", foreignKey: "question_id"});
  forum_replies.belongsTo(forum_questions, { as: "question", foreignKey: "question_id"});
  forum_questions.hasMany(forum_replies, { as: "replies", foreignKey: "question_id"});
  topics.belongsTo(subjects, { as: "subject", foreignKey: "subject_id"});
  subjects.hasMany(topics, { as: "topics", foreignKey: "subject_id"});
  activities.belongsTo(topics, { as: "topic", foreignKey: "topic_id"});
  topics.hasMany(activities, { as: "activities", foreignKey: "topic_id"});
  student_topic_progress.belongsTo(topics, { as: "topic", foreignKey: "topic_id"});
  topics.hasMany(student_topic_progress, { as: "student_topic_progresses", foreignKey: "topic_id"});
  activity_attempts.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(activity_attempts, { as: "activity_attempts", foreignKey: "student_id"});
  classes.belongsTo(users, { as: "teacher", foreignKey: "teacher_id"});
  users.hasMany(classes, { as: "classes", foreignKey: "teacher_id"});
  leaderboard_cache.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasOne(leaderboard_cache, { as: "leaderboard_cache", foreignKey: "student_id"});
  login_streaks.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasOne(login_streaks, { as: "login_streak", foreignKey: "student_id"});
  notifications.belongsTo(users, { as: "user", foreignKey: "user_id"});
  users.hasMany(notifications, { as: "notifications", foreignKey: "user_id"});
  student_achievements.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(student_achievements, { as: "student_achievements", foreignKey: "student_id"});
  student_avatars.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(student_avatars, { as: "student_avatars", foreignKey: "student_id"});
  student_badges.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(student_badges, { as: "student_badges", foreignKey: "student_id"});
  student_classes.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(student_classes, { as: "student_classes", foreignKey: "student_id"});
  student_daily_challenges.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(student_daily_challenges, { as: "student_daily_challenges", foreignKey: "student_id"});
  student_topic_progress.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasMany(student_topic_progress, { as: "student_topic_progresses", foreignKey: "student_id"});
  student_wallet.belongsTo(users, { as: "student", foreignKey: "student_id"});
  users.hasOne(student_wallet, { as: "student_wallet", foreignKey: "student_id"});
  forum_questions.belongsTo(users, { as: "author", foreignKey: "user_id"});
  users.hasMany(forum_questions, { as: "forum_questions", foreignKey: "user_id"});
  forum_replies.belongsTo(users, { as: "author", foreignKey: "user_id"});
  users.hasMany(forum_replies, { as: "forum_replies", foreignKey: "user_id"});

  return {
    achievements,
    activities,
    activity_attempts,
    activity_types,
    avatars,
    badges,
    classes,
    daily_challenge_activities,
    daily_challenges,
    forum_questions,
    forum_replies,
    leaderboard_cache,
    login_streaks,
    notifications,
    options,
    questions,
    rewards,
    student_achievements,
    student_avatars,
    student_badges,
    student_classes,
    student_daily_challenges,
    student_topic_progress,
    student_wallet,
    subjects,
    topics,
    users,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
