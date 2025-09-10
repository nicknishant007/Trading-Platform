import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile, updateUserProfile } from "../../slices/userSlice";

export default function UpdateInfo() {
  const navigate = useNavigate();
  const location = useLocation();
  const userid = location.state.id;

  // Redux
  const dispatch = useDispatch();
  const { userData, status, error } = useSelector((state) => state.user);

  //-------------------------------------image------------------------------------------//
  const [image, setImage] = useState("");
  const [url, setUrl] = useState("");

  const uploadImage = async () => {
    const data = new FormData();
    data.append("file", image);
    data.append("upload_preset", "crypto_profile");
    data.append("cloud_name", "dcth4owgy");

    await fetch("https://api.cloudinary.com/v1_1/dcth4owgy/image/upload", {
      method: "post",
      body: data,
    })
      .then((resp) => resp.json())
      .then(async (data) => {
        setUrl(data.url);

        // Dispatch Redux action instead of direct fetch
        dispatch(updateUserProfile({ UserId: userid, ProfileUrl: data.url }))
          .unwrap()
          .then(() => {
            navigate("/dashboard", { state: { id: userid } });
          })
          .catch((err) => console.log("Profile update failed:", err));
      })
      .catch((err) => console.log(err));
  };
  //-------------------------------------image-----------------------------------------//

  useEffect(() => {
    // Fetch user details via Redux instead of manual fetch
    dispatch(fetchUserProfile(userid));
  }, [dispatch, userid]);

  return (
    <div className="bg-[#171b26] h-screen pt-[100px] ">
      <div className="mx-auto mt-[150px] w-[70%] md:w-[50%] bg-[#272e41] rounded-lg p-5 ">
        <div className=" mx-auto">
          <div className="sm:w-[30%] mx-auto font-semibold">
            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
            ></input>
          </div>

          <div className="text-center m-5 text-[#090e1e]">
            {image ? (
              <button
                onClick={uploadImage}
                className="bg-[#209fe4] w-[100%] md:w-[30%]
             p-1 mt-6  rounded-md font-semibold text-[12px] md:text-[15px] mb-4"
              >
                Upload
              </button>
            ) : (
              <div></div>
            )}
          </div>

          {/* Show status */}
          {status === "loading" && (
            <p className="text-center text-blue-400">Loading user info...</p>
          )}
          {status === "failed" && (
            <p className="text-center text-red-400">{error}</p>
          )}
          {status === "succeeded" && userData && (
            <p className="text-center text-green-400">
              User loaded: {userData?.Data?.email}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
