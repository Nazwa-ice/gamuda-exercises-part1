import { useState } from 'react'
import RealTimeClock from './components/RealTimeClock'
import WindowTracker from './components/WindowTracker';
import UserProfile from './components/UserProfile';
import ChatSimulator from './components/ChatSimulator';
import BioTelemetryPipeline from './components/BioTelemetryPipeline';
import './App.css';

// function App (){

//   return(
//     //<RealTimeClock/>
//     //<WindowTracker/>
//     <UserProfile/>
//   );
// }export default App;
// const mockUsers={
//   1: { id: 1, name: "John Doe" },
//   2: { id: 2, name: "Jane Smith" },
// };

// function App() {
//   const [selectedUserId,setSelectedUserId]=useState(1);

// 	return(
// 		<div>
//      <h2>Example 3: Data Fetching with Loading States</h2>
//       <h3>Select a User</h3>
//       <div style={{ display: "flex", gap: "10px" }}>
//         {Object.values(mockUsers).map((user) => (
//           <button key={user.id} onClick={() => setSelectedUserId(user.id)}>
//             {user.name}
//           </button>
//         ))}
//       </div>
//       <hr />
//       <UserProfile userId={selectedUserId} />
// 		</div>
// 	);
// }

// export default App;


// function App() {
// 	const [showChat, setShowChat] = useState(true);

// 	 const handleToggle = () => {
//     setShowChat((prev) => !prev);
//   };

// 	return(
// 		<div>
// 			     <h2>Exercise 1: Live Chat Simulator</h2>
//       <div style={{ padding: "20px" }}>
//         <button onClick={handleToggle}>
//           	{showChat ? "Stop Chat (Unmount)" : "Start Chat (Mount)"}
//         </button>

//         <hr />

//         {showChat && <ChatSimulator/>}
//       </div>
// 		</div>
// 	)
// }

// export default App;

function App (){
return(
  <BioTelemetryPipeline/>
);
}export default App;