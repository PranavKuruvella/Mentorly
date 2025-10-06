import { Link } from "react-router";
import { LANGUAGE_TO_FLAG } from "../constants/index.js";

// import { getCompanyLogo } from "/utils/getCompanyLogo";

const FriendCard = ({ friend }) => {
  return (
    <div className="card bg-base-200 hover:shadow-md transition-shadow">
      <div className="card-body p-4">

        {/* USER INFO */}
        <div className="flex items-center gap-3 mb-3">
          <div className="avatar size-12 rounded-full">
            <img src={friend.profilePic} alt={friend.fullName} />
          </div>
          <div>
            <h3 className="font-semibold truncate">{friend.fullName}</h3>
            <p className="text-xs opacity-70 capitalize">{friend.role}</p>
          </div>
        </div>

        {/* COMPANY INFO */}
        {friend.role === "alumni" && friend.currentCompany && (
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm font-medium badge badge-secondary">
              {getCompanyLogo(friend.currentCompany)}
              {friend.currentCompany}
            </span>
          </div>
        )}

        {/* ROLE FOR ALUMNI OR TECH STACK FOR STUDENT */}
        {friend.role === "alumni" && friend.roleAtCompany ? (
          <div className="flex flex-wrap gap-1.5 mb-3">
            <span className="badge badge-outline text-xs">
              {friend.roleAtCompany}
            </span>
          </div>
        ) : (
          friend.preferredTechStack?.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {friend.preferredTechStack.map((tech) => (
                <span key={tech} className="badge badge-outline text-xs">
                  {tech}
                </span>
              ))}
            </div>
          )
        )}

        {/* TARGET COMPANIES (for students) */}
        {friend.role === "student" && friend.targetCompanies?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {friend.targetCompanies.map((company) => (
              <span
                key={company}
                className="badge badge-secondary text-xs flex items-center gap-1"
              >
                {getCompanyLogo(company)}
                {company}
              </span>
            ))}
          </div>
        )}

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

const token = import.meta.env.REACT_APP_LOGO_TOKEN;
  if (!company) return null;
  const sanitized = company.toLowerCase().replace(/\s/g, '');
  return (
    <img
      src={`https://img.logo.dev/${sanitized}.com?token=${token}`}
      alt={`${company} logo`}
      className="h-3 mr-2 inline-block rounded-sm"
    />
  );
}


export function getLanguageFlag(language) {
  if (!language) return null;

  const langLower = language.toLowerCase();
  const countryCode = LANGUAGE_TO_FLAG[langLower];

  if (countryCode) {
    return (
      <img
        src={`https://flagcdn.com/24x18/${countryCode}.png`} //flags isthundhi with country code tho
        alt={`${langLower} flag`}
        className="h-3 mr-1 inline-block"
      />
    );
  }
  return null;
}


{/* pk_Nz8Ex8LJTye5sf_mdKV1Dw
  <img src="https://img.logo.dev/nike.com?token=pk_Nz8Ex8LJTye5sf_mdKV1Dw" alt="Nike logo"
  */}