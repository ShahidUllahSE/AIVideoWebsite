export interface Video {
  id: string
  title: string
  description: string
  thumbnailUrl: string
  duration: number
  createdAt: string
}

export type Nullable<T> = T | null
export type Optional<T> = T | undefined
