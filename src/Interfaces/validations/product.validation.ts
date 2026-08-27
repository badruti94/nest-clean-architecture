import z from 'zod/v3';

export const createProductSchema = z.object({
  name: z.string().min(3),
  description: z.string().optional(),
  price: z.number().positive(),
  stock: z.number().int().nonnegative().default(10),
});

export const updateProductSchema = createProductSchema.partial();
