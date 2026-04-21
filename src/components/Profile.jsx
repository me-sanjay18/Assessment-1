function Profile({user}){
    const {name, role, bio, isAvailable}=user
    return (
        <>
            <div>
                <h3>{name}</h3>
                <p>{role}</p>
                <p>{bio}</p>

                <span 
                style={{
                    padding: '5px 10px',
                    borderRadius: '5px',
                    color: "white",
                    backgroundColor: isAvailable ? "green" : 'gray'
                }}>
                    {isAvailable ? "Hiring Me" : 'Not Looking'}
                </span>
            </div>
        </>
    )
}

export default Profile