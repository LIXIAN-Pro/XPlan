import { Router, type Request, type Response } from 'express';
import { authMiddleware } from '../middleware/auth.js';
import pool from '../db.js';
import type { TrainingRecord, TrainingRecords, MyExercises, PersonalRecords, ThemeColor } from '../types.js';

const router = Router();

// All data routes require auth
router.use(authMiddleware);

// GET /api/data/sync — pull all user data
router.get('/sync', async (req: Request, res: Response): Promise<void> => {
  const userId = req.user!.userId;

  try {
    // Get user config
    const [configRows] = await pool.query(
      'SELECT my_exercises, personal_records, theme_color, language FROM user_config WHERE user_id = ?',
      [userId]
    ) as any;

    const config = configRows.length > 0 ? configRows[0] : {
      my_exercises: JSON.stringify({ chest: [], back: [], shoulder: [], leg: [], arm: [], abs: [], core: [] }),
      personal_records: JSON.stringify({ benchPress: [], squat: [], deadlift: [], pullUps: [], bodyWeight: '', customRecords: [] }),
      theme_color: 'hermes',
      language: 'zh',
    };

    // Get training records
    const [recordRows] = await pool.query(
      'SELECT record_date, data FROM training_records WHERE user_id = ? ORDER BY record_date DESC',
      [userId]
    ) as any;

    const trainingRecords: TrainingRecords = {};
    for (const row of recordRows) {
      const d = typeof row.data === 'string' ? JSON.parse(row.data) : row.data;
      const dateKey = new Date(row.record_date).toISOString().slice(0, 10);
      trainingRecords[dateKey] = d;
    }

    // Get user phone
    const [userRows] = await pool.query('SELECT phone FROM users WHERE id = ?', [userId]) as any;
    const phone = userRows.length > 0 ? userRows[0].phone : '';

    res.json({
      phone,
      myExercises: typeof config.my_exercises === 'string' ? JSON.parse(config.my_exercises) : config.my_exercises,
      personalRecords: typeof config.personal_records === 'string' ? JSON.parse(config.personal_records) : config.personal_records,
      trainingRecords,
      themeColor: config.theme_color || 'hermes',
      language: config.language || 'zh',
    });
  } catch (err: any) {
    console.error('Sync get error:', err);
    res.status(500).json({ error: '服务器错误' });
  }
});

// POST /api/data/sync — upload all user data (full replace)
router.post('/sync', async (req: Request, res: Response): Promise<void> => {
  const userId = req.user!.userId;
  const { myExercises, personalRecords, trainingRecords, themeColor, language } = req.body;

  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();

    // Upsert user config
    if (myExercises || personalRecords || themeColor || language) {
      const [existing] = await conn.query('SELECT user_id FROM user_config WHERE user_id = ?', [userId]) as any;
      if (existing.length > 0) {
        const updates: string[] = [];
        const values: any[] = [];
        if (myExercises) { updates.push('my_exercises = ?'); values.push(JSON.stringify(myExercises)); }
        if (personalRecords) { updates.push('personal_records = ?'); values.push(JSON.stringify(personalRecords)); }
        if (themeColor) { updates.push('theme_color = ?'); values.push(themeColor); }
        if (language) { updates.push('language = ?'); values.push(language); }
        if (updates.length > 0) {
          values.push(userId);
          await conn.query(`UPDATE user_config SET ${updates.join(', ')} WHERE user_id = ?`, values);
        }
      } else {
        await conn.query(
          'INSERT INTO user_config (user_id, my_exercises, personal_records, theme_color, language) VALUES (?, ?, ?, ?, ?)',
          [userId, JSON.stringify(myExercises || {}), JSON.stringify(personalRecords || {}), themeColor || 'hermes', language || 'zh']
        );
      }
    }

    // Replace training records for user
    if (trainingRecords) {
      await conn.query('DELETE FROM training_records WHERE user_id = ?', [userId]);
      for (const [dateStr, record] of Object.entries(trainingRecords) as [string, TrainingRecord][]) {
        await conn.query(
          'INSERT INTO training_records (user_id, record_date, data) VALUES (?, ?, ?)',
          [userId, dateStr, JSON.stringify(record)]
        );
      }
    }

    await conn.commit();
    res.json({ ok: true });
  } catch (err: any) {
    await conn.rollback();
    console.error('Sync post error:', err);
    res.status(500).json({ error: '服务器错误' });
  } finally {
    conn.release();
  }
});

// GET /api/data/records — get training records list (lightweight)
router.get('/records', async (req: Request, res: Response): Promise<void> => {
  const userId = req.user!.userId;

  try {
    const [rows] = await pool.query(
      'SELECT record_date, data FROM training_records WHERE user_id = ? ORDER BY record_date DESC',
      [userId]
    ) as any;

    const records: TrainingRecords = {};
    for (const row of rows) {
      const d = typeof row.data === 'string' ? JSON.parse(row.data) : row.data;
      const dateKey = new Date(row.record_date).toISOString().slice(0, 10);
      records[dateKey] = d;
    }

    res.json({ trainingRecords: records });
  } catch (err: any) {
    console.error('Records error:', err);
    res.status(500).json({ error: '服务器错误' });
  }
});

export default router;
