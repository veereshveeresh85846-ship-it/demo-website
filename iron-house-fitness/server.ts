import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { and, desc, eq, ne } from 'drizzle-orm';
import { db } from './src/db/index.ts';
import {
  contactMessages,
  gymSettings,
  membershipEnquiries,
  membershipPlans,
  trialBookings,
} from './src/db/schema.ts';
import { ensureSeeded, getPublicBootstrapData } from './src/db/seed.ts';
import { AuthRequest, requireAdmin, requireAuth } from './src/middleware/auth.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function cleanString(value: unknown, maxLen = 500): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '1mb' }));

  // Public bootstrap: settings, membership plans, trainers
  app.get('/api/public/bootstrap', async (_req, res) => {
    try {
      const data = await getPublicBootstrapData();
      res.json(data);
    } catch (error: unknown) {
      console.error('Failed to load bootstrap data:', error);
      res.status(500).json({ error: 'Unable to load gym information right now.' });
    }
  });

  // Public: Submit Free Trial Booking (pending admin approval)
  app.post('/api/trial-bookings', async (req, res) => {
    try {
      const fullName = cleanString(req.body?.fullName, 120);
      const phone = cleanString(req.body?.phone, 30);
      const email = cleanString(req.body?.email, 160).toLowerCase();
      const preferredDate = cleanString(req.body?.preferredDate, 20);
      const preferredTime = cleanString(req.body?.preferredTime, 40);
      const fitnessGoal = cleanString(req.body?.fitnessGoal, 100);
      const message = cleanString(req.body?.message, 1000);

      if (fullName.length < 2) {
        return res.status(400).json({ error: 'Please enter your full name.' });
      }
      if (!isValidPhone(phone)) {
        return res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
      }
      if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate)) {
        return res.status(400).json({ error: 'Please select a valid preferred date.' });
      }
      const todayIso = new Date().toISOString().slice(0, 10);
      if (preferredDate < todayIso) {
        return res.status(400).json({ error: 'Preferred date cannot be in the past.' });
      }
      if (!preferredTime) {
        return res.status(400).json({ error: 'Please select a preferred time slot.' });
      }
      if (!fitnessGoal) {
        return res.status(400).json({ error: 'Please select your primary fitness goal.' });
      }

      // Duplicate prevention: check active/pending booking for same email & date
      const duplicate = await db
        .select({ id: trialBookings.id })
        .from(trialBookings)
        .where(
          and(
            eq(trialBookings.email, email),
            eq(trialBookings.preferredDate, preferredDate),
            ne(trialBookings.status, 'rejected')
          )
        )
        .limit(1);

      if (duplicate.length > 0) {
        return res.status(409).json({
          error:
            'A trial request for this email and date is already submitted. Our team will review it shortly.',
        });
      }

      const [created] = await db
        .insert(trialBookings)
        .values({
          fullName,
          phone,
          email,
          preferredDate,
          preferredTime,
          fitnessGoal,
          message,
          status: 'pending',
        })
        .returning();

      res.status(201).json({
        booking: {
          id: created.id,
          status: created.status,
          preferredDate: created.preferredDate,
          preferredTime: created.preferredTime,
        },
        message:
          'Trial request submitted. Your session is pending administrator review and is not confirmed until approved by our team.',
      });
    } catch (error) {
      console.error('Failed to submit trial booking:', error);
      res.status(500).json({ error: 'Could not save trial booking. Please try again.' });
    }
  });

  // Public: Submit Membership Enquiry
  app.post('/api/membership-enquiries', async (req, res) => {
    try {
      await ensureSeeded();
      const fullName = cleanString(req.body?.fullName, 120);
      const phone = cleanString(req.body?.phone, 30);
      const email = cleanString(req.body?.email, 160).toLowerCase();
      const planSlug = cleanString(req.body?.planSlug, 40).toLowerCase();
      const billingCycle = req.body?.billingCycle === 'yearly' ? 'yearly' : 'monthly';
      const message = cleanString(req.body?.message, 1000);

      if (fullName.length < 2) {
        return res.status(400).json({ error: 'Please enter your full name.' });
      }
      if (!isValidPhone(phone)) {
        return res.status(400).json({ error: 'Please enter a valid 10-digit phone number.' });
      }
      if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (!planSlug) {
        return res.status(400).json({ error: 'Please select a membership plan.' });
      }

      const [matchedPlan] = await db
        .select()
        .from(membershipPlans)
        .where(eq(membershipPlans.slug, planSlug))
        .limit(1);

      if (!matchedPlan) {
        return res.status(400).json({ error: 'Selected membership plan was not found.' });
      }

      const [created] = await db
        .insert(membershipEnquiries)
        .values({
          fullName,
          phone,
          email,
          planId: matchedPlan.id,
          planSlug: matchedPlan.slug,
          planName: matchedPlan.name,
          billingCycle,
          message,
          status: 'new',
        })
        .returning();

      res.status(201).json({
        enquiryId: created.id,
        message: 'Membership enquiry received. Our front desk team will contact you to complete onboarding.',
      });
    } catch (error) {
      console.error('Failed to submit membership enquiry:', error);
      res.status(500).json({ error: 'Could not submit membership enquiry. Please try again.' });
    }
  });

  // Public: Submit Contact Message
  app.post('/api/contact-messages', async (req, res) => {
    try {
      const fullName = cleanString(req.body?.fullName, 120);
      const phone = cleanString(req.body?.phone, 30);
      const email = cleanString(req.body?.email, 160).toLowerCase();
      const subject = cleanString(req.body?.subject, 140) || 'General Enquiry';
      const message = cleanString(req.body?.message, 1500);

      if (fullName.length < 2) {
        return res.status(400).json({ error: 'Please enter your full name.' });
      }
      if (phone && !isValidPhone(phone)) {
        return res.status(400).json({ error: 'Please enter a valid phone number.' });
      }
      if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid email address.' });
      }
      if (message.length < 5) {
        return res.status(400).json({ error: 'Please write a short message (at least 5 characters).' });
      }

      const [created] = await db
        .insert(contactMessages)
        .values({
          fullName,
          phone,
          email,
          subject,
          message,
          isRead: false,
        })
        .returning();

      res.status(201).json({
        messageId: created.id,
        message: 'Thank you for reaching out. Our team will respond shortly.',
      });
    } catch (error) {
      console.error('Failed to submit contact message:', error);
      res.status(500).json({ error: 'Could not send your message. Please try again.' });
    }
  });

  // Authenticated: Fetch synced profile & role
  app.get('/api/auth/me', requireAuth, async (req: AuthRequest, res) => {
    res.json({ profile: req.userProfile });
  });

  // Admin: Dashboard overview & all records
  app.get('/api/admin/overview', requireAuth, requireAdmin, async (_req, res) => {
    try {
      await ensureSeeded();
      const [trials, enquiries, messages, plans, settingsRows] = await Promise.all([
        db.select().from(trialBookings).orderBy(desc(trialBookings.createdAt)),
        db.select().from(membershipEnquiries).orderBy(desc(membershipEnquiries.createdAt)),
        db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)),
        db.select().from(membershipPlans).orderBy(membershipPlans.sortOrder),
        db.select().from(gymSettings).limit(1),
      ]);

      const stats = {
        totalEnquiries: enquiries.length + messages.length + trials.length,
        totalTrials: trials.length,
        pendingTrials: trials.filter((t) => t.status === 'pending').length,
        approvedTrials: trials.filter((t) => t.status === 'approved').length,
        unreadMessages: messages.filter((m) => !m.isRead).length,
        newMembershipEnquiries: enquiries.filter((e) => e.status === 'new').length,
      };

      res.json({
        stats,
        trials,
        enquiries,
        messages,
        plans,
        settings: settingsRows[0] ?? null,
      });
    } catch (error) {
      console.error('Failed to load admin overview:', error);
      res.status(500).json({ error: 'Failed to load admin dashboard data.' });
    }
  });

  // Admin: Update trial booking status & notes
  app.patch('/api/admin/trial-bookings/:id', requireAuth, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid booking ID.' });
      }
      const allowed = ['pending', 'approved', 'rejected', 'completed'];
      const status = cleanString(req.body?.status, 20);
      if (!allowed.includes(status)) {
        return res.status(400).json({ error: 'Invalid booking status.' });
      }
      const adminNotes =
        typeof req.body?.adminNotes === 'string'
          ? cleanString(req.body.adminNotes, 500)
          : undefined;

      const updateValues: Partial<typeof trialBookings.$inferInsert> = {
        status,
        updatedAt: new Date(),
      };
      if (adminNotes !== undefined) {
        updateValues.adminNotes = adminNotes;
      }

      const [updated] = await db
        .update(trialBookings)
        .set(updateValues)
        .where(eq(trialBookings.id, id))
        .returning();

      if (!updated) {
        return res.status(404).json({ error: 'Trial booking not found.' });
      }
      res.json({ booking: updated });
    } catch (error) {
      console.error('Failed to update trial booking:', error);
      res.status(500).json({ error: 'Failed to update booking status.' });
    }
  });

  // Admin: Update membership enquiry status
  app.patch('/api/admin/membership-enquiries/:id', requireAuth, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid enquiry ID.' });
      }
      const allowed = ['new', 'contacted', 'converted', 'closed'];
      const status = cleanString(req.body?.status, 20);
      if (!allowed.includes(status)) {
        return res.status(400).json({ error: 'Invalid enquiry status.' });
      }

      const [updated] = await db
        .update(membershipEnquiries)
        .set({ status, updatedAt: new Date() })
        .where(eq(membershipEnquiries.id, id))
        .returning();

      if (!updated) {
        return res.status(404).json({ error: 'Membership enquiry not found.' });
      }
      res.json({ enquiry: updated });
    } catch (error) {
      console.error('Failed to update membership enquiry:', error);
      res.status(500).json({ error: 'Failed to update enquiry status.' });
    }
  });

  // Admin: Toggle contact message read status
  app.patch('/api/admin/contact-messages/:id', requireAuth, requireAdmin, async (req, res) => {
    try {
      const id = Number(req.params.id);
      if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: 'Invalid message ID.' });
      }
      const isRead = Boolean(req.body?.isRead);

      const [updated] = await db
        .update(contactMessages)
        .set({ isRead, updatedAt: new Date() })
        .where(eq(contactMessages.id, id))
        .returning();

      if (!updated) {
        return res.status(404).json({ error: 'Contact message not found.' });
      }
      res.json({ message: updated });
    } catch (error) {
      console.error('Failed to update contact message:', error);
      res.status(500).json({ error: 'Failed to update message status.' });
    }
  });

  // Admin: Update website settings & membership plan prices
  app.put('/api/admin/settings', requireAuth, requireAdmin, async (req, res) => {
    try {
      await ensureSeeded();
      const businessName = cleanString(req.body?.businessName, 120);
      const tagline = cleanString(req.body?.tagline, 160);
      const phone = cleanString(req.body?.phone, 40);
      const whatsappNumber = cleanString(req.body?.whatsappNumber, 30);
      const email = cleanString(req.body?.email, 160);
      const address = cleanString(req.body?.address, 260);
      const city = cleanString(req.body?.city, 120);
      const openingHoursWeekday = cleanString(req.body?.openingHoursWeekday, 120);
      const openingHoursSunday = cleanString(req.body?.openingHoursSunday, 120);
      const mapQuery = cleanString(req.body?.mapQuery, 260);

      if (!businessName || !phone || !email || !address) {
        return res.status(400).json({ error: 'Business name, phone, email, and address are required.' });
      }
      if (!EMAIL_RE.test(email)) {
        return res.status(400).json({ error: 'Please enter a valid business email address.' });
      }

      const [existing] = await db.select().from(gymSettings).limit(1);
      let updatedSettings;
      if (existing) {
        [updatedSettings] = await db
          .update(gymSettings)
          .set({
            businessName,
            tagline,
            phone,
            whatsappNumber,
            email,
            address,
            city,
            openingHoursWeekday,
            openingHoursSunday,
            mapQuery: mapQuery || address,
            updatedAt: new Date(),
          })
          .where(eq(gymSettings.id, existing.id))
          .returning();
      } else {
        [updatedSettings] = await db
          .insert(gymSettings)
          .values({
            businessName,
            tagline,
            phone,
            whatsappNumber,
            email,
            address,
            city,
            openingHoursWeekday,
            openingHoursSunday,
            mapQuery: mapQuery || address,
          })
          .returning();
      }

      // Optional plan price updates bundled in settings save
      if (Array.isArray(req.body?.planUpdates)) {
        for (const item of req.body.planUpdates) {
          const planId = Number(item?.id);
          const monthly = Number(item?.monthlyPriceInr);
          const yearly = Number(item?.yearlyPriceInr);
          if (
            Number.isInteger(planId) &&
            planId > 0 &&
            Number.isFinite(monthly) &&
            monthly > 0 &&
            Number.isFinite(yearly) &&
            yearly > 0
          ) {
            await db
              .update(membershipPlans)
              .set({
                monthlyPriceInr: Math.round(monthly),
                yearlyPriceInr: Math.round(yearly),
                updatedAt: new Date(),
              })
              .where(eq(membershipPlans.id, planId));
          }
        }
      }

      const plans = await db.select().from(membershipPlans).orderBy(membershipPlans.sortOrder);
      res.json({ settings: updatedSettings, plans });
    } catch (error) {
      console.error('Failed to update settings:', error);
      res.status(500).json({ error: 'Failed to save website settings.' });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Iron House Fitness server listening on port ${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Server startup error:', err);
  process.exit(1);
});
