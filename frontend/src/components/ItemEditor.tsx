import React, { useState } from 'react';
import { Item } from '../types';
import { api } from '../api';

interface ItemEditorProps {
  item: Item;
  onSave: (updatedItem: Item) => void;
  onCancel: () => void;
}

export const ItemEditor: React.FC<ItemEditorProps> = ({ item, onSave, onCancel }) => {
  const [value, setValue] = useState<string>(() => {
    if (typeof item.value === 'object') {
      return JSON.stringify(item.value, null, 2);
    }
    return String(item.value);
  });
  const [properties, setProperties] = useState<string>(() => {
    return JSON.stringify(item.properties, null, 2);
  });
  const [error, setError] = useState<string | null>(null);

  const handleSave = async () => {
    try {
      // Try to parse JSON for value, fallback to raw string
      let parsedValue: any;
      let parsedProperties: any = {};

      try {
        parsedValue = JSON.parse(value);
      } catch {
        // If not JSON, keep as raw string
        parsedValue = value;
      }

      try {
        parsedProperties = JSON.parse(properties || '{}');
      } catch {
        setError('Invalid JSON in properties');
        return;
      }

      console.log('Updating item with:', { value: parsedValue, properties: parsedProperties });
      const updatedItem = await api.updateItem(item.id, {
        value: parsedValue,
        properties: parsedProperties
      });
      onSave(updatedItem);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error';
      setError('Failed to save item: ' + errorMessage);
      console.error('Save error:', err);
    }
  };

  return (
    <div className="item-editor">
      <div className="field">
        <label>Value:</label>
        <textarea
          value={value}
          onChange={(e) => setValue(e.target.value)}
          rows={3}
          placeholder="Enter value (text or JSON)"
        />
      </div>
      <div className="field">
        <label>Properties (JSON):</label>
        <textarea
          value={properties}
          onChange={(e) => setProperties(e.target.value)}
          rows={2}
          placeholder='{"key": "value"}'
        />
      </div>
      {error && <div className="error">{error}</div>}
      <div className="actions">
        <button onClick={handleSave}>Save</button>
        <button onClick={onCancel}>Cancel</button>
        <button
          onClick={async () => {
            if (window.confirm('Delete this item?')) {
              try {
                await api.deleteItem(item.id);
                onSave({ ...item, _deleted: true } as any);
              } catch (err) {
                setError('Failed to delete: ' + (err as Error).message);
              }
            }
          }}
          style={{ background: '#dc3545', color: 'white' }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};