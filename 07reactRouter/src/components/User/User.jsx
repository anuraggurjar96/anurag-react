import React from 'react';
import { useParams } from 'react-router-dom'; // 1. Ye import zaroori hai

function User() {
    const { id } = useParams(); // 2. Ye URL se id nikalega

    return (
        <div className='bg-blue-500 text-white p-4 text-center '>User ID: {id}</div> // 3. Ab screen par ID dikhegi
    );
}

export default User;
