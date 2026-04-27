import { v4, v7 } from 'uuid';
import { ulid } from 'ulid';
import { nanoid } from 'nanoid';
import { createId } from '@paralleldrive/cuid2';
import { IDType } from '../types/id';
export const generateId = (type: IDType): string => {
  switch (type) {
    case 'v4': return v4();
    case 'v7': return v7();
    case 'ulid': return ulid();
    case 'nanoid': return nanoid();
    case 'cuid2': return createId();
  }
};