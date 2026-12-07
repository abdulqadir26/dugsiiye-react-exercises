import UserCard from './UserCard';

function App() {
    return (
        <div>
            <UserCard 
                name={"Abdulkadir Ahmed"} 
                email={"abdukaadirjb@gmail.com"} 
            />

            <UserCard 
                name={"Ali Mohamed"}
                email={"ali@gmail.com"} 
            />

            <UserCard 
                name={"Ahmed Hassan"}
                email={"ahmed@gmail.com"} 
            />
        </div>
    );
}

export default App;