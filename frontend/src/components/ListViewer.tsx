import React from 'react';
import { List } from '../types';

interface ListViewerProps {
  list: List;
  onEdit: (list: List) => void;
  onDelete: (id: number) => void;
}

export const ListViewer: React.FC<ListViewerProps> = ({ list, onEdit, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this list?')) {
      onDelete(list.id);
    }
  };

  return (
    <div className="list-viewer">
      <h3>{list.title}</h3>
      <p>{list.description || 'No description'}</p>
      <div className="list-metadata">
        <small>Created: {new Date(list.createdAt).toLocaleDateString()}</small>
      </div>
      <div className="list-actions">
        <button onClick={() => onEdit(list)}>Edit</button>
        <button onClick={handleDelete}>Delete</button>
      </div>
      <div className="list-items">
        {list.items.length === 0 ? (
          <p>No items yet</p>
        ) : (
          <ul>
            {list.items.map((item) => (
              <li key={item.id}>
                {typeof item.value === 'object' ?
                  JSON.stringify(item.value) :
                  item.value
                }
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};