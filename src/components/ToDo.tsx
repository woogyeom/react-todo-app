import { categoriesState, IToDo, toDoState } from "../atoms";
import { useAtomValue, useSetAtom } from "jotai";

function ToDo({ text, category, id }: IToDo) {
	const setToDos = useSetAtom(toDoState);
	const categories = useAtomValue(categoriesState);
	const onClick = (newCategory: IToDo["category"]) => {
		setToDos((prev) =>
			prev.map((toDo) => {
				if (toDo.id === id) {
					return { ...toDo, category: newCategory };
				}
				return toDo;
			})
		);
	};
	const onDelete = () => {
		setToDos((prev) => prev.filter((toDo) => toDo.id !== id));
	};

	return (
		<li>
			<span>{text}</span>
			{categories.map(
				(mapped_category) =>
					category !== mapped_category && (
						<button onClick={() => onClick(mapped_category)}>
							{mapped_category}
						</button>
					)
			)}
			<button onClick={() => onDelete()}>Delete</button>
		</li>
	);
}

export default ToDo;
