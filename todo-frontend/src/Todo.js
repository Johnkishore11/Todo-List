import { useEffect, useState } from "react";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Todo() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [todos, setTodos] = useState([]);
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");
    const [editId, setEditId] = useState(-1);
    const [editTitle, setEditTitle] = useState("");
    const [editDescription, setEditDescription] = useState("");

    const apiUrl = "http://localhost:8000";

    useEffect(() => {
        getItems();
    }, []);

    const getItems = () => {
        fetch(apiUrl + "/todos")
            .then((res) => res.json())
            .then((res) => setTodos(res))
            .catch(() => setError("Failed to fetch todos"));
    };

    const handleSubmit = () => {
        if (title.trim() !== "" && description.trim() !== "") {
            fetch(apiUrl + "/todos", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, description }),
            })
                .then((res) => res.json())
                .then((newTodo) => {
                    setTodos([...todos, newTodo]);
                    setTitle("");
                    setDescription("");
                    setMessage("Item added successfully");
                    setTimeout(() => setMessage(""), 3000);
                })
                .catch(() => setError("Unable to create Todo item"));
        }
    };

    const handleEdit = (item) => {
        setEditId(item._id);
        setEditTitle(item.title);
        setEditDescription(item.description);
    };

    const handleUpdate = () => {
        if (editTitle.trim() !== "" && editDescription.trim() !== "") {
            fetch(`${apiUrl}/todos/${editId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title: editTitle, description: editDescription }),
            })
                .then((res) => {
                    if (res.ok) {
                        setTodos(todos.map((item) => (item._id === editId ? { ...item, title: editTitle, description: editDescription } : item)));
                        setEditId(-1);
                        setEditTitle("");
                        setEditDescription("");
                        setMessage("Item updated successfully");
                        setTimeout(() => setMessage(""), 3000);
                    }
                })
                .catch(() => setError("Unable to update Todo item"));
        }
    };

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete?")) {
            fetch(`${apiUrl}/todos/${id}`, { method: "DELETE" })
                .then(() => {
                    setTodos(todos.filter((item) => item._id !== id));
                })
                .catch(() => setError("Unable to delete Todo item"));
        }
    };

    return (
        <div className="container mt-5">
            <div className="card shadow p-3 mb-4 bg-primary text-white">
                <h1 className="text-center">To-Do List</h1>
            </div>

            <div className="card shadow p-4">
                <h3>Add Task</h3>
                {message && <p className="text-success">{message}</p>}
                <div className="input-group">
                    <input placeholder="Title" onChange={(e) => setTitle(e.target.value)} value={title} className="form-control" type="text" />
                    <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} value={description} className="form-control" type="text" />
                    <button className="btn btn-dark" onClick={handleSubmit}><FaPlus /></button>
                </div>
                {error && <p className="text-danger mt-2">{error}</p>}
            </div>

            <div className="mt-4">
                <h3>Tasks</h3>
                {todos.length === 0 ? <p>No tasks available</p> : (
                    <div className="row">
                        {todos.map((item) => (
                            <div key={item._id} className="col-md-4 mb-3">
                                <div className="card shadow p-3 bg-light">
                                    {editId === item._id ? (
                                        <>
                                            <input placeholder="Title" className="form-control mb-2" onChange={(e) => setEditTitle(e.target.value)} value={editTitle} type="text" />
                                            <input placeholder="Description" className="form-control mb-2" onChange={(e) => setEditDescription(e.target.value)} value={editDescription} type="text" />
                                            <button className="btn btn-warning mb-2" onClick={handleUpdate}>Update</button>
                                            <button className="btn btn-secondary" onClick={() => setEditId(-1)}>Cancel</button>
                                        </>
                                    ) : (
                                        <>
                                            <h5 className="fw-bold">{item.title}</h5>
                                            <p>{item.description}</p>
                                            <div className="d-flex justify-content-end gap-2">
                                                <button className="btn btn-outline-primary" onClick={() => handleEdit(item)}><FaEdit /></button>
                                                <button className="btn btn-outline-danger" onClick={() => handleDelete(item._id)}><FaTrash /></button>
                                            </div>
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

