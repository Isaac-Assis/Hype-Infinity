const bcrypt = require('bcryptjs');
const { getPool } = require('./db');

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  try {
    const { fullName, phone, email, password } = req.body || {};

    if (!fullName || !phone || !email || !password) {
      return res.status(400).json({ error: 'Preencha todos os campos obrigatórios.' });
    }

    if (String(password).length < 10) {
      return res.status(400).json({ error: 'A senha deve ter pelo menos 10 caracteres.' });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const pool = getPool();

    const [existing] = await pool.execute(
      'SELECT id FROM users WHERE email = ? LIMIT 1',
      [normalizedEmail]
    );

    if (existing.length > 0) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado.' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await pool.execute(
      'INSERT INTO users (full_name, phone, email, password_hash) VALUES (?, ?, ?, ?)',
      [String(fullName).trim(), String(phone).trim(), normalizedEmail, passwordHash]
    );

    return res.status(201).json({ ok: true, message: 'Conta criada com sucesso!' });
  } catch (err) {
    console.error('Erro no cadastro:', err);
    return res.status(500).json({ error: 'Não foi possível concluir a operação.' });
  }
};