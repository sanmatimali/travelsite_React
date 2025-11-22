import { useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import packages from "../data/packages";   // ✅ correct

const SavePackages = () => {
  useEffect(() => {
    const upload = async () => {
      for (let pkg of packages) {
        await addDoc(collection(db, "packages"), pkg);
      }
      console.log("Packages uploaded!");
    };

    upload();
  }, []);

  return <h1>Uploading packages...</h1>;
};

export default SavePackages;
