// src/hooks/useCart.ts
import { useCookies } from "react-cookie";
import { useMemo, useEffect, useState } from "react";
import type { ProductType } from "../types";
import { getProduct } from "../utils/api";

type CartType = ProductType & { count: number };
const COOKIE_KEY = "cart" as const;

const useCart = () => {
  const [cookies, setCookies] = useCookies([COOKIE_KEY]);
  const [carts, setCarts] = useState<CartType[]>([]);

  const productIds = useMemo(
    () => (cookies[COOKIE_KEY] as string[]) ?? [],
    [cookies]
  ); 

  const addCarts = (id: string) => {
    const nextCartIds = [...productIds, id];
    setCookies(COOKIE_KEY, nextCartIds, {
      path: "/",
    });
  }

  const deleteCart = (id: string) => {
    const tempArr = [...productIds];
    const resultArr = tempArr.filter((productId)=>( productId !== id ))
    setCookies(COOKIE_KEY, resultArr, {
      path: "/",
    });
  };


  const getProductById = (id: string) => {
    return fetch(`/product/${id}`)
      .then((response) => response.json())
      .then((json) => {
        console.log("API 응답:", json);
        return json;
      });
  };

  const changeCount = (productId: string, mode: "increase" | "decrease") => {
    const index = productIds.indexOf(productId);
    if (index === -1) {
      return;
    }

    if (mode === "decrease") {
      const tempArr = [...productIds];
      tempArr.splice(index,1); // 원본배열을 변경해버림

      if (!tempArr.includes(productId)) {
        return;
      }

      setCookies(COOKIE_KEY, tempArr, {
        path: "/",
      });
    }
    if (mode === "increase") {
      setCookies(COOKIE_KEY, [...productIds, productId], {
        path: "/",
      })
    }
  }

  useEffect(() => {
    if (productIds && productIds.length) {
      const requestList: Array<Promise<any>> = [];
      const requestIds = productIds.reduce(
        (acc, cur) => acc.set(cur, (acc.get(cur) || 0) + 1),
        new Map<string, number>()
      );

      Array.from(requestIds.keys()).forEach((id) => {
        requestList.push(getProductById(id));
      });

      Promise.all(requestList).then((responseList) => {
        const cartsData: CartType[] = responseList.map((response) => ({
          ...response.product,
          count: requestIds.get(response.product.id),
        }));
        setCarts(cartsData);
      });
    } else {setCarts([]);}
  }, [productIds]);

  return {
    carts,
    addCarts,
    changeCount,
    deleteCart
  }
};

export default useCart;
