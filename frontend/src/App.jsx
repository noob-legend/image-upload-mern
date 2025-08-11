import UploadForm from "./components/UploadForm";

function App() {
  return (
    <div className="App" style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h1>Upload File to Cloudinary</h1>
      <UploadForm />
    </div>
  );
}

export default App;
