import UserCard from "./UserCard";
function UserCards() {
  const users = [
    {
      id: 1,
      name: "John Doe",
      age: 33,
      isActive: "Active",
    },
    {
      id: 2,
      name: "Jane Smith",
      age: 25,
      isActive: "Active",
    },
    {
      id: 3,
      name: "Alex Johnson",
      age: 44,
      isActive: "Active",
    },
  ];
  return (
    <div>
      {/* <h2>{name}</h2>
      <p> Age:{age}</p>
      <p>Role: {isActive ? "Active" : "Inactive"}</p> */}
      {users.map((user) => (
        <UserCard
         // key={user.id}
          name={user.name}
          age={user.age}
          isActive={user.isActive}
        //   role={user.role}
        />
      ))}
    </div>
  );
}
export default UserCards;
