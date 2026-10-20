import { createHandler } from '../../../lib/server/api';
import { queryProducts } from '../../../lib/server/products';
import { productQuerySchema } from '../../../lib/schemas';

export default createHandler({
  GET: (req, res) => {
    const query = productQuerySchema.parse(req.query);
    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    res.status(200).json(queryProducts(query));
  },
});
