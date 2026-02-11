import React from "react";
import scss from "./Login.module.scss";
const Login = () => {
  return (
    <div id={scss.seller}>
      <div className="container">
        <div className={scss.log}>
          <h3>LOG IN AS A SELLER</h3>
        </div>
        <div className={scss.usernam}>
          <h2>USERNAME</h2>
          <input type="text" />
          {/* </div> */}
          <div className={scss.pas}>
            <h2>PASSWORD</h2>
            <input type="text" /> <br />
            <button>LOG IN AS A SELLER</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
