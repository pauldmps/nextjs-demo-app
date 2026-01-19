import Link from "next/link";

const Profile = () => {
  return (
    <div className="p-4">
      <div>Profile</div>
      <Link href="/home">
        <button className="p-2 border rounded-lg">Go to Home</button>
      </Link>
    </div>
  );
};

export default Profile;
