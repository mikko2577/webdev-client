import {createContext, useContext, useState, type ReactNode} from "react";

export type Todo = {
	id: number;
	title: string;
}

type TodosContextType = {
	todos: Todo[];
	addTodo?:(title: string) => void;
	editTodo?:(id: number, title: string) => void;
	deleteTodo?:(id: number) => void;
}

const TodosContext = createContext<TodosContextType | null>(null);

export function TodosProvider({children}: {children: ReactNode}){
	const [todos, setTodos] = useState<Todo[]>([])
	const addTodo = (title: string) => {
		setTodos([...todos, {id: Date.now(), title}])
	}

	const editTodo = (id: number, title: string) => {
		setTodos(
			todos.map(todo => todo.id === id? {...todo, title}: todo)
		)
	}

	const deleteTodo = (id: number) => {
		setTodos(todos.filter(todo => todo.id !== id))
	}

	return(
		<TodosContext.Provider value={{todos, addTodo, editTodo, deleteTodo}}
		>
		{children}
		</TodosContext.Provider>  
	)
}

export function useTodosContext() {
  const value = useContext(TodosContext);
  if (!value) {
    throw new Error("useCounterContext must be used inside CounterProvider");
  }
  return value;
}
