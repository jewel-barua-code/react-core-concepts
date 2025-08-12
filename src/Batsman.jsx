import React, { useState } from 'react';

const Batsman = () => {
    const [runs, setRuns]= useState(0);
    const [fours, setFours] = useState(0);
    const handleSingle = () =>{
        const updatedSingles = runs + 1;
        setRuns(updatedSingles);
    }

    const handleFour = () =>{
        const updatedFour = runs + 4;
        const countFours = fours + 1;
        setFours(countFours)
        setRuns(updatedFour)
    }
    return (
        <div>
            <h3>Player: Bangla Batsman</h3>
            <p><small>Fours:{fours}</small></p>
            {
                runs > 50 && <p>Your Score: 50!Congratulations!</p>
            }
            <h1>Score:{runs}</h1>
            <button onClick={handleSingle}>Singles</button>
            <button onClick={handleFour}>Four</button>
            <button>Six</button>
        </div>
    );
};

export default Batsman;