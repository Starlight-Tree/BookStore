import { useToast, UseToastOptions } from "@chakra-ui/react";
import { useContext } from "react";
import { useMutation } from "react-query";
import { default as queryClient } from "../../config/clients/react-query";
import { CheckoutContext } from "../../providers/CheckoutContextProvider";
import { CheckoutMutableFlagContext } from "../../providers/CheckoutMutableFlagProvider";

type useCreateCheckoutMutationArgs<T, V> = {
  checkoutMutationFn: (checkoutId: string | number, variables: V) => Promise<T>;
  onSuccess?: (mutatedCheckout?: T) => void;
  onError?: (error?: Error) => void;
  onSuccessToast?: UseToastOptions;
  onErrorToast?: UseToastOptions;
};

export const useCreateCheckoutMutation = <T, V>(
  args: useCreateCheckoutMutationArgs<T, V>
) => {
  const {
    checkoutMutationFn,
    onSuccess,
    onError,
    onSuccessToast,
    onErrorToast,
  } = args;
  const { setCheckoutMutableFlag } = useContext(CheckoutMutableFlagContext);
  const { checkout } = useContext(CheckoutContext);
  const toast = useToast();

  return useMutation<T, Error, V>(
    (variables) => {
      setCheckoutMutableFlag(false);
      return !!checkout
        ? checkoutMutationFn(checkout.id, variables)
        : Promise.reject(new Error("checkout が見つかりません。"));
    },
    {
      onSuccess: (mutatedCheckout) => {
        queryClient.setQueryData("checkout", mutatedCheckout);
        onSuccess && onSuccess(mutatedCheckout);
        onSuccessToast && toast(onSuccessToast);
      },
      onError: (error) => {
        onError && onError(error);
        onErrorToast && toast(onErrorToast);
      },
      // 失敗しても、カートがあれば、また操作できるようにする
      onSettled: () => setCheckoutMutableFlag(!!checkout),
    }
  );
};
