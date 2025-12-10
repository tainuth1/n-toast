import "./App.css";
import { toast } from "./libs/toast";

function App() {
  return (
    <>
      <div className="w-full h-screen flex items-center justify-center bg-slate-100">
        <div className="flex gap-10">
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600 active:bg-blue-700 transition-all duration-300"
            onClick={() => toast.success("Hello, world!")}
          >
            Success Toast
          </button>
          <button
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 active:bg-red-700 transition-all duration-300"
            onClick={() => toast.error("Hello, world!")}
          >
            Error Toast
          </button>
          <button
            className="bg-yellow-500 text-white px-4 py-2 rounded-md hover:bg-yellow-600 active:bg-yellow-700 transition-all duration-300"
            onClick={() => toast.warning("Hello, world!")}
          >
            Warning Toast
          </button>
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 active:bg-gray-700 transition-all duration-300"
            onClick={() => toast.info("Hello, world!")}
          >
            Info Toast
          </button>
        </div>
      </div>
    </>
  );
}

export default App;
