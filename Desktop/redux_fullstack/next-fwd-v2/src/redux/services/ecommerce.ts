
import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

export const ecommerceApi = createApi({
    reducerPath: 'ecommerceApi',

    baseQuery: fetchBaseQuery({
        baseUrl: process.env.NEXT_PUBLIC_DUMMY_BASE_URL
    }),

    endpoints: (builder) => ({
        // GET: Get all products
        getAllProducts: builder.query({
            query: () => `/products`
        }),

        // GET: Get a single product by ID
        getSingleProductById: builder.query({
            query: (id) => ({
                url: `/products/${id}`
            })
        }),
        //update existing product by id
        updateExistingProductById: builder.mutation<undefined,{id:number,title: string}>({
            query: ({id,title}) =>({
                url: `/product/${id}`,
                method: 'PUT',
                headers: {
                    
                }
            })
        })
    })
});

// Export automatically generated hooks
export const {
    useGetAllProductsQuery,
    useGetSingleProductByIdQuery
} = ecommerceApi;
