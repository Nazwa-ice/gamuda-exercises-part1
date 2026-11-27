import SimpleCounter from './components/SimpleCounter'
import UserProfile from './components/UserProfile';
import UserForm from './components/UserForm';
import ToDoList from './components/ToDoList';
import TemperatureConv from './components/TemperatureConv';
import ShoppingCart from './components/ShoppingCart';
import ExpenseTracker from './components/ExpenseTracker';
import './App.css'

function App (){
  return(
<div>
  <SimpleCounter/>
  <UserProfile/>
  <UserForm/>
  <ToDoList/>
  <TemperatureConv/>
  <ShoppingCart/>
  <ExpenseTracker/>
</div>
  );
}export default App;