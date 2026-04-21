import JCard from './JCard.jsx'
import {Jobs} from '../data.jsx'

function JBord(){
    return (
        <>
            <h2>Job Openings</h2>

            {Jobs.map((job)=>(
                <JCard key={job.id} job={job} />
            ))}
        </>
    )
}

export default JBord