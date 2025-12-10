import { useAtom, useSetAtom } from "jotai";
import { categoriesState, categoryState } from "../atoms";
import { useForm } from "react-hook-form";

interface IForm {
	Category: string;
}

function CreateCategory() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		setValue,
		setError,
	} = useForm<IForm>();
	const setCategory = useSetAtom(categoryState);
	const [categories, setCategories] = useAtom(categoriesState);
	const handleValid = ({ Category }: IForm) => {
		if (
			categories
				.map((category) => {
					return category === Category;
				})
				.includes(true)
		) {
			setError("Category", { message: "This category already exists" });
			return;
		}
		setCategories((prev) => [...prev, Category]);
		setCategory(Category);
		setValue("Category", "");
	};

	return (
		<form onSubmit={handleSubmit(handleValid)}>
			<input
				{...register("Category", {
					required: { value: true, message: "This is required" },
				})}
				placeholder="Write a category"
			/>
			<span>{errors?.Category?.message}</span>
			<button>Add</button>
		</form>
	);
}

export default CreateCategory;
