import React from "react";

interface TableRow {
  id: string;
  status: string;
  currentRoundId: string | number;
  participants: number;
}

interface GameTableProps {
  title: string;
  rows: TableRow[];
}

const GameTable: React.FC<GameTableProps> = ({ title, rows }) => {
  return (
    <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default mt-6">
      <h2 className="text-lg font-semibold px-6 py-4 border-b border-default">
        {title}
      </h2>

      <table className="w-full text-sm text-left rtl:text-right text-body">
        <thead className="text-sm text-body bg-neutral-secondary-soft border-b rounded-base border-default">
          <tr>
            <th scope="col" className="px-6 py-3 font-medium">Game ID</th>
            <th scope="col" className="px-6 py-3 font-medium">Status</th>
            <th scope="col" className="px-6 py-3 font-medium">Current Round</th>
            <th scope="col" className="px-6 py-3 font-medium">Participants</th>
            <th scope="col" className="px-6 py-3 font-medium">Action</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((item) => (
            <tr key={item.id} className="bg-neutral-primary border-b border-default">
              <th
                scope="row"
                className="px-6 py-4 font-medium text-heading whitespace-nowrap"
              >
                {item.id}
              </th>

              <td className="px-6 py-4">{item.status}</td>
              <td className="px-6 py-4">{item.currentRoundId}</td>
              <td className="px-6 py-4">{item.participants}</td>

              <td className="px-6 py-4">
                <button className="px-3 py-1 bg-blue-600 text-white rounded-md">
                  Toggle
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default GameTable;
