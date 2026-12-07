const UserCard = ({ name, email }) => {
    return (
        <div>
            <h2>Your name is : {name}</h2> 
            <h2>Your Email is : {email}</h2> 
        </div>
    );
};

export default UserCard;