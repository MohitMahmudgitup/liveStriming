import React from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { collection, getDocs, doc, deleteDoc, updateDoc } from "firebase/firestore";
import { db } from "../Firebase/Firebase.config";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";

// Fetch Firestore collection
const fetchCollection = async (collectionName: string) => {
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(colRef);
  return snapshot.docs.map((d) => ({ id: d.id, ...d.data() }));
};

// Call external Cloud Function
const callCloudFn = async (url: string) => {
  await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" } });
};

// Delete all documents inside a collection
const deleteCollection = async (collectionName: string) => {
  const colRef = collection(db, collectionName);
  const snapshot = await getDocs(colRef);
  const promises = snapshot.docs.map((d) => deleteDoc(doc(db, collectionName, d.id)));
  await Promise.all(promises);
};

const GameControll: React.FC = () => {
  const queryClient = useQueryClient();

  const gameQuery = useQuery({
    queryKey: ["gameControls"],
    queryFn: () => fetchCollection("gameControls"),
  });

  const fruitQuery = useQuery({
    queryKey: ["fruitsKingControls"],
    queryFn: () => fetchCollection("fruitsKingControls"),
  });

  const handleToggle = async (collectionName: string, item: any, action: "toggle" | "stop") => {
    if (action === "toggle") {
      const newStatus = item.status === "running" ? "stopped" : "running";

      // Optimistic UI update
      if (collectionName === "fruitsKingControls") {
        queryClient.setQueryData(["fruitsKingControls"], (oldData: any) =>
          oldData?.map((d: any) => (d.id === item.id ? { ...d, status: newStatus } : d))
        );
      }
      if (collectionName === "gameControls") {
        queryClient.setQueryData(["gameControls"], (oldData: any) =>
          oldData?.map((d: any) => (d.id === item.id ? { ...d, status: newStatus } : d))
        );
      }

      // Call Cloud Function
      if (collectionName === "fruitsKingControls") {
        if (item.status === "running") {
          await callCloudFn("https://stopfruitskinggame-ibhpmuo2ba-uc.a.run.app");
        } else {
          await callCloudFn("https://startfruitskinggame-ibhpmuo2ba-uc.a.run.app");
        }
        fruitQuery.refetch();
      } else {
        if (item.status === "running") {
          await callCloudFn("https://stopgreedygame-ibhpmuo2ba-uc.a.run.app");
        } else {
          await callCloudFn("https://startgreedygame-ibhpmuo2ba-uc.a.run.app");
        }
        gameQuery.refetch();
      }
    } else if (action === "stop") {
      // Stop logic
      if (collectionName === "fruitsKingControls") {
        queryClient.setQueryData(["fruitsKingControls"], (oldData: any) =>
          oldData?.map((d: any) =>
            d.id === item.id ? { ...d, status: "stopped", currentRoundId: 0 } : d
          )
        );

        await callCloudFn("https://stopfruitskinggame-ibhpmuo2ba-uc.a.run.app");

        const ref = doc(db, "fruitsKingControls", item.id);
        await updateDoc(ref, { currentRoundId: 0 });

        // Delete all rounds for Fruits King
        await deleteCollection("fruitsKingRounds");

        fruitQuery.refetch();
      } else {
        queryClient.setQueryData(["gameControls"], (oldData: any) =>
          oldData?.map((d: any) =>
            d.id === item.id ? { ...d, status: "stopped", currentRoundId: 0 } : d
          )
        );

        await callCloudFn("https://stopgreedygame-ibhpmuo2ba-uc.a.run.app");

        const ref = doc(db, "gameControls", item.id);
        await updateDoc(ref, { currentRoundId: 0 });

        // Delete all rounds for Greedy game
        await deleteCollection("gameRounds");

        gameQuery.refetch();
      }
    }
  };

  return (
    <Tabs>
      <TabList>
        <Tab>Fruits King Game</Tab>
        <Tab>Game Controls (Greedy)</Tab>
      </TabList>

      <TabPanel>
        <h2 className="text-xl font-semibold mb-4">Fruits King Controls Table</h2>
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-soft border-b border-default">
              <tr>
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Current Round</th>
                <th className="px-6 py-3 font-medium">Participants</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {fruitQuery.data?.map((item: any) => (
                <tr key={item.id} className="bg-neutral-primary border-b border-default">
                  <td className="px-6 py-4 font-medium text-heading whitespace-nowrap">{item.id}</td>
                  <td className="px-6 py-4">{item.status}</td>
                  <td className="px-6 py-4">{item.currentRoundId}</td>
                  <td className="px-6 py-4">{item.participants?.length}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button
                      onClick={() => handleToggle("fruitsKingControls", item, "toggle")}
                      className={`px-4 py-2 rounded-md text-white ${item.status === "running" ? "bg-red-600" : "bg-green-600"}`}
                    >
                      {item.status === "running" ? "Pause" : "Start"}
                    </button>
                    <button
                      onClick={() => handleToggle("fruitsKingControls", item, "stop")}
                      className="px-4 py-2 rounded-md bg-red-600 text-white"
                    >
                      Stop
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TabPanel>

      <TabPanel>
        <h2 className="text-xl font-semibold mb-4">Greedy Game Controls Table</h2>
        <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
          <table className="w-full text-sm text-left rtl:text-right text-body">
            <thead className="text-sm text-body bg-neutral-secondary-soft border-b border-default">
              <tr>
                <th className="px-6 py-3 font-medium">ID</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Current Round</th>
                <th className="px-6 py-3 font-medium">Next Trigger</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {gameQuery.data?.map((item: any) => (
                <tr key={item.id} className="bg-neutral-primary border-b border-default">
                  <td className="px-6 py-4 font-medium text-heading whitespace-nowrap">{item.id}</td>
                  <td className="px-6 py-4">{item.status}</td>
                  <td className="px-6 py-4">{item.currentRoundId}</td>
                  <td className="px-6 py-4">{item.triggerNext}</td>
                  <td className="px-6 py-4 flex gap-2">
                    <button
                      onClick={() => handleToggle("gameControls", item, "toggle")}
                      className={`px-4 py-2 rounded-md text-white ${item.status === "running" ? "bg-red-600" : "bg-green-600"}`}
                    >
                      {item.status === "running" ? "Pause" : "Start"}
                    </button>
                    <button
                      onClick={() => handleToggle("gameControls", item, "stop")}
                      className="px-4 py-2 rounded-md bg-red-600 text-white"
                    >
                      Stop
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </TabPanel>
    </Tabs>
  );
};

export default GameControll;
