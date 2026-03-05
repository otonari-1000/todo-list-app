import { useState } from "react";

export default function StateTodo() {
    const [maxId, setMaxId] = useState(0);
    const [title, setTitle] = useState('');
    const [todo, setTodo] = useState([]);

    const handleChangeTitle = e => {
        setTitle(e.target.value);
    }

    const handleOnclick = () => {
        setTodo([
            ...todo, 
            {
                id: maxId,
                title: title,
                created: new Date(),
                isDone: false
            }
        ]);
        setMaxId(id => id + 1);
    }

    return (
        <div>
            <label>
                Todo:
                <input type="text" name="title"
                    value={title} onChange={handleChangeTitle} />
            </label>
            <button type="button" onClick={handleOnclick}>add</button>
            <hr />
            <ul>
                {todo.map(item => (
                    <li key={item.id}>{item.title}</li>
                ))}
            </ul>
        </div>
    );
}