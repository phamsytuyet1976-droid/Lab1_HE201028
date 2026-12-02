import React from "react";

function FriendItem({ friend }) {
  return (
    <div className="friend-item">

      <span>
        {friend.name} - {friend.age} - {friend.address}
      </span>

      <span className={friend.isFollowing ? "following" : "not-following"}>
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </span>

    </div>
  );
}

export default FriendItem;