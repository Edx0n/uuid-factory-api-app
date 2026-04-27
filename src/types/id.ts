export type IDType = 'v4' | 'v7' | 'ulid' | 'nanoid' | 'cuid2';
export interface GeneratedID {
  id: string;
  type: IDType;
  createdAt: string;
}