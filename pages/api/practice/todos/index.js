import { createHandler, withAuth } from '../../../../lib/server/api';
import { createTodo, getTodos } from '../../../../lib/server/todos';
import { todoCreateSchema } from '../../../../lib/schemas';

export default createHandler({
  GET: withAuth((req, res) => {
    res.status(200).json(getTodos(req.session.sub));
  }),
  POST: withAuth((req, res) => {
    const { title } = todoCreateSchema.parse(req.body);
    res.status(201).json(createTodo(req.session.sub, title));
  }),
});
