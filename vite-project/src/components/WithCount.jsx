import React, { useState } from "react";

const WithCount = (WrappedComponent) => {
  // Return the actual functional component
  const NewComponent = (props) => {
    const [count, setCount] = useState(0);

    const incrementhandler = () => {
      setCount(count + 1);
    };

    // BUG FIX: You must RETURN the JSX here
    return (
      <WrappedComponent 
        count={count} 
        incrementhandler={incrementhandler} 
        {...props} 
      />
    );
  };

  return NewComponent;
};

export default WithCount;