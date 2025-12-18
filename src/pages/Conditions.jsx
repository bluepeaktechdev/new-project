import React, { useState } from "react";

const Conditions = () => {
    const [learnedReact, setLearnedReact] = useState (true)
  return (
    <section className=" flex justify-center items-center h-screen bg-green-800">
      <h1 className="text-2xl">
        {" "}
        Conditional Rendering in {learnedReact ? "React" : "JavaScript"}{" "}
      </h1>
      <button className=" w-40 h-20 bg-red-800 flex align-bottom rounded-5" onClick= {() => setLearnedReact(false)}>Change</button>
    </section>
  );
};

export default Conditions;

// const Conditions = () => {
//   const learnedReact = true;
//   return (
//     <section className=" flex justify-center items-center h-screen bg-green-800">
//       <h1 className="text-2xl">
//         {" "}
//         Conditional Rendering in {learnedReact ? "React" : "JavaScript"}{" "}
//       </h1>
//     </section>
//   );
// };
