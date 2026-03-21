import React, { useState, useEffect } from 'react';
import { ListViewer } from './components/ListViewer';
import { ListEditor } from './components/ListEditor';
import { List, Item } from './types';
import { api } from './api';
import './App.css';

const App: React.FC = () => {
  const [lists, setLists] = useState<List[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingList, setEditingList] = useState<List | null>(null);
  const [creatingList, setCreatingList] = useState(false);

  // Helper to update a list's items
  const updateListItems = (listId: number, updatedItem: Item) => {
    setLists(prev => prev.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          items: list.items.map(item =>
            item.id === updatedItem.id ? updatedItem : item
          )
        };
      }
      return list;
    }));
  };

  const removeItemFromList = (listId: number, itemId: number) => {
    setLists(prev => prev.map(list => {
      if (list.id === listId) {
        return {
          ...list,
          items: list.items.filter(item => item.id !== itemId)
        };
      }
      return list;
    }));
  };

  useEffect(() => {
    fetchLists();
  }, []);

  const fetchLists = async () => {
    try {
      const data = await api.getLists();
      setLists(data);
    } catch (error) {
      console.error('Failed to fetch lists:', error);
      alert('Failed to load lists');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateList = async (listData: Omit<List, 'id' | 'items' | 'createdAt' | 'updatedAt'>) => {
    try {
      const newList = await api.createList(listData);
      setLists(prev => [...prev, newList]);
      setCreatingList(false);
    } catch (error) {
      console.error('Failed to create list:', error);
      alert('Failed to create list');
    }
  };

  const handleUpdateList = async (updatedList: List) => {
    try {
      const saved = await api.updateList(updatedList.id, updatedList);
      setLists(prev => prev.map(l => l.id === saved.id ? saved : l));
      setEditingList(null);
    } catch (error) {
      console.error('Failed to update list:', error);
      alert('Failed to update list');
    }
  };

  const handleDeleteList = async (id: number) => {
    try {
      await api.deleteList(id);
      setLists(prev => prev.filter(l => l.id !== id));
    } catch (error) {
      console.error('Failed to delete list:', error);
      alert('Failed to delete list');
    }
  };

  const handleAddItem = async (listId: number, value: any) => {
    try {
      const newItem = await api.createItem({
        value,
        properties: {},
        listId
      });
      setLists(prev => prev.map(l => {
        if (l.id === listId) {
          return { ...l, items: [...l.items, newItem] };
        }
        return l;
      }));
    } catch (error) {
      console.error('Failed to add item:', error);
      alert('Failed to add item');
    }
  };

  const handleUpdateItem = (updatedItem: Item) => {
    // Find which list this item belongs to
    const list = lists.find(l => l.items.some(i => i.id === updatedItem.id));
    if (list) {
      updateListItems(list.id, updatedItem);
    }
  };

  const handleDeleteItem = async (itemId: number) => {
    // Find which list this item belongs to
    try {
      await api.deleteItem(itemId);
      const list = lists.find(l => l.items.some(i => i.id === itemId));
      if (list) {
        removeItemFromList(list.id, itemId);
      }
    } catch (error) {
      console.error('Failed to delete item:', error);
      alert('Failed to delete item');
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>On My List</h1>
        <p>Your generic list-based application</p>
      </header>

      {creatingList && (
        <div className="editor-panel">
          <h2>Create New List</h2>
          <ListEditor
            onSubmit={handleCreateList}
            onCancel={() => setCreatingList(false)}
          />
        </div>
      )}

      {editingList && (
        <div className="editor-panel">
          <h2>Edit List: {editingList.title}</h2>
          <ListEditor
            list={editingList}
            onSubmit={handleUpdateList}
            onCancel={() => setEditingList(null)}
          />
        </div>
      )}

      <main className="App-main">
        <div className="lists-container">
          <div className="lists-header">
            <h2>My Lists</h2>
            <button onClick={() => setCreatingList(true)}>New List</button>
          </div>

          {lists.length === 0 ? (
            <p>No lists yet. Create your first list!</p>
          ) : (
            <div className="lists-grid">
              {lists.map(list => (
                <div key={list.id} className="list-card">
                  <ListViewer
                    list={list}
                    onEditList={() => setEditingList(list)}
                    onDeleteList={handleDeleteList}
                    onItemUpdated={handleUpdateItem}
                    onItemDeleted={handleDeleteItem}
                  />
                  <div className="add-item-section">
                    <input
                      type="text"
                      placeholder="Add new item (text or JSON)"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          const input = e.target as HTMLInputElement;
                          let value: any = input.value;
                          try {
                            value = JSON.parse(input.value);
                          } catch {
                            value = input.value;
                          }
                          handleAddItem(list.id, value);
                          input.value = '';
                        }
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default App;