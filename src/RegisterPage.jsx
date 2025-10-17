import React from "react";
import "./RegisterPage.css";

const RegisterPage = () =>{
    return(
       <div className="Register-Page">
            <nav className="navbar">
               <h2>🍴 Foot's Restaurant</h2>
               <div className="nav-links">
                <a href="#">Sign</a>
                <a href="#">Login</a>
               </div>
            </nav>
               
            <div className="Register-container" >
                <div className="Register-card">
                    <h2>Register</h2>
                      <form>
                        <label style={{color : "black"}}>Full Name</label>
                         <input placeholder="Enter Your Full Name"/>
                         <label style={{color: "black"}}>Email Address</label>
                         <input placeholder="Enter Your Email" />
                         <label style={{color: "black"}}>Password</label>
                         <input placeholder="Enter Password"/>
                         <button>Register</button>

                         <p className="register-link">
                            Already registered? <a href="#">Login!</a>
                        </p>

                      </form>
                </div>
            </div>
       </div>
    );
}

export default RegisterPage;