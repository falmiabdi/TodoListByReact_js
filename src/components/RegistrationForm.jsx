import React, { useState } from 'react';
const RegistrationForm = () => {
  const [username,setUsername]=useState("");
  const [email,setEmail]=useState("");
  const [password,SetPassword]=useState(" ");
  const[subscribe,SetSubscrbed]=useState(false);
  return (
    <div className="max-w-lg mx-auto p-2 bg-gray-100 rounded shadow ">
      <h2 className="text-xl font-bold mb-4 ">Multi-Input Form</h2>
      <div className="mb-4">
        <label htmlFor="username" className="mb-2">
          UserName
        </label>
        <input
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className=" w-full border px-3 py-2 rounded "
          placeholder="Enter Username"
        />
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="mb-2">
          Email
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full border px-3 py-2  rounded shadow-md"
          placeholder="falmitesfaye@gamil.com"
        />
      </div>
      <div className="mb-4"><label htmlFor="passwoed" className='mb-2' >Password</label>
      <input  type='passwoed'
      value={password}
      onChange={(e)=>SetPassword(e.target.value)}
      className='w-full py-2 px-3 rounded border shadow ' placeholder='Enter your Password '/>
      
      
      </div>
    </div>
  );
}

export default RegistrationForm;
// forms, text inputs, select boxes, checkboxes, radio buttons.the use of onchange 


//       <div className="mb-4">
//         <label className="font-medium">Gender:</label>

//         <div>
//           <input
//             type="radio"
//             name="gender"
//             value="Male"
//             onChange={(e) => setGender(e.target.value)}
//           />{" "}
//           Male
//         </div>

//         <div>
//           <input
//             type="radio"
//             name="gender"
//             value="Female"
//             onChange={(e) => setGender(e.target.value)}
//           />{" "}
//           Female
//         </div>
//       </div>

    
//       <div className="mb-4">
//         <label className="font-medium">Select Course:</label>
//         <select
//           value={course}
//           onChange={(e) => setCourse(e.target.value)}  
//           className="w-full border px-3 py-2 rounded"
//         >
//           <option value="">-- Choose --</option>
//           <option value="Software Engineering">Software Engineering</option>
//           <option value="Computer Science">Computer Science</option>
//           <option value="Information System">Information System</option>
//         </select>
//       </div>

     
//       <div className="mb-4">
//         <input
//           type="checkbox"
//           checked={agreement}
//           onChange={(e) => setAgreement(e.target.checked)}  
//         />{" "}
//         <label>I agree to the terms & conditions</label>
//       </div>

     
//       <div className="mb-4">
//         <label className="font-medium">Bio:</label>
//         <textarea
//           value={bio}
//           onChange={(e) => setBio(e.target.value)}  
//           className="w-full border px-3 py-2 rounded"
//           rows="3"
//           placeholder="Write something about yourself..."
//         ></textarea>
//       </div>

    
//       <div className="mt-6 p-4 bg-white rounded shadow">
//         <h3 className="font-bold">Current Form State:</h3>
//         <p>Username: {username}</p>
//         <p>Email: {email}</p>
//         <p>Gender: {gender}</p>
//         <p>Course: {course}</p>
//         <p>Agreed: {agreement ? "Yes" : "No"}</p>
//         <p>Bio: {bio}</p>
//       </div>
//     </div>
//   );
// }