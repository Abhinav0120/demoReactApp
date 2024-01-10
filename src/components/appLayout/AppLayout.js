import Nav from "../nav/Nav";
import CustomSideBar from "../sidebar/CustomSideBar";
import { Outlet } from "react-router-dom";
import { useState } from "react";

const AppLayout = () =>{
    const [mSideBar, setmSideBar] = useState(false);

    return(<>
        <Nav mSideBar={mSideBar} setmSideBar={setmSideBar}/>  
        <div style={{height: "94%", display: "flex", backgroundColor: "#f5f1f1", position: "relative"}}>
                {/* <SideBar />  */}
                <CustomSideBar mSideBar={mSideBar} setmSideBar={setmSideBar}/>
                <Outlet /> 
            
        </div>
    </>)
}

export default AppLayout;