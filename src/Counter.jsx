import React, { useState } from 'react';

const Counter = () => {
    const [count, setCount]= useState(0);
    
    const handleCount = () =>{
        const newCount = count + 1;
        setCount(newCount)
    }
    
    const counterStyle = {
        border: "2px solid yellow"
    }
    return (
        <div style={counterStyle}>
            <h3>Count:{count}</h3>
            <button onClick={handleCount}>Add</button>
        </div>
    );
};

export default Counter;