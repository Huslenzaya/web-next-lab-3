import { z } from 'zod'

export const yellowBookSchema = z.object({
  id: z.string().uuid(),
  title: z.string().min(3, "Title should be at least 3 characters long"),
  author: z.string().min(3, "Author should be at least 3 characters long"),
  year: z.number().int().min(1900, "Year must be greater than or equal to 1900"),
  category: z.string(),
  price: z.number().positive("Price must be a positive number"),
  imageUrl: z.string().url().optional(),
  description: z.string().min(10, "Description should be at least 10 characters long"),
  lat: z.number().min(-90).max(90, "Latitude must be between -90 and 90"),
  lng: z.number().min(-180).max(180, "Longitude must be between -180 and 180"),
  createdAt: z.date(),
  updatedAt: z.date(),
})

export type YellowBookInput = z.infer<typeof yellowBookSchema>