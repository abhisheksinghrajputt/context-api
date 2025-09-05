import React, { useContext } from 'react'
import Context from "../../contextmain/context";

const Profile = () => {
  const { user } = useContext(Context);

  if (!user) return <div>Please login</div>;
  return <div>Welcome {user.username}</div>;
}

export default Profile;
