import { Request, Response, NextFunction } from 'express';
import { DecodedIdToken } from 'firebase-admin/auth';
import { eq } from 'drizzle-orm';
import { adminAuth } from '../lib/firebase-admin.ts';
import { db } from '../db/index.ts';
import { profiles } from '../db/schema.ts';

export interface AuthRequest extends Request {
  user?: DecodedIdToken;
  userProfile?: {
    id: number;
    uid: string;
    email: string;
    fullName: string;
    role: string;
  };
}

function getConfiguredAdminEmails(): string[] {
  const envEmails = (process.env.ADMIN_EMAILS || process.env.ADMIN_EMAIL || '')
    .split(',')
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  // Default owner email provisioned for this workspace
  const defaultOwner = 'veereshkr11@gmail.com';
  return Array.from(new Set([defaultOwner, ...envEmails]));
}

export async function syncUserProfile(decoded: DecodedIdToken) {
  const email = (decoded.email || '').toLowerCase();
  const fullName = decoded.name || email.split('@')[0] || 'Member';
  const adminEmails = getConfiguredAdminEmails();
  const isOwnerEmail = Boolean(email && adminEmails.includes(email));

  const existing = await db
    .select()
    .from(profiles)
    .where(eq(profiles.uid, decoded.uid))
    .limit(1);

  if (existing.length > 0) {
    const current = existing[0];
    const resolvedRole = isOwnerEmail ? 'admin' : current.role;
    if (
      current.email !== email ||
      current.fullName !== fullName ||
      current.role !== resolvedRole
    ) {
      const updated = await db
        .update(profiles)
        .set({
          email,
          fullName,
          role: resolvedRole,
          updatedAt: new Date(),
        })
        .where(eq(profiles.uid, decoded.uid))
        .returning();
      return updated[0];
    }
    return current;
  }

  const inserted = await db
    .insert(profiles)
    .values({
      uid: decoded.uid,
      email,
      fullName,
      role: isOwnerEmail ? 'admin' : 'member',
    })
    .onConflictDoUpdate({
      target: profiles.uid,
      set: {
        email,
        fullName,
        updatedAt: new Date(),
      },
    })
    .returning();

  return inserted[0];
}

export const requireAuth = async (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized: Missing sign-in token.' });
  }

  const token = authHeader.split('Bearer ')[1];
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    req.user = decoded;
    req.userProfile = await syncUserProfile(decoded);
    next();
  } catch (error) {
    console.error('Error verifying Firebase ID token:', error);
    return res.status(401).json({ error: 'Unauthorized: Session expired or invalid.' });
  }
};

export const requireAdmin = (
  req: AuthRequest,
  res: Response,
  next: NextFunction
) => {
  if (!req.userProfile || req.userProfile.role !== 'admin') {
    return res
      .status(403)
      .json({ error: 'Forbidden: Administrator access is required.' });
  }
  next();
};
