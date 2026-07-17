import React from 'react';
import { useLoaderData } from 'react-router-dom';


function Github() {

    const data = useLoaderData();

    // const [data, setData] = React.useState([]);

    // useEffect(() => {
    //     fetch('https://api.github.com/users/anuraggurjar96')
    //         .then(response => response.json())
    //         .then(data => {
    //             console.log(data);
    //             setData(data);
    //         });
    // }, []);

    return (
        <div className='bg-blue-500 text-white p-4 text-center text-3xl'>Github Followers :{data.followers}
        <img src={data.avatar_url} alt="Git Profile" width="300" height="100" />
        </div>
    );
}

export default Github;

export const githubInfoLoader = async () => {
    const response = await  fetch('https://api.github.com/users/anuraggurjar96')
    return response.json()
}