import { useState } from 'react';
import { useGetAllAgency } from '../../Hooks/useAgencies';
import AgencyModal from './AgencyModal'
import Skeleton from 'react-loading-skeleton';
import { toast } from 'react-toastify';

export default function AllAgenciesList() {
    const { data, isLoading, isError } = useGetAllAgency();
    const [selectedAgency, setSelectedAgency] = useState<any>(null);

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
    return (
        <>
            {selectedAgency && (
                <AgencyModal
                    agency={selectedAgency}
                    onClose={() => setSelectedAgency(null)}
                />
            )}
            <div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
                <table className="w-full text-sm text-left rtl:text-right text-body">
                    <thead className="text-sm bg-neutral-secondary-soft border-b border-default">
                        <tr>
                            <th className="px-6 py-3 font-medium">Agency Name</th>
                            <th className="px-6 py-3 font-medium">User</th>
                            <th className="px-6 py-3 font-medium">Status</th>
                            <th className="px-6 py-3 font-medium">Created</th>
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

                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </>
    )
}
