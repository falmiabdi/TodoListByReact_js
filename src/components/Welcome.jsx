import React from 'react';

const Welcome = ({name,age,email}) => {
  return (
    <div>
      <h3>My name is:{name} and I'am {age} years'old and also this is My {email} you can contact me </h3>
    </div>
  );
}

export default Welcome;
