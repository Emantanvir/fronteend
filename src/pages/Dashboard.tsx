import { useEffect, useState } from "react";
import {
  getItems,
  createItem,
  updateItem,
  deleteItem,
} from "../services/api";
import "./Dashboard.css";

interface Item {
  id: string;
  title: string;
  description: string | null;
  status: "pending" | "in_progress" | "completed";
  priority: number;
  user_id: string;
  created_at: string;
  updated_at: string;
}

function Dashboard() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState(1);

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getItems();

      setItems(data);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to load items"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    try {
      setError("");

      const newItem = await createItem({
        title,
        description,
        status: "pending",
        priority,
      });

      setItems((currentItems) => [
        newItem,
        ...currentItems,
      ]);

      setTitle("");
      setDescription("");
      setPriority(1);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to create item"
      );
    }
  };

  const handleStatusChange = async (
    itemId: string,
    newStatus: Item["status"]
  ) => {
    try {
      setError("");

      const updatedItem = await updateItem(itemId, {
        status: newStatus,
      });

      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === itemId ? updatedItem : item
        )
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to update item"
      );
    }
  };

  const handleDelete = async (itemId: string) => {
    try {
      setError("");

      await deleteItem(itemId);

      setItems((currentItems) =>
        currentItems.filter(
          (item) => item.id !== itemId
        )
      );
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Failed to delete item"
      );
    }
  };

  return (
    <div className="dashboard-page">

      {/* Header */}
      <div className="dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome to your dashboard.</p>
      </div>

      {/* Error */}
      {error && (
        <p className="dashboard-error">
          {error}
        </p>
      )}

      {/* Add Item */}
      <div className="add-item-card">
        <h2>Add Item</h2>

        <form
          onSubmit={handleAddItem}
          className="item-form"
        >

          {/* Title */}
          <div className="item-form-group">
            <label htmlFor="title">
              Title
            </label>

            <input
              id="title"
              type="text"
              value={title}
              onChange={(event) =>
                setTitle(event.target.value)
              }
              placeholder="Enter item title"
            />
          </div>

          {/* Description */}
          <div className="item-form-group">
            <label htmlFor="description">
              Description
            </label>

            <textarea
              id="description"
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Enter description"
            />
          </div>

          {/* Priority */}
          <div className="item-form-group">
            <label htmlFor="priority">
              Priority
            </label>

            <input
              id="priority"
              type="number"
              min="1"
              value={priority}
              onChange={(event) =>
                setPriority(
                  Number(event.target.value)
                )
              }
            />
          </div>

          {/* Add Button */}
          <button
            type="submit"
            className="add-item-button"
          >
            Add Item
          </button>

        </form>
      </div>

      {/* Items */}
      <div className="items-section">
        <h2>Your Items</h2>

        {loading ? (
          <div className="dashboard-message">
            Loading items...
          </div>
        ) : items.length === 0 ? (
          <div className="dashboard-message">
            No items found.
          </div>
        ) : (
          <div className="items-grid">

            {items.map((item) => (
              <div
                key={item.id}
                className="item-card"
              >

                <h3>{item.title}</h3>

                <p className="item-description">
                  {item.description ||
                    "No description"}
                </p>

                <p className="item-priority">
                  Priority: {item.priority}
                </p>

                <div className="item-actions">

                  <label className="item-status-label">
                    Status:
                  </label>

                  <select
                    className="item-status-select"
                    value={item.status}
                    onChange={(event) =>
                      handleStatusChange(
                        item.id,
                        event.target
                          .value as Item["status"]
                      )
                    }
                  >
                    <option value="pending">
                      Pending
                    </option>

                    <option value="in_progress">
                      In Progress
                    </option>

                    <option value="completed">
                      Completed
                    </option>
                  </select>

                  <button
                    className="delete-button"
                    onClick={() =>
                      handleDelete(item.id)
                    }
                  >
                    Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}
      </div>

    </div>
  );
}

export default Dashboard;