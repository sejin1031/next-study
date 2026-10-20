import crypto from 'crypto';

// 개발 서버의 HMR로 모듈이 다시 로드돼도 데이터가 유지되도록 globalThis에 둔다.
// (Prisma client 싱글톤과 같은 패턴. 서버리스 배포에서는 인스턴스마다 초기화되므로 실제로는 DB를 사용한다.)
const store = (globalThis.__todoStore ??= new Map());

function listFor(userId) {
  if (!store.has(userId)) store.set(userId, []);
  return store.get(userId);
}

export function getTodos(userId) {
  return listFor(userId);
}

export function createTodo(userId, title) {
  const todo = { id: crypto.randomUUID(), title, done: false, createdAt: new Date().toISOString() };
  listFor(userId).unshift(todo);
  return todo;
}

export function updateTodo(userId, id, patch) {
  const todo = listFor(userId).find((t) => t.id === id);
  if (!todo) return null;
  Object.assign(todo, patch);
  return todo;
}

export function deleteTodo(userId, id) {
  const list = listFor(userId);
  const index = list.findIndex((t) => t.id === id);
  if (index === -1) return false;
  list.splice(index, 1);
  return true;
}
