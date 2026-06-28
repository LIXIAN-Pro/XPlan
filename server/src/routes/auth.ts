import { Router, type Request, type Response } from 'express';
import jwt from 'jsonwebtoken';
import pool from '../db.js';
import type { JwtPayload } from '../types.js';

const JWT_SECRET = process.env.JWT_SECRET || 'xplan_jwt_secret_2026';

const router = Router();

// POST /api/auth/register
router.post('/register', async (req: Request, res: Response): Promise<void> => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    res.status(400).json({ error: '手机号和密码不能为空' });
    return;
  }

  if (!/^1[3-9]\d{9}$/.test(phone)) {
    res.status(400).json({ error: '请输入正确的手机号' });
    return;
  }

  if (password.length < 6) {
    res.status(400).json({ error: '密码至少6位' });
    return;
  }

  try {
    // Check if phone already exists
    const [rows] = await pool.query('SELECT id FROM users WHERE phone = ?', [phone]) as any;
    if (rows.length > 0) {
      res.status(409).json({ error: '该手机号已注册' });
      return;
    }

    // Create user
    const [result] = await pool.query(
      'INSERT INTO users (phone, password) VALUES (?, ?)',
      [phone, password]
    ) as any;

    const userId = result.insertId;

    // Create default config
    await pool.query(
      'INSERT INTO user_config (user_id, my_exercises, personal_records, theme_color, language) VALUES (?, ?, ?, ?, ?)',
      [
        userId,
        JSON.stringify({ chest: [], back: [], shoulder: [], leg: [], arm: [], abs: [], core: [] }),
        JSON.stringify({ benchPress: [], squat: [], deadlift: [], pullUps: [], bodyWeight: '', customRecords: [] }),
        'hermes',
        'zh',
      ]
    );

    // Generate JWT
    const payload: JwtPayload = { userId, phone };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' });

    res.status(201).json({ token, userId, phone });
  } catch (err: any) {
    console.error('Register error:', err);
    res.status(500).json({ error: '服务器错误' });
  }
});

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response): Promise<void> => {
  const { phone, password } = req.body;

  if (!phone || !password) {
    res.status(400).json({ error: '手机号和密码不能为空' });
    return;
  }

  try {
    const [rows] = await pool.query(
      'SELECT id, phone, password FROM users WHERE phone = ?',
      [phone]
    ) as any;

    if (rows.length === 0) {
      res.status(401).json({ error: '该手机号未注册' });
      return;
    }

    const user = rows[0];
    if (user.password !== password) {
      res.status(401).json({ error: '密码错误' });
      return;
    }

    const payload: JwtPayload = { userId: user.id, phone: user.phone };
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '30d' });

    res.json({ token, userId: user.id, phone: user.phone });
  } catch (err: any) {
    console.error('Login error:', err);
    res.status(500).json({ error: '服务器错误' });
  }
});

export default router;
