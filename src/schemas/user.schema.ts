import { z } from 'zod';

export const genderSchema = z.enum(['male', 'female']);

export const userDraftSchema = z.object({
  firstName: z.string().trim().min(1, 'Введите имя').max(50, 'Слишком длинное имя'),
  lastName: z.string().trim().min(1, 'Введите фамилию').max(50, 'Слишком длинная фамилия'),
  age: z.coerce
    .number()
    .int('Возраст должен быть целым числом')
    .min(18, 'Пользователь должен быть совершеннолетним (18+)')
    .max(120, 'Возраст не может превышать 120 лет'),
  gender: genderSchema,
  email: z.string().trim().email('Некорректный email'),
  phone: z.string().trim().max(30, 'Слишком длинный телефон').default(''),
  image: z
    .string()
    .trim()
    .url('Ссылка на аватар должна быть корректным URL')
    .or(z.literal(''))
    .default(''),
  role: z.string().trim().min(1, 'Укажите роль').max(30).default('user'),
});

export type UserDraftInput = z.infer<typeof userDraftSchema>;

export const userIdSchema = z.coerce.number().int().positive('Некорректный идентификатор');