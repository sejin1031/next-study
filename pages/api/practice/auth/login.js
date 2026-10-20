import { ApiError, createHandler } from '../../../../lib/server/api';
import { setSessionCookie } from '../../../../lib/server/session';
import { verifyCredentials } from '../../../../lib/server/users';
import { loginSchema } from '../../../../lib/schemas';

export default createHandler({
  POST: (req, res) => {
    const { email, password } = loginSchema.parse(req.body);
    const user = verifyCredentials(email, password);
    // 이메일/비밀번호 중 무엇이 틀렸는지 구분하지 않아야 계정 존재 여부가 노출되지 않는다.
    if (!user) throw new ApiError(401, '이메일 또는 비밀번호가 올바르지 않습니다');

    setSessionCookie(res, user);
    res.status(200).json({ user });
  },
});
