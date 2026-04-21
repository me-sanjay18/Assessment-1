function JCard({job}){
    const {title, company, location, salary, isNew}=job
    return (
        <>
            <div className='jCard'>
                <h3>{title}</h3>
                <p>{company}</p>
                <p>{location}</p>
                <p>{salary}</p>
                {isNew && <span>🔥 Hot</span>}
            </div>
        </>
    )
}

export default JCard