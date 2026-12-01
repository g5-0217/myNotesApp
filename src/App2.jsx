import React from "react";

export default function App2(props){
    return (
        <section className="fyc bg1">
            <div className="card">
                <h3> Hello...</h3>

            
            Dept: {props.dept}
            <br />
            Section :{props.section}
            <br />
            Welcome to the React Zone... 
            
              </div>
            
        </section>
    );
}
