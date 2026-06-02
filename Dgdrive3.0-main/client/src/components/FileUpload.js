import { useState } from "react";
import axios from "axios";
import "./FileUpload.css";

const FileUpload = ({ contract, account }) => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState("No image selected");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!file) return;

    try {
      const formData = new FormData();
      formData.append("file", file);

      // Upload to Pinata
      const resFile = await axios.post(
        "https://api.pinata.cloud/pinning/pinFileToIPFS",
        formData,
        {
          headers: {
            pinata_api_key: "3c7f249f0b3cd7c7af6e",
            pinata_secret_api_key:
              "1e0c58daaec3aa853a31757fe45dac667674a89bb3544a0edf55879f104f6d6a",
            "Content-Type": "multipart/form-data",
          },
        },
      );

      // IPFS URL
      const ImgHash = `https://gateway.pinata.cloud/ipfs/${resFile.data.IpfsHash}`;

      // Store hash on blockchain (wait for tx)
      const tx = await contract.add(account, ImgHash);
      await tx.wait();

      alert("Successfully Image Uploaded");

      // Reset
      setFile(null);
      setFileName("No image selected");
    } catch (error) {
      console.error(error);
      alert("Unable to upload image to Pinata");
      return; // VERY IMPORTANT: stops false success
    }
  };

  const retrieveFile = (e) => {
    const data = e.target.files[0];
    const reader = new window.FileReader();
    reader.readAsArrayBuffer(data);
    reader.onloadend = () => {
      setFile(data);
    };
    setFileName(data.name);
    e.preventDefault();
  };

  return (
    <div className="top">
      <form className="form" onSubmit={handleSubmit}>
        <label htmlFor="file-upload" className="choose">
          Choose Image
        </label>
        <input
          disabled={!account}
          type="file"
          id="file-upload"
          name="data"
          onChange={retrieveFile}
        />
        <span className="textArea">Image: {fileName}</span>
        <button type="submit" className="upload" disabled={!file}>
          Upload File
        </button>
      </form>
    </div>
  );
};

export default FileUpload;
