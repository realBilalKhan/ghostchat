export default function App() {
  return (
    <div className="text-xl text-red-500">
      GhostChat
      <div>
        <input
          type="text"
          className="border p-2"
          placeholder="Type your message..."
        />
        <div className="flex">
          <button className="ml-2 bg-blue-500 text-white p-2 rounded">
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
