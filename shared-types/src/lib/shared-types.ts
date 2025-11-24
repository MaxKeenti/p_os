export function sharedTypes(): string {
  return 'shared-types';
}

export interface Message {
  id: number;
  content: string;
  createdAt: Date;
}