import React from "react";

const PersonalDetailsLayout: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  return <div className="bg-red-500">{children}</div>;
};

export default PersonalDetailsLayout;
