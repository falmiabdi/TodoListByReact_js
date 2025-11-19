import React from "react";

const UserLists = () => {
  const users = [
    { id: 1, name: "Falmi", age: 21 },
    { id: 2, name: "Alazar", age: 22 },
    { id: 1, name: "Bona", age: 23 },
    { id: 1, name: "Bonsa", age: 21 },
  ];
  return (
    <div>
      {users.map((user) => (
        <div key={user.id}>
          <h3>Name:{user.name}</h3>
          <p>Age:{user.age}</p>
          <p>Status:{user.age ?"Adult":"Not Adult"}</p>
        </div>
      ))}
    </div>
  );
};

export default UserLists;
