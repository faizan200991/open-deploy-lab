import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
function App(){const [count,setCount]=useState(0);return <main style={{fontFamily:'system-ui',padding:'2rem'}}><h1>React deployment example</h1><p>Path: {location.pathname}</p><button onClick={()=>setCount(count+1)}>Count: {count}</button><p><a href="/details">Test direct route</a></p></main>}
createRoot(document.getElementById('root')).render(<App/>);
