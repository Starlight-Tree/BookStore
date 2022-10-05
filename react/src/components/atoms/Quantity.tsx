import { Select, SelectProps } from "@chakra-ui/react";
import React from "react";
import { StoreConfig } from "../../config/const";

const Quantity = (props: SelectProps) => {
  return (
    <Select {...props}>
      {[...Array(StoreConfig.MAX_LINE_ITEM_QUANTITY)].map((_, i) => (
        <option key={i} value={i + 1}>
          {i + 1}
        </option>
      ))}
    </Select>
  );
};

export default Quantity;
