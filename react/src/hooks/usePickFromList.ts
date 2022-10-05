import { Reducer, useReducer } from "react";

type ReducerType = Reducer<number, "PREV" | "NEXT" | number>;

export const usePickFromList = <T>(list: Array<T>) => {
  const [index, dispatch] = useReducer<ReducerType>((index, action): number => {
    switch (action) {
      case "PREV":
        return index === 0 ? list.length - 1 : index - 1;
      case "NEXT":
        return index === list.length - 1 ? 0 : index + 1;
      default:
        return action;
    }
  }, 0);

  return { picked: list[index], pick: dispatch };
};
