import React, { useState } from "react";

export default function Inventory() {
  const [items, setItems] = useState([{id:1,name:"Item A", qty:10}]);
  const [name, setName] = useState(""); const [qty, setQty] = useState(1);

  const add = () => {
    if(!name) return;
    setItems(i => [{ id: Date.now(), name, qty: Number(qty) }, ...i]);
    setName(""); setQty(1);
  };
  const updateQty = (id, delta) => setItems(i => i.map(x => x.id===id? {...x, qty: x.qty+delta}:x));
  const remove = (id) => setItems(i => i.filter(x=>x.id!==id));

  return (
    <div style={{padding:20}}>
      <h3>Inventory</h3>
      <input placeholder="Name" value={name} onChange={e=>setName(e.target.value)} />
      <input type="number" value={qty} onChange={e=>setQty(e.target.value)} />
      <button onClick={add}>Add</button>
      <ul>
        {items.map(it => (
          <li key={it.id}>
            {it.name} — Qty: {it.qty}
            <button onClick={()=>updateQty(it.id,1)}>+1</button>
            <button onClick={()=>updateQty(it.id,-1)}>-1</button>
            <button onClick={()=>remove(it.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
