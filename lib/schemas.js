import { z } from 'zod';
import { PRODUCT_CATEGORIES, PRODUCT_SORTS } from './constants';

// 쿼리스트링은 항상 문자열이므로 coerce로 숫자 변환 + 범위 제한, 잘못된 값은 기본값으로 대체한다.
export const productQuerySchema = z.object({
  q: z.string().max(50).catch(''),
  category: z.enum(PRODUCT_CATEGORIES.map((c) => c.value)).optional().catch(undefined),
  sort: z.enum(PRODUCT_SORTS.map((s) => s.value)).catch('latest'),
  page: z.coerce.number().int().min(1).catch(1),
  pageSize: z.coerce.number().int().min(1).max(50).catch(12),
});

export const loginSchema = z.object({
  email: z.string().trim().email('이메일 형식이 아닙니다'),
  password: z.string().min(1, '비밀번호를 입력하세요'),
});

export const todoCreateSchema = z.object({
  title: z.string().trim().min(1, '할 일을 입력하세요').max(100, '100자 이하로 입력하세요'),
});

export const todoUpdateSchema = z
  .object({
    title: todoCreateSchema.shape.title.optional(),
    done: z.boolean().optional(),
  })
  .refine((v) => Object.keys(v).length > 0, '변경할 값이 없습니다');
