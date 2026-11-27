function UserCard({ name = "Anonymous", age = 0, isActive = false }) {
  return (
    <div>
      <h1>{name}</h1>
      <p> {age}</p>
      <p> {isActive ? "Active" : "Inactive"}</p>
    </div>
  );
}
export default UserCard;
