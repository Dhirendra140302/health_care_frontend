
import React from "react";
import {Link} from "react-router-dom";

function Sidebar(){

return(

<div style={{width:"200px",background:"#eee",height:"100vh"}}>

<ul>

<li><Link to="/admin">Admin</Link></li>
<li><Link to="/doctor">Doctor</Link></li>
<li><Link to="/patient">Patient</Link></li>
<li><Link to="/book">Book Appointment</Link></li>

</ul>

</div>

)

}

export default Sidebar
