import React from 'react';

const Card = ({title,children}) => {
  return (
    <div className='card'>
      {title &&  <p>{title}</p>}
      <div>{children}</div>
    </div>
  );
}

export default Card;
