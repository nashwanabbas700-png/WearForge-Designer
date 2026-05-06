import React from 'react';
import { useSnapshot } from 'valtio';
import state from '../store';

const CustomButton = ({ type, title, handleClick, customStyles }) => {
  const snap = useSnapshot(state);

  const generateStyle = (type) => {
    if (type === 'filled') {
      return {
        backgroundColor: snap.color,
        color: '#fff' // In a fuller app, we'd check contrast to set text color black or white
      };
    } else if (type === 'outline') {
      return {
        borderWidth: '1px',
        borderColor: snap.color,
        color: snap.color
      };
    }
  };

  return (
    <button
      className={`px-4 py-2.5 flex-1 rounded-md font-bold text-sm ${customStyles}`}
      style={generateStyle(type)}
      onClick={handleClick}
    >
      {title}
    </button>
  );
};

export default CustomButton;
