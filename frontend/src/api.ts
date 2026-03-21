import type { List, Item, Template } from './types';

const API_BASE = '/api';

export const api = {
  async getLists(): Promise<List[]> {
    const response = await fetch(`${API_BASE}/lists`);
    return response.json();
  },

  async createList(data: Omit<List, 'id' | 'items' | 'createdAt' | 'updatedAt'>): Promise<List> {
    const response = await fetch(`${API_BASE}/lists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async getList(id: number): Promise<List> {
    const response = await fetch(`${API_BASE}/lists/${id}`);
    return response.json();
  },

  async updateList(id: number, data: Partial<List>): Promise<List> {
    const response = await fetch(`${API_BASE}/lists/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async deleteList(id: number): Promise<void> {
    await fetch(`${API_BASE}/lists/${id}`, { method: 'DELETE' });
  },

  async getItems(): Promise<Item[]> {
    const response = await fetch(`${API_BASE}/items`);
    return response.json();
  },

  async createItem(data: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>): Promise<Item> {
    const response = await fetch(`${API_BASE}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async updateItem(id: number, data: Partial<Item>): Promise<Item> {
    const response = await fetch(`${API_BASE}/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  },

  async deleteItem(id: number): Promise<void> {
    await fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' });
  },

  async getTemplates(): Promise<Template[]> {
    const response = await fetch(`${API_BASE}/templates`);
    return response.json();
  },

  async createTemplate(data: Omit<Template, 'id' | 'createdAt' | 'updatedAt'>): Promise<Template> {
    const response = await fetch(`${API_BASE}/templates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return response.json();
  }
};