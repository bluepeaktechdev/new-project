import { useState } from "react";

const Rendering = () => {
  const [sidebar, setSidebar] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setSidebar(!sidebar)} className="ml-10">
        Close
      </button>
      {sidebar && (
        <aside className="absolute right-0 w-[40%] h-screen bg-red-400"></aside>
      )}
    </div>
  );
};
export default Rendering;
