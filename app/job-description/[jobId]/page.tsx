import React from "react";
import MyButton from "./my-button";

const JobDescription = async ({ params }) => {
  const { jobId } = await params;
  console.log("Job ID:", jobId);

  return <div>JobDescription
   <MyButton />
  </div>;
};

export default JobDescription;
