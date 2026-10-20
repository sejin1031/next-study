import { createHandler } from '../../../../lib/server/api';
import { clearSessionCookie } from '../../../../lib/server/session';

export default createHandler({
  POST: (req, res) => {
    clearSessionCookie(res);
    res.status(204).end();
  },
});
