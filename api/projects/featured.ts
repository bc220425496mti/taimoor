import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from '../_lib/storage';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  try {
    const projects = await storage.getFeaturedProjects();
    return res.status(200).json(projects);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch featured projects' });
  }
}
