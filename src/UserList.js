import React, { useState, useEffect } from "react";
import axios from "axios"; // For making HTTP requests

const UserList = () => {
    // Step 1: Create state to hold our list of users
    const [listOfUser, setListOfUser] = useState([]);

    // Step 2: Fetch data from API when component mounts
    useEffect(() => {
        // Using axios to GET data from jsonplaceholder API
        axios
            .get("https://jsonplaceholder.typicode.com/users")
            .then((response) => {
                // Step 3: Save the fetched data into state
                setListOfUser(response.data);
            })
            .catch((error) => {
                // If there's an error, log it
                console.error("Error fetching users:", error);
            });
    }, []); // Empty array means this runs only once after component mounts

    return (
        <div style={{ padding: "20px", fontFamily: "Arial" }}>
            <h1>User List</h1>

            {/* Step 4: Check if users are loaded, otherwise show loading text */}
            {listOfUser.length > 0 ? (
                <ul style={{ listStyle: "none", padding: 0 }}>
                    {/* Step 5: Map through the list of users and display them */}
                    {listOfUser.map((user) => (
                        <li
                            key={user.id} // Unique key for each list item
                            style={{
                                background: "#f4f4f4",
                                margin: "10px 0",
                                padding: "10px",
                                borderRadius: "8px",
                            }}
                        >
                            {/* Display user details */}
                            <strong>{user.name}</strong> <br />
                            <small>{user.email}</small> <br />
                            <small>{user.phone}</small>
                        </li>
                    ))}
                </ul>
            ) : (
                <p>Loading users...</p> // Shown while data is being fetched
            )}
        </div>
    );
};

export default UserList;
