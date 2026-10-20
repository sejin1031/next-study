import { ZodError } from 'zod';
import { getSession } from './session';

export class ApiError extends Error {
  constructor(status, message, details) {
    super(message);
    this.status = status;
    this.details = details;
  }
}

// 메서드별 핸들러 맵을 받아 405 처리와 에러 응답 형식을 한 곳에서 통일한다.
export function createHandler(handlers) {
  return async function handler(req, res) {
    const fn = handlers[req.method];
    if (!fn) {
      res.setHeader('Allow', Object.keys(handlers));
      return res.status(405).json({ error: { message: `Method ${req.method} Not Allowed` } });
    }

    try {
      await fn(req, res);
    } catch (err) {
      if (err instanceof ApiError) {
        return res.status(err.status).json({ error: { message: err.message, details: err.details } });
      }
      if (err instanceof ZodError) {
        const { formErrors, fieldErrors } = err.flatten();
        return res.status(400).json({
          error: { message: formErrors[0] ?? '요청 값이 올바르지 않습니다', details: fieldErrors },
        });
      }
      console.error(`[api] ${req.method} ${req.url}`, err);
      return res.status(500).json({ error: { message: '서버 오류가 발생했습니다' } });
    }
  };
}

export function withAuth(fn) {
  return async (req, res) => {
    const session = getSession(req);
    if (!session) throw new ApiError(401, '로그인이 필요합니다');
    req.session = session;
    return fn(req, res);
  };
}
