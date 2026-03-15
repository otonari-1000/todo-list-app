import { useState } from "react";
import style from './StateTodo.module.css';
import ShowTodo from "./ShowTodo";

export default function StateTodo() {
    const [maxId, setMaxId] = useState(0);
    const [title, setTitle] = useState('');
    const [todo, setTodo] = useState([]);
    const [desc, setDesc] = useState(true);

    const handleChangeTitle = e => {
        setTitle(e.target.value);
    };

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
        setTitle("");
    };

    

    const handleSort = e => {
        const sorted = [...todo];
        sorted.sort((m, n) => {
            if (desc) {
                return n.created.getTime() - m.created.getTime();
            } else {
                return m.created.getTime() - n.created.getTime();
            }
        });
        setDesc(desc => !desc);
        setTodo(sorted);
    }

    return (
        <div className={style.todolist}>
            <label>
                Todo:
                <input type="text" name="title"
                    value={title} onChange={handleChangeTitle} />
            </label>
            <button type="button" onClick={handleOnclick}>add</button>
            <button type="button" onClick={handleSort}>
                sort({desc ? '↑' : '↓'})
            </button>
            <hr />
            <ShowTodo todo={todo} setTodo={setTodo}/>
        </div>
    );
}