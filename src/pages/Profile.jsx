

function Profile() {

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  if (!user) {
    return (
      <h2 className="profile-empty">
        Please Login First
      </h2>
    );
  }

  return (
    <div className="profile-container">

      <div className="profile-card">

        <img
          src="https://cdn-icons-png.flaticon.com/512/149/149071.png"
          alt="profile"
        />

        <h2>{user.name}</h2>

        <p>Email : {user.email}</p>

        <p>Phone : {user.phone || "Not Available"}</p>

      </div>

    </div>
  );
}

export default Profile;