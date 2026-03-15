import style from "./ShowTodo.module.css"

export default function ShowTodo({todo, setTodo}) {
    const handleDone = e => {
        setTodo(todo.map(item => {
            if (item.id === Number(e.target.dataset.id)) {
                return ({
                    ...item,
                    isDone: true
                })
            } else {
                return item
            }
        }));
    };

    const handleRemove = e => {
        setTodo(todo.filter(item =>
            item.id !== Number(e.target.dataset.id)
        ));
    };

    
    return (
        <ul>
                {todo.length === 0 && '未完了のタスクはありません'}
                {todo.length > 0 &&
                    todo.map(item => (
                        <li key={item.id} className={item.isDone ? style.done : ''}>
                            {item.title}
                            <button type="button" onClick={handleDone} data-id={item.id}>
                                Done
                            </button>
                            <button type="button" onClick={handleRemove} data-id={item.id}>
                                Remove
                            </button>
                        </li>
                    ))}
            </ul>
    );
}