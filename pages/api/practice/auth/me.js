import { createHandler, withAuth } from '../../../../lib/server/api';

export default createHandler({
  GET: withAuth((req, res) => {
    res.setHeader('Cache-Control', 'private, no-store');
    res.status(200).json({ user: req.session });
  }),
});
