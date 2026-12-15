import { Router } from 'express';
import {
  ABOUT_PARAGRAPHS,
  ACHIEVEMENTS,
  CAPSTONE_PROJECT,
  DEVELOPER,
  EDUCATION_TIMELINE,
  FEATURED_PROJECTS,
  INTEREST_AREAS,
  TECHNICAL_SKILLS,
  UPCOMING_PROJECT_SLOTS,
} from '../../src/data/portfolio.js';

export const portfolioRouter = Router();

portfolioRouter.get('/', (_req, res) => {
  res.json({
    ok: true,
    developer: DEVELOPER,
    about: ABOUT_PARAGRAPHS,
    skills: {
      level: 'Intermediate',
      technologies: TECHNICAL_SKILLS,
      interests: INTEREST_AREAS,
    },
    projects: {
      featured: FEATURED_PROJECTS,
      upcoming: UPCOMING_PROJECT_SLOTS,
    },
    capstone: CAPSTONE_PROJECT,
    achievements: ACHIEVEMENTS,
    education: EDUCATION_TIMELINE,
  });
});

portfolioRouter.get('/skills', (_req, res) => {
  res.json({
    ok: true,
    level: 'Intermediate',
    technologies: TECHNICAL_SKILLS,
    interests: INTEREST_AREAS,
  });
});

portfolioRouter.get('/projects', (_req, res) => {
  res.json({
    ok: true,
    featured: FEATURED_PROJECTS,
    upcoming: UPCOMING_PROJECT_SLOTS,
    capstone: CAPSTONE_PROJECT,
  });
});

portfolioRouter.get('/achievements', (_req, res) => {
  res.json({
    ok: true,
    achievements: ACHIEVEMENTS,
  });
});

portfolioRouter.get('/education', (_req, res) => {
  res.json({
    ok: true,
    education: EDUCATION_TIMELINE,
  });
});
