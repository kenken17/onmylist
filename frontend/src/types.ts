export interface List {
  id: number;
  title: string;
  description: string | null;
  metadata: Record<string, any>;
  templateId: number | null;
  items: Item[];
  createdAt: string;
  updatedAt: string;
}

export interface Item {
  id: number;
  value: any;
  properties: Record<string, any>;
  listId: number;
  createdAt: string;
  updatedAt: string;
}

export interface Template {
  id: number;
  title: string;
  description: string | null;
  schema: Record<string, any>;
  isPublic: boolean;
  creatorId: number | null;
  createdAt: string;
  updatedAt: string;
}