"use client";

import {
  useAddPostMutation,
  useGetPostByIdQuery,
  useLazyGetPostByIdQuery,
  useUploadFileMutation,
} from "@/redux/posts.api";
import { useMemo } from "react";

const Home = ({id}: { id: number | undefined }) => {
  // const [getPostById, { data, error, isLoading }] = useLazyGetPostByIdQuery();
  const [uploadFile, { data: addPostData }] = useUploadFileMutation();
  const { data, error, isLoading } = useGetPostByIdQuery(id as number, { skip: !id });

  const handleClick = async () => {
    // const { data } = await addPost({
    //   title: "New Post",
    //   body: "This is the body of the new post.",
    //   userId: 1,
    // });
    // console.log(data);
  };

  return (
    <div>
      <div>{data?.title}</div>
      <div>{data?.body}</div>
      <input type="file" onChange={e => uploadFile(e.target.files![0])} />
      <button onClick={handleClick}>Load Data</button>
    </div>
  );
};

export default Home;
