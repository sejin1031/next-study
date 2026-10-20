import { ApiError, createHandler, withAuth } from '../../../../lib/server/api';
import { deleteTodo, updateTodo } from '../../../../lib/server/todos';
import { todoUpdateSchema } from '../../../../lib/schemas';

export default createHandler({
  PATCH: withAuth((req, res) => {
    const patch = todoUpdateSchema.parse(req.body);
    const todo = updateTodo(req.session.sub, req.query.id, patch);
    if (!todo) throw new ApiError(404, '할 일을 찾을 수 없습니다');
    res.status(200).json(todo);
  }),
  DELETE: withAuth((req, res) => {
    if (!deleteTodo(req.session.sub, req.query.id)) throw new ApiError(404, '할 일을 찾을 수 없습니다');
    res.status(204).end();
  }),
});
