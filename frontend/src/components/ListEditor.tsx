import React, { useState } from 'react';
import { List } from '../types';

interface ListEditorProps {
  list?: List;
  onSubmit: (list: List) => void;
  onCancel: () => void;
}

interface FormData {
  id: number;
  title: string;
  description: string;
  metadata: Record<string, any>;
  templateId: number | null;
  items: any[];
  createdAt: string;
  updatedAt: string;
}

export const ListEditor: React.FC<ListEditorProps> = ({ list, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState<FormData>({
    id: list?.id || 0,
    title: list?.title || '',
    description: list?.description || '',
    metadata: list?.metadata || {},
    templateId: list?.templateId || null,
    items: list?.items || [],
    createdAt: list?.createdAt || new Date().toISOString(),
    updatedAt: list?.updatedAt || new Date().toISOString()
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleMetadataChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      metadata: {
        ...prev.metadata,
        [name]: value
      }
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="list-editor">
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title:</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        <div>
          <label>Description:</label>
          <textarea
            name="description"
            value={formData.description ?? ''}
            onChange={handleChange}
            rows={3}
          />
        </div>
        <div>
          <label>Metadata:</label>
          <input
            type="text"
            name="color"
            placeholder="color"
            value={formData.metadata.color || ''}
            onChange={handleMetadataChange}
          />
        </div>
        <div className="form-actions">
          <button type="submit">{list ? 'Update' : 'Create'} List</button>
          <button type="button" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};