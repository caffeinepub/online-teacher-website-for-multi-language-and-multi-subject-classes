import type { TeacherProfile } from '../backend';

export const teacherProfileFallback: TeacherProfile = {
  name: 'Your Online Teacher',
  bio: `Welcome! I am a passionate educator with years of experience teaching students of all ages and backgrounds. My goal is to make learning accessible, engaging, and effective for everyone.

I believe that every student has unique strengths and learning styles. My teaching approach is personalized to help you achieve your academic goals while building confidence and a love for learning.

Whether you're looking to improve your grades, prepare for exams, or simply explore new subjects, I'm here to guide you every step of the way.`,
  languages: ['Hindi', 'Kannada', 'English'],
  subjects: [
    'Mathematics',
    'Science',
    'English',
    'Social Studies',
    'Computer Science',
    'General Knowledge',
  ],
};
