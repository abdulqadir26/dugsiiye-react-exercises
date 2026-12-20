import UserList from "./UserList";

function App() {
  const users = [
    {
      id: 1,
      name: "Abdulkadir Ahmed",
      email: "abdukaadirjb@gmail.com",
    },
    {
      id: 2,
      name: "Faatix Mohamed",
      email: "faatix@gmail.com",
    },
    {
      id: 3,
      name: "Ahmed Hassan",
      email: "ahme47d@gmail.com",
    },
  ];

  return (
    <div>
      <UserList users={users} />
    </div>
  );
}

export default App;