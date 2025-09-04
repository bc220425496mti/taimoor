import type { VercelRequest, VercelResponse } from '@vercel/node';
import { storage } from './_lib/storage';
import { insertContactSchema } from '../shared/schema';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ message: 'Method Not Allowed' });
  }
  try {
    const data = insertContactSchema.parse(req.body);
    const contact = await storage.createContact(data);
    return res.status(200).json({ success: true, message: 'Message sent successfully!', contact });
  } catch (error: any) {
    if (error?.issues) {
      return res.status(400).json({ success: false, message: 'Validation error', issues: error.issues });
    }
    return res.status(500).json({ success: false, message: 'Failed to send message' });
  }
}
