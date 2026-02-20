import React from "react";
import "./AuthCard.css";

// const AuthLayout = ({ background, leftTitle, leftDescription }) => {
//   console.log(background);

//   return (
//     // <>
//     //   <img src={background} />
//     // </>
//     <div
//       className="w-full h-screen bg-cover bg-center bg-no-repeat"
//       style={{ backgroundImage: `url(${background})` }}
//     >
//       {/*LEFT Content*/}
//       <div className="login-left">
//         <div className="text-sm">{leftTitle}</div>
//         <div className="text-small mt-4">{leftDescription}</div>
//       </div>
//     </div>
//   );
// };

// export default AuthLayout;

const AuthLayout = ({ background, leftTitle, leftDescription, children }) => {
  return (
    <div
      className="login-wrapper"
      style={{ backgroundImage: `url(${background})` }}
    >
      {/* LEFT */}
      <div className="login-left">
        <div className="text-sm">{leftTitle}</div>
        <div className="text-small mt-4">{leftDescription}</div>
      </div>

      {/* RIGHT */}
      {children}
    </div>
  );
};

export default AuthLayout;
