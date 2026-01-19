const Home = async () => {
  const response = await fetch("https://jsonplaceholder.typicode.com/posts/1", { next: { revalidate: 60 } });
  const data = await response.json();
  console.log("Home data:", data);
  return (
    <div>
      <div>{data.title}</div>
      <div>{data.body}</div>
    </div>
  );
};

export default Home;
