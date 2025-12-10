import { useAtomValue, useSetAtom } from "jotai";
import { useForm } from "react-hook-form";
import { categoryState, toDoState } from "../atoms";

interface IForm {
	ToDo: string;
}

function CreateToDo() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		setError,
	} = useForm<IForm>();
	const setToDos = useSetAtom(toDoState);
	const category = useAtomValue(categoryState);
	const handleValid = ({ ToDo }: IForm) => {
		if (category === undefined) {
			setError("ToDo", { message: "Category is required" });
			return;
		}
		setToDos((prev) => [...prev, { text: ToDo, id: Date.now(), category }]);
		setValue("ToDo", "");
	};

	return (
		<form onSubmit={handleSubmit(handleValid)}>
			<input
				{...register("ToDo", {
					required: { value: true, message: "This is required" },
					// minLength: { value: 5, message: "Too short" },
					validate: {
						noSleep: (value) =>
							value.includes("sleep") ? "No sleep please" : true,
					},
				})}
				placeholder="Write a todo"
			/>
			<span>{errors?.ToDo?.message}</span>
			<button>Add</button>
		</form>
	);
}

export default CreateToDo;
