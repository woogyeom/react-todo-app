import { useAtomValue } from "jotai";
import CreateToDo from "./CreateToDo";
import { toDoSelector } from "../atoms";
import ToDo from "./ToDo";
import SelectCategory from "./SelectCategory";
import CreateCategory from "./CreateCategory";

function ToDoList() {
	const toDos = useAtomValue(toDoSelector);
	return (
		<div>
			<h1>ToDo List</h1>
			<hr />
			<CreateCategory />
			<SelectCategory />
			<CreateToDo />
			{toDos.map((toDo) => (
				<ToDo key={toDo.id} {...toDo} />
			))}
		</div>
	);
}

export default ToDoList;
