import { Select, Text, VStack } from "@chakra-ui/react";
import React, { ChangeEvent } from "react";
import { useProductOptions } from "../../../../hooks/product/useProductOptions";

type Props = {
  product: ShopifyBuy.Product;
  onChange: (variantId: string) => void;
};

const ProductOptions = (props: Props) => {
  const { product, onChange } = props;
  const { updateOption } = useProductOptions({ product, onChange });

  const onChangeOptions = (e: ChangeEvent<HTMLSelectElement>) => {
    const name = e.target.dataset.optionName!;
    const value = e.target.value;
    updateOption({ name, value });
  };

  return (
    <VStack w="100%" spacing={4}>
      {product.options.map((option) => (
        <VStack key={option.name} w="100%" spacing={2}>
          <Text textAlign="center" fontWeight="bold">
            {option.name}
          </Text>

          <Select
            onChange={onChangeOptions}
            data-option-name={option.name}
            defaultValue={option.values[0].value}
            variant="filled"
          >
            {option.values.map((value, index) => (
              <option key={index} value={value.value}>
                {value.value}
              </option>
            ))}
          </Select>
        </VStack>
      ))}
    </VStack>
  );
};

export default ProductOptions;
