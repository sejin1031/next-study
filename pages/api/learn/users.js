// 사용자 목록을 반환하는 API
// URL: /api/learn/users

// 가상의 사용자 데이터
const users = [
  { id: 1, name: '김철수', email: 'kim@example.com', role: 'developer' },
  { id: 2, name: '이영희', email: 'lee@example.com', role: 'designer' },
  { id: 3, name: '박민수', email: 'park@example.com', role: 'manager' },
];

export default function handler(req, res) {
  const { method, query } = req;

  switch (method) {
    case 'GET':
      // 쿼리 파라미터로 필터링
      const { role } = query;
      if (role) {
        const filtered = users.filter(user => user.role === role);
        return res.status(200).json(filtered);
      }
      return res.status(200).json(users);

    case 'POST':
      // 새 사용자 추가 (실제로는 저장되지 않음)
      const newUser = {
        id: users.length + 1,
        ...req.body,
      };
      return res.status(201).json({
        message: 'User created successfully',
        user: newUser,
      });

    default:
      res.setHeader('Allow', ['GET', 'POST']);
      return res.status(405).end(`Method ${method} Not Allowed`);
  }
}
