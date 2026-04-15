import React from 'react';

const Message = ({ variant, children }) => {
  const bgColor = variant === 'danger' ? 'bg-red-100 text-red-800 border-red-200' : 'bg-blue-100 text-blue-800 border-blue-200';

  return (
    <div className={`p-4 rounded-md border my-4 font-medium ${bgColor}`}>
      {children}
    </div>
  );
};

Message.defaultProps = { variant: 'info' };

export default Message;