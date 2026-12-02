import React, { useState } from "react";
import studentProfile from "../data/student";
import friends from "../data/friends";
import FriendList from "./FriendList";

function StudentProfile() {
    const [isOnline, setIsOnline] = useState(studentProfile.isOnline);

    const handleStatus = () => {
        setIsOnline(!isOnline);
    };

    return (
        <div className="profile-card">


            <div className="student-header">

                <div className="avatar-container">
                    <img
                        src={studentProfile.avatar}
                        alt="Student Avatar"
                        className="student-avatar"
                    />

                    <span className={isOnline ? "online-dot" : "offline-dot"}>
                        {isOnline ? "Online" : "Offline"}
                    </span>
                </div>

                <div className="student-basic">
                    <h2>{studentProfile.fullName}</h2>
                    <p>Student Profile Card</p>
                    <p>
                        <strong>Student ID:</strong> {studentProfile.studentId}
                    </p>
                </div>

            </div>

            {/* Information */}
            <div className="section">
                <h3>Information</h3>

                <p>
                    <strong>Class:</strong> {studentProfile.className}
                </p>

                <p>
                    <strong>Subject:</strong> {studentProfile.subject}
                </p>
            </div>

            {/* Hobbies */}
            <div className="section">
                <h3>Hobbies</h3>

                <ul className="hobbies-list">
                    {studentProfile.hobbies.map((hobby, index) => (
                        <li key={index}>{hobby}</li>
                    ))}
                </ul>
            </div>

            {/* Student Status */}
            <div className="section">
                <h3>Current Student Status</h3>

                <div className="status-container">

                    <span className={isOnline ? "online" : "offline"}>
                        {isOnline ? "Online  - student is available now" : "Offline  - student is not available now"}
                    </span>

                    <button onClick={handleStatus}>
                        {isOnline ? "Switch to Offline" : "Switch to Online"}
                    </button>

                </div>
            </div>

            {/* Friends */}
            <div className="section">
                <h3>My Friends</h3>

                <p className="total-friends">
                    Total Friends: {friends.length}
                </p>

                <FriendList friends={friends} />
            </div>

        </div>
    );
}

export default StudentProfile;