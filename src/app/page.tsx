"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function Home() {
  const [roomCode, setRoomCode] = useState("");
  const [username, setUsername] = useState("");
  const router = useRouter();

  const handleJoinRoom = () => {
    if (!roomCode || !username) {
      return alert("Please Enter Room Code and Name");
    }
    router.push(`/room/${roomCode}?name=${encodeURIComponent(username)}`);
  };

  return (
    <div className="flex justify-center items-center h-screen bg-gray-900">
      <div>
        <div className="bg-gray-950 px-6 py-8 rounded-xl border border-gray-600 shadow-md w-[350px] lg:w-[420px]">
          {/* Video Calling Image */}
          <div className="flex justify-center mb-8">
            <Image
              src="/zoom.png"
              alt="Video Call"
              width={80}
              height={80}
              className="border rounded-full border-gray-600"
            />
          </div>

          {/* Room Code Input */}
          <input
            type="text"
            value={roomCode}
            onChange={(e) => setRoomCode(e.target.value)}
            className="bg-gray-950 rounded-lg border border-gray-600 py-2 px-3 outline-none w-full text-lg text-white mb-5"
            placeholder="Enter Room Code"
          />

          {/* Name Input */}
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="bg-gray-950 rounded-lg border border-gray-600 py-2 px-3 outline-none w-full text-lg text-white mb-5"
            placeholder="Enter Your Name"
          />

          {/* Join Button */}
          <button
            type="button"
            onClick={handleJoinRoom}
            className="bg-gray-900 hover:bg-gray-800 border border-gray-700 text-gray-300 font-bold px-8 py-2 rounded-lg w-full"
          >
            Join Room
          </button>
        </div>
      </div>
    </div>
  );
}
