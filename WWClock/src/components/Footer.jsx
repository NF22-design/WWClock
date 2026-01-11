function Footer() {
  const today = new Date();

  return (
    <footer className="text-center text-muted mt-5 mb-3">
      <div className="mb-2">
        &copy; NAF {today.getFullYear()}
      </div>
      <div>
        <a href="#" className="text-muted me-3">About</a>
        <a href="#" className="text-muted">GitHub</a>
      </div>
    </footer>
  );
}

export default Footer;
