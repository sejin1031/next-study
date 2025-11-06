// 폼 제출을 처리하는 API
// URL: /api/learn/contact

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  // 유효성 검사
  if (!name || !email || !message) {
    return res.status(400).json({
      error: 'All fields are required',
      missing: {
        name: !name,
        email: !email,
        message: !message,
      }
    });
  }

  // 이메일 형식 검사
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'Invalid email format'
    });
  }

  // 실제로는 여기서 데이터베이스에 저장하거나 이메일을 보냄
  // 이 예제에서는 단순히 성공 응답을 반환
  return res.status(200).json({
    success: true,
    message: 'Message sent successfully!',
    data: {
      name,
      email,
      messageLength: message.length,
      timestamp: new Date().toISOString(),
    }
  });
}
