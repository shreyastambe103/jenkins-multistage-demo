import React, {useEffect, useState} from "react";

export default function App(){
  const [items, setItems] = useState([]);
  useEffect(() => {
    fetch('/api/inventory')
      .then(r=>r.json())
      .then(j=>setItems(j.items))
      .catch(e=>console.error(e));
  }, []);
  return (
    <div style={{fontFamily:'Arial', padding:20}}>
      <h1>Inventory UI</h1>
      <ul>
        {items.map(i => <li key={i.id}>{i.name} — {i.qty}</li>)}
      </ul>
      <p style={{color:'gray'}}>UI queries /api/inventory (reverse-proxied in Dockerfile)</p>
    </div>
  );
}
