import { atom } from "jotai";
import { atomWithStorage } from "jotai/utils";

export interface IToDo {
	text: string;
	id: number;
	category: string;
}

export const categoryState = atomWithStorage("categoryState", "TO_DO");

export const categoriesState = atomWithStorage("categoriesState", [
	"TO_DO",
	"DOING",
	"DONE",
]);

export const toDoState = atomWithStorage<IToDo[]>("toDoState", []);

export const toDoSelector = atom((get) => {
	const toDos = get(toDoState);
	const category = get(categoryState);
	return toDos.filter((toDo) => toDo.category === category);
});
