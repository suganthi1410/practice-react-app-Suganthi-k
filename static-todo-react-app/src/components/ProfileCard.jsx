import React from 'react';

const ProfileCard=({name,age,bio})=>{
    return(
        <div className="profile-card">

            <h4 className="name">Name: {name}</h4>
            <p className="age">Age: {age} </p>
            <p className="bio">Bio:{bio}</p>

        </div>
    );
};
export default ProfileCard;