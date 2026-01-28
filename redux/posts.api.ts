import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

interface Post {
  id: number;
  title: string;
  body: string;
  userId: number;
}

const postsApi = createApi({
  reducerPath: "posts-api",
  tagTypes: ["Post"],
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonplaceholder.typicode.com",
  }),
  endpoints: (builder) => ({
    getPostById: builder.query<Post, number>({
      query: (id: number) => `/posts/${id}`,
      providesTags: ["Post"],
      keepUnusedDataFor: 0,
    }),
    getAllPosts: builder.query<Post[], void>({
      query: () => "/posts",
      providesTags: ["Post"],
    }),
    addPost: builder.mutation<Post, Partial<Post>>({
      query: (newPost) => ({
        url: "/posts",
        method: "POST",
        body: newPost,
      }),
    }),
    updatePost: builder.mutation<Post, { id: number; body: Partial<Post> }>({
      query: ({ id, body }) => ({
        url: `/posts/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: ["Post"],
    }),
    uploadFile: builder.mutation<any, File>({
      queryFn: async (file: File, api, extraOptions, baseQuery) => {
        console.log('api', api);
        console.log('extraOptions', extraOptions);
        const formData = new FormData();
        formData.append("file", file);
        const result = await baseQuery({
          url: "/upload",
          body: formData,
          method: "POST",
        });
        return result;
      },
    }),
  }),
});

export const {
  useGetPostByIdQuery,
  useLazyGetPostByIdQuery,
  useGetAllPostsQuery,
  useLazyGetAllPostsQuery,
  useAddPostMutation,
  useUpdatePostMutation,
  useUploadFileMutation,
} = postsApi;

export default postsApi;
