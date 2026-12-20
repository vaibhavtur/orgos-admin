import {
    Menu,
    Bell,
    LogOut,
    ChevronDown
} from "lucide-react";

import { useState } from "react";

import { useLocation, useNavigate } from "react-router-dom";

import { getAdminData, clearAdminSession } from "../utils/adminAuth";


function AdminTopbar({ onMenuClick }) {

    let location = useLocation();

    let navigate = useNavigate();

    let admin = getAdminData();

    let [showProfileMenu, setShowProfileMenu] = useState(false);


    // =========================================
    // LOGOUT
    // =========================================

    let handleLogout = () => {

        clearAdminSession();

        navigate("/", { replace: true });

    };


    // =========================================
    // PAGE TITLE
    // =========================================

    let getPageTitle = () => {

        let path = location.pathname;


        if (path === "/dashboard") {
            return "Dashboard";
        }


        if (path === "/vendors") {
            return "Vendor Management";
        }


        if (path === "/users") {
            return "Customer Management";
        }


        if (path === "/products") {
            return "Product Management";
        }


        return "Admin Panel";

    };


    // =========================================
    // PAGE DESCRIPTION
    // =========================================

    let getPageDescription = () => {

        let path = location.pathname;


        if (path === "/dashboard") {
            return "Overview of your ORGOS platform";
        }


        if (path === "/vendors") {
            return "Manage vendors and vendor accounts";
        }


        if (path === "/users") {
            return "Manage registered customers";
        }


        if (path === "/products") {
            return "Manage products from all vendors";
        }


        return "ORGOS administration";

    };


    // =========================================
    // ADMIN DATA
    // =========================================

    let adminName =
        admin?.name ||
        "Administrator";


    let firstLetter =
        adminName
            .charAt(0)
            .toUpperCase();


    return (

        <header className="admin-topbar">


            {/* =================================
                LEFT SIDE
            ================================= */}

            <div className="topbar-left">


                <button
                    type="button"
                    className="mobile-menu-button"
                    onClick={onMenuClick}
                    aria-label="Open menu"
                >

                    <Menu size={22} />

                </button>


                <div className="topbar-heading">

                    <h1>
                        {getPageTitle()}
                    </h1>


                    <p>
                        {getPageDescription()}
                    </p>

                </div>


            </div>



            {/* =================================
                RIGHT SIDE
            ================================= */}

            <div className="topbar-right">


                {/* =================================
                    NOTIFICATION
                ================================= */}

                <button
                    type="button"
                    className="notification-button"
                    aria-label="Notifications"
                >

                    <Bell size={19} />

                    <span className="notification-dot">
                    </span>

                </button>



                {/* =================================
                    ADMIN PROFILE
                ================================= */}

                <div
                    className="topbar-profile"
                    onClick={() =>
                        setShowProfileMenu(!showProfileMenu)
                    }
                >


                    <div className="topbar-avatar">

                        {firstLetter}

                    </div>


                    <div className="topbar-user-info">

                        <strong>
                            {adminName}
                        </strong>


                        <span>
                            Administrator
                        </span>

                    </div>


                    <ChevronDown
                        size={16}
                        className="topbar-profile-caret"
                    />


                    {showProfileMenu && (

                        <>

                            <div
                                className="topbar-profile-backdrop"
                                onClick={(event) => {
                                    event.stopPropagation();
                                    setShowProfileMenu(false);
                                }}
                            />

                            <div className="topbar-profile-menu">

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                >

                                    <LogOut size={16} />
                                    Logout

                                </button>

                            </div>

                        </>

                    )}


                </div>


            </div>


        </header>

    );

}


export default AdminTopbar;