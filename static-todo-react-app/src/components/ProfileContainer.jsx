import React from 'react';
import ProfileCard from "./ProfileCard.jsx";

const profiles = [
  { name: 'Mrs.Sugi', age: 35, bio: 'Launch code student, who likes painting and gardening' },
  { name: 'Mrs.Dhivya', age: 38, bio: 'Architect, who loves cycling and hiking' },
  { name: 'Mrs.Sandy', age: 37, bio: 'Researcher, who likes reading books and swimming' }
] ;

const ProfileContainer = () => {
    
  return (
    <div className="profile-container">
      {profiles.map(profile => (
        <ProfileCard key={profile.name} {...profile} />
      ))}
    </div>
  );
};

export default  ProfileContainer;
