import jwt from 'jsonwebtoken';

export default function generateToken(id, role) {
  return jwt.sign({ id, role }, process.env.JWT_SECRET || 'dev_secret_change_me', {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
}
