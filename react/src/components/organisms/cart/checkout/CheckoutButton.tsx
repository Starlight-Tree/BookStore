import React from "react";
import { useCheckoutMutable } from "../../../../hooks/checkout/useCheckoutMutable";
import PrimaryButton from "../../../atoms/button/PrimaryButton";

type Props = {
  checkoutUrl: string;
};

const CheckoutButton = (props: Props) => {
  const { checkoutUrl } = props;
  const mutable = useCheckoutMutable();

  const onClickCheckout = (): void => {
    if (mutable) {
      window.location.href = checkoutUrl;
    }
  };

  return (
    <PrimaryButton isDisabled={!mutable} onClick={onClickCheckout} w="100%">
      購入手続きへ
    </PrimaryButton>
  );
};

export default CheckoutButton;
