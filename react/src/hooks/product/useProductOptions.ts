import { useEffect, useState } from "react";
import client from "../../config/clients/shopify-buy";

type SelectedOption = Record<string, string>;

type Props = {
  product: ShopifyBuy.Product;
  onChange: (variantId: string) => void;
};

export const useProductOptions = ({ product, onChange }: Props) => {
  const [options, setOptions] = useState<SelectedOption>({});

  useEffect(() => {
    const firstOption = product.options.reduce(
      (prevOptions: SelectedOption, option) => {
        return { ...prevOptions, ...{ [option.name]: option.values[0].value } };
      },
      {}
    );
    setOptions(firstOption);
    onChange(getVariantId(product, firstOption));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateOption = (newOption: SelectedOption): void => {
    const { name, value } = newOption;
    const newOptions = { ...options, ...{ [name]: value } };

    setOptions(newOptions);
    onChange(getVariantId(product, newOptions));
  };

  return { options, updateOption };
};

const getVariantId = (product: ShopifyBuy.Product, options: SelectedOption) =>
  String(client.product.helpers.variantForOptions(product, options).id);
