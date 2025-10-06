const NoFriendsFound = () => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow p-8 text-center">
      <div className="card-body items-center justify-center">
        <h3 className="font-semibold text-lg mb-2">No Connections yet</h3>
        <p className="text-sm opacity-70">
          Connect with Alumni or your peer Students to start chatting!
        </p>
      </div>
    </div>
  );
};

export default NoFriendsFound;
