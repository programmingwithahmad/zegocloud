"use client";
import { useEffect, useRef } from "react";
import { useParams, useSearchParams } from "next/navigation";

export default function Room() {
  const { roomId } = useParams();
  const searchParams = useSearchParams();
  const containerRef = useRef<HTMLDivElement>(null);
  const joinedRef = useRef(false);

  const username = searchParams.get("name") || "Guest";

  useEffect(() => {
    if (joinedRef.current) return;
    joinedRef.current = true;

    const init = async () => {
      // ✅ Import Zego only on client
      const { ZegoUIKitPrebuilt } = await import(
        "@zegocloud/zego-uikit-prebuilt"
      );

      const appID = 1373057088; // your App ID
      const serverSecret = "4aa3a48f98e28df9c55566c586e1dc0d"; // your Secret

      const kitToken = ZegoUIKitPrebuilt.generateKitTokenForTest(
        appID,
        serverSecret,
        String(roomId),
        Date.now().toString(),
        username
      );

      const zc = ZegoUIKitPrebuilt.create(kitToken);
      zc.joinRoom({
        container: containerRef.current!,
        sharedLinks: [
          {
            name: "Copy Link",
            url: `${window.location.origin}/room/${roomId}?name=${username}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall,
        },
        showScreenSharingButton: true,
      });
    };

    if (typeof window !== "undefined") {
      init();
    }
  }, [roomId, username]);

  return <div className="w-screen h-screen" ref={containerRef}></div>;
}
