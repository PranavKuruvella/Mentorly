import { Link } from "react-router";
import { LANGUAGE_TO_FLAG } from "../constants/index.js";

const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow">
      <div className="card-body p-4">

        {/* USER INFO */}

        <div className="flex items-center gap-3 mb-3">
          <div className="avatar size-12">
            <img src={friend.profilePic} alt={friend.fullName} />
          </div>
          <h3 className="font-semibold truncate">{friend.fullName}</h3>
        </div>

        {/* LANGUAGES PART */}

        <div className="flex flex-wrap gap-1.5 mb-3">
          {/* nativeLanguage */}
          <span className="badge badge-secondary text-xs">
            {getLanguageFlag(friend.nativeLanguage)}
            Native: {friend.nativeLanguage}
          </span>
          {/* learningLanguage */}
          <span className="badge badge-outline text-xs">
            {getLanguageFlag(friend.learningLanguage)}
            Learning: {friend.learningLanguage}
          </span>
        </div>

        {/* REDIRECT TO CHAT PAGE */}

        <Link to={`/chat/${friend._id}`} className="btn btn-outline w-full">
          Message
        </Link>
      </div>
    </div>
  );
};
export default FriendCard;



export function getCompanyLogo(company) {
  if (!company) return null;
  const sanitized = company.toLowerCase().replace(/\s/g, '');
  return (
    <img
      src={`https://img.logo.dev/${sanitized}.com?token=pk_Nz8Ex8LJTye5sf_mdKV1Dw`}
      alt={`${company} logo`}
      className="h-3 mr-2 inline-block rounded-sm"
    />
  );
}



{/* pk_Nz8Ex8LJTye5sf_mdKV1Dw
  <img src="https://img.logo.dev/nike.com?token=pk_Nz8Ex8LJTye5sf_mdKV1Dw" alt="Nike logo"
  */}