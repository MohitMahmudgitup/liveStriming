import React, { useState } from 'react';
import { useGetAgency, useUpdateAgency } from '../../Hooks/useAgencies';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';
import { toast } from 'react-toastify';
import AgencyModal from './AgencyModal';
import useAuth from '../../Hooks/useAuth';

const AgencyList: React.FC = () => {
    const { data, isLoading, isError } = useGetAgency();
    const updateMutation = useUpdateAgency();
    const user = useAuth();
    const [selectedAgency, setSelectedAgency] = useState<any>(null);
    const [rejectReason, setRejectReason] = useState("");
    const [rejectAgencyId, setRejectAgencyId] = useState<string | null>(null);

    if (!isLoading && (!data || data.length === 0)) {
        return (
            <div className="flex flex-col items-center justify-center h-64 text-center bg-neutral-primary-soft rounded-base border border-default">
                <img
                    src="https://cdn-icons-png.flaticon.com/512/4076/4076432.png"
                    alt="No Data"
                    className="w-20 opacity-70 mb-4"
                />
                <h2 className="text-xl font-semibold text-heading">
                    No Pending Agencies Found
                </h2>
                <p className="text-body mt-2">
                    It seems no agency has requested verification yet.
                </p>
            </div>
        );
    }

    if (isLoading) {
        return (
            <div className="bg-neutral-primary-soft rounded-base p-6 border border-default">
                <Skeleton height={40} className="mb-4" />
                <Skeleton count={5} height={30} className="mb-2" />
            </div>
        );
    }

    if (isError) {
        toast.error("Failed to load agencies!");
    }

    const handleAction = async (
        id: string,
        action: "accept" | "reject",
        reason?: string
    ) => {
        if (!user.adminData?.uid) return toast.error("You must be logged in to perform actions");

        try {
            await updateMutation.mutateAsync({
                id,
                status: action,
                reason: reason || "",
                acceptedBy: user.adminData?.uid
            });

            toast.success(
                action === "accept" ? "Agency accepted!" : "Agency rejected!"
            );
        } catch (err) {
            console.error(err);
            toast.error("Failed to perform action!");
        } finally {
            setRejectAgencyId(null);
            setRejectReason("");
        }
    };

    return (
        <>
            {selectedAgency && (
                <AgencyModal
                    agency={selectedAgency}
                    onClose={() => setSelectedAgency(null)}
                />
            )}

            {rejectAgencyId && (
                <div className="fixed inset-0  flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md shadow-lg">
                        <h3 className="text-xl font-bold mb-4">Reject Agency</h3>
                        <textarea
                            className="w-full border p-2 rounded mb-4"
                            placeholder="Enter rejection reason"
                            value={rejectReason}
                            onChange={(e) => setRejectReason(e.target.value)}
                        />
                        <div className="flex justify-end gap-3">
                            <button
                                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
                                onClick={() => setRejectAgencyId(null)}
                            >
                                Cancel
                            </button>
                            <button
                                className="px-4 py-2 rounded bg-red-600 text-white hover:bg-red-700"
                                onClick={() => handleAction(rejectAgencyId, "reject", rejectReason)}
                            >
                                Send
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm bg-neutral-secondary-soft border-b border-default">
                        <tr>
                            <th className="px-6 py-3 font-medium">Agency Name</th>
                            <th className="px-6 py-3 font-medium">User</th>
                            <th className="px-6 py-3 font-medium">Status</th>
                            <th className="px-6 py-3 font-medium">Created</th>
                            <th className="px-6 py-3 font-medium">Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {data?.map((agency: any) => (
                            <tr key={agency.id} className="bg-neutral-primary border-b border-default">
                                <td
                                    onClick={() => setSelectedAgency(agency)}
                                    className="px-6 py-4 font-medium text-heading cursor-pointer hover:text-blue-500 hover:underline"
                                >
                                    {agency.agencyName}
                                </td>

                                <td className="px-6 py-4">
                                    {agency.user?.displayName}
                                </td>

                                <td className="px-6 py-4">
                                    <span className="px-3 py-1 text-xs rounded bg-yellow-200 text-yellow-800">
                                        {agency.status}
                                    </span>
                                </td>

                                <td className="px-6 py-4">
                                    {agency.submittedAt?._seconds
                                        ? new Date(agency.submittedAt._seconds * 1000).toLocaleDateString()
                                        : "N/A"}
                                </td>
                                <td className="px-6 py-4 flex gap-3">
                                    <button
                                        onClick={() => handleAction(agency.id, "accept")}
                                        className="px-4 py-1 rounded bg-green-600 text-white hover:bg-green-700"
                                    >
                                        Accept
                                    </button>
                                    <button
                                        onClick={() => setRejectAgencyId(agency.id)}
                                        className="px-4 py-1 rounded bg-red-600 text-white hover:bg-red-700"
                                    >
                                        Reject
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
};

export default AgencyList;
