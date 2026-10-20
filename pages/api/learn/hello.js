// API Route 예제
// URL: /api/learn/hello

export default function handler(req, res) {
  // HTTP 메서드에 따라 다른 응답
  if (req.method === 'GET') {
    res.status(200).json({
      message: 'Hello from Next.js API!',
      method: req.method,
      timestamp: new Date().toISOString(),
    });
  } else if (req.method === 'POST') {
    const { name } = req.body;
    res.status(200).json({
      message: `Hello ${name || 'Anonymous'}!`,
      method: req.method,
      receivedData: req.body,
    });
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
