import crypto from 'crypto';

// 데모 계정. 실제 서비스에서는 DB에 bcrypt/argon2 해시로 저장한다.
const USERS = [
  { id: 'u1', email: 'admin@example.com', password: 'admin1234', name: '관리자', role: 'admin' },
  { id: 'u2', email: 'user@example.com', password: 'user1234', name: '일반 사용자', role: 'user' },
];

function safeEqual(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
}

export function verifyCredentials(email, password) {
  const user = USERS.find((u) => u.email === email.toLowerCase());
  if (!user || !safeEqual(user.password, password)) return null;
  const { password: _, ...publicUser } = user;
  return publicUser;
}
