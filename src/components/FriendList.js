import React from "react";
import FriendItem from "./FriendItem";

function FriendList({ friends }) {
  return (
    <div className="friend-list">
      {friends.map((friend) => (
        <FriendItem
          key={friend.id}
          friend={friend}
        />
      ))}
    </div>
  );
}

export default FriendList;