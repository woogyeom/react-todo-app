import { useAtom } from "jotai";
import { categoriesState, categoryState, toDoState } from "../atoms";

function SelectCategory() {
	const [toDos, setToDos] = useAtom(toDoState);
	const [category, setCategory] = useAtom(categoryState);
	const [categories, setCategories] = useAtom(categoriesState);
	const onInput = (event: React.FormEvent<HTMLSelectElement>) => {
		setCategory(event.currentTarget.value);
	};
	const onDelete = () => {
		// 카테고리 내에 투두 먼저 정리
		const newToDos = toDos.filter((toDo) => toDo.category !== category);
		setToDos(newToDos);

		const id = categories.indexOf(category);
		const newCategories = categories.filter(
			(mapped_category) => mapped_category !== category
		);
		setCategories(newCategories);
		setCategory(newCategories[id === 0 ? 0 : id - 1]); // set 함수가 비동기 함수기 때문에 위 set과 충돌 위험 존재
	};

	return (
		<div>
			<select value={category} onInput={onInput}>
				{categories.map((category) => (
					<option key={category} value={category}>
						{category}
					</option>
				))}
			</select>
			<button onClick={onDelete}>Delete</button>
		</div>
	);
}

export default SelectCategory;
