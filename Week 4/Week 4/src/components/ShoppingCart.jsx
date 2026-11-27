import { useState } from "react";

function ShoppingCart (){
    const [items,setItems]= useState([]);
    const [inputName, setInputName] = useState("");
    const [inputPrice, setInputPrice] = useState("");

   const addItem =()=> {
    if(inputName.trim() && inputPrice && !isNaN(inputPrice)){
        setItems((prevItems)=>[
            ...prevItems,
            {
            id:Date.now(),
            name: inputName.trim(),
            price: Number(inputPrice),
        },
        ]);
        setInputName("");
        setInputPrice("");
    }
   };
   
   const deleteItem= (id)=>{
    setItems((prevItems)=>prevItems.filter((item)=>item.id !==id));
   };
    
   const totalPrice= items.reduce((sum,item)=> sum+item.price,0);

   return(
    <div style={{ maxWidth: "400px", margin: "20px auto", fontFamily: "sans-serif" }}>
      <h2>Shopping Cart</h2>

      {/* Inputs */}
      <div style={{ display: "flex", gap: "8px", marginBottom: "16px" }}>
        <input
          type="text"
          placeholder="Item name"
          value={inputName}
          onChange={(e) => setInputName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          value={inputPrice}
          onChange={(e) => setInputPrice(e.target.value)}
        />
        <button onClick={addItem}>Add</button>
      </div>

      {/* Cart List */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {items.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span>
              {item.name} - ${item.price.toFixed(2)}
            </span>
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>

      {/* Total Price */}
      <hr />
      <h3>Total: ${totalPrice.toFixed(2)}</h3>
    </div>
  );
}export default ShoppingCart;
