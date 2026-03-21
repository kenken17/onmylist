import type { List, Item, Template } from './types';

const API_BASE = '/api';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: response.statusText }));
    throw new Error(error.error || `HTTP ${response.status}: ${response.statusText}`);
  }
  return response.json();
}

export const api = {
  async getLists(): Promise<List[]> {
    const response = await fetch(`${API_BASE}/lists`);
    return handleResponse<List[]>(response);
  },

  async createList(data: Omit<List, 'id' | 'items' | 'createdAt' | 'updatedAt'>): Promise<List> {
    const response = await fetch(`${API_BASE}/lists`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<List>(response);
  },

  async getList(id: number): Promise<List> {
    const response = await fetch(`${API_BASE}/lists/${id}`);
    return handleResponse<List>(response);
  },

  async updateList(id: number, data: Partial<List>): Promise<List> {
    const response = await fetch(`${API_BASE}/lists/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<List>(response);
  },

  async deleteList(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/lists/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(error.error || `Failed to delete list: ${response.status}`);
    }
  },

  async getItems(): Promise<Item[]> {
    const response = await fetch(`${API_BASE}/items`);
    return handleResponse<Item[]>(response);
  },

  async createItem(data: Omit<Item, 'id' | 'createdAt' | 'updatedAt'>): Promise<Item> {
    const response = await fetch(`${API_BASE}/items`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<Item>(response);
  },

  async getItem(id: number): Promise<Item> {
    const response = await fetch(`${API_BASE}/items/${id}`);
    return handleResponse<Item>(response);
  },

  async updateItem(id: number, data: Partial<Item>): Promise<Item> {
    const response = await fetch(`${API_BASE}/items/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<Item>(response);
  },

  async deleteItem(id: number): Promise<void> {
    const response = await fetch(`${API_BASE}/items/${id}`, { method: 'DELETE' });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: response.statusText }));
      throw new Error(error.error || `Failed to delete item: ${response.status}`);
    }
  },

  async getTemplates(): Promise<Template[]> {
    const response = await fetch(`${API_BASE}/templates`);
    return handleResponse<Template[]>(response);
  },

  async createTemplate(data: Omit<Template, 'id' | 'createdAt' | 'updatedAt'>): Promise<Template> {
    const response = await fetch(`${API_BASE}/templates`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    return handleResponse<Template>(response);
  }
};