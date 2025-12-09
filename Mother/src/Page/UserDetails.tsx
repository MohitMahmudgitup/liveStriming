// // import React from "react";
// // import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
// // import { useParams } from "react-router";
// // import { useQuery } from "@tanstack/react-query";
// // import { db } from "../Firebase/Firebase.config";

// // // Types
// // interface User {
// //   id: string;
// //   displayName?: string;
// //   email?: string;
// //   photoUrl?: string;
// //   followerCount?: number;
// //   followingCount?: number;
// //   currentRoomId?: string | null;
// //   createdAt?: string;
// //   lastLogin?: string;
// // }
// // interface Ban {
// //   type: "temporary" | "permanent";
// //   expiresAt?: string; // Only for temporary bans
// // }

// // // Fetch user data
// // const fetchUserById = async (id: string): Promise<User> => {
// //   const userRef = doc(db, "users", id);
// //   const snap = await getDoc(userRef);
// //   if (!snap.exists()) throw new Error("User not found");
// //   const data = snap.data();

// //   const formatTimestamp = (ts: any) => {
// //     if (!ts) return "N/A";
// //     if (ts.toDate) return ts.toDate().toLocaleString();
// //     return ts;
// //   };

// //   return {
// //     id: snap.id,
// //     displayName: data.displayName || "No Name",
// //     email: data.email || "No Email",
// //     photoUrl: data.photoUrl || "/placeholder-avatar.png",
// //     followerCount: data.followerCount || 0,
// //     followingCount: data.followingCount || 0,
// //     currentRoomId: data.currentRoomId || null,
// //     createdAt: formatTimestamp(data.createdAt),
// //     lastLogin: formatTimestamp(data.lastLogin),
// //   };
// // };

// // const updateUserStatus = async (userId: string, status: string) => {
// //   const userRef = doc(db, "users", userId);
// //   // Use setDoc with merge:true to safely create field if missing
// //   await setDoc(userRef, { status }, { merge: true });
// //   return status;
// // };

// // const UserDetails: React.FC = () => {
// //   const { userId } = useParams<{ userId: string }>();

// //   const { data: user, isLoading, isError, error } = useQuery<User, Error>({
// //     queryKey: ["user", userId],
// //     queryFn: () => fetchUserById(userId!),
// //     enabled: !!userId,
// //     staleTime: 5 * 60 * 1000,
// //   });

// //   if (isLoading)
// //     return <p className="p-4 text-gray-600">Loading user details...</p>;
// //   if (isError)
// //     return <p className="p-4 text-red-600">{error?.message}</p>;
// //   if (!user)
// //     return <p className="p-4 text-gray-500">No user found</p>;

// //   // Handlers (you can implement logic later)
// //   const handleBan = () => alert(`User ${user.displayName} banned temporarily`);
// //   const handleUnban = () => alert(`User ${user.displayName} unbanned`);
// //   const handlePermanentBan = () => alert(`User ${user.displayName} permanently banned`);

// //   return (
// //     <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-6 p-6">
// //       <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
// //         {/* Left Side - Profile Image & Buttons */}
// //         <div className="flex flex-col items-center w-full md:w-1/3">
// //           <img
// //             src={user.photoUrl}
// //             alt={user.displayName}
// //             className="w-40 h-40 object-cover rounded-full border-4 border-gray-300 shadow-md"
// //           />

// //           {/* Ban/Unban Buttons */}
// //           <div className="mt-4 flex flex-col gap-2 w-full">
// //             <button
// //               onClick={handleBan}
// //               className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition"
// //             >
// //               Ban
// //             </button>
// //             <button
// //               onClick={handleUnban}
// //               className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
// //             >
// //               Unban
// //             </button>
// //             <button
// //               onClick={handlePermanentBan}
// //               className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
// //             >
// //               Permanent Ban
// //             </button>
// //           </div>
// //         </div>

// //         {/* Right Side - User Info */}
// //         <div className="flex-1 text-gray-700 w-full">
// //           <h2 className="text-2xl font-semibold text-gray-800 mb-2">
// //             {user.displayName}
// //           </h2>
// //           <p className="text-gray-600 mb-4">{user.email}</p>

// //           <div className="grid grid-cols-2 gap-4 text-center mb-4">
// //             <div>
// //               <p className="text-gray-500">Followers</p>
// //               <p className="text-lg font-bold text-gray-800">
// //                 {user.followerCount}
// //               </p>
// //             </div>
// //             <div>
// //               <p className="text-gray-500">Following</p>
// //               <p className="text-lg font-bold text-gray-800">
// //                 {user.followingCount}
// //               </p>
// //             </div>
// //           </div>

// //           <div className="space-y-1">
// //             <p><span className="font-medium">UID:</span> {user.id}</p>
// //             <p>
// //               <span className="font-medium">Current Room:</span>{" "}
// //               {user.currentRoomId || "None"}
// //             </p>
// //             <p><span className="font-medium">Created At:</span> {user.createdAt}</p>
// //             <p><span className="font-medium">Last Login:</span> {user.lastLogin}</p>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default UserDetails;



// import React, { useEffect, useState } from "react";
// import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
// import { useParams } from "react-router";
// import { useQuery } from "@tanstack/react-query";
// import { db } from "../Firebase/Firebase.config";

// // Types
// interface Ban {
//   type: "temporary" | "permanent";
//   expiresAt?: string;
// }

// interface User {
//   id: string;
//   displayName?: string;
//   email?: string;
//   photoUrl?: string;
//   followerCount?: number;
//   followingCount?: number;
//   currentRoomId?: string | null;
//   createdAt?: string;
//   lastLogin?: string;
//   ban?: Ban | null;
// }

// // Fetch user data
// const fetchUserById = async (id: string): Promise<User> => {
//   const userRef = doc(db, "users", id);
//   const snap = await getDoc(userRef);
//   if (!snap.exists()) throw new Error("User not found");
//   const data = snap.data();

//   const formatTimestamp = (ts: any) => {
//     if (!ts) return "N/A";
//     if (ts.toDate) return ts.toDate().toLocaleString();
//     return ts;
//   };

//   return {
//     id: snap.id,
//     displayName: data.displayName || "No Name",
//     email: data.email || "No Email",
//     photoUrl: data.photoUrl || "/placeholder-avatar.png",
//     followerCount: data.followerCount || 0,
//     followingCount: data.followingCount || 0,
//     currentRoomId: data.currentRoomId || null,
//     createdAt: formatTimestamp(data.createdAt),
//     lastLogin: formatTimestamp(data.lastLogin),
//     ban: data.ban || null,
//   };
// };

// // Ban user
// const banUser = async (userId: string, type: "temporary" | "permanent", durationMinutes?: number) => {
//   const userRef = doc(db, "users", userId);
//   let ban: any = { type };

//   if (type === "temporary" && durationMinutes) {
//     const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000);
//     ban.expiresAt = expiresAt.toISOString();
//   }

//   await setDoc(userRef, { ban }, { merge: true });
//   return ban;
// };

// // Unban user
// const unbanUser = async (userId: string) => {
//   const userRef = doc(db, "users", userId);
//   await updateDoc(userRef, { ban: null });
// };

// const UserDetails: React.FC = () => {
//   const { userId } = useParams<{ userId: string }>();
//   const [timeLeft, setTimeLeft] = useState<string>("");

//   const { data: user, isLoading, isError, error, refetch } = useQuery<User, Error>({
//     queryKey: ["user", userId],
//     queryFn: () => fetchUserById(userId!),
//     enabled: !!userId,
//     staleTime: 5 * 60 * 1000,
//   });

//   useEffect(() => {
//     let timer: NodeJS.Timeout;

//     const updateTimeLeft = () => {
//       if (user?.ban?.type === "temporary" && user.ban.expiresAt) {
//         const expires = new Date(user.ban.expiresAt).getTime();
//         const now = Date.now();
//         const diffMs = expires - now;

//         if (diffMs <= 0) {
//           setTimeLeft("Ban expired");
//           refetch(); // Refresh user data
//         } else {
//           const minutes = Math.floor(diffMs / 60000);
//           const seconds = Math.floor((diffMs % 60000) / 1000);
//           setTimeLeft(`${minutes}m ${seconds}s left`);
//         }
//       } else {
//         setTimeLeft("");
//       }
//     };

//     if (user?.ban?.type === "temporary") {
//       updateTimeLeft();
//       timer = setInterval(updateTimeLeft, 1000);
//     }

//     return () => {
//       if (timer) clearInterval(timer);
//     };
//   }, [user, refetch]);

//   if (isLoading) return <p className="p-4 text-gray-600">Loading user details...</p>;
//   if (isError) return <p className="p-4 text-red-600">{error?.message}</p>;
//   if (!user) return <p className="p-4 text-gray-500">No user found</p>;

//   // Handlers
//   const handleBan = async () => {
//     const duration = prompt("Enter ban duration in minutes:") || "0";
//     const minutes = parseInt(duration);
//     if (isNaN(minutes) || minutes <= 0) return alert("Invalid duration");

//     await banUser(user.id, "temporary", minutes);
//     alert(`User banned for ${minutes} minutes`);
//     refetch();
//   };

//   const handlePermanentBan = async () => {
//     await banUser(user.id, "permanent");
//     alert("User permanently banned");
//     refetch();
//   };

//   const handleUnban = async () => {
//     await unbanUser(user.id);
//     alert("User unbanned");
//     refetch();
//   };

//   const getBanStatus = () => {
//     if (!user.ban) return "Not banned";
//     if (user.ban.type === "permanent") return "Permanently banned";
//     return `Temporarily banned (${timeLeft})`;
//   };

//   return (
//     <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-6 p-6">
//       <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
//         {/* Left Side - Profile Image & Buttons */}
//         <div className="flex flex-col items-center w-full md:w-1/3">
//           <img
//             src={user.photoUrl}
//             alt={user.displayName}
//             className="w-40 h-40 object-cover rounded-full border-4 border-gray-300 shadow-md"
//           />

//           {/* Ban/Unban Buttons */}
//           <div className="mt-4 flex flex-col gap-2 w-full">
//             <button
//               onClick={handleBan}
//               className="w-full bg-yellow-500 text-white py-2 rounded hover:bg-yellow-600 transition"
//             >
//               Ban Temporarily
//             </button>
//             <button
//               onClick={handlePermanentBan}
//               className="w-full bg-red-600 text-white py-2 rounded hover:bg-red-700 transition"
//             >
//               Permanent Ban
//             </button>
//             <button
//               onClick={handleUnban}
//               className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600 transition"
//             >
//               Unban
//             </button>
//           </div>
//         </div>

//         {/* Right Side - User Info */}
//         <div className="flex-1 text-gray-700 w-full">
//           <h2 className="text-2xl font-semibold text-gray-800 mb-2">{user.displayName}</h2>
//           <p className="text-gray-600 mb-4">{user.email}</p>

//           <div className="grid grid-cols-2 gap-4 text-center mb-4">
//             <div>
//               <p className="text-gray-500">Followers</p>
//               <p className="text-lg font-bold text-gray-800">{user.followerCount}</p>
//             </div>
//             <div>
//               <p className="text-gray-500">Following</p>
//               <p className="text-lg font-bold text-gray-800">{user.followingCount}</p>
//             </div>
//           </div>

//           <div className="space-y-1 mb-2">
//             <p><span className="font-medium">UID:</span> {user.id}</p>
//             <p><span className="font-medium">Current Room:</span> {user.currentRoomId || "None"}</p>
//             <p><span className="font-medium">Created At:</span> {user.createdAt}</p>
//             <p><span className="font-medium">Last Login:</span> {user.lastLogin}</p>
//             <p><span className="font-medium">Ban Status:</span> {getBanStatus()}</p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default UserDetails;




import React, { useEffect, useState } from "react";
import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore";
import { useParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import Swal from "sweetalert2";
import { db } from "../Firebase/Firebase.config";

// Types
interface Ban {
  type: "temporary" | "permanent";
  expiresAt?: string;
}

interface User {
  id: string;
  displayName?: string;
  email?: string;
  photoUrl?: string;
  followerCount?: number;
  followingCount?: number;
  currentRoomId?: string | null;
  createdAt?: string;
  lastLogin?: string;
  ban?: Ban | null;
}

// Fetch user data
const fetchUserById = async (id: string): Promise<User> => {
  const userRef = doc(db, "users", id);
  const snap = await getDoc(userRef);
  if (!snap.exists()) throw new Error("User not found");
  const data = snap.data();

  const formatTimestamp = (ts: any) => {
    if (!ts) return "N/A";
    if (ts.toDate) return ts.toDate().toLocaleString();
    return ts;
  };

  return {
    id: snap.id,
    displayName: data.displayName || "No Name",
    email: data.email || "No Email",
    photoUrl: data.photoUrl || "/placeholder-avatar.png",
    followerCount: data.followerCount || 0,
    followingCount: data.followingCount || 0,
    currentRoomId: data.currentRoomId || null,
    createdAt: formatTimestamp(data.createdAt),
    lastLogin: formatTimestamp(data.lastLogin),
    ban: data.ban || null,
  };
};

// Ban user
const banUser = async (userId: string, type: "temporary" | "permanent", durationMinutes?: number) => {
  const userRef = doc(db, "users", userId);
  let ban: any = { type };

  if (type === "temporary" && durationMinutes) {
    const expiresAt = new Date(Date.now() + durationMinutes * 60 * 1000);
    ban.expiresAt = expiresAt.toISOString();
  }

  await setDoc(userRef, { ban }, { merge: true });
  return ban;
};

// Unban user
const unbanUser = async (userId: string) => {
  const userRef = doc(db, "users", userId);
  await updateDoc(userRef, { ban: null });
};

const UserDetails: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const [timeLeft, setTimeLeft] = useState<string>("");

  const { data: user, isLoading, isError, error, refetch } = useQuery<User, Error>({
    queryKey: ["user", userId],
    queryFn: () => fetchUserById(userId!),
    enabled: !!userId,
    staleTime: 5 * 60 * 1000,
  });

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const updateTimeLeft = () => {
      if (user?.ban?.type === "temporary" && user.ban.expiresAt) {
        const expires = new Date(user.ban.expiresAt).getTime();
        const now = Date.now();
        const diffMs = expires - now;

        if (diffMs <= 0) {
          setTimeLeft("Ban expired");
          refetch(); // Refresh user data
        } else {
          const minutes = Math.floor(diffMs / 60000);
          const seconds = Math.floor((diffMs % 60000) / 1000);
          setTimeLeft(`${minutes}m ${seconds}s left`);
        }
      } else {
        setTimeLeft("");
      }
    };

    if (user?.ban?.type === "temporary") {
      updateTimeLeft();
      timer = setInterval(updateTimeLeft, 1000);
    }

    return () => {
      if (timer) clearInterval(timer);
    };
  }, [user, refetch]);

  if (isLoading) return <p className="p-4 text-gray-600">Loading user details...</p>;
  if (isError) return <p className="p-4 text-red-600">{error?.message}</p>;
  if (!user) return <p className="p-4 text-gray-500">No user found</p>;

  // Determine button states
  const isBanned = !!user.ban;
  const isPermanent = user.ban?.type === "permanent";
  // const isTemporary = user.ban?.type === "temporary";

  // Handlers
  const handleBan = async () => {
    const duration = prompt("Enter ban duration in minutes:") || "0";
    const minutes = parseInt(duration);
    if (isNaN(minutes) || minutes <= 0) {
      Swal.fire("Error", "Invalid duration", "error");
      return;
    }

    await banUser(user.id, "temporary", minutes);
    Swal.fire("Success", `User banned for ${minutes} minutes`, "success");
    refetch();
  };

  const handlePermanentBan = async () => {
    await banUser(user.id, "permanent");
    Swal.fire("Success", "User permanently banned", "success");
    refetch();
  };

  const handleUnban = async () => {
    await unbanUser(user.id);
    Swal.fire("Success", "User unbanned", "success");
    refetch();
  };

  const getBanStatus = () => {
    if (!user.ban) return "Not banned";
    if (isPermanent) return "Permanently banned";
    return `Temporarily banned (${timeLeft})`;
  };

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-lg overflow-hidden mt-6 p-6">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Left Side - Profile Image & Buttons */}
        <div className="flex flex-col items-center w-full md:w-1/3">
          <img
            src={user.photoUrl}
            alt={user.displayName}
            className="w-40 h-40 object-cover rounded-full border-4 border-gray-300 shadow-md"
          />

          {/* Ban/Unban Buttons */}
          <div className="mt-4 flex flex-col gap-2 w-full">
            <button
              onClick={handleBan}
              disabled={isBanned}
              className={`w-full py-2 rounded text-white transition ${isBanned ? "bg-gray-400 cursor-not-allowed" : "bg-yellow-500 hover:bg-yellow-600"}`}
            >
              Ban Temporarily
            </button>
            <button
              onClick={handlePermanentBan}
              disabled={isBanned}
              className={`w-full py-2 rounded text-white transition ${isBanned ? "bg-gray-400 cursor-not-allowed" : "bg-red-600 hover:bg-red-700"}`}
            >
              Permanent Ban
            </button>
            <button
              onClick={handleUnban}
              disabled={!isBanned}
              className={`w-full py-2 rounded text-white transition ${!isBanned ? "bg-gray-400 cursor-not-allowed" : "bg-green-500 hover:bg-green-600"}`}
            >
              Unban
            </button>
          </div>
        </div>

        {/* Right Side - User Info */}
        <div className="flex-1 text-gray-700 w-full">
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">{user.displayName}</h2>
          <p className="text-gray-600 mb-4">{user.email}</p>

          <div className="grid grid-cols-2 gap-4 text-center mb-4">
            <div>
              <p className="text-gray-500">Followers</p>
              <p className="text-lg font-bold text-gray-800">{user.followerCount}</p>
            </div>
            <div>
              <p className="text-gray-500">Following</p>
              <p className="text-lg font-bold text-gray-800">{user.followingCount}</p>
            </div>
          </div>

          <div className="space-y-1 mb-2">
            <p><span className="font-medium">UID:</span> {user.id}</p>
            <p><span className="font-medium">Current Room:</span> {user.currentRoomId || "None"}</p>
            <p><span className="font-medium">Created At:</span> {user.createdAt}</p>
            <p><span className="font-medium">Last Login:</span> {user.lastLogin}</p>
            <p><span className="font-medium">Ban Status:</span> {getBanStatus()}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
