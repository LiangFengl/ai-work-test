CREATE TABLE users (
  id UUID PRIMARY KEY,
  nickname VARCHAR(50) NOT NULL,
  email VARCHAR(120) UNIQUE NOT NULL,
  phone VARCHAR(30) UNIQUE,
  password_hash TEXT NOT NULL,
  current_level VARCHAR(20) NOT NULL,
  learning_goal TEXT NOT NULL,
  streak_days INT DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE courses (
  id UUID PRIMARY KEY,
  language_code VARCHAR(10) NOT NULL,
  level_code VARCHAR(20) NOT NULL,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  lesson_count INT NOT NULL DEFAULT 0
);

CREATE TABLE practice_results (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  module_type VARCHAR(20) NOT NULL,
  score INT NOT NULL,
  duration_seconds INT NOT NULL,
  weaknesses JSONB NOT NULL DEFAULT '[]',
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE learning_plans (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  plan_date DATE NOT NULL,
  tasks JSONB NOT NULL,
  focus_skills JSONB NOT NULL
);

CREATE TABLE community_posts (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  content TEXT NOT NULL,
  post_type VARCHAR(20) NOT NULL,
  like_count INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE TABLE achievements (
  id UUID PRIMARY KEY,
  code VARCHAR(50) NOT NULL UNIQUE,
  title VARCHAR(100) NOT NULL,
  points INT NOT NULL DEFAULT 0
);

CREATE TABLE user_achievements (
  id UUID PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES users(id),
  achievement_id UUID NOT NULL REFERENCES achievements(id),
  unlocked_at TIMESTAMP NOT NULL DEFAULT NOW()
);
