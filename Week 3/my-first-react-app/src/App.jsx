import "./App.css";
import JSXExamples from "./components/JXSExamples";
import UserCards from "./components/UserCards";
import ProductList from "./components/ProductList";

function App() {
 return (
  <div>
     <h1>Welcome to My App</h1>
     <header> 
       <JSXExamples/> 
         <h1> Welcome to React!</h1> 
       <p>This is my first React component</p>
       <p> Current time: {new Date().toLocaleTimeString()}</p>
        <p> 1+1 </p>
     <p> {1+1}</p> 
      </header>
      <UserCards />
      <ProductList/>
     </div>
 );
 }
export default App;