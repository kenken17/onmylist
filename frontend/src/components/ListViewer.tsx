import React, { useState } from 'react';
import { List, Item } from '../types';
import { ItemEditor } from './ItemEditor';

interface ListViewerProps {
  list: List;
  onEditList: (list: List) => void;
  onDeleteList: (id: number) => void;
  onItemUpdated: (updatedItem: Item) => void;
  onItemDeleted: (itemId: number) => void;
}

export const ListViewer: React.FC<ListViewerProps> = ({
  list,
  onEditList,
  onDeleteList,
  onItemUpdated,
  onItemDeleted
}) => {
  const [editingItemId, setEditingItemId] = useState<number | null>(null);

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this list?')) {
      onDeleteList(list.id);
    }
  };

  const handleEditItem = (item: Item) => {
    onItemUpdated(item);
    setEditingItemId(null);
  };

  const handleDeleteItem = async (itemId: number) => {
    onItemDeleted(itemId);
  };

  return (
    <div className="list-viewer">
      <h3>{list.title}</h3>
      <p>{list.description || 'No description'}</p>
      <div className="list-metadata">
        <small>Created: {new Date(list.createdAt).toLocaleDateString()}</small>
      </div>
      <div className="list-actions">
        <button onClick={() => onEditList(list)}>Edit List</button>
        <button onClick={handleDelete}>Delete List</button>
      </div>
      <div className="list-items">
        {list.items.length === 0 ? (
          <p>No items yet</p>
        ) : (
          <ul>
            {list.items.map((item) => (
              <li key={item.id} className="list-item">
                {editingItemId === item.id ? (
                  <ItemEditor
                    item={item}
                    onSave={handleEditItem}
                    onCancel={() => setEditingItemId(null)}
                  />
                ) : (
                  <>
                    <div className="item-content">
                      <strong>{item.id}:</strong>{' '}
                      {typeof item.value === 'object'
                        ? JSON.stringify(item.value)
                        : item.value}
                      {Object.keys(item.properties).length > 0 && (
                        <small className="item-properties">
                          {' '}{' '}
                          {JSON.stringify(item.properties)}
                        </small>
                      )}
                    </div>
                    <div className="item-actions">
                      <button
                        className="small-button"
                        onClick={() => setEditingItemId(item.id)}
                      >
                        Edit
                      </button>
                      <button
                        className="small-button"
                        onClick={() => handleDeleteItem(item.id)}
                        style={{ background: '#dc3545', color: 'white' }}
                      >
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};