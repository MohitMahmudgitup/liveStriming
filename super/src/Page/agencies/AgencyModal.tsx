import React from "react";

interface Props {
  agency: any;
  onClose: () => void;
}

const AgencyModal: React.FC<Props> = ({ agency, onClose }) => {
  if (!agency) return null;

  const user = agency.user;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-neutral-primary-soft rounded-lg shadow-2xl border border-default w-full max-w-3xl p-6 animate-fadeIn">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-heading">
            Agency Application Details
          </h2>
          <button
            className="text-gray-300 hover:text-gray-200 text-2xl cursor-pointer"
            onClick={onClose}
          >
            ✕
          </button>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-2 overflow-auto gap-6">

          {/* Agency Info */}
          <div className="bg-neutral-secondary-soft rounded-lg p-4 border border-default">
            <h3 className="text-lg font-medium text-heading mb-3">Agency Info</h3>

            <p><span className="font-semibold">Name:</span> {agency.agencyName}</p>
            <p><span className="font-semibold">Holder:</span> {agency.holderName}</p>
            <p><span className="font-semibold">Email:</span> {agency.email}</p>
            <p><span className="font-semibold">Location:</span> {agency.location} {agency.locationFlag}</p>
            <p><span className="font-semibold">Reference:</span> {agency.reference}</p>
            <p><span className="font-semibold">WhatsApp:</span> {agency.whatsappNumber}</p>

            <div className="mt-4">
              <h4 className="font-semibold">NID Documents:</h4>
              <div className="grid grid-cols-2 gap-3 mt-2">
                <img
                  src={agency.nidFrontUrl}
                  className="rounded-lg border border-default shadow-sm"
                  alt="NID Front"
                />
                <img
                  src={agency.nidBackUrl}
                  className="rounded-lg border border-default shadow-sm"
                  alt="NID Back"
                />
              </div>
            </div>
          </div>

          {/* User Info */}
          <div className="bg-neutral-secondary-soft rounded-lg p-4 border border-default">
            <h3 className="text-lg font-medium text-heading mb-3">User Info</h3>

            <div className="flex items-center gap-3 mb-3">
              <img
                src={user?.photoUrl}
                alt="User"
                className="w-14 h-14 rounded-full border border-default"
              />
              <div>
                <p className="font-semibold text-heading">{user?.displayName}</p>
                <p className="text-body text-sm">{user?.email}</p>
              </div>
            </div>

            <p><span className="font-semibold">Country:</span> {user?.country}</p>
            <p><span className="font-semibold">Gender:</span> {user?.gender}</p>
            <p><span className="font-semibold">Followers:</span> {user?.followerCount}</p>
            <p><span className="font-semibold">Following:</span> {user?.followingCount}</p>
            <p><span className="font-semibold">Balance:</span> {user?.balance}</p>
            <p><span className="font-semibold">Today's Revenue:</span> {user?.todaysRevenue}</p>

            <p className="mt-3"><span className="font-semibold">Bio:</span> {user?.bio}</p>

            <p className="mt-3 text-sm text-gray-400">
              Last Login: {user?.lastLogin?._seconds ? new Date(user.lastLogin._seconds * 1000).toLocaleString() : "N/A"}
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AgencyModal;
