import React, { useEffect, useState } from 'react';

function Profile() {
  const [userDetails, setUserDetails] = useState({});

  useEffect(() => {
    const details = JSON.parse(sessionStorage.getItem("userDetails"));
    setUserDetails(details);
  }, []);

  const displayName = userDetails.username || "User Name";

  return (
    <div style={{ marginTop: "50px", marginLeft: '80px', height: "400px" }}>
      <div className='card shadow-lg p-4' style={{ background: '#e3f2fd', borderRadius: '15px' }}>
        <h2 style={{ color: '#1565c0' }}>Profile</h2>

        <div className="row justify-content-center p-5">
          <img
            width={'150px'}
            height={'150px'}
            style={{ borderRadius: '50%', border: '4px solid #1565c0', cursor: 'pointer' }}
            src="https://th.bing.com/th/id/OIP.Y1vVi-EqHloXMUjV4UN4mQAAAA?pid=ImgDet&w=184&h=184&c=7&dpr=1.3"
            alt="profile"
          />

          <div className="mt-4 text-center">
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#333' }}>{displayName}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;


