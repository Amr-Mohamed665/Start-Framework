import "./notFoundPage.css";

export default function notFoundPage() {
  return (
    <>
      <main className="not-found-container">
        <div className="not-found-header">
          <h1 className="text-center display-1 fw-bold pb-5">404 </h1>
          <h3 className="text-center fs-3 fw-bold">Page Not Found</h3>
        </div>
        <p className="not-found-text fs-5 ">
          The page you are looking for doesn't exist.
        </p>
      </main>
    </>
  );
}
