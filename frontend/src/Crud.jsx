import { useState, useEffect } from "react";
import axios from 'axios';


function Crud() {

    const [todos, setTodos] = useState([]); // Store Todo
    const [newTodo, setNewTodo] = useState(""); // Add New Todo
    const [editId, setEditId] = useState(null); // Update / Delete


    // Read, Create, Update, Delete
    const API_URL = "http://localhost:4000/api/text";


    // Get All Data To Backend
    const fetchTodos = async () => {
        try {
            const res = await axios.get(API_URL);
            setTodos(res.data);

        } catch (error) {
            console.error("Data Not Fetching!", error);
        }
    }

    // POST Data
    const handleAddTodo = async () => {

        if (editId) {
            await axios.put(`${API_URL}/${editId}`, { text: newTodo });
            fetchTodos();
            setNewTodo("");
        }
        else {
            await axios.post(API_URL, { text: newTodo }); // Send New Todo to Old Store
            fetchTodos();
            setNewTodo("");
        }
    }

    // Edit Function
    const handleEdit = (id, text) => {
        setNewTodo(text);
        setEditId(id);
    }

    // Delete Function
    const handleDelete = async (id) => {
        await axios.delete(`${API_URL}/${id}`);
        fetchTodos();
    }


    // Reload Page One Time 
    useEffect(() => {
        fetchTodos()
    }, [])

    return (

        <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">

            <h1 className='text-2xl font-bold text-blue-700 mb-6'>CRUD Application</h1>

            <div className="flex gap-2 mb-6">
                <input type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    className="border border-gray-300 rounded-lg px-3 py-4 w-64"
                />

                <button
                    onClick={handleAddTodo}
                    className="border bg-blue-600 hover:bg-blue-400 text-white px-4 py-2 rounded-lg"
                >
                    {editId ? "Update" : "Add"}
                </button>
            </div>
            <table className="w-full max-w-2xl bg-white border border-gray-200 rounded-lg shadow">
                <thead className="bg-gray-200 text-gray-700">
                    <tr>
                        <th className="p-2 border">ID</th>
                        <th className="p-2 border">Text</th>
                        <th className="p-2 border">Action</th> {/* Edit , Delete */}
                    </tr>
                </thead>

                <tbody>
                    {
                        todos.map((todo, index) => (

                            <tr
                                key={todo._id || index}
                                className="text-center border-t  hover:bg-gray-50">

                                <td className="p-2 border">{index + 1}</td>

                                <td className="p-2 border">{todo.text}</td>

                                <td className="p-2 border">

                                    <button
                                        onClick={() => handleEdit(todo._id, todo.text)}
                                        className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-500">
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(todo._id)}
                                        className="bg-red-600 px-4 py-2 rounded-lg hover:bg-red-500">
                                        Delete
                                    </button>

                                </td>
                            </tr>
                        ))

                    }


                </tbody>
            </table>


        </div>
    )
}


export default Crud;